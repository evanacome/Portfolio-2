"use strict";
// Orthographic hidden-line drawing. All poses project the same vertices and crease edges.
const axonInk = (() => {
  const accent=paletteRGB(studyPalette.velare.accent);
  let cached;
  const pending = new Map();
  window.assemblyData = (key, sizes, data) => pending.get(key)?.({sizes,data});
  function load(key) {
    if (cached?.key === key) return cached.model;
    const model = new Promise((resolve,reject)=>{
      const script = document.createElement("script");
      pending.set(key, resolve);
      script.addEventListener("load",()=>{ pending.delete(key); script.remove(); });
      script.onerror=()=>{pending.delete(key);script.remove();reject(Error("Missing assembly"));};
      script.src = "axons/"+key+".js?v=2";
      document.head.append(script);
    }).then(async ({sizes,data})=>{
      const compressed=Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data), c=>c.charCodeAt(0));
      const raw=await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
      let offset=0;
      function take(Type,length,stride){
        const a=new Type(raw,offset,length);
        offset=(offset+a.byteLength+3)&~3;
        for(let i=stride;i<a.length;i++) a[i]+=a[i-stride];
        return a;
      }
      return sizes.map(([n,t,e])=>{
        const vertices=Float32Array.from(take(Int16Array,n*3,3),x=>x/60000);
        const Type=n<65536?Uint16Array:Uint32Array;
        const faces=take(Type,t,1), edges=take(Type,e,1);
        // Retain a small set of surface points to fit the view and attach the leaders.
        const samples=[];
        for(let i=0;i<vertices.length;i+=3*Math.max(1,Math.floor(n/1900)))
          samples.push(vertices[i],vertices[i+1],vertices[i+2]);
        const bounds=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
        for(let j=0;j<vertices.length;j++){
          const axis=j%3;
          bounds[axis]=Math.min(bounds[axis],vertices[j]);
          bounds[axis+3]=Math.max(bounds[axis+3],vertices[j]);
        }
        return {vertices,faces,edges,samples,bounds};
      });
    });
    cached={key,model};
    model.catch(()=>{if(cached?.model===model)cached=null;});
    return model;
  }
  function buildGL(canvas){
    const gl=canvas.getContext("webgl2",{antialias:true,alpha:false,depth:true});
    if(!gl)return;
    const program=gl.createProgram();
    function compile(kind,code){
      const shader=gl.createShader(kind);
      gl.shaderSource(shader,"#version 300 es\n"+code);
      gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    compile(gl.VERTEX_SHADER,'precision highp float; layout(location=0) in vec3 point; layout(location=1) in float displacement; out float effect; uniform mat3 view; uniform vec3 shift,scale; out vec3 eye,local; void main(){ effect=displacement; local=point; eye=view*point; gl_Position=vec4(eye*scale+shift,1.0); }');
    compile(gl.FRAGMENT_SHADER,`
      precision highp float;
      in vec3 eye,local;
      in float effect;
      uniform float line,fade;
      uniform vec3 accent;
      out vec4 ink;
      void main(){
        vec3 bg=vec3(11.,12.,13.)/255.;
        vec3 tone;
        if(line>0.){
          float sill=effect<0.?1.-smoothstep(.02,.13,abs(local.y+.29)):effect;
          tone=line<.5?mix(vec3(.86,.88,.85),accent,sill):vec3(.78,.83,.85);
        }else{
          vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
          if(n.z<0.)n=-n;
          float light=clamp(.135+.105*n.y-.065*n.x+.14*pow(1.-n.z,2.),.065,.36);
          tone=vec3(.89,.99,1.08)*light;
        }
        ink=vec4(mix(tone,bg,fade),1.);
      }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const u={};
    for(const k of ["view","shift","scale","line","fade","accent"])u[k]=gl.getUniformLocation(program,k);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
    gl.clearColor(11/255,12/255,13/255,1);
    gl.enableVertexAttribArray(0);
    const buffer=(kind,data)=>{
      const b=gl.createBuffer(); gl.bindBuffer(kind,b); gl.bufferData(kind,data,gl.STATIC_DRAW);return b;
    };
    const vertex=gl.ARRAY_BUFFER,element=gl.ELEMENT_ARRAY_BUFFER;
    let parts=[],last;
    const clear=()=>{
      for(const part of parts)for(const b of [part.v,part.f,part.e,part.delta])if(b)gl.deleteBuffer(b);
      parts=[];last=null;
    };
    function draw(model,pose,focus){
      if(last!==model){
        clear();last=model;
        parts=model.map(m=>({v:buffer(vertex,m.vertices),delta:m.displacement&&buffer(vertex,m.displacement),f:buffer(element,m.faces),e:buffer(element,m.edges),
          type:m.faces.BYTES_PER_ELEMENT===2?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT}));
      }
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const {basis,scale,w,h,layers}=pose;
      gl.uniform3fv(u.accent,accent.map(x=>x/255));
      gl.uniformMatrix3fv(u.view,false,basis);
      gl.uniform3f(u.scale,2*scale/w,2*scale/h,-.19);
      for(let pass=0;pass<2;pass++){
        if(!pass){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);}
        else gl.disable(gl.POLYGON_OFFSET_FILL);
        parts.forEach((part,i)=>{
          if(pose.shellOnly&&i!==0)return;
          const {x,y,z}=layers[i];
          gl.uniform3f(u.shift,2*x/w-1,1-2*y/h,-.19*z);
          gl.uniform1f(u.line,pass?(i===0?.44:.58):0);
          gl.uniform1f(u.fade,focus<0||focus===i?0:.885);
          gl.bindBuffer(vertex,part.v);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
          if(part.delta){
            gl.enableVertexAttribArray(1);
            gl.bindBuffer(vertex,part.delta);
            gl.vertexAttribPointer(1,1,gl.FLOAT,false,0,0);
          }else{
            gl.disableVertexAttribArray(1);gl.vertexAttrib1f(1,-1);
          }
          gl.bindBuffer(element,pass?part.e:part.f);
          gl.drawElements(pass?gl.LINES:gl.TRIANGLES,pass?model[i].edges.length:model[i].faces.length,part.type,0);
        });
      }
    }
    return {draw,clear};
  }
  // Software depth buffer for devices which block WebGL.
  function software(canvas){
    const ctx=canvas.getContext("2d",{alpha:false});
    let image,depth;
    function draw(model,pose,focus){
      const W=canvas.width,H=canvas.height,r=W/pose.w,S=pose.scale*r,b=pose.basis;
      if(!image||image.width!==W||image.height!==H){image=ctx.createImageData(W,H);depth=new Float32Array(W*H);}
      const rgba=image.data;new Uint32Array(rgba.buffer).fill(0xff0d0c0b);depth.fill(-1e7);
      function put(j,c,warm=false){
        rgba[4*j]=warm?accent[0]:c;rgba[4*j+1]=warm?accent[1]:c+2;rgba[4*j+2]=warm?accent[2]:c+4;
      }
      model.forEach(({vertices:p,faces:f},i)=>{
        if(pose.shellOnly&&i!==0)return;
        const l=pose.layers[i],v=l.projected=new Float32Array(p.length);
        for(let j=0;j<p.length;j+=3){
          const x=p[j],y=p[j+1],z=p[j+2];
          v[j]=l.x*r+S*(b[0]*x+b[3]*y+b[6]*z);
          v[j+1]=l.y*r-S*(b[1]*x+b[4]*y+b[7]*z);
          v[j+2]=S*(b[2]*x+b[5]*y+b[8]*z+l.z);
        }
        for(let j=0;j<f.length;j+=3){
          const a=3*f[j],d=3*f[j+1],e=3*f[j+2],x=v[a],y=v[a+1],z=v[a+2],
          dx=v[d]-x,dy=v[d+1]-y,ex=v[e]-x,ey=v[e+1]-y,det=dx*ey-dy*ex;
          if(Math.abs(det)<.001)continue;
          const R=Math.min(W-1,Math.max(x,v[d],v[e])|0),B=Math.min(H-1,Math.max(y,v[d+1],v[e+1])|0);
          const L=Math.max(0,Math.ceil(Math.min(x,v[d],v[e]))),T=Math.max(0,Math.ceil(Math.min(y,v[d+1],v[e+1])));
          const dz=v[d+2]-z,ez=v[e+2]-z,c=focus>=0&&focus!==i?17:37+22*Math.sin(Math.atan((dz*ey-ez*dy+ez*dx-dz*ex)/det));
          for(let yy=T;yy<=B;yy++)for(let xx=L;xx<=R;xx++){
            const u=((xx-x)*ey-(yy-y)*ex)/det,t=((yy-y)*dx-(xx-x)*dy)/det;
            if(u<0||t<0||u+t>1)continue;
            const point=yy*W+xx,h=z+u*dz+t*ez;
            if(h>depth[point]){depth[point]=h;put(point,c);}
          }
        }
      });
      model.forEach(({edges},i)=>{
        if(pose.shellOnly&&i!==0)return;
        const v=pose.layers[i].projected,delta=model[i].displacement;
        for(let j=0;j<edges.length;j+=2){
          const a=edges[j]*3,d=edges[j+1]*3,dx=v[d]-v[a],dy=v[d+1]-v[a+1],dz=v[d+2]-v[a+2],n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))));
          for(let k=0;k<=n;k++){
            const x=Math.round(v[a]+dx*k/n),y=Math.round(v[a+1]+dy*k/n),p=y*W+x;
            if(x>=0&&x<W&&y>=0&&y<H&&v[a+2]+dz*k/n+.65>=depth[p])put(p,focus>=0&&focus!==i?43:i===0?217:192,i===0&&focus<=0&&(delta?delta[a/3]>.25:Math.abs(model[i].vertices[a+1]+.29)<.082));
          }
        }
      });
      ctx.putImageData(image,0,0);
    }
    return {draw,clear(){image=depth=null;},software:true};
  }
  function project(model,spec,state,w,h,compact,plate=false){
    const {yaw,pitch,amount,zoom,dx,dy}=state;
    const a=yaw*Math.PI/180,b=pitch*Math.PI/180,sa=Math.sin(a),ca=Math.cos(a),sb=Math.sin(b),cb=Math.cos(b);
    const basis=[ca,-sa*sb,sa*cb,0,cb,sb,-sa,-ca*sb,ca*cb];
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    const layers=model.map(({samples:p},i)=>{
      const t=(1.5-i)*amount*spec.step;
      // A point can face any azimuth. Separate the tower layers in the
      // viewing plane so a side-on point never hides one part behind another.
      let x=0,y=-t*cb,z=t*sb;
      if(spec.tower){
        x=compact?(i%2?.42:-.42)*amount:-.86*t;
        y=compact?(i<2?-.625:.625)*amount:-.11*t;
        z=0;
      }
      const points=[];
      for(let j=0;j<p.length;j+=3){
        const u=ca*p[j]-sa*p[j+2],v=sa*sb*p[j]-cb*p[j+1]+ca*sb*p[j+2];
        x0=Math.min(x0,x+u);x1=Math.max(x1,x+u);y0=Math.min(y0,y+v);y1=Math.max(y1,y+v);
        points.push(u,v);
      }
      return {x,y,z,points};
    });
    const margin=Math.max(178,Math.min(w*.18,280))+w*.03+42;
    const span=compact?w*.81:w-2*margin;
    const maxWidth=span+(w*.92-span)*Math.max(0,1-amount*2);
    const fit=Math.min(maxWidth/(x1-x0),h*(spec.tower ? .92-.08*(1-amount) : .92)/(y1-y0))*zoom;
    const start=Math.min(h,w*.94*1340/700)*.93/(y1-y0);
    const scale=plate?h*.93/(y1-y0):fit+(start-fit)*(state.opening||0);
    const cx=w/2+dx-(x1+x0)*scale/2,cy=h/2+dy-(y1+y0)*scale/2;
    for(const l of layers){l.x=cx+scale*l.x;l.y=cy+scale*l.y;
      if(spec.tower)l.y-=.033*h*(1-amount);}
    if(spec.tower && state.drop>0){
      for(let i=1;i<layers.length;i++){
        layers[i].y-=state.drop*scale*cb;
        layers[i].z+=state.drop*sb;
      }
    }
    return {w,h,basis,layers,scale,shellOnly:!!state.shellOnly};
  }
  return {load,project,renderer:canvas=>buildGL(canvas)||software(canvas)};
})();

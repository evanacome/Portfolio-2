(()=>{var Xs=document.body.dataset.slug,fe=Xs==="wave-station",Ri=fe?36:76,bn=fe?[{title:"Station entrance",photo:1,p:[21,8,65],target:[21,9,58],az:7,el:4,span:41,lens:.35,desc:"The white roof lifts over the park entrance. Inclined steel supports carry the edge of the canopy past the glazing."},{title:"Public park",photo:2,p:[-42,1,75],target:[-25,5,49],az:-22,el:38,span:104,desc:"The circular basin anchors the open end of the park. Paths draw pedestrians from the street toward the station."},{title:"Park promenade",photo:3,p:[-15,3,19],target:[-7,5,15],az:-21,el:9,span:27,lens:.54,desc:"Along the western edge the roof dips toward the lawn, bringing the steel frame down to the scale of the walkway."},{title:"Through the frame",photo:4,p:[-34,13,-45],target:[-32,13.2,-49],az:-58,el:7,span:35,lens:.41,desc:"The elevated concourse crosses the tracks. Gaps in the steel frame open views along the rail corridor toward Uptown."}]:[{title:"The curtain",photo:1,p:[-10,49,-9],target:[-2,43,-4],az:-148,el:17,span:55,desc:"The white fins gather and separate like fabric. Their changing spacing reveals the glass and floor edges behind them."},{title:"Street entrance",photo:2,p:[1,3,-17],target:[-4,8,-11],az:-153,el:-8,span:24,lens:.56,desc:"The fins pull away from the corner to frame the entrance to the Carolina Theatre addition."},{title:"Lobby and mezzanine",photo:3,p:[-17,9,0],target:[-8,9,-6],az:-135,el:7,span:22,lens:.44,desc:"A tall glazed lobby connects the street to the mezzanine. The curved floor edge makes the activity inside visible from the sidewalk."},{title:"Restaurant balcony",photo:4,p:[10,21,-8],target:[4,22,-11],az:154,el:7,span:17,lens:.58,desc:"Dining tables follow the balcony edge. The screen filters the afternoon light between the restaurant and the street."}],Dn=fe?[["01","Arrivals","Park / Ticketing / Waiting hall",0,5,"Level 1 plan"],["02","Passenger services","Concourse / Transit services",5.42,6,"Level 2 plan"],["03","Upper concourse","Restaurants / Platform access",9.94,7,"Longitudinal section"],["04","Upper level","Gallery / Overlook",14.21,7,"Longitudinal section"],["Roof","Steel canopy","Roof structure / Outer skin",22,9,"Structural axonometric"]]:[["01","Street level","Entrance / Theatre lobby",0,1,"First floor lobby"],["M","Mezzanine","Theatre lobby / Overlook",3.69,2,"Mezzanine and gallery plans"],["02","Level two","Lobby / Balcony",7.27,2,"Mezzanine and gallery plans"],["03","Gallery","Exhibition / Balcony",11.54,2,"Mezzanine and gallery plans"],["04","Gallery balcony","Exhibition / Overlook",15.8,2,"Mezzanine and gallery plans"],["05","Restaurant","Dining / Balcony",20.07,4,"Tower section"],["06","Auditorium","Seating / Stage",24.34,4,"Tower section"],["07","Upper auditorium","Seating / Backstage",28.61,4,"Tower section"],...[33.48,37.75,41.41,45.67,49.94,54.21,58.48,62.74,67.01].map((i,e)=>[String(e+8).padStart(2,"0"),e?"Offices":"Administration","Workspace / Services",i,4,"Tower section"]),["Roof","Crown","Screen / Roof slab",71,7,"Facade concept diagrams"]];/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jc=0,El=1,$c=2;var Al=1,Co=2,Bn=3,Qn=0,Ot=1,at=2,si=0,Ni=1,Ss=2,Cl=3,Rl=4,Kc=5,vi=100,jc=101,Qc=102,eh=103,th=104,nh=200,ih=201,sh=202,rh=203,io=204,so=205,oh=206,ah=207,lh=208,ch=209,hh=210,uh=211,fh=212,dh=213,ph=214,Ro=0,ws=1,Io=2,Fi=3,Po=4,Lo=5,Do=6,Uo=7,No=0,mh=1,gh=2,ri=0,xh=1,_h=2,vh=3,Fo=4,yh=5,Mh=6,bh=7;var Il=300,Vi=301,Hi=302,Bo=303,Oo=304,_r=306,ro=1e3,_i=1001,oo=1002,Bt=1003,Sh=1004;var vr=1005;var An=1006,zo=1007;var Si=1008;var In=1009,Pl=1010,Ll=1011,Ts=1012,ko=1013,On=1014,un=1015,zn=1016,Vo=1017,Ho=1018,Es=1020,Dl=35902,Ul=35899,Nl=1021,Fl=1022,en=1023,ds=1026,As=1027,Go=1028,Wo=1029,Bl=1030,Xo=1031;var qo=1033,yr=33776,Mr=33777,br=33778,Sr=33779,Yo=35840,Zo=35841,Jo=35842,$o=35843,Ko=36196,jo=37492,Qo=37496,ea=37808,ta=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,ha=37818,ua=37819,fa=37820,da=37821,pa=36492,ma=36494,ga=36495,xa=36283,_a=36284,va=36285,ya=36286;var tr=2300,ao=2301,no=2302,xl=2400,_l=2401,vl=2402;var wh=3200,Th=3201;var Ma=0,Eh=1,oi="",Xt="srgb",Bi="srgb-linear",nr="linear",ct="srgb";var Ui=7680;var yl=519,Ah=512,Ch=513,Rh=514,Ol=515,Ih=516,Ph=517,Lh=518,Dh=519,Ml=35044,ba=35048;var zl="300 es",En=2e3,ir=2001;var ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wc=1234567,Qs=Math.PI/180,ps=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function kl(i,e){return(i%e+e)%e}function lf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cf(i,e,t){return i!==e?(t-i)/(e-i):0}function er(i,e,t){return(1-t)*i+t*e}function hf(i,e,t,n){return er(i,e,1-Math.exp(-t*n))}function uf(i,e=1){return e-Math.abs(kl(i,e*2)-e)}function ff(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function df(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mf(i,e){return i+Math.random()*(e-i)}function gf(i){return i*(.5-Math.random())}function xf(i){i!==void 0&&(wc=i);let e=wc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _f(i){return i*Qs}function vf(i){return i*ps}function yf(i){return(i&i-1)===0&&i!==0}function Mf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function us(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kn={DEG2RAD:Qs,RAD2DEG:ps,generateUUID:Cs,clamp:Ke,euclideanModulo:kl,mapLinear:lf,inverseLerp:cf,lerp:er,damp:hf,pingpong:uf,smoothstep:ff,smootherstep:df,randInt:pf,randFloat:mf,randFloatSpread:gf,seededRandom:xf,degToRad:_f,radToDeg:vf,isPowerOfTwo:yf,ceilPowerOfTwo:Mf,floorPowerOfTwo:bf,setQuaternionFromProperEuler:Sf,normalize:Wt,denormalize:us},Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==m||h!==g){let p=1-a,f=c*d+l*m+h*g+u*x,T=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let R=Math.sqrt(w),E=Math.atan2(R,f*T);p=Math.sin(p*E)/R,a=Math.sin(a*E)/R}let y=a*T;if(c=c*p+d*y,l=l*p+m*y,h=h*p+g*y,u=u*p+x*y,p===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*m-l*d,e[t+1]=c*g+h*d+l*u-a*m,e[t+2]=l*g+h*m+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"YZX":this._x=d*h*u+l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u-d*m*g;break;case"XZY":this._x=d*h*u-l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new z,Tc=new ti,We=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=s[0],p=s[3],f=s[6],T=s[1],w=s[4],y=s[7],R=s[2],E=s[5],A=s[8];return r[0]=o*x+a*T+c*R,r[3]=o*p+a*w+c*E,r[6]=o*f+a*y+c*A,r[1]=l*x+h*T+u*R,r[4]=l*p+h*w+u*E,r[7]=l*f+h*y+u*A,r[2]=d*x+m*T+g*R,r[5]=d*p+m*w+g*E,r[8]=d*f+m*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,g=t*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new We;function Vl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){let i=sr("canvas");return i.style.display="block",i}var Ec={};function ms(i){i in Ec||(Ec[i]=!0,console.warn(i))}function Nh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ac=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){let i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:e,whitePoint:n,transfer:nr,toXYZ:Ac,fromXYZ:Cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ac,fromXYZ:Cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var et=wf();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=sr("canvas")),ji.width=e.width,ji.height=e.height;let s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tf=0,gs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($a(s[o].image)):r.push($a(s[o]))}else r=$a(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ef=0,Ka=new z,qt=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,s=_i,r=An,o=Si,a=en,c=In,l=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Cs(),this.name="",this.source=new gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Il)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Il;qt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],g=c[9],x=c[2],p=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(m+1)/2,R=(f+1)/2,E=(h+d)/4,A=(u+x)/4,D=(g+p)/4;return w>y&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=A/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=D/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=D/r),this.set(n,s,r,t),this}let T=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},co=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new qt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Fr.subVectors(this.max,qs),Qi.subVectors(e.a,qs),es.subVectors(e.b,qs),ts.subVectors(e.c,qs),ui.subVectors(es,Qi),fi.subVectors(ts,es),Ii.subVectors(Qi,ts);let t=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ii.z,Ii.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ii.z,0,-Ii.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ii.y,Ii.x,0];return!ja(t,Qi,es,ts,Fr)||(t=[1,0,0,0,1,0,0,0,1],!ja(t,Qi,es,ts,Fr))?!1:(Br.crossVectors(ui,fi),t=[Br.x,Br.y,Br.z],ja(t,Qi,es,ts,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new z,new z,new z,new z,new z,new z,new z,new z],Sn=new z,Nr=new ln,Qi=new z,es=new z,ts=new z,ui=new z,fi=new z,Ii=new z,qs=new z,Fr=new z,Br=new z,Pi=new z;function ja(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Af=new ln,Ys=new z,Qa=new z,Cn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Af.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(Qa)),this.expandByPoint(Ys.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zn=new z,el=new z,Or=new z,di=new z,tl=new z,zr=new z,nl=new z,or=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){el.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),di.copy(this.origin).sub(el);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Or),a=di.dot(this.direction),c=-di.dot(Or),l=di.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(el).addScaledVector(Or,d),m}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){tl.subVectors(t,e),zr.subVectors(n,e),nl.crossVectors(tl,zr);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,e);let c=a*this.direction.dot(zr.crossVectors(di,zr));if(c<0)return null;let l=a*this.direction.dot(tl.cross(di));if(l<0||c+l>o)return null;let h=-a*di.dot(nl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,m,g,x,p)}set(e,t,n,s,r,o,a,c,l,h,u,d,m,g,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-m,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cf,e,Rf)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),pi.crossVectors(n,on),pi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),pi.crossVectors(n,on)),pi.normalize(),kr.crossVectors(on,pi),s[0]=pi.x,s[4]=kr.x,s[8]=on.x,s[1]=pi.y,s[5]=kr.y,s[9]=on.y,s[2]=pi.z,s[6]=kr.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],f=n[14],T=n[3],w=n[7],y=n[11],R=n[15],E=s[0],A=s[4],D=s[8],M=s[12],v=s[1],U=s[5],P=s[9],N=s[13],F=s[2],k=s[6],X=s[10],K=s[14],G=s[3],B=s[7],J=s[11],ne=s[15];return r[0]=o*E+a*v+c*F+l*G,r[4]=o*A+a*U+c*k+l*B,r[8]=o*D+a*P+c*X+l*J,r[12]=o*M+a*N+c*K+l*ne,r[1]=h*E+u*v+d*F+m*G,r[5]=h*A+u*U+d*k+m*B,r[9]=h*D+u*P+d*X+m*J,r[13]=h*M+u*N+d*K+m*ne,r[2]=g*E+x*v+p*F+f*G,r[6]=g*A+x*U+p*k+f*B,r[10]=g*D+x*P+p*X+f*J,r[14]=g*M+x*N+p*K+f*ne,r[3]=T*E+w*v+y*F+R*G,r[7]=T*A+w*U+y*k+R*B,r[11]=T*D+w*P+y*X+R*J,r[15]=T*M+w*N+y*K+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],x=e[7],p=e[11],f=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*m-n*c*m)+x*(+t*c*m-t*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+p*(+t*l*u-t*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+f*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],p=e[14],f=e[15],T=u*p*l-x*d*l+x*c*m-a*p*m-u*c*f+a*d*f,w=g*d*l-h*p*l-g*c*m+o*p*m+h*c*f-o*d*f,y=h*x*l-g*u*l+g*a*m-o*x*m-h*a*f+o*u*f,R=g*u*c-h*x*c-g*a*d+o*x*d+h*a*p-o*u*p,E=t*T+n*w+s*y+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=T*A,e[1]=(x*d*r-u*p*r-x*s*m+n*p*m+u*s*f-n*d*f)*A,e[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*f+n*c*f)*A,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*m-n*c*m)*A,e[4]=w*A,e[5]=(h*p*r-g*d*r+g*s*m-t*p*m-h*s*f+t*d*f)*A,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*f-t*c*f)*A,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*m+t*c*m)*A,e[8]=y*A,e[9]=(g*u*r-h*x*r-g*n*m+t*x*m+h*n*f-t*u*f)*A,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*f+t*a*f)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*m-t*a*m)*A,e[12]=R*A,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*p+t*u*p)*A,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,g=r*u,x=o*h,p=o*u,f=a*u,T=c*l,w=c*h,y=c*u,R=n.x,E=n.y,A=n.z;return s[0]=(1-(x+f))*R,s[1]=(m+y)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(m-y)*E,s[5]=(1-(d+f))*E,s[6]=(p+T)*E,s[7]=0,s[8]=(g+w)*A,s[9]=(p-T)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wn.copy(this);let l=1/r,h=1/o,u=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=En,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===En)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ir)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=En,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===En)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ir)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new z,wn=new qe,Cf=new z(0,0,0),Rf=new z(1,1,1),pi=new z,kr=new z,on=new z,Rc=new qe,Ic=new ti,Qt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,Pc=new z,is=new ti,Jn=new qe,Vr=new z,Zs=new z,Pf=new z,Lf=new ti,Lc=new z(1,0,0),Dc=new z(0,1,0),Uc=new z(0,0,1),Nc={type:"added"},Df={type:"removed"},ss={type:"childadded",child:null},il={type:"childremoved",child:null},Tt=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Qt,n=new ti,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new We}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Lc,e)}rotateY(e){return this.rotateOnAxis(Dc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Pc.copy(e).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lc,e)}translateY(e){return this.translateOnAxis(Dc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Zs,Vr,this.up):Jn.lookAt(Vr,Zs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Jn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Df),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,Pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new z(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new z,$n=new z,sl=new z,Kn=new z,rs=new z,os=new z,Fc=new z,rl=new z,ol=new z,al=new z,ll=new lt,cl=new lt,hl=new lt,xi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),$n.subVectors(n,t),sl.subVectors(e,t);let o=Tn.dot(Tn),a=Tn.dot($n),c=Tn.dot(sl),l=$n.dot($n),h=$n.dot(sl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),hl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),$n.subVectors(e,t),Tn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;rs.subVectors(s,n),os.subVectors(r,n),rl.subVectors(e,n);let c=rs.dot(rl),l=os.dot(rl);if(c<=0&&l<=0)return t.copy(n);ol.subVectors(e,s);let h=rs.dot(ol),u=os.dot(ol);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(rs,o);al.subVectors(e,r);let m=rs.dot(al),g=os.dot(al);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(os,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Fc.subVectors(r,s),a=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Fc,a);let f=1/(p+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=kl(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return et.workingToColorSpace(kt.copy(this),e),Math.round(Ke(kt.r*255,0,255))*65536+Math.round(Ke(kt.g*255,0,255))*256+Math.round(Ke(kt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(kt.copy(this),t);let n=kt.r,s=kt.g,r=kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Xt){et.workingToColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,s=kt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Hr);let n=er(mi.h,Hr.h,t),s=er(mi.s,Hr.s,t),r=er(mi.l,Hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Pe;Pe.NAMES=Fh;var Uf=0,Un=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Ni,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ni=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new z,Gr=new Je,Nf=0,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ml,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=us(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=us(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=us(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=us(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=us(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ml&&(e.usage=this.usage),e}};var lr=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cr=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ff=0,xn=new qe,fl=new Tt,as=new z,an=new ln,Js=new ln,Ut=new z,nt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vl(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Js.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(an.min,Js.min),an.expandByPoint(Ut),Ut.addVectors(an.max,Js.max),an.expandByPoint(Ut)):(an.expandByPoint(Js.min),an.expandByPoint(Js.max))}an.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ut.fromBufferAttribute(a,l),c&&(as.fromBufferAttribute(e,l),Ut.add(as)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new z,c[D]=new z;let l=new z,h=new z,u=new z,d=new Je,m=new Je,g=new Je,x=new z,p=new z;function f(D,M,v){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),m.sub(d),g.sub(d);let U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(U),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(U),a[D].add(x),a[M].add(x),a[v].add(x),c[D].add(p),c[M].add(p),c[v].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,M=T.length;D<M;++D){let v=T[D],U=v.start,P=v.count;for(let N=U,F=U+P;N<F;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new z,y=new z,R=new z,E=new z;function A(D){R.fromBufferAttribute(s,D),E.copy(R);let M=a[D];w.copy(M),w.sub(R.multiplyScalar(R.dot(M))).normalize(),y.crossVectors(E,M);let U=y.dot(c[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,U)}for(let D=0,M=T.length;D<M;++D){let v=T[D],U=v.start,P=v.count;for(let N=U,F=U+P;N<F;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[m++]}return new ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new qe,Li=new or,Wr=new Cn,Oc=new z,Xr=new z,qr=new z,Yr=new z,dl=new z,Zr=new z,zc=new z,Jr=new z,je=class extends Tt{constructor(e=new nt,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(dl.fromBufferAttribute(u,e),o?Zr.addScaledVector(dl,h):Zr.addScaledVector(dl.sub(t),h))}t.add(Zr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(Wr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Wr,Oc)===null||Li.origin.distanceToSquared(Oc)>(e.far-e.near)**2))&&(Bc.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],T=Math.max(p.start,m.start),w=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=T,R=w;y<R;y+=3){let E=a.getX(y),A=a.getX(y+1),D=a.getX(y+2);s=$r(this,f,e,n,l,h,u,E,A,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let T=a.getX(p),w=a.getX(p+1),y=a.getX(p+2);s=$r(this,o,e,n,l,h,u,T,w,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],T=Math.max(p.start,m.start),w=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=T,R=w;y<R;y+=3){let E=y,A=y+1,D=y+2;s=$r(this,f,e,n,l,h,u,E,A,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let T=p,w=p+1,y=p+2;s=$r(this,o,e,n,l,h,u,T,w,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Bf(i,e,t,n,s,r,o,a){let c;if(e.side===Ot?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Qn,a),c===null)return null;Jr.copy(a),Jr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:i}}function $r(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Xr),i.getVertexPosition(c,qr),i.getVertexPosition(l,Yr);let h=Bf(i,e,t,n,Xr,qr,Yr,zc);if(h){let u=new z;xi.getBarycoord(zc,Xr,qr,Yr,u),s&&(h.uv=xi.getInterpolatedAttribute(s,a,c,l,u,new Je)),r&&(h.uv1=xi.getInterpolatedAttribute(r,a,c,l,u,new Je)),o&&(h.normal=xi.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};xi.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=u}return h}var _n=class i extends nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(x,p,f,T,w,y,R,E,A,D,M){let v=y/A,U=R/D,P=y/2,N=R/2,F=E/2,k=A+1,X=D+1,K=0,G=0,B=new z;for(let J=0;J<X;J++){let ne=J*U-N;for(let ge=0;ge<k;ge++){let Se=ge*v-P;B[x]=Se*T,B[p]=ne*w,B[f]=F,l.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[f]=E>0?1:-1,h.push(B.x,B.y,B.z),u.push(ge/A),u.push(1-J/D),K+=1}}for(let J=0;J<D;J++)for(let ne=0;ne<A;ne++){let ge=d+ne+k*J,Se=d+ne+k*(J+1),Y=d+(ne+1)+k*(J+1),ee=d+(ne+1)+k*J;c.push(ge,Se,ee),c.push(Se,Y,ee),G+=6}a.addGroup(m,G,M),m+=G,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=Gi(i[t]);for(let s in n)e[s]=n[s]}return e}function Of(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Bh={clone:Gi,merge:Vt},zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new z,kc=new Je,Vc=new Je,Ft=class extends hr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,kc,Vc),t.subVectors(Vc,kc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=-90,cs=1,uo=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(ls,cs,e,t);s.layers=this.layers,this.add(s);let r=new Ft(ls,cs,e,t);r.layers=this.layers,this.add(r);let o=new Ft(ls,cs,e,t);o.layers=this.layers,this.add(o);let a=new Ft(ls,cs,e,t);a.layers=this.layers,this.add(a);let c=new Ft(ls,cs,e,t);c.layers=this.layers,this.add(c);let l=new Ft(ls,cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ur=class extends qt{constructor(e=[],t=Vi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fo=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _n(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:si});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=An),new uo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ct=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vf={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),f=this._getHandJoint(l,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Nn=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var _s=class extends qt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Bt,h=Bt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new qe,Hc=new qe,Kr=[],Gc=new ln,Hf=new qe,$s=new je,Ks=new Cn,Rn=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Gc.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(Gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Ks.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Hc.multiplyMatrices(n,hs),$s.matrixWorld=Hc,$s.raycast(e,Kr);for(let o=0,a=Kr.length;o<a;o++){let c=Kr[o];c.instanceId=r,c.object=this,t.push(c)}Kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,Go,un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pl=new z,Gf=new z,Wf=new We,Kt=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pl.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wf.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Cn,Xf=new Je(.5,.5),jr=new z,yi=class{constructor(e=new Kt,t=new Kt,n=new Kt,s=new Kt,r=new Kt,o=new Kt){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],m=r[7],g=r[8],x=r[9],p=r[10],f=r[11],T=r[12],w=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-o,m-h,f-g,R-T).normalize(),s[1].setComponents(l+o,m+h,f+g,R+T).normalize(),s[2].setComponents(l+a,m+u,f+x,R+w).normalize(),s[3].setComponents(l-a,m-u,f-x,R-w).normalize(),n)s[4].setComponents(c,d,p,y).normalize(),s[5].setComponents(l-c,m-d,f-p,R-y).normalize();else if(s[4].setComponents(l-c,m-d,f-p,R-y).normalize(),t===En)s[5].setComponents(l+c,m+d,f+p,R+y).normalize();else if(t===ir)s[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=Xf.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var po=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wc=new qe,bl=new or,Qr=new Cn,eo=new z,fr=class extends Tt{constructor(e=new nt,t=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Wc.copy(s).invert(),bl.copy(e.ray).applyMatrix4(Wc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let p=l.getX(g);eo.fromBufferAttribute(u,p),Xc(eo,p,c,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m;g<x;g++)eo.fromBufferAttribute(u,g),Xc(eo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xc(i,e,t,n,s,r,o){let a=bl.distanceSqToPoint(i);if(a<t){let c=new z;bl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fn=class extends qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Oi=class extends qt{constructor(e,t,n=On,s,r,o,a=Bt,c=Bt,l,h=ds,u=1){if(h!==ds&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dr=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zi=class i extends nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,x=[],p=n/2,f=0;T(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(m,2));function T(){let y=new z,R=new z,E=0,A=(t-e)/n;for(let D=0;D<=r;D++){let M=[],v=D/r,U=v*(t-e)+e;for(let P=0;P<=s;P++){let N=P/s,F=N*c+a,k=Math.sin(F),X=Math.cos(F);R.x=U*k,R.y=-v*n+p,R.z=U*X,u.push(R.x,R.y,R.z),y.set(k,A,X).normalize(),d.push(y.x,y.y,y.z),m.push(N,1-v),M.push(g++)}x.push(M)}for(let D=0;D<s;D++)for(let M=0;M<r;M++){let v=x[M][D],U=x[M+1][D],P=x[M+1][D+1],N=x[M][D+1];(e>0||M!==0)&&(h.push(v,U,N),E+=3),(t>0||M!==r-1)&&(h.push(U,P,N),E+=3)}l.addGroup(f,E,0),f+=E}function w(y){let R=g,E=new Je,A=new z,D=0,M=y===!0?e:t,v=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*v,0),d.push(0,v,0),m.push(.5,.5),g++;let U=g;for(let P=0;P<=s;P++){let F=P/s*c+a,k=Math.cos(F),X=Math.sin(F);A.x=M*X,A.y=p*v,A.z=M*k,u.push(A.x,A.y,A.z),d.push(0,v,0),E.x=k*.5+.5,E.y=X*.5*v+.5,m.push(E.x,E.y),g++}for(let P=0;P<s;P++){let N=R+P,F=U+P;y===!0?h.push(F,F+1,N):h.push(F+1,F,N),D+=3}l.addGroup(f,D,y===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cn=class i extends nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let T=f*d-o;for(let w=0;w<l;w++){let y=w*u-r;g.push(y,-T,0),x.push(0,0,1),p.push(w/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let T=0;T<a;T++){let w=T+l*f,y=T+l*(f+1),R=T+1+l*(f+1),E=T+1+l*f;m.push(w,y,E),m.push(y,R,E)}this.setIndex(m),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ys=class i extends nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,d=new z,m=[],g=[],x=[],p=[];for(let f=0;f<=n;f++){let T=[],w=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let E=R/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(E+y,1-w),T.push(l++)}h.push(T)}for(let f=0;f<n;f++)for(let T=0;T<t;T++){let w=h[f][T+1],y=h[f][T],R=h[f+1][T],E=h[f+1][T+1];(f!==0||o>0)&&m.push(w,y,E),(f!==n-1||c<Math.PI)&&m.push(y,R,E)}this.setIndex(m),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Et=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pr=class extends Un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mo=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function to(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _l:r=e,a=2*t-n;break;case vl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _l:o=e,c=2*n-t;break;case vl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,T=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-m)*p+(1.5+m)*x+.5*g,y=m*p-m*x;for(let R=0;R!==a;++R)r[R]=f*o[h+R]+T*o[l+R]+w*o[c+R]+y*o[u+R];return r}},_o=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},vo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&qf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=ao;var Mi=class extends hn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=tr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var Mo=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="number";var bo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ti.slerpFlat(r,0,o,l-a,o,l,c);return r}},mr=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends hn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=tr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="vector";var wo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Oh=new wo,To=class{constructor(e){this.manager=e!==void 0?e:Oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gr=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ml=new qe,qc=new z,Yc=new z,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qc.setFromMatrixPosition(e.matrixWorld),t.position.copy(qc),Yc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yc),t.updateMatrixWorld(),ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zc=new qe,js=new z,gl=new z,Sl=class extends Eo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),js.setFromMatrixPosition(e.matrixWorld),n.position.copy(js),gl.copy(n.position),gl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gl),n.updateMatrixWorld(),s.makeTranslation(-js.x,-js.y,-js.z),Zc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc,n.coordinateSystem,n.reversedDepth)}},xr=class extends Ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ii=class extends hr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wl=class extends Eo{constructor(){super(new ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new wl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ao=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gl="\\[\\]\\.:\\/",Yf=new RegExp("["+Gl+"]","g"),Wl="[^"+Gl+"]",Zf="[^"+Gl.replace("\\.","")+"]",Jf=/((?:WC+[\/:])*)/.source.replace("WC",Wl),$f=/(WCOD+)?/.source.replace("WCOD",Zf),Kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),Qf=new RegExp("^"+Jf+$f+Kf+jf+"$"),ed=["material","materials","bones","map"],Tl=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(e){let t=Qf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ed.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Tl;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ug=new Float32Array(1);function Xl(i,e,t,n){let s=td(n);switch(t){case Nl:return i*e;case Go:return i*e/s.components*s.byteLength;case Wo:return i*e/s.components*s.byteLength;case Bl:return i*e*2/s.components*s.byteLength;case Xo:return i*e*2/s.components*s.byteLength;case Fl:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case qo:return i*e*4/s.components*s.byteLength;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case $o:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case ma:case ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xa:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function td(i){switch(i){case In:case Pl:return{byteLength:1,components:1};case Ts:case Ll:case zn:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case On:case ko:case un:return{byteLength:4,components:1};case Dl:case Ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ld(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ld=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ud=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,t0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,a0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,l0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Y0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ip=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ep=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ap=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ip=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Np=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Op=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:fd,alphatest_fragment:dd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:xd,batching_vertex:_d,begin_vertex:vd,beginnormal_vertex:yd,bsdfs:Md,iridescence_fragment:bd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Rd,color_pars_vertex:Id,color_vertex:Pd,common:Ld,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:Bd,emissivemap_pars_fragment:Od,colorspace_fragment:zd,colorspace_pars_fragment:kd,envmap_fragment:Vd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Gd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:t0,envmap_vertex:Xd,fog_vertex:qd,fog_pars_vertex:Yd,fog_fragment:Zd,fog_pars_fragment:Jd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Kd,lights_lambert_fragment:jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:o0,lights_physical_pars_fragment:a0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:x0,map_particle_pars_fragment:_0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:y0,morphinstance_vertex:M0,morphcolor_vertex:b0,morphnormal_vertex:S0,morphtarget_pars_vertex:w0,morphtarget_vertex:T0,normal_fragment_begin:E0,normal_fragment_maps:A0,normal_pars_fragment:C0,normal_pars_vertex:R0,normal_vertex:I0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:N0,opaque_fragment:F0,packing:B0,premultiplied_alpha_fragment:O0,project_vertex:z0,dithering_fragment:k0,dithering_pars_fragment:V0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:X0,shadowmap_vertex:q0,shadowmask_pars_fragment:Y0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:$0,skinnormal_vertex:K0,specularmap_fragment:j0,specularmap_pars_fragment:Q0,tonemapping_fragment:ep,tonemapping_pars_fragment:tp,transmission_fragment:np,transmission_pars_fragment:ip,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:op,worldpos_vertex:ap,background_vert:lp,background_frag:cp,backgroundCube_vert:hp,backgroundCube_frag:up,cube_vert:fp,cube_frag:dp,depth_vert:pp,depth_frag:mp,distanceRGBA_vert:gp,distanceRGBA_frag:xp,equirect_vert:_p,equirect_frag:vp,linedashed_vert:yp,linedashed_frag:Mp,meshbasic_vert:bp,meshbasic_frag:Sp,meshlambert_vert:wp,meshlambert_frag:Tp,meshmatcap_vert:Ep,meshmatcap_frag:Ap,meshnormal_vert:Cp,meshnormal_frag:Rp,meshphong_vert:Ip,meshphong_frag:Pp,meshphysical_vert:Lp,meshphysical_frag:Dp,meshtoon_vert:Up,meshtoon_frag:Np,points_vert:Fp,points_frag:Bp,shadow_vert:Op,shadow_frag:zp,sprite_vert:kp,sprite_frag:Vp},me={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Vn={basic:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Vt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Vt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Vt([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Vt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Vt([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Vt([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Vt([me.common,me.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Vt([me.lights,me.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Vn.physical={uniforms:Vt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Sa={r:0,b:0,g:0},Wi=new Qt,Hp=new qe;function Gp(i,e,t,n,s,r,o){let a=new Pe(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function x(w){let y=!1,R=g(w);R===null?f(a,c):R&&R.isColor&&(f(R,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===_r)?(h===void 0&&(h=new je(new _n(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Gi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(y.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(Wi)),h.material.toneMapped=et.getTransfer(R.colorSpace)!==ct,(u!==R||d!==R.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,m=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new je(new cn(2,2),new St({name:"BackgroundMaterial",uniforms:Gi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=et.getTransfer(R.colorSpace)!==ct,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,m=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,y){w.getRGB(Sa,Hl(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,y,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:x,addToRenderList:p,dispose:T}}function Wp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,U,P,N,F){let k=!1,X=u(N,P,U);r!==X&&(r=X,l(r.object)),k=m(v,N,P,F),k&&g(v,N,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(v,U,P,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,U,P){let N=P.wireframe===!0,F=n[v.id];F===void 0&&(F={},n[v.id]=F);let k=F[U.id];k===void 0&&(k={},F[U.id]=k);let X=k[N];return X===void 0&&(X=d(c()),k[N]=X),X}function d(v){let U=[],P=[],N=[];for(let F=0;F<t;F++)U[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:N,object:v,attributes:{},index:null}}function m(v,U,P,N){let F=r.attributes,k=U.attributes,X=0,K=P.getAttributes();for(let G in K)if(K[G].location>=0){let J=F[G],ne=k[G];if(ne===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),J===void 0||J.attribute!==ne||ne&&J.data!==ne.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(v,U,P,N){let F={},k=U.attributes,X=0,K=P.getAttributes();for(let G in K)if(K[G].location>=0){let J=k[G];J===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(J=v.instanceColor));let ne={};ne.attribute=J,J&&J.data&&(ne.data=J.data),F[G]=ne,X++}r.attributes=F,r.attributesNum=X,r.index=N}function x(){let v=r.newAttributes;for(let U=0,P=v.length;U<P;U++)v[U]=0}function p(v){f(v,0)}function f(v,U){let P=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;P[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),F[v]!==U&&(i.vertexAttribDivisor(v,U),F[v]=U)}function T(){let v=r.newAttributes,U=r.enabledAttributes;for(let P=0,N=U.length;P<N;P++)U[P]!==v[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function w(v,U,P,N,F,k,X){X===!0?i.vertexAttribIPointer(v,U,P,F,k):i.vertexAttribPointer(v,U,P,N,F,k)}function y(v,U,P,N){x();let F=N.attributes,k=P.getAttributes(),X=U.defaultAttributeValues;for(let K in k){let G=k[K];if(G.location>=0){let B=F[K];if(B===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(B=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(B=v.instanceColor)),B!==void 0){let J=B.normalized,ne=B.itemSize,ge=e.get(B);if(ge===void 0)continue;let Se=ge.buffer,Y=ge.type,ee=ge.bytesPerElement,C=Y===i.INT||Y===i.UNSIGNED_INT||B.gpuType===ko;if(B.isInterleavedBufferAttribute){let S=B.data,Z=S.stride,re=B.offset;if(S.isInstancedInterleavedBuffer){for(let oe=0;oe<G.locationSize;oe++)f(G.location+oe,S.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=S.meshPerAttribute*S.count)}else for(let oe=0;oe<G.locationSize;oe++)p(G.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let oe=0;oe<G.locationSize;oe++)w(G.location+oe,ne/G.locationSize,Y,J,Z*ee,(re+ne/G.locationSize*oe)*ee,C)}else{if(B.isInstancedBufferAttribute){for(let S=0;S<G.locationSize;S++)f(G.location+S,B.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let S=0;S<G.locationSize;S++)p(G.location+S);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let S=0;S<G.locationSize;S++)w(G.location+S,ne/G.locationSize,Y,J,ne*ee,ne/G.locationSize*S*ee,C)}}else if(X!==void 0){let J=X[K];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(G.location,J);break;case 3:i.vertexAttrib3fv(G.location,J);break;case 4:i.vertexAttrib4fv(G.location,J);break;default:i.vertexAttrib1fv(G.location,J)}}}}T()}function R(){D();for(let v in n){let U=n[v];for(let P in U){let N=U[P];for(let F in N)h(N[F].object),delete N[F];delete U[P]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let U=n[v.id];for(let P in U){let N=U[P];for(let F in N)h(N[F].object),delete N[F];delete U[P]}delete n[v.id]}function A(v){for(let U in n){let P=n[U];if(P[v.id]===void 0)continue;let N=P[v.id];for(let F in N)h(N[F].object),delete N[F];delete P[v.id]}}function D(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:T}}function Xp(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function c(l,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==en&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let D=A===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==un&&!D)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function Yp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kt,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let T=r?0:n,w=T*4,y=f.clippingState||null;c.value=y,y=h(g,d,w,m);for(let R=0;R!==w;++R)y[R]=t[R];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let f=m+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<f)&&(p=new Float32Array(f));for(let w=0,y=m;w!==x;++w,y+=4)o.copy(u[w]).applyMatrix4(T,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Zp(i){let e=new WeakMap;function t(o,a){return a===Bo?o.mapping=Vi:a===Oo&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bo||a===Oo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new fo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Is=4,zh=[.125,.215,.35,.446,.526,.582],Yi=20,ql=new ii,kh=new Pe,Yl=null,Zl=0,Jl=0,$l=!1,qi=(1+Math.sqrt(5))/2,Rs=1/qi,Vh=[new z(-qi,Rs,0),new z(qi,Rs,0),new z(-Rs,0,qi),new z(Rs,0,qi),new z(0,qi,-Rs),new z(0,qi,Rs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Jp=new z,Ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Jp}=r;Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,Zl,Jl),this._renderer.xr.enabled=$l,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Hi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:zn,format:en,colorSpace:Bi,depthBuffer:!1},s=Hh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$p(r)),this._blurMaterial=Kp(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,ql)}_sceneToCubeUV(e,t,n,s,r){let c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(kh),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ni({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),p=new je(new _n,x),f=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,f=!0):(x.color.copy(kh),f=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let R=this._cubeSize;wa(s,y*R,w>2?R:0,R,R),u.setRenderTarget(s),f&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vi||e.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;wa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ql)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vh[(s-r-1)%Vh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Yi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Yi;p>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Yi}`);let f=[],T=0;for(let A=0;A<Yi;++A){let D=A/x,M=Math.exp(-D*D/2);f.push(M),A===0?T+=M:A<p&&(T+=2*M)}for(let A=0;A<f.length;A++)f[A]=f[A]/T;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let y=this._sizeLods[s],R=3*y*(s>w-Is?s-w+Is:0),E=4*(this._cubeSize-y);wa(t,R,E,3*y,2*y),c.setRenderTarget(t),c.render(u,ql)}};function $p(i){let e=[],t=[],n=[],s=i,r=i-Is+1+zh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Is?c=zh[o-i+Is-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,f=1,T=new Float32Array(x*g*m),w=new Float32Array(p*g*m),y=new Float32Array(f*g*m);for(let E=0;E<m;E++){let A=E%3*2/3-1,D=E>2?0:-1,M=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];T.set(M,x*g*E),w.set(d,p*g*E);let v=[E,E,E,E,E,E];y.set(v,f*g*E)}let R=new nt;R.setAttribute("position",new ot(T,x)),R.setAttribute("uv",new ot(w,p)),R.setAttribute("faceIndex",new ot(y,f)),e.push(R),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hh(i,e,t){let n=new jt(i,e,t);return n.texture.mapping=_r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kp(i,e,t){let n=new Float32Array(Yi),s=new z(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Gh(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Wh(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function oc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Bo||c===Oo,h=c===Vi||c===Hi;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ea(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Ea(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function em(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function l(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let T=m.array;x=m.version;for(let w=0,y=T.length;w<y;w+=3){let R=T[w+0],E=T[w+1],A=T[w+2];d.push(R,E,E,A,A,R)}}else if(g!==void 0){let T=g.array;x=g.version;for(let w=0,y=T.length/3-1;w<y;w+=3){let R=w+0,E=w+1,A=w+2;d.push(R,E,E,A,A,R)}}else return;let p=new(Vl(d)?cr:lr)(d,1);p.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function tm(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*o),t.update(m,n,1)}function l(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*o,g),t.update(m,n,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];t.update(p,n,1)}function u(d,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)l(d[f]/o,m[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,x,0,g);let f=0;for(let T=0;T<g;T++)f+=m[T]*x[T];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function im(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],w=0;m===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=a.attributes.position.count*w,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*R*4*u),A=new rr(E,y,R,u);A.type=un,A.needsUpdate=!0;let D=w*4;for(let v=0;v<u;v++){let U=p[v],P=f[v],N=T[v],F=y*R*4*v;for(let k=0;k<U.count;k++){let X=k*D;m===!0&&(s.fromBufferAttribute(U,k),E[F+X+0]=s.x,E[F+X+1]=s.y,E[F+X+2]=s.z,E[F+X+3]=0),g===!0&&(s.fromBufferAttribute(P,k),E[F+X+4]=s.x,E[F+X+5]=s.y,E[F+X+6]=s.z,E[F+X+7]=0),x===!0&&(s.fromBufferAttribute(N,k),E[F+X+8]=s.x,E[F+X+9]=s.y,E[F+X+10]=s.z,E[F+X+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Je(y,R)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var cu=new qt,Xh=new Oi(1,1),hu=new rr,uu=new ho,fu=new ur,qh=[],Yh=[],Zh=new Float32Array(16),Jh=new Float32Array(9),$h=new Float32Array(4);function Ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ca(i,e){let t=Yh[e];t===void 0&&(t=new Int32Array(e),Yh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;$h.set(n),i.uniformMatrix2fv(this.addr,!1,$h),Lt(t,n)}}function hm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),Lt(t,n)}}function um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),Lt(t,n)}}function fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xh.compareFunction=Ol,r=Xh):r=cu,t.setTexture2D(e||r,s)}function Mm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uu,s)}function bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fu,s)}function Sm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hu,s)}function wm(i){switch(i){case 5126:return rm;case 35664:return om;case 35665:return am;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return fm;case 35667:case 35671:return dm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return xm;case 36295:return _m;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Sm}}function Tm(i,e){i.uniform1fv(this.addr,e)}function Em(i,e){let t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Am(i,e){let t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function Cm(i,e){let t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function Rm(i,e){let t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Im(i,e){let t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Pm(i,e){let t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lm(i,e){i.uniform1iv(this.addr,e)}function Dm(i,e){i.uniform2iv(this.addr,e)}function Um(i,e){i.uniform3iv(this.addr,e)}function Nm(i,e){i.uniform4iv(this.addr,e)}function Fm(i,e){i.uniform1uiv(this.addr,e)}function Bm(i,e){i.uniform2uiv(this.addr,e)}function Om(i,e){i.uniform3uiv(this.addr,e)}function zm(i,e){i.uniform4uiv(this.addr,e)}function km(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cu,r[o])}function Vm(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||uu,r[o])}function Hm(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fu,r[o])}function Gm(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hu,r[o])}function Wm(i){switch(i){case 5126:return Tm;case 35664:return Em;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Im;case 35676:return Pm;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Bm;case 36295:return Om;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}var jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wm(t.type)}},Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wm(t.type)}},ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function Kh(i,e){i.seq.push(e),i.map[e.id]=e}function Xm(i,e,t){let n=i.name,s=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),o=Kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Kh(t,l===void 0?new jl(a,i,e):new Ql(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ec(a),Kh(t,u)),t=u}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Xm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qm=37297,Ym=0;function Zm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qh=new We;function Jm(i){et._getMatrix(Qh,et.workingColorSpace,i);let e=`mat3( ${Qh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case nr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function eu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zm(i.getShaderSource(e),a)}else return r}function $m(i,e){let t=Jm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Km(i,e){let t;switch(e){case xh:t="Linear";break;case _h:t="Reinhard";break;case vh:t="Cineon";break;case Fo:t="ACESFilmic";break;case Mh:t="AgX";break;case bh:t="Neutral";break;case yh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ta=new z;function jm(){et.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function e1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function wr(i){return i!==""}function tu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace(n1,s1)}var i1=new Map;function s1(i,e){let t=Ye[e];if(t===void 0){let n=i1.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tc(t)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(r1,o1)}function o1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function a1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Co?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function l1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Hi:e="ENVMAP_TYPE_CUBE";break;case _r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function c1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hi:e="ENVMAP_MODE_REFRACTION";break}return e}function h1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case No:e="ENVMAP_BLENDING_MULTIPLY";break;case mh:e="ENVMAP_BLENDING_MIX";break;case gh:e="ENVMAP_BLENDING_ADD";break}return e}function u1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function f1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=a1(t),l=l1(t),h=c1(t),u=h1(t),d=u1(t),m=Qm(t),g=e1(r),x=s.createProgram(),p,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wr).join(`
`),f.length>0&&(f+=`
`)):(p=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),f=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ri?Km("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,$m("linearToOutputTexel",t.outputColorSpace),jm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),o=tc(o),o=tu(o,t),o=nu(o,t),a=tc(a),a=tu(a,t),a=nu(a,t),o=iu(o),a=iu(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=T+p+o,y=T+f+a,R=jh(s,s.VERTEX_SHADER,w),E=jh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(U){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(R)||"",F=s.getShaderInfoLog(E)||"",k=P.trim(),X=N.trim(),K=F.trim(),G=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,E);else{let J=eu(s,R,"vertex"),ne=eu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+J+`
`+ne)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(X===""||K==="")&&(B=!1);B&&(U.diagnostics={runnable:G,programLog:k,vertexShader:{log:X,prefix:p},fragmentShader:{log:K,prefix:f}})}s.deleteShader(R),s.deleteShader(E),D=new Ps(s,x),M=t1(s,x)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,qm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ym++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var d1=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ic(e),t.set(e,n)),n}},ic=class{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}};function p1(i,e,t,n,s,r,o){let a=new ar,c=new nc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,v,U,P,N){let F=P.fog,k=N.geometry,X=M.isMeshStandardMaterial?P.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),G=K&&K.mapping===_r?K.image.height:null,B=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let J=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=J!==void 0?J.length:0,ge=0;k.morphAttributes.position!==void 0&&(ge=1),k.morphAttributes.normal!==void 0&&(ge=2),k.morphAttributes.color!==void 0&&(ge=3);let Se,Y,ee,C;if(B){let rt=Vn[B];Se=rt.vertexShader,Y=rt.fragmentShader}else Se=M.vertexShader,Y=M.fragmentShader,c.update(M),ee=c.getVertexShaderID(M),C=c.getFragmentShaderID(M);let S=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),re=N.isInstancedMesh===!0,oe=N.isBatchedMesh===!0,de=!!M.map,Fe=!!M.matcap,L=!!K,He=!!M.aoMap,De=!!M.lightMap,Ie=!!M.bumpMap,_e=!!M.normalMap,Qe=!!M.displacementMap,Me=!!M.emissiveMap,Ve=!!M.metalnessMap,yt=!!M.roughnessMap,ht=M.anisotropy>0,I=M.clearcoat>0,_=M.dispersion>0,q=M.iridescence>0,te=M.sheen>0,se=M.transmission>0,Q=ht&&!!M.anisotropyMap,Ee=I&&!!M.clearcoatMap,ue=I&&!!M.clearcoatNormalMap,Te=I&&!!M.clearcoatRoughnessMap,Ce=q&&!!M.iridescenceMap,ce=q&&!!M.iridescenceThicknessMap,ye=te&&!!M.sheenColorMap,ze=te&&!!M.sheenRoughnessMap,Le=!!M.specularMap,xe=!!M.specularColorMap,Xe=!!M.specularIntensityMap,O=se&&!!M.transmissionMap,he=se&&!!M.thicknessMap,pe=!!M.gradientMap,we=!!M.alphaMap,ae=M.alphaTest>0,ie=!!M.alphaHash,Re=!!M.extensions,Ge=ri;M.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let pt={shaderID:B,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:Y,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:C,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:oe,batchingColor:oe&&N._colorsTexture!==null,instancing:re,instancingColor:re&&N.instanceColor!==null,instancingMorph:re&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:S===null?i.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Bi,alphaToCoverage:!!M.alphaToCoverage,map:de,matcap:Fe,envMap:L,envMapMode:L&&K.mapping,envMapCubeUVHeight:G,aoMap:He,lightMap:De,bumpMap:Ie,normalMap:_e,displacementMap:d&&Qe,emissiveMap:Me,normalMapObjectSpace:_e&&M.normalMapType===Eh,normalMapTangentSpace:_e&&M.normalMapType===Ma,metalnessMap:Ve,roughnessMap:yt,anisotropy:ht,anisotropyMap:Q,clearcoat:I,clearcoatMap:Ee,clearcoatNormalMap:ue,clearcoatRoughnessMap:Te,dispersion:_,iridescence:q,iridescenceMap:Ce,iridescenceThicknessMap:ce,sheen:te,sheenColorMap:ye,sheenRoughnessMap:ze,specularMap:Le,specularColorMap:xe,specularIntensityMap:Xe,transmission:se,transmissionMap:O,thicknessMap:he,gradientMap:pe,opaque:M.transparent===!1&&M.blending===Ni&&M.alphaToCoverage===!1,alphaMap:we,alphaTest:ae,alphaHash:ie,combine:M.combine,mapUv:de&&x(M.map.channel),aoMapUv:He&&x(M.aoMap.channel),lightMapUv:De&&x(M.lightMap.channel),bumpMapUv:Ie&&x(M.bumpMap.channel),normalMapUv:_e&&x(M.normalMap.channel),displacementMapUv:Qe&&x(M.displacementMap.channel),emissiveMapUv:Me&&x(M.emissiveMap.channel),metalnessMapUv:Ve&&x(M.metalnessMap.channel),roughnessMapUv:yt&&x(M.roughnessMap.channel),anisotropyMapUv:Q&&x(M.anisotropyMap.channel),clearcoatMapUv:Ee&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(M.sheenRoughnessMap.channel),specularMapUv:Le&&x(M.specularMap.channel),specularColorMapUv:xe&&x(M.specularColorMap.channel),specularIntensityMapUv:Xe&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:he&&x(M.thicknessMap.channel),alphaMapUv:we&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_e||ht),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(de||we),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ge,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:de&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:Me&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===at,flipSided:M.side===Ot,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Re&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&M.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function f(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)v.push(U),v.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(T(v,M),w(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function T(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function w(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let v=g[M.type],U;if(v){let P=Vn[v];U=Bh.clone(P.uniforms)}else U=M.uniforms;return U}function R(M,v){let U;for(let P=0,N=h.length;P<N;P++){let F=h[P];if(F.cacheKey===v){U=F,++U.usedTimes;break}}return U===void 0&&(U=new f1(i,v,M,r),h.push(U)),U}function E(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:D}}function m1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ru(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ou(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,m,g,x,p){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=p),e++,f}function a(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||g1),n.length>1&&n.sort(d||ru),s.length>1&&s.sort(d||ru)}function h(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function x1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ou,i.set(n,[o])):s>=r.length?(o=new ou,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Pe};break;case"SpotLight":t={position:new z,direction:new z,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function v1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var y1=0;function M1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b1(i){let e=new _1,t=v1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new qe,o=new qe;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,x=0,p=0,f=0,T=0,w=0,y=0,R=0,E=0,A=0;l.sort(M1);for(let M=0,v=l.length;M<v;M++){let U=l[M],P=U.color,N=U.intensity,F=U.distance,k=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=P.r*N,u+=P.g*N,d+=P.b*N;else if(U.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(U.sh.coefficients[X],N);A++}else if(U.isDirectionalLight){let X=e.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,G=t.get(U);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=U.shadow.matrix,T++}n.directional[m]=X,m++}else if(U.isSpotLight){let X=e.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(P).multiplyScalar(N),X.distance=F,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,n.spot[x]=X;let K=U.shadow;if(U.map&&(n.spotLightMap[R]=U.map,R++,K.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[x]=K.matrix,U.castShadow){let G=t.get(U);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=k,y++}x++}else if(U.isRectAreaLight){let X=e.get(U);X.color.copy(P).multiplyScalar(N),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),n.rectArea[p]=X,p++}else if(U.isPointLight){let X=e.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),X.distance=U.distance,X.decay=U.decay,U.castShadow){let K=U.shadow,G=t.get(U);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=U.shadow.matrix,w++}n.point[g]=X,g++}else if(U.isHemisphereLight){let X=e.get(U);X.skyColor.copy(U.color).multiplyScalar(N),X.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[f]=X,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==p||D.hemiLength!==f||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==y||D.numSpotMaps!==R||D.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,D.directionalLength=m,D.pointLength=g,D.spotLength=x,D.rectAreaLength=p,D.hemiLength=f,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=y,D.numSpotMaps=R,D.numLightProbes=A,n.version=y1++)}function c(l,h){let u=0,d=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){let w=l[f];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(w.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(w.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function au(i){let e=new b1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function S1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new au(i),e.set(s,[a])):r>=o.length?(a=new au(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E1(i,e,t){let n=new yi,s=new Je,r=new Je,o=new lt,a=new mo({depthPacking:Th}),c=new go,l={},h=t.maxTextureSize,u={[Qn]:Ot,[Ot]:Qn,[at]:at},d=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:w1,fragmentShader:T1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new nt;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let f=this.type;this.render=function(E,A,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),P=i.state;P.setBlending(si),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=f!==Bn&&this.type===Bn,F=f===Bn&&this.type!==Bn;for(let k=0,X=E.length;k<X;k++){let K=E[k],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let B=G.getFrameExtents();if(s.multiply(B),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,G.mapSize.y=r.y)),G.map===null||N===!0||F===!0){let ne=this.type!==Bn?{minFilter:Bt,magFilter:Bt}:{};G.map!==null&&G.map.dispose(),G.map=new jt(s.x,s.y,ne),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let J=G.getViewportCount();for(let ne=0;ne<J;ne++){let ge=G.getViewport(ne);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),P.viewport(o),G.updateMatrices(K,ne),n=G.getFrustum(),y(A,D,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Bn&&T(G,D),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(M,v,U)};function T(E,A){let D=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new jt(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,D,d,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,D,m,x,null)}function w(E,A,D,M){let v=null,U=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)v=U;else if(v=D.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=v.uuid,N=A.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let k=F[N];k===void 0&&(k=v.clone(),F[N]=k,A.addEventListener("dispose",R)),v=k}if(v.visible=A.visible,v.wireframe=A.wireframe,M===Bn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=i.properties.get(v);P.light=D}return v}function y(E,A,D,M,v){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Bn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let N=e.update(E),F=E.material;if(Array.isArray(F)){let k=N.groups;for(let X=0,K=k.length;X<K;X++){let G=k[X],B=F[G.materialIndex];if(B&&B.visible){let J=w(E,B,M,v);E.onBeforeShadow(i,E,A,D,N,J,G),i.renderBufferDirect(D,null,N,J,E,G),E.onAfterShadow(i,E,A,D,N,J,G)}}}else if(F.visible){let k=w(E,F,M,v);E.onBeforeShadow(i,E,A,D,N,k,null),i.renderBufferDirect(D,null,N,k,E,null),E.onAfterShadow(i,E,A,D,N,k,null)}}let P=E.children;for(let N=0,F=P.length;N<F;N++)y(P[N],A,D,M,v)}function R(E){E.target.removeEventListener("dispose",R);for(let D in l){let M=l[D],v=E.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var A1={[Ro]:ws,[Io]:Do,[Po]:Uo,[Fi]:Lo,[ws]:Ro,[Do]:Io,[Uo]:Po,[Lo]:Fi};function C1(i,e){function t(){let O=!1,he=new lt,pe=null,we=new lt(0,0,0,0);return{setMask:function(ae){pe!==ae&&!O&&(i.colorMask(ae,ae,ae,ae),pe=ae)},setLocked:function(ae){O=ae},setClear:function(ae,ie,Re,Ge,pt){pt===!0&&(ae*=Ge,ie*=Ge,Re*=Ge),he.set(ae,ie,Re,Ge),we.equals(he)===!1&&(i.clearColor(ae,ie,Re,Ge),we.copy(he))},reset:function(){O=!1,pe=null,we.set(-1,0,0,0)}}}function n(){let O=!1,he=!1,pe=null,we=null,ae=null;return{setReversed:function(ie){if(he!==ie){let Re=e.get("EXT_clip_control");ie?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),he=ie;let Ge=ae;ae=null,this.setClear(Ge)}},getReversed:function(){return he},setTest:function(ie){ie?S(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(ie){pe!==ie&&!O&&(i.depthMask(ie),pe=ie)},setFunc:function(ie){if(he&&(ie=A1[ie]),we!==ie){switch(ie){case Ro:i.depthFunc(i.NEVER);break;case ws:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ie}},setLocked:function(ie){O=ie},setClear:function(ie){ae!==ie&&(he&&(ie=1-ie),i.clearDepth(ie),ae=ie)},reset:function(){O=!1,pe=null,we=null,ae=null,he=!1}}}function s(){let O=!1,he=null,pe=null,we=null,ae=null,ie=null,Re=null,Ge=null,pt=null;return{setTest:function(rt){O||(rt?S(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(rt){he!==rt&&!O&&(i.stencilMask(rt),he=rt)},setFunc:function(rt,qn,Ln){(pe!==rt||we!==qn||ae!==Ln)&&(i.stencilFunc(rt,qn,Ln),pe=rt,we=qn,ae=Ln)},setOp:function(rt,qn,Ln){(ie!==rt||Re!==qn||Ge!==Ln)&&(i.stencilOp(rt,qn,Ln),ie=rt,Re=qn,Ge=Ln)},setLocked:function(rt){O=rt},setClear:function(rt){pt!==rt&&(i.clearStencil(rt),pt=rt)},reset:function(){O=!1,he=null,pe=null,we=null,ae=null,ie=null,Re=null,Ge=null,pt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,T=null,w=null,y=null,R=null,E=null,A=new Pe(0,0,0),D=0,M=!1,v=null,U=null,P=null,N=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,K=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=K>=2);let B=null,J={},ne=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Se=new lt().fromArray(ne),Y=new lt().fromArray(ge);function ee(O,he,pe,we){let ae=new Uint8Array(4),ie=i.createTexture();i.bindTexture(O,ie),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<pe;Re++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(he+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ie}let C={};C[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),C[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),C[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),S(i.DEPTH_TEST),o.setFunc(Fi),Ie(!1),_e(El),S(i.CULL_FACE),He(si);function S(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Z(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function re(O,he){return u[O]!==he?(i.bindFramebuffer(O,he),u[O]=he,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function oe(O,he){let pe=m,we=!1;if(O){pe=d.get(he),pe===void 0&&(pe=[],d.set(he,pe));let ae=O.textures;if(pe.length!==ae.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Re=ae.length;ie<Re;ie++)pe[ie]=i.COLOR_ATTACHMENT0+ie;pe.length=ae.length,we=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,we=!0);we&&i.drawBuffers(pe)}function de(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Fe={[vi]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[Qc]:i.FUNC_REVERSE_SUBTRACT};Fe[eh]=i.MIN,Fe[th]=i.MAX;let L={[nh]:i.ZERO,[ih]:i.ONE,[sh]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[hh]:i.SRC_ALPHA_SATURATE,[lh]:i.DST_COLOR,[oh]:i.DST_ALPHA,[rh]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[ch]:i.ONE_MINUS_DST_COLOR,[ah]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[dh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function He(O,he,pe,we,ae,ie,Re,Ge,pt,rt){if(O===si){x===!0&&(Z(i.BLEND),x=!1);return}if(x===!1&&(S(i.BLEND),x=!0),O!==Kc){if(O!==p||rt!==M){if((f!==vi||y!==vi)&&(i.blendEquation(i.FUNC_ADD),f=vi,y=vi),rt)switch(O){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}T=null,w=null,R=null,E=null,A.set(0,0,0),D=0,p=O,M=rt}return}ae=ae||he,ie=ie||pe,Re=Re||we,(he!==f||ae!==y)&&(i.blendEquationSeparate(Fe[he],Fe[ae]),f=he,y=ae),(pe!==T||we!==w||ie!==R||Re!==E)&&(i.blendFuncSeparate(L[pe],L[we],L[ie],L[Re]),T=pe,w=we,R=ie,E=Re),(Ge.equals(A)===!1||pt!==D)&&(i.blendColor(Ge.r,Ge.g,Ge.b,pt),A.copy(Ge),D=pt),p=O,M=!1}function De(O,he){O.side===at?Z(i.CULL_FACE):S(i.CULL_FACE);let pe=O.side===Ot;he&&(pe=!pe),Ie(pe),O.blending===Ni&&O.transparent===!1?He(si):He(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let we=O.stencilWrite;a.setTest(we),we&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?S(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(O){v!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),v=O)}function _e(O){O!==Jc?(S(i.CULL_FACE),O!==U&&(O===El?i.cullFace(i.BACK):O===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),U=O}function Qe(O){O!==P&&(X&&i.lineWidth(O),P=O)}function Me(O,he,pe){O?(S(i.POLYGON_OFFSET_FILL),(N!==he||F!==pe)&&(i.polygonOffset(he,pe),N=he,F=pe)):Z(i.POLYGON_OFFSET_FILL)}function Ve(O){O?S(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function yt(O){O===void 0&&(O=i.TEXTURE0+k-1),B!==O&&(i.activeTexture(O),B=O)}function ht(O,he,pe){pe===void 0&&(B===null?pe=i.TEXTURE0+k-1:pe=B);let we=J[pe];we===void 0&&(we={type:void 0,texture:void 0},J[pe]=we),(we.type!==O||we.texture!==he)&&(B!==pe&&(i.activeTexture(pe),B=pe),i.bindTexture(O,he||C[O]),we.type=O,we.texture=he)}function I(){let O=J[B];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(O){Se.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Se.copy(O))}function ze(O){Y.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function Le(O,he){let pe=l.get(he);pe===void 0&&(pe=new WeakMap,l.set(he,pe));let we=pe.get(O);we===void 0&&(we=i.getUniformBlockIndex(he,O.name),pe.set(O,we))}function xe(O,he){let we=l.get(he).get(O);c.get(he)!==we&&(i.uniformBlockBinding(he,we,O.__bindingPointIndex),c.set(he,we))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,J={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,T=null,w=null,y=null,R=null,E=null,A=new Pe(0,0,0),D=0,M=!1,v=null,U=null,P=null,N=null,F=null,Se.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:S,disable:Z,bindFramebuffer:re,drawBuffers:oe,useProgram:de,setBlending:He,setMaterial:De,setFlipSided:Ie,setCullFace:_e,setLineWidth:Qe,setPolygonOffset:Me,setScissorTest:Ve,activeTexture:yt,bindTexture:ht,unbindTexture:I,compressedTexImage2D:_,compressedTexImage3D:q,texImage2D:Ce,texImage3D:ce,updateUBOMapping:Le,uniformBlockBinding:xe,texStorage2D:ue,texStorage3D:Te,texSubImage2D:te,texSubImage3D:se,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ee,scissor:ye,viewport:ze,reset:Xe}}function R1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,_){return m?new OffscreenCanvas(I,_):sr("canvas")}function x(I,_,q){let te=1,se=ht(I);if((se.width>q||se.height>q)&&(te=q/Math.max(se.width,se.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(te*se.width),Ee=Math.floor(te*se.height);u===void 0&&(u=g(Q,Ee));let ue=_?g(Q,Ee):u;return ue.width=Q,ue.height=Ee,ue.getContext("2d").drawImage(I,0,0,Q,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+Ee+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function p(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,_,q,te,se=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=_;if(_===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),_===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),_===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),_===i.RGBA){let Ee=se?nr:et.getTransfer(te);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=Ee===ct?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(I,_){let q;return I?_===null||_===On||_===Es?q=i.DEPTH24_STENCIL8:_===un?q=i.DEPTH32F_STENCIL8:_===Ts&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===On||_===Es?q=i.DEPTH_COMPONENT24:_===un?q=i.DEPTH_COMPONENT32F:_===Ts&&(q=i.DEPTH_COMPONENT16),q}function R(I,_){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bt&&I.minFilter!==An?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function E(I){let _=I.target;_.removeEventListener("dispose",E),D(_),_.isVideoTexture&&h.delete(_)}function A(I){let _=I.target;_.removeEventListener("dispose",A),v(_)}function D(I){let _=n.get(I);if(_.__webglInit===void 0)return;let q=I.source,te=d.get(q);if(te){let se=te[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(I),Object.keys(te).length===0&&d.delete(q)}n.remove(I)}function M(I){let _=n.get(I);i.deleteTexture(_.__webglTexture);let q=I.source,te=d.get(q);delete te[_.__cacheKey],o.memory.textures--}function v(I){let _=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(_.__webglFramebuffer[te]))for(let se=0;se<_.__webglFramebuffer[te].length;se++)i.deleteFramebuffer(_.__webglFramebuffer[te][se]);else i.deleteFramebuffer(_.__webglFramebuffer[te]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[te])}else{if(Array.isArray(_.__webglFramebuffer))for(let te=0;te<_.__webglFramebuffer.length;te++)i.deleteFramebuffer(_.__webglFramebuffer[te]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let te=0;te<_.__webglColorRenderbuffer.length;te++)_.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[te]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let q=I.textures;for(let te=0,se=q.length;te<se;te++){let Q=n.get(q[te]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(q[te])}n.remove(I)}let U=0;function P(){U=0}function N(){let I=U;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function F(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function k(I,_){let q=n.get(I);if(I.isVideoTexture&&Ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(q,I,_);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function X(I,_){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){C(q,I,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function K(I,_){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){C(q,I,_);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function G(I,_){let q=n.get(I);if(I.version>0&&q.__version!==I.version){S(q,I,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let B={[ro]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},J={[Bt]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},ne={[Ah]:i.NEVER,[Dh]:i.ALWAYS,[Ch]:i.LESS,[Ol]:i.LEQUAL,[Rh]:i.EQUAL,[Lh]:i.GEQUAL,[Ih]:i.GREATER,[Ph]:i.NOTEQUAL};function ge(I,_){if(_.type===un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===An||_.magFilter===zo||_.magFilter===vr||_.magFilter===Si||_.minFilter===An||_.minFilter===zo||_.minFilter===vr||_.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,B[_.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,B[_.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,B[_.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[_.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[_.minFilter]),_.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ne[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==vr&&_.minFilter!==Si||_.type===un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Se(I,_){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",E));let te=_.source,se=d.get(te);se===void 0&&(se={},d.set(te,se));let Q=F(_);if(Q!==I.__cacheKey){se[Q]===void 0&&(se[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),se[Q].usedTimes++;let Ee=se[I.__cacheKey];Ee!==void 0&&(se[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(_)),I.__cacheKey=Q,I.__webglTexture=se[Q].texture}return q}function Y(I,_,q){return Math.floor(Math.floor(I/q)/_)}function ee(I,_,q,te){let Q=I.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,q,te,_.data);else{Q.sort((ce,ye)=>ce.start-ye.start);let Ee=0;for(let ce=1;ce<Q.length;ce++){let ye=Q[Ee],ze=Q[ce],Le=ye.start+ye.count,xe=Y(ze.start,_.width,4),Xe=Y(ye.start,_.width,4);ze.start<=Le+1&&xe===Xe&&Y(ze.start+ze.count-1,_.width,4)===xe?ye.count=Math.max(ye.count,ze.start+ze.count-ye.start):(++Ee,Q[Ee]=ze)}Q.length=Ee+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ce=0,ye=Q.length;ce<ye;ce++){let ze=Q[ce],Le=Math.floor(ze.start/4),xe=Math.ceil(ze.count/4),Xe=Le%_.width,O=Math.floor(Le/_.width),he=xe,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Xe,O,he,pe,q,te,_.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function C(I,_,q){let te=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(te=i.TEXTURE_3D);let se=Se(I,_),Q=_.source;t.bindTexture(te,I.__webglTexture,i.TEXTURE0+q);let Ee=n.get(Q);if(Q.version!==Ee.__version||se===!0){t.activeTexture(i.TEXTURE0+q);let ue=et.getPrimaries(et.workingColorSpace),Te=_.colorSpace===oi?null:et.getPrimaries(_.colorSpace),Ce=_.colorSpace===oi||ue===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ce=x(_.image,!1,s.maxTextureSize);ce=yt(_,ce);let ye=r.convert(_.format,_.colorSpace),ze=r.convert(_.type),Le=w(_.internalFormat,ye,ze,_.colorSpace,_.isVideoTexture);ge(te,_);let xe,Xe=_.mipmaps,O=_.isVideoTexture!==!0,he=Ee.__version===void 0||se===!0,pe=Q.dataReady,we=R(_,ce);if(_.isDepthTexture)Le=y(_.format===As,_.type),he&&(O?t.texStorage2D(i.TEXTURE_2D,1,Le,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Le,ce.width,ce.height,0,ye,ze,null));else if(_.isDataTexture)if(Xe.length>0){O&&he&&t.texStorage2D(i.TEXTURE_2D,we,Le,Xe[0].width,Xe[0].height);for(let ae=0,ie=Xe.length;ae<ie;ae++)xe=Xe[ae],O?pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,ye,ze,xe.data):t.texImage2D(i.TEXTURE_2D,ae,Le,xe.width,xe.height,0,ye,ze,xe.data);_.generateMipmaps=!1}else O?(he&&t.texStorage2D(i.TEXTURE_2D,we,Le,ce.width,ce.height),pe&&ee(_,ce,ye,ze)):t.texImage2D(i.TEXTURE_2D,0,Le,ce.width,ce.height,0,ye,ze,ce.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){O&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Le,Xe[0].width,Xe[0].height,ce.depth);for(let ae=0,ie=Xe.length;ae<ie;ae++)if(xe=Xe[ae],_.format!==en)if(ye!==null)if(O){if(pe)if(_.layerUpdates.size>0){let Re=Xl(xe.width,xe.height,_.format,_.type);for(let Ge of _.layerUpdates){let pt=xe.data.subarray(Ge*Re/xe.data.BYTES_PER_ELEMENT,(Ge+1)*Re/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ge,xe.width,xe.height,1,ye,pt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,xe.width,xe.height,ce.depth,ye,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Le,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,xe.width,xe.height,ce.depth,ye,ze,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Le,xe.width,xe.height,ce.depth,0,ye,ze,xe.data)}else{O&&he&&t.texStorage2D(i.TEXTURE_2D,we,Le,Xe[0].width,Xe[0].height);for(let ae=0,ie=Xe.length;ae<ie;ae++)xe=Xe[ae],_.format!==en?ye!==null?O?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,ye,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Le,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe.width,xe.height,ye,ze,xe.data):t.texImage2D(i.TEXTURE_2D,ae,Le,xe.width,xe.height,0,ye,ze,xe.data)}else if(_.isDataArrayTexture)if(O){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Le,ce.width,ce.height,ce.depth),pe)if(_.layerUpdates.size>0){let ae=Xl(ce.width,ce.height,_.format,_.type);for(let ie of _.layerUpdates){let Re=ce.data.subarray(ie*ae/ce.data.BYTES_PER_ELEMENT,(ie+1)*ae/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,ye,ze,Re)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,ze,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ce.width,ce.height,ce.depth,0,ye,ze,ce.data);else if(_.isData3DTexture)O?(he&&t.texStorage3D(i.TEXTURE_3D,we,Le,ce.width,ce.height,ce.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,ze,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ce.width,ce.height,ce.depth,0,ye,ze,ce.data);else if(_.isFramebufferTexture){if(he)if(O)t.texStorage2D(i.TEXTURE_2D,we,Le,ce.width,ce.height);else{let ae=ce.width,ie=ce.height;for(let Re=0;Re<we;Re++)t.texImage2D(i.TEXTURE_2D,Re,Le,ae,ie,0,ye,ze,null),ae>>=1,ie>>=1}}else if(Xe.length>0){if(O&&he){let ae=ht(Xe[0]);t.texStorage2D(i.TEXTURE_2D,we,Le,ae.width,ae.height)}for(let ae=0,ie=Xe.length;ae<ie;ae++)xe=Xe[ae],O?pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ye,ze,xe):t.texImage2D(i.TEXTURE_2D,ae,Le,ye,ze,xe);_.generateMipmaps=!1}else if(O){if(he){let ae=ht(ce);t.texStorage2D(i.TEXTURE_2D,we,Le,ae.width,ae.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,ze,ce)}else t.texImage2D(i.TEXTURE_2D,0,Le,ye,ze,ce);p(_)&&f(te),Ee.__version=Q.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function S(I,_,q){if(_.image.length!==6)return;let te=Se(I,_),se=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let Q=n.get(se);if(se.version!==Q.__version||te===!0){t.activeTexture(i.TEXTURE0+q);let Ee=et.getPrimaries(et.workingColorSpace),ue=_.colorSpace===oi?null:et.getPrimaries(_.colorSpace),Te=_.colorSpace===oi||Ee===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ce=_.isCompressedTexture||_.image[0].isCompressedTexture,ce=_.image[0]&&_.image[0].isDataTexture,ye=[];for(let ie=0;ie<6;ie++)!Ce&&!ce?ye[ie]=x(_.image[ie],!0,s.maxCubemapSize):ye[ie]=ce?_.image[ie].image:_.image[ie],ye[ie]=yt(_,ye[ie]);let ze=ye[0],Le=r.convert(_.format,_.colorSpace),xe=r.convert(_.type),Xe=w(_.internalFormat,Le,xe,_.colorSpace),O=_.isVideoTexture!==!0,he=Q.__version===void 0||te===!0,pe=se.dataReady,we=R(_,ze);ge(i.TEXTURE_CUBE_MAP,_);let ae;if(Ce){O&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Xe,ze.width,ze.height);for(let ie=0;ie<6;ie++){ae=ye[ie].mipmaps;for(let Re=0;Re<ae.length;Re++){let Ge=ae[Re];_.format!==en?Le!==null?O?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,Ge.width,Ge.height,Le,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,Xe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,Ge.width,Ge.height,Le,xe,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,Xe,Ge.width,Ge.height,0,Le,xe,Ge.data)}}}else{if(ae=_.mipmaps,O&&he){ae.length>0&&we++;let ie=ht(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Xe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ye[ie].width,ye[ie].height,Le,xe,ye[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Xe,ye[ie].width,ye[ie].height,0,Le,xe,ye[ie].data);for(let Re=0;Re<ae.length;Re++){let pt=ae[Re].image[ie].image;O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,pt.width,pt.height,Le,xe,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,Xe,pt.width,pt.height,0,Le,xe,pt.data)}}else{O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Le,xe,ye[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Xe,Le,xe,ye[ie]);for(let Re=0;Re<ae.length;Re++){let Ge=ae[Re];O?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,Le,xe,Ge.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,Xe,Le,xe,Ge.image[ie])}}}p(_)&&f(i.TEXTURE_CUBE_MAP),Q.__version=se.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function Z(I,_,q,te,se,Q){let Ee=r.convert(q.format,q.colorSpace),ue=r.convert(q.type),Te=w(q.internalFormat,Ee,ue,q.colorSpace),Ce=n.get(_),ce=n.get(q);if(ce.__renderTarget=_,!Ce.__hasExternalTextures){let ye=Math.max(1,_.width>>Q),ze=Math.max(1,_.height>>Q);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Te,ye,ze,_.depth,0,Ee,ue,null):t.texImage2D(se,Q,Te,ye,ze,0,Ee,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Me(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,se,ce.__webglTexture,0,Qe(_)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,se,ce.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),_.depthBuffer){let te=_.depthTexture,se=te&&te.isDepthTexture?te.type:null,Q=y(_.stencilBuffer,se),Ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Qe(_);Me(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Q,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,I)}else{let te=_.textures;for(let se=0;se<te.length;se++){let Q=te[se],Ee=r.convert(Q.format,Q.colorSpace),ue=r.convert(Q.type),Te=w(Q.internalFormat,Ee,ue,Q.colorSpace),Ce=Qe(_);q&&Me(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Te,_.width,_.height):Me(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Te,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(_.depthTexture);te.__renderTarget=_,(!te.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k(_.depthTexture,0);let se=te.__webglTexture,Q=Qe(_);if(_.depthTexture.format===ds)Me(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(_.depthTexture.format===As)Me(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function de(I){let _=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),te){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=te}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let te=I.texture.mipmaps;te&&te.length>0?oe(_.__webglFramebuffer[0],I):oe(_.__webglFramebuffer,I)}else if(q){_.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[te]),_.__webglDepthbuffer[te]===void 0)_.__webglDepthbuffer[te]=i.createRenderbuffer(),re(_.__webglDepthbuffer[te],I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Q)}}else{let te=I.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),re(_.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(I,_,q){let te=n.get(I);_!==void 0&&Z(te.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&de(I)}function L(I){let _=I.texture,q=n.get(I),te=n.get(_);I.addEventListener("dispose",A);let se=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ee=se.length>1;if(Ee||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=_.version,o.memory.textures++),Q){q.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer[ue]=[];for(let Te=0;Te<_.mipmaps.length;Te++)q.__webglFramebuffer[ue][Te]=i.createFramebuffer()}else q.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)q.__webglFramebuffer[ue]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ue=0,Te=se.length;ue<Te;ue++){let Ce=n.get(se[ue]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Me(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ue=0;ue<se.length;ue++){let Te=se[ue];q.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ue]);let Ce=r.convert(Te.format,Te.colorSpace),ce=r.convert(Te.type),ye=w(Te.internalFormat,Ce,ce,Te.colorSpace,I.isXRRenderTarget===!0),ze=Qe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ye,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,q.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),re(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),ge(i.TEXTURE_CUBE_MAP,_);for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)Z(q.__webglFramebuffer[ue][Te],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te);else Z(q.__webglFramebuffer[ue],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ue=0,Te=se.length;ue<Te;ue++){let Ce=se[ue],ce=n.get(Ce),ye=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ce.__webglTexture),ge(ye,Ce),Z(q.__webglFramebuffer,I,Ce,i.COLOR_ATTACHMENT0+ue,ye,0),p(Ce)&&f(ye)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),ge(ue,_),_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)Z(q.__webglFramebuffer[Te],I,_,i.COLOR_ATTACHMENT0,ue,Te);else Z(q.__webglFramebuffer,I,_,i.COLOR_ATTACHMENT0,ue,0);p(_)&&f(ue),t.unbindTexture()}I.depthBuffer&&de(I)}function He(I){let _=I.textures;for(let q=0,te=_.length;q<te;q++){let se=_[q];if(p(se)){let Q=T(I),Ee=n.get(se).__webglTexture;t.bindTexture(Q,Ee),f(Q),t.unbindTexture()}}}let De=[],Ie=[];function _e(I){if(I.samples>0){if(Me(I)===!1){let _=I.textures,q=I.width,te=I.height,se=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(I),ue=_.length>1;if(ue)for(let Ce=0;Ce<_.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Te=I.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ce=0;Ce<_.length;Ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let ce=n.get(_[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,q,te,0,0,q,te,se,i.NEAREST),c===!0&&(De.length=0,Ie.length=0,De.push(i.COLOR_ATTACHMENT0+Ce),I.depthBuffer&&I.resolveDepthBuffer===!1&&(De.push(Q),Ie.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ce=0;Ce<_.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ce]);let ce=n.get(_[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let _=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Qe(I){return Math.min(s.maxSamples,I.samples)}function Me(I){let _=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ve(I){let _=o.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function yt(I,_){let q=I.colorSpace,te=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Bi&&q!==oi&&(et.getTransfer(q)===ct?(te!==en||se!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),_}function ht(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Me}function I1(i,e){function t(n,s=oi){let r,o=et.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pl)return i.BYTE;if(n===Ll)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Fl)return i.RGB;if(n===en)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===Bl)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===yr||n===Mr||n===br||n===Sr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Jo||n===$o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===jo||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===jo)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===fa||n===da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ha)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ua)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===ma||n===ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===_a||n===va||n===ya)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:P1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new sc,f={},T=t.getContextAttributes(),w=null,y=null,R=[],E=[],A=new Je,D=null,M=new Ft;M.viewport=new lt;let v=new Ft;v.viewport=new lt;let U=[M,v],P=new Ao,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let S=R[C];return S===void 0&&(S=new xs,R[C]=S),S.getTargetRaySpace()},this.getControllerGrip=function(C){let S=R[C];return S===void 0&&(S=new xs,R[C]=S),S.getGripSpace()},this.getHand=function(C){let S=R[C];return S===void 0&&(S=new xs,R[C]=S),S.getHandSpace()};function k(C){let S=E.indexOf(C.inputSource);if(S===-1)return;let Z=R[S];Z!==void 0&&(Z.update(C.inputSource,C.frame,l||o),Z.dispatchEvent({type:C.type,data:C.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",K);for(let C=0;C<R.length;C++){let S=E[C];S!==null&&(E[C]=null,R[C].disconnect(S))}N=null,F=null,p.reset();for(let C in f)delete f[C];e.setRenderTarget(w),m=null,d=null,u=null,s=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){a=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(C){l=C},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",K),T.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,re=null,oe=null;T.depth&&(oe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=T.stencil?As:ds,re=T.stencil?Es:On);let de={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(de),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new jt(d.textureWidth,d.textureHeight,{format:en,type:In,depthTexture:new Oi(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new jt(m.framebufferWidth,m.framebufferHeight,{format:en,type:In,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(C){for(let S=0;S<C.removed.length;S++){let Z=C.removed[S],re=E.indexOf(Z);re>=0&&(E[re]=null,R[re].disconnect(Z))}for(let S=0;S<C.added.length;S++){let Z=C.added[S],re=E.indexOf(Z);if(re===-1){for(let de=0;de<R.length;de++)if(de>=E.length){E.push(Z),re=de;break}else if(E[de]===null){E[de]=Z,re=de;break}if(re===-1)break}let oe=R[re];oe&&oe.connect(Z)}}let G=new z,B=new z;function J(C,S,Z){G.setFromMatrixPosition(S.matrixWorld),B.setFromMatrixPosition(Z.matrixWorld);let re=G.distanceTo(B),oe=S.projectionMatrix.elements,de=Z.projectionMatrix.elements,Fe=oe[14]/(oe[10]-1),L=oe[14]/(oe[10]+1),He=(oe[9]+1)/oe[5],De=(oe[9]-1)/oe[5],Ie=(oe[8]-1)/oe[0],_e=(de[8]+1)/de[0],Qe=Fe*Ie,Me=Fe*_e,Ve=re/(-Ie+_e),yt=Ve*-Ie;if(S.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(yt),C.translateZ(Ve),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),oe[10]===-1)C.projectionMatrix.copy(S.projectionMatrix),C.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let ht=Fe+Ve,I=L+Ve,_=Qe-yt,q=Me+(re-yt),te=He*L/I*ht,se=De*L/I*ht;C.projectionMatrix.makePerspective(_,q,te,se,ht,I),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function ne(C,S){S===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(S.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let S=C.near,Z=C.far;p.texture!==null&&(p.depthNear>0&&(S=p.depthNear),p.depthFar>0&&(Z=p.depthFar)),P.near=v.near=M.near=S,P.far=v.far=M.far=Z,(N!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=C.layers.mask|6,M.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let re=C.parent,oe=P.cameras;ne(P,re);for(let de=0;de<oe.length;de++)ne(oe[de],re);oe.length===2?J(P,M,v):P.projectionMatrix.copy(M.projectionMatrix),ge(C,P,re)};function ge(C,S,Z){Z===null?C.matrix.copy(S.matrixWorld):(C.matrix.copy(Z.matrixWorld),C.matrix.invert(),C.matrix.multiply(S.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(S.projectionMatrix),C.projectionMatrixInverse.copy(S.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=ps*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(C){c=C,d!==null&&(d.fixedFoveation=C),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=C)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(C){return f[C]};let Se=null;function Y(C,S){if(h=S.getViewerPose(l||o),g=S,h!==null){let Z=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let re=!1;Z.length!==P.cameras.length&&(P.cameras.length=0,re=!0);for(let L=0;L<Z.length;L++){let He=Z[L],De=null;if(m!==null)De=m.getViewport(He);else{let _e=u.getViewSubImage(d,He);De=_e.viewport,L===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let Ie=U[L];Ie===void 0&&(Ie=new Ft,Ie.layers.enable(L),Ie.viewport=new lt,U[L]=Ie),Ie.matrix.fromArray(He.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(He.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(De.x,De.y,De.width,De.height),L===0&&(P.matrix.copy(Ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),re===!0&&P.cameras.push(Ie)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(Z[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Z.length;L++){let He=Z[L].camera;if(He){let De=f[He];De||(De=new dr,f[He]=De);let Ie=u.getCameraImage(He);De.sourceTexture=Ie}}}}for(let Z=0;Z<R.length;Z++){let re=E[Z],oe=R[Z];re!==null&&oe!==void 0&&oe.update(re,S,l||o)}Se&&Se(C,S),S.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:S}),g=null}let ee=new lu;ee.setAnimationLoop(Y),this.setAnimationLoop=function(C){Se=C},this.dispose=function(){}}},Xi=new Qt,D1=new qe;function U1(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Hl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,T,w,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,y)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,T,w):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ot&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ot&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let T=e.get(f),w=T.envMap,y=T.envMapRotation;w&&(p.envMap.value=w,Xi.copy(y),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),p.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(Xi)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,T,w){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*T,p.scale.value=w*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,T){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let T=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,w){let y=w.program;n.uniformBlockBinding(T,y)}function l(T,w){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",p));let R=w.program;n.updateUBOMapping(T,R);let E=e.render.frame;r[T.id]!==E&&(d(T),r[T.id]=E)}function h(T){let w=u();T.__bindingPointIndex=w;let y=i.createBuffer(),R=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let w=s[T.id],y=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,A=y.length;E<A;E++){let D=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,v=D.length;M<v;M++){let U=D[M];if(m(U,E,M,R)===!0){let P=U.__offset,N=Array.isArray(U.value)?U.value:[U.value],F=0;for(let k=0;k<N.length;k++){let X=N[k],K=x(X);typeof X=="number"||typeof X=="boolean"?(U.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,P+F,U.__data)):X.isMatrix3?(U.__data[0]=X.elements[0],U.__data[1]=X.elements[1],U.__data[2]=X.elements[2],U.__data[3]=0,U.__data[4]=X.elements[3],U.__data[5]=X.elements[4],U.__data[6]=X.elements[5],U.__data[7]=0,U.__data[8]=X.elements[6],U.__data[9]=X.elements[7],U.__data[10]=X.elements[8],U.__data[11]=0):(X.toArray(U.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,w,y,R){let E=T.value,A=w+"_"+y;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{let D=R[A];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return R[A]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(T){let w=T.uniforms,y=0,R=16;for(let A=0,D=w.length;A<D;A++){let M=Array.isArray(w[A])?w[A]:[w[A]];for(let v=0,U=M.length;v<U;v++){let P=M[v],N=Array.isArray(P.value)?P.value:[P.value];for(let F=0,k=N.length;F<k;F++){let X=N[F],K=x(X),G=y%R,B=G%K.boundary,J=G+B;y+=B,J!==0&&R-J<K.storage&&(y+=R-J),P.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=K.storage}}}let E=y%R;return E>0&&(y+=R-E),T.__size=y,T.__cache={},this}function x(T){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function p(T){let w=T.target;w.removeEventListener("dispose",p);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Aa=class{constructor(e={}){let{canvas:t=Uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=Xt;let E=0,A=0,D=null,M=-1,v=null,U=new lt,P=new lt,N=null,F=new Pe(0),k=0,X=t.width,K=t.height,G=1,B=null,J=null,ne=new lt(0,0,X,K),ge=new lt(0,0,X,K),Se=!1,Y=new yi,ee=!1,C=!1,S=new qe,Z=new z,re=new lt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Fe(){return D===null?G:1}let L=n;function He(b,H){return t.getContext(b,H)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ae,!1),L===null){let H="webgl2";if(L=He(H,b),L===null)throw He(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let De,Ie,_e,Qe,Me,Ve,yt,ht,I,_,q,te,se,Q,Ee,ue,Te,Ce,ce,ye,ze,Le,xe,Xe;function O(){De=new Qp(L),De.init(),Le=new I1(L,De),Ie=new qp(L,De,e,Le),_e=new C1(L,De),Ie.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),Qe=new nm(L),Me=new m1,Ve=new R1(L,De,_e,Me,Ie,Le,Qe),yt=new Zp(y),ht=new jp(y),I=new ld(L),xe=new Wp(L,I),_=new em(L,I,Qe,xe),q=new sm(L,_,I,Qe),ce=new im(L,Ie,Ve),ue=new Yp(Me),te=new p1(y,yt,ht,De,Ie,xe,ue),se=new U1(y,Me),Q=new x1,Ee=new S1(De),Ce=new Gp(y,yt,ht,_e,q,m,c),Te=new E1(y,q,Ie),Xe=new N1(L,Qe,Ie,_e),ye=new Xp(L,De,Qe),ze=new tm(L,De,Qe),Qe.programs=te.programs,y.capabilities=Ie,y.extensions=De,y.properties=Me,y.renderLists=Q,y.shadowMap=Te,y.state=_e,y.info=Qe}O();let he=new rc(y,L);this.xr=he,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=De.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=De.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(X,K,!1))},this.getSize=function(b){return b.set(X,K)},this.setSize=function(b,H,$=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,K=H,t.width=Math.floor(b*G),t.height=Math.floor(H*G),$===!0&&(t.style.width=b+"px",t.style.height=H+"px"),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(X*G,K*G).floor()},this.setDrawingBufferSize=function(b,H,$){X=b,K=H,G=$,t.width=Math.floor(b*$),t.height=Math.floor(H*$),this.setViewport(0,0,b,H)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,H,$,j){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,H,$,j),_e.viewport(U.copy(ne).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(ge)},this.setScissor=function(b,H,$,j){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,H,$,j),_e.scissor(P.copy(ge).multiplyScalar(G).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(b){_e.setScissorTest(Se=b)},this.setOpaqueSort=function(b){B=b},this.setTransparentSort=function(b){J=b},this.getClearColor=function(b){return b.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,$=!0){let j=0;if(b){let W=!1;if(D!==null){let le=D.texture.format;W=le===qo||le===Xo||le===Wo}if(W){let le=D.texture.type,ve=le===In||le===On||le===Ts||le===Es||le===Vo||le===Ho,Ae=Ce.getClearColor(),be=Ce.getClearAlpha(),Oe=Ae.r,ke=Ae.g,Ne=Ae.b;ve?(g[0]=Oe,g[1]=ke,g[2]=Ne,g[3]=be,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Oe,x[1]=ke,x[2]=Ne,x[3]=be,L.clearBufferiv(L.COLOR,0,x))}else j|=L.COLOR_BUFFER_BIT}H&&(j|=L.DEPTH_BUFFER_BIT),$&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ce.dispose(),Q.dispose(),Ee.dispose(),Me.dispose(),yt.dispose(),ht.dispose(),q.dispose(),xe.dispose(),Xe.dispose(),te.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ln),he.removeEventListener("sessionend",_c),Ai.stop()};function pe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=Qe.autoReset,H=Te.enabled,$=Te.autoUpdate,j=Te.needsUpdate,W=Te.type;O(),Qe.autoReset=b,Te.enabled=H,Te.autoUpdate=$,Te.needsUpdate=j,Te.type=W}function ae(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ie(b){let H=b.target;H.removeEventListener("dispose",ie),Re(H)}function Re(b){Ge(b),Me.remove(b)}function Ge(b){let H=Me.get(b).programs;H!==void 0&&(H.forEach(function($){te.releaseProgram($)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,$,j,W,le){H===null&&(H=oe);let ve=W.isMesh&&W.matrixWorld.determinant()<0,Ae=tf(b,H,$,j,W);_e.setMaterial(j,ve);let be=$.index,Oe=1;if(j.wireframe===!0){if(be=_.getWireframeAttribute($),be===void 0)return;Oe=2}let ke=$.drawRange,Ne=$.attributes.position,$e=ke.start*Oe,ut=(ke.start+ke.count)*Oe;le!==null&&($e=Math.max($e,le.start*Oe),ut=Math.min(ut,(le.start+le.count)*Oe)),be!==null?($e=Math.max($e,0),ut=Math.min(ut,be.count)):Ne!=null&&($e=Math.max($e,0),ut=Math.min(ut,Ne.count));let wt=ut-$e;if(wt<0||wt===1/0)return;xe.setup(W,j,Ae,$,be);let gt,ft=ye;if(be!==null&&(gt=I.get(be),ft=ze,ft.setIndex(gt)),W.isMesh)j.wireframe===!0?(_e.setLineWidth(j.wireframeLinewidth*Fe()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(W.isLine){let Be=j.linewidth;Be===void 0&&(Be=1),_e.setLineWidth(Be*Fe()),W.isLineSegments?ft.setMode(L.LINES):W.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else W.isPoints?ft.setMode(L.POINTS):W.isSprite&&ft.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))ft.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Be=W._multiDrawStarts,Mt=W._multiDrawCounts,tt=W._multiDrawCount,sn=be?I.get(be).bytesPerElement:1,Ki=Me.get(j).currentProgram.getUniforms();for(let rn=0;rn<tt;rn++)Ki.setValue(L,"_gl_DrawID",rn),ft.render(Be[rn]/sn,Mt[rn])}else if(W.isInstancedMesh)ft.renderInstances($e,wt,W.count);else if($.isInstancedBufferGeometry){let Be=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Mt=Math.min($.instanceCount,Be);ft.renderInstances($e,wt,Mt)}else ft.render($e,wt)};function pt(b,H,$){b.transparent===!0&&b.side===at&&b.forceSinglePass===!1?(b.side=Ot,b.needsUpdate=!0,Ur(b,H,$),b.side=Qn,b.needsUpdate=!0,Ur(b,H,$),b.side=at):Ur(b,H,$)}this.compile=function(b,H,$=null){$===null&&($=b),f=Ee.get($),f.init(H),w.push(f),$.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),b!==$&&b.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let j=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let le=W.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let Ae=le[ve];pt(Ae,$,W),j.add(Ae)}else pt(le,$,W),j.add(le)}),f=w.pop(),j},this.compileAsync=function(b,H,$=null){let j=this.compile(b,H,$);return new Promise(W=>{function le(){if(j.forEach(function(ve){Me.get(ve).currentProgram.isReady()&&j.delete(ve)}),j.size===0){W(b);return}setTimeout(le,10)}De.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let rt=null;function qn(b){rt&&rt(b)}function Ln(){Ai.stop()}function _c(){Ai.start()}let Ai=new lu;Ai.setAnimationLoop(qn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(b){rt=b,he.setAnimationLoop(b),b===null?Ai.stop():Ai.start()},he.addEventListener("sessionstart",Ln),he.addEventListener("sessionend",_c),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,H,D),f=Ee.get(b,w.length),f.init(H),w.push(f),S.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y.setFromProjectionMatrix(S,En,H.reversedDepth),C=this.localClippingEnabled,ee=ue.init(this.clippingPlanes,C),p=Q.get(b,T.length),p.init(),T.push(p),he.enabled===!0&&he.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&qa(le,H,-1/0,y.sortObjects)}qa(b,H,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(B,J),de=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,de&&Ce.addToRenderList(p,b),this.info.render.frame++,ee===!0&&ue.beginShadows();let $=f.state.shadowsArray;Te.render($,b,H),ee===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,W=p.transmissive;if(f.setupLights(),H.isArrayCamera){let le=H.cameras;if(W.length>0)for(let ve=0,Ae=le.length;ve<Ae;ve++){let be=le[ve];yc(j,W,b,be)}de&&Ce.render(b);for(let ve=0,Ae=le.length;ve<Ae;ve++){let be=le[ve];vc(p,b,be,be.viewport)}}else W.length>0&&yc(j,W,b,H),de&&Ce.render(b),vc(p,b,H);D!==null&&A===0&&(Ve.updateMultisampleRenderTarget(D),Ve.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(y,b,H),xe.resetDefaultState(),M=-1,v=null,w.pop(),w.length>0?(f=w[w.length-1],ee===!0&&ue.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function qa(b,H,$,j){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){j&&re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(S);let ve=q.update(b),Ae=b.material;Ae.visible&&p.push(b,ve,Ae,$,re.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){let ve=q.update(b),Ae=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),re.copy(b.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),re.copy(ve.boundingSphere.center)),re.applyMatrix4(b.matrixWorld).applyMatrix4(S)),Array.isArray(Ae)){let be=ve.groups;for(let Oe=0,ke=be.length;Oe<ke;Oe++){let Ne=be[Oe],$e=Ae[Ne.materialIndex];$e&&$e.visible&&p.push(b,ve,$e,$,re.z,Ne)}}else Ae.visible&&p.push(b,ve,Ae,$,re.z,null)}}let le=b.children;for(let ve=0,Ae=le.length;ve<Ae;ve++)qa(le[ve],H,$,j)}function vc(b,H,$,j){let W=b.opaque,le=b.transmissive,ve=b.transparent;f.setupLightsView($),ee===!0&&ue.setGlobalState(y.clippingPlanes,$),j&&_e.viewport(U.copy(j)),W.length>0&&Dr(W,H,$),le.length>0&&Dr(le,H,$),ve.length>0&&Dr(ve,H,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function yc(b,H,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new jt(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?zn:In,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let le=f.state.transmissionRenderTarget[j.id],ve=j.viewport||U;le.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Ae=y.getRenderTarget(),be=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(F),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),de&&Ce.render($);let ke=y.toneMapping;y.toneMapping=ri;let Ne=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),ee===!0&&ue.setGlobalState(y.clippingPlanes,j),Dr(b,$,j),Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le),De.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ut=0,wt=H.length;ut<wt;ut++){let gt=H[ut],ft=gt.object,Be=gt.geometry,Mt=gt.material,tt=gt.group;if(Mt.side===at&&ft.layers.test(j.layers)){let sn=Mt.side;Mt.side=Ot,Mt.needsUpdate=!0,Mc(ft,$,j,Be,Mt,tt),Mt.side=sn,Mt.needsUpdate=!0,$e=!0}}$e===!0&&(Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le))}y.setRenderTarget(Ae,be,Oe),y.setClearColor(F,k),Ne!==void 0&&(j.viewport=Ne),y.toneMapping=ke}function Dr(b,H,$){let j=H.isScene===!0?H.overrideMaterial:null;for(let W=0,le=b.length;W<le;W++){let ve=b[W],Ae=ve.object,be=ve.geometry,Oe=ve.group,ke=ve.material;ke.allowOverride===!0&&j!==null&&(ke=j),Ae.layers.test($.layers)&&Mc(Ae,H,$,be,ke,Oe)}}function Mc(b,H,$,j,W,le){b.onBeforeRender(y,H,$,j,W,le),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(y,H,$,j,b,le),W.transparent===!0&&W.side===at&&W.forceSinglePass===!1?(W.side=Ot,W.needsUpdate=!0,y.renderBufferDirect($,H,j,W,b,le),W.side=Qn,W.needsUpdate=!0,y.renderBufferDirect($,H,j,W,b,le),W.side=at):y.renderBufferDirect($,H,j,W,b,le),b.onAfterRender(y,H,$,j,W,le)}function Ur(b,H,$){H.isScene!==!0&&(H=oe);let j=Me.get(b),W=f.state.lights,le=f.state.shadowsArray,ve=W.state.version,Ae=te.getParameters(b,W.state,le,H,$),be=te.getProgramCacheKey(Ae),Oe=j.programs;j.environment=b.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(b.isMeshStandardMaterial?ht:yt).get(b.envMap||j.environment),j.envMapRotation=j.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,Oe===void 0&&(b.addEventListener("dispose",ie),Oe=new Map,j.programs=Oe);let ke=Oe.get(be);if(ke!==void 0){if(j.currentProgram===ke&&j.lightsStateVersion===ve)return Sc(b,Ae),ke}else Ae.uniforms=te.getUniforms(b),b.onBeforeCompile(Ae,y),ke=te.acquireProgram(Ae,be),Oe.set(be,ke),j.uniforms=Ae.uniforms;let Ne=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=ue.uniform),Sc(b,Ae),j.needsLights=sf(b),j.lightsStateVersion=ve,j.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.lightProbe.value=W.state.probe,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.directionalShadowMap.value=W.state.directionalShadowMap,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotShadowMap.value=W.state.spotShadowMap,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMap.value=W.state.pointShadowMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=ke,j.uniformsList=null,ke}function bc(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=Ps.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function Sc(b,H){let $=Me.get(b);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function tf(b,H,$,j,W){H.isScene!==!0&&(H=oe),Ve.resetTextureUnits();let le=H.fog,ve=j.isMeshStandardMaterial?H.environment:null,Ae=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Bi,be=(j.isMeshStandardMaterial?ht:yt).get(j.envMap||ve),Oe=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ke=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ne=!!$.morphAttributes.position,$e=!!$.morphAttributes.normal,ut=!!$.morphAttributes.color,wt=ri;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(wt=y.toneMapping);let gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ft=gt!==void 0?gt.length:0,Be=Me.get(j),Mt=f.state.lights;if(ee===!0&&(C===!0||b!==v)){let Gt=b===v&&j.id===M;ue.setState(j,b,Gt)}let tt=!1;j.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Mt.state.version||Be.outputColorSpace!==Ae||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==be||j.fog===!0&&Be.fog!==le||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ue.numPlanes||Be.numIntersection!==ue.numIntersection)||Be.vertexAlphas!==Oe||Be.vertexTangents!==ke||Be.morphTargets!==Ne||Be.morphNormals!==$e||Be.morphColors!==ut||Be.toneMapping!==wt||Be.morphTargetsCount!==ft)&&(tt=!0):(tt=!0,Be.__version=j.version);let sn=Be.currentProgram;tt===!0&&(sn=Ur(j,H,W));let Ki=!1,rn=!1,Ws=!1,bt=sn.getUniforms(),mn=Be.uniforms;if(_e.useProgram(sn.program)&&(Ki=!0,rn=!0,Ws=!0),j.id!==M&&(M=j.id,rn=!0),Ki||v!==b){_e.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),bt.setValue(L,"projectionMatrix",b.projectionMatrix),bt.setValue(L,"viewMatrix",b.matrixWorldInverse);let $t=bt.map.cameraPosition;$t!==void 0&&$t.setValue(L,Z.setFromMatrixPosition(b.matrixWorld)),Ie.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&bt.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,rn=!0,Ws=!0)}if(W.isSkinnedMesh){bt.setOptional(L,W,"bindMatrix"),bt.setOptional(L,W,"bindMatrixInverse");let Gt=W.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),bt.setValue(L,"boneTexture",Gt.boneTexture,Ve))}W.isBatchedMesh&&(bt.setOptional(L,W,"batchingTexture"),bt.setValue(L,"batchingTexture",W._matricesTexture,Ve),bt.setOptional(L,W,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",W._indirectTexture,Ve),bt.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",W._colorsTexture,Ve));let gn=$.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ce.update(W,$,sn),(rn||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,bt.setValue(L,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(mn.envMap.value=be,mn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(mn.envMapIntensity.value=H.environmentIntensity),rn&&(bt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&nf(mn,Ws),le&&j.fog===!0&&se.refreshFogUniforms(mn,le),se.refreshMaterialUniforms(mn,j,G,K,f.state.transmissionRenderTarget[b.id]),Ps.upload(L,bc(Be),mn,Ve)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ps.upload(L,bc(Be),mn,Ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&bt.setValue(L,"center",W.center),bt.setValue(L,"modelViewMatrix",W.modelViewMatrix),bt.setValue(L,"normalMatrix",W.normalMatrix),bt.setValue(L,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Gt=j.uniformsGroups;for(let $t=0,Ya=Gt.length;$t<Ya;$t++){let Ci=Gt[$t];Xe.update(Ci,sn),Xe.bind(Ci,sn)}}return sn}function nf(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function sf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,H,$){let j=Me.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Me.get(b.texture).__webglTexture=H,Me.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let $=Me.get(b);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};let rf=L.createFramebuffer();this.setRenderTarget=function(b,H=0,$=0){D=b,E=H,A=$;let j=!0,W=null,le=!1,ve=!1;if(b){let be=Me.get(b);if(be.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(be.__webglFramebuffer===void 0)Ve.setupRenderTarget(b);else if(be.__hasExternalTextures)Ve.rebindTextures(b,Me.get(b.texture).__webglTexture,Me.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ne=b.depthTexture;if(be.__boundDepthTexture!==Ne){if(Ne!==null&&Me.has(Ne)&&(b.width!==Ne.image.width||b.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(b)}}let Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ve=!0);let ke=Me.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ke[H])?W=ke[H][$]:W=ke[H],le=!0):b.samples>0&&Ve.useMultisampledRTT(b)===!1?W=Me.get(b).__webglMultisampledFramebuffer:Array.isArray(ke)?W=ke[$]:W=ke,U.copy(b.viewport),P.copy(b.scissor),N=b.scissorTest}else U.copy(ne).multiplyScalar(G).floor(),P.copy(ge).multiplyScalar(G).floor(),N=Se;if($!==0&&(W=rf),_e.bindFramebuffer(L.FRAMEBUFFER,W)&&j&&_e.drawBuffers(b,W),_e.viewport(U),_e.scissor(P),_e.setScissorTest(N),le){let be=Me.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,$)}else if(ve){let be=H;for(let Oe=0;Oe<b.textures.length;Oe++){let ke=Me.get(b.textures[Oe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Oe,ke.__webglTexture,$,be)}}else if(b!==null&&$!==0){let be=Me.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,$)}M=-1},this.readRenderTargetPixels=function(b,H,$,j,W,le,ve,Ae=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Me.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be){_e.bindFramebuffer(L.FRAMEBUFFER,be);try{let Oe=b.textures[Ae],ke=Oe.format,Ne=Oe.type;if(!Ie.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-j&&$>=0&&$<=b.height-W&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(H,$,j,W,Le.convert(ke),Le.convert(Ne),le))}finally{let Oe=D!==null?Me.get(D).__webglFramebuffer:null;_e.bindFramebuffer(L.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(b,H,$,j,W,le,ve,Ae=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Me.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(be=be[ve]),be)if(H>=0&&H<=b.width-j&&$>=0&&$<=b.height-W){_e.bindFramebuffer(L.FRAMEBUFFER,be);let Oe=b.textures[Ae],ke=Oe.format,Ne=Oe.type;if(!Ie.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(H,$,j,W,Le.convert(ke),Le.convert(Ne),0);let ut=D!==null?Me.get(D).__webglFramebuffer:null;_e.bindFramebuffer(L.FRAMEBUFFER,ut);let wt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nh(L,wt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.deleteBuffer($e),L.deleteSync(wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,$=0){let j=Math.pow(2,-$),W=Math.floor(b.image.width*j),le=Math.floor(b.image.height*j),ve=H!==null?H.x:0,Ae=H!==null?H.y:0;Ve.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,ve,Ae,W,le),_e.unbindTexture()};let of=L.createFramebuffer(),af=L.createFramebuffer();this.copyTextureToTexture=function(b,H,$=null,j=null,W=0,le=null){le===null&&(W!==0?(ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=W,W=0):le=0);let ve,Ae,be,Oe,ke,Ne,$e,ut,wt,gt=b.isCompressedTexture?b.mipmaps[le]:b.image;if($!==null)ve=$.max.x-$.min.x,Ae=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Oe=$.min.x,ke=$.min.y,Ne=$.isBox3?$.min.z:0;else{let gn=Math.pow(2,-W);ve=Math.floor(gt.width*gn),Ae=Math.floor(gt.height*gn),b.isDataArrayTexture?be=gt.depth:b.isData3DTexture?be=Math.floor(gt.depth*gn):be=1,Oe=0,ke=0,Ne=0}j!==null?($e=j.x,ut=j.y,wt=j.z):($e=0,ut=0,wt=0);let ft=Le.convert(H.format),Be=Le.convert(H.type),Mt;H.isData3DTexture?(Ve.setTexture3D(H,0),Mt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ve.setTexture2DArray(H,0),Mt=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(H,0),Mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let tt=L.getParameter(L.UNPACK_ROW_LENGTH),sn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ki=L.getParameter(L.UNPACK_SKIP_PIXELS),rn=L.getParameter(L.UNPACK_SKIP_ROWS),Ws=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ne);let bt=b.isDataArrayTexture||b.isData3DTexture,mn=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let gn=Me.get(b),Gt=Me.get(H),$t=Me.get(gn.__renderTarget),Ya=Me.get(Gt.__renderTarget);_e.bindFramebuffer(L.READ_FRAMEBUFFER,$t.__webglFramebuffer),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let Ci=0;Ci<be;Ci++)bt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(b).__webglTexture,W,Ne+Ci),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.get(H).__webglTexture,le,wt+Ci)),L.blitFramebuffer(Oe,ke,ve,Ae,$e,ut,ve,Ae,L.DEPTH_BUFFER_BIT,L.NEAREST);_e.bindFramebuffer(L.READ_FRAMEBUFFER,null),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Me.has(b)){let gn=Me.get(b),Gt=Me.get(H);_e.bindFramebuffer(L.READ_FRAMEBUFFER,of),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,af);for(let $t=0;$t<be;$t++)bt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,W,Ne+$t):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,W),mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.__webglTexture,le,wt+$t):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gt.__webglTexture,le),W!==0?L.blitFramebuffer(Oe,ke,ve,Ae,$e,ut,ve,Ae,L.COLOR_BUFFER_BIT,L.NEAREST):mn?L.copyTexSubImage3D(Mt,le,$e,ut,wt+$t,Oe,ke,ve,Ae):L.copyTexSubImage2D(Mt,le,$e,ut,Oe,ke,ve,Ae);_e.bindFramebuffer(L.READ_FRAMEBUFFER,null),_e.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else mn?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Mt,le,$e,ut,wt,ve,Ae,be,ft,Be,gt.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,le,$e,ut,wt,ve,Ae,be,ft,gt.data):L.texSubImage3D(Mt,le,$e,ut,wt,ve,Ae,be,ft,Be,gt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,$e,ut,ve,Ae,ft,Be,gt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,$e,ut,gt.width,gt.height,ft,gt.data):L.texSubImage2D(L.TEXTURE_2D,le,$e,ut,ve,Ae,ft,Be,gt);L.pixelStorei(L.UNPACK_ROW_LENGTH,tt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,sn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ki),L.pixelStorei(L.UNPACK_SKIP_ROWS,rn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ws),le===0&&H.generateMipmaps&&L.generateMipmap(Mt),_e.unbindTexture()},this.initRenderTarget=function(b){Me.get(b).__webglFramebuffer===void 0&&Ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ve.setTextureCube(b,0):b.isData3DTexture?Ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ve.setTexture2DArray(b,0):Ve.setTexture2D(b,0),_e.unbindTexture()},this.resetState=function(){E=0,A=0,D=null,_e.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var _t={value:0},fn={value:0},Ia={value:1},ac={value:0},Hn={value:new z},Pa={value:new Pe(16768951)},La={value:0};var du={value:null},F1=new Pe(16766616),Ra=kn.smoothstep,B1=kn.clamp;function pu(i,e,t,n,s){let r=B1((i-8)/11,0,1),o=Math.sin(r*Math.PI),a=Ra(i,17.55,20.38),c=Ra(i,15.1,18.45),l=Ra(i,16.1,18.5)*(1-Ra(i,18.5,20.2));_t.value=a,ac.value=l;let h=(r-.5)*3.72+1.23;e.position.set(Math.sin(h)*100,26+o*82-13*c,Math.cos(h)*100).normalize().multiplyScalar(345),e.color.copy(F1).lerp(new Pe(16773850),o).lerp(new Pe(16756066),c*.77).lerp(new Pe(10272511),a),e.intensity=(3.31+o*1.08)*(1-a)*(1-.64*l)+.281*a,t.color.set(14150143).lerp(new Pe(9350891),l*.72).lerp(new Pe(8760305),a),t.groundColor.set(15128253).lerp(new Pe(6908813),a),t.intensity=(1.02+o*.11)*(1-a)*(1-.42*l)+.293*a,n.intensity=.235*(1-a)+.135*a,n.color.set(16119807).lerp(new Pe(11258623),a),s.toneMappingExposure=1.1+.11*a+.055*l,Hn.value.copy(e.position).normalize(),s.shadowMap.needsUpdate=!0}function mu(i,e){let t=i.geometry,n=t.attributes.uv,s=t.attributes.position,r=[],o=[],a=s.array,c=new Float32Array(s.count);for(let x=0;x<t.index.count;x+=6){let p=t.index.array[x],f=p*3,T=a[f],w=a[f+1],y=a[f+2],R=T*T+y*y,E=n.getX(p)>.4,A=!e&&(w>10.6||T<1&&w>6.15),D=(p*1597334677>>>0)/4294967296,M=!A&&(e?D<(R<13e3?.43:.095):E||D<.43),v=M?r:o;for(let N=0;N<6;N++)v.push(t.index.array[x+N]);let U=Math.hypot(a[f+3]-T,a[f+5]-y),P=e?Math.min(.55,.032+U*.095):Math.min(.127,.019+U*.104);for(let N=0;N<4;N++)c[p+N]=M?P:0}let l=new ot(c,1);t.setAttribute("sway",l),t.setIndex(o);let h=new nt;for(let x of Object.keys(t.attributes))h.setAttribute(x,t.attributes[x]);h.setIndex(r);let u=new je(h,i.material);u.name=e?"Crown tips":"Flower heads and leaf tips",u.userData.wind=!0,u.receiveShadow=!0,i.parent.add(u);let d=i.material,m=d.onBeforeCompile,g=d.customProgramCacheKey();d.onBeforeCompile=(x,p)=>{m(x,p),x.uniforms.snWind=fn,x.uniforms.leafSpill=du,x.uniforms.duskLeaf=_t,x.vertexShader=`uniform float snWind;attribute float sway;varying vec3 plantedAt;
`+x.vertexShader.replace("#include <project_vertex>",`
   plantedAt=position;
   if(sway>0.){
    float phaseW=position.x*.162+position.z*.084;
    float gust=.68+.30*sin(snWind*.85-phaseW);
    float sweep=sin(snWind*1.88-phaseW+position.y*.21)+.46*sin(snWind*2.52+position.z*.58);
    float flutter=sin(position.x*4.16+position.y*6.71-position.z*2.77+snWind*5.9);
    float power=gust*sway*(.23+.87*${e?"fract(uv.y*2.)":"uv.y"});
    transformed+=power*vec3(sweep+.22*flutter,.14*flutter,.42*sweep+.33*sin(phaseW*2.1-snWind*1.9));
   }
   #include <project_vertex>`),e&&(x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_maps>",`normal*=faceDirection;
#include <normal_fragment_maps>`)),x.fragmentShader=`uniform float duskLeaf;uniform sampler2D leafSpill;varying vec3 plantedAt;
`+x.fragmentShader.replace("#include <opaque_fragment>",`
    float warmth=clamp(dot(normal,normalize(vec3(.61,.48,.35)))*.37+.45,0.,1.);
    outgoingLight+=diffuseColor.rgb*vec3(.20,.18,.08)*warmth*(1.-duskLeaf);
    vec3 pool=texture2D(leafSpill,(plantedAt.xz+vec2(134.,255.))*vec2(6.,4.66)/2048.).rgb;
    outgoingLight+=duskLeaf*diffuseColor.rgb*(vec3(.053,.087,.18)+vec3(.76,.46,.16)*(pool.r+.55*pool.g)*(1.-smoothstep(2.,9.,plantedAt.y)));
    #include <opaque_fragment>`)},d.customProgramCacheKey=()=>g+(e?"windClump":"windPetal")}function gu(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=1757,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=c=>"rgb("+c+","+c+","+Math.round(c*.93)+")",r=(c,l)=>c+(l-c)*n();function o(c,l,h,u,d){e.save(),e.translate(c,l),e.rotate(u);let m=h,g=d*m,x=r(119,238);e.fillStyle=s(x),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-g,-m*.13,-g*.86,-m*.67,0,-m),e.bezierCurveTo(g*1.02,-m*.58,g*.89,-m*.13,0,0),e.fill(),e.fillStyle=s(Math.min(255,x*1.17)),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-m),e.bezierCurveTo(g*1.02,-m*.58,g*.89,-m*.13,0,0),e.fill(),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-m*.87),e.strokeStyle="#eae6af8a",e.lineWidth=.85,e.stroke(),e.restore()}for(let c=0;c<4;c++){let u=function(d,m,g,x,p){let f=d+g*Math.sin(x),T=m-g*Math.cos(x);e.beginPath(),e.moveTo(d,m),e.quadraticCurveTo(d+(f-d)*.43+4,m+(T-m)*.6,f,T),e.lineWidth=.94+p*1.13,e.strokeStyle="#8e8360",e.stroke();let w=p?6:9;for(let y=1;y<w;y++){let R=(y+n()*.58)/w,E=d+R*(f-d),A=m+R*(T-m),D=x+r(.39,1.23)*(y%2?1:-1);p?u(E,A,g*r(.32,.59),D,p-1):o(E,A,h*r(.6,1.34),D,l)}o(f,T,h,x,l)};e.save(),e.translate(c%2*512,c>1?512:0),e.beginPath(),e.rect(1,1,510,510),e.clip();let l=[.38,.245,.32,.49][c],h=[31,35,28,26][c];u(253,454,r(264,319),r(-.12,.12),2),u(255,394,r(145,197),r(-1.07,-.7),2),u(254,385,r(157,205),r(.61,1.05),2),c!==1&&u(271,340,136,.11,2),e.restore()}let a=new Fn(i);return a.anisotropy=2,a}var wi=z,Da=2*Math.PI,xu=62840,_u=()=>(xu=1664525*xu+1013904223>>>0)/4294967296,Rt=(i,e)=>i+_u()*(e-i),lc=new Map,O1=i=>(lc.has(i)||lc.set(i,new Pe(i)),lc.get(i)),Ht=class{constructor(){this.p=[],this.c=[],this.f=[],this.uv=[]}vertex(e,t,n,s,r=1){let o=O1(s);this.p.push(e,t,n),this.c.push(o.r*r,o.g*r,o.b*r)}quad(e,t,n,s,r,o=1){let a=this.p.length/3;for(let c of[e,t,n,s])this.vertex(...c,r,o);this.f.push(a,a+1,a+2,a,a+2,a+3)}box(e,t,n,s,r,o,a){let c=e+s/2,l=n+o/2;e-=s/2,n-=o/2;let h=[e,t,n],u=[e,t,l],d=[c,t,l],m=[c,t,n],g=[e,t-r,n],x=[e,t-r,l],p=[c,t-r,l],f=[c,t-r,n];this.quad(h,u,d,m,a),r&&(this.quad(g,h,m,f,a,.84),this.quad(x,u,h,g,a,.84),this.quad(p,d,u,x,a,.8),this.quad(f,m,d,p,a,.83),this.quad(g,f,p,x,a,.78))}line(e,t,n,s,r,o,a){let c=Math.hypot(e-n,t-s),l=(s-t)/c*r*.5,h=-(n-e)/c*r*.5;this.quad([e-l,o,t-h],[n-l,o,s-h],[n+l,o,s+h],[e+l,o,t+h],a)}branch(e,t,n,s){let r=new wi().subVectors(t,e).normalize(),o=new wi().crossVectors(r,new wi(.92,0,.24)).normalize(),a=new wi().crossVectors(r,o),c=this.p.length/3;for(let l=0;l<5;l++){let h=o.clone().multiplyScalar(Math.cos(l*Da/5)).addScaledVector(a,Math.sin(l*Da/5)),u=e.clone().addScaledVector(h,n),d=t.clone().addScaledVector(h,s);this.vertex(u.x,u.y,u.z,7889737),this.vertex(d.x,d.y,d.z,6903361);let m=c+l*2,g=c+(l+1)%5*2;this.f.push(m,g,m+1,m+1,g,g+1)}}finish(e,t,n){let s=new nt;s.setAttribute("position",new st(this.p,3)),s.setAttribute("color",new st(this.c,3)),s.setIndex(this.f),this.norm?s.setAttribute("normal",new st(this.norm,3)):s.computeVertexNormals(),s.computeBoundingSphere();let r=new pr({vertexColors:!0,side:at});t==="leaves"&&(s.setAttribute("uv",new st(this.uv,2)),r.map=gu(),r.alphaTest=.19),t==="leaves"&&(r.onBeforeCompile=a=>{a.uniforms.phase=n,a.uniforms.night=_t,a.vertexShader=`uniform float phase; varying vec3 local;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    local=position;
    `),a.fragmentShader=`uniform float night; varying vec3 local;
    float n2(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    float field(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(n2(u),n2(u+vec2(1.,0.)),f.x),mix(n2(u+vec2(0.,1.)),n2(u+vec2(1.,1.)),f.x),f.y);}
    `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb*=.76+.4*field(local.xz*1.2+local.y*.47)+.16*field(local.xz*6.+local.y*.5);
    `),t==="leaves"&&(a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*(.245+.10*max(0.,normal.y))*mix(vec3(1.),vec3(.125,.207,.345),night);
    #include <opaque_fragment>`))},r.customProgramCacheKey=()=>t);let o=new je(s,r);return o.name=t,o.receiveShadow=!0,o.castShadow=t==="leaves"||t==="bark",e.add(o),o}},z1={11:4278599,12:4936272,15:9869979,17:14275785,19:12434353,29:5593691,30:5725276,32:16118493,33:15724254,35:16760658,36:16760145,38:13800002,44:9669239,48:15196628,148:15065300,149:14605002,50:2192714,52:11215140,54:2444928,56:15527137,167:9215830},k1=`varying vec3 sitePos;
float n2(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float N(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n2(u),n2(u+vec2(1.,0.)),f.x),mix(n2(u+vec2(0.,1.)),n2(u+1.),f.x),f.y);}
float landNoise(vec2 p){return .54*N(p)+.27*N(p*2.08)+.14*N(p*4.29)+.05*N(p*8.73);}
`;function Ua(i){let e=[48,148,149].includes(i),t=i===29||i===30,n=new Et({color:z1[i],side:at,roughness:t?.83:.92,flatShading:i!==167}),s="";return i===167&&(s=`
  vec2 p=sitePos.xz;
  float field=landNoise(.24*p+3.4*landNoise(p*.05))-.5;
  float blades=N(p*6.1)-.5;
  float dry=landNoise(p*.083)+.42*field;
  diffuseColor.rgb=mix(vec3( .110,.183,.062),vec3(.209,.291,.102),smoothstep(.14,.81,dry));
  diffuseColor.rgb*=1.+.28*field+.18*blades+.22*(n2(floor(p*48.))-.5)+.005*sin(.73*p.x+.27*p.y+.33*field);
 `),t&&(s=`
  vec2 p=sitePos.xz;
  float aggregate=N(25.*p)-.5;
  float rut=sin((p.x+3.65+.019*p.y)*1.685);
  float wear=(1.-smoothstep(5.,8.,abs(p.x-34.+.019*p.y)))*(1.-smoothstep(46.,49.,p.y));
  diffuseColor.rgb*=.78+.32*landNoise(.4*p)+.24*aggregate+.135*N(p*2.7)+.085*wear*rut*rut;
  diffuseColor.rgb+=.006*(N(p*.1)-.5);
 `),(i===17||i===19)&&(s=`
  vec2 p=sitePos.xz+sitePos.y*.2;
  diffuseColor.rgb*=.89+.135*landNoise(p*.82)+.083*N(27.*p);
 `),e&&(s=`
  vec3 n=normalize(cross(dFdx(sitePos),dFdy(sitePos)));
  vec2 axis=normalize(vec2(n.z,-n.x)+vec2(.0001));
  vec2 cell=vec2(dot(sitePos.xz,axis)/1.65,(sitePos.y+.55)/3.74);
  vec2 uv=fract(cell);
  float win=smoothstep(.04,.09,uv.x)*(1.-smoothstep(.91,.96,uv.x))*smoothstep(.21,.27,uv.y)*(1.-smoothstep(.8,.84,uv.y));
  float lit=n2(floor(cell));
  float wall=1.-smoothstep(.15,.84,abs(n.y));
  vec3 gray=mix(vec3(.187,.242,.255),vec3(.416,.51,.54),.22+.44*lit+.29*N(cell*.18));
  float facadeSeed=n2(floor(vec2(dot(sitePos.xz,n.xz)*.19,1.3)));
  vec3 cladding=mix(vec3(.37,.46,.49),vec3(.85,.77,.64),facadeSeed);
  diffuseColor.rgb*=mix(vec3(.78),cladding,wall)*(.93+.10*N(sitePos.xz));
  gray*=mix(vec3(.41,.48,.55),vec3(.76,.71,.63),facadeSeed);
  float trim=(1.-smoothstep(.015,.055,min(uv.x,1.-uv.x)))*wall;
  diffuseColor.rgb*=1.-.28*trim;
  diffuseColor.rgb=mix(diffuseColor.rgb,gray,wall*win*.88);
  diffuseColor.rgb*=1.-.13*wall*smoothstep(.90,.98,uv.y);
 `),(i===44||i===32||i===35||i===33||i===36)&&(n.polygonOffset=!0,n.polygonOffsetFactor=-1,n.polygonOffsetUnits=-1),s&&(n.onBeforeCompile=r=>{r.vertexShader=`varying vec3 sitePos;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sitePos=position;`),r.fragmentShader=k1+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s)},n.customProgramCacheKey=()=>s),n}function vu(i,e,t){let n=new Ht,s=new Ht;s.norm=[];let r=0,o=[[7439436,5860661,6715976],[6453582,8492122,6453840],[4810313,5732180,5534023],[7965010,8032595,9149776],[9467461,10050614,9731399],[7835961,4811062,7505466,6651697]];function a(c,l,h,u,d,m,g){let x=Rt(0,Da);for(let p=0;p<g;p++){let f=p*2.39996+x,T=Rt(-.92,1),w=Math.sqrt(1-T*T)*Rt(.27,1.08)*u,y=c+w*Math.cos(f),R=l+T*d,E=h+w*Math.sin(f),A=Rt(.47,.76)*u,D=f+Rt(-1.85,1.85),M=A*Math.cos(D),v=A*Math.sin(D),U=Rt(-.6,.66)*A,P=Rt(-1.12,1.12),N=s.p.length/3,F=Rt(.78,1.28)*(.97+T*.28),k=r%2*.5+.003,X=(r>>1)*.5+.003;s.uv.push(k,X,k+.494,X,k+.494,X+.494,k,X+.494),s.vertex(y-M-v*P,R-A-U,E-v+M*P,m,F*.55),s.vertex(y+M-v*P,R-A+U,E+v+M*P,m,F*.64),s.vertex(y+M+v*P,R+A+U,E+v-M*P,m,F*1.22),s.vertex(y-M+v*P,R+A-U,E-v-M*P,m,F*1.35);for(let K=N*3;K<N*3+12;K+=3){let G=(s.p[K]-c)/u,B=(s.p[K+1]-l)/d+.43,J=(s.p[K+2]-h)/u,ne=Math.hypot(G,B,J)||1;s.norm.push(G/ne,B/ne,J/ne)}s.f.push(N,N+1,N+2,N+2,N+3,N)}}for(let[c,l,h,u,d,m]of t){r=m%4;let g=o[m][Math.floor(_u()*o[m].length)];if(m===5){a(c,l+u*.69,h,u*.81,u*.47,g,25);continue}let x=c*c+h*h<11200,p=u*[2.63,2.37,2.98,2.24,2.42][m]*d,f=[1,1.14,.78,1.08,.94][m],T=[.61,.55,.77,.47,.55][m],w=Rt(0,Da),y=new wi(c,l-.15,h),R=new wi(c+u*Rt(-.081,.081),l+p*Rt(.26,.36),h+u*Rt(-.08,.08)),E=R.clone().add(new wi(u*Rt(-.17,.17),p*.46,u*Rt(-.17,.17)));n.branch(y,R,u*.062,u*.042),n.branch(R,E,u*.043,u*.008);let A=x?10:8;for(let D=0;D<A;D++){let M=2.39996*D+w+Rt(-.32,.32),v=(D+Rt(.12,.85))/A,U=(1-v*.63)*Rt(.64,1.03)*u*f,P=R.clone().lerp(E,v*.74),N=new wi(R.x+U*Math.cos(M),l+p*(.425+v*.418+Rt(-.054,.049)),R.z+U*Math.sin(M)),F=P.clone().lerp(N,.54);if(F.y+=p*Rt(.006,.048),x){n.branch(P,F,.025*u,.014*u),n.branch(F,N,.014*u,.006*u);let k=F.clone().lerp(N,.8);k.x+=u*.29*Math.sin(M),k.z-=u*.29*Math.cos(M),k.y+=p*.047,n.branch(F,k,.011*u,.003*u)}else n.branch(P,N,.022*u,.005*u);a(N.x,N.y,N.z,Rt(.54,.73)*u*f,u*T*Rt(.74,1.19),g,x?37:15)}}n.finish(i,"bark",e),mu(s.finish(i,"leaves",e),!0)}function yu(i,e){let t=new Float32Array(e*16*4),n=new _s(t,16,e,en,un),s=new St({transparent:!0,depthWrite:!1,side:at,uniforms:{bones:{value:n},night:_t},vertexShader:`varying vec2 worldXZ;flat varying int actor;attribute float walker;
    void main(){actor=int(walker+.1);worldXZ=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 worldXZ;flat varying int actor;uniform highp sampler2D bones;uniform float night;
    float bone(int a,int b){
     vec4 start=texelFetch(bones,ivec2(a,actor),0),end=texelFetch(bones,ivec2(b,actor),0);
     vec2 x=worldXZ-start.xy,seg=end.xy-start.xy;
     float t=clamp(dot(x,seg)/max(1.e-6,dot(seg,seg)),0.,1.);
     return length(x-seg*t)-mix(start.z,end.z,t);
    }
    void main(){
     float d=min(bone(0,1),bone(2,3));
     for(int i=4;i<=10;i+=6){
      d=min(d,min(bone(i,i+1),bone(i+1,i+2)));
      d=min(d,min(bone(i+3,i+4),bone(i+4,i+5)));
     }
     float aa=.027+.66*length(fwidth(worldXZ));
     gl_FragColor=vec4(.045,.069,.113,(.36-.285*night)*(1.-smoothstep(-aa,aa,d)));
    }`});s.forceSinglePass=!0;let r=new nt,o=new ot(new Float32Array(e*12),3),a=[],c=[];for(let g=0;g<e;g++){let x=g*4;a.push(x,x+1,x+2,x,x+2,x+3),c.push(g,g,g,g)}r.setIndex(a),r.setAttribute("position",o),r.setAttribute("walker",new st(c,1));let l=new je(r,s);l.frustumCulled=!1,l.renderOrder=-1,i.add(l);let h,u,d,m;return{begin(g,x,p,f,T){g===0&&r.setDrawRange(0,0),r.setDrawRange(0,(g+1)*6);let w=Hn.value;u=-w.x/Math.max(.32,w.y),d=-w.z/Math.max(.32,w.y),h=64*g,m=p;let y=1.8+2.05*Math.abs(u),R=1.8+2.05*Math.abs(d),E=T.x*T.y,A=T.z*T.y;for(let D=0;D<4;D++){let M=u+(D>=2?.5:-.5)*y,v=d+(D===1||D===2?.5:-.5)*R;o.setXYZ(g*4+D,x+M,p+.041+M*E+v*A,f+v)}},point(g,x,p,f,T,w){let y=x.elements,R=y[1]*p+y[5]*f+y[9]*T+y[13]-m,E=h+4*g;t[E]=y[0]*p+y[4]*f+y[8]*T+y[12]+R*u,t[E+1]=y[2]*p+y[6]*f+y[10]*T+y[14]+R*d,t[E+2]=w},end(){o.needsUpdate=!0,n.needsUpdate=!0}}}var Mu=z,Tr=Math.PI*2;function V1(i,e=11){let t=[],n=[];for(let r=0;r<i.length;r++){let[o,a,c,l=0]=i[r];for(let h=0;h<e;h++){let u=h*Tr/e;if(t.push(a*Math.sin(u),o,c*Math.cos(u)+l),r>0){let d=e*(r-1)+h,m=(r-1)*e+(h+1)%e;n.push(d,m,d+e,m,m+e,d+e)}}}for(let r=1;r<e-1;r++){let o=(i.length-1)*e;n.push(0,r+1,r,o,o+r,o+r+1)}let s=new nt;return s.setAttribute("position",new st(t,3)),s.setIndex(n),s.computeVertexNormals(),s}var H1={torso:[[.01,.16,.116,0],[.028,.176,.13,0],[.072,.173,.125,0],[.17,.149,.105,0],[.243,.153,.104,.006],[.369,.18,.119,.018],[.461,.189,.113,.01],[.509,.204,.089,.015],[.534,.173,.073,.015],[.564,.074,.058,.019]],waist:[[-.075,.139,.089],[-.016,.168,.13,-.009],[.073,.157,.111],[.098,.144,.104]],thigh:[[-.05,.083,.104],[.14,.091,.109],[.41,.084,.092],[.83,.064,.074],[.95,.066,.071],[1.064,.061,.062]],calf:[[-.086,.058,.066],[.025,.062,.072],[.26,.068,.077],[.67,.054,.055],[.882,.055,.06],[.96,.059,.064],[1.01,.052,.058]],neck:[[-.015,.068,.056],[.076,.047,.05],[.139,.056,.059]],head:[[0,.029,.042,.044],[.019,.052,.065,.03],[.067,.071,.082,.009],[.124,.078,.095,.004],[.161,.077,.097],[.203,.058,.075],[.22,.023,.039]],hair:[[0,.077,.085,-.017],[.044,.084,.1,-.003],[.095,.073,.091],[.113,.054,.068],[.128,.018,.026]],sleeve:[[-.144,.051,.049],[-.038,.068,.066],[.28,.065,.067],[.49,.071,.071],[.57,.066,.064]],upper:[[-.14,.044,.048],[.12,.056,.055],[.48,.051,.051],[.94,.039,.041],[1.075,.038,.036]],lower:[[-.09,.038,.037],[.2,.044,.046],[.62,.034,.034],[1.02,.027,.023]],hand:[[-.01,.026,.024],[.04,.028,.042],[.073,.024,.043],[.112,.013,.021]],shoe:[[-.085,.056,.134,.058],[-.063,.056,.134,.06],[-.036,.054,.123,.053],[-.009,.052,.089,.02],[.034,.049,.062]],sole:[[-.096,.051,.134,.058],[-.08,.058,.136,.059],[-.074,.057,.134,.058]],pack:[[-.155,.087,.043],[-.13,.119,.079],[.068,.128,.067],[.143,.113,.07],[.181,.071,.033]]};function bu(i,e){let t=new qe,n=new Tt,s=new qe,r=new Mu(0,1,0),o=new Mu,a=new Pe,c=new Map,l=yu(i,e),h=new Et({roughness:.79,side:at});h.onBeforeCompile=x=>{x.uniforms.dusk=_t,x.fragmentShader=`uniform float dusk;
`+x.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.22,.135,.074)*dusk;
#include <opaque_fragment>`)};function u(x,p){let f=c.get(x);if(!f){let T=x==="round"?new ys(1,9,7):V1(H1[x]);f=new Rn(T,h,e*(x==="round"?17:3)),f.count=0,f.frustumCulled=!1,f.name="Walkers / "+x,f.receiveShadow=!0,i.add(f),c.set(x,f)}n.updateMatrix(),s.multiplyMatrices(t,n.matrix),f.setMatrixAt(f.count,s),f.setColorAt(f.count,a.setHex(p)),f.count++}function d(x,p,f,T,w,y=1,R=1,E=1,A=0,D=0,M=0){n.position.set(f,T,w),n.rotation.set(D,A,M,"YXZ"),n.scale.set(y,R,E),u(x,p)}function m(x,p,f,T,w,y,R,E,A=1){n.position.set(f,T,w),o.set(y-f,R-T,E-w),n.scale.set(A,o.length(),A),n.quaternion.setFromUnitVectors(r,o.normalize()),u(x,p)}function g(x,p,f,T,w,y,R,E,A,D,M,v=0,U=0){let P=x%5,N=x%3!==0,F=x%4<2,k=N?.915:1.035,X=[3417375,3023390,5519910,8607796,2105379,3221282,3286305,6705469,4533020,3023133,2892320][x%11],K=P===0?4536363:2631718,G=v===2,B=v>0,J=U*1.49+x*4.57,ne=B?.35*Math.sin(J*.61):Math.sin(Tr*y),ge=B?.092*Math.sin(J*.68):.117*Math.cos(Tr*y),Se=G?.11+.44/R:B?.955:.933-.023*Math.cos((y-.015)*Tr*2),Y=.022*ne;t.makeRotationY(w).scale(o.set(R,R,R)).setPosition(p,f,T),l.begin(x,p,f,T,M),l.point(0,t,Y,Se,0,.132),l.point(1,t,Y,Se+.466,.021,.166),l.point(2,t,Y,Se+.555,.039,.057),l.point(3,t,Y,Se+.72,.063,.094),d("waist",A,Y,Se,0,k,1,1,-ge),d("torso",E,Y,Se,0,k,1,F?1.1:.94,ge,.042,.025*ne),d("neck",D,Y,Se+.511,.041,k,1,k),d("round",E,Y,Se+.553,.047,.082,.027,.072,ge);let ee=Se+.6+(B?.006*Math.sin(J*1.68):0);d("head",D,Y,ee,.066,1,1,1,.085*ne,-.045),d("hair",X,Y,ee+.115,.06,1,1,1,.06*ne,.27,.09),d("round",X,Y,ee+.124,-.008,.078,.093,.061),d("round",D,Y+.004*ne,ee+.089,.159,.014,.023,.016),(P===3||P===1)&&(d("round",X,Y,ee+.119,-.083,.061,.064,.053),d("round",X,Y+.021*ne,ee+.025,-.102,.045,.11,.049,0,.23)),!B&&(P===0||P===2||P===4)&&(d("pack",K,Y,Se+.28,-.143,k,1,1,ge,.145),d("round",5851449,Y,Se+.235,-.207,.084,.064,.018));for(let C of[-1,1]){let S=C;d("round",D,Y+.078*S,ee+.1,.045,.013,.022,.016),d("round",3155486,Y+.03*S,ee+.112,.148,.009,.004,.006),!B&&(P===0||P===2||P===4)&&d("round",K,Y+S*.125*k,Se+.416,.098,.019,.139,.019,0,-.246,.067*S);let Z=(y+(S>0?.5:0))%1,re=Math.max(0,(Z-.54)/.46),oe=re*re*(3-2*re),de=(Z<.54?.27-Z:-.27+.54*oe)*1.33/R,Fe=.096+Math.sin(re*Math.PI)*.086;B&&(de=G?.47+.035*S:.065*S,Fe=.096);let L=B?0:.42*Math.sin(re*Math.PI)*Math.cos(re*2.4),He=Se-Fe,De=Math.hypot(He,de),Ie=Math.sqrt(Math.max(0,.441**2-(De*.5)**2)),_e=G?.505:B?.518:(Se+Fe)*.5+de/De*Ie,Qe=G?.426:B?de*.5+.055:de*.5+He/De*Ie,Me=.082*S*k+Y,Ve=.091*S+Y*.42,yt=.089*S,ht=S>0?4:10;l.point(ht,t,Me,Se,0,.081),l.point(ht+1,t,Ve,_e,Qe,.061),l.point(ht+2,t,yt,Fe,de,.072),d("round",A,Ve,_e,Qe,.061*k,.067,.068*k),m("thigh",A,Me,Se,0,Ve,_e,Qe,k),m("calf",A,Ve,_e,Qe,yt,Fe,de,k),d("shoe",x%3===1?14538442:K,yt,Fe,de,1,1,1,.07*S,L),d("sole",x%3===0?2105121:12171180,yt,Fe,de,1,1,1,.07*S,L);let I=Math.cos((Z-.025)*Tr),_=Y+.194*S*k,q=Y+.229*S*k,te=Y+.215*S*k,se=(.5+.5*Math.sin(.81*J+S*1.22))**3,Q=B?.032+.081*se:-I*.116-.016,Ee=B?.182+.141*se+(G?.077:0):-I*.228+.076,ue=Se+.206+.041*(B?se:I*I),Te=B?Se+.025+.33*se+(G?.087:0):Se-.032+.096*Math.pow((1-I)*.5,2);l.point(ht+3,t,_,Se+.47,0,.064),l.point(ht+4,t,q,ue,Q,.048),l.point(ht+5,t,te,Te,Ee,.035);let Ce=F?E:D;m("upper",Ce,_,Se+.478,.019,q,ue,Q,k*(F?1.21:1)),m("sleeve",E,_,Se+.478,.019,q,ue,Q,k),m("lower",Ce,q,ue,Q,te,Te,Ee,F?1.34:.92),d("hand",D,te,Te,Ee,.9,1,.94,0,B?2.16-se*.88:Math.PI-(Ee-Q)*2)}}return{start(){c.forEach(x=>x.count=0)},pose:g,end(){l.end(),c.forEach(x=>{x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0})}}}var Su=[2651e3,14987115,15919319,4554648,12081986,10004086,2311763,15251869,8893634,4746583,15852238],G1=[3491926,4471092,2708311,12235938,4936794,3421235],W1=[11432785,10380611,13539434,7685168,13081469,14791828,8999988];function Zt(i,e,t){i.push({point:e,look:t},{point:t,look:e})}function Ds(i,e,t){let n=i.map(o=>new z(...o)),s=[0];for(let o=1;o<n.length;o++)s.push(s[o-1]+n[o].distanceTo(n[o-1]));let r=s.at(-1);return{speed:e,offset:t,move(o,a,c){let l=(t*r+o*e)%(2*r),h=Math.min(l,2*r-l),u=1;for(;u<s.length-1&&s[u]<h;)u++;a.lerpVectors(n[u-1],n[u],(h-s[u-1])/(s[u]-s[u-1])),c.subVectors(n[Math.min(u+1,n.length-1)],n[Math.max(u-2,0)]).normalize();let d=Math.min(1,Math.min(h,r-h)/.46);return Math.atan2(c.x,c.z)+(l>r?Math.PI:0)+(l>r?-1:1)*(1-d)*Math.PI*.5}}}function Na(i,e,t,n){let s=new Ct;i.add(s);let r=bu(s,e),o=new z,a=new z,c=new yi,l=new qe,h=new Cn(new z,1.38),u=0;return(d,m,g)=>{if(g&&(g.updateMatrixWorld(),c.setFromProjectionMatrix(l.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse))),s.visible=m.length>0,!s.visible)return;r.start();let x=0;for(let p=0;p<m.length;p++){let f=m[p],T;if(f.move?T=f.move(d,o,a):(o.fromArray(f.point),a.fromArray(f.look).sub(o),a.y=0,a.normalize(),T=Math.atan2(a.x,a.z)+.052*Math.sin(d*1.47+p*3)),n&&o.y>=n.constant||g&&(h.center.copy(o),h.center.y+=.87,!c.intersectsSphere(h)))continue;let w=.913+.055*(p*11%17/16);r.pose(x++,o.x,o.y+.007+(f.step||.44)-.44,o.z,T,d*(f.speed||1)/1.33+p*.557,w,f.coat?15790568:Su[(p*7+3)%Su.length],G1[p%6],W1[p%7],a,f.move?0:f.seat?2:1,d)}if(x===0){s.visible=!1;return}r.end(),u!==s.children.length&&(s.traverse(p=>{t&&p.layers.set(1),p.isInstancedMesh&&n&&(p.material.clippingPlanes=[n])}),u=s.children.length)}}function wu(i,e){let t=[],n=[],s=[],r=new cn(1,1).rotateX(-Math.PI/2),o=new St({transparent:!0,blending:Ss,depthWrite:!1,side:at,uniforms:{night:_t},vertexShader:`
  varying vec2 tx;void main(){ tx=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 tx;uniform float night;
  void main(){
   float d=1.-tx.y;
   float width=.27+.48*d;
   float falloff=exp(-2.84*d)*(1.-smoothstep(.81,1.,d))*smoothstep(.0,.075,d);
   float profile=exp(-6.*pow(abs(tx.x-.5)/width,2.));
   gl_FragColor=vec4(vec3(1.,.92,.765),night*profile*falloff*.522);
  }`}),a=new Rn(r,o,2*e.length);a.frustumCulled=!1,a.renderOrder=7;for(let g=0;g<e.length;g++)for(let x of[1,-1])for(let p of[-1,1])s.push(new z(.627*p,.72,x*2.245)),t.push(0,0,0),n.push(...x>0?[1,.91,.77]:[1,.063,.022]);let c=new nt,l=new st(t,3);c.setAttribute("position",l),c.setAttribute("color",new st(n,3));let h=new fr(c,new St({transparent:!0,depthWrite:!1,vertexColors:!0,blending:Ss,uniforms:{night:_t},vertexShader:`varying vec3 tint;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);tint=color;
  float s=abs(projectionMatrix[1][1]);gl_PointSize=clamp(2.8+355.*s/(projectionMatrix[2][3]<0.?max(.1,-p.z):1.),4.,27.);
  gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec3 tint;uniform float night;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tint,night*(exp(-d*4.5)*.67+.87*(1.-smoothstep(.04,.32,d))));}"}));h.renderOrder=9,h.frustumCulled=!1,i.add(h,a);let u=new z,d=new qe,m=new qe;return(g,x)=>{if(a.visible=h.visible=_t.value>.002,!!h.visible){g.updateMatrix();for(let p=0;p<4;p++)u.copy(s[x*4+p]).applyMatrix4(g.matrix),l.setXYZ(x*4+p,u.x,g.visible?u.y:-2e3,u.z);for(let p=0;p<2;p++)m.makeScale(3.38,1,7.7).setPosition(p?.69:-.69,g.visible?.087:-2e3,5.99),a.setMatrixAt(2*x+p,d.multiplyMatrices(g.matrix,m));l.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0}}}function Eu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new nt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Tu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][d]);let g=Tu(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Tu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ot(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ns=z,Us=Math.PI,Z5=Us*2;function Au(i,e){let t=[];function n(c,l,h=0,u=0,d=0){c.index&&(c=c.toNonIndexed()),c.translate(h,u,d);let m=new Float32Array(c.attributes.position.count*3),g=new Pe(l);for(let x=0;x<m.length;x+=3)g.toArray(m,x);c.setAttribute("color",new ot(m,3)),c.deleteAttribute("uv"),t.push(c)}let s=(c,l,h,u,d,m,g)=>n(new _n(u,d,m),g,c,l,h);function r(c,l){let h=[];for(let d=1;d<c.length;d++){let m=([p,f,T,w])=>[[-f+.08,T,p],[-f,T+.1,p],[-f*.985,w-.09,p],[-f+.115,w,p],[0,w+.028,p],[f-.115,w,p],[f*.985,w-.09,p],[f,T+.1,p],[f-.08,T,p]],g=m(c[d-1]),x=m(c[d]);for(let p=0;p<g.length;p++){let f=(p+1)%g.length;h.push(...g[p],...g[f],...x[p],...g[f],...x[f],...x[p]),!(p<1||p>7)&&(d===1&&h.push(...g[0],...g[p+1],...g[p]),d===c.length-1&&h.push(...x[0],...x[p],...x[p+1]))}}let u=new nt;u.setAttribute("position",new st(h,3)),u.computeVertexNormals(),n(u,l)}let o=e?1.61:1.37;r([[-2.22,.79,.245,.82],[-1.92,.91,.19,.99],[-.95,.916,.18,1.03],[.89,.91,.18,.966],[1.83,.905,.2,.847],[2.23,.799,.238,.735]],i),r([[-1.75,.79,.87,1.025],[e?-1.47:-.98,.761,.902,o-.02],[-.3,.776,.92,o],[.47,.78,.91,o-.051],[1.24,.84,.84,.958]],2439489),r([[e?-1.54:-1.04,.743,o-.115,o-.014],[-.29,.77,o-.097,o+.031],[.52,.76,o-.125,o-.03]],i),s(0,.53,2.235,1.05,.214,.02,2435370),s(0,.308,2.232,1.29,.087,.03,3684924),s(0,.52,-2.232,.43,.137,.026,15262930);for(let c of[-1,1]){s(.63*c,.689,2.22,.326,.078,.041,16775641),s(.606*c,.724,-2.22,.37,.091,.052,11156007),s(.773*c,(o+.86)/2,-.18,.073,o-.9,.088,3158837),s(.945*c,.984,.77,.18,.104,.15,i);for(let l of[-1.412,1.396])n(new zi(.33,.33,.19,18).rotateZ(Us/2),2237476,.857*c,.328,l),n(new zi(.197,.197,.04,16).rotateZ(Us/2),12895161,.952*c,.328,l),n(new zi(.134,.134,.03,10).rotateZ(Us/2),6778480,.971*c,.328,l);s(.91*c,.8,-.57,.01,.028,.166,9212304),s(.91*c,.79,.08,.01,.028,.166,9212304)}let a=Eu(t);return new je(a,new Et({vertexColors:!0,side:at,roughness:.35,metalness:.32}))}function X1(i,e,t){let n=new St({transparent:!0,depthWrite:!1,uniforms:{strength:{value:t}},vertexShader:"varying vec2 st; varying vec3 coord;void main(){st=uv;vec4 p=instanceMatrix*vec4(position,1.);coord=p.xyz;gl_Position=projectionMatrix*modelViewMatrix*p;}",fragmentShader:"varying vec2 st;varying vec3 coord;uniform float strength;void main(){float a=length(2.*st-1.);gl_FragColor=vec4(.11,.12,.09,strength*(1.-smoothstep(.40,1.,a)));}"}),s=new Rn(new cn(1,1).rotateX(-Us/2),n,e);return s.frustumCulled=!1,s.renderOrder=-1,i.add(s),s}var Cu=-.6,Ru=.12,Er=new Tt,J5=new Ns(0,1,0);function q1(i,e,t,n,s,r,o,a=0,c=0){Er.position.set(t,n,s),Er.rotation.set(c,a,0,"YXZ"),Er.scale.set(r,1,o),Er.updateMatrix(),i.setMatrixAt(e,Er.matrix),i.instanceMatrix.needsUpdate=!0}var Y1=i=>i.map(e=>{let t=[0],n=e.map(o=>new Ns(...o));for(let o=1;o<n.length;o++)t.push(t[o-1]+n[o].distanceTo(n[o-1]));let s=t[t.length-1];function r(o,a){o=Math.max(0,Math.min(s,o));let c=0,l=t.length-1;for(;l-c>1;){let h=c+l>>1;t[h]<o?c=h:l=h}return a.lerpVectors(n[c],n[l],(o-t[c])/(t[l]-t[c]))}return{L:s,sample:r}}),Ar=new Ns,Cr=new Ns,Iu=new Ns,Z1=(i,e)=>(i%e+e)%e;function J1(i,e){i.sample(e,Ar),i.sample(e+1.45,Cr),i.sample(e-1.45,Iu),Cr.sub(Iu).normalize()}function $1(i){let e=new Et({color:3752510,side:at,roughness:.86}),t=6,n=new nt,s=[],r=new Float32Array(t*15*3);for(let l=0;l<t;l++){let h=15*l;s.push(h,h+1,h+2,h,h+2,h+3,h+1,h+4,h+3,h+1,h+3,h+2);for(let u of[h+5,h+10])s.push(u,u+1,u+3,u,u+3,u+4,u+1,u+2,u+3)}n.setIndex(s),n.setAttribute("position",new ot(r,3));let o=new je(n,e);o.frustumCulled=!1,o.name="Circling swifts",i.add(o);let a=new qe,c=new Ns;return l=>{let h=0;function u(d,m,g){c.set(d,m,g).applyMatrix4(a).toArray(r,h),h+=3}for(let d=0;d<t;d++){let m=.134*l+1.92-d*.083-.02*Math.sin(l*.31+d),g=37+(d%3-1)*3.1,x=Math.cos(m)*g-2,p=Math.sin(m)*(g+5)-5,f=37+2.8*Math.sin(m*2+d*.68)+Math.sin(d*7.5),T=Math.atan2(-Math.sin(m)*g,Math.cos(m)*(g+5));a.makeRotationFromEuler(new Qt(.07*Math.sin(m*3),T,.18+.24*Math.cos(m+d*.32),"YXZ")).setPosition(x,f,p),u(0,.02,.39),u(-.073,0,.05),u(0,.082,-.057),u(.073,0,.05),u(0,-.03,-.38);let w=Math.sin(l*13.5+2.2*d)*Math.pow(Math.max(0,Math.cos(l*.95+d*.7)),2);for(let y of[-1,1])u(0,.05,.14),u(y*.4,.16+.17*w,.19),u(y*.89,.09+.46*w,-.14),u(y*.45,.127+.25*w,-.058),u(0,.04,-.16)}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()}}function Pu(i,e,t,n){let s=Y1(e),r=new Ct,o=new Ct,a=new Ct;i.add(r,o,a);let c=$1(r);t||(r.position.y=43);let l=[],h=[12830394,1203817,15656919,4675686,12434098,3230296,2568501,9747143,15526618];if(t&&n){let x=new Tt;for(let p=0;p<6;p++){let f=Au(h[p],p%3===0),T=new Rn(f.geometry,f.material,12);T.castShadow=!0,T.receiveShadow=!0;for(let w=0;w<12;w++){let y=p*12+w,R=(y*79+16)%192,E=-182.47+R%24*3.06,A=12+Math.floor(R/48)*24+(Math.floor(R/24)%2?7:-7);x.position.set(E,n(E,A)+.12,A),x.rotation.set(-Math.atan((n(E,A+2)-n(E,A-2))/4),y%2?0:Math.PI,Math.atan((n(E+1,A)-n(E-1,A))/2),"ZXY"),x.updateMatrix(),T.setMatrixAt(w,x.matrix)}a.add(T)}}for(let x=0;x<s.length;x++){let p=s[x],f=t&&x===4?3.4:(x%2?-1:1)*(6.3+x*.514),T=Math.max(3,Math.round(p.L/36));for(let w=0;w<T;w++){let y=(w+[.41,.82,.06,.62,.45,.07,.71,.12,.88,.32][x%10])/T*p.L;l.push([p,y,f,h[(w*5+x*7)%9],(w+x)%3===0])}}let u=l.map(x=>{let p=Au(x[3],x[4]);return p.receiveShadow=!0,a.add(p),p}),d=X1(a,u.length,.71),m=wu(a,l);function g(x,p){if(p){let f=Math.max(p.y,115);Cu=-p.x/f,Ru=-p.z/f}r.visible&&c(x),a.visible&&l.forEach(([f,T,w],y)=>{let R=Z1(T+w*x,f.L),E=u[y];J1(f,R);let A=Math.atan2(Cr.x,Cr.z)+(w<0?Us:0),D=-Math.asin(Cr.y)*Math.sign(w);E.rotation.set(D,A,0,"YXZ"),E.position.copy(Ar),E.position.y+=.006,E.visible=R>2.4&&R<f.L-2.4,m(E,y),q1(d,y,Ar.x+Cu*.29,E.visible?Ar.y+.059:-100,Ar.z+Ru*.29,3.58,6.59,A,D)})}return g(0),{move:g,flock:r,people:o,traffic:a}}var K1=fe?{230:3561533,231:6652988,232:9678167,233:6571569,234:14867921,235:12170924,236:2965826,237:5535604,238:11957059,239:14665373,240:13077819,241:3752795,242:11039571,243:15655629,244:16768426,245:4273710,246:14213266,247:12683097,248:1256756,32:14870247,220:10201778,221:13095638,222:6714237,1098:16042092,1122:10045750,1123:2308427,1124:13748665,1125:6525002,1126:4683326,1127:11827023,1128:16051677,1129:1062213,1130:3429220,1131:15328988,1132:16773316,1133:1326129,1134:14067295,7:13748148,9:13021324,10:13353397,11:5345687,13:11637106,14:13810853,15:3491672,16:9726282,17:9545823,20:15856110,23:16185076,24:9351106,25:11450304,27:15065040,28:14999508,29:14538958,30:14868439,31:16382453,34:7640486,35:12899804,36:12567750,38:16184297,39:13159887,40:10667984,41:11712956,42:13422287,46:9482938,68:14340547,79:13881030,135:12101525,200:14604237,201:15130571,1043:4869200,1046:8428708,1047:13551030,1048:15855837,1050:6582651,1051:11381932,1052:6710113,1053:13025463,1080:9150566,1081:4409163,1082:13223098,1083:15850143,1084:7038561,1085:10199715,1086:5652792,1087:13804102,1088:12302509,1089:4804178,1091:8884631,1092:11315873,1093:5525321,1095:14935264,1096:14603975,1100:14738403,1101:2375522,1102:1320499,1103:5731719,1104:2173234,1105:16774089,1106:13398081}:{16:9285055,20:16053489,23:8740938,54:11719643,55:3158327,62:9788496,79:11368275,201:14207925,202:14276045,203:15657183,204:10002341,205:10922924,206:6911099,207:15591902,209:12489307,210:12047836,211:14525785,212:7876151,213:13546906,214:7415341,215:16768417,1113:4606282,1116:15658725,1119:12828598,1120:10920084,1121:14657099,1006:8165715,1200:7903406,1201:13081980,1202:12284998,1203:16051162,1204:5261635,1205:12375002,1206:7770708,1207:12106937,1210:9919308,1211:7639168,1212:14076342,1213:5599362,1214:6652482,1215:9529159,1220:3290941,1221:4547451,1222:14338994,1223:11900003,1224:16761220,1225:10790307,1226:3623001,1227:13879477,1228:7376973,1229:0,1230:9672341,1231:4671815,1232:12828598},j1=`varying vec3 loc;
uniform float dark,hue;
uniform vec3 led,solarDir;
uniform sampler2D atlas;
float hashU(vec2 v){vec3 q=fract(v.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noiseU(vec2 a){vec2 f=fract(a),i=floor(a);f=f*f*(3.-2.*f);return mix(mix(hashU(i),hashU(i+vec2(1.,0.)),f.x),mix(hashU(i+vec2(0.,1.)),hashU(i+1.),f.x),f.y);}
`;function Ti(i,e,t){let n=i.onBeforeCompile,s=i.customProgramCacheKey(),r=e==="glass"||e==="ribbon"||e==="fin",o="",a="";return(e==="wall"||e==="stone")&&(o=`
 vec2 tile=siteUV/${e==="wall"?"vec2(.259,.088)":e==="roof"?"vec2(1.1,3.3)":e==="stone"?"vec2(1.5,1.25)":"vec2(.97,3.4)"};
 ${e==="wall"?"tile.x+=.5*mod(floor(tile.y),2.);":""}
 vec2 jt=abs(fract(tile-.5)-.5)/max(vec2(.001),fwidth(tile));
 float atten=1.-smoothstep(.13,.65,max(fwidth(tile.x),fwidth(tile.y)));
 diffuseColor.rgb*=(.965+.057*noiseU(siteUV*2.1)+.05*(hashU(floor(siteUV*61.))-.5)+atten*(.057*(hashU(floor(tile))-.5)-.1*(1.-smoothstep(.05,.75,min(jt.x,jt.y)))));
 `),e==="wood"&&(o=`
 vec2 o=vec2(siteUV.x*.91+siteUV.y*.415,siteUV.y*.91-siteUV.x*.415);
 vec2 uvw=o*vec2(.48,5.45);uvw.x+=hashU(vec2(floor(uvw.y),7.));
 float streak=noiseU(vec2(o.x*1.45,36.*o.y+.55*noiseU(2.*o)));
 float join=1.-smoothstep(.008,.046,min(fract(uvw.y),1.-fract(uvw.y)));
 diffuseColor.rgb*=.72+.22*hashU(floor(uvw))+.29*streak-.13*join*(1.-smoothstep(.15,.7,fwidth(uvw.y)));
 `),e==="water"&&(o="diffuseColor.rgb*=.8+.29*noiseU(siteUV*vec2(2.,14.))+.12*noiseU(siteUV*4.);"),(e==="skylight"||e==="glass"||e==="guard"||e==="mirror")&&(o=`
   vec3 look=normalize(vViewPosition);
   vec3 worldView=normalize(look*mat3(viewMatrix));
   vec3 surf=${e==="mirror"?"norm":"normalize(vNormal*mat3(viewMatrix))"};
   float edge=1.-abs(dot(worldView,surf));
   vec3 reflected=reflect(-worldView,surf);
   float skyFactor=smoothstep(-.14,.58,reflected.y);
   float azimuth=atan(reflected.x,reflected.z);
   vec2 cloudUV=reflected.xz*3.8/(.68+abs(reflected.y));
   float veil=smoothstep(.33,.78,.74*noiseU(cloudUV)+.26*noiseU(cloudUV*3.2));
   float sunSpec=pow(max(0.,dot(reflected,solarDir)),180.);
   float fresnel=.056+.94*pow(edge,3.3);
   vec3 clearSky=mix(vec3(.19,.278,.38),vec3(.69,.785,.85),veil*.79);
   vec2 rayCell=vec2(azimuth*7.4,reflected.y*5.);
   float towerHeight=.05+.69*hashU(vec2(floor(rayCell.x),.53));
   float skyline=1.-smoothstep(towerHeight-.041,towerHeight+.041,reflected.y);
   vec3 city=mix(vec3(.036,.061,.084),vec3(.113,.152,.185),noiseU(floor(rayCell*vec2(6.,16.))));
   vec3 envRefl=mix(clearSky,city,skyline)*(.93-.84*dark);
   ${e==="skylight"?`
    diffuseColor.a=clamp(.224+.308*fresnel+.083*veil-.12*dark,.19,.78);
    diffuseColor.rgb=mix(vec3(.052,.099,.161),clearSky,.167);
   `:e==="mirror"?`
    vec2 mCell=vec2(siteUV.x/1.48,loc.y/3.91);
    vec2 seam=abs(fract(mCell-.5)-.5)/max(fwidth(mCell),vec2(.001));
    float frame=1.-smoothstep(.055,.72,min(seam.x,seam.y));
    diffuseColor.rgb=mix(diffuseColor.rgb*.4,envRefl,.39)*(1.-.45*frame);
   `:`
    diffuseColor.a=clamp(${e==="guard"?".16":".27"}+.39*fresnel+.075*skyFactor-.075*dark,.115,.72);
    diffuseColor.rgb=mix(vec3(.053,.122,.154),vec3(.34,.48,.59),.14+.62*edge);
   `}
  `,a=`
   outgoingLight+=envRefl*(.23+.61*fresnel)+vec3(1.,.94,.82)*sunSpec*(1.-dark)*1.23;
   float occupied=.56+.44*smoothstep(.45,.68,hashU(floor(vec2(siteUV.x*.16,loc.y/3.91))));
   ${e==="mirror"?`
    outgoingLight+=dark*mix(vec3(.49,.69,.96),warm,hashU(floor(mCell)))*smoothstep(.67,.96,hashU(floor(mCell/vec2(2.,1.))))*.32*(1.-frame)*occupied;
   `:e==="skylight"?`
    outgoingLight+=dark*mix(vec3(.13,.245,.38),accent,.22)*.27;
   `:e==="guard"?"":`
    outgoingLight+=dark*(.26*warm*occupied+accent*(.07+.65*wash)*(.58+.42*occupied));
   `}
  `),e==="foliage"&&(o="diffuseColor.rgb*=.84+.32*noiseU(loc.xz*4.5);",a="outgoingLight+=diffuseColor.rgb*(.14+.34*dark+.26*abs(dot(norm,solarDir))*(1.-dark));"),e==="lantern"&&(a="outgoingLight+=dark*vec3(1.,.66,.32)*1.2;"),(e==="ribbon"||e==="fin")&&(o=""),(e==="canopy"||e==="alloy"||e==="fin"||e==="ribbon")&&(o=`
   vec3 vEye=normalize(vViewPosition);vec3 nEye=${e==="alloy"?"mat3(viewMatrix)*norm":"normalize(vNormal)"};
   vec3 dirRefl=reflect(-vEye,nEye)*mat3(viewMatrix);
   float ridge=smoothstep(.05,.81,dirRefl.y);
   float pearl=pow(max(0.,dot(dirRefl,solarDir)),34.);
   diffuseColor.rgb*=.94+.09*ridge;
  `),e==="mass"&&(a=`
  vec2 cellU=vec2(dot(loc.xz,normalize(vec2(norm.z,-norm.x)+.0001))/1.65,(loc.y+.55)/3.74);
  float unit=hashU(floor(cellU/vec2(2.,1.)));
  vec2 wu=fract(cellU);
  float maskU=smoothstep(.05,.13,wu.x)*(1.-smoothstep(.86,.95,wu.x))*smoothstep(.22,.29,wu.y)*(1.-smoothstep(.77,.84,wu.y));
  outgoingLight+=dark*maskU*(1.-abs(norm.y))*(.014+.335*smoothstep(.64,.87,unit))*mix(vec3(1.,.63,.35),vec3(.54,.77,1.),step(.875,unit));
 `),e==="fin"&&(a=`
  float ribs=.48+.52*pow(max(0.,dot(norm,normalize(vec3(.25,-.8,.5)))),2.);
  outgoingLight+=dark*accent*(.127+.36*wash+.05*noiseU(loc.xz))*ribs;
 `),e==="ribbon"&&(a=`
  float low=1.-smoothstep(12.,32.,loc.y);
  outgoingLight+=dark*accent*(.048+.314*low+.075*noiseU(loc.xz*.12))*(.56+.44*abs(norm.y));
 `),["canopy","ribbon","fin","alloy"].includes(e)&&(a+="outgoingLight+=((vec3(.028,.046,.07)*ridge+vec3(.52,.42,.27)*pearl)*(1.-dark));"),e==="stone"&&(a="outgoingLight+=warm*dark*.28*diffuseColor.rgb*(1.-smoothstep(38.,78.,length(loc.xz)))*smoothstep(.3,3.,loc.y);"),(e==="wood"||e==="inside")&&(a="outgoingLight+=dark*warm*diffuseColor.rgb*(.46+.31*noiseU(loc.xz*.45))+.071*diffuseColor.rgb;"),e==="wall"&&(o+=" diffuseColor.rgb*=.82+.24*noiseU(vec2(siteUV.x*.9,siteUV.y*2.74))+.13*noiseU(siteUV*.31);"),e==="wall"&&(a="outgoingLight+=dark*warm*diffuseColor.rgb*(.055+.63*pow(max(0.,cos(siteUV.x*.82)),6.)*exp(-.146*max(loc.y,0.)));"),fe&&["stone","inside","alloy","wood","ribbon","foliage"].includes(e)&&(a+=`
   // The fixed lighting follows each row of pendants and the mezzanine ceiling.
   vec2 p8=loc.xz;
   float bulb8=0.;
   if(abs(p8.x)<46.&&p8.y>-104.&&p8.y<69.&&loc.y<21.){
    if(loc.y>9.5&&p8.y< -36.){
     vec2 bd8;
     ${[[-33,-49],[-22,-58],[-5,-58],[5,-72],[19,-92],[29,-83],[30,-65],[30,-49]].map(([c,l])=>"bd8=p8-vec2("+c+".,"+l+".);bulb8+=1./(1.+dot(bd8,bd8)*.07);").join("")}
     bulb8*=1.-smoothstep(14.,18.,loc.y);
    }else if(p8.y>6.){
     vec2 bd8;
     ${[[16,52],[22,41],[15,30],[12,19],[17,10]].map(([c,l])=>"bd8=p8-vec2("+c+".,"+l+".);bulb8+=1./(1.+dot(bd8,bd8)*.062);").join("")}
     bulb8*=1.-smoothstep(8.,12.,loc.y);
    }else if(p8.y< -11.){
     vec2 bd8=mod(p8-vec2(1.,1.),vec2(10.,7.))-vec2(5.,3.5);
     bulb8=(.22+.91/(1.+dot(bd8,bd8)*.175))*(1.-smoothstep(32.,37.,abs(p8.y)));
    }
    outgoingLight+=(.035+diffuseColor.rgb)*warm*(.047+.69*dark)*bulb8*(.44+.56*abs(norm.y));
   }
 `),i.onBeforeCompile=(c,l)=>{n.call(i,c,l),Object.assign(c.uniforms,{led:Pa,hue:La,dark:_t,solarDir:Hn,atlas:t}),c.vertexShader=`varying vec3 loc;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 loc=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=j1+c.fragmentShader.replace("#include <roughnessmap_fragment>",`
    vec3 norm=normalize(cross(dFdx(loc),dFdy(loc)));
    vec2 siteUV=abs(norm.y)>.55?loc.xz:vec2(dot(loc.xz,normalize(vec2(norm.z,-norm.x)+.00001)),loc.y);
    ${o}
    #include <roughnessmap_fragment>`).replace("#include <opaque_fragment>",`
    vec3 warm=vec3(1.,.556,.25);
    vec3 accent=mix(warm,led*(1.19/max(.5,max(led.r,max(led.g,led.b)))),hue);
    float storey=(loc.y-${fe?"1.15":"3.01"})/4.27;
    float wash=pow(1.-abs(fract(storey)-.50)*2.,3.);
    ${a}
    if(loc.y<14.) {
      vec3 pools=texture2D(atlas,loc.xz/510.+.5).rgb;
      outgoingLight+=dark*(pools.r*warm+pools.g*accent+pools.b*vec3(.5,.75,1.))*(.041+diffuseColor.rgb)*(.97-smoothstep(2.,14.,loc.y)*.97);
    }
    #include <opaque_fragment>`)},i.customProgramCacheKey=()=>s+e+fe,i}function Lu(i,e){let t=[1091,1092,1230].includes(i),n=(fe?[34,35,40,24,1046]:[16,54,210,211]).includes(i),s=fe&&i===24,r=fe&&[230,231,232,246].includes(i)?"foliage":s?"skylight":n?[54,210,40].includes(i)?"guard":"glass":t?"mass":[1200,1205,1213,1221,1102,1103,1130].includes(i)?"mirror":[215,1224,1105,1132,244].includes(i)?"lantern":[62,1210,1122].includes(i)?"wall":(fe?[13,14,16,238,247]:[23,79]).includes(i)?"wood":(fe?[7,27,28,29,200,201,1047,1053,1082,1096]:[201,202,1119,1212,1227]).includes(i)?"stone":(fe?[15,30,135,38,234,237,239,241,242,243,245]:[203,207,211,212,213,214]).includes(i)?"inside":!fe&&i===20?"fin":fe&&i===23?"canopy":fe&&[31,32].includes(i)?"ribbon":[235,236,240,220,221,222,204,206,209,25,1085,1100,1202,1223].includes(i)?"alloy":i===11?"water":"base",o=t?48:[1043,1113,1081,1231].includes(i)?29:[17,1080,1006,1206,1214,1228].includes(i)?167:[1047,1119,1082,1096].includes(i)?17:null,a=["glass","skylight","canopy","fin","ribbon","guard"].includes(r)||[1100,220,221,222].includes(i),c=o?Ua(o):new Et({side:at,flatShading:!a,color:K1[i]??12827313,metalness:r==="alloy"?.37:n?.067:r==="fin"?.09:.022,roughness:n?.15:r==="fin"?.29:r==="water"?.14:r==="mirror"?.19:r==="alloy"?.32:.73,transparent:n,depthWrite:!n});return n&&(c.forceSinglePass=!0,c.opacity=s?.43:.3),[1048,1116,1121,1083,1087].includes(i)&&(c.polygonOffset=!0,c.polygonOffsetUnits=-3,c.polygonOffsetFactor=-1),fe&&i===1091&&c.color.setHex(12031621),fe&&i===1092&&c.color.setHex(13555417),fe&&[220,221].includes(i)&&c.color.setHex(i===220?6322312:8229275),fe&&i===244&&(c.emissive.setHex(16767392),c.emissiveIntensity=1.25),c.shadowSide=at,Ti(c,r,e)}var cc=9296;function Ze(){return cc=Math.imul(cc,1664525)+1013904223>>>0,cc/4294967296}var Q1=i=>i[Math.floor(Ze()*i.length)],Fa=kn.clamp,Du=z,hc=i=>Fa(.042*(i-85),-5.08,.31),Fs=[[-8.995,-8.996,-8.998,-8.999,-8.997,-8.993,-8.985,-8.973,-8.958,-8.936,-8.907,-8.877,-8.853,-8.839,-8.832,-8.831,-8.83,-8.83,-8.83,-8.83,-8.83,-8.83,-8.83,-8.827,-8.816,-8.779,-8.698,-8.57,-8.428,-8.315,-8.252,-8.225,-8.205,-8.166,-8.083,-7.956,-7.816,-7.706,-7.643,-7.615,-7.596,-7.562,-7.502,-7.429,-7.383,-7.405,-7.495,-7.617,-7.737,-7.836,-7.907,-7.946,-7.944,-7.894,-7.807,-7.723,-7.681,-7.704,-7.791,-7.922,-8.06,-8.182,-8.3,-8.443,-8.623,-8.829,-9.047,-9.259,-9.44,-9.56,-9.613,-9.618,-9.602,-9.583,-9.568,-9.557,-9.55,-9.545],[-8.997,-8.998,-9,-9.002,-9.001,-8.996,-8.986,-8.973,-8.955,-8.932,-8.903,-8.873,-8.851,-8.838,-8.832,-8.83,-8.83,-8.83,-8.83,-8.83,-8.83,-8.83,-8.83,-8.827,-8.815,-8.778,-8.697,-8.568,-8.426,-8.314,-8.252,-8.225,-8.205,-8.165,-8.082,-7.955,-7.815,-7.705,-7.643,-7.614,-7.592,-7.553,-7.485,-7.403,-7.35,-7.368,-7.459,-7.59,-7.722,-7.834,-7.915,-7.958,-7.952,-7.895,-7.805,-7.719,-7.677,-7.699,-7.785,-7.915,-8.053,-8.176,-8.294,-8.437,-8.618,-8.828,-9.049,-9.263,-9.443,-9.562,-9.614,-9.617,-9.6,-9.58,-9.565,-9.554,-9.546,-9.542],[-9.001,-9.003,-9.007,-9.011,-9.01,-9.004,-8.99,-8.971,-8.948,-8.921,-8.892,-8.865,-8.846,-8.836,-8.831,-8.83,-8.83,-8.83,-8.83,-8.83,-8.83,-8.83,-8.829,-8.826,-8.813,-8.773,-8.688,-8.559,-8.419,-8.31,-8.25,-8.224,-8.204,-8.163,-8.079,-7.951,-7.812,-7.703,-7.64,-7.609,-7.581,-7.528,-7.442,-7.34,-7.271,-7.281,-7.374,-7.519,-7.675,-7.816,-7.921,-7.971,-7.956,-7.886,-7.789,-7.705,-7.666,-7.688,-7.769,-7.896,-8.035,-8.16,-8.28,-8.423,-8.607,-8.822,-9.049,-9.266,-9.444,-9.559,-9.608,-9.609,-9.591,-9.571,-9.555,-9.544,-9.537,-9.533],[-9.007,-9.01,-9.017,-9.023,-9.023,-9.013,-8.993,-8.965,-8.935,-8.905,-8.877,-8.854,-8.84,-8.833,-8.831,-8.83,-8.83,-8.83,-8.83,-8.829,-8.829,-8.829,-8.827,-8.822,-8.805,-8.758,-8.666,-8.535,-8.399,-8.299,-8.245,-8.221,-8.2,-8.156,-8.069,-7.94,-7.803,-7.697,-7.635,-7.6,-7.558,-7.485,-7.373,-7.249,-7.166,-7.167,-7.256,-7.406,-7.582,-7.752,-7.882,-7.941,-7.919,-7.836,-7.739,-7.667,-7.641,-7.666,-7.743,-7.863,-8,-8.129,-8.253,-8.399,-8.585,-8.805,-9.037,-9.253,-9.427,-9.538,-9.586,-9.588,-9.572,-9.553,-9.538,-9.528,-9.521,-9.518],[-9.015,-9.019,-9.027,-9.034,-9.034,-9.019,-8.989,-8.952,-8.916,-8.885,-8.861,-8.844,-8.835,-8.831,-8.83,-8.83,-8.83,-8.829,-8.829,-8.827,-8.825,-8.823,-8.819,-8.81,-8.783,-8.724,-8.621,-8.489,-8.364,-8.278,-8.234,-8.212,-8.187,-8.136,-8.043,-7.914,-7.783,-7.683,-7.622,-7.578,-7.517,-7.417,-7.279,-7.141,-7.052,-7.047,-7.124,-7.261,-7.433,-7.61,-7.751,-7.815,-7.79,-7.71,-7.63,-7.588,-7.59,-7.629,-7.703,-7.812,-7.941,-8.073,-8.205,-8.359,-8.549,-8.771,-9.003,-9.217,-9.388,-9.497,-9.546,-9.553,-9.541,-9.527,-9.515,-9.507,-9.501,-9.498],[-9.027,-9.03,-9.036,-9.041,-9.036,-9.013,-8.975,-8.931,-8.892,-8.864,-8.845,-8.835,-8.829,-8.827,-8.826,-8.827,-8.827,-8.827,-8.825,-8.82,-8.812,-8.804,-8.793,-8.774,-8.733,-8.656,-8.543,-8.416,-8.31,-8.244,-8.213,-8.191,-8.156,-8.092,-7.991,-7.866,-7.746,-7.655,-7.592,-7.532,-7.446,-7.317,-7.162,-7.022,-6.941,-6.934,-6.993,-7.099,-7.237,-7.387,-7.512,-7.57,-7.553,-7.497,-7.457,-7.463,-7.507,-7.57,-7.648,-7.746,-7.863,-7.994,-8.136,-8.301,-8.497,-8.719,-8.949,-9.162,-9.332,-9.443,-9.497,-9.511,-9.506,-9.497,-9.49,-9.485,-9.481,-9.48],[-9.045,-9.045,-9.045,-9.042,-9.027,-8.995,-8.951,-8.904,-8.867,-8.841,-8.827,-8.819,-8.815,-8.813,-8.813,-8.815,-8.817,-8.818,-8.813,-8.799,-8.777,-8.753,-8.726,-8.689,-8.629,-8.538,-8.423,-8.312,-8.23,-8.188,-8.167,-8.142,-8.094,-8.015,-7.91,-7.795,-7.69,-7.606,-7.532,-7.447,-7.331,-7.182,-7.024,-6.899,-6.836,-6.832,-6.871,-6.937,-7.024,-7.122,-7.207,-7.251,-7.249,-7.233,-7.246,-7.303,-7.392,-7.488,-7.581,-7.674,-7.781,-7.909,-8.061,-8.238,-8.439,-8.661,-8.887,-9.099,-9.273,-9.39,-9.452,-9.473,-9.476,-9.473,-9.47,-9.468,-9.467,-9.466],[-9.066,-9.064,-9.057,-9.043,-9.018,-8.979,-8.93,-8.881,-8.84,-8.81,-8.791,-8.781,-8.775,-8.772,-8.773,-8.778,-8.786,-8.791,-8.783,-8.754,-8.708,-8.653,-8.596,-8.531,-8.452,-8.355,-8.253,-8.166,-8.113,-8.09,-8.077,-8.047,-7.988,-7.904,-7.807,-7.709,-7.618,-7.528,-7.43,-7.313,-7.172,-7.02,-6.881,-6.786,-6.745,-6.746,-6.77,-6.802,-6.84,-6.883,-6.922,-6.946,-6.958,-6.98,-7.037,-7.135,-7.26,-7.387,-7.503,-7.608,-7.716,-7.847,-8.006,-8.189,-8.391,-8.607,-8.828,-9.037,-9.216,-9.344,-9.417,-9.448,-9.458,-9.459,-9.459,-9.459,-9.459,-9.46],[-9.086,-9.083,-9.074,-9.057,-9.029,-8.988,-8.934,-8.871,-8.808,-8.756,-8.72,-8.699,-8.688,-8.682,-8.685,-8.697,-8.717,-8.733,-8.725,-8.68,-8.601,-8.507,-8.408,-8.31,-8.213,-8.12,-8.037,-7.976,-7.943,-7.933,-7.923,-7.893,-7.837,-7.766,-7.693,-7.617,-7.53,-7.421,-7.288,-7.14,-6.992,-6.86,-6.763,-6.709,-6.692,-6.699,-6.713,-6.725,-6.731,-6.733,-6.734,-6.737,-6.751,-6.79,-6.868,-6.986,-7.129,-7.279,-7.421,-7.551,-7.679,-7.822,-7.987,-8.166,-8.356,-8.559,-8.769,-8.975,-9.158,-9.299,-9.388,-9.432,-9.449,-9.453,-9.453,-9.452,-9.451,-9.451],[-9.104,-9.103,-9.099,-9.09,-9.071,-9.034,-8.97,-8.878,-8.772,-8.675,-8.606,-8.566,-8.545,-8.537,-8.543,-8.566,-8.602,-8.634,-8.633,-8.579,-8.475,-8.344,-8.207,-8.078,-7.966,-7.875,-7.803,-7.753,-7.728,-7.72,-7.711,-7.686,-7.647,-7.607,-7.567,-7.513,-7.424,-7.29,-7.126,-6.962,-6.829,-6.743,-6.703,-6.694,-6.7,-6.711,-6.72,-6.723,-6.714,-6.694,-6.671,-6.658,-6.662,-6.694,-6.765,-6.878,-7.022,-7.182,-7.347,-7.506,-7.662,-7.824,-7.993,-8.16,-8.329,-8.51,-8.707,-8.905,-9.089,-9.242,-9.35,-9.412,-9.437,-9.44,-9.435,-9.43,-9.425,-9.423],[-9.128,-9.131,-9.137,-9.142,-9.138,-9.107,-9.028,-8.895,-8.731,-8.578,-8.466,-8.399,-8.365,-8.354,-8.367,-8.403,-8.455,-8.502,-8.512,-8.461,-8.352,-8.203,-8.042,-7.892,-7.767,-7.666,-7.586,-7.529,-7.497,-7.484,-7.473,-7.456,-7.44,-7.432,-7.424,-7.388,-7.297,-7.149,-6.973,-6.817,-6.72,-6.69,-6.705,-6.734,-6.756,-6.768,-6.774,-6.773,-6.76,-6.735,-6.706,-6.685,-6.677,-6.688,-6.733,-6.823,-6.953,-7.113,-7.292,-7.474,-7.653,-7.83,-8.001,-8.155,-8.301,-8.459,-8.637,-8.824,-9.004,-9.164,-9.289,-9.367,-9.399,-9.398,-9.384,-9.37,-9.359,-9.353],[-9.168,-9.175,-9.19,-9.209,-9.215,-9.183,-9.083,-8.908,-8.69,-8.483,-8.327,-8.227,-8.175,-8.162,-8.184,-8.235,-8.3,-8.357,-8.377,-8.34,-8.242,-8.097,-7.931,-7.773,-7.635,-7.515,-7.411,-7.335,-7.291,-7.27,-7.257,-7.246,-7.244,-7.256,-7.265,-7.24,-7.154,-7.01,-6.849,-6.724,-6.674,-6.693,-6.745,-6.792,-6.818,-6.827,-6.828,-6.824,-6.813,-6.794,-6.772,-6.753,-6.739,-6.734,-6.753,-6.815,-6.927,-7.083,-7.267,-7.459,-7.644,-7.824,-7.991,-8.136,-8.264,-8.401,-8.561,-8.733,-8.904,-9.062,-9.195,-9.281,-9.314,-9.307,-9.283,-9.26,-9.242,-9.231],[-9.23,-9.239,-9.258,-9.28,-9.286,-9.243,-9.121,-8.91,-8.648,-8.398,-8.201,-8.069,-7.998,-7.98,-8.01,-8.075,-8.15,-8.213,-8.241,-8.219,-8.142,-8.014,-7.858,-7.703,-7.556,-7.416,-7.29,-7.196,-7.141,-7.112,-7.092,-7.079,-7.079,-7.092,-7.104,-7.082,-7.005,-6.882,-6.757,-6.68,-6.677,-6.728,-6.792,-6.836,-6.855,-6.856,-6.849,-6.841,-6.832,-6.822,-6.811,-6.8,-6.788,-6.779,-6.787,-6.834,-6.935,-7.09,-7.275,-7.461,-7.633,-7.798,-7.954,-8.091,-8.211,-8.332,-8.473,-8.63,-8.789,-8.939,-9.065,-9.147,-9.177,-9.166,-9.136,-9.106,-9.081,-9.066],[-9.304,-9.312,-9.329,-9.345,-9.34,-9.283,-9.139,-8.901,-8.608,-8.323,-8.094,-7.937,-7.851,-7.828,-7.86,-7.927,-8.004,-8.066,-8.099,-8.091,-8.034,-7.93,-7.796,-7.654,-7.509,-7.358,-7.218,-7.113,-7.048,-7.005,-6.971,-6.944,-6.934,-6.941,-6.947,-6.925,-6.862,-6.772,-6.696,-6.672,-6.707,-6.77,-6.827,-6.857,-6.861,-6.85,-6.835,-6.822,-6.814,-6.809,-6.806,-6.802,-6.797,-6.794,-6.805,-6.854,-6.959,-7.117,-7.298,-7.466,-7.612,-7.749,-7.886,-8.015,-8.13,-8.243,-8.368,-8.509,-8.655,-8.792,-8.904,-8.976,-9,-8.987,-8.956,-8.921,-8.893,-8.875],[-9.369,-9.375,-9.385,-9.391,-9.375,-9.304,-9.143,-8.884,-8.568,-8.261,-8.012,-7.842,-7.749,-7.722,-7.744,-7.798,-7.862,-7.915,-7.946,-7.947,-7.909,-7.832,-7.729,-7.61,-7.474,-7.322,-7.177,-7.065,-6.986,-6.922,-6.863,-6.816,-6.793,-6.792,-6.795,-6.78,-6.738,-6.689,-6.667,-6.69,-6.746,-6.806,-6.844,-6.855,-6.844,-6.823,-6.801,-6.785,-6.777,-6.776,-6.777,-6.777,-6.777,-6.78,-6.8,-6.856,-6.967,-7.125,-7.296,-7.443,-7.562,-7.67,-7.784,-7.901,-8.014,-8.122,-8.237,-8.365,-8.499,-8.623,-8.72,-8.777,-8.793,-8.777,-8.746,-8.712,-8.682,-8.664],[-9.412,-9.414,-9.418,-9.416,-9.39,-9.308,-9.133,-8.859,-8.53,-8.214,-7.96,-7.787,-7.694,-7.662,-7.669,-7.7,-7.739,-7.773,-7.795,-7.798,-7.777,-7.728,-7.657,-7.562,-7.439,-7.291,-7.146,-7.027,-6.93,-6.839,-6.755,-6.693,-6.665,-6.664,-6.671,-6.668,-6.656,-6.651,-6.674,-6.725,-6.783,-6.824,-6.84,-6.834,-6.814,-6.789,-6.766,-6.752,-6.747,-6.75,-6.755,-6.758,-6.759,-6.763,-6.782,-6.835,-6.936,-7.078,-7.227,-7.356,-7.458,-7.549,-7.644,-7.748,-7.856,-7.963,-8.075,-8.195,-8.319,-8.431,-8.513,-8.555,-8.56,-8.54,-8.508,-8.475,-8.447,-8.43],[-9.431,-9.432,-9.431,-9.424,-9.391,-9.3,-9.113,-8.828,-8.495,-8.181,-7.933,-7.764,-7.67,-7.63,-7.623,-7.63,-7.642,-7.653,-7.661,-7.663,-7.653,-7.626,-7.579,-7.503,-7.39,-7.249,-7.109,-6.985,-6.87,-6.757,-6.662,-6.604,-6.588,-6.597,-6.612,-6.625,-6.64,-6.668,-6.713,-6.764,-6.801,-6.813,-6.805,-6.786,-6.763,-6.743,-6.731,-6.728,-6.735,-6.749,-6.765,-6.774,-6.772,-6.766,-6.77,-6.802,-6.871,-6.972,-7.087,-7.193,-7.285,-7.37,-7.458,-7.554,-7.657,-7.765,-7.877,-7.997,-8.116,-8.218,-8.285,-8.313,-8.307,-8.281,-8.249,-8.218,-8.194,-8.18],[-9.436,-9.436,-9.433,-9.422,-9.384,-9.284,-9.085,-8.79,-8.455,-8.149,-7.91,-7.747,-7.65,-7.601,-7.576,-7.561,-7.549,-7.539,-7.533,-7.53,-7.525,-7.512,-7.48,-7.415,-7.31,-7.179,-7.046,-6.919,-6.791,-6.668,-6.579,-6.544,-6.553,-6.581,-6.607,-6.629,-6.657,-6.693,-6.728,-6.748,-6.74,-6.707,-6.668,-6.635,-6.616,-6.614,-6.631,-6.662,-6.702,-6.746,-6.787,-6.808,-6.799,-6.771,-6.749,-6.751,-6.781,-6.837,-6.909,-6.986,-7.065,-7.143,-7.227,-7.319,-7.421,-7.53,-7.647,-7.768,-7.885,-7.977,-8.033,-8.049,-8.038,-8.012,-7.983,-7.959,-7.94,-7.929],[-9.43,-9.43,-9.428,-9.416,-9.373,-9.262,-9.049,-8.738,-8.394,-8.091,-7.863,-7.705,-7.604,-7.539,-7.495,-7.458,-7.423,-7.394,-7.377,-7.372,-7.372,-7.368,-7.348,-7.293,-7.195,-7.071,-6.941,-6.809,-6.673,-6.55,-6.475,-6.465,-6.497,-6.538,-6.568,-6.591,-6.616,-6.635,-6.632,-6.589,-6.507,-6.405,-6.316,-6.263,-6.25,-6.284,-6.364,-6.468,-6.573,-6.67,-6.75,-6.789,-6.773,-6.72,-6.672,-6.656,-6.669,-6.701,-6.745,-6.797,-6.854,-6.914,-6.982,-7.065,-7.161,-7.27,-7.388,-7.509,-7.618,-7.701,-7.747,-7.76,-7.752,-7.734,-7.715,-7.699,-7.688,-7.681],[-9.403,-9.407,-9.411,-9.403,-9.359,-9.237,-9.002,-8.665,-8.3,-7.992,-7.769,-7.615,-7.505,-7.424,-7.359,-7.303,-7.254,-7.217,-7.199,-7.198,-7.207,-7.214,-7.209,-7.167,-7.076,-6.955,-6.821,-6.68,-6.538,-6.417,-6.355,-6.356,-6.393,-6.431,-6.454,-6.469,-6.48,-6.469,-6.407,-6.281,-6.103,-5.914,-5.765,-5.685,-5.684,-5.772,-5.944,-6.152,-6.344,-6.503,-6.623,-6.682,-6.666,-6.6,-6.541,-6.525,-6.547,-6.589,-6.636,-6.68,-6.719,-6.751,-6.788,-6.845,-6.923,-7.018,-7.126,-7.235,-7.329,-7.397,-7.435,-7.449,-7.45,-7.445,-7.439,-7.433,-7.429,-7.426],[-9.337,-9.348,-9.366,-9.373,-9.336,-9.208,-8.949,-8.577,-8.182,-7.857,-7.63,-7.472,-7.352,-7.256,-7.181,-7.122,-7.077,-7.052,-7.052,-7.07,-7.094,-7.112,-7.12,-7.089,-6.998,-6.865,-6.709,-6.546,-6.391,-6.27,-6.213,-6.215,-6.24,-6.261,-6.268,-6.268,-6.258,-6.209,-6.085,-5.879,-5.621,-5.371,-5.188,-5.101,-5.12,-5.259,-5.51,-5.802,-6.06,-6.259,-6.4,-6.472,-6.468,-6.411,-6.364,-6.37,-6.419,-6.493,-6.57,-6.635,-6.676,-6.689,-6.694,-6.717,-6.763,-6.829,-6.911,-6.994,-7.064,-7.112,-7.138,-7.15,-7.157,-7.162,-7.167,-7.171,-7.173,-7.175],[-9.215,-9.236,-9.277,-9.31,-9.291,-9.165,-8.887,-8.482,-8.051,-7.699,-7.455,-7.289,-7.166,-7.074,-7.007,-6.963,-6.942,-6.95,-6.989,-7.04,-7.083,-7.109,-7.122,-7.089,-6.979,-6.808,-6.606,-6.399,-6.214,-6.082,-6.027,-6.028,-6.041,-6.046,-6.038,-6.022,-5.988,-5.904,-5.739,-5.497,-5.227,-4.989,-4.831,-4.767,-4.804,-4.961,-5.225,-5.527,-5.784,-5.973,-6.104,-6.175,-6.186,-6.156,-6.146,-6.192,-6.281,-6.395,-6.517,-6.623,-6.692,-6.708,-6.696,-6.694,-6.709,-6.743,-6.79,-6.839,-6.88,-6.905,-6.916,-6.923,-6.93,-6.939,-6.948,-6.957,-6.964,-6.968],[-9.044,-9.075,-9.14,-9.202,-9.209,-9.092,-8.804,-8.369,-7.901,-7.52,-7.262,-7.1,-6.995,-6.923,-6.878,-6.857,-6.868,-6.921,-7.008,-7.099,-7.163,-7.194,-7.203,-7.148,-6.987,-6.735,-6.443,-6.167,-5.944,-5.798,-5.746,-5.748,-5.757,-5.758,-5.747,-5.725,-5.681,-5.595,-5.451,-5.262,-5.074,-4.926,-4.838,-4.811,-4.849,-4.965,-5.154,-5.365,-5.505,-5.594,-5.667,-5.71,-5.723,-5.763,-5.848,-5.945,-6.088,-6.258,-6.438,-6.603,-6.715,-6.751,-6.742,-6.733,-6.733,-6.744,-6.764,-6.788,-6.806,-6.814,-6.815,-6.815,-6.818,-6.826,-6.834,-6.842,-6.849,-6.853],[-8.851,-8.887,-8.964,-9.046,-9.071,-8.964,-8.669,-8.213,-7.723,-7.33,-7.083,-6.949,-6.877,-6.833,-6.807,-6.805,-6.842,-6.933,-7.064,-7.19,-7.272,-7.305,-7.304,-7.214,-6.974,-6.603,-6.207,-5.875,-5.644,-5.514,-5.472,-5.434,-5.439,-5.441,-5.454,-5.464,-5.435,-5.385,-5.312,-5.227,-5.15,-5.097,-5.069,-5.064,-5.084,-5.136,-5.216,-5.306,-5.323,-5.324,-5.342,-5.354,-5.36,-5.426,-5.551,-5.67,-5.856,-6.087,-6.336,-6.565,-6.718,-6.77,-6.771,-6.769,-6.77,-6.779,-6.795,-6.813,-6.827,-6.831,-6.83,-6.828,-6.829,-6.833,-6.838,-6.842,-6.845,-6.848],[-8.645,-8.678,-8.751,-8.828,-8.85,-8.741,-8.443,-7.991,-7.515,-7.152,-6.947,-6.859,-6.823,-6.8,-6.783,-6.788,-6.84,-6.955,-7.112,-7.259,-7.351,-7.382,-7.364,-7.23,-6.908,-6.432,-5.971,-5.638,-5.448,-5.364,-5.341,-5.277,-5.277,-5.278,-5.305,-5.34,-5.331,-5.318,-5.3,-5.282,-5.267,-5.258,-5.254,-5.254,-5.258,-5.27,-5.287,-5.305,-5.259,-5.232,-5.233,-5.234,-5.235,-5.287,-5.381,-5.475,-5.661,-5.933,-6.245,-6.529,-6.702,-6.756,-6.76,-6.768,-6.783,-6.809,-6.843,-6.879,-6.904,-6.915,-6.917,-6.916,-6.917,-6.917,-6.917,-6.916,-6.915,-6.914],[-8.399,-8.422,-8.472,-8.518,-8.511,-8.386,-8.102,-7.697,-7.292,-7.006,-6.868,-6.827,-6.815,-6.801,-6.788,-6.798,-6.858,-6.979,-7.14,-7.286,-7.372,-7.389,-7.344,-7.168,-6.791,-6.269,-5.806,-5.509,-5.371,-5.331,-5.325,-5.211,-5.207,-5.207,-5.265,-5.325,-5.324,-5.323,-5.322,-5.321,-5.32,-5.32,-5.32,-5.32,-5.32,-5.321,-5.322,-5.322,-5.247,-5.204,-5.204,-5.204,-5.204,-5.261,-5.335,-5.386,-5.544,-5.832,-6.187,-6.502,-6.673,-6.711,-6.711,-6.728,-6.765,-6.822,-6.887,-6.944,-6.981,-6.997,-6.999,-6.996,-6.992,-6.989,-6.986,-6.982,-6.978,-6.976],[-8.078,-8.088,-8.104,-8.105,-8.057,-7.922,-7.681,-7.374,-7.09,-6.91,-6.839,-6.829,-6.83,-6.822,-6.818,-6.838,-6.903,-7.018,-7.158,-7.275,-7.329,-7.314,-7.234,-7.029,-6.648,-6.151,-5.73,-5.469,-5.355,-5.33,-5.329,-5.152,-5.143,-5.143,-5.25,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.329,-5.249,-5.2,-5.2,-5.2,-5.2,-5.262,-5.331,-5.364,-5.506,-5.79,-6.153,-6.464,-6.612,-6.627,-6.618,-6.644,-6.71,-6.8,-6.887,-6.948,-6.979,-6.989,-6.986,-6.977,-6.968,-6.962,-6.959,-6.957,-6.955,-6.954],[-7.702,-7.7,-7.688,-7.653,-7.58,-7.46,-7.293,-7.109,-6.958,-6.874,-6.849,-6.851,-6.854,-6.856,-6.868,-6.904,-6.97,-7.063,-7.158,-7.218,-7.219,-7.16,-7.052,-6.845,-6.501,-6.069,-5.699,-5.462,-5.354,-5.33,-5.329,-5.151,-5.143,-5.143,-5.249,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.329,-5.249,-5.2,-5.2,-5.2,-5.2,-5.262,-5.331,-5.358,-5.481,-5.74,-6.077,-6.365,-6.489,-6.485,-6.468,-6.503,-6.591,-6.701,-6.787,-6.829,-6.841,-6.843,-6.84,-6.831,-6.821,-6.816,-6.816,-6.819,-6.822,-6.824],[-7.352,-7.344,-7.32,-7.275,-7.209,-7.127,-7.041,-6.965,-6.915,-6.891,-6.884,-6.882,-6.882,-6.891,-6.917,-6.962,-7.019,-7.075,-7.111,-7.105,-7.051,-6.961,-6.847,-6.67,-6.388,-6.021,-5.69,-5.463,-5.355,-5.33,-5.329,-5.151,-5.143,-5.143,-5.249,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.329,-5.249,-5.2,-5.2,-5.2,-5.2,-5.262,-5.33,-5.349,-5.443,-5.649,-5.935,-6.19,-6.302,-6.292,-6.272,-6.308,-6.401,-6.506,-6.571,-6.586,-6.587,-6.599,-6.614,-6.618,-6.613,-6.61,-6.611,-6.616,-6.622,-6.626],[-7.107,-7.099,-7.078,-7.043,-7.001,-6.961,-6.934,-6.924,-6.927,-6.93,-6.925,-6.913,-6.904,-6.909,-6.933,-6.97,-7.005,-7.022,-7.005,-6.95,-6.866,-6.771,-6.679,-6.549,-6.327,-6.008,-5.695,-5.468,-5.356,-5.33,-5.329,-5.151,-5.143,-5.143,-5.249,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.329,-5.249,-5.2,-5.2,-5.2,-5.2,-5.262,-5.33,-5.34,-5.398,-5.539,-5.758,-5.976,-6.087,-6.089,-6.073,-6.104,-6.18,-6.257,-6.292,-6.293,-6.306,-6.347,-6.391,-6.413,-6.414,-6.409,-6.407,-6.408,-6.411,-6.414],[-6.977,-6.971,-6.956,-6.934,-6.912,-6.899,-6.901,-6.918,-6.941,-6.955,-6.951,-6.935,-6.915,-6.903,-6.904,-6.916,-6.923,-6.91,-6.865,-6.793,-6.71,-6.634,-6.575,-6.488,-6.308,-6.013,-5.703,-5.472,-5.357,-5.33,-5.329,-5.151,-5.143,-5.143,-5.249,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.329,-5.249,-5.2,-5.2,-5.2,-5.2,-5.262,-5.329,-5.332,-5.359,-5.438,-5.589,-5.771,-5.891,-5.919,-5.916,-5.936,-5.983,-6.024,-6.036,-6.04,-6.075,-6.144,-6.208,-6.238,-6.239,-6.229,-6.22,-6.215,-6.213,-6.213],[-6.923,-6.919,-6.907,-6.892,-6.877,-6.872,-6.881,-6.905,-6.935,-6.959,-6.966,-6.955,-6.927,-6.889,-6.854,-6.828,-6.808,-6.778,-6.73,-6.668,-6.603,-6.552,-6.519,-6.46,-6.3,-6.014,-5.703,-5.471,-5.357,-5.33,-5.329,-5.151,-5.143,-5.143,-5.249,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.329,-5.249,-5.2,-5.2,-5.2,-5.2,-5.262,-5.329,-5.328,-5.333,-5.364,-5.453,-5.597,-5.725,-5.785,-5.8,-5.812,-5.83,-5.844,-5.848,-5.864,-5.915,-5.99,-6.05,-6.074,-6.072,-6.06,-6.049,-6.041,-6.038,-6.036],[-6.921,-6.918,-6.909,-6.896,-6.882,-6.876,-6.882,-6.904,-6.936,-6.969,-6.992,-6.991,-6.956,-6.889,-6.81,-6.744,-6.697,-6.66,-6.622,-6.577,-6.534,-6.498,-6.474,-6.419,-6.263,-5.982,-5.68,-5.459,-5.353,-5.33,-5.329,-5.151,-5.143,-5.143,-5.249,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.33,-5.329,-5.249,-5.2,-5.2,-5.2,-5.2,-5.262,-5.329,-5.326,-5.319,-5.314,-5.349,-5.449,-5.574,-5.659,-5.694,-5.703,-5.704,-5.706,-5.715,-5.746,-5.8,-5.858,-5.895,-5.908,-5.91,-5.907,-5.903,-5.901,-5.899,-5.898],[-6.975,-6.974,-6.971,-6.962,-6.95,-6.939,-6.938,-6.95,-6.976,-7.012,-7.042,-7.042,-6.993,-6.894,-6.776,-6.675,-6.609,-6.571,-6.544,-6.515,-6.48,-6.439,-6.398,-6.322,-6.157,-5.891,-5.62,-5.432,-5.347,-5.329,-5.328,-5.151,-5.143,-5.143,-5.248,-5.328,-5.328,-5.328,-5.328,-5.328,-5.328,-5.328,-5.328,-5.328,-5.327,-5.327,-5.327,-5.327,-5.248,-5.2,-5.2,-5.2,-5.2,-5.261,-5.327,-5.323,-5.309,-5.281,-5.271,-5.322,-5.426,-5.522,-5.575,-5.591,-5.592,-5.599,-5.623,-5.664,-5.707,-5.734,-5.742,-5.75,-5.766,-5.784,-5.796,-5.802,-5.805,-5.806],[-7.089,-7.091,-7.094,-7.091,-7.081,-7.064,-7.046,-7.034,-7.039,-7.06,-7.077,-7.062,-6.992,-6.869,-6.729,-6.613,-6.544,-6.512,-6.497,-6.474,-6.427,-6.352,-6.26,-6.138,-5.961,-5.735,-5.528,-5.389,-5.323,-5.303,-5.298,-5.145,-5.137,-5.137,-5.176,-5.141,-5.14,-5.14,-5.14,-5.14,-5.14,-5.14,-5.137,-5.114,-5.113,-5.113,-5.113,-5.112,-5.048,-5.003,-5.002,-5.002,-5.002,-5.117,-5.259,-5.253,-5.227,-5.186,-5.163,-5.195,-5.284,-5.381,-5.448,-5.485,-5.506,-5.533,-5.573,-5.617,-5.639,-5.629,-5.608,-5.612,-5.647,-5.69,-5.722,-5.739,-5.746,-5.75],[-7.234,-7.238,-7.244,-7.246,-7.234,-7.202,-7.15,-7.093,-7.054,-7.04,-7.031,-6.994,-6.91,-6.787,-6.658,-6.558,-6.505,-6.487,-6.48,-6.449,-6.366,-6.224,-6.056,-5.869,-5.664,-5.464,-5.297,-5.183,-5.12,-5.089,-5.076,-4.853,-4.844,-4.844,-4.712,-4.285,-4.285,-4.285,-4.285,-4.285,-4.285,-4.285,-4.284,-4.28,-4.279,-4.279,-4.279,-4.282,-4.622,-4.682,-4.681,-4.681,-4.681,-4.802,-4.968,-4.993,-4.999,-4.998,-5.018,-5.076,-5.169,-5.263,-5.339,-5.403,-5.458,-5.513,-5.568,-5.607,-5.603,-5.556,-5.507,-5.504,-5.552,-5.617,-5.668,-5.696,-5.71,-5.715],[-7.365,-7.368,-7.374,-7.372,-7.35,-7.29,-7.189,-7.07,-6.974,-6.919,-6.886,-6.841,-6.768,-6.675,-6.585,-6.523,-6.495,-6.49,-6.481,-6.426,-6.286,-6.067,-5.823,-5.582,-5.356,-5.156,-4.982,-4.84,-4.735,-4.668,-4.641,-4.507,-4.499,-4.499,-4.363,-3.915,-3.915,-3.915,-3.915,-3.915,-3.915,-3.915,-3.915,-3.915,-3.915,-3.915,-3.915,-3.918,-4.299,-4.361,-4.361,-4.361,-4.361,-4.41,-4.504,-4.587,-4.677,-4.77,-4.871,-4.979,-5.085,-5.174,-5.256,-5.348,-5.439,-5.523,-5.59,-5.619,-5.589,-5.511,-5.438,-5.425,-5.477,-5.557,-5.623,-5.664,-5.685,-5.693],[-7.45,-7.452,-7.454,-7.445,-7.406,-7.311,-7.155,-6.976,-6.831,-6.748,-6.71,-6.681,-6.641,-6.593,-6.548,-6.518,-6.502,-6.49,-6.458,-6.364,-6.171,-5.895,-5.609,-5.348,-5.115,-4.907,-4.711,-4.534,-4.389,-4.289,-4.25,-4.162,-4.155,-4.155,-4.022,-3.602,-3.602,-3.602,-3.602,-3.602,-3.602,-3.602,-3.602,-3.602,-3.602,-3.602,-3.602,-3.605,-3.979,-4.191,-4.053,-4.04,-4.04,-4.062,-4.132,-4.252,-4.406,-4.573,-4.739,-4.884,-4.995,-5.071,-5.15,-5.265,-5.398,-5.519,-5.603,-5.627,-5.579,-5.481,-5.391,-5.367,-5.416,-5.502,-5.581,-5.635,-5.664,-5.677],[-7.491,-7.491,-7.489,-7.473,-7.418,-7.292,-7.093,-6.871,-6.699,-6.612,-6.588,-6.589,-6.586,-6.573,-6.551,-6.522,-6.481,-6.426,-6.345,-6.21,-5.99,-5.708,-5.436,-5.191,-4.957,-4.729,-4.499,-4.278,-4.089,-3.958,-3.905,-3.817,-3.81,-3.81,-3.681,-3.29,-3.289,-3.289,-3.289,-3.289,-3.289,-3.289,-3.289,-3.289,-3.289,-3.289,-3.289,-3.292,-3.658,-3.899,-3.719,-3.719,-3.719,-3.742,-3.819,-3.966,-4.165,-4.381,-4.579,-4.728,-4.809,-4.84,-4.895,-5.033,-5.226,-5.418,-5.552,-5.599,-5.554,-5.452,-5.355,-5.322,-5.365,-5.451,-5.538,-5.602,-5.642,-5.661],[-7.505,-7.505,-7.501,-7.48,-7.415,-7.273,-7.052,-6.811,-6.629,-6.547,-6.543,-6.57,-6.591,-6.588,-6.553,-6.481,-6.374,-6.246,-6.107,-5.944,-5.739,-5.506,-5.295,-5.09,-4.856,-4.594,-4.313,-4.036,-3.797,-3.628,-3.561,-3.472,-3.465,-3.465,-3.34,-2.977,-2.976,-2.976,-2.976,-2.976,-2.976,-2.976,-2.976,-2.976,-2.976,-2.976,-2.976,-2.979,-3.356,-3.579,-3.413,-3.398,-3.398,-3.421,-3.508,-3.679,-3.906,-4.136,-4.318,-4.406,-4.394,-4.331,-4.338,-4.498,-4.783,-5.099,-5.349,-5.476,-5.479,-5.403,-5.318,-5.283,-5.32,-5.403,-5.493,-5.566,-5.614,-5.639],[-7.509,-7.508,-7.504,-7.483,-7.419,-7.278,-7.057,-6.811,-6.623,-6.539,-6.542,-6.582,-6.607,-6.586,-6.503,-6.356,-6.164,-5.963,-5.784,-5.625,-5.469,-5.315,-5.184,-5.022,-4.78,-4.476,-4.137,-3.8,-3.507,-3.3,-3.217,-3.127,-3.12,-3.12,-2.999,-2.664,-2.664,-2.664,-2.664,-2.664,-2.664,-2.664,-2.664,-2.664,-2.664,-2.664,-2.664,-2.667,-3.125,-3.24,-3.078,-3.077,-3.077,-3.1,-3.194,-3.371,-3.588,-3.775,-3.867,-3.827,-3.67,-3.492,-3.444,-3.619,-3.996,-4.463,-4.882,-5.164,-5.287,-5.294,-5.255,-5.238,-5.276,-5.357,-5.449,-5.527,-5.582,-5.611],[-7.51,-7.509,-7.505,-7.488,-7.434,-7.311,-7.106,-6.863,-6.661,-6.558,-6.55,-6.584,-6.594,-6.532,-6.379,-6.151,-5.892,-5.656,-5.477,-5.351,-5.255,-5.175,-5.11,-4.977,-4.717,-4.365,-3.965,-3.566,-3.218,-2.972,-2.873,-2.783,-2.775,-2.775,-2.659,-2.351,-2.351,-2.351,-2.351,-2.351,-2.351,-2.351,-2.351,-2.351,-2.351,-2.351,-2.351,-2.354,-2.818,-2.873,-2.763,-2.757,-2.757,-2.78,-2.868,-3.02,-3.174,-3.254,-3.206,-3.016,-2.735,-2.488,-2.412,-2.578,-2.985,-3.539,-4.106,-4.572,-4.882,-5.044,-5.113,-5.156,-5.219,-5.307,-5.403,-5.486,-5.545,-5.578],[-7.51,-7.51,-7.507,-7.495,-7.455,-7.355,-7.174,-6.936,-6.716,-6.585,-6.553,-6.567,-6.545,-6.426,-6.201,-5.912,-5.628,-5.405,-5.261,-5.18,-5.132,-5.1,-5.071,-4.947,-4.659,-4.256,-3.797,-3.337,-2.933,-2.646,-2.53,-2.438,-2.431,-2.431,-2.326,-2.041,-2.04,-2.04,-2.04,-2.04,-2.04,-2.04,-2.04,-2.04,-2.04,-2.04,-2.04,-2.043,-2.451,-2.487,-2.436,-2.436,-2.436,-2.458,-2.528,-2.619,-2.669,-2.618,-2.443,-2.163,-1.85,-1.619,-1.552,-1.681,-2.02,-2.528,-3.123,-3.705,-4.197,-4.56,-4.804,-4.971,-5.107,-5.232,-5.344,-5.435,-5.5,-5.536],[-7.51,-7.51,-7.508,-7.5,-7.47,-7.389,-7.227,-6.995,-6.761,-6.605,-6.548,-6.532,-6.466,-6.287,-6.005,-5.69,-5.422,-5.242,-5.145,-5.101,-5.081,-5.071,-5.057,-4.926,-4.605,-4.154,-3.639,-3.12,-2.658,-2.323,-2.186,-2.093,-2.086,-2.086,-2,-1.747,-1.747,-1.747,-1.747,-1.747,-1.747,-1.747,-1.747,-1.747,-1.747,-1.747,-1.747,-1.75,-2.058,-2.115,-2.115,-2.115,-2.115,-2.137,-2.178,-2.195,-2.144,-2,-1.769,-1.492,-1.233,-1.072,-1.033,-1.111,-1.325,-1.682,-2.162,-2.718,-3.288,-3.811,-4.248,-4.593,-4.863,-5.073,-5.23,-5.343,-5.418,-5.459],[-7.51,-7.51,-7.508,-7.501,-7.473,-7.397,-7.241,-7.011,-6.774,-6.608,-6.533,-6.483,-6.363,-6.128,-5.814,-5.508,-5.282,-5.153,-5.094,-5.073,-5.066,-5.064,-5.054,-4.912,-4.558,-4.062,-3.498,-2.925,-2.4,-2.007,-1.843,-1.748,-1.741,-1.741,-1.464,-1.268,-1.268,-1.268,-1.268,-1.268,-1.268,-1.268,-1.268,-1.268,-1.268,-1.268,-1.268,-1.27,-1.529,-1.786,-1.794,-1.794,-1.794,-1.815,-1.831,-1.793,-1.687,-1.517,-1.306,-1.09,-.914,-.821,-.805,-.84,-.942,-1.134,-1.433,-1.842,-2.344,-2.896,-3.449,-3.958,-4.39,-4.726,-4.962,-5.116,-5.211,-5.26],[-7.51,-7.509,-7.506,-7.495,-7.459,-7.371,-7.205,-6.975,-6.748,-6.593,-6.509,-6.42,-6.242,-5.959,-5.638,-5.368,-5.194,-5.108,-5.076,-5.067,-5.067,-5.069,-5.062,-4.907,-4.521,-3.985,-3.378,-2.751,-2.158,-1.697,-1.501,-1.403,-1.396,-1.396,-.348,-.266,-.266,-.266,-.266,-.266,-.266,-.266,-.266,-.266,-.266,-.266,-.266,-.267,-.929,-1.434,-1.473,-1.473,-1.473,-1.494,-1.498,-1.442,-1.334,-1.192,-1.037,-.893,-.786,-.737,-.731,-.743,-.78,-.859,-1.003,-1.236,-1.575,-2.02,-2.547,-3.11,-3.645,-4.089,-4.406,-4.608,-4.728,-4.789],[-7.508,-7.506,-7.499,-7.476,-7.42,-7.305,-7.12,-6.893,-6.692,-6.563,-6.479,-6.353,-6.118,-5.8,-5.489,-5.263,-5.139,-5.087,-5.073,-5.076,-5.084,-5.093,-5.088,-4.92,-4.501,-3.923,-3.27,-2.585,-1.918,-1.387,-1.158,-1.059,-1.051,-1.051,.114,.144,.144,.144,.144,.144,.144,.144,.144,.144,.144,.144,.144,.14,-.446,-1.107,-1.153,-1.153,-1.153,-1.173,-1.181,-1.137,-1.061,-.97,-.879,-.798,-.74,-.715,-.714,-.717,-.727,-.752,-.806,-.909,-1.087,-1.362,-1.747,-2.22,-2.724,-3.177,-3.517,-3.739,-3.872,-3.94],[-7.501,-7.495,-7.476,-7.432,-7.344,-7.195,-6.993,-6.782,-6.622,-6.531,-6.455,-6.3,-6.023,-5.681,-5.384,-5.196,-5.108,-5.082,-5.086,-5.106,-5.13,-5.149,-5.148,-4.963,-4.5,-3.867,-3.153,-2.402,-1.664,-1.072,-.815,-.714,-.707,-.706,.124,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.141,-.016,-.797,-.832,-.832,-.832,-.853,-.872,-.857,-.826,-.793,-.763,-.737,-.718,-.711,-.71,-.711,-.713,-.719,-.735,-.77,-.843,-.975,-1.19,-1.492,-1.848,-2.194,-2.47,-2.658,-2.774,-2.836],[-7.475,-7.461,-7.42,-7.343,-7.217,-7.041,-6.841,-6.665,-6.555,-6.504,-6.443,-6.278,-5.979,-5.625,-5.335,-5.167,-5.101,-5.096,-5.124,-5.17,-5.216,-5.247,-5.244,-5.033,-4.515,-3.807,-3.012,-2.186,-1.386,-.748,-.472,-.369,-.362,-.362,.132,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,-.487,-.511,-.511,-.511,-.533,-.567,-.586,-.604,-.63,-.658,-.684,-.702,-.71,-.71,-.71,-.71,-.712,-.715,-.725,-.748,-.797,-.888,-1.033,-1.22,-1.415,-1.58,-1.697,-1.773,-1.815],[-7.406,-7.378,-7.306,-7.192,-7.038,-6.86,-6.689,-6.563,-6.503,-6.487,-6.441,-6.278,-5.975,-5.618,-5.33,-5.17,-5.12,-5.138,-5.198,-5.275,-5.34,-5.37,-5.35,-5.099,-4.514,-3.719,-2.832,-1.934,-1.089,-.427,-.139,-.024,-.017,-.017,.141,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,-.178,-.19,-.19,-.19,-.213,-.261,-.315,-.384,-.467,-.553,-.63,-.684,-.706,-.708,-.708,-.709,-.71,-.711,-.713,-.718,-.732,-.762,-.813,-.886,-.966,-1.037,-1.09,-1.126,-1.147],[-7.03,-6.99,-6.893,-6.761,-6.611,-6.466,-6.348,-6.279,-6.261,-6.266,-6.227,-6.069,-5.778,-5.44,-5.173,-5.034,-5.006,-5.054,-5.144,-5.2,-5.152,-4.993,-4.744,-4.283,-3.57,-2.755,-1.957,-1.246,-.65,-.21,-.019,.099,.107,.107,.144,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.145,.053,.05,.05,.05,.013,-.047,-.098,-.167,-.249,-.338,-.428,-.506,-.557,-.588,-.618,-.644,-.666,-.681,-.686,-.688,-.691,-.698,-.711,-.731,-.754,-.775,-.792,-.804,-.811],[-1.644,-1.633,-1.608,-1.577,-1.547,-1.523,-1.506,-1.499,-1.501,-1.504,-1.493,-1.453,-1.383,-1.308,-1.251,-1.225,-1.226,-1.245,-1.272,-1.267,-1.198,-1.074,-.914,-.712,-.487,-.288,-.144,-.06,-.019,-.002,.005,.071,.079,.079,.142,.143,.143,.142,.143,.143,.143,.143,.143,.143,.143,.143,.143,.143,.143,.053,.05,.05,.049,.015,.004,.002,-0,-.004,-.012,-.026,-.046,-.068,-.088,-.108,-.126,-.141,-.151,-.155,-.155,-.155,-.155,-.156,-.157,-.158,-.16,-.161,-.161,-.162],[.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.016,.016,.016,.016,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015],[.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.035,.034,.025,.016,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015],[.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.077,.078,.078,.079,.079,.08,.08,.08,.08,.08,.08,.08,.076,.047,.018,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.015,.014,.014,.014,.013,.012,.012,.011,.01,.01,.009,.009,.009,.009,.009,.009,.009,.009,.009,.009,.009,.009],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.081,.016,-.039,-.035,-.023,-.013,-.008,-.006,-.005,-.004,-.004,-.004,-.004,-.006,-.008,-.011,-.012,-.01,-.008,-.005,-.003,-.005,-.01,-.017,-.026,-.039,-.057,-.078,-.098,-.116,-.133,-.149,-.162,-.171,-.174,-.174,-.174,-.174,-.174,-.174,-.174,-.174,-.174,-.174,-.174],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.042,-.291,-.503,-.395,-.271,-.186,-.141,-.122,-.115,-.113,-.112,-.112,-.116,-.128,-.147,-.166,-.175,-.166,-.145,-.125,-.113,-.117,-.139,-.172,-.211,-.256,-.304,-.348,-.381,-.406,-.429,-.451,-.468,-.48,-.484,-.484,-.484,-.484,-.484,-.484,-.484,-.484,-.484,-.484,-.484],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,-.036,-.836,-1.258,-.955,-.665,-.488,-.403,-.371,-.361,-.358,-.357,-.359,-.366,-.386,-.418,-.453,-.47,-.456,-.422,-.387,-.365,-.369,-.399,-.444,-.497,-.552,-.603,-.642,-.662,-.67,-.678,-.685,-.69,-.694,-.695,-.696,-.696,-.696,-.696,-.696,-.696,-.696,-.696,-.696,-.696],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,-.062,-.949,-1.349,-1.026,-.766,-.628,-.568,-.548,-.543,-.542,-.542,-.543,-.548,-.56,-.581,-.604,-.616,-.608,-.586,-.563,-.549,-.55,-.567,-.594,-.625,-.655,-.682,-.701,-.709,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.711,-.711,-.712,-.712,-.713],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,-.058,-.85,-1.168,-.925,-.765,-.695,-.669,-.661,-.659,-.658,-.659,-.659,-.661,-.666,-.674,-.684,-.689,-.686,-.677,-.668,-.662,-.662,-.667,-.675,-.684,-.694,-.702,-.708,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.711,-.712,-.712,-.713,-.715,-.717,-.72,-.724,-.727,-.729],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,-.046,-.731,-.997,-.834,-.747,-.718,-.71,-.707,-.707,-.707,-.707,-.707,-.708,-.709,-.711,-.714,-.716,-.715,-.713,-.71,-.708,-.707,-.707,-.708,-.708,-.709,-.71,-.71,-.71,-.71,-.71,-.711,-.712,-.714,-.717,-.72,-.724,-.727,-.732,-.74,-.751,-.764,-.779,-.794,-.803],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,-.034,-.645,-.892,-.778,-.726,-.713,-.711,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.712,-.712,-.712,-.711,-.711,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.714,-.72,-.732,-.749,-.766,-.782,-.797,-.816,-.844,-.88,-.924,-.971,-1.015,-1.043],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,-.023,-.583,-.836,-.755,-.718,-.711,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.712,-.712,-.712,-.712,-.711,-.711,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.715,-.727,-.756,-.806,-.87,-.933,-.985,-1.031,-1.083,-1.153,-1.242,-1.344,-1.449,-1.542,-1.601],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,-.01,-.518,-.788,-.74,-.715,-.711,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.712,-.715,-.72,-.724,-.725,-.723,-.72,-.716,-.714,-.713,-.712,-.711,-.711,-.711,-.711,-.715,-.729,-.771,-.864,-1.016,-1.201,-1.372,-1.502,-1.602,-1.704,-1.83,-1.985,-2.153,-2.319,-2.46,-2.548],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.005,-.451,-.743,-.728,-.713,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.713,-.721,-.737,-.76,-.779,-.786,-.779,-.764,-.749,-.737,-.729,-.723,-.719,-.717,-.715,-.716,-.727,-.769,-.882,-1.112,-1.462,-1.862,-2.209,-2.452,-2.615,-2.758,-2.92,-3.107,-3.302,-3.485,-3.635,-3.726],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.019,-.394,-.708,-.719,-.711,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.713,-.723,-.753,-.812,-.895,-.969,-1,-.982,-.935,-.883,-.839,-.806,-.782,-.764,-.751,-.742,-.741,-.767,-.863,-1.105,-1.554,-2.18,-2.843,-3.38,-3.726,-3.931,-4.078,-4.221,-4.372,-4.521,-4.652,-4.756,-4.817],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.029,-.356,-.686,-.714,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.712,-.72,-.75,-.834,-.999,-1.225,-1.43,-1.529,-1.505,-1.404,-1.279,-1.165,-1.072,-.999,-.94,-.893,-.857,-.843,-.888,-1.068,-1.486,-2.191,-3.085,-3.952,-4.6,-4.988,-5.191,-5.304,-5.385,-5.452,-5.506,-5.547,-5.576,-5.592],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.036,-.334,-.674,-.712,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.714,-.734,-.805,-.993,-1.346,-1.818,-2.247,-2.478,-2.479,-2.327,-2.118,-1.91,-1.727,-1.57,-1.433,-1.313,-1.216,-1.161,-1.211,-1.479,-2.071,-2.98,-4.022,-4.94,-5.573,-5.925,-6.092,-6.16,-6.177,-6.164,-6.132,-6.094,-6.06,-6.039],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.04,-.321,-.669,-.711,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.72,-.761,-.9,-1.24,-1.846,-2.62,-3.315,-3.715,-3.788,-3.642,-3.398,-3.132,-2.877,-2.638,-2.412,-2.199,-2.012,-1.886,-1.911,-2.219,-2.897,-3.862,-4.869,-5.675,-6.187,-6.457,-6.577,-6.612,-6.591,-6.535,-6.458,-6.379,-6.311,-6.27],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.042,-.315,-.666,-.71,-.71,-.71,-.71,-.71,-.71,-.71,-.713,-.731,-.807,-1.039,-1.565,-2.431,-3.473,-4.375,-4.909,-5.073,-4.995,-4.801,-4.566,-4.32,-4.065,-3.8,-3.531,-3.277,-3.086,-3.059,-3.328,-3.942,-4.773,-5.574,-6.163,-6.513,-6.692,-6.77,-6.785,-6.753,-6.687,-6.601,-6.512,-6.436,-6.39],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.044,-.312,-.665,-.71,-.71,-.71,-.71,-.71,-.71,-.711,-.717,-.75,-.875,-1.226,-1.946,-3.031,-4.235,-5.215,-5.788,-6.005,-6.007,-5.909,-5.771,-5.609,-5.422,-5.203,-4.963,-4.719,-4.519,-4.451,-4.622,-5.051,-5.613,-6.123,-6.474,-6.671,-6.771,-6.815,-6.818,-6.787,-6.727,-6.65,-6.568,-6.496,-6.452],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.044,-.311,-.665,-.71,-.71,-.71,-.71,-.71,-.71,-.712,-.724,-.78,-.974,-1.463,-2.37,-3.608,-4.857,-5.792,-6.311,-6.519,-6.563,-6.541,-6.493,-6.43,-6.341,-6.218,-6.065,-5.899,-5.751,-5.683,-5.759,-5.981,-6.267,-6.513,-6.669,-6.752,-6.792,-6.806,-6.798,-6.768,-6.717,-6.653,-6.583,-6.521,-6.482],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.045,-.31,-.665,-.71,-.71,-.71,-.71,-.71,-.71,-.714,-.735,-.826,-1.109,-1.75,-2.823,-4.145,-5.351,-6.169,-6.587,-6.749,-6.795,-6.804,-6.805,-6.803,-6.786,-6.744,-6.676,-6.594,-6.517,-6.474,-6.495,-6.575,-6.675,-6.751,-6.79,-6.802,-6.8,-6.789,-6.767,-6.734,-6.689,-6.635,-6.576,-6.524,-6.491],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.045,-.31,-.665,-.71,-.71,-.71,-.71,-.71,-.711,-.718,-.754,-.893,-1.283,-2.084,-3.292,-4.635,-5.74,-6.418,-6.73,-6.842,-6.876,-6.889,-6.905,-6.926,-6.942,-6.942,-6.923,-6.892,-6.861,-6.842,-6.843,-6.859,-6.873,-6.873,-6.86,-6.84,-6.814,-6.783,-6.747,-6.706,-6.66,-6.61,-6.559,-6.515,-6.486],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.045,-.31,-.665,-.71,-.71,-.71,-.71,-.71,-.712,-.724,-.781,-.982,-1.495,-2.45,-3.755,-5.066,-6.042,-6.583,-6.809,-6.884,-6.906,-6.919,-6.935,-6.959,-6.983,-6.996,-6.995,-6.985,-6.974,-6.966,-6.963,-6.96,-6.949,-6.928,-6.9,-6.869,-6.835,-6.795,-6.747,-6.694,-6.639,-6.587,-6.539,-6.499,-6.475],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.045,-.31,-.665,-.71,-.71,-.71,-.71,-.71,-.713,-.732,-.815,-1.087,-1.727,-2.818,-4.178,-5.424,-6.266,-6.691,-6.854,-6.905,-6.923,-6.935,-6.949,-6.969,-6.989,-7.003,-7.006,-7.004,-6.999,-6.996,-6.994,-6.988,-6.974,-6.951,-6.921,-6.889,-6.856,-6.817,-6.765,-6.701,-6.635,-6.573,-6.522,-6.483,-6.46],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.045,-.31,-.665,-.71,-.71,-.71,-.71,-.71,-.715,-.74,-.849,-1.186,-1.933,-3.127,-4.511,-5.685,-6.417,-6.758,-6.88,-6.918,-6.934,-6.946,-6.958,-6.972,-6.986,-6.996,-7.001,-7.002,-7.002,-7.001,-6.999,-6.995,-6.984,-6.962,-6.931,-6.9,-6.871,-6.838,-6.789,-6.721,-6.643,-6.569,-6.51,-6.469,-6.447],[.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.09,.045,-.31,-.665,-.71,-.71,-.71,-.71,-.711,-.715,-.745,-.87,-1.245,-2.051,-3.297,-4.688,-5.817,-6.49,-6.788,-6.891,-6.923,-6.939,-6.951,-6.963,-6.973,-6.982,-6.989,-6.995,-6.999,-7.001,-7.001,-7,-6.996,-6.987,-6.965,-6.934,-6.903,-6.878,-6.851,-6.805,-6.735,-6.651,-6.57,-6.506,-6.462,-6.439]];function Wn(i,e){let t=Fa((i+340)/8,0,Fs[0].length-1.01),n=Fa((e+307)/8,0,Fs.length-1.01),s=Math.floor(t),r=Math.floor(n),o=t-s,a=n-r;return(1-a)*((1-o)*Fs[r][s]+o*Fs[r][s+1])+a*((1-o)*Fs[r+1][s]+o*Fs[r+1][s+1])}var Gn=i=>Wn(-43,i),ai=(i,e)=>[5.42+.739*i+.674*e,-34.1-.674*i+.739*e];function eg(i,e){let t=e.clone();i.add(e,t);for(let s of[e,t])s.rotation.y=-.00116;function n(s,r){return s=(s%54+54)%54,s<20?(r?264:-365)*(1-s/20)**1.4:s<30?0:(r?-365:264)*((s-30)/24)**1.4}return s=>{let r=n(s+12.85,!1),o=n(s+9.8,!0);e.position.set(r,1.36,-50.92+.00116*r),t.position.set(o,1.36,-66.04+.00116*o),e.visible=r<263&&r>-364,t.visible=o<263&&o>-364}}function Uu(i,e,t,n,s,r,o,a){let c=[],l=new Ht,h=new Ht,u=new Ht,d=new Ht,m=new Ht,g=new Ht,x=new Ht,p=[],f=[],T=new Ct;e.add(T);let w=document.createElement("canvas");w.width=w.height=1536;let y=w.getContext("2d");y.fillStyle="black",y.fillRect(0,0,1536,1536),y.globalCompositeOperation="lighter";function R(Y,ee,C=9,S=0,Z=.96){let re=(Y/510+.5)*1536,oe=(ee/510+.5)*1536,de=C*1536/510,Fe=y.createRadialGradient(re,oe,0,re,oe,de);for(let[L,He]of[[0,1],[.22,.71],[.55,.26],[1,0]])Fe.addColorStop(L,"rgba("+["255,0,0","0,255,0","0,0,255"][S]+","+Z*He+")");y.fillStyle=Fe,y.fillRect(re-de,oe-de,2*de,2*de)}function E(Y,ee,C=0,S=5.4){d.box(Y,S+C,ee,.127,S,.127,3752773),d.box(Y,S+C+.17,ee,.58,.12,.51,4014403),m.box(Y,S+C+.05,ee,.36,.23,.36,16772533),R(Y,ee,1.75*S)}function A(Y,ee,C,S,Z=!1){c.push([Y,C,ee,S,.91+Ze()*.17,Z?5:Q1([0,0,0,1,1,1,2,2,3,3,4])])}function D(Y,ee=3){for(let C=0;C<ee;C++)f.push(Ds(Y,.89+Ze()*.51,(C+.27+Ze()*.41)*2/ee))}function M(Y,ee,C,S,Z=0){(Z===1?u:Z===2?x:l).line(Y[0],Y[1],ee[0],ee[1],C,S,16777215)}function v(Y,ee,C,S){M(Y,ee,C,S),M(Y,ee,.15,S+.018,1)}if(fe){for(let C of[-84.65,-78.43,55.4,71.8]){let S=[];for(let Z=-95;Z<103;Z+=4)S.push([C,Fa((C<0?.0431:.0401)*(Z-(C<0?83.7:86.5)),-5.07,.18)+.019,Z]);p.push(S)}p.push([[-35,.312,106],[-26,.403,102],[-18,.421,97],[-12,.421,90],[-6,.421,83],[2,.421,76.8],[9,.421,75.1],[21,.421,75],[32,.411,74.4],[39,.348,72.6],[43,.26,69.7],[46,.057,65],[49,-.54,55],[50.1,-1.61,38],[50.3,-2.65,20],[51.74,-3.36,5],[53,-4,-10]]);let Y=[[-312,.217,125],[-196,.217,120],[-81,.226,111.5],[82,.226,118.1],[193,.17,116.1]];for(let C of[-2.3,2.3])p.push(Y.map(([S,Z,re])=>[S,Z,re+C]));for(let[C,S]of[[[203.5,90],[195.6,-30]]])for(let Z of[-2,2])p.push(Array.from({length:21},(re,oe)=>{let de=C[0]+(S[0]-C[0])*oe*.05+(C[0]>=200?Z:0),Fe=C[1]+(S[1]-C[1])*oe*.05+(C[0]<200?Z:0);return[de,Wn(de,Fe)+.195,Fe]}));for(let C of[-135,-112,132])for(let S=-190;S<196;S+=23)Math.abs(S-58)<17||Math.abs(S+84)<17||E(S,C,Wn(S,C),6.6);for(let C of[-109,-28,102,132])for(let S=-276;S<203;S+=9.3)C===102&&S<-94||C>-32&&C<120&&S>-107&&S<92||Math.abs(S-60)<19||Math.abs(S+85)<14||Math.abs(S-193)<12||Ze()<.18||A(S,C,Wn(S,C)-.18,2.6+2.6*Ze());for(let C of[-97,85,181])for(let S=-255;S<112;S+=10.7){if(S<-32&&S>-115||C===85&&S>19||Math.abs(S)<15||Math.abs(S-117)<12)continue;let Z=C+(S<-115?(S+115)*.093:0);(C!==85||S>24||S<-136)&&A(Z,S,Wn(Z,S)-.16,2.35+2.6*Ze())}let ee=[[[-64,.354,78],[-63.587,.354,76.451],[-63.15,.354,74.903],[-62.666,.354,73.36],[-62.111,.354,71.822],[-61.46,.354,70.292],[-60.691,.354,68.772],[-59.78,.354,67.263],[-58.702,.354,65.768],[-57.434,.354,64.289],[-55.952,.354,62.827],[-54.234,.354,61.384],[-52.287,.352,59.965],[-50.157,.341,58.574],[-47.892,.313,57.217],[-45.539,.25,55.899],[-43.146,.151,54.626],[-40.761,.012,53.404],[-38.431,-.155,52.238],[-36.204,-.324,51.134],[-34.128,-.477,50.096],[-32.249,-.602,49.132],[-30.609,-.72,48.242],[-29.201,-.83,47.411],[-28,-.932,46.614],[-26.98,-1.029,45.827],[-26.119,-1.127,45.026],[-25.39,-1.211,44.188],[-24.769,-1.3,43.287],[-24.232,-1.374,42.301],[-23.754,-1.444,41.205],[-23.31,-1.498,39.974],[-22.876,-1.552,38.586],[-22.438,-1.608,37.034],[-22.006,-1.669,35.345],[-21.589,-1.734,33.549],[-21.199,-1.802,31.675],[-20.845,-1.874,29.754],[-20.538,-1.948,27.814],[-20.288,-2.022,25.885],[-20.106,-2.096,23.998],[-20.002,-2.167,22.183],[-19.987,-2.234,20.467],[-20.07,-2.296,18.88],[-20.257,-2.353,17.422],[-20.552,-2.405,16.079],[-20.958,-2.454,14.839],[-21.478,-2.499,13.687],[-22.116,-2.541,12.61],[-22.875,-2.581,11.594],[-23.759,-2.619,10.625],[-24.771,-2.655,9.691],[-25.913,-2.691,8.777],[-27.191,-2.726,7.87],[-28.598,-2.762,6.957],[-30.11,-2.798,6.027],[-31.697,-2.836,5.068],[-33.331,-2.875,4.071],[-34.982,-2.916,3.023],[-36.621,-2.959,1.916],[-38.221,-3.005,.736],[-39.751,-3.055,-.526],[-41.183,-3.108,-1.881],[-42.487,-3.165,-3.34],[-43.637,-3.226,-4.914],[-44.628,-3.292,-6.6],[-45.475,-3.362,-8.388],[-46.195,-3.435,-10.266],[-46.803,-3.512,-12.224],[-47.315,-3.591,-14.25],[-47.748,-3.673,-16.332],[-48.117,-3.756,-18.459],[-48.438,-3.841,-20.621],[-48.727,-3.928,-22.805],[-49,-4.027,-25]],[[-35,.354,91],[-35.159,.354,90.398],[-35.314,.354,89.794],[-35.46,.354,89.189],[-35.591,.354,88.582],[-35.703,.354,87.971],[-35.792,.354,87.357],[-35.853,.354,86.737],[-35.88,.354,86.112],[-35.871,.354,85.48],[-35.818,.354,84.841],[-35.719,.354,84.194],[-35.568,.354,83.538],[-35.36,.354,82.872],[-35.092,.354,82.196],[-34.757,.354,81.508],[-34.352,.354,80.808],[-33.872,.354,80.096],[-33.312,.354,79.369],[-32.667,.354,78.627],[-31.94,.354,77.872],[-31.138,.354,77.103],[-30.27,.354,76.322],[-29.344,.354,75.53],[-28.369,.354,74.729],[-27.353,.354,73.92],[-26.304,.354,73.103],[-25.231,.354,72.281],[-24.142,.354,71.454],[-23.045,.357,70.623],[-21.949,.366,69.79],[-20.862,.381,68.956],[-19.793,.399,68.123],[-18.749,.421,67.29],[-17.74,.443,66.461],[-16.773,.466,65.635],[-15.857,.487,64.814],[-15,.507,64],[-14.209,.524,63.193],[-13.482,.539,62.393],[-12.817,.552,61.6],[-12.21,.562,60.814],[-11.658,.57,60.034],[-11.158,.576,59.261],[-10.706,.581,58.493],[-10.301,.584,57.731],[-9.937,.587,56.974],[-9.613,.588,56.222],[-9.325,.589,55.476],[-9.07,.59,54.733],[-8.845,.59,53.995],[-8.647,.59,53.261],[-8.472,.59,52.531],[-8.317,.59,51.804],[-8.18,.59,51.08],[-8.057,.59,50.359],[-7.945,.59,49.641],[-7.842,.59,48.926],[-7.748,.59,48.212],[-7.662,.59,47.501],[-7.584,.59,46.792],[-7.512,.59,46.084],[-7.447,.59,45.379],[-7.389,.59,44.675],[-7.336,.59,43.972],[-7.288,.59,43.271],[-7.244,.59,42.571],[-7.205,.59,41.873],[-7.169,.59,41.175],[-7.136,.59,40.478],[-7.106,.59,39.781],[-7.078,.59,39.086],[-7.051,.59,38.39],[-7.025,.59,37.695],[-7,.59,37]],[[-63,-2.34,18],[-61.914,-2.305,18.675],[-60.83,-2.278,19.346],[-59.75,-2.252,20.009],[-58.675,-2.226,20.662],[-57.609,-2.201,21.3],[-56.553,-2.177,21.919],[-55.509,-2.154,22.516],[-54.479,-2.131,23.088],[-53.465,-2.11,23.629],[-52.468,-2.09,24.138],[-51.492,-2.072,24.61],[-50.538,-2.055,25.041],[-49.608,-2.04,25.427],[-48.703,-2.027,25.766],[-47.827,-2.016,26.053],[-46.979,-2.007,26.287],[-46.155,-1.999,26.474],[-45.351,-1.994,26.617],[-44.562,-1.99,26.724],[-43.784,-1.987,26.799],[-43.013,-1.985,26.848],[-42.244,-1.984,26.877],[-41.472,-1.983,26.89],[-40.694,-1.983,26.894],[-39.904,-1.983,26.895],[-39.099,-1.983,26.896],[-38.273,-1.983,26.905],[-37.423,-1.982,26.926],[-36.543,-1.98,26.965],[-35.631,-1.978,27.028],[-34.685,-1.975,27.116],[-33.712,-1.97,27.226],[-32.719,-1.965,27.354],[-31.711,-1.96,27.497],[-30.697,-1.954,27.652],[-29.681,-1.948,27.814],[-28.67,-1.941,27.98],[-27.672,-1.935,28.147],[-26.692,-1.929,28.312],[-25.738,-1.923,28.47],[-24.815,-1.917,28.618],[-23.93,-1.912,28.753],[-23.089,-1.881,28.87],[-22.3,-1.815,28.968],[-21.568,-1.726,29.041],[-20.893,-1.623,29.09],[-20.27,-1.513,29.118],[-19.695,-1.401,29.125],[-19.162,-1.289,29.115],[-18.667,-1.179,29.09],[-18.204,-1.072,29.051],[-17.768,-.969,29],[-17.356,-.87,28.941],[-16.961,-.773,28.874],[-16.578,-.68,28.803],[-16.204,-.587,28.729],[-15.832,-.496,28.655],[-15.458,-.405,28.582],[-15.077,-.313,28.513],[-14.685,-.219,28.45],[-14.28,-.126,28.393],[-13.864,-.033,28.341],[-13.438,.059,28.294],[-13.001,.148,28.253],[-12.556,.232,28.215],[-12.103,.311,28.181],[-11.643,.382,28.151],[-11.177,.446,28.124],[-10.706,.499,28.099],[-10.23,.542,28.077],[-9.75,.572,28.056],[-9.268,.588,28.037],[-8.785,.59,28.018],[-8.3,.59,28]],[[-63,-2.34,18],[-62.73,-2.35,17.703],[-62.459,-2.359,17.405],[-62.189,-2.368,17.108],[-61.919,-2.378,16.811],[-61.649,-2.39,16.514],[-61.378,-2.401,16.216],[-61.108,-2.413,15.919],[-60.838,-2.424,15.622],[-60.568,-2.435,15.324],[-60.297,-2.447,15.027],[-60.027,-2.458,14.73],[-59.757,-2.47,14.432],[-59.486,-2.481,14.135],[-59.216,-2.493,13.838],[-58.946,-2.505,13.541],[-58.676,-2.516,13.243],[-58.405,-2.528,12.946],[-58.135,-2.539,12.649],[-57.865,-2.551,12.351],[-57.595,-2.563,12.054],[-57.324,-2.574,11.757],[-57.054,-2.586,11.459],[-56.784,-2.598,11.162],[-56.514,-2.609,10.865],[-56.243,-2.621,10.568],[-55.973,-2.632,10.27],[-55.703,-2.644,9.973],[-55.432,-2.656,9.676],[-55.162,-2.667,9.378],[-54.892,-2.679,9.081],[-54.622,-2.691,8.784],[-54.351,-2.702,8.486],[-54.081,-2.714,8.189],[-53.811,-2.725,7.892],[-53.541,-2.737,7.595],[-53.27,-2.749,7.297],[-53,-2.76,7],[-52.73,-2.772,6.703],[-52.459,-2.784,6.405],[-52.189,-2.795,6.108],[-51.919,-2.807,5.811],[-51.649,-2.818,5.514],[-51.378,-2.83,5.216],[-51.108,-2.842,4.919],[-50.838,-2.853,4.622],[-50.568,-2.865,4.324],[-50.297,-2.877,4.027],[-50.027,-2.888,3.73],[-49.757,-2.9,3.432],[-49.486,-2.911,3.135],[-49.216,-2.923,2.838],[-48.946,-2.935,2.541],[-48.676,-2.946,2.243],[-48.405,-2.958,1.946],[-48.135,-2.97,1.649],[-47.865,-2.981,1.351],[-47.595,-2.993,1.054],[-47.324,-3.004,.757],[-47.054,-3.016,.459],[-46.784,-3.028,.162],[-46.514,-3.039,-.135],[-46.243,-3.051,-.432],[-45.973,-3.063,-.73],[-45.703,-3.074,-1.027],[-45.432,-3.086,-1.324],[-45.162,-3.097,-1.622],[-44.892,-3.109,-1.919],[-44.622,-3.121,-2.216],[-44.351,-3.132,-2.514],[-44.081,-3.144,-2.811],[-43.811,-3.156,-3.108],[-43.541,-3.167,-3.405],[-43.27,-3.179,-3.703],[-43,-3.19,-4]],[[-72,-1.829,40],[-71.237,-1.853,39.523],[-70.478,-1.877,39.044],[-69.727,-1.886,38.562],[-68.99,-1.869,38.074],[-68.269,-1.852,37.579],[-67.57,-1.825,37.076],[-66.896,-1.791,36.562],[-66.253,-1.759,36.036],[-65.643,-1.744,35.496],[-65.072,-1.742,34.941],[-64.544,-1.742,34.368],[-64.062,-1.744,33.775],[-63.632,-1.761,33.162],[-63.257,-1.782,32.526],[-62.942,-1.804,31.866],[-62.688,-1.827,31.179],[-62.492,-1.852,30.464],[-62.349,-1.879,29.717],[-62.254,-1.908,28.938],[-62.203,-1.939,28.122],[-62.19,-1.972,27.268],[-62.212,-2.006,26.374],[-62.262,-2.043,25.436],[-62.338,-2.082,24.453],[-62.434,-2.123,23.423],[-62.545,-2.166,22.342],[-62.667,-2.212,21.209],[-62.795,-2.259,20.021],[-62.924,-2.309,18.776],[-63.05,-2.361,17.471],[-63.168,-2.416,16.108],[-63.274,-2.472,14.695],[-63.364,-2.53,13.239],[-63.435,-2.589,11.748],[-63.482,-2.649,10.229],[-63.5,-2.71,8.69],[-63.487,-2.77,7.138],[-63.437,-2.831,5.581],[-63.348,-2.891,4.027],[-63.214,-2.95,2.483],[-63.033,-3.008,.956],[-62.799,-3.065,-.545],[-62.508,-3.12,-2.014],[-62.158,-3.172,-3.442],[-61.744,-3.224,-4.822],[-61.268,-3.276,-6.152],[-60.739,-3.325,-7.431],[-60.165,-3.373,-8.659],[-59.554,-3.419,-9.837],[-58.912,-3.463,-10.964],[-58.249,-3.505,-12.041],[-57.572,-3.545,-13.069],[-56.889,-3.583,-14.046],[-56.208,-3.619,-14.974],[-55.536,-3.654,-15.851],[-54.882,-3.686,-16.68],[-54.254,-3.717,-17.459],[-53.659,-3.745,-18.189],[-53.105,-3.772,-18.87],[-52.6,-3.797,-19.502],[-52.142,-3.82,-20.088],[-51.729,-3.841,-20.631],[-51.357,-3.861,-21.134],[-51.023,-3.88,-21.601],[-50.723,-3.897,-22.035],[-50.454,-3.914,-22.44],[-50.212,-3.929,-22.817],[-49.994,-3.944,-23.172],[-49.797,-3.959,-23.507],[-49.617,-3.974,-23.825],[-49.451,-3.987,-24.131],[-49.295,-4.001,-24.426],[-49.146,-4.014,-24.715],[-49,-4.027,-25]],[[-55,.354,62],[-55.149,.354,61.635],[-55.297,.354,61.27],[-55.446,.354,60.905],[-55.594,.354,60.54],[-55.742,.353,60.174],[-55.89,.351,59.809],[-56.037,.349,59.443],[-56.184,.347,59.076],[-56.331,.343,58.709],[-56.477,.338,58.341],[-56.622,.331,57.973],[-56.767,.323,57.605],[-56.911,.313,57.235],[-57.054,.301,56.865],[-57.196,.283,56.494],[-57.338,.264,56.122],[-57.479,.241,55.749],[-57.618,.216,55.375],[-57.757,.188,55],[-57.894,.151,54.624],[-58.03,.111,54.246],[-58.165,.068,53.868],[-58.299,.022,53.488],[-58.431,-.026,53.107],[-58.562,-.081,52.724],[-58.691,-.14,52.34],[-58.819,-.199,51.954],[-58.945,-.259,51.567],[-59.07,-.318,51.178],[-59.193,-.377,50.788],[-59.314,-.436,50.395],[-59.433,-.49,50.001],[-59.551,-.541,49.605],[-59.666,-.593,49.207],[-59.779,-.645,48.807],[-59.891,-.698,48.404],[-60,-.752,48],[-60.107,-.806,47.594],[-60.212,-.86,47.185],[-60.315,-.912,46.774],[-60.416,-.963,46.361],[-60.514,-1.014,45.947],[-60.611,-1.065,45.53],[-60.706,-1.117,45.112],[-60.8,-1.161,44.692],[-60.891,-1.203,44.27],[-60.981,-1.245,43.846],[-61.07,-1.288,43.421],[-61.157,-1.33,42.994],[-61.242,-1.357,42.566],[-61.326,-1.385,42.137],[-61.408,-1.413,41.706],[-61.49,-1.44,41.273],[-61.57,-1.464,40.84],[-61.649,-1.482,40.405],[-61.726,-1.499,39.969],[-61.803,-1.517,39.533],[-61.878,-1.534,39.095],[-61.953,-1.551,38.656],[-62.027,-1.567,38.216],[-62.1,-1.583,37.776],[-62.172,-1.599,37.334],[-62.244,-1.616,36.892],[-62.314,-1.632,36.45],[-62.385,-1.649,36.006],[-62.454,-1.665,35.563],[-62.524,-1.682,35.118],[-62.592,-1.698,34.674],[-62.661,-1.715,34.228],[-62.729,-1.732,33.783],[-62.797,-1.749,33.338],[-62.865,-1.765,32.892],[-62.932,-1.782,32.446],[-63,-1.799,32]]];for(let C of ee)D(C,5);D([[-68,.56,96.1],[-60,.56,97],[-51,.56,98],[-39,.56,98.7],[-30,.55,96.1]],6),D([[4,.564,69],[16,.564,70],[28,.564,70],[34,.564,69]],6),D([[-73.77,-4.318,-20],[-73.77,.332,87.8]],5);for(let C=0;C<18;C++){let S=-301+12.2*C;S<-108&&A(S,130.9,.255,2.5+Ze()),S<-205&&A(S,286,.24,2.5+Ze())}for(let C=145;C<275;C+=12)A(-98,C,.2,2.3+Ze());for(let C of[-278,-220,-164,-121])for(let S of[152,204,245])R(C,S,46,2,.76);for(let C of[24,48,72])for(let S=-182;S<-111;S+=10.3)A(S,C,Wn(S,C)+.064,1.98+Ze()*.45);for(let C=-8;C<95;C+=9.6)for(let S of[-191,-99])A(S,C,Wn(S,C)-.11,2.78+Ze());for(let C=-182;C<-98;C+=10.5)for(let S of[99,102,-14])A(C,S,Wn(C,S)-.1,2.6+Ze());for(let C of[-150,-126,-110])E(C,130,.31,5.7);for(let C=0;C<21;C++){let S=C*.299,Z=-50.3+Math.cos(S)*12.7,re=78.4+Math.sin(S)*12.7,oe=-50.3+Math.cos(S+.302)*12.7,de=78.4+Math.sin(S+.302)*12.7;C%4===1&&E(Z,re,.37,3.6)}for(let C of[-65,-48,-29,-14])for(let S of[8,37,54])E(C,S,Gn(S),4.3);for(let[C,S]of[[-22,29],[-26,33],[-47,27],[-56,62],[-50,27]])Zt(f,[C,Gn(S)+.09,S],[C+.67,Gn(S)+.09,S+.57]);for(let C=0;C<55;C++){let S=-67+Ze()*48,Z=-30+Ze()*111;if(!(Z<13&&S>-51||Z>13&&S>-24||Math.abs(Z-27)<4||Math.abs(S+36)<3||Math.hypot(S+50,Z-78)<15||Math.abs(S-(-21+.51*(Z-15)))<5||Z>62&&S>-35)&&(A(S,Z,Gn(Z)-.16,2.54+Ze()*2.53),Ze()<.66))for(let re=0;re<4;re++)A(S+Ze()*5-2,Z+Ze()*3,Gn(Z)-.16,.61+Ze()*.9,!0)}for(let C=0;C<13;C++){let S=-22+C*9;A(-70,S,Gn(S)-.15,2.7+Ze()*1.5),S>82&&A(41,S,.31,2.7+Ze()),C%2===0&&(E(-73,S,hc(S),6.6),E(53,S,hc(S),6.6),E(73,S,hc(S),6.6))}for(let[C,S]of[[-34,88],[-29,90],[-47,54],[-30,49],[12,94],[33,89],[35,96],[35,87],[32,88]]){A(C,S,Gn(S)-.11,3.12+Ze()*2.47);for(let Z=0;Z<6;Z++)A(C+Ze()*5-2,S+Ze()*4-2,Gn(S)-.11,.72+Ze()*.63,!0)}for(let C=0;C<105;C++){let S=-65+Ze()*39,Z=-24+Ze()*80;if(Math.abs(Z-27)<5||Math.abs(S+48)<3||Math.hypot(S+50,Z-72)<15)continue;let re=.44+Ze()*.66;for(let oe=0;oe<4;oe++)A(S+Ze()*3,Z+Ze()*2,Gn(Z)-.03,re,!0)}for(let C of[-40.5,-61,-89])for(let S=-139;S<141;S+=21)S>-45&&S<39||(C===-61||C===-89&&S<0)&&E(S,C,2.41,4.6);for(let[C,S]of[[-14,81],[2,81],[18,74],[36,76],[-5,56],[-15,34],[-42,89],[-67,83]])E(C,S,Math.max(Gn(S),-.26),4.1);for(let[C,S]of[[-5,32],[1,54],[9,65],[22,68],[36,61],[41,41],[42,13],[-11,2],[-35,-20],[0,-34],[10,-74]])R(C,S,15,1);for(let C of[-56,-60])for(let S of[-109,49])D([[S,2.47,C],[S+62,2.47,C]],6);D([[-102,2.45,-40],[-37,2.45,-40]],6),D([[-8,.57,34],[-6.4,.57,25],[-4.6,.57,18],[-6,.57,11]],4),Zt(f,[-5.6,.57,21],[-4.7,.57,21.8]);for(let C of[15,24,30])D([[C,.62,65],[C+2,.62,51]],3);for(let[C,S]of[[4,56],[16,52],[31,54],[20,62],[9,49],[-34,83]])Zt(f,[C,.58,S],[C+1,.58,S+1])}else{let Y=(ee,C)=>{let[S,Z]=ai(ee,C);return[S,.023,Z]};for(let ee of[-1,1]){let C=(S,Z)=>ee<0?ai(S,Z):ai(Z,S);for(let S of[-2.12,2.12])p.push([-209,206].map(Z=>{let[re,oe]=C(Z,S);return[re,-.163,oe]}));for(let S of[-12,12])for(let Z of[-1,1]){let re=Z*(ee===1?105:129),oe=[Z*10,re].map(de=>{let[Fe,L]=C(de,S);return[Fe,.02,L]});D(oe,5);for(let de=16;de<Math.abs(re);de+=9.6){let[Fe,L]=C(Z*de,S*.84);if((Fe*Fe+L*L>650||S<0)&&de%5<4.35&&A(Fe,L,0,2.1+Ze()*.97),Math.floor(de/10.6)%2){let[He,De]=C(Z*(de===16&&ee<0&&S<0?21.2:de),S*.84);E(He+.55,De+.5,0,6.1)}}}}for(let[ee,C,S,Z]of[[64,22,.55,2.9],[66,36,.55,2.9],[82,22,.55,3.5],[85,34,.55,3.3],[100,18,.55,2.7],[111,19,.55,3.7],[34,79,.55,3],[49,80,.55,3],[95,89,.55,4.2],[25,62,25.2,1.7],[49,63,20.72,1.9],[17,45,6.45,1.2]]){let[re,oe]=ai(ee,C);A(re,oe,S,Z);for(let de=0;de<8;de++)A(re+3*Ze()-1.5,oe+2*Ze()-1,S,.43+Ze()*.35,!0)}for(let ee of[-92,-62])for(let C of[19,27,35]){let[S,Z]=ai(ee,C);A(S,Z,.32,3.4+Ze())}for(let[ee,C]of[[[63,15],[63,70]],[[15,77],[70,77]],[[73,15],[73,39]],[[-73,14],[-73,37]]])D([Y(...ee),Y(...C)],5);for(let ee=0;ee<17;ee++){let[C,S]=ai(14+ee*5.97,11.95);E(C,S,.02,4.4);let[Z,re]=ai(10.7,17+6.2*ee);ee>1&&ee%2&&A(Z,re,.01,2.24+Ze())}for(let ee of[-118,-108,-101,-89,-64,-53,-36,-20,25,65,79,91,117]){let[C,S]=ai(ee,-10.3);A(C,S,-.13,2.25+Ze())}for(let[ee,C]of[[-21,14],[-16,15],[-14,22],[-14,28],[-8,-11],[12,24],[14,38],[34,38],[-49,12.4]]){let S=Y(ee,C);Zt(f,S,Y(ee+.72,C+.79))}for(let[ee,C]of[[-18,-2],[-13,-12],[-2,-17],[8,-14],[16,-6],[21,0],[29,7],[37,17]])R(ee,C,10,1,.84);for(let ee of[-1,1])for(let C=17;C<=45;C+=4.5){let[S,Z]=ai(-C,14.65);S>-19&&S<14||A(S,Z,.01,.6+Ze()*.61,!0)}}let U=new Fn(w);U.flipY=!1,n.value=U;function P(Y,ee,C="base",S=e){if(!Y.f.length)return;let Z=Y.finish(S,"district",fn);return Z.material.dispose(),Z.material=Ti(Ua(ee),C,n),C==="mass"&&(Z.castShadow=!0),Z}P(l,29),P(x,17,"stone"),P(u,32),P(g,167);let N=P(h,48,"mass"),F=d.finish(e,"lampposts",fn);F.castShadow=!0;let k=m.finish(e,"lights",fn);k.material=new Et({color:16772563,emissive:16766869});let X=new Map;for(let Y of c){fe&&Y[2]<58&&Y[2]>-32&&Y[0]>-72&&Y[0]<-11&&(Y[1]=Wn(Y[0],Y[2])-.13);let[ee,C,S,Z]=Y;if(fe&&(S>69&&S<82&&ee>-5&&ee<47||ee>39&&ee<54&&S>38&&S<74||S>73&&S<111&&ee>-37&&ee<11&&Math.abs(S-(76-.94*ee))<6||ee<-76&&ee>-88&&S<110||S>104&&S<123&&ee>-97))continue;let re=!fe&&C>5?16:0;Y[5]!==5&&bn.forEach((oe,de)=>{if(!oe.lens)return;let Fe=oe.az*Math.PI/180,L=oe.el*Math.PI/180,He=1/((1-oe.lens)/568+oe.lens/15.5)*Math.cos(L),De=ee-oe.target[0],Ie=S-oe.target[2],_e=Math.sin(Fe)*De+Math.cos(Fe)*Ie,Qe=Math.abs(Math.cos(Fe)*De-Math.sin(Fe)*Ie),Me=oe.target[1]+_e*Math.tan(L)-C;_e>0&&_e<He+Z*1.83&&Qe<Z*1.57+(He-_e)*oe.span*.54/He&&Me<Z*3.6+(He-_e)*.37&&(re|=1<<de)}),X.has(re)||X.set(re,{group:new Ct,list:[]}),X.get(re).list.push(Y)}for(let[Y,ee]of X)(Y&16?a[0]:T).add(ee.group),vu(ee.group,fn,ee.list);let K=Pu(e,p,fe,Wn),G=Na(K.people,f.length,!!s),B=fe?eg(K.traffic,o):null,J=!0,ne=!0,ge=Y=>{ne=Y,N&&(N.visible=Y)};function Se(Y){let ee=!1;for(let[Z,re]of X){let oe=!(Y.lens>.12&&Y.detail>=0&&Z&1<<Y.detail);re.group.visible!==oe&&(re.group.visible=oe,ee=!0)}let C=Math.cos(Y.az),S=Math.sin(Y.az);for(let Z of a){let{x:re,z:oe,radius:de,h:Fe}=Z.userData,L=re-Y.target.x,He=oe-Y.target.z,De=L*S+He*C,Ie=Math.abs(L*C-He*S),_e=De>0&&Ie<de+19&&Fe>Y.target.y+(De-de*.56)*Math.tan(Y.el),Qe=Y.target.distanceTo(new Du(71,10,-49))<2&&re>36||Y.target.distanceTo(new Du(-8,94,66))<2&&Fe>160,Me=ne&&(Qe||!(J&&Y.span<345&&(_e||r.constant<99)));Z.visible!==Me&&(Z.visible=Me,ee=!0)}for(let Z of t){let re=Z.geometry.boundingBox,oe=(re.max.x+re.min.x)*.5-Y.target.x,de=(re.max.z+re.min.z)*.5-Y.target.z,Fe=oe*S+de*C,L=Math.abs(oe*C-de*S),He=Math.min(54,Math.hypot(re.max.x-re.min.x,re.max.z-re.min.z)*.505),De=Fe>0&&L<He+(fe?54:21)&&re.max.y>Math.max(1,(Fe-He*.62)*Math.tan(Y.el))&&Y.span<360,Ie=ne&&!(J&&(De||r.constant<99&&Math.hypot(oe,de)<He+95));Z.visible!==Ie&&(Z.visible=Ie,ee=!0)}return ee}return{group:e,update:K,visibility:Se,masses:ge,fade:Y=>J=Y,move(Y,ee){K.move(Y,ee),K.people.visible&&G(Y,f),B&&K.traffic.visible&&B(Y)},light(){k.material.emissiveIntensity=.14+10*_t.value}}}function Nu(i,e,t){let n=[],s=new Pe(4276803),r=new Pe(4617335),o=new Pe(6841694),a=new nt;for(let g of i.children){if(!g.isMesh||!g.name.startsWith("Rhino "))continue;let x=+g.name.split(" ")[1],p=(t?[34,35,40]:[54,16]).includes(x);if(!p&&!(t?[20,30,38,68,80,134,135,264]:[55,62,201,202,203,206,207]).includes(x))continue;let f=g.geometry.attributes.position.array,T=g.geometry.index.array,w=Array.from({length:80},()=>[]);for(let y=0;y<T.length;y+=3){let R=f[3*T[y]+1],E=f[3*T[y+1]+1],A=f[3*T[y+2]+1],D=Math.min(R,E,A),M=Math.max(R,E,A);if(!(M-D<.008))for(let v=Math.max(0,Math.floor(D));v<M&&v<80;v++)w[v].push(y)}n.push({o:g,a:f,ix:T,table:w.map(y=>new Uint32Array(y)),r:p?.043:x===8?.036:.084,color:p?r:x===8?o:s})}let c,l,h=0;function u(g){let x=new Float32Array(g*12),p=new Uint8Array(g*12),f=new Uint32Array(g*6);for(let T=0,w=0;T<g;T++,w+=4)f.set([w,w+1,w+2,w,w+2,w+3],6*T);h&&(x.set(c.array),p.set(l.array),a.dispose()),c=new ot(x,3).setUsage(ba),l=new ot(p,3,!0).setUsage(ba),a.setAttribute("position",c),a.setAttribute("color",l),a.setIndex(new ot(f,1)),h=g}u(8192);let d=new ni({vertexColors:!0,side:at});d.onBeforeCompile=g=>{g.uniforms.eve=_t,g.fragmentShader=`uniform float eve;
`+g.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,vec3(.57,.42,.29),eve);
#include <opaque_fragment>`)};let m=new je(a,d);return m.frustumCulled=!1,m.visible=!1,e.add(m),g=>{if(m.visible=g<(t?36:76),!m.visible)return;let x=0;for(let{o:p,a:f,ix:T,table:w,r:y,color:R}of n){if(!p.visible)continue;let E=w[Math.floor(g)];for(let A=0;A<E.length;A++){let D=E[A],M=T[D]*3,v=T[D+1]*3,U=T[D+2]*3,P=f[M+1]>g,N=f[v+1]>g,F=f[U+1]>g;if(P===N&&N===F)continue;if(P===N){let S=M;M=U,U=S}else if(P===F){let S=M;M=v,v=S}let k=(g-f[M+1])/(f[v+1]-f[M+1]),X=(g-f[M+1])/(f[U+1]-f[M+1]),K=f[M]+k*(f[v]-f[M]),G=f[M+2]+k*(f[v+2]-f[M+2]),B=f[M]+X*(f[U]-f[M]),J=f[M+2]+X*(f[U+2]-f[M+2]),ne=B-K,ge=J-G,Se=Math.sqrt(ne*ne+ge*ge);if(Se<1e-5)continue;x>=h&&u(h*2);let Y=y*ne/Se,ee=y*ge/Se,C=x++*4;c.setXYZ(C,K-Y-ee,g+.003,G-ee+Y),c.setXYZ(C+1,K-Y+ee,g+.003,G-ee-Y),c.setXYZ(C+2,B+Y+ee,g+.003,J+ee-Y),c.setXYZ(C+3,B+Y-ee,g+.003,J+ee+Y);for(let S=C;S<C+4;S++)l.setXYZ(S,R.r,R.g,R.b)}}for(let p of[c,l])p.clearUpdateRanges(),x&&p.addUpdateRange(0,x*12),p.needsUpdate=!0;a.setDrawRange(0,x*6)}}function Fu(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let e=new jt(1,1,{type:zn,minFilter:Bt,magFilter:Bt,depthTexture:new Oi(1,1,On),samples:Math.min(4,i.capabilities.maxSamples)}),t=new jt(1,1,{type:zn,depthBuffer:!1}),n=new Nn,s=new Nn,r=new ii(-1,1,1,-1,0,1),o={raw:{value:e.texture},zmap:{value:e.depthTexture},pixel:{value:new Je},meters:{value:1},lens:{value:new z}};Object.assign(o,{evening:_t,twilight:ac,shafts:Ia,lightDir:Hn,sideSun:{value:0},shadowTex:{value:null},invVP:{value:new qe},lightVP:{value:new qe},eyeRay:{value:new z},speed:{value:0}});let a=new St({uniforms:o,transparent:!1,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 uv0;
 uniform sampler2D raw,zmap;
 uniform vec2 pixel;
 uniform float meters;
 uniform vec3 lens;
 #include <packing>
 uniform sampler2D shadowTex;
 uniform mat4 invVP,lightVP;
 uniform vec3 eyeRay,lightDir;
 uniform float twilight,evening,shafts,speed,sideSun;
 // Integrate light through the air above the visible surface, in project metres.
 vec3 air(vec3 p,vec3 color){
  if(shafts<.5||evening>.31)return color;
  vec2 edge=vec2(mix(-.06,1.06,smoothstep(-.26,.26,sideSun)),1.06);
  float corner=(1.-smoothstep(.085,.68,length((uv0-edge)*vec2(1.04,1.22))))*smoothstep(.0,.245,abs(sideSun));
  float visibility=corner*(1.-smoothstep(.0,.31,evening))*(1.-.82*twilight);
  if(visibility<.001)return color;
  vec3 ray=lens.z>.5?normalize(eyeRay-p):eyeRay;
  float phase=pow(clamp(.5-.5*dot(lightDir,ray),0.,1.),3.);
  float dist=lens.z>.5?min(72.,length(eyeRay-p)):min(48.,max(0.,(35.-p.y)/max(.12,ray.y)));
  vec3 q=(lightVP*vec4(p,1.)).xyz;
  vec3 stepS=(lightVP*vec4(ray,0.)).xyz;
  float rnd=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float sum=0.,weight=0.;
  // Accumulate occluded shafts through a low, slightly hazy atmosphere.
  for(int i=0;i<16;i++){
   float d=dist*(float(i)+rnd)/16.;
   vec3 a=q+stepS*d;
   float density=exp(-.061*max(p.y+ray.y*d,0.));
   float lit=step(a.z-.000035,unpackRGBAToDepth(texture2D(shadowTex,a.xy)));
   if(any(lessThan(a.xy,vec2(0.)))||any(greaterThan(a.xy,vec2(1.))))lit=1.;
   weight+=density;sum+=lit*density;
  }
  float golden=1.-smoothstep(.17,.78,lightDir.y);
  float scatter=dist/16.*(.00032+.00083*golden);
  vec3 haze=mix(vec3(1.,.937,.81),vec3(1.,.687,.336),.74*golden);
  float ft=sum/max(.001,weight);
  // Vary the scattering across the sun direction, with the architectural shadow map
  // setting the available lit length. The shaft width is in metres in the model.
  vec3 crossRay=cross(ray,lightDir);
  float axis=dot(p-vec3(1.,3.,-1.),crossRay)/max(.09,length(crossRay));
  float d0=axis*.64+sin(axis*.24)*.66;
  float split=.7+.17*cos(3.7*d0)+.13*cos(7.2*d0+1.2);
  float band=pow(.5+.5*cos(d0*.67+.52*sin(d0*.44)),5.)*split;
  float diffuse=pow(.5+.5*cos(d0*.32+1.04),3.);
  float strength=.029+.077*golden;
  float plume=(.1+.98*band+.35*diffuse)*(.79+.32*phase)*smoothstep(.025,.77,ft);
  float litLength=min(1.,weight*dist/171.);
  float glow=litLength*strength*plume*(.8+.52*phase);
  return mix(color,color*exp(-weight*scatter*.36)+haze*(sum*scatter*(.41+1.67*phase)+glow),visibility);
 }
 uniform sampler2D halo;
 float distAt(vec2 p){float v=texture2D(zmap,p).x;return lens.z>0.?lens.x*lens.y/(lens.y-v*(lens.y-lens.x)):lens.x+v*(lens.y-lens.x);}
 float weight(float z,float r){
   float delta=abs(z);
   return sign(z)*smoothstep(.055,.94,delta/r)*(1.-smoothstep(.55,5.9,delta));
 }
 float stepPair(float center,vec2 dx,float r){
   float a=distAt(uv0+dx*pixel);
   float b=distAt(uv0-dx*pixel);
   return max(0.,weight(center-a,r)+weight(center-b,r));
 }
 void main(){
  vec4 c=texture2D(raw,uv0);
  if(c.a<.001){gl_FragColor=vec4(0.);return;}
  float z=distAt(uv0);
  float occlusion=0.;
  if(z<1140.){
   vec2 axis=vec2(.97014,.24254);
   for(int i=0;i<12;i++){
    float t=(float(i)+1.)/12.;
    float r=1.1+t*t*min(52.,1.9/meters);
    vec2 delta=round(axis*r);
    occlusion+=stepPair(z,delta,meters*length(delta));
    axis=mat2(.36236,.93204,-.93204,.36236)*axis;
   }
  }
  vec3 lit=c.rgb/max(.001,c.a);
  lit*=exp(-occlusion*.073);
  vec4 hit=invVP*vec4(uv0*2.-1.,texture2D(zmap,uv0).x*2.-1.,1.);
  lit=air(hit.xyz/hit.w,lit);
  if(evening>.01)lit+=evening*texture2D(halo,uv0).rgb*.33;
  gl_FragColor=vec4(lit*c.a,c.a);
 }`}),c=new St({uniforms:{plate:{value:t.texture},zmap:o.zmap},depthWrite:!0,depthFunc:ws,vertexShader:a.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D plate,zmap;
 void main(){
  vec4 c=texture2D(plate,uv0);
  gl_FragDepth=texture2D(zmap,uv0).x;
  gl_FragColor=vec4(c.rgb/max(.001,c.a),c.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb*=gl_FragColor.a;
 }`}),l=new cn(2,2),h=()=>new jt(1,1,{type:zn,depthBuffer:!1}),u=h(),d=h(),m=h();o.halo={value:m.texture};let g=new Nn,x={value:e.texture},p={value:new Je},f={value:!0};g.add(new je(l,new St({uniforms:{src:x,stride:p,first:f},vertexShader:a.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D src;uniform vec2 stride;uniform bool first;
   void main(){
    vec3 sum=vec3(0.);
    if(first){
     for(int i=0;i<4;i++)for(int j=0;j<4;j++){
      vec3 c=texture2D(src,uv0+(vec2(float(i),float(j))-1.5)*stride).rgb;
      sum+=clamp(c-.35,vec3(0.),vec3(8.))*.0625;
     }
    }else{
     float k=0.;
     for(int i=-5;i<=5;i++){
      float w=exp(-.15*float(i*i));k+=w;
      sum+=texture2D(src,uv0+float(i)*stride).rgb*w;
     }
     sum/=k;
    }
    gl_FragColor=vec4(sum,1.);
   }`,depthTest:!1,depthWrite:!1})));function T(){let M=Math.ceil(R/4),v=Math.ceil(E/4);for(let U of[u,d,m])U.setSize(M,v);f.value=!0,p.value.set(1/R,1/E),x.value=e.texture,i.setRenderTarget(u),i.render(g,r),f.value=!1,p.value.set(1/M,0),x.value=u.texture,i.setRenderTarget(d),i.render(g,r),p.value.set(0,1/v),x.value=d.texture,i.setRenderTarget(m),i.render(g,r)}s.add(new je(l,a)),n.add(new je(l,c));let w=h(),y=new Nn;y.add(new je(l,new St({uniforms:{raw:o.raw,px:o.pixel},vertexShader:a.vertexShader,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 uv0;uniform vec2 px;uniform sampler2D raw;
  void main(){
   vec2 d=px*.5;
   vec4 c=texture2D(raw,uv0+d)+texture2D(raw,uv0-d)+texture2D(raw,uv0+vec2(d.x,-d.y))+texture2D(raw,uv0+vec2(-d.x,d.y));
   gl_FragColor=vec4(c.rgb/max(c.a,.01),1.);
  }`})));let R=0,E=0,A=(M,v,U,P,N)=>{let F=i.domElement,k=P?Math.min(.86,Math.sqrt(12e5/(F.width*F.height))):1,X=Math.floor(F.width*k),K=Math.floor(F.height*k);(X!==R||K!==E)&&(U=!0,R=X,E=K,e.setSize(R,E),t.setSize(R,E),o.pixel.value.set(1/R,1/E)),o.lens.value.set(v.near,v.far,v.isPerspectiveCamera?1:0),o.meters.value=(v.top-v.bottom)/E,U&&(v.layers.set(0),i.setRenderTarget(e),i.render(M,v),A.glass&&A.glass.visible&&A.glass.material.clippingPlanes[0].constant>7.08&&(w.setSize(Math.ceil(R/2),Math.ceil(E/2)),i.setRenderTarget(w),i.render(y,r),i.setRenderTarget(e),i.autoClear=!1,v.layers.set(2),i.render(M,v),i.autoClear=!0,v.layers.set(0)),o.sideSun.value=Hn.value.dot(D.setFromMatrixColumn(v.matrixWorld,0)),o.invVP.value.multiplyMatrices(v.matrixWorld,v.projectionMatrixInverse),v.isPerspectiveCamera?o.eyeRay.value.copy(v.position):v.getWorldDirection(o.eyeRay.value).negate(),o.speed.value=P?1:0,o.shadowTex.value=N.shadow.map.texture,o.lightVP.value.copy(N.shadow.matrix),_t.value>.01&&T(),i.setRenderTarget(t),i.render(s,r),i.setRenderTarget(null)),i.render(n,r),i.autoClear=!1,v.layers.set(1),i.render(M,v),v.layers.set(0),i.autoClear=!0},D=new z;return A.pixel=o.pixel,A.meters=o.meters,A.back={value:w.texture},A}var Rr={cast:[[{point:[.7871,.549,13.2935],look:[1.8012,.549,12.912],seat:!0,step:.423},{point:[.9489,.549,12.0884],look:[1.8012,.549,12.912],seat:!0,step:.423},{point:[30.6267,-.876,32.9],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[31.7849,-.876,40.6945],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[31.0324,-.876,44.5524],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[29.2868,-.876,45.3228],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[26.7524,-.876,44.6331],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[20.4387,-.876,42.296],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[19.38,-.876,41.8087],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[17.5554,-.876,40.8942],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[16.7364,-.876,40.455],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[15.9563,-.876,40.0093],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[11.1836,-.876,36.8472],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[10.2189,-.876,36.1056],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[6.4573,-.876,32.9],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[9.0948,-.876,30.5525],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[10.1669,-.876,29.6762],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[12.6569,-.876,27.5385],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[14.7737,-.876,25.5691],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[15.5034,-.876,24.8502],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[17.1523,-.876,23.1398],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[18.1546,-.876,22.0246],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[19.38,-.876,20.5704],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[21.0118,-.876,18.4176],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[28.875,-.876,26.9339],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[29.2497,-.876,28.147],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[30.2876,-.876,31.671],look:[19.38,-.876,32.9],seat:!0,step:.356},{point:[31.6006,-.516,34.2769],look:[19.38,-.516,32.9],seat:!0,step:.356},{point:[32.2333,-.516,37.3975],look:[19.38,-.516,32.9],seat:!0,step:.356},{point:[32.0586,-.516,43.0109],look:[19.38,-.516,32.9],seat:!0,step:.356},{point:[21.8103,-.516,43.5479],look:[19.38,-.516,32.9],seat:!0,step:.356},{point:[12.3959,-.516,38.4696],look:[19.38,-.516,32.9],seat:!0,step:.356},{point:[11.5118,-.516,37.8439],look:[19.38,-.516,32.9],seat:!0,step:.356},{point:[7.0781,-.516,34.2861],look:[19.38,-.516,32.9],seat:!0,step:.356},{point:[6.8633,-.516,31.4897],look:[19.38,-.516,32.9],seat:!0,step:.356},{point:[32.5956,-.166,35.9164],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[33.033,-.166,39.475],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[32.9394,-.166,41.4199],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[25.4603,-.166,45.5259],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[20.5977,-.166,43.7076],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[18.2828,-.166,42.6381],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[16.3275,-.166,41.6235],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[15.4252,-.166,41.1122],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[14.5462,-.166,40.593],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[12.7985,-.166,39.4815],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[7.5746,-.166,30.2055],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[9.8761,-.166,28.3231],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[10.8319,-.166,27.5289],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[12.508,-.166,26.028],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[13.3032,-.166,25.2799],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[14.1058,-.166,24.5061],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[14.9382,-.166,23.6766],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[15.8285,-.166,22.7504],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[16.8193,-.166,21.6808],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[17.9661,-.166,20.3509],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[27.839,-.166,19.4376],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[31.1402,-.166,30.2158],look:[19.38,-.166,32.9],seat:!0,step:.356},{point:[12.374,.549,56],look:[12.184,.549,55],seat:!0,step:.44},{point:[22.631,.549,55],look:[22.441,.549,54],seat:!0,step:.44},{point:[29.374,.549,7],look:[29.184,.549,6],seat:!0,step:.44},{point:[30.01,.549,7],look:[29.82,.549,6],seat:!0,step:.44},{point:[-25.626,.549,-26],look:[-25.816,.549,-27],seat:!0,step:.44},{point:[-24.369,.549,-26],look:[-24.559,.549,-27],seat:!0,step:.44},{point:[-20.7148,.549,-22],look:[-19.7148,.549,-22],seat:!0,step:.468},{point:[-21.1422,.549,-21.043],look:[-20.4747,.549,-20.2983],seat:!0,step:.468},{point:[-6.2635,.549,-17.4008],look:[-6.9518,.549,-16.6754],seat:!0,step:.468},{point:[29.8462,.549,-3.0267],look:[29.7938,.549,-4.0254],seat:!0,step:.468},{point:[32.7818,.549,18.6677],look:[33.5423,.549,19.3171],seat:!0,step:.468},{point:[32.0247,.549,19.0279],look:[32.0486,.549,20.0276],seat:!0,step:.468},{point:[6.6397,.549,55.1431],look:[5.6452,.549,55.2476],seat:!0,step:.468},{point:[26.6052,.549,52.8201],look:[27.2139,.549,52.0267],seat:!0,step:.468},{point:[27.9518,.549,47.7976],look:[28.9299,.549,47.5895],seat:!0,step:.468},{point:[12,.549,51],look:[13.09,.549,51.32]},{point:[13.09,.549,51.32],look:[12,.549,51]},{point:[23,.549,48],look:[24.09,.549,48.32]},{point:[24.09,.549,48.32],look:[23,.549,48]},{point:[29,.549,58],look:[30.09,.549,58.32]},{point:[30.09,.549,58.32],look:[29,.549,58]},{point:[1,.549,28],look:[2.09,.549,28.32]},{point:[2.09,.549,28.32],look:[1,.549,28]},{point:[5,.549,24],look:[6.09,.549,24.32]},{point:[6.09,.549,24.32],look:[5,.549,24]},{point:[28,.549,-5],look:[29.09,.549,-4.68]},{point:[29.09,.549,-4.68],look:[28,.549,-5]},{point:[33,.549,15],look:[34.09,.549,15.32]},{point:[34.09,.549,15.32],look:[33,.549,15]},{point:[-18,.549,-26],look:[-16.91,.549,-25.68]},{point:[-16.91,.549,-25.68],look:[-18,.549,-26]},{point:[21,.549,-10],look:[22.09,.549,-9.68]},{point:[22.09,.549,-9.68],look:[21,.549,-10]},{point:[2,.549,4],look:[3.09,.549,4.32]},{point:[3.09,.549,4.32],look:[2,.549,4]},{point:[13,.549,63],look:[14.09,.549,63.32]},{point:[14.09,.549,63.32],look:[13,.549,63]},{point:[16,.549,60],look:[17.09,.549,60.32]},{point:[17.09,.549,60.32],look:[16,.549,60]},{point:[20,.549,58],look:[21.09,.549,58.32]},{point:[21.09,.549,58.32],look:[20,.549,58]},{point:[4,.549,48],look:[5.09,.549,48.32]},{point:[5.09,.549,48.32],look:[4,.549,48]},{pts:[[4.7413,.549,47.9349],[2.8391,.549,45.3897],[.1584,.549,34.08],[.7131,.549,28.4336]],speed:.964,offset:1.021},{pts:[[-1.2182,.549,7.6614],[-2.832,.549,4.448],[-6.6966,.549,-2.3614],[-12.2823,.549,-6.335]],speed:1.091,offset:.945},{pts:[[6.3334,.549,49.0283],[3.413,.549,45.1299],[.7861,.549,34.0267],[1.3468,.549,28.3868]],speed:1.106,offset:1.515},{pts:[[-.7277,.549,7.2442],[-2.2773,.549,4.1493],[-6.2322,.549,-2.7871],[-11.2059,.549,-6.335]],speed:.943,offset:.932},{pts:[[6.5883,.549,48.3345],[3.987,.549,44.8701],[1.4139,.549,33.9733],[1.9327,.549,28.8155]],speed:1.313,offset:1.276},{pts:[[2.3469,.549,12.0745],[1.9018,.549,9.7174],[-1.168,.549,3.552],[-5.3034,.549,-3.6386],[-10.61,.549,-7.444]],speed:.963,offset:1.058},{pts:[[25.0632,.549,5.3372],[25.055,.549,-6],[25.055,.549,-22]],speed:1.011,offset:.664},{pts:[[19.0623,.549,66.1172],[18.142,.549,57.604],[20.5838,.549,55.81]],speed:.971,offset:.229},{pts:[[25.6879,.549,6.1954],[25.685,.549,-6],[25.685,.549,-22]],speed:1.196,offset:1.19},{pts:[[19.6874,.549,66.0391],[18.714,.549,57.868],[21.5674,.549,55.81]],speed:1.287,offset:1.345},{pts:[[30.2598,.549,21.8208],[26.3114,.549,8.9523],[26.315,.549,-6],[26.315,.549,-22]],speed:1.138,offset:.87},{pts:[[30.2015,.549,19.4946],[26.9341,.549,8.8568],[26.9365,.549,5.5371]],speed:1.188,offset:.901},{pts:[[27.2263,.549,-5.435],[24.893,.549,3.3091],[19.7973,.549,14.5073],[10.6682,.549,25.6682],[2.567,.549,31.756]],speed:1.122,offset:1.681},{pts:[[26.5809,.549,-5.4572],[24.2977,.549,3.103],[19.2658,.549,14.1691],[10.2227,.549,25.2227],[2.189,.549,31.252]],speed:1.25,offset:.318},{pts:[[26.55,.549,-7.7841],[23.7023,.549,2.897],[18.7342,.549,13.8309],[9.7773,.549,24.7773],[1.811,.549,30.748]],speed:.928,offset:.615},{pts:[[26.55,.549,-10.2288],[23.107,.549,2.6909],[18.2027,.549,13.4927],[9.3318,.549,24.3318],[5.594,.549,27.1295]],speed:1.255,offset:.447},{pts:[[15.08,.549,55.9614],[24.4097,.549,49.2621],[25.5092,.549,48.1608]],speed:.972,offset:.5},{pts:[[7.7197,.549,50.3642],[13.8601,.549,55.2]],speed:1.223,offset:.563},{pts:[[14.9584,.549,56.6671],[14.9825,.549,56.6855],[24.8032,.549,49.754],[25.7417,.549,48.815]],speed:1.077,offset:1.075},{pts:[[7.189,.549,50.748],[13.0327,.549,55.2]],speed:1.074,offset:1.669},{pts:[[14.3345,.549,56.81],[15.0175,.549,57.3145],[25.1968,.549,50.246],[26.185,.549,49.2583]],speed:1.072,offset:1.43},{pts:[[20.5272,.549,54.2],[25.5903,.549,50.7379],[26.8394,.549,49.4909]],speed:.925,offset:.439},{pts:[[20.6097,.549,-10.3429],[11.8474,.549,-13.11]],speed:1.278,offset:1.301},{pts:[[26.55,.549,-9.1276],[13.9391,.549,-13.11]],speed:1.014,offset:1.669},{pts:[[26.55,.549,-9.7882],[16.0309,.549,-13.11]],speed:.96,offset:.637},{pts:[[26.55,.549,-10.4489],[18.1228,.549,-13.11]],speed:1.097,offset:1.795}],[{point:[-3.2485,5.503,-31.2433],look:[-3.8463,5.503,-30.7336],seat:!0,step:.423},{point:[-6.1362,5.503,-31.223],look:[-6.734,5.503,-30.7133],seat:!0,step:.423},{point:[-7.0876,5.503,-31.3509],look:[-6.734,5.503,-30.7133],seat:!0,step:.423},{point:[-6.1133,5.503,-30.2566],look:[-6.734,5.503,-30.7133],seat:!0,step:.423},{point:[-4.4099,5.503,-30.3986],look:[-3.8463,5.503,-30.7336],seat:!0,step:.423},{point:[2.6624,5.503,-30.2768],look:[2.0417,5.503,-30.7336],seat:!0,step:.423},{point:[1.4781,5.503,-30.3986],look:[2.0417,5.503,-30.7336],seat:!0,step:.423},{point:[-.2253,5.503,-30.2566],look:[-.846,5.503,-30.7133],seat:!0,step:.423},{point:[-1.1997,5.503,-31.3509],look:[-.846,5.503,-30.7133],seat:!0,step:.423},{point:[-.2483,5.503,-31.223],look:[-.846,5.503,-30.7133],seat:!0,step:.423},{point:[1.6881,5.503,-31.3712],look:[2.0417,5.503,-30.7336],seat:!0,step:.423},{point:[7.326,5.503,-31.3712],look:[7.6796,5.503,-30.7336],seat:!0,step:.423},{point:[8.2774,5.503,-31.2433],look:[7.6796,5.503,-30.7336],seat:!0,step:.423},{point:[4.4383,5.503,-31.3509],look:[4.7919,5.503,-30.7133],seat:!0,step:.423},{point:[4.2283,5.503,-30.3783],look:[4.7919,5.503,-30.7133],seat:!0,step:.423},{point:[7.1159,5.503,-30.3986],look:[7.6796,5.503,-30.7336],seat:!0,step:.423},{point:[8.3003,5.503,-30.2768],look:[7.6796,5.503,-30.7336],seat:!0,step:.423},{point:[8.3003,5.503,-24.4885],look:[7.6796,5.503,-24.9452],seat:!0,step:.423},{point:[5.4125,5.503,-24.4682],look:[4.7919,5.503,-24.9249],seat:!0,step:.423},{point:[4.2283,5.503,-24.5899],look:[4.7919,5.503,-24.9249],seat:!0,step:.423},{point:[5.3896,5.503,-25.4346],look:[4.7919,5.503,-24.9249],seat:!0,step:.423},{point:[8.2774,5.503,-25.4549],look:[7.6796,5.503,-24.9452],seat:!0,step:.423},{point:[7.326,5.503,-25.5828],look:[7.6796,5.503,-24.9452],seat:!0,step:.423},{point:[2.6395,5.503,-25.4549],look:[2.0417,5.503,-24.9452],seat:!0,step:.423},{point:[-.2483,5.503,-25.4346],look:[-.846,5.503,-24.9249],seat:!0,step:.423},{point:[-1.4097,5.503,-24.5899],look:[-.846,5.503,-24.9249],seat:!0,step:.423},{point:[-.2253,5.503,-24.4682],look:[-.846,5.503,-24.9249],seat:!0,step:.423},{point:[1.4781,5.503,-24.6103],look:[2.0417,5.503,-24.9452],seat:!0,step:.423},{point:[-3.2256,5.503,-24.4885],look:[-3.8463,5.503,-24.9452],seat:!0,step:.423},{point:[-4.4099,5.503,-24.6103],look:[-3.8463,5.503,-24.9452],seat:!0,step:.423},{point:[-7.2976,5.503,-24.5899],look:[-6.734,5.503,-24.9249],seat:!0,step:.423},{point:[-7.0876,5.503,-25.5624],look:[-6.734,5.503,-24.9249],seat:!0,step:.423},{point:[-6.1362,5.503,-25.4346],look:[-6.734,5.503,-24.9249],seat:!0,step:.423},{point:[-4.1998,5.503,-25.5828],look:[-3.8463,5.503,-24.9452],seat:!0,step:.423},{point:[-1.8962,5.503,-15.9397],look:[-2.494,5.503,-15.43],seat:!0,step:.423},{point:[-3.0575,5.503,-15.0951],look:[-2.494,5.503,-15.43],seat:!0,step:.423},{point:[-1.8733,5.503,-14.9733],look:[-2.494,5.503,-15.43],seat:!0,step:.423},{point:[.6575,5.503,.4569],look:[.3078,5.503,-.7369],seat:!0,step:.423},{point:[-.7827,5.503,-1.2743],look:[.3078,5.503,-.7369],seat:!0,step:.423},{point:[3.6943,5.503,5.5871],look:[4.6082,5.503,6.3455],seat:!0,step:.423},{point:[4.7103,5.503,7.6269],look:[4.6082,5.503,6.3455],seat:!0,step:.423},{point:[6.7207,5.503,15.3473],look:[6.8507,5.503,14.0959],seat:!0,step:.423},{point:[5.7716,5.503,14.3297],look:[6.8507,5.503,14.0959],seat:!0,step:.423},{point:[20.6553,5.503,-9.5244],look:[20.0576,5.503,-9.0147],seat:!0,step:.423},{point:[19.704,5.503,-9.6522],look:[20.0576,5.503,-9.0147],seat:!0,step:.423},{point:[20.6783,5.503,-8.5579],look:[20.0576,5.503,-9.0147],seat:!0,step:.423},{point:[15.6957,5.503,-9.6227],look:[15.075,5.503,-10.0795],seat:!0,step:.423},{point:[14.5114,5.503,-9.7445],look:[15.075,5.503,-10.0795],seat:!0,step:.423},{point:[15.6727,5.503,-10.5892],look:[15.075,5.503,-10.0795],seat:!0,step:.423},{point:[11.1533,5.503,-11.7661],look:[10.5555,5.503,-11.2564],seat:!0,step:.423},{point:[9.9919,5.503,-10.9214],look:[10.5555,5.503,-11.2564],seat:!0,step:.423},{point:[11.1762,5.503,-10.7996],look:[10.5555,5.503,-11.2564],seat:!0,step:.423},{point:[6.4653,5.503,-12.3275],look:[5.8446,5.503,-12.7843],seat:!0,step:.423},{point:[5.491,5.503,-13.4218],look:[5.8446,5.503,-12.7843],seat:!0,step:.423},{point:[6.4424,5.503,-13.2939],look:[5.8446,5.503,-12.7843],seat:!0,step:.423},{point:[1.2075,5.503,-13.6529],look:[1.771,5.503,-13.9879],seat:!0,step:.423},{point:[1.4175,5.503,-14.6255],look:[1.771,5.503,-13.9879],seat:!0,step:.423},{point:[2.3688,5.503,-14.4976],look:[1.771,5.503,-13.9879],seat:!0,step:.423},{point:[-27.626,5.503,-19],look:[-27.816,5.503,-20],seat:!0,step:.44},{point:[-26.369,5.503,-19],look:[-26.559,5.503,-20],seat:!0,step:.44},{point:[20.01,5.503,-18],look:[19.82,5.503,-19],seat:!0,step:.44},{point:[20.631,5.503,-18],look:[20.441,5.503,-19],seat:!0,step:.44},{point:[-28.3968,5.503,-20.9459],look:[-29.3478,5.503,-20.6367],seat:!0,step:.468},{point:[-28.2705,5.503,-22.137],look:[-29.1355,5.503,-22.6388],seat:!0,step:.468},{point:[-12.2852,5.503,-18.8701],look:[-11.8549,5.503,-19.7727],seat:!0,step:.468},{point:[-5.5577,5.503,-18.0088],look:[-5.1991,5.503,-17.0753],seat:!0,step:.468},{point:[9.9179,5.503,-15.2652],look:[8.9939,5.503,-15.6476],seat:!0,step:.468},{point:[10.4831,5.503,-15.8006],look:[10.1512,5.503,-16.7439],seat:!0,step:.468},{point:[30.0325,5.503,-3.0615],look:[29.699,5.503,-2.1188],seat:!0,step:.468},{point:[39.508,5.503,16.035],look:[39.0537,5.503,15.1441],seat:!0,step:.468},{point:[40.3902,5.503,15.9895],look:[40.7504,5.503,15.0566],seat:!0,step:.468},{point:[-2.4452,5.503,14.9252],look:[-3.4449,5.503,14.9518],seat:!0,step:.468},{point:[-21,5.503,-21],look:[-19.91,5.503,-20.68]},{point:[-19.91,5.503,-20.68],look:[-21,5.503,-21]},{point:[-1,5.503,-20],look:[.09,5.503,-19.68]},{point:[.09,5.503,-19.68],look:[-1,5.503,-20]},{point:[7,5.503,-17],look:[8.09,5.503,-16.68]},{point:[8.09,5.503,-16.68],look:[7,5.503,-17]},{point:[17,5.503,-14],look:[18.09,5.503,-13.68]},{point:[18.09,5.503,-13.68],look:[17,5.503,-14]},{point:[25,5.503,-4],look:[26.09,5.503,-3.68]},{point:[26.09,5.503,-3.68],look:[25,5.503,-4]},{point:[38,5.503,14],look:[39.09,5.503,14.32]},{point:[39.09,5.503,14.32],look:[38,5.503,14]},{point:[5,5.503,16],look:[6.09,5.503,16.32]},{point:[6.09,5.503,16.32],look:[5,5.503,16]},{point:[0,5.503,20],look:[1.09,5.503,20.32]},{point:[1.09,5.503,20.32],look:[0,5.503,20]},{point:[-8,5.503,-5],look:[-6.91,5.503,-4.68]},{point:[-6.91,5.503,-4.68],look:[-8,5.503,-5]},{point:[-23,5.503,-26],look:[-21.91,5.503,-25.68]},{point:[-21.91,5.503,-25.68],look:[-23,5.503,-26]},{pts:[[-25.9327,5.503,-23.9426],[-11.9144,5.503,-22.9411],[-6.6667,5.503,-22.2851]],speed:.975,offset:1.803},{pts:[[4.4291,5.503,-21.3801],[11.1915,5.503,-20.9254],[17.9518,5.503,-18.5156]],speed:1.125,offset:.97},{pts:[[-25.9776,5.503,-23.3142],[-11.9715,5.503,-22.3137],[-6.65,5.503,-21.6485]],speed:1.347,offset:1.669},{pts:[[3.7453,5.503,-20.7978],[11.0638,5.503,-20.3085],[17.92,5.503,-17.8614]],speed:1.015,offset:.63},{pts:[[-.7793,5.503,-20.4703],[10.9362,5.503,-19.6915],[24.8941,5.503,-14.7034]],speed:1.349,offset:.935},{pts:[[.605,5.503,-19.7488],[10.8085,5.503,-19.0746],[20.9502,5.503,-15.4455]],speed:1.199,offset:.042},{pts:[[34.5044,5.503,3.91],[31.0797,5.503,-9.7853],[28.076,5.503,-23.802]],speed:1.187,offset:1.013},{pts:[[35.6119,5.503,21.5021],[36.055,5.503,15],[35.49,5.503,9.9266]],speed:1.206,offset:1.699},{pts:[[35.1531,5.503,3.91],[31.6932,5.503,-9.9284],[28.692,5.503,-23.934]],speed:1.293,offset:.262},{pts:[[36.2412,5.503,21.3081],[36.685,5.503,15],[35.6911,5.503,6.0618],[35.49,5.503,5.2574]],speed:.901,offset:1.285},{pts:[[36.8718,5.503,21.1138],[37.315,5.503,15],[36.3089,5.503,5.9382],[32.3068,5.503,-10.0716],[29.308,5.503,-24.066]],speed:1.169,offset:1.162},{pts:[[37.7819,5.503,13.5285],[36.9266,5.503,5.8147],[32.9203,5.503,-10.2147],[29.924,5.503,-24.198]],speed:.944,offset:.477},{pts:[[3.055,5.503,28],[3.0561,5.503,18.3253]],speed:1.325,offset:1.79},{pts:[[3.0043,5.503,15.6671],[2.1548,5.503,9.4226],[2.09,5.503,9.3475]],speed:1.218,offset:1.52},{pts:[[3.685,5.503,28],[3.6854,5.503,18.0175]],speed:1.194,offset:.407},{pts:[[3.68,5.503,15.9776],[2.7183,5.503,9.1409],[2.09,5.503,8.4093]],speed:1.304,offset:.426},{pts:[[4.315,5.503,28],[4.3146,5.503,15.9834],[3.2817,5.503,8.8591],[2.09,5.503,7.4662]],speed:1.211,offset:.32},{pts:[[4.945,5.503,28],[4.9438,5.503,16.5168]],speed:1.331,offset:.154}],[{point:[-21.3196,9.94,-28.6323],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-21.9916,9.94,-28.6323],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-20.6116,9.94,-28.6323],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-19.9756,9.94,-24.5615],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-22.7467,9.94,-24.7236],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-21.3196,9.94,-24.5615],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-22.9905,9.94,-26.2743],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-22.9905,9.94,-25.6024],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-19.3136,9.94,-24.5615],look:[-21.1,9.94,-26.6],seat:!0,step:.76},{point:[-16.14,9.94,-26.2743],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-13.7611,9.94,-24.5615],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-15.141,9.94,-24.5615],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-13.125,9.94,-24.5615],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-16.14,9.94,-27.5914],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-16.14,9.94,-26.9194],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-14.469,9.94,-28.6323],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-15.8963,9.94,-28.4702],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-13.125,9.94,-28.6323],look:[-14,9.94,-26.6],seat:!0,step:.76},{point:[-21,9.94,-26.6],look:[-21,9.94,-24],coat:!0},{point:[-14,9.94,-26.6],look:[-14,9.94,-24],coat:!0},{point:[-33.626,9.94,-38],look:[-33.816,9.94,-39],seat:!0,step:.44},{point:[-20.626,9.94,-58.6],look:[-20.816,9.94,-59.6],seat:!0,step:.44},{point:[-19.99,9.94,-58.6],look:[-20.18,9.94,-59.6],seat:!0,step:.44},{point:[-9.626,9.94,-58],look:[-9.816,9.94,-59],seat:!0,step:.44},{point:[-8.99,9.94,-58],look:[-9.18,9.94,-59],seat:!0,step:.44},{point:[-8.369,9.94,-58],look:[-8.559,9.94,-59],seat:!0,step:.44},{point:[5.474,9.94,-80],look:[5.284,9.94,-81],seat:!0,step:.44},{point:[6.11,9.94,-80],look:[5.92,9.94,-81],seat:!0,step:.44},{point:[6.731,9.94,-80],look:[6.541,9.94,-81],seat:!0,step:.44},{point:[15.374,9.94,-95],look:[15.184,9.94,-96],seat:!0,step:.44},{point:[16.01,9.94,-95],look:[15.82,9.94,-96],seat:!0,step:.44},{point:[16.631,9.94,-95],look:[16.441,9.94,-96],seat:!0,step:.44},{point:[28.01,9.94,-73],look:[27.82,9.94,-74],seat:!0,step:.44},{point:[28.631,9.94,-73],look:[28.441,9.94,-74],seat:!0,step:.44},{point:[27.374,9.94,-56],look:[27.184,9.94,-57],seat:!0,step:.44},{point:[28.01,9.94,-56],look:[27.82,9.94,-57],seat:!0,step:.44},{point:[27.374,9.94,-34],look:[27.184,9.94,-35],seat:!0,step:.44},{point:[28.01,9.94,-34],look:[27.82,9.94,-35],seat:!0,step:.44},{point:[28.631,9.94,-34],look:[28.441,9.94,-35],seat:!0,step:.44},{point:[35.374,9.94,-13],look:[35.184,9.94,-14],seat:!0,step:.44},{point:[-29.1098,9.94,-24.7896],look:[-28.441,9.94,-25.5331],seat:!0,step:.468},{point:[-34.6029,9.94,-40.7737],look:[-34.524,9.94,-39.7768],seat:!0,step:.468},{point:[-35.5483,9.94,-41.1092],look:[-36.238,9.94,-40.385],seat:!0,step:.468},{point:[-23.8422,9.94,-57.7813],look:[-24.6196,9.94,-58.4102],seat:!0,step:.468},{point:[-2.6713,9.94,-58.2756],look:[-1.6799,9.94,-58.4066],seat:!0,step:.468},{point:[3.4182,9.94,-71.9227],look:[2.8308,9.94,-71.1134],seat:!0,step:.468},{point:[2.876,9.94,-72.8631],look:[1.8813,9.94,-72.7603],seat:!0,step:.468},{point:[3.7785,9.94,-86.1913],look:[3.5958,9.94,-87.1745],seat:!0,step:.468},{point:[9.1784,9.94,-95.4357],look:[10.0173,9.94,-94.8915],seat:!0,step:.468},{point:[25.0612,9.94,-93.5778],look:[24.089,9.94,-93.3438],seat:!0,step:.468},{point:[25.2665,9.94,-94.6818],look:[24.4433,9.94,-95.2496],seat:!0,step:.468},{point:[34.319,9.94,-79.6736],look:[34.8185,9.94,-80.5399],seat:!0,step:.468},{point:[33.2501,9.94,-67.1207],look:[33.5347,9.94,-66.1621],seat:!0,step:.468},{point:[31.4363,9.94,-56.6411],look:[30.5451,9.94,-57.0946],seat:!0,step:.468},{point:[32.193,9.94,-57.2532],look:[31.9358,9.94,-58.2196],seat:!0,step:.468},{point:[27.8998,9.94,-41.2193],look:[28.8422,9.94,-41.5537],seat:!0,step:.468},{point:[28.4929,9.94,-15.8591],look:[28.0868,9.94,-14.9453],seat:!0,step:.468},{point:[-10.3624,9.94,-20.6733],look:[-10.7457,9.94,-21.597],seat:!0,step:.468},{point:[-9.5916,9.94,-20.6528],look:[-9.1596,9.94,-21.5547],seat:!0,step:.468},{point:[34.5816,9.94,-49.7665],look:[35.5154,9.94,-49.4088],seat:!0,step:.468},{point:[25.5916,9.94,-61.8995],look:[25.8999,9.94,-62.8507],seat:!0,step:.468},{point:[26.1644,9.94,-61.3833],look:[27.0786,9.94,-61.7886],seat:!0,step:.468},{point:[25.8702,9.94,-65.9516],look:[26.348,9.94,-65.0731],seat:!0,step:.468},{point:[25.6244,9.94,-80.7606],look:[24.6583,9.94,-81.0188],seat:!0,step:.468},{point:[7.9467,9.94,-61.0811],look:[8.7989,9.94,-61.6042],seat:!0,step:.468},{point:[8.0646,9.94,-60.1829],look:[9.023,9.94,-59.8975],seat:!0,step:.468},{point:[-6.4472,9.94,-53.8325],look:[-6.6544,9.94,-52.8542],seat:!0,step:.468},{point:[-13.5414,9.94,-59.8864],look:[-14.1084,9.94,-60.7101],seat:!0,step:.468},{point:[-32,9.94,-21],look:[-30.91,9.94,-20.68]},{point:[-30.91,9.94,-20.68],look:[-32,9.94,-21]},{point:[-26,9.94,-26],look:[-24.91,9.94,-25.68]},{point:[-24.91,9.94,-25.68],look:[-26,9.94,-26]},{point:[-27,9.94,-18],look:[-25.91,9.94,-17.68]},{point:[-25.91,9.94,-17.68],look:[-27,9.94,-18]},{point:[-14,9.94,-21],look:[-12.91,9.94,-20.68]},{point:[-12.91,9.94,-20.68],look:[-14,9.94,-21]},{point:[-9,9.94,-24],look:[-7.91,9.94,-23.68]},{point:[-7.91,9.94,-23.68],look:[-9,9.94,-24]},{point:[-6,9.94,-26],look:[-4.91,9.94,-25.68]},{point:[-4.91,9.94,-25.68],look:[-6,9.94,-26]},{point:[25,9.94,-24],look:[26.09,9.94,-23.68]},{point:[26.09,9.94,-23.68],look:[25,9.94,-24]},{point:[-36,9.94,-47],look:[-34.91,9.94,-46.68]},{point:[-34.91,9.94,-46.68],look:[-36,9.94,-47]},{point:[-20,9.94,-55],look:[-18.91,9.94,-54.68]},{point:[-18.91,9.94,-54.68],look:[-20,9.94,-55]},{point:[-3,9.94,-60],look:[-1.91,9.94,-59.68]},{point:[-1.91,9.94,-59.68],look:[-3,9.94,-60]},{point:[30,9.94,-44],look:[31.09,9.94,-43.68]},{point:[31.09,9.94,-43.68],look:[30,9.94,-44]},{point:[25,9.94,-58],look:[26.09,9.94,-57.68]},{point:[26.09,9.94,-57.68],look:[25,9.94,-58]},{point:[28,9.94,-68],look:[29.09,9.94,-67.68]},{point:[29.09,9.94,-67.68],look:[28,9.94,-68]},{point:[29,9.94,-79],look:[30.09,9.94,-78.68]},{point:[30.09,9.94,-78.68],look:[29,9.94,-79]},{point:[11,9.94,-90],look:[12.09,9.94,-89.68]},{point:[12.09,9.94,-89.68],look:[11,9.94,-90]},{point:[23,9.94,-91],look:[24.09,9.94,-90.68]},{point:[24.09,9.94,-90.68],look:[23,9.94,-91]},{point:[34,9.94,-4],look:[35.09,9.94,-3.68]},{point:[35.09,9.94,-3.68],look:[34,9.94,-4]},{pts:[[-21.1769,9.94,-59.4],[-20.3878,9.94,-59.8618],[-12.2292,9.94,-61.9168],[-.7063,9.94,-64.6278],[3.0875,9.94,-79.2457],[4.1941,9.94,-83.2516]],speed:1.057,offset:.189},{pts:[[5.0638,9.94,-86.3997],[6.1952,9.94,-90.4953],[11.8896,9.94,-92.9385],[24.3318,9.94,-92.8848],[28.9168,9.94,-86.2292],[29.4175,9.94,-79.3091]],speed:1.241,offset:1.097},{pts:[[-38.315,9.94,-22],[-38.3089,9.94,-42.0618],[-32.2163,9.94,-52.229],[-24.5669,9.94,-56.6959]],speed:1.058,offset:.018},{pts:[[-19.6794,9.94,-59.4],[-12.0764,9.94,-61.3056],[-.2354,9.94,-64.2093],[3.6958,9.94,-79.0819],[4.02,9.94,-80.2653]],speed:1.129,offset:1.853},{pts:[[4.8151,9.94,-80.8],[7.2683,9.94,-89.8349],[12.0368,9.94,-91.6872],[23.8894,9.94,-91.7051],[24.2356,9.94,-91.1791]],speed:1.296,offset:1.391},{pts:[[-37.055,9.94,-22],[-37.0734,9.94,-41.8147],[-31.3511,9.94,-51.313],[-23.8088,9.94,-55.6982]],speed:1.118,offset:1.275},{pts:[[31.0964,9.94,-43.1602],[30.9436,9.94,-39.949],[29.9435,9.94,-24.0539],[32.9334,9.94,-5.1474]],speed:1.146,offset:.713},{pts:[[27.924,9.94,-90.198],[30.287,9.94,-79.1611]],speed:.974,offset:1.074},{pts:[[29.8454,9.94,-78.2212],[30.312,9.94,-76.043],[31.315,9.94,-61],[31.1329,9.94,-57.1743]],speed:.923,offset:.515},{pts:[[29.8944,9.94,-33.2764],[29.3145,9.94,-24.018],[30.2136,9.94,-18.3266]],speed:1.182,offset:1.654},{pts:[[29.9313,9.94,-72.3063],[30.685,9.94,-61],[29.8995,9.94,-44.5101]],speed:1.299,offset:.576},{pts:[[29.7793,9.94,-55.2159],[29.0564,9.94,-40.051],[28.7304,9.94,-34.8]],speed:.909,offset:1.776},{pts:[[-38.6162,9.94,-34.8636],[-29.3034,9.94,-30.6386],[-27.5774,9.94,-22.8452],[-14.3442,9.94,-21.3892]],speed:.935,offset:.318},{pts:[[-38.8721,9.94,-34.2879],[-29.7678,9.94,-30.2129],[-28.5006,9.94,-24.9475]],speed:1.163,offset:1.587},{pts:[[-28.1422,9.94,-23.4581],[-27.8591,9.94,-22.2817],[-14.4798,9.94,-20.7999]],speed:1.331,offset:1.633},{pts:[[-28.4144,9.94,-22.7734],[-28.1409,9.94,-21.7183],[-11.4672,9.94,-19.8599]],speed:1.343,offset:.302},{pts:[[-28.7608,9.94,-22.3753],[-28.4226,9.94,-21.1548],[-11.3597,9.94,-19.2417]],speed:.988,offset:1.515},{pts:[[8.5511,9.94,-59.9429],[14.3336,9.94,-59.9394]],speed:1.347,offset:1.176},{pts:[[8.1461,9.94,-59.3144],[22.0467,9.94,-59.3115],[24.5016,9.94,-57.8519]],speed:.904,offset:1.582},{pts:[[1.0518,9.94,-57.6893],[7.015,9.94,-58.6854],[21.9533,9.94,-58.6885],[25.92,9.94,-56.2859]],speed:1.322,offset:1.746},{pts:[[1.1554,9.94,-57.0679],[7.0449,9.94,-58.0561],[21.8598,9.94,-58.0655],[25.929,9.94,-55.551]],speed:1.207,offset:1.666},{pts:[[11.2064,9.94,-90.477],[13.6608,9.94,-92.882],[22.198,9.94,-92.924],[28.4226,9.94,-89.8452]],speed:1.021,offset:.298},{pts:[[3.0734,9.94,-76.1853],[4.1397,9.94,-81.391],[8.2686,9.94,-87.5984],[10.5188,9.94,-89.8033]],speed:1.119,offset:1.214},{pts:[[11.5163,9.94,-89.9401],[13.8869,9.94,-92.294],[22.066,9.94,-92.308],[28.1409,9.94,-89.2817]],speed:1.001,offset:1.675},{pts:[[4.6466,9.94,-80.8],[4.7132,9.94,-81.1303],[8.7562,9.94,-87.1995],[11.0561,9.94,-89.4832]],speed:1.228,offset:.662},{pts:[[12.4622,9.94,-90.0429],[14.1131,9.94,-91.706],[21.934,9.94,-91.692],[22.6159,9.94,-91.3498]],speed:.941,offset:1.502},{pts:[[5.988,9.94,-80.8],[9.7314,9.94,-86.4016],[14.3392,9.94,-91.118],[21.802,9.94,-91.076],[22.594,9.94,-90.6754]],speed:1.109,offset:.478},{pts:[[-32,9.94,-31.945],[-4,9.94,-31.945]],speed:1.124,offset:1.474},{pts:[[-32,9.94,-31.315],[-4,9.94,-31.315]],speed:1.133,offset:.825},{pts:[[-32,9.94,-30.685],[-4,9.94,-30.685]],speed:1.232,offset:1.104},{pts:[[-32,9.94,-30.055],[-4,9.94,-30.055]],speed:1.039,offset:1.571}],[{point:[-21.99,14.24,-28],look:[-22.18,14.24,-29],seat:!0,step:.44},{point:[-21.369,14.24,-28],look:[-21.559,14.24,-29],seat:!0,step:.44},{point:[-.626,14.24,-25],look:[-.816,14.24,-26],seat:!0,step:.44},{point:[.631,14.24,-25],look:[.441,14.24,-26],seat:!0,step:.44},{point:[15.374,14.24,-25],look:[15.184,14.24,-26],seat:!0,step:.44},{point:[16.631,14.24,-25],look:[16.441,14.24,-26],seat:!0,step:.44},{point:[-29.9462,14.24,-26.2727],look:[-30.7391,14.24,-25.6634],seat:!0,step:.468},{point:[-16.881,14.24,-28.1413],look:[-16.7773,14.24,-29.1359],seat:!0,step:.468},{point:[6.6206,14.24,-25.2745],look:[7.2707,14.24,-24.5147],seat:!0,step:.468},{point:[5.874,14.24,-25.0536],look:[5.7421,14.24,-24.0624],seat:!0,step:.468},{point:[25.8724,14.24,-25.0581],look:[24.8737,14.24,-25.1096],seat:!0,step:.468},{point:[-26,14.24,-30],look:[-24.91,14.24,-29.68]},{point:[-24.91,14.24,-29.68],look:[-26,14.24,-30]},{point:[-12,14.24,-28],look:[-10.91,14.24,-27.68]},{point:[-10.91,14.24,-27.68],look:[-12,14.24,-28]},{point:[4,14.24,-30],look:[5.09,14.24,-29.68]},{point:[5.09,14.24,-29.68],look:[4,14.24,-30]},{point:[20,14.24,-27],look:[21.09,14.24,-26.68]},{point:[21.09,14.24,-26.68],look:[20,14.24,-27]},{point:[13,14.24,-20],look:[14.09,14.24,-19.68]},{point:[14.09,14.24,-19.68],look:[13,14.24,-20]},{pts:[[-32,14.24,-31.945],[24,14.24,-31.945]],speed:1.044,offset:1.665},{pts:[[-32,14.24,-31.315],[24,14.24,-31.315]],speed:1.164,offset:.056},{pts:[[-1.394,14.24,-24.19],[.1402,14.24,-23.9345],[8.0754,14.24,-22.942],[25.0555,14.24,-21.9434]],speed:1.087,offset:.411},{pts:[[-15.6826,14.24,-25.9425],[-11.906,14.24,-25.9403],[-1.8891,14.24,-24.2724]],speed:.922,offset:.923},{pts:[[-16.9083,14.24,-25.3144],[-11.9687,14.24,-25.3134],[.0467,14.24,-23.3115],[8.0251,14.24,-22.314],[25.0185,14.24,-21.3145]],speed:1.163,offset:1.064},{pts:[[-27,14.24,-25.315],[-20,14.24,-25.315],[-17.0925,14.24,-25.3144]],speed:1.155,offset:1.588}]],benches:[[13,.549,56],[22,.549,55],[30,.549,7],[-25,.549,-26],[-27,5.503,-19],[20,5.503,-18],[-33,9.94,-38],[-20,9.94,-58.6],[-9,9.94,-58],[6.1,9.94,-80],[16,9.94,-95],[28,9.94,-73],[28,9.94,-56],[28,9.94,-34],[36,9.94,-13],[-22,14.24,-28],[0,14.24,-25],[16,14.24,-25]],lights:[[-33,15.7,-49],[-22,15.7,-58],[-5,15.7,-58],[5,15.7,-72],[19,15.7,-92],[29,15.7,-83],[30,15.7,-65],[30,15.7,-49],[16,8.6,52],[22,8.6,41],[15,8.6,30],[12,8.6,19],[17,8.6,10],[-24,19.7,-24],[-8,19.7,-24],[6,19.7,-24],[21,19.7,-24]],tables:[[1.80115,12.911950000000001,.5492,"Table 117"],[-6.734,-30.7133,5.4962,"VMMWT4R39 01"],[-3.8463000000000003,-30.733600000000003,5.4962,"VMMWT4R39 01"],[2.0417,-30.733600000000003,5.4962,"VMMWT4R39 01"],[-.846,-30.7133,5.4962,"VMMWT4R39 01"],[4.7919,-30.7133,5.4962,"VMMWT4R39 01"],[7.6796,-30.733600000000003,5.4962,"VMMWT4R39 01"],[7.6796,-24.9452,5.4962,"VMMWT4R39 01"],[4.7919,-24.9249,5.4962,"VMMWT4R39 01"],[-.846,-24.9249,5.4962,"VMMWT4R39 01"],[2.0417,-24.9452,5.4962,"VMMWT4R39 01"],[-3.8463000000000003,-24.9452,5.4962,"VMMWT4R39 01"],[-6.734,-24.9249,5.4962,"VMMWT4R39 01"],[-2.4939999999999998,-15.43,5.4962,"VMMWT4R39 01"],[.30775,-.73685,5.5004,"Table 117"],[4.60815,6.345549999999999,5.5004,"Table 117"],[6.8507,14.0959,5.5004,"Table 117"],[20.0576,-9.014700000000001,5.4962,"VMMWT4R39 01"],[15.075,-10.0795,5.4962,"VMMWT4R39 01"],[10.555499999999999,-11.2564,5.4962,"VMMWT4R39 01"],[5.8446,-12.7843,5.4962,"VMMWT4R39 01"],[1.771,-13.9879,5.4962,"VMMWT4R39 01"]]};function Bu(i,e,t,n,s){let r=new Ht,o=new Ht,a=Dn.map(()=>[]),c=12290914,l=13744801,h=4540746,u=8608323,d=(P,N,F,k,X,K,G)=>r.box(P,N+X,F,k,X,K,G);function m(P,N,F,k=1){d(P,N,F,.43,.4,.38,h),d(P,N+.4,F,.53,.085,.49,l),d(P,N+.41,F+k*.22,.49,.44,.056,l)}function g(P,N,F,k=1.52){d(P,N+.7,F,k,.07,.78,c);for(let X of[-1,1])d(P+k*.38*X,N,F,.065,.7,.58,h),m(P,N,F+X*.63,X)}function x(P,N,F){d(P,N,F,3.2,.25,.49,p);for(let k=-2;k<=2;k++)d(P+k*.635,N+.24,F,.57,.19,.56,5205869),d(P+k*.635,N+.34,F+.24,.57,.49,.065,6653574)}let p=4936018;if(!fe){let P=new Ht;for(let[F,k,X,K]of[[55.8,8,.08,.072],[49.5,6,5.84,.43]])for(let G=0;G<k;G++){let B=F+G*.948,J=X+(k-1-G)*K;P.box(-29.65,J,B,18,J-(X>2?3.32:0),.953,7555389);for(let ne=-12;ne<=12;ne++){if(Math.abs(ne)===5)continue;let ge=-29.65+ne*.682;P.box(ge,J+.39,B,.49,.37,.39,6503731),P.box(ge,J+.49,B,.58,.105,.523,10503223),P.box(ge,J+.91,B-.228,.57,.46,.104,9585468)}}P.box(-29.65,.93,68,13.7,.9,7.9,10052165),P.box(-29.65,9.4,71,13.7,8.48,.16,5449513);for(let F=0;F<38;F++)P.box(-36.2+F*.35,9.4,70.89,.15,8.44,.19,7219246);let N=P.finish(i,"Auditorium seating study",fn);N.material=Ti(new Et({vertexColors:!0,side:at}),"inside",t),N.rotation.y=.7396,N.position.set(5.42,0,-34.1)}let f=[];if(fe){for(let[J,ne]of Rr.cast.entries())for(let ge of ne)a[J].push(ge.pts?Ds(ge.pts,ge.speed,ge.offset):ge);for(let J of Rr.benches)x(...J);let P=document.createElement("canvas");P.width=1536,P.height=200;let N=P.getContext("2d");N.fillStyle="#0e3034",N.fillRect(0,0,1536,200),N.fillStyle="#b4cf68",N.fillRect(0,0,12,200),N.fillStyle="#4d7170",N.fillRect(785,45,3,110),N.fillStyle="#eaf3ef",N.lineWidth=13,N.lineCap="round";let F=(J,ne)=>{N.strokeStyle="#b4cf68",N.beginPath(),N.moveTo(J-30,ne+2),N.lineTo(J,ne-30),N.lineTo(J+30,ne+2),N.moveTo(J,ne-30),N.lineTo(J,ne+39),N.stroke()};F(104,99),F(917,99),N.font='500 81px "Helvetica Neue",sans-serif',N.fillText("Departures",191,128),N.fillText("Platforms",1002,128);let k=new Fn(P);k.colorSpace=Xt,k.anisotropy=4;let X=new ni({map:k,toneMapped:!1}),K=28.7,G=13.63,B=-53.635;for(let J of[24.91,32.49])d(J,9.94,B,.13,4.26,.13,3557191),d(J,9.94,B,.28,.12,.28,5594978);d(K,13.078,B,7.68,1.12,.208,1190960);for(let J of[-1,1]){let ne=new je(new cn(7.42,.966),X);ne.position.set(K,G,B+J*.115),ne.rotation.y=J>0?0:Math.PI,i.add(ne)}o.box(K,13.076,B,7.39,.027,.124,16768942);for(let[J,ne,ge,Se]of Rr.tables){let Y=ge+(Se.startsWith("Table")?.5:.75);for(let ee of[-.26,.22])d(J+ee,Y,ne,.157,.015,.157,15262668),d(J+ee,Y+.015,ne,.091,.088,.091,15919831),d(J+ee,Y+.104,ne,.073,.004,.073,6371623);d(J,Y,ne-.17,.101,.187,.101,3696746)}for(let J=0;J<3;J++){let ne=new xr(16763013,0,17,1.8);ne.layers.enable(1),i.add(ne),f.push(ne)}o.box(-16,13.81,-26,7,.07,.14,16773070)}else for(let P=0;P<16;P++){let N=P===0?0:P+1,F=Dn[N][3]+.014,k=a[N];if(P>=7&&P<15){let K=r.p,G=K.length;for(let B=-3;B<=3;B++)for(let J of[-1,1]){let ne=B*2.72,ge=J*5.16;g(ne,F,ge,2.46),d(ne,F+.88,ge,.73,.38,.08,h),d(ne,F+.77,ge,.06,.14,.16,h),d(ne+.67,F+.78,ge+.16,.31,.02,.35,14605522)}for(let B of[-6,-3,3,6])d(B,F,1.64,2.6,.97,.56,u);for(let B=G;B<K.length;B+=3){let J=K[B],ne=K[B+2];K[B]=J*.739+ne*.674,K[B+2]=-J*.674+ne*.739}}if(P===0&&Zt(a[1],[-2,3.7,6.5],[-1,3.7,6.6]),P===4)for(let K of[-6,-2,2,6])g(K,F,4);if((P<5||P>=7&&P<15)&&(Zt(k,[-4.5,F,-1.6],[-3.6,F,-1.3]),k.push(Ds([[-8,F,.25],[4,F,.25]],1.03,.25+P*.13)),Zt(k,[.5,F,-6],[1.56,F,-6.23])),P>=7&&P<15){k.length=0,Zt(k,[1.2,F,-.7],[1.84,F,-1.6]),k.push(Ds([[-7.4,F,6.74],[7.4,F,-6.74]],.98,.21+P*.17));for(let K of[-5.44,0,5.44])for(let G of[-4.53,4.53]){let B=K*.739+G*.674,J=-K*.674+G*.739;k.push({point:[B,F,J],look:[B+Math.sign(G)*.674,F,J+Math.sign(G)*.739],seat:!0,step:.3})}}if((P===1||P===2)&&(k.length=0,Zt(k,[-11,F,0],[-11.3,F,.87]),Zt(k,[2.2,F,-8],[3.2,F,-8.35])),P===3&&(k.length=0,Zt(k,[-4.7,F,6],[-4,F,6.48])),P===4&&Zt(k,[-6,F,1],[-6.2,F,2]),(P===5||P===6)&&Zt(k,[3.6,F,3],[4.5,F,3.65]),P===15)continue;let X=Dn[N+1][3]-.94;if(!(P===0||P===1||P===2||P===3||P===5||P===6))for(let K=-8;K<=8;K+=4)for(let G=-8;G<=8;G+=4){if((P===1||P===3)&&K+G<0)continue;let B=.739*K+.674*G,J=-.674*K+.739*G;o.box(B,X,J,1.85,.064,.085,16775642)}}let T=r.finish(i,"Loose furniture",fn),w=Ti(new Et({vertexColors:!0,side:at,roughness:.76}),"inside",t);T.material=w,T.castShadow=!0;let y=o.finish(i,"Ceiling lights",fn);y.material=new Et({color:16768943,emissive:16763272});let R=fe?[...Rr.lights,[-1,8.53,-27],[-17,13.55,-26],[17,7.2,33],[-3,4.8,-15],[22,4.8,-10],[9,10.4,0]].map(P=>new z(...P)):[],E=new z,A=fe?a.flat():null,D=fe?A.filter((P,N)=>N%4===0):null,M=fe?A.filter((P,N)=>N%2===0):null,v=Na(e,fe?A.length:32,!!n,s),U=-1;return{select:P=>{U=P},light(){y.material.emissiveIntensity=.13+5.2*_t.value},move(P,N,F,k,X){if(fe&&X){let K=kn.smoothstep(F.lens||0,.28,.94);E.lerpVectors(F.target,k.position,.48);let G=R.filter(B=>B.y<s.constant).sort((B,J)=>B.distanceToSquared(E)-J.distanceToSquared(E));f.forEach((B,J)=>{G[J]&&B.position.copy(G[J]),B.intensity=G[J]?K*(1.65+29*_t.value):0})}v(P,N?fe?F.span>210?D:F.span>107?M:A:a[Math.max(0,U)]||[]:[],fe?k:null)}}}var it=z;async function ng(){let{parts:i,packed:e}=window.study;delete window.study;let t=atob(e),n=new Uint8Array(t.length);for(let o=0;o<n.length;o++)n[o]=t.charCodeAt(o);let s=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=0;return i.map(([o,a,c])=>{let l=new Int16Array(s,r,3*a);r=r+6*a+3&-4;let h=a<65536?Uint16Array:Uint32Array,u=new h(s,r,3*c);r=r+u.byteLength+3&-4;for(let g=3;g<l.length;g++)l[g]+=l[g-3];for(let g=1;g<u.length;g++)u[g]+=u[g-1];let d=o>=1e3?82:fe?270:410,m=new nt;return m.setAttribute("position",new ot(Float32Array.from(l,g=>g/d),3)),m.setIndex(new ot(u,1)),([1006,1080,1206,1214,1228,1100].includes(o)||(fe?[17,23,24,31,32,220,221,222,34,35,40,1046]:[16,20,54,210,211]).includes(o))&&m.computeVertexNormals(),[o,m]})}function ig(i){let e=i.index.array,t=i.attributes.position,n=Int32Array.from({length:t.count},(c,l)=>l),s=c=>{for(;n[c]!==c;)n[c]=n[n[c]],c=n[c];return c};for(let c=0;c<e.length;c+=3){let l=s(e[c]);n[s(e[c+1])]=l,n[s(e[c+2])]=l}let r=new Map;for(let c=0;c<e.length;c+=3){let l=s(e[c]);r.has(l)||r.set(l,[]),r.get(l).push(e[c],e[c+1],e[c+2])}let o=[],a=[];for(let c of r.values()){let l=new ln,h=new it;for(let d of c)l.expandByPoint(h.fromBufferAttribute(t,d));if(!fe&&(l.max.y<.28||l.min.x>250||l.max.x<-250||l.max.z<-238||l.min.z>244))continue;if(!fe&&l.distanceToPoint(new it)>126||l.max.y<4){a.push(...c);continue}let u=new nt().setAttribute("position",t).setIndex(c);u.boundingBox=l,o.push(u)}if(fe){let c=o.filter(l=>l.boundingBox.min.y<.18&&l.boundingBox.max.y>2);for(let l=o.length-1;l>=0;l--){let h=o[l],u=h.boundingBox;if(u.min.y<.18)continue;let d=u.getCenter(new it),m=c.find(g=>{let x=g.boundingBox;return d.x>x.min.x-.5&&d.x<x.max.x+.5&&d.z>x.min.z-.5&&d.z<x.max.z+.5});if(m){let g=[...m.index.array,...h.index.array];m.setIndex(g),m.boundingBox.union(u),o.splice(l,1)}}}if(a.length){let c=new nt().setAttribute("position",t).setIndex(a);c.boundingBox=new ln(new it(-270,-8,-270),new it(270,0,270)),o.push(c)}return o}async function Ou(i,e,t){let n=new Aa({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.shadowMap.enabled=!0,n.shadowMap.type=Co,n.shadowMap.autoUpdate=!1,n.toneMapping=Fo,n.toneMappingExposure=1.135;let s=Fu(n),r=new Kt(new it(0,-1,0),100);n.localClippingEnabled=!0;let o=new Nn,a=new Ft(44,1,.14,1150),c=new ii(-70,70,45,-45,.5,1150),l=c,h=new bs(16772567,2.34);h.target.position.set(0,7,0),o.add(h,h.target),h.castShadow=!0;let u=h.shadow.camera;Object.assign(u,{left:-174,right:174,top:174,bottom:-174,near:.5,far:710}),u.updateProjectionMatrix();let d=matchMedia("(pointer:coarse)").matches,m=Math.min(n.capabilities.maxTextureSize,d?2048:4096);h.shadow.mapSize.set(m,m),h.shadow.normalBias=.012,h.shadow.bias=-39e-6*4096/m,h.shadow.radius=3.8;let g=new gr(14215679,14929072,1.38),x=new bs(15595519,.23);x.position.set(-30,45,-40),o.add(g,x);let p=new Ct;o.add(p);let f=new Ct,T=[],w={value:null};o.add(f);let y=new Ct,R=[];if(!fe)for(let[B,J,ne,ge,Se]of[["Main Library",57,-27,26,29],["Spirit Square",107,-55,22,31],["Truist Center",-8,66,202,43]]){let Y=new Ct;Y.name=B,Y.userData={x:J,z:ne,radius:Se,h:ge},f.add(Y),R.push(Y)}for(let[B,J]of await ng()){let ne=Lu(B,w),ge=[1091,1092,1230].includes(B);for(let Se of ge?ig(J):[J]){let Y=new je(Se,ne);Y.name="Rhino "+B,Y.receiveShadow=!0,Y.castShadow=!ne.transparent&&(B<1e3||ge||B===1053||B===1052),ge&&(T.push(Y),Y.frustumCulled=!1),fe&&B===23&&(Y.castShadow=!0,ne.shadowSide=Ot),fe&&B===244&&(Y.castShadow=!1),fe&&B===32&&(Y.renderOrder=1),B===24&&fe&&(Y.renderOrder=4,ne.depthWrite=!0),B===34&&fe&&(Y.renderOrder=2),B>=1200&&B<1230?(R[Math.floor((B-1200)/10)].add(Y),Y.castShadow=![1221,1224,1226,1227,1200,1213].includes(B)):B>=1100&&B<1110?(ne.clippingPlanes=[new Kt(new it(-1,0,0),224),new Kt(new it(1,0,0),326)],y.add(Y)):B>=1e3?f.add(Y):p.add(Y)}}let E=new je(new _n(fe?620:698,3.6,fe?650:698),Ti(new Et({color:fe?11974042:13025458,roughness:.89}),"stone",w));fe&&(E.position.x=-30),E.position.y=(fe?-11.46:-.317)-1.8,E.receiveShadow=!0,f.add(E);let A=new je(new _n(fe?127:88,2.2,fe?217:92),new Et({color:15197403}));A.position.set(fe?-10:9,fe?-6.22:-1.27,fe?0:16),A.receiveShadow=!0,o.add(A);let D=Uu(o,f,T,w,s,r,y,R),M=Bu(p,o,w,s,r);if(s){for(let B of["flock","traffic","people"])D.update[B].traverse(J=>J.layers.set(1));for(let B of[h,g,x])B.layers.enable(1);o.traverse(B=>{B.userData.wind&&B.layers.set(1)})}function v(B){f.visible=B,A.visible=!B,n.shadowMap.needsUpdate=!0}v(!0),p.traverse(B=>{B.isMesh&&(B.material.clippingPlanes=[r],B.material.clipShadows=!0)});let U;function P(B,J){r.constant=B,M.select(J,B),!U&&B<Ri&&(U=Nu(p,o,fe)),U?.(B),n.shadowMap.needsUpdate=!0}function N(B){pu(B,h,g,x,n),h.position.applyAxisAngle(new it(0,1,0),fe?-1.51:2.03);let J=1-kn.smoothstep(B,17.55,20.38);g.intensity*=1-.18*J,n.toneMappingExposure*=1-.065*J,Hn.value.copy(h.position).normalize(),D.light(),M.light()}let F,k,X;function K(){F=i.clientWidth,k=i.clientHeight,X=Math.min(d?1.75:2,Math.max(1.22,devicePixelRatio),Math.sqrt(29e5/(F*k))),n.setPixelRatio(X),n.setSize(F,k,!1)}function G(B,J,ne=!0,ge=!1,Se=0){fn.value=Se,D.group.visible&&(D.visibility(B)&&(n.shadowMap.needsUpdate=!0),D.move(J,h.position));let Y=B.span/2,ee=F/k,C=B.az,S=B.el,Z=B.lens>.01,re=Z?1/((1-B.lens)/568+B.lens/15.5):568;l=Z?a:c,l.position.set(Math.sin(C)*Math.cos(S),Math.sin(S),Math.cos(C)*Math.cos(S)).multiplyScalar(re).add(B.target),l.lookAt(B.target),l.near=Z?Math.max(.14,re-18-Math.max(0,B.span-28)*12):B.limit&&B.span<68?568-Math.min(567.5,Math.max(17,B.span*1.14)+Math.max(0,B.span-38)*17):.5;let oe=B.ox*2*Y*ee,de=B.oy*2*Y;if(Object.assign(l,{left:-Y*ee-oe,right:Y*ee-oe,top:Y+de,bottom:-Y+de}),Z){let Fe=l.near/re;l.projectionMatrix.makePerspective(l.left*Fe,l.right*Fe,l.top*Fe,l.bottom*Fe,l.near,l.far),l.projectionMatrixInverse.copy(l.projectionMatrix).invert()}else l.updateProjectionMatrix();M.move(J,D.update.people.visible,B,l,ne),s?s(o,l,ne||n.shadowMap.needsUpdate,ge,h):n.render(o,l)}return K(),N(15.5),{gl:n,get camera(){return l},resize:K,light:N,draw:G,scene:o,cut:P,context:v,site:D}}var V=i=>document.getElementById(i),Ba=JSON.parse(V("assets").textContent);V("assets").remove();var sg={moon:'<path d="M20.7 13.6A9.2 9.2 0 0 1 10.4 3.3 9 9 0 1 0 20.7 13.6Z"/><path d="M17 3v6m-3-3h6"/>',trees:'<path d="M9 21V12M5 16a4 4 0 0 1-1-7 5 5 0 1 1 10 0 4 4 0 0 1-1 7M17 20v-4m.6-10c2.3.7 2.5 2.9 2.4 4.1 3.7 2.7 2 6-1.1 6.5M3 21h18"/>',layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',shrink:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',minus:'<path d="M4 12h16"/>',plus:'<path d="M4 12h16M12 4v16"/>',play:'<path d="M7 4.5 19 12 7 19.5Z" fill="currentColor"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',pan:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3.4 7l8.6 5 8.6-5M12 12v10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',pin:'<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',light:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.6 1.6m12.4 12.4 1.6 1.6m0-15.6-1.6 1.6M5.8 18.2l-1.6 1.6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.83c-1 .3-1 1.17-1 2.17m0 3h.01"/>'},Gs=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+sg[i]+"</svg>";document.querySelectorAll("[data-icon]").forEach(i=>i.insertAdjacentHTML("afterbegin",Gs(i.dataset.icon)));document.querySelectorAll("button[aria-label]").forEach(i=>i.title=i.ariaLabel);var At=Math.PI/180,Ji=(i,e,t)=>Math.max(e,Math.min(t,i)),rg=new it,ci=matchMedia("(prefers-reduced-motion:reduce)").matches,Ir=()=>innerWidth<771||innerHeight<561,ks=i=>"../assets/"+Xs+"-"+(i||1)+".webp",yn=V("stage"),za=V("pins"),Xu=[],dc=[],qu=[],Ga=!1,vn=!0,ka=!ci,Dt=!1,tn=100,dn=100,vt=null,dt=-1,Va=!1,Os=!1,Ei=!0,li=null,Jt=null,mt=!0,zu=0,ku=0,Vu=0;function Nt(){let i=innerWidth/innerHeight,e=i<.81,t=vn?1:.82;return fe?{target:new it(-4,8,0),az:(e?12:52)*At,el:(e?56:31)*At,span:Math.max(192,(e?196:315)/i)*t,ox:0,oy:-.012}:{target:new it(2,30,1),az:(e?-161:-164)*At,el:(e?36:32)*At,span:Math.max(142,(e?92:162)/i)*t,ox:0,oy:-.015}}function hi(i){return{...i,target:i.target.clone()}}var Ue=Nt();function Wa(i){Va=i,V("spin").ariaPressed=String(i),V("spin").innerHTML=Gs(i?"pause":"play"),V("spin").title=V("spin").ariaLabel=i?"Pause orbit":"Start orbit"}function Vs(){Jt=null,Wa(!1),mt=!0}function $i(){let i=Ei&&dt<0&&!Dt;za.classList.toggle("fade",!i),za.inert=!i,V("toggle").ariaPressed=String(i),V("toggle").title=V("toggle").ariaLabel=i?"Hide moments":"Show moments"}function pn(i,e=980){if(Vs(),ci){Ue=hi(i);return}let t=hi(Ue);i.az=t.az+Math.atan2(Math.sin(i.az-t.az),Math.cos(i.az-t.az)),Jt={from:t,to:i,start:performance.now(),duration:e}}function og(i,e,t){Ue.limit=e.limit,Ue.detail=e.detail,Ue.lens=(i.lens||0)*(1-t)+(e.lens||0)*t;for(let n of["az","el","ox","oy"])Ue[n]=i[n]+t*(e[n]-i[n]);Ue.target.lerpVectors(i.target,e.target,t),Ue.span=Math.exp(Math.log(i.span)*(1-t)+Math.log(e.span)*t)}function nn(){V("menu").hidden=!0,V("moments").ariaExpanded="false",V("sceneMenu").hidden=!0,V("sceneButton").ariaExpanded="false",V("tip").hidden=!0}function ag(){Wa(!1),V("lfCaption").textContent=bn[dt].title,V("enlarged").src=V("thumb").src,V("enlarged").alt=V("thumb").alt,V("lightbox").hidden=!1,V("app").inert=!0,V("closePhoto").focus()}function pc(){V("lightbox").hidden=!0,V("app").inert=!1,V(Dt?"drawing":"openPhoto").focus(),mt=!0}function uc(i){let e=bn[i],t=innerWidth/innerHeight;return{detail:i,target:new it(...e.target),limit:!0,lens:e.lens||0,az:e.az*At,el:e.el*At,span:e.span*Math.max(1,(t<.8?.86:1.27)/t),ox:Ir()?0:.078,oy:Ir()?-.058:.01}}var zs=null,Xn=!1;function mc(){let i=innerWidth/innerHeight,e=i>1,t=Xn?89.96:e?53:61,n=Xn?fe?e?90:0:-137:fe?e?64:12:-153,s=fe?e?Math.max(148,232/i):Math.max(290,141/i):e?Math.max(83,108/i):Math.max(106,69/i);return{target:fe?new it(0,7,-12):new it(1,Math.min(66,+V("level").value),2),az:n*At,el:t*At,span:s,ox:0,oy:Ir()?-.07:-.065}}function gc(){V("planView").ariaPressed=String(Xn),V("planView").textContent=Xn?"Axon":"Plan"}function Mn(i,e=!1){Dt!==i&&(Dt=i,V("cut").ariaPressed=String(i),V("slice").hidden=!i,document.body.classList.toggle("slicing",i),i?(zs=hi(Ue),Xn=!1,gc(),Lr(),pn(mc(),840)):(dn=tn=100,vt?.cut(100,-1),e&&zs&&pn(zs,760),zs=null),$i(),mt=!0)}function xc(i){let e=0;for(;e<Dn.length-1&&i>=Dn[e+1][3];)e++;return e}function Lr(){dn=+V("level").value;let i=xc(dn),[e,t,n]=Dn[i];V("levelName").textContent=e+"  \xB7  "+t,V("use").textContent=n,V("height").textContent=dn.toFixed(1)+" m",V("level").setAttribute("aria-valuetext",dn.toFixed(2)+" metres above grade, "+V("levelName").textContent),V("drawing").textContent="Drawing",V("downLevel").disabled=dn<=0,V("upLevel").disabled=dn>=Ri,Dt&&(!fe&&ci&&zs&&(Ue.target.y=Math.min(66,dn)),(tn===100||ci||!vt)&&(tn=dn,vt?.cut(tn,i)),mt=!0)}function Yu(i){let e=+V("level").value,t=[0,...Dn.map(s=>s[3]+1.9).filter(s=>s<Ri),Ri],n=i>0?t.find(s=>s>e+.012):t.reverse().find(s=>s<e-.012);V("level").value=n??(i===1?Ri:0),Lr()}V("drawing").onclick=()=>{let[i,e,,,t,n]=Dn[xc(+V("level").value)];V("lfCaption").textContent=n,V("enlarged").src="../drawings/"+Xs+"-"+t+".webp",V("enlarged").alt=n,Wa(!1),V("lightbox").hidden=!1,V("app").inert=!0,V("closePhoto").focus()};V("planView").onclick=()=>{Xn=!Xn,gc(),pn(mc(),680)};V("level").oninput=Lr;Lr();V("downLevel").onclick=()=>Yu(-1);V("upLevel").onclick=()=>Yu(1);V("cut").onclick=()=>{if(dt>=0){let i=li;Pn(!0),i&&(Ue=hi(i))}nn(),Mn(!Dt,!0)};V("endCut").onclick=()=>Mn(!1,!0);function Pr(i){if(Dt){let t=zs;Mn(!1),t&&(Ue=hi(t))}nn(),dt<0&&(li=hi(Ue)),dt=(i+bn.length)%bn.length;let e=bn[dt];V("detail").hidden=!1,document.body.classList.add("focused"),V("project").innerHTML=Gs("back")+"Overview",V("count").textContent="0"+(dt+1)+"   /   04",V("momentTitle").textContent=e.title,V("momentText").textContent=e.desc,Ga&&(V("poster").style.backgroundImage="url("+ks(e.photo)+")"),V("thumb").src=ks(e.photo),V("thumb").alt=e.title+", original architectural render";for(let[t,n]of dc.entries())n.classList.toggle("active",t===dt);$i(),pn(uc(dt),1150)}function Pn(i=!0){dt=-1,Ga&&(V("poster").style.backgroundImage="url("+ks(0)+")"),V("detail").hidden=!0,document.body.classList.remove("focused"),V("project").innerHTML=Gs("back")+"Projects",dc.forEach(e=>e.classList.remove("active")),$i(),nn(),pn(i&&li?hi(li):Nt()),li=null}for(let[i,e]of bn.entries()){let t=document.createElement("button"),n="0"+(i+1);t.className="pin",t.ariaLabel="Explore "+e.title,t.innerHTML=n+"<span>"+e.title+"</span>";let s=document.createElement("i");s.className="leader",za.appendChild(s),qu.push(s),t.onclick=()=>Pr(i),Xu.push(t),za.appendChild(t);let r=document.createElement("button");r.innerHTML='<img loading="lazy" src="'+ks(e.photo)+'" alt=""><span><small>'+n+"</small>"+e.title+"</span>",r.onclick=()=>Pr(i),V("menu").appendChild(r),dc.push(r)}var Zu=15.5,Ju=21.25,Hu=0,Bs=15.5,Oa=15.5,Gu=null;function $u(i){let e=Ji((i-16)/2.45,0,1),t=Ji((i-18.15)/1.96,0,1);function n(s,r,o,a){let c=r.map((l,h)=>Math.round((l*(1-e)+o[h]*e)*(1-t)+a[h]*t));V("app").style.setProperty("--"+s,"rgb("+c.join(",")+")")}n("sky1",[250,250,245],[249,203,158],[48,66,97]),n("sky2",[238,238,234],[216,168,153],[19,31,51]),n("sky3",[224,226,221],[175,149,162],[15,25,41]),n("mist",[248,248,241],[251,234,206],[14,26,45]),vt?.light(i),mt=!0}function Xa(){let i=+V("sun").value,e=i<12;Oa=i,V("time").textContent=(Math.floor(i)+11)%12+1+":"+String(Math.round(i%1*60)).padStart(2,"0")+(e?" AM":" PM");let t=i>=19;t!==Gu&&(Gu=t,document.body.classList.toggle("bluehour",t),V("night").ariaPressed=String(t),V("night").title=V("night").ariaLabel=t?"Switch to day":"Switch to night",V("night").innerHTML=Gs(t?"light":"moon")+"<span>"+(t?"Day":"Night")+"</span>"),V("sun").setAttribute("aria-valuetext",V("time").textContent),(!vt||ci||!document.body.classList.contains("ready"))&&$u(Bs=i),mt=!0}V("night").onclick=()=>{V("sun").value=+V("sun").value>=19?Zu:Ju,Xa()};var Ha=[...document.querySelectorAll("[data-led]")];function Ku(i,e){Pa.value.set(i),La.value=e===Ha[0]?0:1;for(let t of Ha)t.ariaPressed=String(e===t);V("mixColor").classList.toggle("chosen",!e),mt=!0}for(let i of Ha)i.title=i.ariaLabel,i.style.backgroundColor=i.dataset.led,i.onclick=()=>Ku(i.dataset.led,i);V("mixColor").oninput=()=>Ku(V("mixColor").value);V("resetColor").onclick=()=>Ha[0].click();V("rays").onchange=()=>{Ia.value=+V("rays").checked,mt=!0};V("wind").onchange=()=>{mt=!0};location.hash==="#night"&&(V("sun").value=21.25);V("sun").oninput=Xa;V("sun").onchange=()=>{let i=+V("sun").value;i>=20.4?Ju=i:i<=17.55&&(Zu=i)};Xa();V("life").checked=ka;V("life").onchange=()=>{ka=V("life").checked,mt=!0};V("ctx").onchange=()=>{let i=Nt().span;vn=V("ctx").checked,V("sceneOptions").hidden=!vn,vt?.context(vn);let e=Nt().span/i;if(li&&(li.span*=e,vn||(li.span=Nt().span,li.target=Nt().target)),dt<0&&Ue.span>=i*.7){let t=hi(Ue);t.span*=e,vn||(t.target=Nt().target,t.span=Nt().span),pn(t,580)}mt=!0};for(let i of["people","traffic","flock"])V(i).onchange=()=>{vt&&(vt.site.update[i].visible=V(i).checked),mt=!0};V("fadeBlocks").onchange=()=>{vt?.site.fade(V("fadeBlocks").checked),mt=!0};V("masses").onchange=()=>{vt&&(vt.site.masses(V("masses").checked),vt.gl.shadowMap.needsUpdate=!0),mt=!0};V("pearl").onclick=()=>{dt>=0&&Pn(!1),Dt&&Mn(!1),V("masses").checked=!0,V("masses").onchange(),nn();let i=innerWidth/innerHeight;pn({target:fe?new it(-58,5,-47):new it(20,13,5),az:(fe?-53:135)*At,el:fe?22*At:14*At,span:fe?Math.max(78,110/i):Math.max(50,64/i),ox:0,oy:0},1250)};if(!fe)for(let i of["tower","library"])V(i).onclick=()=>{dt>=0&&Pn(!1),Dt&&Mn(!1),V("masses").checked=!0,V("masses").onchange(),nn(),Ei=!1,$i();let e=innerWidth/innerHeight,t=i==="tower";pn({target:t?new it(-8,94,66):new it(71,10,-49),az:(t?-103:-129)*At,el:(t?22:32)*At,span:t?Math.max(275,166/e):Math.max(110,155/e),ox:0,oy:0},1080)};if(fe){let i=(t,n,s)=>{let r=new it(...n).sub(new it(...t)).normalize();return[new it(...t).addScaledVector(r,15.5).toArray(),Math.atan2(-r.x,-r.z)/At,-Math.asin(r.y)/At,s,Math.min(s*.79,12.2),1]},e={music:i([7.2,3.45,43.5],[19.5,1.65,32.5],16.4),terrace:i([-3.55,7.24,-19.45],[1.2,6.82,-28.3],15.7),garden:i([27.7,11.95,-42.3],[29.24,12.9,-59.7],16.7),field:[[-221,6,208],-66,48,211,231],hall:[[0,16,-61],-143,17,82,134],truss:[[-4,19,-15],-68,34,115,198],arrival:[[6,6,61],-16,26,65,103]};for(let[t,[n,s,r,o,a,c=0]]of Object.entries(e))V(t).onclick=()=>{dt>=0&&Pn(!1),Dt&&Mn(!1),V("ctx").checked||V("ctx").click(),V("masses").checked=!0,V("masses").onchange(),nn(),Ei=!1,$i(),pn({target:new it(...n),lens:c,az:s*At,el:r*At,span:Math.max(o,a/(innerWidth/innerHeight)),ox:0,oy:0},1100)}}V("district").onclick=()=>{dt>=0&&Pn(!1),Dt&&Mn(!1),nn();let i=innerWidth/innerHeight;pn({target:fe?new it(-41,10,6):new it(0,10,0),az:(fe?6:-137)*At,el:59*At,span:fe?Math.max(595,620/i):Math.max(496,560/i),ox:0,oy:0},1200)};V("sceneButton").onclick=()=>{let i=V("sceneMenu").hidden;nn(),V("sceneMenu").hidden=!i,V("sceneButton").ariaExpanded=String(i)};V("moments").onclick=()=>{let i=V("menu").hidden;nn(),V("menu").hidden=!i,V("moments").ariaExpanded=String(!V("menu").hidden),V("tip").hidden=!0};V("help").onclick=()=>{Dt&&Mn(!1,!0);let i=V("tip").hidden;nn(),V("tip").hidden=!i};V("hintClose").onclick=nn;V("prev").onclick=()=>Pr(dt-1);V("next").onclick=()=>Pr(dt+1);V("openPhoto").onclick=ag;V("closePhoto").onclick=pc;V("lightbox").onclick=i=>{i.target===V("lightbox")&&pc()};V("closeFocus").onclick=V("return").onclick=()=>Pn(!0);V("reset").onclick=()=>{Ei=!0,Mn(!1),Pn(!1),Os=!1,V("pan").ariaPressed="false"};V("spin").onclick=()=>{Jt=null,Wa(!Va),mt=!0};V("pan").onclick=()=>{Os=!Os,V("pan").ariaPressed=String(Os),yn.style.cursor=Os?"move":""};V("toggle").onclick=()=>{Dt?(Mn(!1,!0),Ei=!0,$i()):dt>=0?(Ei=!0,Pn(!0)):(Ei=!Ei,$i())};V("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{V("full").hidden=!0}};document.fullscreenEnabled||(V("full").hidden=!0);document.onfullscreenchange=()=>{V("full").innerHTML=Gs(document.fullscreenElement?"shrink":"expand"),V("full").title=V("full").ariaLabel=document.fullscreenElement?"Exit full screen":"Full screen"};function ju(){let i=[];for(let e=0;e<bn.length;e++){let t=Xu[e],n=rg.set(...bn[e].p).project(vt.camera),s=(n.x*.5+.5)*innerWidth,r=(.5-n.y*.5)*innerHeight,o=!1;t.hidden=s<5||s>innerWidth-5||r<6||r>innerHeight-6||Ue.target.x>80||Ue.span>Math.max(355,Nt().span*1.38);let a=s,c=r,l=qu[e];if(l.hidden=!0,!t.hidden){let h=Ir()?42:50;for(let d=0;d<140;d+=h*.72){let m=!1;for(let g=0;g<10;g++){let x=(e===2?-Math.PI*.5:e===3?Math.PI:0)+g*.628;if(s=a+d*Math.cos(x),r=c+d*Math.sin(x),!(s<18||s>innerWidth-18||r<76||r>innerHeight-(Ir()?121:85))&&!i.some(p=>Math.hypot(p[0]-s,p[1]-r)<h)){m=!0;break}}if(m)break}let u=Math.hypot(r-c,s-a);u>1&&(l.hidden=!1,l.style.width=u+"px",l.style.transform="translate("+a+"px,"+c+"px) rotate("+Math.atan2(r-c,s-a)+"rad)"),i.push([s,r]),t.style.transform="translate3d("+s.toFixed(1)+"px,"+r.toFixed(1)+"px,0)",t.classList.toggle("reverse",s>innerWidth-198)}}document.body.classList.toggle("near",Ue.span<Nt().span*.78),V("rotation").style.transformOrigin="32px 32px",V("rotation").style.transform="rotate("+Ue.az/At+"deg)"}function Hs(i,e=220){let t=hi(Jt&&Jt.isZoom?Jt.to:Ue);t.span=Ji(t.span*i,2.5,Math.max(Nt().span*2.2,vn?610:175)),pn(t,e),Jt&&(Jt.isZoom=!0)}V("plus").onclick=()=>Hs(.72);V("minus").onclick=()=>Hs(1/.72);function fc(i,e){let t=Math.cos(Ue.az),n=Math.sin(Ue.az),s=Ue.span/innerHeight;Ue.target.addScaledVector(new it(t,0,-n),-i*s),Ue.target.addScaledVector(new it(-n*Math.sin(Ue.el),Math.cos(Ue.el),-t*Math.sin(Ue.el)),e*s),Ue.target.clamp(vn?new it(-260,-10,-260):new it(-80,-8,-112),vn?new it(260,122,260):new it(90,90,115))}var Zi=new Map;function Wu(){let[i,e]=Array.from(Zi.values());return{x:(i.x+e.x)/2,y:(i.y+e.y)/2,d:Math.max(1,Math.hypot(i.x-e.x,i.y-e.y))}}function Qu(i,e){Xn&&(Xn=!1,gc()),Ue.limit=!1,Ue.az-=i,Ue.el=Ji(Ue.el+e,(dt===1?-10:5)*At,84*At),mt=!0}yn.oncontextmenu=i=>i.preventDefault();yn.onpointerdown=i=>{Vs(),nn(),yn.setPointerCapture(i.pointerId),Zi.set(i.pointerId,{x:i.clientX,y:i.clientY,pan:Os||i.shiftKey||i.button!==0})};yn.onpointermove=i=>{if(!Zi.has(i.pointerId))return;let e=Zi.get(i.pointerId),t=Zi.size===2?Wu():null,n=i.clientX-e.x,s=i.clientY-e.y;if(e.x=i.clientX,e.y=i.clientY,t){let r=Wu();Ue.span=Ji(Ue.span*t.d/r.d,2.5,Math.max(Nt().span*2,vn?610:175)),fc(r.x-t.x,r.y-t.y)}else e.pan||i.shiftKey?fc(n,s):Qu(n*4.3/Math.min(innerWidth,980),s*2.1/innerHeight);mt=!0};yn.onpointerup=yn.onpointercancel=yn.onlostpointercapture=i=>{Zi.delete(i.pointerId),mt=!0};yn.onwheel=i=>{i.preventDefault(),Hs(Math.exp(Ji(i.deltaY*(i.deltaMode?18:1)*.0018,-.55,.55)),135)};yn.ondblclick=i=>{Vs(),fc(innerWidth*(.5+Ue.ox)-i.clientX,innerHeight*(.5+Ue.oy)-i.clientY),Hs(.56,400)};window.onresize=()=>{if(!vt)return;vt.resize();let i=Ue.span>65&&Ue.target.x<70&&dt<0&&Ue.span<Nt().span*1.45;i&&(Ue.span=Nt().span),Dt?Ue=mc():dt>=0?Ue=uc(dt):i&&(Ue=Nt()),dt>=0&&(Ue=uc(dt)),Jt=null,mt=!0};function lg(i){nn(),Vs(),Dt&&Mn(!1),V("intro").hidden=!i,V("app").inert=i,i?(V("intro").querySelector("img").src=ks(0),V("intro").focus()):(Pn(!1),Ue=Nt(),!ci&&document.body.classList.contains("ready")&&V("stage").animate([{opacity:.18},{opacity:1}],{duration:620,easing:"ease-out"}),Ue.az-=ci?0:.21,Ue.span*=ci?1:1.095,pn(Nt(),1150),yn.focus())}V("project").onclick=()=>dt>=0?Pn(!0):location.assign("../index.html#"+Xs);V("intro").onclick=()=>lg(!1);window.onkeydown=i=>{if(V("intro").hidden){if(!V("lightbox").hidden){i.key==="Escape"&&pc();return}if(i.key==="Escape"){!V("menu").hidden||!V("tip").hidden||!V("sceneMenu").hidden?nn():Dt?Mn(!1,!0):dt>=0?Pn():Vs();return}if(!i.ctrlKey&&!i.metaKey&&!i.altKey&&i.key.toLowerCase()==="n"&&!Ga){V("night").click();return}i.target===V("mixColor")||i.target===V("sun")||i.target===V("level")||(["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(i.key)&&(Vs(),Qu(({ArrowRight:1,ArrowLeft:-1}[i.key]||0)*.12,({ArrowUp:1,ArrowDown:-1}[i.key]||0)*.08),i.preventDefault()),i.key==="Home"&&V("reset").click(),(i.key==="+"||i.key==="=")&&Hs(.8),i.key==="-"&&Hs(1.25),/^[1-4]$/.test(i.key)&&Pr(+i.key-1))}};function ef(i){requestAnimationFrame(ef);let e=Math.min(.09,(i-zu)*.001);if(zu=i,document.hidden||!V("intro").hidden||!V("lightbox").hidden)return;if(Jt){let{from:n,to:s,start:r,duration:o}=Jt,a=Ji((i-r)/o,0,1);og(n,s,a*a*(3-2*a)),a>=1&&(Jt=null),mt=!0}else Va&&(Ue.az+=e*.13,mt=!0);let t=Dt&&tn!==dn;if(t){let n=dn-tn;tn=Math.abs(n)<.006?dn:tn+n*(1-Math.exp(-17*Math.min(e,.055))),!fe&&!Xn&&(Jt?Jt.to.target.y=Math.min(tn,66):Ue.target.y=Math.min(66,tn)),vt.cut(tn,xc(tn)),mt=!0}if(Bs!==Oa){let n=Oa-Bs;Bs=Math.abs(n)<.007?Oa:Bs+Math.sign(n)*Math.min(Math.abs(n)*(1-Math.exp(-10*e)),e*10),$u(Bs)}ka&&(Vu+=e,V("wind").checked&&(Hu+=e)),!(!mt&&(!ka||i-ku<(vn?30:80)))&&(vt.draw(Ue,Vu,mt,!!Jt||Va||Zi.size>0||t&&tn!==dn,Hu),mt&&ju(),mt=!1,ku=i)}async function cg(){try{vt=await Ou(yn,Ba.mesh,Ba.district),delete Ba.mesh,delete Ba.district,vt.context(vn);for(let i of["people","traffic","flock"])vt.site.update[i].visible=V(i).checked;vt.site.masses(V("masses").checked),vt.site.fade(V("fadeBlocks").checked),Xa(),Dt&&(tn=100,Lr()),vt.draw(Ue,0),ju(),document.body.classList.add("ready"),V("intro").hidden&&!ci&&dt===-1&&!Dt&&(Ue.az-=.09,Ue.span*=1.045,pn(Nt(),1050)),requestAnimationFrame(ef)}catch(i){console.error(i),Ga=!0,vt=null,document.body.classList.add("gallery"),V("poster").style.backgroundImage="url("+ks(0)+")",V("poster").innerHTML='<p class="glass">3D unavailable \xB7 Explore the renders in Moments</p>';for(let e of["sceneButton","base","lighting","tray","pins"])V(e).hidden=!0}}cg();})();

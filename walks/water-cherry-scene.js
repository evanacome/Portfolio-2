(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Nc=0,fl=1,Bc=2;var pl=1,ya=2,Nn=3,$n=0,rn=1,mt=2,Rn=0,Pi=1,ml=2,gl=3,xl=4,Oc=5,gi=100,zc=101,Vc=102,kc=103,Gc=104,Hc=200,Wc=201,Xc=202,qc=203,js=204,Qs=205,Yc=206,Zc=207,Jc=208,$c=209,Kc=210,jc=211,Qc=212,eh=213,th=214,Ma=0,br=1,ba=2,Ii=3,Sa=4,wa=5,Ta=6,Ea=7,Aa=0,nh=1,ih=2,ni=0,rh=1,sh=2,ah=3,Ca=4,oh=5,lh=6,ch=7;var vl=300,Bi=301,Oi=302,Sr=303,Ra=304,ms=306,Xt=1e3,mi=1001,ea=1002,At=1003,hh=1004;var gs=1005;var dt=1006,Pa=1007;var Ct=1008;var sn=1009,_l=1010,yl=1011,wr=1012,Ia=1013,Bn=1014,Kt=1015,Rt=1016,La=1017,Da=1018,Tr=1020,Ml=35902,bl=35899,Sl=1021,wl=1022,bt=1023,dr=1026,Er=1027,yi=1028,Ua=1029,xs=1030,Fa=1031;var Na=1033,vs=33776,_s=33777,ys=33778,Ms=33779,Ba=35840,Oa=35841,za=35842,Va=35843,ka=36196,Ga=37492,Ha=37496,Wa=37808,Xa=37809,qa=37810,Ya=37811,Za=37812,Ja=37813,$a=37814,Ka=37815,ja=37816,Qa=37817,eo=37818,to=37819,no=37820,io=37821,ro=36492,so=36494,ao=36495,oo=36283,lo=36284,co=36285,ho=36286;var Kr=2300,ta=2301,$s=2302,sl=2400,al=2401,ol=2402;var uh=3200,dh=3201;var uo=0,fh=1,ii="",tn="srgb",Kn="srgb-linear",jr="linear",ft="srgb";var Ri=7680;var ll=519,ph=512,mh=513,gh=514,Tl=515,xh=516,vh=517,_h=518,yh=519,cl=35044,El=35048;var Al="300 es",En=2e3,Qr=2001;var jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=1234567,Jr=Math.PI/180,fr=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function fd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function pd(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function md(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function gd(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function xd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _d(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yd(i,e){return i+Math.random()*(e-i)}function Md(i){return i*(.5-Math.random())}function bd(i){i!==void 0&&(pc=i);let e=pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(i){return i*Jr}function wd(i){return i*fr}function Td(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),p=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function hr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _n={DEG2RAD:Jr,RAD2DEG:fr,generateUUID:Ar,clamp:nt,euclideanModulo:Cl,mapLinear:fd,inverseLerp:pd,lerp:$r,damp:md,pingpong:gd,smoothstep:xd,smootherstep:vd,randInt:_d,randFloat:yd,randFloatSpread:Md,seededRandom:bd,degToRad:Sd,radToDeg:wd,isPowerOfTwo:Td,ceilPowerOfTwo:Ed,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:Cd,normalize:en,denormalize:hr},Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],p=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==p||l!==d||h!==g){let m=1-a,f=c*p+l*d+h*g+u*x,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let T=Math.sqrt(y),S=Math.atan2(T,f*v);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let _=a*v;if(c=c*m+p*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],p=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*p,e[t+1]=c*g+h*p+l*u-a*d,e[t+2]=l*g+h*d+a*p-c*u,e[t+3]=h*g-a*u-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),p=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"YZX":this._x=p*h*u+l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u-p*d*g;break;case"XZY":this._x=p*h*u-l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uo.copy(this).projectOnVector(e),this.sub(Uo)}reflect(e){return this.sub(Uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uo=new B,mc=new Qn,Je=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],x=r[0],m=r[3],f=r[6],v=r[1],y=r[4],_=r[7],T=r[2],S=r[5],E=r[8];return s[0]=o*x+a*v+c*T,s[3]=o*m+a*y+c*S,s[6]=o*f+a*_+c*E,s[1]=l*x+h*v+u*T,s[4]=l*m+h*y+u*S,s[7]=l*f+h*_+u*E,s[2]=p*x+d*v+g*T,s[5]=p*m+d*y+g*S,s[8]=p*f+d*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,p=a*c-h*s,d=l*s-o*c,g=t*u+n*p+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=p*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fo=new Je;function Rl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mh(){let i=pr("canvas");return i.style.display="block",i}var gc={};function mr(i){i in gc||(gc[i]=!0,console.warn(i))}function bh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var xc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let i={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ii?jr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kn]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var ht=Rd();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=pr("canvas")),$i.width=e.width,$i.height=e.height;let r=$i.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Jn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pd=0,gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(No(r[o].image)):s.push(No(r[o]))}else s=No(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function No(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,Bo=new B,$t=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,r=mi,s=dt,o=Ct,a=bt,c=sn,l=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ar(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xt:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xt:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=vl;$t.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,T=(f+1)/2,S=(h+p)/4,E=(u+x)/4,C=(g+m)/4;return y>_&&y>T?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=E/n):_>T?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=S/r,s=C/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=E/s,r=C/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(p-h)/v,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new $t(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},es=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Li=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ts=class extends Tt{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Li(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Dn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(s,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(e.matrixWorld),this.union(Ps)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Is.subVectors(this.max,Hr),Ki.subVectors(e.a,Hr),ji.subVectors(e.b,Hr),Qi.subVectors(e.c,Hr),li.subVectors(ji,Ki),ci.subVectors(Qi,ji),Ti.subVectors(Ki,Qi);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ti.z,Ti.y,li.z,0,-li.x,ci.z,0,-ci.x,Ti.z,0,-Ti.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ti.y,Ti.x,0];return!Oo(t,Ki,ji,Qi,Is)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,Ki,ji,Qi,Is))?!1:(Ls.crossVectors(li,ci),t=[Ls.x,Ls.y,Ls.z],Oo(t,Ki,ji,Qi,Is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new B,new B,new B,new B,new B,new B,new B,new B],Sn=new B,Ps=new Dn,Ki=new B,ji=new B,Qi=new B,li=new B,ci=new B,Ti=new B,Hr=new B,Is=new B,Ls=new B,Ei=new B;function Oo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ei.fromArray(i,s);let a=r.x*Math.abs(Ei.x)+r.y*Math.abs(Ei.y)+r.z*Math.abs(Ei.z),c=e.dot(Ei),l=t.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ld=new Dn,Wr=new B,zo=new B,Un=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ld.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Wr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(zo)),this.expandByPoint(Wr.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new B,Vo=new B,Ds=new B,hi=new B,ko=new B,Us=new B,Go=new B,ra=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vo.copy(e).add(t).multiplyScalar(.5),Ds.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Vo);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ds),a=hi.dot(this.direction),c=-hi.dot(Ds),l=hi.lengthSq(),h=Math.abs(1-o*o),u,p,d,g;if(h>0)if(u=o*c-a,p=o*a-c,g=s*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,d=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p=-s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-s,-c),s),d=p*(p+2*c)+l):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+p*(p+2*c)+l);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vo).addScaledVector(Ds,p),d}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),r=Wn.dot(Wn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,r,s){ko.subVectors(t,e),Us.subVectors(n,e),Go.crossVectors(ko,Us);let o=this.direction.dot(Go),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let c=a*this.direction.dot(Us.crossVectors(hi,Us));if(c<0)return null;let l=a*this.direction.dot(ko.cross(hi));if(l<0||c+l>o)return null;let h=-a*hi.dot(Go);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,r,s,o,a,c,l,h,u,p,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,p,d,g,x,m)}set(e,t,n,r,s,o,a,c,l,h,u,p,d,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/er.setFromMatrixColumn(e,0).length(),s=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=p-x*l,t[9]=-a*c,t[2]=x-p*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,d=c*u,g=l*h,x=l*u;t[0]=p+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,d=c*u,g=l*h,x=l*u;t[0]=p-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=p*l+x,t[1]=c*u,t[5]=x*l+p,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-p*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=p-x*u}else if(e.order==="XZY"){let p=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Ud)}lookAt(e,t,n){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ui.crossVectors(n,un),ui.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ui.crossVectors(n,un)),ui.normalize(),Fs.crossVectors(un,ui),r[0]=ui.x,r[4]=Fs.x,r[8]=un.x,r[1]=ui.y,r[5]=Fs.y,r[9]=un.y,r[2]=ui.z,r[6]=Fs.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],x=n[6],m=n[10],f=n[14],v=n[3],y=n[7],_=n[11],T=n[15],S=r[0],E=r[4],C=r[8],b=r[12],M=r[1],R=r[5],D=r[9],I=r[13],U=r[2],O=r[6],F=r[10],H=r[14],z=r[3],W=r[7],Q=r[11],ne=r[15];return s[0]=o*S+a*M+c*U+l*z,s[4]=o*E+a*R+c*O+l*W,s[8]=o*C+a*D+c*F+l*Q,s[12]=o*b+a*I+c*H+l*ne,s[1]=h*S+u*M+p*U+d*z,s[5]=h*E+u*R+p*O+d*W,s[9]=h*C+u*D+p*F+d*Q,s[13]=h*b+u*I+p*H+d*ne,s[2]=g*S+x*M+m*U+f*z,s[6]=g*E+x*R+m*O+f*W,s[10]=g*C+x*D+m*F+f*Q,s[14]=g*b+x*I+m*H+f*ne,s[3]=v*S+y*M+_*U+T*z,s[7]=v*E+y*R+_*O+T*W,s[11]=v*C+y*D+_*F+T*Q,s[15]=v*b+y*I+_*H+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],d=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*c*u-r*l*u-s*a*p+n*l*p+r*a*d-n*c*d)+x*(+t*c*d-t*l*p+s*o*p-r*o*d+r*l*h-s*c*h)+m*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+f*(-r*a*h-t*c*u+t*a*p+r*o*u-n*o*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],d=e[11],g=e[12],x=e[13],m=e[14],f=e[15],v=u*m*l-x*p*l+x*c*d-a*m*d-u*c*f+a*p*f,y=g*p*l-h*m*l-g*c*d+o*m*d+h*c*f-o*p*f,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*f+o*u*f,T=g*u*c-h*x*c-g*a*p+o*x*p+h*a*m-o*u*m,S=t*v+n*y+r*_+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=v*E,e[1]=(x*p*s-u*m*s-x*r*d+n*m*d+u*r*f-n*p*f)*E,e[2]=(a*m*s-x*c*s+x*r*l-n*m*l-a*r*f+n*c*f)*E,e[3]=(u*c*s-a*p*s-u*r*l+n*p*l+a*r*d-n*c*d)*E,e[4]=y*E,e[5]=(h*m*s-g*p*s+g*r*d-t*m*d-h*r*f+t*p*f)*E,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*f-t*c*f)*E,e[7]=(o*p*s-h*c*s+h*r*l-t*p*l-o*r*d+t*c*d)*E,e[8]=_*E,e[9]=(g*u*s-h*x*s-g*n*d+t*x*d+h*n*f-t*u*f)*E,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*f+t*a*f)*E,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=T*E,e[13]=(h*x*r-g*u*r+g*n*p-t*x*p-h*n*m+t*u*m)*E,e[14]=(g*a*r-o*x*r-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*p+t*a*p)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,p=s*l,d=s*h,g=s*u,x=o*h,m=o*u,f=a*u,v=c*l,y=c*h,_=c*u,T=n.x,S=n.y,E=n.z;return r[0]=(1-(x+f))*T,r[1]=(d+_)*T,r[2]=(g-y)*T,r[3]=0,r[4]=(d-_)*S,r[5]=(1-(p+f))*S,r[6]=(m+v)*S,r[7]=0,r[8]=(g+y)*E,r[9]=(m-v)*E,r[10]=(1-(p+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=er.set(r[0],r[1],r[2]).length(),o=er.set(r[4],r[5],r[6]).length(),a=er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],wn.copy(this);let l=1/s,h=1/o,u=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=En,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===En)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Qr)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=En,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===En)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Qr)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new B,wn=new rt,Dd=new B(0,0,0),Ud=new B(1,1,1),ui=new B,Fs=new B,un=new B,_c=new rt,yc=new Qn,vn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _c.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fd=0,Mc=new B,tr=new Qn,Xn=new rt,Ns=new B,Xr=new B,Nd=new B,Bd=new Qn,bc=new B(1,0,0),Sc=new B(0,1,0),wc=new B(0,0,1),Tc={type:"added"},Od={type:"removed"},nr={type:"childadded",child:null},Ho={type:"childremoved",child:null},Bt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new vn,n=new Qn,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Je}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ns.copy(e):Ns.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Xr,Ns,this.up):Xn.lookAt(Ns,Xr,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),tr.setFromRotationMatrix(Xn),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Bt.DEFAULT_UP=new B(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new B,qn=new B,Wo=new B,Yn=new B,ir=new B,rr=new B,Ec=new B,Xo=new B,qo=new B,Yo=new B,Zo=new vt,Jo=new vt,$o=new vt,pi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Tn.subVectors(e,t),r.cross(Tn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Tn.subVectors(r,t),qn.subVectors(n,t),Wo.subVectors(e,t);let o=Tn.dot(Tn),a=Tn.dot(qn),c=Tn.dot(Wo),l=qn.dot(qn),h=qn.dot(Wo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(l*c-a*h)*p,g=(o*h-a*c)*p;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yn.x),c.addScaledVector(o,Yn.y),c.addScaledVector(a,Yn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Zo.setScalar(0),Jo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Zo,s.x),o.addScaledVector(Jo,s.y),o.addScaledVector($o,s.z),o}static isFrontFacing(e,t,n,r){return Tn.subVectors(n,t),qn.subVectors(e,t),Tn.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Tn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ir.subVectors(r,n),rr.subVectors(s,n),Xo.subVectors(e,n);let c=ir.dot(Xo),l=rr.dot(Xo);if(c<=0&&l<=0)return t.copy(n);qo.subVectors(e,r);let h=ir.dot(qo),u=rr.dot(qo);if(h>=0&&u<=h)return t.copy(r);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ir,o);Yo.subVectors(e,s);let d=ir.dot(Yo),g=rr.dot(Yo);if(g>=0&&d<=g)return t.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(rr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ec.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(Ec,a);let f=1/(m+x+p);return o=x*f,a=p*f,t.copy(n).addScaledVector(ir,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=Cl(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ko(o,s,e+1/3),this.g=Ko(o,s,e),this.b=Ko(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ht.workingToColorSpace(Jt.copy(this),e),Math.round(nt(Jt.r*255,0,255))*65536+Math.round(nt(Jt.g*255,0,255))*256+Math.round(nt(Jt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,r=Jt.g,s=Jt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=tn){ht.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,r=Jt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Bs);let n=$r(di.h,Bs.h,t),r=$r(di.s,Bs.s,t),s=$r(di.l,Bs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new De;De.NAMES=Sh;var zd=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Pi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=js,this.blendDst=Qs,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==js&&(n.blendSrc=this.blendSrc),this.blendDst!==Qs&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fn=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zn=Vd();function Vd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function kd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=nt(i,-65504,65504),Zn.floatView[0]=i;let e=Zn.uint32View[0],t=e>>23&511;return Zn.baseTable[t]+((e&8388607)>>Zn.shiftTable[t])}function Gd(i){let e=i>>10;return Zn.uint32View[0]=Zn.mantissaTable[Zn.offsetTable[e]+(i&1023)]+Zn.exponentTable[e],Zn.floatView[0]}var is=class{static toHalfFloat(e){return kd(e)}static fromHalfFloat(e){return Gd(e)}},It=new B,Os=new Ke,Hd=0,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=Kt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Os.fromBufferAttribute(this,t),Os.applyMatrix3(e),this.setXY(t,Os.x,Os.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}};var rs=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ss=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wd=0,xn=new rt,jo=new Bt,sr=new B,dn=new Dn,qr=new Dn,Ut=new B,_t=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rl(e)?ss:rs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(dn.min,qr.min),dn.expandByPoint(Ut),Ut.addVectors(dn.max,qr.max),dn.expandByPoint(Ut)):(dn.expandByPoint(qr.min),dn.expandByPoint(qr.max))}dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ut.fromBufferAttribute(a,l),c&&(sr.fromBufferAttribute(e,l),Ut.add(sr)),r=Math.max(r,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new B,c[C]=new B;let l=new B,h=new B,u=new B,p=new Ke,d=new Ke,g=new Ke,x=new B,m=new B;function f(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),p.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(p),g.sub(p);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(x),a[b].add(x),a[M].add(x),c[C].add(m),c[b].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,b=v.length;C<b;++C){let M=v[C],R=M.start,D=M.count;for(let I=R,U=R+D;I<U;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new B,_=new B,T=new B,S=new B;function E(C){T.fromBufferAttribute(r,C),S.copy(T);let b=a[C];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(S,b);let R=_.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,b=v.length;C<b;++C){let M=v[C],R=M.start,D=M.count;for(let I=R,U=R+D;I<U;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new B,s=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let f=0;f<h;f++)p[g++]=l[d++]}return new xt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],d=e(p,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new rt,Ai=new ra,zs=new Un,Cc=new B,Vs=new B,ks=new B,Gs=new B,Qo=new B,Hs=new B,Rc=new B,Ws=new B,tt=class extends Bt{constructor(e=new _t,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Hs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Qo.fromBufferAttribute(u,e),o?Hs.addScaledVector(Qo,h):Hs.addScaledVector(Qo.sub(t),h))}t.add(Hs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(s),Ai.copy(e.ray).recast(e.near),!(zs.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(zs,Cc)===null||Ai.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Ac.copy(s).invert(),Ai.copy(e.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let S=a.getX(_),E=a.getX(_+1),C=a.getX(_+2);r=Xs(this,f,e,n,l,h,u,S,E,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);r=Xs(this,o,e,n,l,h,u,v,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){let S=_,E=_+1,C=_+2;r=Xs(this,f,e,n,l,h,u,S,E,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){let v=m,y=m+1,_=m+2;r=Xs(this,o,e,n,l,h,u,v,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Xd(i,e,t,n,r,s,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===$n,a),c===null)return null;Ws.copy(a),Ws.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ws);return l<t.near||l>t.far?null:{distance:l,point:Ws.clone(),object:i}}function Xs(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Vs),i.getVertexPosition(c,ks),i.getVertexPosition(l,Gs);let h=Xd(i,e,t,n,Vs,ks,Gs,Rc);if(h){let u=new B;pi.getBarycoord(Rc,Vs,ks,Gs,u),r&&(h.uv=pi.getInterpolatedAttribute(r,a,c,l,u,new Ke)),s&&(h.uv1=pi.getInterpolatedAttribute(s,a,c,l,u,new Ke)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new B,materialIndex:0};pi.getNormal(Vs,ks,Gs,p.normal),h.face=p,h.barycoord=u}return h}var xr=class i extends _t{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function g(x,m,f,v,y,_,T,S,E,C,b){let M=_/E,R=T/C,D=_/2,I=T/2,U=S/2,O=E+1,F=C+1,H=0,z=0,W=new B;for(let Q=0;Q<F;Q++){let ne=Q*R-I;for(let fe=0;fe<O;fe++){let Ee=fe*M-D;W[x]=Ee*v,W[m]=ne*y,W[f]=U,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[f]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(fe/E),u.push(1-Q/C),H+=1}}for(let Q=0;Q<C;Q++)for(let ne=0;ne<E;ne++){let fe=p+ne+O*Q,Ee=p+ne+O*(Q+1),Ue=p+(ne+1)+O*(Q+1),Fe=p+(ne+1)+O*Q;c.push(fe,Ee,Fe),c.push(Ee,Ue,Fe),z+=6}a.addGroup(d,z,b),d+=z,p+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=zi(i[t]);for(let r in n)e[r]=n[r]}return e}function qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var wh={clone:zi,merge:jt},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},as=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new B,Pc=new Ke,Ic=new Ke,Ft=class extends as{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,Pc,Ic),t.subVectors(Ic,Pc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ar=-90,or=1,sa=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(ar,or,e,t);r.layers=this.layers,this.add(r);let s=new Ft(ar,or,e,t);s.layers=this.layers,this.add(s);let o=new Ft(ar,or,e,t);o.layers=this.layers,this.add(o);let a=new Ft(ar,or,e,t);a.layers=this.layers,this.add(a);let c=new Ft(ar,or,e,t);c.layers=this.layers,this.add(c);let l=new Ft(ar,or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},os=class extends $t{constructor(e=[],t=Bi,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},aa=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new os(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xr(5,5,5),s=new pt({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Rn});s.uniforms.tEquirect.value=t;let o=new tt(r,s),a=t.minFilter;return t.minFilter===Ct&&(t.minFilter=dt),new sa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Nt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jd={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ls=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ot=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var zt=class extends $t{constructor(e=null,t=1,n=1,r,s,o,a,c,l=At,h=At,u,p){super(null,o,a,c,l,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class extends xt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new rt,Lc=new rt,qs=[],Dc=new Dn,$d=new rt,Yr=new tt,Zr=new Un,hs=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$d)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Dc.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Zr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,lr),Lc.multiplyMatrices(n,lr),Yr.matrixWorld=Lc,Yr.raycast(e,qs);for(let o=0,a=qs.length;o<a;o++){let c=qs[o];c.instanceId=s,c.object=this,t.push(c)}qs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zt(new Float32Array(r*this.count),r,this.count,yi,Kt));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},el=new B,Kd=new B,jd=new Je,Wt=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=el.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(el),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jd.getNormalMatrix(e),r=this.coplanarPoint(el).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Un,Qd=new Ke(.5,.5),Ys=new B,xi=class{constructor(e=new Wt,t=new Wt,n=new Wt,r=new Wt,s=new Wt,o=new Wt){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],p=s[6],d=s[7],g=s[8],x=s[9],m=s[10],f=s[11],v=s[12],y=s[13],_=s[14],T=s[15];if(r[0].setComponents(l-o,d-h,f-g,T-v).normalize(),r[1].setComponents(l+o,d+h,f+g,T+v).normalize(),r[2].setComponents(l+a,d+u,f+x,T+y).normalize(),r[3].setComponents(l-a,d-u,f-x,T-y).normalize(),n)r[4].setComponents(c,p,m,_).normalize(),r[5].setComponents(l-c,d-p,f-m,T-_).normalize();else if(r[4].setComponents(l-c,d-p,f-m,T-_).normalize(),t===En)r[5].setComponents(l+c,d+p,f+m,T+_).normalize();else if(t===Qr)r[5].setComponents(c,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=Qd.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ys.x=r.normal.x>0?e.max.x:e.min.x,Ys.y=r.normal.y>0?e.max.y:e.min.y,Ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var An=class extends $t{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Di=class extends $t{constructor(e,t,n=Bn,r,s,o,a=At,c=At,l,h=dr,u=1){if(h!==dr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},us=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var oa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],p=n[r+1]-h,d=(o-h)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ke:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],s=[],o=[],a=new B,c=new rt;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(nt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Il(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let p=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,d*=h,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Zs=new B,tl=new Il,nl=new Il,il=new Il,Ui=class extends oa{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Zs.subVectors(r[0],r[1]).add(r[0]),l=Zs);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Zs.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),tl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,x,m),nl.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,x,m),il.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),nl.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),il.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(tl.calc(c),nl.calc(c),il.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Cn=class i extends _t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,p=t/c,d=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let v=f*p-o;for(let y=0;y<l;y++){let _=y*u-s;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){let y=v+l*f,_=v+l*(f+1),T=v+1+l*(f+1),S=v+1+l*f;d.push(y,_,S),d.push(_,T,S)}this.setIndex(d),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ti=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},la=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ha=class extends Fi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case al:s=e,a=2*t-n;break;case ol:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case al:o=e,c=2*n-t;break;case ol:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,f=-p*m+2*p*x-p*g,v=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let T=0;T!==a;++T)s[T]=f*o[h+T]+v*o[l+T]+y*o[c+T]+_*o[u+T];return s}},ua=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let p=0;p!==a;++p)s[p]=o[l+p]*u+o[c+p]*h;return s}},da=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case $s:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return $s}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&ef(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===$s,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*n,p=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[p+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=ta;var vi=class extends fn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Kr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName="color";var pa=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};pa.prototype.ValueTypeName="number";var ma=class extends Fi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Qn.slerpFlat(s,0,o,l-a,o,l,c);return s}},ds=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};ds.prototype.ValueTypeName="quaternion";ds.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends fn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Kr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends fn{constructor(e,t,n,r){super(e,t,n,r)}};ga.prototype.ValueTypeName="vector";var Ks={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xa=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Th=new xa,yr=class{constructor(e){this.manager=e!==void 0?e:Th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=new WeakMap,va=class extends yr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ks.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=cr.get(o);u===void 0&&(u=[],cr.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=pr("img");function c(){h(),t&&t(this);let u=cr.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onLoad&&d.onLoad(this)}cr.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),Ks.remove(`image:${e}`);let p=cr.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(u)}cr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ks.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Ni=class extends yr{constructor(e){super(e)}load(e,t,n,r){let s=new $t,o=new va(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},fs=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ps=class extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rl=new rt,Uc=new B,Fc=new B,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uc),Fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fc),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var nn=class extends as{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ul=class extends hl{constructor(){super(new nn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new ul}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _a=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ll="\\[\\]\\.:\\/",tf=new RegExp("["+Ll+"]","g"),Dl="[^"+Ll+"]",nf="[^"+Ll.replace("\\.","")+"]",rf=/((?:WC+[\/:])*)/.source.replace("WC",Dl),sf=/(WCOD+)?/.source.replace("WCOD",nf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),lf=new RegExp("^"+rf+sf+af+of+"$"),cf=["material","materials","bones","map"],dl=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tf,"")}static parseTrackName(e){let t=lf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);cf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=dl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);function Ul(i,e,t,n){let r=hf(n);switch(t){case Sl:return i*e;case yi:return i*e/r.components*r.byteLength;case Ua:return i*e/r.components*r.byteLength;case xs:return i*e*2/r.components*r.byteLength;case Fa:return i*e*2/r.components*r.byteLength;case wl:return i*e*3/r.components*r.byteLength;case bt:return i*e*4/r.components*r.byteLength;case Na:return i*e*4/r.components*r.byteLength;case vs:case _s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ys:case Ms:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:case Va:return Math.max(i,16)*Math.max(e,8)/4;case Ba:case za:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ro:case so:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oo:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case co:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hf(i){switch(i){case sn:case _l:return{byteLength:1,components:1};case wr:case yl:case Rt:return{byteLength:2,components:1};case La:case Da:return{byteLength:2,components:4};case Bn:case Ia:case Kt:return{byteLength:4,components:1};case Ml:case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function df(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,dp=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,zm=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:xf,alphatest_pars_fragment:vf,aomap_fragment:_f,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:bf,begin_vertex:Sf,beginnormal_vertex:wf,bsdfs:Tf,iridescence_fragment:Ef,bumpmap_pars_fragment:Af,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:If,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:Uf,color_vertex:Ff,common:Nf,cube_uv_reflection_fragment:Bf,defaultnormal_vertex:Of,displacementmap_pars_vertex:zf,displacementmap_vertex:Vf,emissivemap_fragment:kf,emissivemap_pars_fragment:Gf,colorspace_fragment:Hf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:sp,envmap_vertex:Jf,fog_vertex:$f,fog_pars_vertex:Kf,fog_fragment:jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:rp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:vp,map_fragment:_p,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:bp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Ep,morphnormal_vertex:Ap,morphtarget_pars_vertex:Cp,morphtarget_vertex:Rp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:zp,opaque_fragment:Vp,packing:kp,premultiplied_alpha_fragment:Gp,project_vertex:Hp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Jp,shadowmap_vertex:$p,shadowmask_pars_fragment:Kp,skinbase_vertex:jp,skinning_pars_vertex:Qp,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:rm,tonemapping_pars_fragment:sm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:vm,depth_frag:_m,distanceRGBA_vert:ym,distanceRGBA_frag:Mm,equirect_vert:bm,equirect_frag:Sm,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Em,meshbasic_frag:Am,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Fm,meshphysical_vert:Nm,meshphysical_frag:Bm,meshtoon_vert:Om,meshtoon_frag:zm,points_vert:Vm,points_frag:km,shadow_vert:Gm,shadow_frag:Hm,sprite_vert:Wm,sprite_frag:Xm},be={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},On={basic:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new De(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:jt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:jt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:jt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new De(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:jt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:jt([be.points,be.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:jt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:jt([be.common,be.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:jt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:jt([be.sprite,be.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:jt([be.common,be.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:jt([be.lights,be.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};On.physical={uniforms:jt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var fo={r:0,b:0,g:0},Vi=new vn,qm=new rt;function Ym(i,e,t,n,r,s,o){let a=new De(0),c=s===!0?0:1,l,h,u=null,p=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,T=g(y);T===null?f(a,c):T&&T.isColor&&(f(T,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===ms)?(h===void 0&&(h=new tt(new xr(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:zi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Vi.copy(_.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Vi)),h.material.toneMapped=ht.getTransfer(T.colorSpace)!==ft,(u!==T||p!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,p=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new tt(new Cn(2,2),new pt({name:"BackgroundMaterial",uniforms:zi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(T.colorSpace)!==ft,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||p!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,p=T.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,_){y.getRGB(fo,Pl(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:x,addToRenderList:m,dispose:v}}function Zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(M,R,D,I,U){let O=!1,F=u(I,D,R);s!==F&&(s=F,l(s.object)),O=d(M,I,D,U),O&&g(M,I,D,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(M,R,D,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,D){let I=D.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let O=U[R.id];O===void 0&&(O={},U[R.id]=O);let F=O[I];return F===void 0&&(F=p(c()),O[I]=F),F}function p(M){let R=[],D=[],I=[];for(let U=0;U<t;U++)R[U]=0,D[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,R,D,I){let U=s.attributes,O=R.attributes,F=0,H=D.getAttributes();for(let z in H)if(H[z].location>=0){let Q=U[z],ne=O[z];if(ne===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;F++}return s.attributesNum!==F||s.index!==I}function g(M,R,D,I){let U={},O=R.attributes,F=0,H=D.getAttributes();for(let z in H)if(H[z].location>=0){let Q=O[z];Q===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));let ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),U[z]=ne,F++}s.attributes=U,s.attributesNum=F,s.index=I}function x(){let M=s.newAttributes;for(let R=0,D=M.length;R<D;R++)M[R]=0}function m(M){f(M,0)}function f(M,R){let D=s.newAttributes,I=s.enabledAttributes,U=s.attributeDivisors;D[M]=1,I[M]===0&&(i.enableVertexAttribArray(M),I[M]=1),U[M]!==R&&(i.vertexAttribDivisor(M,R),U[M]=R)}function v(){let M=s.newAttributes,R=s.enabledAttributes;for(let D=0,I=R.length;D<I;D++)R[D]!==M[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function y(M,R,D,I,U,O,F){F===!0?i.vertexAttribIPointer(M,R,D,U,O):i.vertexAttribPointer(M,R,D,I,U,O)}function _(M,R,D,I){x();let U=I.attributes,O=D.getAttributes(),F=R.defaultAttributeValues;for(let H in O){let z=O[H];if(z.location>=0){let W=U[H];if(W===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let Q=W.normalized,ne=W.itemSize,fe=e.get(W);if(fe===void 0)continue;let Ee=fe.buffer,Ue=fe.type,Fe=fe.bytesPerElement,q=Ue===i.INT||Ue===i.UNSIGNED_INT||W.gpuType===Ia;if(W.isInterleavedBufferAttribute){let J=W.data,ve=J.stride,ge=W.offset;if(J.isInstancedInterleavedBuffer){for(let _e=0;_e<z.locationSize;_e++)f(z.location+_e,J.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<z.locationSize;_e++)m(z.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let _e=0;_e<z.locationSize;_e++)y(z.location+_e,ne/z.locationSize,Ue,Q,ve*Fe,(ge+ne/z.locationSize*_e)*Fe,q)}else{if(W.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)f(z.location+J,W.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let J=0;J<z.locationSize;J++)y(z.location+J,ne/z.locationSize,Ue,Q,ne*Fe,ne/z.locationSize*J*Fe,q)}}else if(F!==void 0){let Q=F[H];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}v()}function T(){C();for(let M in n){let R=n[M];for(let D in R){let I=R[D];for(let U in I)h(I[U].object),delete I[U];delete R[D]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let D in R){let I=R[D];for(let U in I)h(I[U].object),delete I[U];delete R[D]}delete n[M.id]}function E(M){for(let R in n){let D=n[R];if(D[M.id]===void 0)continue;let I=D[M.id];for(let U in I)h(I[U].object),delete I[U];delete D[M.id]}}function C(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Jm(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $m(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==bt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Rt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==sn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Kt&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function Km(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Wt,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||r;return r=p,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:n,y=v*4,_=f.clippingState||null;c.value=_,_=h(g,p,y,d);for(let T=0;T!==y;++T)_[T]=t[T];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=d+x*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function jm(i){let e=new WeakMap;function t(o,a){return a===Sr?o.mapping=Bi:a===Ra&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sr||a===Ra)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new aa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Rr=4,Eh=[.125,.215,.35,.446,.526,.582],Hi=20,Fl=new nn,Ah=new De,Nl=null,Bl=0,Ol=0,zl=!1,Gi=(1+Math.sqrt(5))/2,Cr=1/Gi,Ch=[new B(-Gi,Cr,0),new B(Gi,Cr,0),new B(-Cr,0,Gi),new B(Cr,0,Gi),new B(0,Gi,-Cr),new B(0,Gi,Cr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Qm=new B,Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Qm}=s;Nl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nl,Bl,Ol),this._renderer.xr.enabled=zl,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dt,minFilter:dt,generateMipmaps:!1,type:Rt,format:bt,colorSpace:Kn,depthBuffer:!1},r=Rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(s)),this._blurMaterial=tg(s,e,t)}return r}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,n,r,s){let c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(Ah),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Fn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new tt(new xr,x),f=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,f=!0):(x.color.copy(Ah),f=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let T=this._cubeSize;po(r,_*T,y>2?T:0,T,T),u.setRenderTarget(r),f&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Bi||e.mapping===Oi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;po(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Fl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ch[(r-s-1)%Ch.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[r],l),p=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Hi-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Hi;m>Hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let f=[],v=0;for(let E=0;E<Hi;++E){let C=E/x,b=Math.exp(-C*C/2);f.push(b),E===0?v+=b:E<m&&(v+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let _=this._sizeLods[r],T=3*_*(r>y-Rr?r-y+Rr:0),S=4*(this._cubeSize-_);po(t,T,S,3*_,2*_),c.setRenderTarget(t),c.render(u,Fl)}};function eg(i){let e=[],t=[],n=[],r=i,s=i-Rr+1+Eh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Rr?c=Eh[o-i+Rr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,f=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(f*g*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,C=S>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];v.set(b,x*g*S),y.set(p,m*g*S);let M=[S,S,S,S,S,S];_.set(M,f*g*S)}let T=new _t;T.setAttribute("position",new xt(v,x)),T.setAttribute("uv",new xt(y,m)),T.setAttribute("faceIndex",new xt(_,f)),e.push(T),r>Rr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rh(i,e,t){let n=new Tt(i,e,t);return n.texture.mapping=ms,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function tg(i,e,t){let n=new Float32Array(Hi),r=new B(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Ph(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Ih(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function ng(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sr||c===Ra,h=c===Bi||c===Oi;if(l||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ir(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Ir(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function rg(i,e,t,n){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function l(u){let p=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],S=v[y+1],E=v[y+2];p.push(T,S,S,E,E,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,S=y+1,E=y+2;p.push(T,S,S,E,E,T)}}else return;let m=new(Rl(p)?ss:rs)(p,1);m.version=x;let f=s.get(u);f&&e.remove(f),s.set(u,m)}function h(u){let p=s.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function sg(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function l(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,p*o,g),t.update(d,n,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];t.update(m,n,1)}function u(p,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,d[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,x,0,g);let f=0;for(let v=0;v<g;v++)f+=d[v]*x[v];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ag(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function og(i,e,t){let n=new WeakMap,r=new vt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*u),E=new es(S,_,T,u);E.type=Kt,E.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let R=m[M],D=f[M],I=v[M],U=_*T*4*M;for(let O=0;O<R.count;O++){let F=O*C;d===!0&&(r.fromBufferAttribute(R,O),S[U+F+0]=r.x,S[U+F+1]=r.y,S[U+F+2]=r.z,S[U+F+3]=0),g===!0&&(r.fromBufferAttribute(D,O),S[U+F+4]=r.x,S[U+F+5]=r.y,S[U+F+6]=r.z,S[U+F+7]=0),x===!0&&(r.fromBufferAttribute(I,O),S[U+F+8]=r.x,S[U+F+9]=r.y,S[U+F+10]=r.z,S[U+F+11]=I.itemSize===4?r.w:1)}}p={count:u,texture:E,size:new Ke(_,T)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function lg(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var $h=new $t,Lh=new Di(1,1),Kh=new es,jh=new Li,Qh=new os,Dh=[],Uh=[],Fh=new Float32Array(16),Nh=new Float32Array(9),Bh=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Dh[r];if(s===void 0&&(s=new Float32Array(r),Dh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xo(i,e){let t=Uh[e];t===void 0&&(t=new Int32Array(e),Uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Dt(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),Dt(t,n)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Dt(t,n)}}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Lh.compareFunction=Tl,s=Lh):s=$h,t.setTexture2D(e||s,r)}function Tg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||jh,r)}function Eg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Qh,r)}function Ag(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Kh,r)}function Cg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Pg(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ig(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function Dg(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ug(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fg(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ng(i,e){i.uniform1iv(this.addr,e)}function Bg(i,e){i.uniform2iv(this.addr,e)}function Og(i,e){i.uniform3iv(this.addr,e)}function zg(i,e){i.uniform4iv(this.addr,e)}function Vg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Gg(i,e){i.uniform3uiv(this.addr,e)}function Hg(i,e){i.uniform4uiv(this.addr,e)}function Wg(i,e,t){let n=this.cache,r=e.length,s=xo(t,r);Lt(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||$h,s[o])}function Xg(i,e,t){let n=this.cache,r=e.length,s=xo(t,r);Lt(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||jh,s[o])}function qg(i,e,t){let n=this.cache,r=e.length,s=xo(t,r);Lt(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Qh,s[o])}function Yg(i,e,t){let n=this.cache,r=e.length,s=xo(t,r);Lt(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Kh,s[o])}function Zg(i){switch(i){case 5126:return Rg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Ng;case 35667:case 35671:return Bg;case 35668:case 35672:return Og;case 35669:case 35673:return zg;case 5125:return Vg;case 36294:return kg;case 36295:return Gg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}},Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}},Hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function Jg(i,e,t){let n=i.name,r=n.length;for(Vl.lastIndex=0;;){let s=Vl.exec(n),o=Vl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Oh(t,l===void 0?new kl(a,i,e):new Gl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Hl(a),Oh(t,u)),t=u}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Jg(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $g=37297,Kg=0;function jg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vh=new Je;function Qg(i){ht._getMatrix(Vh,ht.workingColorSpace,i);let e=`mat3( ${Vh.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+jg(i.getShaderSource(e),a)}else return s}function e0(i,e){let t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t0(i,e){let t;switch(e){case rh:t="Linear";break;case sh:t="Reinhard";break;case ah:t="Cineon";break;case Ca:t="ACESFilmic";break;case lh:t="AgX";break;case ch:t="Neutral";break;case oh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mo=new B;function n0(){ht.getLuminanceCoefficients(mo);let i=mo.x.toFixed(4),e=mo.y.toFixed(4),t=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function r0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function bs(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(a0,l0)}var o0=new Map;function l0(i,e){let t=Ye[e];if(t===void 0){let n=o0.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wl(t)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(i){return i.replace(c0,h0)}function h0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function u0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ya?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function d0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bi:case Oi:e="ENVMAP_TYPE_CUBE";break;case ms:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:e="ENVMAP_MODE_REFRACTION";break}return e}function p0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Aa:e="ENVMAP_BLENDING_MULTIPLY";break;case nh:e="ENVMAP_BLENDING_MIX";break;case ih:e="ENVMAP_BLENDING_ADD";break}return e}function m0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function g0(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=u0(t),l=d0(t),h=f0(t),u=p0(t),p=m0(t),d=i0(t),g=r0(s),x=r.createProgram(),m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),f.length>0&&(f+=`
`)):(m=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),f=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ni?t0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,e0("linearToOutputTexel",t.outputColorSpace),n0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),o=Wl(o),o=Gh(o,t),o=Hh(o,t),a=Wl(a),a=Gh(a,t),a=Hh(a,t),o=Wh(o),a=Wh(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+m+o,_=v+f+a,T=zh(r,r.VERTEX_SHADER,y),S=zh(r,r.FRAGMENT_SHADER,_);r.attachShader(x,T),r.attachShader(x,S),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(x)||"",I=r.getShaderInfoLog(T)||"",U=r.getShaderInfoLog(S)||"",O=D.trim(),F=I.trim(),H=U.trim(),z=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,S);else{let Q=kh(r,T,"vertex"),ne=kh(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Q+`
`+ne)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(W=!1);W&&(R.diagnostics={runnable:z,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:f}})}r.deleteShader(T),r.deleteShader(S),C=new Pr(r,x),b=s0(r,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,$g)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var x0=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ql(e),t.set(e,n)),n}},ql=class{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}};function v0(i,e,t,n,r,s,o){let a=new ns,c=new Xl,l=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,R,D,I){let U=D.fog,O=I.geometry,F=b.isMeshStandardMaterial?D.environment:null,H=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),z=H&&H.mapping===ms?H.image.height:null,W=g[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ne=Q!==void 0?Q.length:0,fe=0;O.morphAttributes.position!==void 0&&(fe=1),O.morphAttributes.normal!==void 0&&(fe=2),O.morphAttributes.color!==void 0&&(fe=3);let Ee,Ue,Fe,q;if(W){let je=On[W];Ee=je.vertexShader,Ue=je.fragmentShader}else Ee=b.vertexShader,Ue=b.fragmentShader,c.update(b),Fe=c.getVertexShaderID(b),q=c.getFragmentShaderID(b);let J=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),ge=I.isInstancedMesh===!0,_e=I.isBatchedMesh===!0,Ge=!!b.map,ct=!!b.matcap,L=!!H,at=!!b.aoMap,ee=!!b.lightMap,pe=!!b.bumpMap,se=!!b.normalMap,de=!!b.displacementMap,te=!!b.emissiveMap,ie=!!b.metalnessMap,He=!!b.roughnessMap,et=b.anisotropy>0,P=b.clearcoat>0,w=b.dispersion>0,k=b.iridescence>0,$=b.sheen>0,j=b.transmission>0,Z=et&&!!b.anisotropyMap,Ie=P&&!!b.clearcoatMap,he=P&&!!b.clearcoatNormalMap,Te=P&&!!b.clearcoatRoughnessMap,Re=k&&!!b.iridescenceMap,ce=k&&!!b.iridescenceThicknessMap,ye=$&&!!b.sheenColorMap,ze=$&&!!b.sheenRoughnessMap,Ae=!!b.specularMap,ue=!!b.specularColorMap,Oe=!!b.specularIntensityMap,N=j&&!!b.transmissionMap,oe=j&&!!b.thicknessMap,me=!!b.gradientMap,we=!!b.alphaMap,re=b.alphaTest>0,K=!!b.alphaHash,Ce=!!b.extensions,We=ni;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(We=i.toneMapping);let Xe={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:Ue,defines:b.defines,customVertexShaderID:Fe,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:_e,batchingColor:_e&&I._colorsTexture!==null,instancing:ge,instancingColor:ge&&I.instanceColor!==null,instancingMorph:ge&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Kn,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:ct,envMap:L,envMapMode:L&&H.mapping,envMapCubeUVHeight:z,aoMap:at,lightMap:ee,bumpMap:pe,normalMap:se,displacementMap:p&&de,emissiveMap:te,normalMapObjectSpace:se&&b.normalMapType===fh,normalMapTangentSpace:se&&b.normalMapType===uo,metalnessMap:ie,roughnessMap:He,anisotropy:et,anisotropyMap:Z,clearcoat:P,clearcoatMap:Ie,clearcoatNormalMap:he,clearcoatRoughnessMap:Te,dispersion:w,iridescence:k,iridescenceMap:Re,iridescenceThicknessMap:ce,sheen:$,sheenColorMap:ye,sheenRoughnessMap:ze,specularMap:Ae,specularColorMap:ue,specularIntensityMap:Oe,transmission:j,transmissionMap:N,thicknessMap:oe,gradientMap:me,opaque:b.transparent===!1&&b.blending===Pi&&b.alphaToCoverage===!1,alphaMap:we,alphaTest:re,alphaHash:K,combine:b.combine,mapUv:Ge&&x(b.map.channel),aoMapUv:at&&x(b.aoMap.channel),lightMapUv:ee&&x(b.lightMap.channel),bumpMapUv:pe&&x(b.bumpMap.channel),normalMapUv:se&&x(b.normalMap.channel),displacementMapUv:de&&x(b.displacementMap.channel),emissiveMapUv:te&&x(b.emissiveMap.channel),metalnessMapUv:ie&&x(b.metalnessMap.channel),roughnessMapUv:He&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:Ie&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(b.sheenRoughnessMap.channel),specularMapUv:Ae&&x(b.specularMap.channel),specularColorMapUv:ue&&x(b.specularColorMap.channel),specularIntensityMapUv:Oe&&x(b.specularIntensityMap.channel),transmissionMapUv:N&&x(b.transmissionMap.channel),thicknessMapUv:oe&&x(b.thicknessMap.channel),alphaMapUv:we&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(se||et),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Ge||we),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&ht.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:te&&b.emissiveMap.isVideoTexture===!0&&ht.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mt,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ce&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&b.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],R;if(M){let D=On[M];R=wh.clone(D.uniforms)}else R=b.uniforms;return R}function T(b,M){let R;for(let D=0,I=h.length;D<I;D++){let U=h[D];if(U.cacheKey===M){R=U,++R.usedTimes;break}}return R===void 0&&(R=new g0(i,M,b,s),h.push(R)),R}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:C}}function _0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function y0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,p,d,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,p,d,g,x,m){let f=o(u,p,d,g,x,m);d.transmission>0?n.push(f):d.transparent===!0?r.push(f):t.push(f)}function c(u,p,d,g,x,m){let f=o(u,p,d,g,x,m);d.transmission>0?n.unshift(f):d.transparent===!0?r.unshift(f):t.unshift(f)}function l(u,p){t.length>1&&t.sort(u||y0),n.length>1&&n.sort(p||qh),r.length>1&&r.sort(p||qh)}function h(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function M0(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Yh,i.set(n,[o])):r>=s.length?(o=new Yh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function b0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new De};break;case"SpotLight":t={position:new B,direction:new B,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function S0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var w0=0;function T0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E0(i){let e=new b0,t=S0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let r=new B,s=new rt,o=new rt;function a(l){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,f=0,v=0,y=0,_=0,T=0,S=0,E=0;l.sort(T0);for(let b=0,M=l.length;b<M;b++){let R=l[b],D=R.color,I=R.intensity,U=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*I,u+=D.g*I,p+=D.b*I;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],I);E++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,z=t.get(R);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=F,d++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(D).multiplyScalar(I),F.distance=U,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[x]=F;let H=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,H.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=H.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,_++}x++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(D).multiplyScalar(I),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let H=R.shadow,z=t.get(R);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(I),F.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[f]=F,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=E,n.version=w0++)}function c(l,h){let u=0,p=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let y=l[f];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Zh(i){let e=new E0(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function A0(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Zh(i),e.set(r,[a])):s>=o.length?(a=new Zh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var C0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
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
}`;function P0(i,e,t){let n=new xi,r=new Ke,s=new Ke,o=new vt,a=new la({depthPacking:dh}),c=new ca,l={},h=t.maxTextureSize,u={[$n]:rn,[rn]:$n,[mt]:mt},p=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:C0,fragmentShader:R0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let f=this.type;this.render=function(S,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Rn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=f!==Nn&&this.type===Nn,U=f===Nn&&this.type!==Nn;for(let O=0,F=S.length;O<F;O++){let H=S[O],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let W=z.getFrameExtents();if(r.multiply(W),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,z.mapSize.y=s.y)),z.map===null||I===!0||U===!0){let ne=this.type!==Nn?{minFilter:At,magFilter:At}:{};z.map!==null&&z.map.dispose(),z.map=new Tt(r.x,r.y,ne),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Q=z.getViewportCount();for(let ne=0;ne<Q;ne++){let fe=z.getViewport(ne);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),D.viewport(o),z.updateMatrices(H,ne),n=z.getFrustum(),_(E,C,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===Nn&&v(z,C),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,R)};function v(S,E){let C=e.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Tt(r.x,r.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,C,p,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,C,d,x,null)}function y(S,E,C,b){let M=null,R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=M.uuid,I=E.uuid,U=l[D];U===void 0&&(U={},l[D]=U);let O=U[I];O===void 0&&(O=M.clone(),U[I]=O,E.addEventListener("dispose",T)),M=O}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Nn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=C}return M}function _(S,E,C,b,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Nn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let I=e.update(S),U=S.material;if(Array.isArray(U)){let O=I.groups;for(let F=0,H=O.length;F<H;F++){let z=O[F],W=U[z.materialIndex];if(W&&W.visible){let Q=y(S,W,b,M);S.onBeforeShadow(i,S,E,C,I,Q,z),i.renderBufferDirect(C,null,I,Q,S,z),S.onAfterShadow(i,S,E,C,I,Q,z)}}}else if(U.visible){let O=y(S,U,b,M);S.onBeforeShadow(i,S,E,C,I,O,null),i.renderBufferDirect(C,null,I,O,S,null),S.onAfterShadow(i,S,E,C,I,O,null)}}let D=S.children;for(let I=0,U=D.length;I<U;I++)_(D[I],E,C,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let C in l){let b=l[C],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var I0={[Ma]:br,[ba]:Ta,[Sa]:Ea,[Ii]:wa,[br]:Ma,[Ta]:ba,[Ea]:Sa,[wa]:Ii};function L0(i,e){function t(){let N=!1,oe=new vt,me=null,we=new vt(0,0,0,0);return{setMask:function(re){me!==re&&!N&&(i.colorMask(re,re,re,re),me=re)},setLocked:function(re){N=re},setClear:function(re,K,Ce,We,Xe){Xe===!0&&(re*=We,K*=We,Ce*=We),oe.set(re,K,Ce,We),we.equals(oe)===!1&&(i.clearColor(re,K,Ce,We),we.copy(oe))},reset:function(){N=!1,me=null,we.set(-1,0,0,0)}}}function n(){let N=!1,oe=!1,me=null,we=null,re=null;return{setReversed:function(K){if(oe!==K){let Ce=e.get("EXT_clip_control");K?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),oe=K;let We=re;re=null,this.setClear(We)}},getReversed:function(){return oe},setTest:function(K){K?J(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(K){me!==K&&!N&&(i.depthMask(K),me=K)},setFunc:function(K){if(oe&&(K=I0[K]),we!==K){switch(K){case Ma:i.depthFunc(i.NEVER);break;case br:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=K}},setLocked:function(K){N=K},setClear:function(K){re!==K&&(oe&&(K=1-K),i.clearDepth(K),re=K)},reset:function(){N=!1,me=null,we=null,re=null,oe=!1}}}function r(){let N=!1,oe=null,me=null,we=null,re=null,K=null,Ce=null,We=null,Xe=null;return{setTest:function(je){N||(je?J(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(je){oe!==je&&!N&&(i.stencilMask(je),oe=je)},setFunc:function(je,Yt,kt){(me!==je||we!==Yt||re!==kt)&&(i.stencilFunc(je,Yt,kt),me=je,we=Yt,re=kt)},setOp:function(je,Yt,kt){(K!==je||Ce!==Yt||We!==kt)&&(i.stencilOp(je,Yt,kt),K=je,Ce=Yt,We=kt)},setLocked:function(je){N=je},setClear:function(je){Xe!==je&&(i.clearStencil(je),Xe=je)},reset:function(){N=!1,oe=null,me=null,we=null,re=null,K=null,Ce=null,We=null,Xe=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,v=null,y=null,_=null,T=null,S=null,E=new De(0,0,0),C=0,b=!1,M=null,R=null,D=null,I=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=H>=2);let W=null,Q={},ne=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Ee=new vt().fromArray(ne),Ue=new vt().fromArray(fe);function Fe(N,oe,me,we){let re=new Uint8Array(4),K=i.createTexture();i.bindTexture(N,K),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<me;Ce++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(oe+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return K}let q={};q[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Ii),pe(!1),se(fl),J(i.CULL_FACE),at(Rn);function J(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ve(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ge(N,oe){return u[N]!==oe?(i.bindFramebuffer(N,oe),u[N]=oe,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function _e(N,oe){let me=d,we=!1;if(N){me=p.get(oe),me===void 0&&(me=[],p.set(oe,me));let re=N.textures;if(me.length!==re.length||me[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Ce=re.length;K<Ce;K++)me[K]=i.COLOR_ATTACHMENT0+K;me.length=re.length,we=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,we=!0);we&&i.drawBuffers(me)}function Ge(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let ct={[gi]:i.FUNC_ADD,[zc]:i.FUNC_SUBTRACT,[Vc]:i.FUNC_REVERSE_SUBTRACT};ct[kc]=i.MIN,ct[Gc]=i.MAX;let L={[Hc]:i.ZERO,[Wc]:i.ONE,[Xc]:i.SRC_COLOR,[js]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[Jc]:i.DST_COLOR,[Yc]:i.DST_ALPHA,[qc]:i.ONE_MINUS_SRC_COLOR,[Qs]:i.ONE_MINUS_SRC_ALPHA,[$c]:i.ONE_MINUS_DST_COLOR,[Zc]:i.ONE_MINUS_DST_ALPHA,[jc]:i.CONSTANT_COLOR,[Qc]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[th]:i.ONE_MINUS_CONSTANT_ALPHA};function at(N,oe,me,we,re,K,Ce,We,Xe,je){if(N===Rn){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),N!==Oc){if(N!==m||je!==b){if((f!==gi||_!==gi)&&(i.blendEquation(i.FUNC_ADD),f=gi,_=gi),je)switch(N){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFunc(i.ONE,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,T=null,S=null,E.set(0,0,0),C=0,m=N,b=je}return}re=re||oe,K=K||me,Ce=Ce||we,(oe!==f||re!==_)&&(i.blendEquationSeparate(ct[oe],ct[re]),f=oe,_=re),(me!==v||we!==y||K!==T||Ce!==S)&&(i.blendFuncSeparate(L[me],L[we],L[K],L[Ce]),v=me,y=we,T=K,S=Ce),(We.equals(E)===!1||Xe!==C)&&(i.blendColor(We.r,We.g,We.b,Xe),E.copy(We),C=Xe),m=N,b=!1}function ee(N,oe){N.side===mt?ve(i.CULL_FACE):J(i.CULL_FACE);let me=N.side===rn;oe&&(me=!me),pe(me),N.blending===Pi&&N.transparent===!1?at(Rn):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let we=N.stencilWrite;a.setTest(we),we&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function se(N){N!==Nc?(J(i.CULL_FACE),N!==R&&(N===fl?i.cullFace(i.BACK):N===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),R=N}function de(N){N!==D&&(F&&i.lineWidth(N),D=N)}function te(N,oe,me){N?(J(i.POLYGON_OFFSET_FILL),(I!==oe||U!==me)&&(i.polygonOffset(oe,me),I=oe,U=me)):ve(i.POLYGON_OFFSET_FILL)}function ie(N){N?J(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function He(N){N===void 0&&(N=i.TEXTURE0+O-1),W!==N&&(i.activeTexture(N),W=N)}function et(N,oe,me){me===void 0&&(W===null?me=i.TEXTURE0+O-1:me=W);let we=Q[me];we===void 0&&(we={type:void 0,texture:void 0},Q[me]=we),(we.type!==N||we.texture!==oe)&&(W!==me&&(i.activeTexture(me),W=me),i.bindTexture(N,oe||q[N]),we.type=N,we.texture=oe)}function P(){let N=Q[W];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(N){Ee.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ee.copy(N))}function ze(N){Ue.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ue.copy(N))}function Ae(N,oe){let me=l.get(oe);me===void 0&&(me=new WeakMap,l.set(oe,me));let we=me.get(N);we===void 0&&(we=i.getUniformBlockIndex(oe,N.name),me.set(N,we))}function ue(N,oe){let we=l.get(oe).get(N);c.get(oe)!==we&&(i.uniformBlockBinding(oe,we,N.__bindingPointIndex),c.set(oe,we))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,Q={},u={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,v=null,y=null,_=null,T=null,S=null,E=new De(0,0,0),C=0,b=!1,M=null,R=null,D=null,I=null,U=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:ve,bindFramebuffer:ge,drawBuffers:_e,useProgram:Ge,setBlending:at,setMaterial:ee,setFlipSided:pe,setCullFace:se,setLineWidth:de,setPolygonOffset:te,setScissorTest:ie,activeTexture:He,bindTexture:et,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:k,texImage2D:Re,texImage3D:ce,updateUBOMapping:Ae,uniformBlockBinding:ue,texStorage2D:he,texStorage3D:Te,texSubImage2D:$,texSubImage3D:j,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ie,scissor:ye,viewport:ze,reset:Oe}}function D0(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):pr("canvas")}function x(P,w,k){let $=1,j=et(P);if((j.width>k||j.height>k)&&($=k/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor($*j.width),Ie=Math.floor($*j.height);u===void 0&&(u=g(Z,Ie));let he=w?g(Z,Ie):u;return he.width=Z,he.height=Ie,he.getContext("2d").drawImage(P,0,0,Z,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+Ie+")."),he}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,w,k,$,j=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=w;if(w===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),w===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let Ie=j?jr:ht.getTransfer($);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=Ie===ft?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(P,w){let k;return P?w===null||w===Bn||w===Tr?k=i.DEPTH24_STENCIL8:w===Kt?k=i.DEPTH32F_STENCIL8:w===wr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bn||w===Tr?k=i.DEPTH_COMPONENT24:w===Kt?k=i.DEPTH_COMPONENT32F:w===wr&&(k=i.DEPTH_COMPONENT16),k}function T(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==At&&P.minFilter!==dt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){let w=P.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function E(P){let w=P.target;w.removeEventListener("dispose",E),M(w)}function C(P){let w=n.get(P);if(w.__webglInit===void 0)return;let k=P.source,$=p.get(k);if($){let j=$[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(P),Object.keys($).length===0&&p.delete(k)}n.remove(P)}function b(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let k=P.source,$=p.get(k);delete $[w.__cacheKey],o.memory.textures--}function M(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let j=0;j<w.__webglFramebuffer[$].length;j++)i.deleteFramebuffer(w.__webglFramebuffer[$][j]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=P.textures;for(let $=0,j=k.length;$<j;$++){let Z=n.get(k[$]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(P)}let R=0;function D(){R=0}function I(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function U(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function O(P,w){let k=n.get(P);if(P.isVideoTexture&&ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,P,w);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function F(P,w){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){q(k,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function H(P,w){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){q(k,P,w);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function z(P,w){let k=n.get(P);if(P.version>0&&k.__version!==P.version){J(k,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let W={[Xt]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},Q={[At]:i.NEAREST,[hh]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[dt]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[Ct]:i.LINEAR_MIPMAP_LINEAR},ne={[ph]:i.NEVER,[yh]:i.ALWAYS,[mh]:i.LESS,[Tl]:i.LEQUAL,[gh]:i.EQUAL,[_h]:i.GEQUAL,[xh]:i.GREATER,[vh]:i.NOTEQUAL};function fe(P,w){if(w.type===Kt&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===dt||w.magFilter===Pa||w.magFilter===gs||w.magFilter===Ct||w.minFilter===dt||w.minFilter===Pa||w.minFilter===gs||w.minFilter===Ct)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,W[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Q[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===At||w.minFilter!==gs&&w.minFilter!==Ct||w.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ee(P,w){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S));let $=w.source,j=p.get($);j===void 0&&(j={},p.set($,j));let Z=U(w);if(Z!==P.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[Z].usedTimes++;let Ie=j[P.__cacheKey];Ie!==void 0&&(j[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(w)),P.__cacheKey=Z,P.__webglTexture=j[Z].texture}return k}function Ue(P,w,k){return Math.floor(Math.floor(P/k)/w)}function Fe(P,w,k,$){let Z=P.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,k,$,w.data);else{Z.sort((ce,ye)=>ce.start-ye.start);let Ie=0;for(let ce=1;ce<Z.length;ce++){let ye=Z[Ie],ze=Z[ce],Ae=ye.start+ye.count,ue=Ue(ze.start,w.width,4),Oe=Ue(ye.start,w.width,4);ze.start<=Ae+1&&ue===Oe&&Ue(ze.start+ze.count-1,w.width,4)===ue?ye.count=Math.max(ye.count,ze.start+ze.count-ye.start):(++Ie,Z[Ie]=ze)}Z.length=Ie+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ce=0,ye=Z.length;ce<ye;ce++){let ze=Z[ce],Ae=Math.floor(ze.start/4),ue=Math.ceil(ze.count/4),Oe=Ae%w.width,N=Math.floor(Ae/w.width),oe=ue,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Oe,N,oe,me,k,$,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function q(P,w,k){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);let j=Ee(P,w),Z=w.source;t.bindTexture($,P.__webglTexture,i.TEXTURE0+k);let Ie=n.get(Z);if(Z.version!==Ie.__version||j===!0){t.activeTexture(i.TEXTURE0+k);let he=ht.getPrimaries(ht.workingColorSpace),Te=w.colorSpace===ii?null:ht.getPrimaries(w.colorSpace),Re=w.colorSpace===ii||he===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ce=x(w.image,!1,r.maxTextureSize);ce=He(w,ce);let ye=s.convert(w.format,w.colorSpace),ze=s.convert(w.type),Ae=y(w.internalFormat,ye,ze,w.colorSpace,w.isVideoTexture);fe($,w);let ue,Oe=w.mipmaps,N=w.isVideoTexture!==!0,oe=Ie.__version===void 0||j===!0,me=Z.dataReady,we=T(w,ce);if(w.isDepthTexture)Ae=_(w.format===Er,w.type),oe&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ae,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ce.width,ce.height,0,ye,ze,null));else if(w.isDataTexture)if(Oe.length>0){N&&oe&&t.texStorage2D(i.TEXTURE_2D,we,Ae,Oe[0].width,Oe[0].height);for(let re=0,K=Oe.length;re<K;re++)ue=Oe[re],N?me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,ye,ze,ue.data):t.texImage2D(i.TEXTURE_2D,re,Ae,ue.width,ue.height,0,ye,ze,ue.data);w.generateMipmaps=!1}else N?(oe&&t.texStorage2D(i.TEXTURE_2D,we,Ae,ce.width,ce.height),me&&Fe(w,ce,ye,ze)):t.texImage2D(i.TEXTURE_2D,0,Ae,ce.width,ce.height,0,ye,ze,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){N&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ae,Oe[0].width,Oe[0].height,ce.depth);for(let re=0,K=Oe.length;re<K;re++)if(ue=Oe[re],w.format!==bt)if(ye!==null)if(N){if(me)if(w.layerUpdates.size>0){let Ce=Ul(ue.width,ue.height,w.format,w.type);for(let We of w.layerUpdates){let Xe=ue.data.subarray(We*Ce/ue.data.BYTES_PER_ELEMENT,(We+1)*Ce/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,We,ue.width,ue.height,1,ye,Xe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ue.width,ue.height,ce.depth,ye,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ae,ue.width,ue.height,ce.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ue.width,ue.height,ce.depth,ye,ze,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ae,ue.width,ue.height,ce.depth,0,ye,ze,ue.data)}else{N&&oe&&t.texStorage2D(i.TEXTURE_2D,we,Ae,Oe[0].width,Oe[0].height);for(let re=0,K=Oe.length;re<K;re++)ue=Oe[re],w.format!==bt?ye!==null?N?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,ye,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ae,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ue.width,ue.height,ye,ze,ue.data):t.texImage2D(i.TEXTURE_2D,re,Ae,ue.width,ue.height,0,ye,ze,ue.data)}else if(w.isDataArrayTexture)if(N){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ae,ce.width,ce.height,ce.depth),me)if(w.layerUpdates.size>0){let re=Ul(ce.width,ce.height,w.format,w.type);for(let K of w.layerUpdates){let Ce=ce.data.subarray(K*re/ce.data.BYTES_PER_ELEMENT,(K+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ce.width,ce.height,1,ye,ze,Ce)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,ze,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ce.width,ce.height,ce.depth,0,ye,ze,ce.data);else if(w.isData3DTexture)N?(oe&&t.texStorage3D(i.TEXTURE_3D,we,Ae,ce.width,ce.height,ce.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,ze,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ce.width,ce.height,ce.depth,0,ye,ze,ce.data);else if(w.isFramebufferTexture){if(oe)if(N)t.texStorage2D(i.TEXTURE_2D,we,Ae,ce.width,ce.height);else{let re=ce.width,K=ce.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ae,re,K,0,ye,ze,null),re>>=1,K>>=1}}else if(Oe.length>0){if(N&&oe){let re=et(Oe[0]);t.texStorage2D(i.TEXTURE_2D,we,Ae,re.width,re.height)}for(let re=0,K=Oe.length;re<K;re++)ue=Oe[re],N?me&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ye,ze,ue):t.texImage2D(i.TEXTURE_2D,re,Ae,ye,ze,ue);w.generateMipmaps=!1}else if(N){if(oe){let re=et(ce);t.texStorage2D(i.TEXTURE_2D,we,Ae,re.width,re.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,ze,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ye,ze,ce);m(w)&&f($),Ie.__version=Z.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function J(P,w,k){if(w.image.length!==6)return;let $=Ee(P,w),j=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let Z=n.get(j);if(j.version!==Z.__version||$===!0){t.activeTexture(i.TEXTURE0+k);let Ie=ht.getPrimaries(ht.workingColorSpace),he=w.colorSpace===ii?null:ht.getPrimaries(w.colorSpace),Te=w.colorSpace===ii||Ie===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Re=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let K=0;K<6;K++)!Re&&!ce?ye[K]=x(w.image[K],!0,r.maxCubemapSize):ye[K]=ce?w.image[K].image:w.image[K],ye[K]=He(w,ye[K]);let ze=ye[0],Ae=s.convert(w.format,w.colorSpace),ue=s.convert(w.type),Oe=y(w.internalFormat,Ae,ue,w.colorSpace),N=w.isVideoTexture!==!0,oe=Z.__version===void 0||$===!0,me=j.dataReady,we=T(w,ze);fe(i.TEXTURE_CUBE_MAP,w);let re;if(Re){N&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Oe,ze.width,ze.height);for(let K=0;K<6;K++){re=ye[K].mipmaps;for(let Ce=0;Ce<re.length;Ce++){let We=re[Ce];w.format!==bt?Ae!==null?N?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce,0,0,We.width,We.height,Ae,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce,Oe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce,0,0,We.width,We.height,Ae,ue,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce,Oe,We.width,We.height,0,Ae,ue,We.data)}}}else{if(re=w.mipmaps,N&&oe){re.length>0&&we++;let K=et(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Oe,K.width,K.height)}for(let K=0;K<6;K++)if(ce){N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ye[K].width,ye[K].height,Ae,ue,ye[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Oe,ye[K].width,ye[K].height,0,Ae,ue,ye[K].data);for(let Ce=0;Ce<re.length;Ce++){let Xe=re[Ce].image[K].image;N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce+1,0,0,Xe.width,Xe.height,Ae,ue,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce+1,Oe,Xe.width,Xe.height,0,Ae,ue,Xe.data)}}else{N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ae,ue,ye[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Oe,Ae,ue,ye[K]);for(let Ce=0;Ce<re.length;Ce++){let We=re[Ce];N?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce+1,0,0,Ae,ue,We.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ce+1,Oe,Ae,ue,We.image[K])}}}m(w)&&f(i.TEXTURE_CUBE_MAP),Z.__version=j.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ve(P,w,k,$,j,Z){let Ie=s.convert(k.format,k.colorSpace),he=s.convert(k.type),Te=y(k.internalFormat,Ie,he,k.colorSpace),Re=n.get(w),ce=n.get(k);if(ce.__renderTarget=w,!Re.__hasExternalTextures){let ye=Math.max(1,w.width>>Z),ze=Math.max(1,w.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Z,Te,ye,ze,w.depth,0,Ie,he,null):t.texImage2D(j,Z,Te,ye,ze,0,Ie,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,j,ce.__webglTexture,0,de(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,j,ce.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(P,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let $=w.depthTexture,j=$&&$.isDepthTexture?$.type:null,Z=_(w.stencilBuffer,j),Ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=de(w);te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,Z,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,P)}else{let $=w.textures;for(let j=0;j<$.length;j++){let Z=$[j],Ie=s.convert(Z.format,Z.colorSpace),he=s.convert(Z.type),Te=y(Z.internalFormat,Ie,he,Z.colorSpace),Re=de(w);k&&te(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Te,w.width,w.height):te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let j=$.__webglTexture,Z=de(w);if(w.depthTexture.format===dr)te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(w.depthTexture.format===Er)te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ge(P){let w=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=$}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let $=P.texture.mipmaps;$&&$.length>0?_e(w.__webglFramebuffer[0],P):_e(w.__webglFramebuffer,P)}else if(k){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),ge(w.__webglDepthbuffer[$],P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else{let $=P.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ge(w.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,w,k){let $=n.get(P);w!==void 0&&ve($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ge(P)}function L(P){let w=P.texture,k=n.get(P),$=n.get(w);P.addEventListener("dispose",E);let j=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Ie=j.length>1;if(Ie||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[he]=[];for(let Te=0;Te<w.mipmaps.length;Te++)k.__webglFramebuffer[he][Te]=i.createFramebuffer()}else k.__webglFramebuffer[he]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)k.__webglFramebuffer[he]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let he=0,Te=j.length;he<Te;he++){let Re=n.get(j[he]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&te(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let he=0;he<j.length;he++){let Te=j[he];k.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[he]);let Re=s.convert(Te.format,Te.colorSpace),ce=s.convert(Te.type),ye=y(Te.internalFormat,Re,ce,Te.colorSpace,P.isXRRenderTarget===!0),ze=de(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ye,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,k.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),fe(i.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)ve(k.__webglFramebuffer[he][Te],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Te);else ve(k.__webglFramebuffer[he],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let he=0,Te=j.length;he<Te;he++){let Re=j[he],ce=n.get(Re),ye=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ce.__webglTexture),fe(ye,Re),ve(k.__webglFramebuffer,P,Re,i.COLOR_ATTACHMENT0+he,ye,0),m(Re)&&f(ye)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,$.__webglTexture),fe(he,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)ve(k.__webglFramebuffer[Te],P,w,i.COLOR_ATTACHMENT0,he,Te);else ve(k.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,he,0);m(w)&&f(he),t.unbindTexture()}P.depthBuffer&&Ge(P)}function at(P){let w=P.textures;for(let k=0,$=w.length;k<$;k++){let j=w[k];if(m(j)){let Z=v(P),Ie=n.get(j).__webglTexture;t.bindTexture(Z,Ie),f(Z),t.unbindTexture()}}}let ee=[],pe=[];function se(P){if(P.samples>0){if(te(P)===!1){let w=P.textures,k=P.width,$=P.height,j=i.COLOR_BUFFER_BIT,Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(P),he=w.length>1;if(he)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Te=P.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ce=n.get(w[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,j,i.NEAREST),c===!0&&(ee.length=0,pe.length=0,ee.push(i.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ee.push(Z),pe.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let ce=n.get(w[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function de(P){return Math.min(r.maxSamples,P.samples)}function te(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ie(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function He(P,w){let k=P.colorSpace,$=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Kn&&k!==ii&&(ht.getTransfer(k)===ft?($!==bt||j!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=ct,this.setupRenderTarget=L,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=te}function U0(i,e){function t(n,r=ii){let s,o=ht.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===yl)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===Rt)return i.HALF_FLOAT;if(n===Sl)return i.ALPHA;if(n===wl)return i.RGB;if(n===bt)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===yi)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===vs||n===_s||n===ys||n===Ms)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===vs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===vs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ys)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ms)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Oa||n===za||n===Va)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ga||n===Ha)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ka||n===Ga)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===eo||n===to||n===no||n===io)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===to)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===so||n===ao)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ro)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ao)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===oo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N0=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new us(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:F0,fragmentShader:N0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Yl,f={},v=t.getContextAttributes(),y=null,_=null,T=[],S=[],E=new Ke,C=null,b=new Ft;b.viewport=new vt;let M=new Ft;M.viewport=new vt;let R=[b,M],D=new _a,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=T[q];return J===void 0&&(J=new vr,T[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=T[q];return J===void 0&&(J=new vr,T[q]=J),J.getGripSpace()},this.getHand=function(q){let J=T[q];return J===void 0&&(J=new vr,T[q]=J),J.getHandSpace()};function O(q){let J=S.indexOf(q.inputSource);if(J===-1)return;let ve=T[J];ve!==void 0&&(ve.update(q.inputSource,q.frame,l||o),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",H);for(let q=0;q<T.length;q++){let J=S[q];J!==null&&(S[q]=null,T[q].disconnect(J))}I=null,U=null,m.reset();for(let q in f)delete f[q];e.setRenderTarget(y),d=null,p=null,u=null,r=null,_=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",F),r.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ge=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Er:dr,ge=v.stencil?Tr:Bn);let Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Ge),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Tt(p.textureWidth,p.textureHeight,{format:bt,type:sn,depthTexture:new Di(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Tt(d.framebufferWidth,d.framebufferHeight,{format:bt,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Fe.setContext(r),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(q){for(let J=0;J<q.removed.length;J++){let ve=q.removed[J],ge=S.indexOf(ve);ge>=0&&(S[ge]=null,T[ge].disconnect(ve))}for(let J=0;J<q.added.length;J++){let ve=q.added[J],ge=S.indexOf(ve);if(ge===-1){for(let Ge=0;Ge<T.length;Ge++)if(Ge>=S.length){S.push(ve),ge=Ge;break}else if(S[Ge]===null){S[Ge]=ve,ge=Ge;break}if(ge===-1)break}let _e=T[ge];_e&&_e.connect(ve)}}let z=new B,W=new B;function Q(q,J,ve){z.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(ve.matrixWorld);let ge=z.distanceTo(W),_e=J.projectionMatrix.elements,Ge=ve.projectionMatrix.elements,ct=_e[14]/(_e[10]-1),L=_e[14]/(_e[10]+1),at=(_e[9]+1)/_e[5],ee=(_e[9]-1)/_e[5],pe=(_e[8]-1)/_e[0],se=(Ge[8]+1)/Ge[0],de=ct*pe,te=ct*se,ie=ge/(-pe+se),He=ie*-pe;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(He),q.translateZ(ie),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),_e[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let et=ct+ie,P=L+ie,w=de-He,k=te+(ge-He),$=at*L/P*et,j=ee*L/P*et;q.projectionMatrix.makePerspective(w,k,$,j,et,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ne(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let J=q.near,ve=q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),D.near=M.near=b.near=J,D.far=M.far=b.far=ve,(I!==D.near||U!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,U=D.far),D.layers.mask=q.layers.mask|6,b.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let ge=q.parent,_e=D.cameras;ne(D,ge);for(let Ge=0;Ge<_e.length;Ge++)ne(_e[Ge],ge);_e.length===2?Q(D,b,M):D.projectionMatrix.copy(b.projectionMatrix),fe(q,D,ge)};function fe(q,J,ve){ve===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=fr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(q){return f[q]};let Ee=null;function Ue(q,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ge=!1;ve.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let L=0;L<ve.length;L++){let at=ve[L],ee=null;if(d!==null)ee=d.getViewport(at);else{let se=u.getViewSubImage(p,at);ee=se.viewport,L===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let pe=R[L];pe===void 0&&(pe=new Ft,pe.layers.enable(L),pe.viewport=new vt,R[L]=pe),pe.matrix.fromArray(at.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(at.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ee.x,ee.y,ee.width,ee.height),L===0&&(D.matrix.copy(pe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(pe)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(ve[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ve.length;L++){let at=ve[L].camera;if(at){let ee=f[at];ee||(ee=new us,f[at]=ee);let pe=u.getCameraImage(at);ee.sourceTexture=pe}}}}for(let ve=0;ve<T.length;ve++){let ge=S[ve],_e=T[ve];ge!==null&&_e!==void 0&&_e.update(ge,J,l||o)}Ee&&Ee(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Fe=new Jh;Fe.setAnimationLoop(Ue),this.setAnimationLoop=function(q){Ee=q},this.dispose=function(){}}},ki=new vn,B0=new rt;function O0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Pl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,v,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===rn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===rn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,ki.copy(_),ki.x*=-1,ki.y*=-1,ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(ki)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function z0(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=r[v.id];_===void 0&&(g(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let S=e.render.frame;s[v.id]!==S&&(p(v),s[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),T=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let y=r[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,E=_.length;S<E;S++){let C=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,M=C.length;b<M;b++){let R=C[b];if(d(R,S,b,T)===!0){let D=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],U=0;for(let O=0;O<I.length;O++){let F=I[O],H=x(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+U,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,U),U+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,T){let S=v.value,E=y+"_"+_;if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:T[E]=S.clone(),!0;{let C=T[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(v){let y=v.uniforms,_=0,T=16;for(let E=0,C=y.length;E<C;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,R=b.length;M<R;M++){let D=b[M],I=Array.isArray(D.value)?D.value:[D.value];for(let U=0,O=I.length;U<O;U++){let F=I[U],H=x(F),z=_%T,W=z%H.boundary,Q=z+W;_+=W,Q!==0&&T-Q<H.storage&&(_+=T-Q),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=H.storage}}}let S=_%T;return S>0&&(_+=T-S),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(let v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var go=class{constructor(e={}){let{canvas:t=Mh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=tn;let S=0,E=0,C=null,b=-1,M=null,R=new vt,D=new vt,I=null,U=new De(0),O=0,F=t.width,H=t.height,z=1,W=null,Q=null,ne=new vt(0,0,F,H),fe=new vt(0,0,F,H),Ee=!1,Ue=new xi,Fe=!1,q=!1,J=new rt,ve=new B,ge=new vt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function ct(){return C===null?z:1}let L=n;function at(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",re,!1),L===null){let V="webgl2";if(L=at(V,A),L===null)throw at(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ee,pe,se,de,te,ie,He,et,P,w,k,$,j,Z,Ie,he,Te,Re,ce,ye,ze,Ae,ue,Oe;function N(){ee=new ig(L),ee.init(),Ae=new U0(L,ee),pe=new $m(L,ee,e,Ae),se=new L0(L,ee),pe.reversedDepthBuffer&&p&&se.buffers.depth.setReversed(!0),de=new ag(L),te=new _0,ie=new D0(L,ee,se,te,pe,Ae,de),He=new jm(_),et=new ng(_),P=new df(L),ue=new Zm(L,P),w=new rg(L,P,de,ue),k=new lg(L,w,P,de),ce=new og(L,pe,ie),he=new Km(te),$=new v0(_,He,et,ee,pe,ue,he),j=new O0(_,te),Z=new M0,Ie=new A0(ee),Re=new Ym(_,He,et,se,k,d,c),Te=new P0(_,k,pe),Oe=new z0(L,de,pe,se),ye=new Jm(L,ee,de),ze=new sg(L,ee,de),de.programs=$.programs,_.capabilities=pe,_.extensions=ee,_.properties=te,_.renderLists=Z,_.shadowMap=Te,_.state=se,_.info=de}N();let oe=new Zl(_,L);this.xr=oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(F,H,!1))},this.getSize=function(A){return A.set(F,H)},this.setSize=function(A,V,X=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,H=V,t.width=Math.floor(A*z),t.height=Math.floor(V*z),X===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(F*z,H*z).floor()},this.setDrawingBufferSize=function(A,V,X){F=A,H=V,z=X,t.width=Math.floor(A*X),t.height=Math.floor(V*X),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(ne)},this.setViewport=function(A,V,X,Y){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,V,X,Y),se.viewport(R.copy(ne).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(fe)},this.setScissor=function(A,V,X,Y){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,V,X,Y),se.scissor(D.copy(fe).multiplyScalar(z).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){se.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){W=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,X=!0){let Y=0;if(A){let G=!1;if(C!==null){let le=C.texture.format;G=le===Na||le===Fa||le===Ua}if(G){let le=C.texture.type,ae=le===sn||le===Bn||le===wr||le===Tr||le===La||le===Da,Me=Re.getClearColor(),xe=Re.getClearAlpha(),Ne=Me.r,qe=Me.g,Be=Me.b;ae?(g[0]=Ne,g[1]=qe,g[2]=Be,g[3]=xe,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ne,x[1]=qe,x[2]=Be,x[3]=xe,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}V&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Re.dispose(),Z.dispose(),Ie.dispose(),te.dispose(),He.dispose(),et.dispose(),k.dispose(),ue.dispose(),Oe.dispose(),$.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",kt),oe.removeEventListener("sessionend",In),pn.stop()};function me(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=de.autoReset,V=Te.enabled,X=Te.autoUpdate,Y=Te.needsUpdate,G=Te.type;N(),de.autoReset=A,Te.enabled=V,Te.autoUpdate=X,Te.needsUpdate=Y,Te.type=G}function re(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function K(A){let V=A.target;V.removeEventListener("dispose",K),Ce(V)}function Ce(A){We(A),te.remove(A)}function We(A){let V=te.get(A).programs;V!==void 0&&(V.forEach(function(X){$.releaseProgram(X)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,X,Y,G,le){V===null&&(V=_e);let ae=G.isMesh&&G.matrixWorld.determinant()<0,Me=Ve(A,V,X,Y,G);se.setMaterial(Y,ae);let xe=X.index,Ne=1;if(Y.wireframe===!0){if(xe=w.getWireframeAttribute(X),xe===void 0)return;Ne=2}let qe=X.drawRange,Be=X.attributes.position,Qe=qe.start*Ne,Pe=(qe.start+qe.count)*Ne;le!==null&&(Qe=Math.max(Qe,le.start*Ne),Pe=Math.min(Pe,(le.start+le.count)*Ne)),xe!==null?(Qe=Math.max(Qe,0),Pe=Math.min(Pe,xe.count)):Be!=null&&(Qe=Math.max(Qe,0),Pe=Math.min(Pe,Be.count));let Ze=Pe-Qe;if(Ze<0||Ze===1/0)return;ue.setup(G,Y,Me,X,xe);let $e,ke=ye;if(xe!==null&&($e=P.get(xe),ke=ze,ke.setIndex($e)),G.isMesh)Y.wireframe===!0?(se.setLineWidth(Y.wireframeLinewidth*ct()),ke.setMode(L.LINES)):ke.setMode(L.TRIANGLES);else if(G.isLine){let Le=Y.linewidth;Le===void 0&&(Le=1),se.setLineWidth(Le*ct()),G.isLineSegments?ke.setMode(L.LINES):G.isLineLoop?ke.setMode(L.LINE_LOOP):ke.setMode(L.LINE_STRIP)}else G.isPoints?ke.setMode(L.POINTS):G.isSprite&&ke.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))ke.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Le=G._multiDrawStarts,ot=G._multiDrawCounts,it=G._multiDrawCount,Gt=xe?P.get(xe).bytesPerElement:1,Ln=te.get(Y).currentProgram.getUniforms();for(let Ht=0;Ht<it;Ht++)Ln.setValue(L,"_gl_DrawID",Ht),ke.render(Le[Ht]/Gt,ot[Ht])}else if(G.isInstancedMesh)ke.renderInstances(Qe,Ze,G.count);else if(X.isInstancedBufferGeometry){let Le=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ot=Math.min(X.instanceCount,Le);ke.renderInstances(Qe,Ze,ot)}else ke.render(Qe,Ze)};function Xe(A,V,X){A.transparent===!0&&A.side===mt&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Ji(A,V,X),A.side=$n,A.needsUpdate=!0,Ji(A,V,X),A.side=mt):Ji(A,V,X)}this.compile=function(A,V,X=null){X===null&&(X=A),f=Ie.get(X),f.init(V),y.push(f),X.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();let Y=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let le=G.material;if(le)if(Array.isArray(le))for(let ae=0;ae<le.length;ae++){let Me=le[ae];Xe(Me,X,G),Y.add(Me)}else Xe(le,X,G),Y.add(le)}),f=y.pop(),Y},this.compileAsync=function(A,V,X=null){let Y=this.compile(A,V,X);return new Promise(G=>{function le(){if(Y.forEach(function(ae){te.get(ae).currentProgram.isReady()&&Y.delete(ae)}),Y.size===0){G(A);return}setTimeout(le,10)}ee.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let je=null;function Yt(A){je&&je(A)}function kt(){pn.stop()}function In(){pn.start()}let pn=new Jh;pn.setAnimationLoop(Yt),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(A){je=A,oe.setAnimationLoop(A),A===null?pn.stop():pn.start()},oe.addEventListener("sessionstart",kt),oe.addEventListener("sessionend",In),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(V),V=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,V,C),f=Ie.get(A,y.length),f.init(V),y.push(f),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ue.setFromProjectionMatrix(J,En,V.reversedDepth),q=this.localClippingEnabled,Fe=he.init(this.clippingPlanes,q),m=Z.get(A,v.length),m.init(),v.push(m),oe.enabled===!0&&oe.isPresenting===!0){let le=_.xr.getDepthSensingMesh();le!==null&&bi(le,V,-1/0,_.sortObjects)}bi(A,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(W,Q),Ge=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ge&&Re.addToRenderList(m,A),this.info.render.frame++,Fe===!0&&he.beginShadows();let X=f.state.shadowsArray;Te.render(X,A,V),Fe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,G=m.transmissive;if(f.setupLights(),V.isArrayCamera){let le=V.cameras;if(G.length>0)for(let ae=0,Me=le.length;ae<Me;ae++){let xe=le[ae];Lo(Y,G,A,xe)}Ge&&Re.render(A);for(let ae=0,Me=le.length;ae<Me;ae++){let xe=le[ae];zr(m,A,xe,xe.viewport)}}else G.length>0&&Lo(Y,G,A,V),Ge&&Re.render(A),zr(m,A,V);C!==null&&E===0&&(ie.updateMultisampleRenderTarget(C),ie.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,V),ue.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],Fe===!0&&he.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function bi(A,V,X,Y){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ue.intersectsSprite(A)){Y&&ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);let ae=k.update(A),Me=A.material;Me.visible&&m.push(A,ae,Me,X,ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ue.intersectsObject(A))){let ae=k.update(A),Me=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ge.copy(A.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),ge.copy(ae.boundingSphere.center)),ge.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(Me)){let xe=ae.groups;for(let Ne=0,qe=xe.length;Ne<qe;Ne++){let Be=xe[Ne],Qe=Me[Be.materialIndex];Qe&&Qe.visible&&m.push(A,ae,Qe,X,ge.z,Be)}}else Me.visible&&m.push(A,ae,Me,X,ge.z,null)}}let le=A.children;for(let ae=0,Me=le.length;ae<Me;ae++)bi(le[ae],V,X,Y)}function zr(A,V,X,Y){let G=A.opaque,le=A.transmissive,ae=A.transparent;f.setupLightsView(X),Fe===!0&&he.setGlobalState(_.clippingPlanes,X),Y&&se.viewport(R.copy(Y)),G.length>0&&Zi(G,V,X),le.length>0&&Zi(le,V,X),ae.length>0&&Zi(ae,V,X),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Lo(A,V,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new Tt(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Rt:sn,minFilter:Ct,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let le=f.state.transmissionRenderTarget[Y.id],ae=Y.viewport||R;le.setSize(ae.z*_.transmissionResolutionScale,ae.w*_.transmissionResolutionScale);let Me=_.getRenderTarget(),xe=_.getActiveCubeFace(),Ne=_.getActiveMipmapLevel();_.setRenderTarget(le),_.getClearColor(U),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Ge&&Re.render(X);let qe=_.toneMapping;_.toneMapping=ni;let Be=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),Fe===!0&&he.setGlobalState(_.clippingPlanes,Y),Zi(A,X,Y),ie.updateMultisampleRenderTarget(le),ie.updateRenderTargetMipmap(le),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Pe=0,Ze=V.length;Pe<Ze;Pe++){let $e=V[Pe],ke=$e.object,Le=$e.geometry,ot=$e.material,it=$e.group;if(ot.side===mt&&ke.layers.test(Y.layers)){let Gt=ot.side;ot.side=rn,ot.needsUpdate=!0,Cs(ke,X,Y,Le,ot,it),ot.side=Gt,ot.needsUpdate=!0,Qe=!0}}Qe===!0&&(ie.updateMultisampleRenderTarget(le),ie.updateRenderTargetMipmap(le))}_.setRenderTarget(Me,xe,Ne),_.setClearColor(U,O),Be!==void 0&&(Y.viewport=Be),_.toneMapping=qe}function Zi(A,V,X){let Y=V.isScene===!0?V.overrideMaterial:null;for(let G=0,le=A.length;G<le;G++){let ae=A[G],Me=ae.object,xe=ae.geometry,Ne=ae.group,qe=ae.material;qe.allowOverride===!0&&Y!==null&&(qe=Y),Me.layers.test(X.layers)&&Cs(Me,V,X,xe,qe,Ne)}}function Cs(A,V,X,Y,G,le){A.onBeforeRender(_,V,X,Y,G,le),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(_,V,X,Y,A,le),G.transparent===!0&&G.side===mt&&G.forceSinglePass===!1?(G.side=rn,G.needsUpdate=!0,_.renderBufferDirect(X,V,Y,G,A,le),G.side=$n,G.needsUpdate=!0,_.renderBufferDirect(X,V,Y,G,A,le),G.side=mt):_.renderBufferDirect(X,V,Y,G,A,le),A.onAfterRender(_,V,X,Y,G,le)}function Ji(A,V,X){V.isScene!==!0&&(V=_e);let Y=te.get(A),G=f.state.lights,le=f.state.shadowsArray,ae=G.state.version,Me=$.getParameters(A,G.state,le,V,X),xe=$.getProgramCacheKey(Me),Ne=Y.programs;Y.environment=A.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(A.isMeshStandardMaterial?et:He).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",K),Ne=new Map,Y.programs=Ne);let qe=Ne.get(xe);if(qe!==void 0){if(Y.currentProgram===qe&&Y.lightsStateVersion===ae)return Rs(A,Me),qe}else Me.uniforms=$.getUniforms(A),A.onBeforeCompile(Me,_),qe=$.acquireProgram(Me,xe),Ne.set(xe,qe),Y.uniforms=Me.uniforms;let Be=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=he.uniform),Rs(A,Me),Y.needsLights=Gn(A),Y.lightsStateVersion=ae,Y.needsLights&&(Be.ambientLightColor.value=G.state.ambient,Be.lightProbe.value=G.state.probe,Be.directionalLights.value=G.state.directional,Be.directionalLightShadows.value=G.state.directionalShadow,Be.spotLights.value=G.state.spot,Be.spotLightShadows.value=G.state.spotShadow,Be.rectAreaLights.value=G.state.rectArea,Be.ltc_1.value=G.state.rectAreaLTC1,Be.ltc_2.value=G.state.rectAreaLTC2,Be.pointLights.value=G.state.point,Be.pointLightShadows.value=G.state.pointShadow,Be.hemisphereLights.value=G.state.hemi,Be.directionalShadowMap.value=G.state.directionalShadowMap,Be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Be.spotShadowMap.value=G.state.spotShadowMap,Be.spotLightMatrix.value=G.state.spotLightMatrix,Be.spotLightMap.value=G.state.spotLightMap,Be.pointShadowMap.value=G.state.pointShadowMap,Be.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=qe,Y.uniformsList=null,qe}function Vr(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Pr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Rs(A,V){let X=te.get(A);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}function Ve(A,V,X,Y,G){V.isScene!==!0&&(V=_e),ie.resetTextureUnits();let le=V.fog,ae=Y.isMeshStandardMaterial?V.environment:null,Me=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Kn,xe=(Y.isMeshStandardMaterial?et:He).get(Y.envMap||ae),Ne=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!X.morphAttributes.position,Qe=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,Ze=ni;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ze=_.toneMapping);let $e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ke=$e!==void 0?$e.length:0,Le=te.get(Y),ot=f.state.lights;if(Fe===!0&&(q===!0||A!==M)){let Qt=A===M&&Y.id===b;he.setState(Y,A,Qt)}let it=!1;Y.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==ot.state.version||Le.outputColorSpace!==Me||G.isBatchedMesh&&Le.batching===!1||!G.isBatchedMesh&&Le.batching===!0||G.isBatchedMesh&&Le.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Le.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Le.instancing===!1||!G.isInstancedMesh&&Le.instancing===!0||G.isSkinnedMesh&&Le.skinning===!1||!G.isSkinnedMesh&&Le.skinning===!0||G.isInstancedMesh&&Le.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Le.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Le.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Le.instancingMorph===!1&&G.morphTexture!==null||Le.envMap!==xe||Y.fog===!0&&Le.fog!==le||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==he.numPlanes||Le.numIntersection!==he.numIntersection)||Le.vertexAlphas!==Ne||Le.vertexTangents!==qe||Le.morphTargets!==Be||Le.morphNormals!==Qe||Le.morphColors!==Pe||Le.toneMapping!==Ze||Le.morphTargetsCount!==ke)&&(it=!0):(it=!0,Le.__version=Y.version);let Gt=Le.currentProgram;it===!0&&(Gt=Ji(Y,V,G));let Ln=!1,Ht=!1,Gr=!1,wt=Gt.getUniforms(),mn=Le.uniforms;if(se.useProgram(Gt.program)&&(Ln=!0,Ht=!0,Gr=!0),Y.id!==b&&(b=Y.id,Ht=!0),Ln||M!==A){se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(L,"projectionMatrix",A.projectionMatrix),wt.setValue(L,"viewMatrix",A.matrixWorldInverse);let ln=wt.map.cameraPosition;ln!==void 0&&ln.setValue(L,ve.setFromMatrixPosition(A.matrixWorld)),pe.logarithmicDepthBuffer&&wt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&wt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Ht=!0,Gr=!0)}if(G.isSkinnedMesh){wt.setOptional(L,G,"bindMatrix"),wt.setOptional(L,G,"bindMatrixInverse");let Qt=G.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),wt.setValue(L,"boneTexture",Qt.boneTexture,ie))}G.isBatchedMesh&&(wt.setOptional(L,G,"batchingTexture"),wt.setValue(L,"batchingTexture",G._matricesTexture,ie),wt.setOptional(L,G,"batchingIdTexture"),wt.setValue(L,"batchingIdTexture",G._indirectTexture,ie),wt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(L,"batchingColorTexture",G._colorsTexture,ie));let gn=X.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ce.update(G,X,Gt),(Ht||Le.receiveShadow!==G.receiveShadow)&&(Le.receiveShadow=G.receiveShadow,wt.setValue(L,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(mn.envMap.value=xe,mn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(mn.envMapIntensity.value=V.environmentIntensity),Ht&&(wt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Le.needsLights&&on(mn,Gr),le&&Y.fog===!0&&j.refreshFogUniforms(mn,le),j.refreshMaterialUniforms(mn,Y,z,H,f.state.transmissionRenderTarget[A.id]),Pr.upload(L,Vr(Le),mn,ie)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pr.upload(L,Vr(Le),mn,ie),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&wt.setValue(L,"center",G.center),wt.setValue(L,"modelViewMatrix",G.modelViewMatrix),wt.setValue(L,"normalMatrix",G.normalMatrix),wt.setValue(L,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Qt=Y.uniformsGroups;for(let ln=0,Do=Qt.length;ln<Do;ln++){let wi=Qt[ln];Oe.update(wi,Gt),Oe.bind(wi,Gt)}}return Gt}function on(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Gn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,V,X){let Y=te.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),te.get(A.texture).__webglTexture=V,te.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let X=te.get(A);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0};let oi=L.createFramebuffer();this.setRenderTarget=function(A,V=0,X=0){C=A,S=V,E=X;let Y=!0,G=null,le=!1,ae=!1;if(A){let xe=te.get(A);if(xe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(xe.__webglFramebuffer===void 0)ie.setupRenderTarget(A);else if(xe.__hasExternalTextures)ie.rebindTextures(A,te.get(A.texture).__webglTexture,te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(xe.__boundDepthTexture!==Be){if(Be!==null&&te.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ae=!0);let qe=te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[V])?G=qe[V][X]:G=qe[V],le=!0):A.samples>0&&ie.useMultisampledRTT(A)===!1?G=te.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[X]:G=qe,R.copy(A.viewport),D.copy(A.scissor),I=A.scissorTest}else R.copy(ne).multiplyScalar(z).floor(),D.copy(fe).multiplyScalar(z).floor(),I=Ee;if(X!==0&&(G=oi),se.bindFramebuffer(L.FRAMEBUFFER,G)&&Y&&se.drawBuffers(A,G),se.viewport(R),se.scissor(D),se.setScissorTest(I),le){let xe=te.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,xe.__webglTexture,X)}else if(ae){let xe=V;for(let Ne=0;Ne<A.textures.length;Ne++){let qe=te.get(A.textures[Ne]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ne,qe.__webglTexture,X,xe)}}else if(A!==null&&X!==0){let xe=te.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(A,V,X,Y,G,le,ae,Me=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ae!==void 0&&(xe=xe[ae]),xe){se.bindFramebuffer(L.FRAMEBUFFER,xe);try{let Ne=A.textures[Me],qe=Ne.format,Be=Ne.type;if(!pe.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Y&&X>=0&&X<=A.height-G&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me),L.readPixels(V,X,Y,G,Ae.convert(qe),Ae.convert(Be),le))}finally{let Ne=C!==null?te.get(C).__webglFramebuffer:null;se.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,V,X,Y,G,le,ae,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ae!==void 0&&(xe=xe[ae]),xe)if(V>=0&&V<=A.width-Y&&X>=0&&X<=A.height-G){se.bindFramebuffer(L.FRAMEBUFFER,xe);let Ne=A.textures[Me],qe=Ne.format,Be=Ne.type;if(!pe.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me),L.readPixels(V,X,Y,G,Ae.convert(qe),Ae.convert(Be),0);let Pe=C!==null?te.get(C).__webglFramebuffer:null;se.bindFramebuffer(L.FRAMEBUFFER,Pe);let Ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await bh(L,Ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.deleteBuffer(Qe),L.deleteSync(Ze),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,X=0){let Y=Math.pow(2,-X),G=Math.floor(A.image.width*Y),le=Math.floor(A.image.height*Y),ae=V!==null?V.x:0,Me=V!==null?V.y:0;ie.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,ae,Me,G,le),se.unbindTexture()};let kr=L.createFramebuffer(),Si=L.createFramebuffer();this.copyTextureToTexture=function(A,V,X=null,Y=null,G=0,le=null){le===null&&(G!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=G,G=0):le=0);let ae,Me,xe,Ne,qe,Be,Qe,Pe,Ze,$e=A.isCompressedTexture?A.mipmaps[le]:A.image;if(X!==null)ae=X.max.x-X.min.x,Me=X.max.y-X.min.y,xe=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,qe=X.min.y,Be=X.isBox3?X.min.z:0;else{let gn=Math.pow(2,-G);ae=Math.floor($e.width*gn),Me=Math.floor($e.height*gn),A.isDataArrayTexture?xe=$e.depth:A.isData3DTexture?xe=Math.floor($e.depth*gn):xe=1,Ne=0,qe=0,Be=0}Y!==null?(Qe=Y.x,Pe=Y.y,Ze=Y.z):(Qe=0,Pe=0,Ze=0);let ke=Ae.convert(V.format),Le=Ae.convert(V.type),ot;V.isData3DTexture?(ie.setTexture3D(V,0),ot=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ie.setTexture2DArray(V,0),ot=L.TEXTURE_2D_ARRAY):(ie.setTexture2D(V,0),ot=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let it=L.getParameter(L.UNPACK_ROW_LENGTH),Gt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ln=L.getParameter(L.UNPACK_SKIP_PIXELS),Ht=L.getParameter(L.UNPACK_SKIP_ROWS),Gr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,$e.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$e.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Be);let wt=A.isDataArrayTexture||A.isData3DTexture,mn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let gn=te.get(A),Qt=te.get(V),ln=te.get(gn.__renderTarget),Do=te.get(Qt.__renderTarget);se.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,Do.__webglFramebuffer);for(let wi=0;wi<xe;wi++)wt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,te.get(A).__webglTexture,G,Be+wi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,te.get(V).__webglTexture,le,Ze+wi)),L.blitFramebuffer(Ne,qe,ae,Me,Qe,Pe,ae,Me,L.DEPTH_BUFFER_BIT,L.NEAREST);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||te.has(A)){let gn=te.get(A),Qt=te.get(V);se.bindFramebuffer(L.READ_FRAMEBUFFER,kr),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,Si);for(let ln=0;ln<xe;ln++)wt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,G,Be+ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,G),mn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.__webglTexture,le,Ze+ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qt.__webglTexture,le),G!==0?L.blitFramebuffer(Ne,qe,ae,Me,Qe,Pe,ae,Me,L.COLOR_BUFFER_BIT,L.NEAREST):mn?L.copyTexSubImage3D(ot,le,Qe,Pe,Ze+ln,Ne,qe,ae,Me):L.copyTexSubImage2D(ot,le,Qe,Pe,Ne,qe,ae,Me);se.bindFramebuffer(L.READ_FRAMEBUFFER,null),se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else mn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(ot,le,Qe,Pe,Ze,ae,Me,xe,ke,Le,$e.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(ot,le,Qe,Pe,Ze,ae,Me,xe,ke,$e.data):L.texSubImage3D(ot,le,Qe,Pe,Ze,ae,Me,xe,ke,Le,$e):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,Qe,Pe,ae,Me,ke,Le,$e.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,Qe,Pe,$e.width,$e.height,ke,$e.data):L.texSubImage2D(L.TEXTURE_2D,le,Qe,Pe,ae,Me,ke,Le,$e);L.pixelStorei(L.UNPACK_ROW_LENGTH,it),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Gt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ln),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gr),le===0&&V.generateMipmaps&&L.generateMipmap(ot),se.unbindTexture()},this.initRenderTarget=function(A){te.get(A).__webglFramebuffer===void 0&&ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),se.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,se.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};async function eu(i,e,t){if(!i.extensions.has("KHR_parallel_shader_compile"))return;let n=new Map,r=new Set,s=[];e.traverseVisible(p=>{if(!(p.isMesh||p.isPoints)||Array.isArray(p.material)||r.has(p.material))return;let d=p.layers.mask===2?1:0,g=p.material.clippingPlanes?.length||0;if(g>1)return;r.add(p.material);let x=d*2+g;n.has(x)||n.set(x,new Nt),n.get(x).children.push(p)});let o=i.getRenderTarget(),a=new Tt(1,1,{type:Rt}),c=i.autoClear,l=i.clippingPlanes,h=t.layers.mask,u=new Ot;try{i.autoClear=!1;for(let[p,d]of n)i.setRenderTarget(p>=2?null:a),t.layers.set(p>>1),i.clippingPlanes=p&1?[new Wt]:[],i.render(u,t),s.push(i.compileAsync(d,t,e));await Promise.all(s)}finally{i.autoClear=c,i.setRenderTarget(o),a.dispose(),i.clippingPlanes=l,t.layers.mask=h}}var Et={value:0},Wi={value:0},_o={value:1},Xi={value:0},qt={value:new B},t1={value:new De(16768951)};var tu={value:null},V0=new De(16766616),vo=_n.smoothstep,k0=_n.clamp;function nu(i,e,t,n,r){let s=k0((i-8)/11,0,1),o=Math.sin(s*Math.PI),a=vo(i,17.55,20.38),c=vo(i,15.1,18.45),l=vo(i,16.1,18.5)*(1-vo(i,18.5,20.2));Et.value=a,Xi.value=l;let h=(s-.5)*3.72+1.23;e.position.set(Math.sin(h)*100,26+o*82-13*c,Math.cos(h)*100).normalize().multiplyScalar(345),e.color.copy(V0).lerp(new De(16773850),o).lerp(new De(16756066),c*.77).lerp(new De(10272511),a),e.intensity=(3.31+o*1.08)*(1-a)*(1-.64*l)+.281*a,t.color.set(14150143).lerp(new De(9350891),l*.72).lerp(new De(8760305),a),t.groundColor.set(15128253).lerp(new De(6908813),a),t.intensity=(1.02+o*.11)*(1-a)*(1-.42*l)+.293*a,n.intensity=.235*(1-a)+.135*a,n.color.set(16119807).lerp(new De(11258623),a),r.toneMappingExposure=1.1+.11*a+.055*l,qt.value.copy(e.position).normalize(),r.shadowMap.needsUpdate=!0}var zn;function yo(){if(zn)return zn;let i=256,e=512,t=2*Math.PI,n=i-1,r=new Float32Array(e),s=new Float32Array(i*i),o=new Float32Array(s.length);for(let h=0;h<e;h++)r[h]=Math.sin(h*t/e);let a=[[4,3,2.8,40],[-3,6,2.1,148],[9,-2,1.43,41],[3,10,1.2,245],[-9,7,1.38,294],[12,5,.91,177],[-8,-12,.81,222],[5,-15,.69,383],[15,-9,.65,333],[-13,16,.49,49],[7,19,.46,127],[-21,2,.38,191]];function c(h,u,p){let d=Math.floor(u),g=Math.floor(p),x=u-d,m=p-g,f=(g&n)*i,v=(g+1&n)*i,y=d&n,_=d+1&n;h[f+y]+=(1-x)*(1-m),h[f+_]+=x*(1-m),h[v+y]+=(1-x)*m,h[v+_]+=x*m}for(let h of a){let u=h[2]/Math.hypot(h[0],h[1]);h.push(u*h[0],u*h[1])}for(let h=0;h<e;h++)for(let u=0;u<e;u++){let p=0,d=0,g=0,x=0;for(let m=0;m<a.length;m++){let f=a[m],v=f[0]*u+f[1]*h,y=r[v+f[3]&511],_=r[v+3*f[3]+73*m&511];p+=y*f[4],d+=y*f[5],g+=_*f[4],x+=_*f[5]}c(s,.5*u+p*1.47,.5*h+d*1.47),c(o,.5*u+g*1.29,.5*h+x*1.29)}let l=new Uint8Array(2*s.length);for(let h=0;h<s.length;h++)l[h*2]=Math.min(255,Math.round(12.75*s[h])),l[h*2+1]=Math.min(255,Math.round(12.75*o[h]));return zn=new zt(l,i,i,xs),zn.wrapS=zn.wrapT=Xt,zn.generateMipmaps=!0,zn.magFilter=dt,zn.minFilter=Ct,zn.needsUpdate=!0,zn}var iu=`
 uniform sampler2D flux;
 // Move two fields at different angles. Sample at the refracted light entry,
 // so overhangs and trees interrupt the pattern before it reaches the bed.
 float caustic(vec2 entry,vec2 flow,float detail){
  vec2 u=entry*.53;
  u+=.023*vec2(sin(6.1*u.y+.58*t),cos(5.2*u.x-.44*t))+.013*flow;
  vec2 v=mat2(.91,-.52,.52,.91)*u;
  float a=texture2D(flux,u+vec2(.031,-.059)*t).r;
  float b=texture2D(flux,v+vec2(-.041,.036)*t).g;
  float intensity=(a*.56+b*.44)*5.;
  return mix(1.,intensity,detail);
 }
`;var ru={value:null},ri={bounceGrid:{value:null},bounceLo:{value:new B},bounceInv:{value:new B},bounceCell:{value:1},bounceGain:{value:1},bounceCut:{value:200},bounceLamp:{value:0}};function su(i){ri.bounceCut.value=i}async function au(i){let e=window.bounceField;delete window.bounceField;let t=document.getElementById("indirect");try{if(!e||e[0]!==i)throw Error("Light volume missing");let[,n,r,[s,o,a],c]=e,l=Uint8Array.fromBase64?Uint8Array.fromBase64(c):Uint8Array.from(atob(c),g=>g.charCodeAt(0)),h=new Uint8Array(await new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),u=s*o*a;if(h.length!==4*u)throw Error("Light volume length mismatch");for(let g=0;g<h.length;g+=s)for(let x=g+1;x<g+s;x++)h[x]+=h[x-1];let p=new Uint8Array(4*u);for(let g=0;g<u;g++){h[u+g]+=h[g],h[2*u+g]+=h[u+g];for(let x=0;x<4;x++)p[4*g+x]=Math.round(h[x*u+g]*255/31)}let d=new Li(p,s,o,a);if(d.format=bt,d.minFilter=d.magFilter=dt,d.needsUpdate=!0,ri.bounceGrid.value=d,ri.bounceCell.value=r,ri.bounceLo.value.fromArray(n),ri.bounceInv.value.set(1/(r*s),1/(r*o),1/(r*a)),ri.bounceLamp.value={s:1.11,w:.39,v:.29}[i],t){let g=()=>ri.bounceGain.value=Number(t.checked);t.addEventListener("change",g),g()}document.body.dataset.bounce=i}catch(n){t&&(t.parentElement.hidden=!0),console.warn("Using environment lighting only",n)}}function ou(i){ri.bounceGrid.value&&(Object.assign(i.uniforms,ri),i.defines?.EAVE_FILTER&&(ru.value??=yo(),Object.assign(i.uniforms,{poolFlux:ru,waterSun:qt})),i.fragmentShader=`
 #ifdef EAVE_FILTER
  uniform sampler2D poolFlux;
  uniform vec3 waterSun;
 #endif
 uniform highp sampler3D bounceGrid;
 uniform vec3 bounceLo,bounceInv;
 uniform float bounceCell,bounceGain,bounceCut,bounceLamp;
 `+i.fragmentShader.replace("#include <aomap_fragment>",`
 #include <aomap_fragment>
 vec3 wPos=cameraPosition-vViewPosition*mat3(viewMatrix);
 vec3 outer=wPos+(normal*mat3(viewMatrix))*(.76*bounceCell);
 vec3 coordB=(outer-bounceLo)*bounceInv;
 vec3 border=min(coordB,1.-coordB);
 float facB=bounceGain*smoothstep(0.,.055,min(min(border.x,border.y),border.z));
 facB*=mix(.44+.54*nightLight,1.,smoothstep(.15,1.52,bounceCut-wPos.y));
 vec4 energy=texture(bounceGrid,coordB);
 vec3 bleed=energy.rgb;
 #ifdef EAVE_FILTER
  // Feather the indirect field in the plane of the timber rather than
  // across it. Samples cannot jump across the fascia into an adjacent bay.
  vec3 wN=normalize(normal*mat3(viewMatrix));
  vec3 along=normalize(abs(wN.y)>.92?cross(wN,vec3(1.,0.,0.)):cross(wN,vec3(0.,1.,0.)));
  vec3 across=cross(along,wN);
  vec3 stepB=bounceCell*bounceInv*1.13;
  vec3 softB=(texture(bounceGrid,coordB+along*stepB).rgb+texture(bounceGrid,coordB-along*stepB).rgb+
              texture(bounceGrid,coordB+across*stepB).rgb+texture(bounceGrid,coordB-across*stepB).rgb)*.25;
  bleed=mix(bleed,softB,.53);
  // A warm ground return is strongest on downward-facing soffits. Fade at
  // dusk, retain dark joints, and leave the actual lamp channel untouched.
  float under=1.-smoothstep(-.87,.26,wN.y);
  float reach=facB*(1.-nightLight)*(.22+.78*smoothstep(.021,.55,bleed.g));
  vec3 spill=(vec3(.033,.027,.022)+under*vec3(.113,.086,.059))*(.85+.45*phaseLight);
  // Cool, broad water return on the underside of the pool-facing eaves.
  float beside=smoothstep(7.6,11.8,wPos.z)*(1.-smoothstep(15.,17.,wPos.z))
             *(1.-smoothstep(16.,21.,abs(wPos.x-3.)));
  float aperture=smoothstep(.6,2.1,wPos.y)*(1.-smoothstep(4.,7.5,wPos.y));
  // Project back to the pool, accounting for solar altitude. Sample a
  // blurred footprint of the same ripple field used by the pool bed.
  vec2 hit=wPos.xz+waterSun.xz*(wPos.y+.04)/max(.21,waterSun.y);
  vec2 outsidePool=abs(hit-vec2(2.87,13.105))-vec2(19.4,1.585);
  float solarReturn=(1.-smoothstep(-.45,1.28,max(outsidePool.x,outsidePool.y)))
                     *smoothstep(.12,.55,waterSun.y);
  vec2 rays=textureLod(poolFlux,hit*.29,2.2).rg;
  float ripple=clamp(2.6*rays.x+2.4*rays.y,.4,1.94);
  vec3 waterFill=(vec3(.071,.136,.161)+vec3(.22,.352,.329)*solarReturn*ripple)*beside*under*aperture;
  reflectedLight.indirectDiffuse+=reach*diffuseColor.rgb*(spill+waterFill);
  // Taper reflected interior light onto the fascia and deck return.
  float poolDoor=beside*(1.-smoothstep(2.15,3.92,wPos.y));
  float trimLight=nightLight*facB*poolDoor*(.024+.10*energy.a+.052*under);
  reflectedLight.indirectDiffuse+=trimLight*diffuseColor.rgb*vec3(1.,.588,.27);
 #endif
 // Leave direct sun, emissive signs and the live channel-glass tint independent.
 reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.69)+.65*bleed,facB*(1.-.46*nightLight));
 reflectedLight.indirectSpecular*=mix(1.,.47+.75*bleed.g,facB);
 float ceilingZone=smoothstep(5.2,5.66,wPos.y)*(1.-smoothstep(3.84,4.27,max(abs(wPos.x+12.37),abs(wPos.z-5.37))));
 float fixture=mix(energy.a,.16+energy.a*.46,ceilingZone);
 vec3 wax=vec3(1.,.508,.213)*bounceLamp*fixture*(.35+.482*nightLight);
 vec3 skyBounce=(.056+.165*bleed)*mix(vec3(1.),vec3(1.08,.72,.49),phaseLight)*(1.-nightLight);
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*(wax+skyBounce)*facB;
 `))}function $l(i,e){let t=e.texture,n=9,r=384,s=192,o=new ts(r,s,n,{type:Rt,depthBuffer:!1});Object.assign(o.texture,{type:Rt,magFilter:dt,minFilter:dt,wrapS:Xt,generateMipmaps:!1});let a=new Ot,c=new nn(-1,1,1,-1,0,1),l=new pt({defines:{ENVMAP_TYPE_CUBE_UV:"",CUBEUV_MAX_MIP:Math.log2(t.image.height/4).toFixed(1),CUBEUV_TEXEL_WIDTH:1/t.image.width,CUBEUV_TEXEL_HEIGHT:1/t.image.height},uniforms:{photo:{value:t},r:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 st;
    uniform sampler2D photo;
    uniform float r;
    #include <cube_uv_reflection_fragment>
    void main(){
     vec2 th=(st-.5)*vec2(6.283185307,3.141592654);
     vec3 d=vec3(cos(th.x)*cos(th.y),sin(th.y),sin(th.x)*cos(th.y));
     gl_FragColor=textureCubeUV(photo,d,r);
    }`}),h=new Cn(2,2);a.add(new tt(h,l));let u=i.getRenderTarget();for(let p=0;p<n;p++)l.uniforms.r.value=p/(n-1),i.setRenderTarget(o,p),i.render(a,c);return i.setRenderTarget(u),h.dispose(),l.dispose(),o.texture}var{smoothstep:lu}=_n,yn={dayRadiance:{value:null},lateRadiance:{value:null},lateFiltered:{value:null},dayFiltered:{value:null},phaseLight:{value:0},nightLight:{value:0},skyYaw:{value:new Je}},uu={},du=new Ni,Dr,Kl=null;async function cu(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),l=>l.charCodeAt(0)),t=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=1024,r=512,s=n*r,o=new Uint16Array(4*s);if(t.length!==s*4)throw Error("Incomplete lighting data");for(let l=0;l<t.length;l+=n)for(let h=l+1;h<l+n;h++)t[h]+=t[h-1];let a=new Uint16Array(256*256);for(let l=110;l<137;l++)for(let h=0;h<256;h++)a[l*256+h]=is.toHalfFloat(h*2**(l-128)/255);for(let l=0;l<s;l++){let h=t[3*s+l]<<8;o[l*4]=a[h+t[l]],o[l*4+1]=a[h+t[l+s]],o[l*4+2]=a[h+t[l+2*s]],o[l*4+3]=15360}let c=new zt(o,n,r,bt,Rt);return c.mapping=Sr,c.colorSpace=Kn,c.wrapS=Xt,c.minFilter=c.magFilter=dt,c.needsUpdate=!0,c}async function G0(){if(!window.sprigs)return;let[i,e]=await Promise.all(window.sprigs.map(h=>du.loadAsync(h))),t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d",{willReadFrequently:!0});n.translate(32,64),n.rotate(Math.PI/4),n.drawImage(i.image,-773,-231),n.resetTransform();let r=n.getImageData(0,0,64,128);for(let h=0;h<128;h++)for(let u=0;u<64;u++){let p=u/32-1,d=h/64-1,g=(h*64+u)*4,x=Math.min(255,92+r.data[g+1]*1.35+34*Math.exp(-90*Math.abs(p)));r.data[g]=x*.94,r.data[g+1]=x,r.data[g+2]=x*.78,r.data[g+3]=255*Math.min(1,Math.max(0,((1-d*d)*(.92-.23*d)-p*p)*15))}n.putImageData(r,0,0),Dr=new An(t);let s=document.createElement("canvas");s.width=s.height=1024;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.image,0,0);let a=o.getImageData(0,0,1024,1024).data;o.drawImage(i.image,0,0);let c=o.getImageData(0,0,1024,1024),l=c.data;for(let h=0;h<l.length;h+=4){let u=75+1.36*l[h+1];l[h]=u*.98+(l[h]-l[h+1]*.79)*.51,l[h+1]=u,l[h+2]=u*.86+(l[h+2]-.52*l[h+1])*.31,l[h+3]=a[h]}o.putImageData(c,0,0),Kl=s,delete window.sprigs}function fu(i,e,t,n){if(!Kl)return!1;let r=[[48,46,154,105],[230,53,155,77],[48,434,148,115],[245,406,179,110],[552,434,166,85],[552,150,152,108],[245,780,188,98]],s=Math.floor(n*3.7)%r.length;return i.save(),i.rotate(-Math.PI/2),i.scale(1,n%2>1?-1:1),i.drawImage(Kl,...r[s],-t,-e*.69,t,e*1.38),i.restore(),!0}async function H0(){let i=window.surfaces||{};await Promise.all(Object.entries(i).map(async([e,[t,n,r]])=>{let[s,o]=await Promise.all([t,n].map(a=>du.loadAsync(a)));for(let a of[s,o])a.wrapS=a.wrapT=Xt,a.anisotropy=4;uu[e]={col:s,normal:o,mean:new B(...r)}})),delete window.surfaces}var W0=Ye.envmap_physical_pars_fragment.replaceAll("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","vec4(probeLight(worldNormal,1.),1.)").replaceAll("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","vec4(probeLight(reflectVec,roughness),1.)"),X0=`
uniform float phaseLight,nightLight;
uniform highp sampler3D lateFiltered,dayFiltered;
uniform mat3 skyYaw;
vec3 probeLight(vec3 v,float clarity){
 #if defined(ENVMAP_TYPE_CUBE_UV) && defined(USE_ENVMAP)
  vec3 direction=skyYaw*v;
  vec3 st=vec3(atan(direction.z,direction.x)*.159154943+.5,asin(clamp(direction.y,-1.,1.))*.318309886+.5,(clarity*8.+.5)/9.);
  vec3 c=texture(dayFiltered,st).rgb;
  if(phaseLight>.0001)c=mix(c,texture(lateFiltered,st).rgb,phaseLight);
  c=mix(c,vec3(dot(c,vec3(.23,.69,.08))),(1.-smoothstep(.06,.56,direction.y))*.67);
  c=mix(c,c*vec3(.84,.98,1.17),smoothstep(.0,.5,direction.y)*(1.-phaseLight));
  return c*mix(vec3(1.),vec3(.35,.54,.96),nightLight);
 #else
  return vec3(.4,.49,.55);
 #endif
}
vec3 photoGlass(vec3 dir,float r){
 vec3 c=probeLight(normalize(dir),r);
 return 1.14*c/(vec3(1.)+.36*c);
}`,hu={stone:[3.9,.35,.108],brick:[3.65,.66,.38],grass:[2.6,.74,.24],wood:[3.8,.225,.071],road:[3.2,.85,.31],marble:[2.8,.23,.076]};function q0(i,e){let t=uu[e==="marble"?"stone":e];if(!t||!hu[e])return;let[n,r,s]=hu[e];Object.assign(i.uniforms,{fieldAlbedo:{value:t.col},fieldDetail:{value:t.normal},fieldMean:{value:t.mean}}),i.fragmentShader=`uniform sampler2D fieldAlbedo,fieldDetail;uniform vec3 fieldMean;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",`
  #include <normal_fragment_maps>
  vec3 yardCoord=cameraPosition-vViewPosition*mat3(viewMatrix);
  vec3 fieldN=abs(normal*mat3(viewMatrix));
  vec3 fieldU=vec3(1.,0.,0.),fieldV=vec3(0.,0.,1.);
  ${["grass","road"].includes(e)?"":`
  if(fieldN.y<max(fieldN.x,fieldN.z)){
   fieldV=vec3(0.,1.,0.);
   if(fieldN.x>fieldN.z)fieldU=vec3(0.,0.,1.);
  }`}
  vec2 fieldUv=vec2(dot(yardCoord,fieldU),dot(yardCoord,fieldV))/${n.toFixed(3)};
  ${e==="wood"?`
   fieldUv=vec2(fieldUv.y*.64,fieldUv.x*1.47);
   fieldUv.x+=.022*sin(fieldUv.y*3.1); `:""}
  vec3 rawFilm=texture2D(fieldAlbedo,fieldUv).rgb;
  ${e==="grass"||e==="road"?`
   vec2 big=vec2(fieldUv.x*.219+fieldUv.y*.167,fieldUv.y*.219-fieldUv.x*.167);
   rawFilm=mix(rawFilm,texture2D(fieldAlbedo,big).rgb,.29);`:""}
  vec3 measured=clamp(rawFilm/max(fieldMean,vec3(.025)),.19,2.);
  float shadeG=dot(measured,vec3(.26,.62,.12));
  vec3 ratioG=mix(vec3(shadeG),measured,${e==="grass"?".39":".26"});
  diffuseColor.rgb*=mix(vec3(1.),clamp(ratioG*ratioG,.185,1.9),${r.toFixed(3)});
  vec3 grit=texture2D(fieldDetail,fieldUv).rgb;
  roughnessFactor=clamp(roughnessFactor+(grit.b-.61)*.30,.1,.99);
  vec2 dG=grit.rg*2.-1.;
  vec3 bumpG=mat3(viewMatrix)*(fieldU*dG.x+fieldV*dG.y);
  normal=normalize(normal+(bumpG-normal*dot(bumpG,normal))*${s.toFixed(3)});
 `)}function Y0(i,e){if(!i?.isMeshStandardMaterial||i.userData.hasDaylight)return;i.userData.hasDaylight=!0;let t=i.onBeforeCompile,n=i.customProgramCacheKey(),r=i.userData.finish;i.customProgramCacheKey=()=>n+"-sky9-"+r+e,i.onBeforeCompile=(s,o)=>{t.call(i,s,o),Object.assign(s.uniforms,yn),s.fragmentShader=s.fragmentShader.replace("#include <envmap_physical_pars_fragment>",X0+`
`+W0),q0(s,r),e&&ou(s)}}var pu=`
uniform sampler2D dayRadiance,lateRadiance;
uniform float phaseLight,nightLight;
uniform mat3 skyYaw;
// Clear blue air under the photographed clouds. The photo supplies cloud shape and
// light; the open sky between them is a clean gradient from horizon to zenith.
vec3 clearSky(vec3 photo,float up){
 float cool=(photo.b-photo.r)/max(photo.b,.001);
 float cloud=(1.-smoothstep(.10,.40,cool))*smoothstep(.07,.21,up)*(1.-smoothstep(.62,.86,up));
 float h=clamp(up,0.,1.);
 vec3 air=mix(vec3(.50,.80,1.20),vec3(.185,.44,.98),smoothstep(0.,.30,h));
 air=mix(air,vec3(.075,.235,.66),smoothstep(.22,1.,h));
 float l=dot(photo,vec3(.24,.67,.09));
 vec3 puff=vec3(1.0,1.03,1.08)*clamp(.62+.55*l,.85,1.9);
 return mix(air,puff,cloud*.92);
}
// Evening: rose at the horizon, clear blue overhead, with the photographed clouds lit from below.
vec3 lateSky(vec3 photo,float up){
 float h=clamp(up,0.,1.),l=dot(photo,vec3(.3,.6,.1));
 vec3 air=mix(vec3(1.18,.80,.72),vec3(.60,.62,.86),smoothstep(0.,.26,h));
 air=mix(air,vec3(.17,.30,.66),smoothstep(.16,.85,h));
 float warm=smoothstep(.0,.5,(photo.r-photo.b)/max(photo.r,.001))*(1.-smoothstep(.62,.88,h));
 return air*(.72+.34*min(l,1.6))+vec3(.34,.17,.12)*warm*min(l,1.2)*smoothstep(.02,.2,h);
}
vec3 visibleLight(vec3 d){
 vec3 q=skyYaw*normalize(d);
 vec2 coord=vec2(atan(q.z,q.x)*.159154943+.5,asin(clamp(q.y,-1.,1.))*.318309886+.5);
 return mix(clearSky(texture2D(dayRadiance,coord).rgb,(normalize(d).y-.143)/.857),lateSky(texture2D(lateRadiance,coord).rgb,(normalize(d).y-.143)/.857),phaseLight);
}`;function Z0(i){let e=new _t;e.setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3));let t=new pt({depthWrite:!1,uniforms:yn,vertexShader:`varying vec3 dir;
   void main(){
    vec3 viewRay=vec3(position.xy/projectionMatrix[0][0],-1.);
    viewRay.y=position.y/projectionMatrix[1][1];
    dir=viewRay*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:pu+`
   varying vec3 dir;
   void main(){
    if(isOrthographic)discard;
    vec3 ray=normalize(dir);
    float up=clamp(ray.y,0.,1.);
    vec3 skyColour=visibleLight(vec3(ray.x,ray.y*.79+.143,ray.z));
    vec3 haze=mix(vec3(.62,.90,1.24),vec3(1.16,.80,.74),phaseLight);
    skyColour=mix(haze,skyColour,smoothstep(-.02,.10,up));
    // Distant ocean seen through the open side of the garden.
    float ocean=smoothstep(.39,.82,ray.z)*(1.-smoothstep(-.012,-.008,ray.y));
    float swell=.008*sin(1290.*ray.y+2.2*sin(80.*ray.x))+.007*sin(475.*ray.y+5.3*sin(ray.x*11.));
    vec3 surf=mix(vec3(.067,.174,.196),vec3(.388,.574,.64),exp(min(0.,ray.y+.012)*9.));
    skyColour=mix(skyColour,(surf+swell)*mix(vec3(1.),vec3(1.16,.78,.62),phaseLight),ocean);
    vec3 dark=mix(vec3(.058,.107,.208),vec3(.004,.011,.034),smoothstep(0.,.62,up));
    gl_FragColor=vec4(mix(skyColour,dark*(1.-.57*ocean),nightLight),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),n=new tt(e,t);n.frustumCulled=!1,n.renderOrder=1e4,n.name="Atmosphere",i.add(n)}async function mu(i,e,t){let n=window.canopy||window.avenue,[r,s]=await Promise.all([cu(n[0]),cu(n[1]),H0(),G0(),au(t)]);delete window.canopy,delete window.avenue;let o=i.clippingPlanes;i.clippingPlanes=[];let a=new Ir(i),c=a.fromEquirectangular(r),l=a.fromEquirectangular(s);e.environment=c.texture,yn.dayFiltered.value=$l(i,c),yn.lateFiltered.value=$l(i,l),l.dispose(),a.dispose(),i.clippingPlanes=o,yn.dayRadiance.value=r,yn.lateRadiance.value=s;let h={p:1.88,w:-.66,v:2.25,s:.14}[t];return yn.skyYaw.value.setFromMatrix4(new rt().makeRotationY(h)),Z0(e),document.body.dataset.light="hdr",{connect(u){let p=new Set;u.traverse(d=>{d.isMesh&&p.add(d.material)}),e.traverse(d=>{if(d.isMesh)for(let g of Array.isArray(d.material)?d.material:[d.material]){if(g?.isShaderMaterial&&g.uniforms.behind&&(Object.assign(g.uniforms,yn),g.fragmentShader=pu+`
`+g.fragmentShader.replace("float fresnel=.04+",`
       vec3 rFrost=reflect(-viewDir,n);
       vec3 skyFrost=visibleLight(rFrost)+visibleLight(rFrost+vec3(.06,.03,.01))+visibleLight(rFrost-vec3(.06,.03,.01));
       reflection=mix(reflection,skyFrost/(6.+skyFrost)*.63,.54*(1.-evening));
       float fresnel=.04+`)),d.userData.wind&&!g.userData.airOnTips){g.userData.airOnTips=!0;let x=g.onBeforeCompile,m=g.customProgramCacheKey();g.customProgramCacheKey=()=>m+"-tip-air",g.onBeforeCompile=(f,v)=>{x.call(g,f,v),Object.assign(f.uniforms,{lateAir:yn.phaseLight,blueAir:yn.nightLight}),f.fragmentShader=`uniform float lateAir,blueAir;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
        float trail=isOrthographic?max(0.,vViewPosition.z-561.):max(0.,vViewPosition.z-24.);
        float cover=(1.-exp(-trail*${{s:".00126",w:".00082",v:".00131"}[t]}))*(1.-.62*blueAir);
        vec3 veil=mix(mix(vec3(.67,.763,.85),vec3(.80,.655,.665),lateAir*(1.-blueAir)),vec3(.034,.062,.134),blueAir);
        outgoingLight=mix(outgoingLight,veil,min(.17,cover*.62));
        #include <opaque_fragment>`)}}Y0(g,p.has(g)&&!g.transparent)}})},set(u,p,d,g,x){let m=Math.max(lu(u,15.7,18.4),1-lu(u,7.6,10.45));yn.phaseLight.value=m,yn.nightLight.value=p,e.environmentIntensity={p:.131,s:.114,v:.122,w:.142}[t]*(1-.53*m)*(1-p)+.019*p,g.intensity*=1-(t==="p"?.7:.59)*(1-p),x.intensity*=1-.41*(1-p),d.intensity*=1+(t==="p"?.16:.018)*(1-p),d.color.lerp(new De(16769983),.22*(1-m)*(1-p)),i.toneMappingExposure*=1+.17*p,g.intensity*=1+.35*p,i.toneMappingExposure*=1-{p:.058,s:.069,v:.085,w:.063}[t]*(1-p)}}}function gu(){let i=Ye.shadowmap_pars_fragment,e=i.indexOf("float getShadow("),t=i.indexOf("shadowCoord.z += shadowBias;",e);if(t<0)throw Error("Unexpected Three shadow function");i=i.slice(0,t)+`
  vec3 rx=dFdx(shadowCoord.xyz),ry=dFdy(shadowCoord.xyz);
  float det=rx.x*ry.y-rx.y*ry.x;
  vec2 sl=vec2(ry.y*rx.z-rx.y*ry.z,rx.x*ry.z-ry.x*rx.z)/(abs(det)>1.e-17?det:1.);
  sl*=min(1.,4./max(length(sl),1.e-8));
  shadowCoord.z += shadowBias;
 `+i.slice(t+28);let r="#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",s=i.indexOf(r,e),o=i.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",s);if(s<0||o<0)throw Error("Unexpected Three filter type");let a=`
  vec2 texel=1./shadowMapSize;
  vec2 pixel=shadowCoord.xy*shadowMapSize-.5;
  vec2 f=fract(pixel);
  vec2 center=(.5+floor(pixel+.5))*texel;
  #ifdef EAVE_FILTER
  // Find the nearby shadow casters before filtering. Anchor the kernel to
  // the light's texels, not to the screen, so it stays put during an orbit.
  vec2 receiver=shadowCoord.xy;
  float occluder=0.,support=0.;
  for(int j=0;j<9;j++){
   vec2 search=(vec2(float(j%3),float(j/3))-1.)*2.*texel;
   vec2 here=center+search;
   float gap=(shadowCoord.z+dot(here-receiver,sl)-unpackRGBAToDepth(texture2D(shadowMap,here)))*709.5;
   float hit=smoothstep(.028,.136,gap);
   support+=hit;
   occluder+=hit*min(gap,6.);
  }
  // A broader penumbra across a deep porch, narrow at mullions and stairs.
  // Use a continuous compact kernel rather than moving the taps with depth.
  float separation=occluder/max(1.,support);
  float radius=1.58+1.68*smoothstep(.0,3.75,separation)*min(1.,shadowMapSize.x/4096.);
  float invRadius=1./(radius*radius);
  shadow=0.;
  float norm=0.;
  for(int ix=0;ix<6;ix++){
   for(int iy=0;iy<6;iy++){
    vec2 offset=vec2(float(ix)-2.,float(iy)-2.)-f;
    float supportXY=max(0.,1.-dot(offset,offset)*invRadius);
    float weight=supportXY*supportXY;
    vec2 here=receiver+offset*texel;
    float dz=dot(offset*texel,sl);
    float actual=unpackRGBAToDepth(texture2D(shadowMap,here));
    shadow+=weight*smoothstep(-.000011,.000011,actual-shadowCoord.z-dz);
    norm+=weight;
   }
  }
  shadow/=max(norm,.001);
  #else
  float blocker=unpackRGBAToDepth(texture2D(shadowMap,center));
  float gap=max(0.,shadowCoord.z+dot(center-shadowCoord.xy,sl)-blocker);
  float spread=1.+1.36*smoothstep(.00028,.024,gap);
  shadow=0.;
  float norm=0.;
  for(int ix=0;ix<4;ix++){
   for(int iy=0;iy<4;iy++){
    vec2 offset=vec2(float(ix)-1.,float(iy)-1.)-f;
    vec2 weight=clamp(2.-abs(offset),0.,1.);
    vec2 uv=(floor(pixel+offset*spread+.5)+.5)*texel;
    float dz=dot(uv-shadowCoord.xy,sl);
    float d=unpackRGBAToDepth(texture2D(shadowMap,uv));
    float tap=weight.x*weight.y;
    shadow+=tap*smoothstep(-.000014,.000014,d-shadowCoord.z-dz);
    norm+=tap;
   }
  }
  shadow/=norm;
  #endif
 `;Ye.shadowmap_pars_fragment=i.slice(0,s)+r+a+i.slice(o)}var J0=Math.PI,Mo=i=>i-Math.floor(i);Ye.tonemapping_fragment.includes("photoGrade")||(Ye.tonemapping_fragment=`#if defined( TONE_MAPPING )
 gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);
 { // photoGrade
  vec3 pg=clamp(gl_FragColor.rgb,0.,1.);float pl=dot(pg,vec3(.2126,.7152,.0722));
  pg=max(mix(vec3(pl),pg,1.08),0.);pg=pow(pg/.42,vec3(1.09))*.42;
  gl_FragColor.rgb=pg/(1.+max(0.,max(pg.r,max(pg.g,pg.b))-1.));
 }
#endif`);function xu(i){let e=matchMedia("(pointer:coarse)").matches,t=e?6:16,n=F=>new Tt(1,1,{type:F,minFilter:At,magFilter:At,depthBuffer:!1}),r=n(Rt),s=n(Rt),o=n(Kt),a=n(Kt),c=new Ot,l=new nn(-1,1,1,-1,0,1),h="varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",u=(F,H)=>new pt({uniforms:F,vertexShader:h,fragmentShader:H,depthTest:!1,depthWrite:!1,blending:Rn}),p=u({a:{value:null},b:{value:null},cap:{value:9},first:{value:0}},"varying vec2 uv0;uniform sampler2D a,b;uniform float cap,first;void main(){vec4 s=texture2D(b,uv0);s.rgb*=min(1.,cap/max(max(s.r,s.g),max(s.b,.001)));gl_FragColor=first>.5?s:texture2D(a,uv0)+s;}"),d=u({a:{value:null},b:{value:null},k:{value:1},w:{value:0}},"varying vec2 uv0;uniform sampler2D a,b;uniform float k,w;void main(){gl_FragColor=mix(texture2D(b,uv0),texture2D(a,uv0)/k,w);}"),g=u({b:{value:null}},"varying vec2 uv0;uniform sampler2D b;void main(){gl_FragColor=texture2D(b,uv0);}"),x=new tt(new Cn(2,2),p);c.add(x);let m=(F,H)=>{x.material=F,i.setRenderTarget(H),i.render(c,l)},f=0,v=0,y=0,_=0,T=0,S=!1,E=null,C=null,b=new rt,M=new rt,R=new B,D=new B,I=new B,U=new B,O={pairs:t,get done(){return f>=O.pairs*2},get step(){return f},reset(){f=v=0,S=!1,O.off_?.()},run(F,H,z,W,Q){let ne=performance.now(),fe=ne-y;if(y=ne,f>=O.pairs*2||O.off||(S&&(_=fe>24?Math.min(8,_+2):fe<17.4?Math.max(0,_-1):_,S=!1),!O.fast&&(++v<7||T-- >0))||(E||F.traverse(te=>{te.isHemisphereLight&&(E=te)}),!E||!z.shadow.map))return!1;let Ee=W.width,Ue=W.height;if(!f){O.before?.(F,H);for(let te of[r,s,o,a])(te.width!==Ee||te.height!==Ue)&&te.setSize(Ee,Ue);g.uniforms.b.value=W.texture,m(g,s)}let Fe=f>>1,q=f&1,J=z.shadow,ve=J.map,ge=z.intensity,_e=E.intensity,Ge=F.environmentIntensity,ct=z.color.clone(),L=.86;R.copy(z.position),M.copy(J.matrix),b.copy(H.projectionMatrix);let at=(Mo(.5+f*.7548777)-.5)*2/Ee,ee=(Mo(.5+f*.5698403)-.5)*2/Ue,pe=H.projectionMatrix.elements;H.isPerspectiveCamera?(pe[8]+=at,pe[9]+=ee):(pe[12]+=at,pe[13]+=ee);let se=R.length();if(q){let te=.16+.84*Mo(.5+Fe*.618034),ie=2*J0*Mo(.13+Fe*.7548777+Fe*.0137),He=Math.sqrt(1-te*te);z.position.set(Math.cos(ie)*He,te,Math.sin(ie)*He).multiplyScalar(se),z.color.copy(E.color),z.intensity=2*(_e*L*1.32+Ge*.55*2.9)/.58}else{D.copy(R).normalize(),I.set(-D.z,0,D.x).normalize(),U.crossVectors(D,I);let te=Fe*2.3999632,ie=.0088*Math.sqrt((Fe+.5)/O.pairs);z.position.copy(D).addScaledVector(I,Math.cos(te)*ie).addScaledVector(U,Math.sin(te)*ie).multiplyScalar(se),z.intensity=2*ge}E.intensity=_e*(1-L),F.environmentIntensity=Ge*.45,z.updateMatrixWorld();let de=O.cache?.[f];if(de?(J.map=de.map,J.matrix.copy(de.matrix),i.shadowMap.needsUpdate=!1):(J.map=O.cache?null:C,i.shadowMap.needsUpdate=!0),Q(r),O.cache?de||(O.cache[f]={map:J.map,matrix:J.matrix.clone()}):C=J.map,J.map=ve,J.matrix.copy(M),i.shadowMap.needsUpdate=!1,z.position.copy(R),z.color.copy(ct),z.intensity=ge,E.intensity=_e,F.environmentIntensity=Ge,z.updateMatrixWorld(),H.projectionMatrix.copy(b),p.uniforms.a.value=o.texture,p.uniforms.b.value=r.texture,p.uniforms.cap.value=q?2.6:14,p.uniforms.first.value=f?0:1,m(p,a),[o,a]=[a,o],f++,!(f&1)){let te=f>>1;d.uniforms.a.value=o.texture,d.uniforms.b.value=s.texture,d.uniforms.k.value=f,d.uniforms.w.value=te/O.pairs,m(d,W)}return i.setRenderTarget(null),T=_,S=!0,!0}};return globalThis.finer=O,O}function vu(i,e){let t=matchMedia("(pointer:coarse)").matches,n=t?e:e.clone(),r=t?695e3:124e4,s=r,o=0,a=0,c=0,l=0;return(h,u,p)=>{let d=performance.now();if(!h||d-c>110)a=d,o=0;else if(++o>=27){let g=(d-a)/o;g>17.7?(s=Math.max(r*.48,s*.74),l=0):g<13.1&&++l>=7?(s=Math.min(r,s*1.13),l=0):g>=13.1&&(l=0),a=d,o=0}return c=d,{target:h?n:e,scale:h?Math.min(.91,Math.sqrt(s/(u*p))):1}}}function _u(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let e=new Tt(1,1,{type:Rt,minFilter:At,magFilter:At,depthTexture:new Di(1,1,Bn),samples:Math.min(4,i.capabilities.maxSamples)}),t=vu(i,e),n=new Tt(1,1,{type:Rt,depthBuffer:!1}),r=new Ot,s=new Ot,o=new nn(-1,1,1,-1,0,1),a={raw:{value:e.texture},zmap:{value:e.depthTexture},pixel:{value:new Ke},meters:{value:1},lens:{value:new B}};Object.assign(a,{evening:Et,twilight:Xi,shafts:_o,lightDir:qt,sideSun:{value:0},shadowTex:{value:null},invVP:{value:new rt},lightVP:{value:new rt},eyeRay:{value:new B},speed:{value:0}});let c=new pt({uniforms:a,transparent:!1,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 uv0;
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
  float visibility=(.83*corner+.17*(lens.z>.5?1.:0.))*(1.-smoothstep(.0,.31,evening))*(1.-.82*twilight);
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
   float lit=step(a.z-.000035,unpackRGBAToDepth(textureLod(shadowTex,a.xy,0.)));
   if(any(lessThan(a.xy,vec2(0.)))||any(greaterThan(a.xy,vec2(1.))))lit=1.;
   weight+=density;sum+=lit*density;
  }
  float golden=1.-smoothstep(.17,.78,lightDir.y);
  float scatter=dist/16.*(.00057+.00121*golden);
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
  float strength=.049+.096*golden;
  float plume=(.1+.98*band+.35*diffuse)*(.79+.32*phase)*smoothstep(.025,.77,ft);
  float litLength=min(1.,weight*dist/171.);
  float glow=litLength*strength*plume*(.8+.52*phase);
  return mix(color,color*exp(-weight*scatter*.36)+haze*(sum*scatter*(.41+1.67*phase)+glow),visibility);
 }
 uniform sampler2D halo;
 float distAt(vec2 p){float v=textureLod(zmap,p,0.).x;return lens.z>0.?lens.x*lens.y/(lens.y-v*(lens.y-lens.x)):lens.x+v*(lens.y-lens.x);}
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
   float theta=fract(dot(gl_FragCoord.xy,vec2(.324717957,.7548776662)))*6.283185;vec2 axis=vec2(cos(theta),sin(theta));
   for(int i=0;i<12;i++){
    float t=(float(i)+1.)/12.;
    float r=1.1+t*t*min(mix(46.,28.,lens.z),1.34/meters);
    vec2 delta=round(axis*r);
    occlusion+=stepPair(z,delta,meters*length(delta));
    axis=mat2(.36236,.93204,-.93204,.36236)*axis;
   }
  }
  vec3 lit=c.rgb/max(.001,c.a);
  lit*=exp(-occlusion*mix(.079,.043,lens.z));
  vec4 hit=invVP*vec4(uv0*2.-1.,texture2D(zmap,uv0).x*2.-1.,1.);
  // In the axon the camera follows the subject at 568 metres. Apply
  // aerial perspective behind the subject and keep the section crisp.
  vec3 w=hit.xyz/hit.w;
  float path=lens.z>.5?max(0.,z-24.):max(0.,z-561.);
  float veil=(1.-exp(-path*.00082))*(1.-.62*evening);
  vec3 mist=mix(mix(vec3(.67,.763,.85),vec3(.80,.655,.665),twilight),vec3(.034,.062,.134),evening);
  if(z<1140.)lit=mix(air(w,lit),mist,min(.32,veil)*(1.-smoothstep(.94,.99,eyeRay.y)*(1.-lens.z)));

  lit+=mix(.176,.287,evening)*texture2D(halo,uv0).rgb;
  gl_FragColor=vec4(lit*c.a,c.a);
 }`}),l=new pt({uniforms:{plate:{value:n.texture},zmap:a.zmap},depthWrite:!0,depthFunc:br,vertexShader:c.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D plate,zmap;
 void main(){
  vec4 c=texture2D(plate,uv0);
  gl_FragDepth=texture2D(zmap,uv0).x;
  gl_FragColor=vec4(c.rgb/max(.001,c.a),c.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb*=gl_FragColor.a;
 }`}),h=new Cn(2,2),u=()=>new Tt(1,1,{type:Rt,depthBuffer:!1}),p=u(),d=u(),g=u();a.halo={value:g.texture};let x=new Ot,m={value:e.texture},f={value:new Ke},v={value:!0};x.add(new tt(h,new pt({uniforms:{src:m,stride:f,first:v},vertexShader:c.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D src;uniform vec2 stride;uniform bool first;
   void main(){
    vec3 sum=vec3(0.);
    if(first){
     for(int i=0;i<4;i++)for(int j=0;j<4;j++){
      vec3 c=texture2D(src,uv0+(vec2(float(i),float(j))-1.5)*stride).rgb;
      sum+=clamp(c-.57,vec3(0.),vec3(8.))*.0625*smoothstep(.75,1.26,c.r);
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
   }`,depthTest:!1,depthWrite:!1})));function y(){let D=Math.ceil(i.domElement.width/5),I=Math.ceil(i.domElement.height/5);for(let U of[p,d,g])U.setSize(D,I);v.value=!0,f.value.set(1/S,1/E),m.value=e.texture,i.setRenderTarget(p),i.render(x,o),v.value=!1,f.value.set(1/D,0),m.value=p.texture,i.setRenderTarget(d),i.render(x,o),f.value.set(0,1/I),m.value=d.texture,i.setRenderTarget(g),i.render(x,o)}s.add(new tt(h,c)),r.add(new tt(h,l));let _=u(),T=new Ot;T.add(new tt(h,new pt({uniforms:{raw:a.raw,px:a.pixel},vertexShader:c.vertexShader,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 uv0;uniform vec2 px;uniform sampler2D raw;
  void main(){
   vec2 d=px*.5;
   vec4 c=texture2D(raw,uv0+d)+texture2D(raw,uv0-d)+texture2D(raw,uv0+vec2(d.x,-d.y))+texture2D(raw,uv0+vec2(-d.x,d.y));
   gl_FragColor=vec4(c.rgb/max(c.a,.01),1.);
  }`})));let S=0,E=0,C=!0,b=xu(i),M=(D,I,U,O,F)=>{let H=i.domElement,z=t(O,H.width,H.height),W=z.scale;z.target!==e&&(e=z.target,a.raw.value=e.texture,a.zmap.value=e.depthTexture,U=!0);let Q=Math.max(1,Math.floor(H.width*W)),ne=Math.max(1,Math.floor(H.height*W));(Q!==S||ne!==E)&&(U=!0,S=Q,E=ne,e.setSize(S,E),n.setSize(S,E),a.pixel.value.set(1/S,1/E)),a.lens.value.set(I.near,I.far,I.isPerspectiveCamera?1:0),a.meters.value=(I.top-I.bottom)/E;let fe=Ee=>{I.layers.set(0),i.setRenderTarget(e),i.render(D,I),M.glass&&M.glass.visible&&M.glass.material.clippingPlanes[0].constant>7.08&&(_.setSize(Math.ceil(S/2),Math.ceil(E/2)),i.setRenderTarget(_),i.render(T,o),i.setRenderTarget(e),i.autoClear=!1,I.layers.set(2),i.render(D,I),i.autoClear=!0,I.layers.set(0)),a.sideSun.value=qt.value.dot(R.setFromMatrixColumn(I.matrixWorld,0)),a.invVP.value.multiplyMatrices(I.matrixWorld,I.projectionMatrixInverse),I.isPerspectiveCamera?a.eyeRay.value.copy(I.position):I.getWorldDirection(a.eyeRay.value).negate(),a.speed.value=O?1:0,Ee===n&&(a.shadowTex.value=F.shadow.map.texture),Ee===n&&a.lightVP.value.copy(F.shadow.matrix),y(),i.setRenderTarget(Ee),i.render(s,o),i.setRenderTarget(null)};if(U)for(b.reset(),fe(n);b.now&&!b.done;)b.run(D,I,F,n,fe);else O||b.run(D,I,F,n,fe);i.render(r,o),i.autoClear=!1,I.layers.set(1),i.render(D,I),I.layers.set(0),i.autoClear=!0},R=new B;return M.pixel=a.pixel,M.meters=a.meters,M.back={value:_.texture},M.finer=b,M}var bo=B,{sin:an,cos:Ss,PI:$0}=Math;function K0(i,e){let r=new Float32Array(64e4).fill(-99),s=new Float32Array(800*800).fill(-99);for(let o of[...i.children,...e.children]){if(!["Lawn","Moss","Stone","Boulder","Shale","Deck","Floor","Granite","Gravel","Mulch","Stream","Pool","Bank","Shingle","Piers","Path","Plinth","LanternStone"].includes(o.name))continue;let{attributes:a,index:c}=o.geometry,l=a.position.array,h=c.array,u=["Lawn","Moss"].includes(o.name)?r:s;for(let p=0;p<h.length;p+=3){let d=h[p]*3,g=h[p+1]*3,x=h[p+2]*3;if(Math.min(l[d+1],l[g+1],l[x+1])>1.73)continue;let m=l[d]*12.5+400,f=l[d+2]*12.5+400,v=l[g]*12.5+400,y=l[g+2]*12.5+400,_=l[x]*12.5+400,T=l[x+2]*12.5+400,S=v-m,E=y-f,C=_-m,b=T-f,M=S*b-E*C;if(Math.abs(M)<.001)continue;let R=Math.max(0,Math.ceil(Math.min(m,v,_))),D=Math.min(799,Math.floor(Math.max(m,v,_))),I=Math.max(0,Math.ceil(Math.min(f,y,T))),U=Math.min(799,Math.floor(Math.max(f,y,T)));for(let O=I;O<=U;O++)for(let F=R;F<=D;F++){let H=((F-m)*b-(O-f)*C)/M,z=((O-f)*S-(F-m)*E)/M;if(H<0||z<0||H+z>1)continue;let W=l[d+1]*(1-H-z)+l[g+1]*H+l[x+1]*z,Q=O*800+F;W>u[Q]&&(u[Q]=W)}}}return(o,a,c=0)=>{let l=Math.round(a*12.5+400)*800+Math.round(o*12.5+400),h=r[l];if(!(h>-.431)||s[l]>h-.013)return null;if(c){for(let u of[-1,1,-800,800])if(s[l+c*u]>h-.01||Math.abs(r[l+c*u]-h)>.12)return null}return new bo(o,h-.016,a)}}var Vn;function yu(){if(Vn)return Vn;let i=2417835,e=new Uint8Array(256*256);for(let t=0;t<e.length;t++)i=Math.imul(1664525,i)+1013904223>>>0,e[t]=i>>>24;return Vn=new zt(e,256,256,yi),Vn.wrapS=Vn.wrapT=Xt,Vn.generateMipmaps=!0,Vn.minFilter=Ct,Vn.magFilter=dt,Vn.needsUpdate=!0,Vn}function Mu(i,e,t,n,r,s,o){let a=K0(i,e),c=7935,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,h=v=>v[Math.floor(l()*v.length)],u=[7439679,8690767,5599546,8755525,7574097,5206335,7575624],p=[4153921,4485449,8228931,6652742,4813137],d=(v,y,_,T)=>new bo(v.x+_*Ss(y),v.y+T,v.z+_*an(y));function g(v,y,_,T){let S=l()*6.28;for(let E=0;E<_;E++){let C=S+E*2.39996,b=Ss(C),M=an(C),R=.002+y*(.011+.011*l()),D=y*(.29+.83*l()),I=y*(.17+.85*l()),U=d(v,C,l()*.037,0),O=E===3||E===13?n:t,F=O.w.length,H=l()<.72?T:h(u);for(let[z,W,Q,ne]of[[0,0,1,.52],[.32,.66,1,1.09],[1,1,.06,1.41]]){let fe=d(U,C,D*z,I*W+.16*y*an($0*W));for(let Ee of[-1,1])O.vertex(new bo(fe.x-Ee*M*R*Q,fe.y,fe.z+Ee*b*R*Q),H,ne,.5+Ee*.5,z,O===n?y*.12*z:0)}O.f.push(F,F+1,F+2,F+1,F+3,F+2,F+2,F+3,F+4,F+3,F+5,F+4)}}function x(v,y){let _=d(v,l()*6.28,.04,y);t.branch(v,_,.003,.002,7835716,4);let T=l()<.72;for(let S=0;S<3;S++){let E=S*2.094+y*17;s.blade(_,E,-.016,.048,.022,.017,T?16775401:11707102,4,0,1.3,!0),s.blade(_,E+.96,.043,.024,.008,.014,T?16380646:14536432,3,0,1.48,!0),s.blade(_,E,.007,.028,.009,.004,16762977,3,0,1.48,!1)}}for(let v=0;v<2950;v++){let y=-5.72+12.62*l(),_=5.21+5.56*l(),T=a(y,_);if(!T)continue;let S=.5+.26*an(4*y+Ss(9*_))+.24*an(6*_+an(5*y)),E=T.y<-.348;if(!E&&S<.38)continue;let C=(.036+.083*S)*(.69+.85*l())*(E?1.29:1);if(g(T,C,E?9:6,h(u)),v%7===0&&S>.39){let b=h(p),M=.106+.16*l();for(let R=0;R<11;R++){let D=R*2.4+v,I=M*(.47+.49*l());r.blade(T,D,M*(.33+.82*l()),I,M*.29,.11*M*(.7+l()),b,4,0,.72+.64*l(),!0)}if((y>2.8||y<-.45)&&v%3===0)for(let R=0;R<3;R++)x(d(T,2.4*R,.043,0),M*(1.33+.48*l()))}}let m=c;function f(v,y){let T=o.w.length,S=l()*6.28,E=y*(.22+.22*l()),C=.61+.42*l(),b=h([6124858,5400372,6322497,7703875,5533753]);for(let M=0;M<3;M++)for(let R=0;R<10;R++){let D=R*6.2831853/10,I=y*(1+.15*an(S+D*3)+.08*Ss(S+D*4))*[1,.9,.48][M],U=new bo(v.x+Ss(D)*I,v.y+(M===0?-.045:E*(M===1?.43:.87)+.014*l()),v.z+an(D)*I*C);if(o.vertex(U,b,(.67+.51*l())*[.24,.73,1.29][M],.21,.67,0),M){let O=T+(M-1)*10+R,F=T+(M-1)*10+(R+1)%10;o.f.push(O,O+10,F,F,O+10,F+10)}}o.vertex(d(v,S,.19*y,E),b,1.45,.24,.72);for(let M=0;M<10;M++)o.f.push(T+20+M,T+30,T+20+(M+1)%10)}for(let v=0;v<1860;v++){let y=-3.9+10.1*l(),_=7.16+3.17*l(),T=a(y,_);if(!T||T.y>-.28)continue;let S=!a(y+.125,_)||!a(y-.125,_)||!a(y,_+.125)||!a(y,_-.125);if(!S&&an(y*7-_*4)+.64*an(7*_+2*y)<.52)continue;let E=(S?.092:.076)+.087*l();if(f(T,E),v%2===0)for(let C=0;C<3;C++){let b=d(T,C*2.4,E*.68,.018);g(b,.058+l()*.094,7,h(u))}}c=m;for(let v=0;v<2900;v++){let y=l()*55-28,_=v<1700?15.35+l()*3.46:l()*46-20,T=Math.abs(y)>21.7||_<-12||_>21;if(!T&&_<15.47)continue;let S=.5+.25*an(.92*y+.63*_)+.18*an(1.7*_-y*1.3)+.14*an(y*3+_*4);if(S<.44)continue;let E=a(y,_,2);if(!E)continue;let C=(T?.22:.14)+S*.23;if(g(E,C*(.61+.58*l()),12,h(u)),v%3===0&&S>.57)for(let b=0;b<8;b++){let M=b*2.4+v,R=C*(.47+.41*l());r.blade(E,M,R*(.62+.54*l()),R,R*.31,.053*R,h(p),3,0,1.04,!1)}}for(let v=0;v<940;v++){let y=l()*55-27.5,_=l()*9.3+19.8,T=a(y,_,3);if(!T)continue;let S=.48+.32*an(y*.46+_*.93)+.17*an(_*3-y*1.9);if(S<.46)continue;let E=(.41+.58*l())*S*(Math.abs(y)<7?.68:1),C=h(p);for(let b=0;b<9;b++){let M=b*2.39996+v,R=E*(.58+.54*l());r.blade(T,M,R*(.34+.53*l()),R*.72,R*.29,R*.086,C,3,0,.91+.44*l(),!1)}}}var Ur;function bu(){if(Ur)return Ur;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=6512,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(o,a,c){e.save(),e.translate(o,a),e.rotate(n()*6.28),e.scale(c,c*(.53+n()*.56));for(let l=0;l<5;l++){e.rotate(1.25664);let h=e.createLinearGradient(0,0,0,-1);h.addColorStop(0,"#bb7782"),h.addColorStop(.35,"#ffcfdb"),h.addColorStop(1,n()<.52?"#fff3ee":"#ffe8ef"),e.fillStyle=h,e.beginPath(),e.moveTo(0,.08),e.bezierCurveTo(-.67,-.43,-.45,-1.2,-.075,-.98),e.lineTo(0,-.86),e.lineTo(.073,-.98),e.bezierCurveTo(.41,-1.2,.58,-.47,0,.08),e.fill()}e.fillStyle="#b25d44",e.beginPath(),e.arc(0,0,.14,0,6.284),e.fill(),e.fillStyle="#fff1a6";for(let l=0;l<7;l++)e.rotate(.898),e.beginPath(),e.arc(0,.19,.054,0,6.284),e.fill();e.restore()}function s(o,a,c,l,h){let u=o+l*Math.sin(c),p=a-l*Math.cos(c);if(e.lineWidth=h*1.27+1.4,e.strokeStyle=h?"#785149":"#995449",e.beginPath(),e.moveTo(o,a),e.quadraticCurveTo(o+(u-o)*.39+5,a+(p-a)*.69,u,p),e.stroke(),h>0)for(let d=0;d<6;d++){let g=.21+d*.149;s(o+g*(u-o),a+g*(p-a),c+(d%2?1:-1)*(.28+.88*n()),l*(.31+.24*n()),h-1)}else{n()<.56&&(e.fillStyle=n()<.6?"#819258":"#ba805d",e.beginPath(),e.ellipse(u,p,6,19,c+.68,0,6.284),e.fill());for(let d=0;d<3;d++){let g=n(),x=(d-1)*13;r(o+(u-o)*g+x,a+(p-a)*g-8*n(),9+n()*11)}r(u,p,10+n()*12)}}for(let o=0;o<4;o++){e.save(),e.translate(o%2*512,(o>>1)*512),e.beginPath(),e.rect(4,4,504,504),e.clip(),s(257,479,n()*.34-.17,290,2);for(let a of[-1,1])s(256,382,a*(.54+.29*n()),181,2);e.restore()}return Ur=new An(i),Ur.colorSpace=tn,Ur.anisotropy=4,Ur}var Su="eQHgFVxS1vZJXttF82cX9vQ7br6fLPLsQrtQxJrZAwCjy0EakspUFIzx0+G/Zu7nN7NSsKXgPhXb94nGlBoB7SdgumK82v7thfIREIUQAORMBGPUkSZjJ6QesR6euPf2kQE60rOp3PospkrZqq5lMbBXKi1RrM8OCiF4Bnjf0zmZC7ozYcT876FN6eC7ndIXqDu+8Zu4s/aKJOzeifPp+HoT7wuN0fPm30NkPGPRDu2RBjrfX7bs5mJNDddFoB4EpQKqFnns/unBQVaspAjkFx6RznQp6yMMJInzdyX6Ke3K1WmhT++3AMpGqPObtwD4mUUNvqjFGhApmTo7R1Qt7EC3T6Sr/CnoXEE2UabiSilXwr+otNIGH/KE9y/ycxDr5AZ6V6oZ/RQbEIeN2+Ee99KNE5QjzejoQsOpvpgX+/A7bgUF+H0B8+rai++LKZ1BVxJY6I8wUBW96ZkkbtD0HU5RymG2HML4sbtFMZjQJwGJHukmUqrW6eG2YLlcL/UqtmHkYTnJ9+nxOW7gasXs+ZrG1S+SJMoMg/4C/n331u3CY9PmwZcC861IxNqdvs5GrUfDDbib9+xgThC4SkcJ8vgTe9Nz6wPq";var wu;function j0(){let i=Uint8Array.from(atob(Su),m=>m.charCodeAt(0)),e=new Int8Array(i.buffer),t=new B,n=new B,r=new B,s=new B,o=new B,a=[],c=[],l=[],h=[],u=[],p=1407,d=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,g=matchMedia("(pointer:coarse)").matches;for(let m=0;m<(g?24:57);m++){let f=m*8;n.fromArray(e,f).normalize(),r.fromArray(e,f+3).normalize(),t.crossVectors(n,r).normalize();let v=m*2.39996323,y=d()*1.9-.82,_=(.33+d()*.67)*Math.sqrt(Math.max(.01,1-y*y));s.set(_*Math.sin(v),y*.84,_*Math.cos(v));let T=.059+d()*.098;for(let S=0;S<2;S++){o.copy(n).multiplyScalar(S?.23:1).addScaledVector(t,S?1:-.2).normalize();let E=new B().crossVectors(r,o).normalize().applyAxisAngle(o,d()-.5),C=new B().crossVectors(o,E).normalize(),b=a.length/3,M=(.64+.5*d())*(.87+.3*y+.26*i[f+7]/255);for(let R=0;R<4;R++){let D=R>>1,I=R&1?1:-1;a.push(...s.clone().addScaledVector(o,D*T).addScaledVector(E,I*T*.34).toArray()),c.push(R&1,D),l.push(...C.toArray()),u.push(M,M,M*.84)}h.push(b,b+1,b+2,b+2,b+1,b+3)}}let x=new _t;for(let[m,f,v]of[["position",a,3],["uv",c,2],["normal",l,3],["color",u,3]])x.setAttribute(m,new Mt(f,v));return x.setIndex(h),x}function Tu(i,e,t,n,r){if(!e.length||!Dr)return;wu??=j0();let s=new ti({side:mt,vertexColors:!0,map:Dr,alphaTest:.32});s.onBeforeCompile=l=>{Object.assign(l.uniforms,{airTime:t,sun:n,dark:r}),l.vertexShader=`uniform float airTime;
`+l.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vec3 base=instanceMatrix[3].xyz;
   float front=base.x*.162+base.z*.084;
   float gust=.79+.34*sin(airTime*.78-front);
   float flap=sin(airTime*4.6+dot(position,vec3(7.,4.,3.)));
   transformed+=gust*vec3(.051*sin(airTime*1.88-front+base.y*.21)+.012*uv.y*flap,.007*flap,.029*cos(airTime*1.34+front));
  `),l.fragmentShader=`uniform vec3 sun;uniform float dark;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 N=normal*mat3(viewMatrix);
   float back=pow(max(0.,dot(-sun,normalize(vViewPosition*mat3(viewMatrix)))),3.);
   outgoingLight+=diffuseColor.rgb*(.16+.37*max(0.,-dot(sun,N))+.4*back)*vec3(1.33,1.16,.48)*(1.-dark);
   #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"leaf-edge-2";let o=new hs(wu,s,e.length),a=new Bt,c=new De;e.forEach(([l,h,u],p)=>{a.position.copy(l),a.rotation.y=p*2.39996,a.scale.setScalar(Math.max(.72,Math.min(2.1,h))),a.updateMatrix(),o.setMatrixAt(p,a.matrix),o.setColorAt(p,c.setHex(u).multiplyScalar(1.23))}),o.name="Crown / individual sunlit leaves",o.userData.wind=!0,o.receiveShadow=!0,i.add(o)}var ws;function Eu(){if(ws)return ws;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=237,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=(s,o,a,c,l,h,u)=>{e.beginPath(),e.moveTo(s,o),e.quadraticCurveTo((s+a)*.5+l,(o+c)*.5+.12*l,a,c),e.strokeStyle="rgb("+u+","+1.025*u+","+.78*u+")",e.lineWidth=h,e.stroke()};for(let s=0;s<4;s++){e.save(),e.translate(512*(s%2),512*(s>>1)),e.beginPath(),e.rect(7,7,498,498),e.clip();let o=(n()-.5)*64;r(253,478,247+o,138,-.62*o,11,105);for(let a=0;a<6;a++){let c=a<5?a%2?1:-1:0,l=c*(.93-.097*a)+n()*.27-.14,h=409-a*40,u=253+o*(478-h)/340,p=118+n()*53,d=u+p*Math.sin(l),g=h-p*Math.cos(l);r(u,h,d,g,c*12,5,82+a*15);for(let x=0;x<62;x++){let m=n(),f=l+(n()-.5)*(3.95-1.94*m),v=u+(d-u)*m+c*5,y=h+(g-h)*m,_=(38+n()*63)*(1-.2*m),T=70+57*m+74*n()+5*a;for(let S=0;S<2;S++){let E=f+S*(.046+n()*.147);r(v,y,v+Math.sin(E)*_,y-Math.cos(E)*_,(n()-.5)*11,1.8+n()*2.8,T+S*15)}}}e.restore()}return ws=new An(i),ws.anisotropy=4,ws}function Au(i,e,t){let n=new Ui(e),r=42,s=21,{normals:o,binormals:a}=n.computeFrenetFrames(r,!1),c=i.w.length;for(let l=0;l<=r;l++){let h=l/r,u=n.getPointAt(h),p=.014+.095*Math.pow(1-h,.83)+.098*Math.exp(-19*h);for(let d=0;d<s;d++){let g=2*Math.PI*d/s,x=o[l].clone().multiplyScalar(Math.cos(g)).addScaledVector(a[l],Math.sin(g)),m=.064*Math.sin(5*g+5*h)+.037*Math.sin(9*g-4*h)+.086*Math.cos(3*g+h*8);if(i.vertex(u.clone().addScaledVector(x,p*(1+m)),t,.92+m+h*.22),l>0){let f=c+(l-1)*s+d,v=c+(l-1)*s+(d+1)%s;i.f.push(f,v,v+s,v+s,f+s,f)}}}return n}var Cu={value:null},Ru={value:new Ke(1,1)},jl={gardenLayers:Ru,gardenField:Cu,gardenNight:Et,gardenDusk:Xi},Ql=`
 uniform sampler2D gardenField;
 uniform vec2 gardenLayers;
 uniform float gardenNight,gardenDusk;
 vec4 fieldAt(vec3 p){
  vec2 st=p.xz/72.+.5;
  vec4 light=texture2D(gardenField,st);
  light.g*=gardenLayers.x;
  light.b*=gardenLayers.y;
  light.a*=min(gardenLayers.x,gardenLayers.y);
  return light*(1.-smoothstep(.47,.5,max(abs(st.x-.5),abs(st.y-.5))));
 }
 vec3 gardenWash(vec3 p,vec3 n,vec4 light){
  float lamp=light.r*(1.-smoothstep(.12,1.48,p.y));
  // A concealed spot under the trained pine, with a cone which widens
  // and loses energy as it climbs the branching stem.
  vec2 p0=p.xz-vec2(4.62,9.94);
  float rise=clamp(p.y+.39,0.,4.);
  vec2 r=p0+rise*vec2(.105,.229);
  float spread=.57+.38*rise;
  float pine=gardenLayers.x*exp(-dot(r,r)/(spread*spread))*(1.-smoothstep(2.54,4.21,rise));
  float facing=clamp(.67-.33*n.y+.23*n.z,.18,1.);
  float sakura=light.g*(.38+.62*smoothstep(.36,1.8,p.y))*(1.-smoothstep(2.8,6.4,p.y));
  float wash=light.b*(1.-smoothstep(.1,1.6,p.y));
  float power=min(1.,gardenNight+.29*gardenDusk);
  return power*(lamp*vec3(1.54,.77,.32)*(.69+.28*n.y)
            +vec3(1.52,.91,.42)*pine*facing
            +vec3(.65,.42,.23)*sakura*facing
            +vec3(.66,.35,.155)*wash);
 }
`;function Pu(i,e,t){let n=document.getElementById("trees"),r=document.getElementById("garden"),s=()=>Ru.value.set(+n.checked,+r.checked);n.addEventListener("change",s),r.addEventListener("change",s),s();let o=512,a=new Uint8Array(o*o*4),c=o/72;function l(u,p,d,g,x,m){let f=o*.5+u*c-.5,v=o*.5+p*c-.5,y=d*c,_=g*c;for(let T=Math.max(0,Math.floor(v-_*2.24));T<=Math.min(o-1,v+_*2.24);T++)for(let S=Math.max(0,Math.floor(f-y*2.24));S<=Math.min(o-1,f+y*2.24);S++){let E=4*(T*o+S)+m,C=255*x*Math.exp(-((S-f)**2/y**2+(T-v)**2/_**2));a[E]=Math.min(255,Math.round(m===3?Math.max(a[E],C):a[E]+C))}}for(let u of i.children){if(!["Shine","GardenGlow"].includes(u.name))continue;let p=u.geometry,d=p.index.array,g=p.attributes.position;for(let x=0;x<d.length;x+=36){let m=0,f=0;for(let y=x;y<x+36;y++)m+=g.getX(d[y]),f+=g.getZ(d[y]);let v=u.name==="GardenGlow"?1.05:.88;l(m/36,f/36,.52*v,.52*v,.94,0),l(m/36,f/36,1.74*v,1.74*v,.46,0)}}for(let[u,p,d,g,,x]of e)x===6&&(l(u+.28,-p+.54,1.55,1.45,.71,1),l(u,-p,2.7,2.7,.29,1)),l(u,-p,g*.58,g*.58,.79,3);for(let[u,p,d,g]of t)l(u,-p,.81*g,.73*g,.68,3);for(let[u,p,d,g,x]of[[-2.92,8.56,1.25,.95,.87],[1.73,9.07,1.1,.72,.75],[5.6,8,.82,.92,.69],[-9.4,12.68,2.83,.73,.65],[9.04,10.9,2.63,.94,.67],[16.45,10.92,3.6,.82,.58],[3.8,-1.74,1.12,2.86,.64],[-8.32,4.23,1.8,3.46,.57],[-8.66,16.29,2.36,1.03,.51],[2.19,16.24,2.1,1.05,.47],[19,16.35,2.67,1.07,.53],[23.67,7.87,1.18,2.36,.48],[-21,9,1.41,1.65,.55]])l(u,p,d,g,x,2);let h=new zt(a,o,o,bt);h.minFilter=Ct,h.magFilter=dt,h.generateMipmaps=!0,h.needsUpdate=!0,Cu.value=h;for(let u of i.children){let p=u.material;if(!p?.userData?.finish||u.name==="Grove")continue;let d=p.onBeforeCompile,g=p.customProgramCacheKey();p.customProgramCacheKey=()=>g+"-garden-light",p.onBeforeCompile=(x,m)=>{d.call(p,x,m),Object.assign(x.uniforms,jl),x.fragmentShader=Ql+x.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 gPos=cameraPosition-vViewPosition*mat3(viewMatrix);
    vec3 gNormal=normal*mat3(viewMatrix);
    vec4 fieldG=fieldAt(gPos);
    outgoingLight*=1.-.46*fieldG.a;
    outgoingLight+=diffuseColor.rgb*gardenWash(gPos,gNormal,fieldG)*(1.-.37*fieldG.a);
    #include <opaque_fragment>`)}}}function So(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=1757,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=c=>"rgb("+c+","+c+","+Math.round(c*.93)+")",s=(c,l)=>c+(l-c)*n();function o(c,l,h,u,p){e.save(),e.translate(c,l),e.rotate(u);let d=h,g=p*d,x=s(119,238);if(fu(e,g,d,x)){e.restore();return}e.fillStyle=r(x),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-g,-d*.13,-g*.86,-d*.67,0,-d),e.bezierCurveTo(g*1.02,-d*.58,g*.89,-d*.13,0,0),e.fill(),e.fillStyle=r(Math.min(255,x*1.17)),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-d),e.bezierCurveTo(g*1.02,-d*.58,g*.89,-d*.13,0,0),e.fill(),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-d*.87),e.strokeStyle="#eae6af8a",e.lineWidth=.85,e.stroke(),e.restore()}for(let c=0;c<4;c++){let u=function(p,d,g,x,m){let f=p+g*Math.sin(x),v=d-g*Math.cos(x);e.beginPath(),e.moveTo(p,d),e.quadraticCurveTo(p+(f-p)*.43+4,d+(v-d)*.6,f,v),e.lineWidth=.94+m*1.13,e.strokeStyle="#8e8360",e.stroke();let y=m?6:9;for(let _=1;_<y;_++){let T=(_+n()*.58)/y,S=p+T*(f-p),E=d+T*(v-d),C=x+s(.39,1.23)*(_%2?1:-1);m?u(S,E,g*s(.32,.59),C,m-1):o(S,E,h*s(.6,1.34),C,l)}o(f,v,h,x,l)};e.save(),e.translate(c%2*512,c>1?512:0),e.beginPath(),e.rect(1,1,510,510),e.clip();let l=[.38,.245,.32,.49][c],h=[31,35,28,26][c];u(253,454,s(264,319),s(-.12,.12),2),u(255,394,s(145,197),s(-1.07,-.7),2),u(254,385,s(157,205),s(.61,1.05),2),c!==1&&u(271,340,136,.11,2),e.restore()}let a=new An(i);return a.anisotropy=2,a}function Iu(i,e){let t=i.geometry,n=t.attributes.uv,r=t.attributes.position,s=[],o=[],a=r.array,c=new Float32Array(r.count);for(let x=0;x<t.index.count;x+=6){let m=t.index.array[x],f=m*3,v=a[f],y=a[f+1],_=a[f+2],T=v*v+_*_,S=n.getX(m)>.4,E=!e&&(y>10.6||v<1&&y>6.15),C=(m*1597334677>>>0)/4294967296,b=!E&&(e?C<(T<13e3?.43:.095):S||C<.43),M=b?s:o;for(let I=0;I<6;I++)M.push(t.index.array[x+I]);let R=Math.hypot(a[f+3]-v,a[f+5]-_),D=e?Math.min(.55,.032+R*.095):Math.min(.127,.019+R*.104);for(let I=0;I<4;I++)c[m+I]=b?D:0}let l=new xt(c,1);t.setAttribute("sway",l),t.setIndex(o);let h=new _t;for(let x of Object.keys(t.attributes))h.setAttribute(x,t.attributes[x]);h.setIndex(s);let u=new tt(h,i.material);u.name=e?"Crown tips":"Flower heads and leaf tips",u.userData.wind=!0,u.receiveShadow=!0,i.parent.add(u);let p=i.material,d=p.onBeforeCompile,g=p.customProgramCacheKey();p.onBeforeCompile=(x,m)=>{d(x,m),x.uniforms.solarLeaf=qt,x.uniforms.snWind=Wi,x.uniforms.leafSpill=tu,x.uniforms.duskLeaf=Et,x.vertexShader=`uniform float snWind;attribute float sway;varying vec3 plantedAt;
`+x.vertexShader.replace("#include <project_vertex>",`
   plantedAt=position;
   if(sway>0.){
    float phaseW=position.x*.162+position.z*.084;
    float gust=.93+.37*sin(snWind*.78-phaseW)+.13*cos(snWind*.39+phaseW*.51);
    float sweep=sin(snWind*1.88-phaseW+position.y*.21)+.46*sin(snWind*2.52+position.z*.58);
    float flutter=sin(position.x*4.16+position.y*6.71-position.z*2.77+snWind*5.9);
    float power=gust*sway*(.23+.87*${e?"fract(uv.y*2.)":"uv.y"});
    transformed+=power*vec3(sweep+.26*flutter,.19*flutter,.42*sweep+.33*sin(phaseW*2.1-snWind*1.9));
   }
   #include <project_vertex>`),e&&(x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_maps>",`normal*=faceDirection;
#include <normal_fragment_maps>`)),x.fragmentShader=`uniform vec3 solarLeaf;uniform float duskLeaf;uniform sampler2D leafSpill;varying vec3 plantedAt;
`+x.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 nLeaf=normal*mat3(viewMatrix);
    float thin=max(0.,dot(-nLeaf,solarLeaf));
    float pass=pow(max(.0,dot(-solarLeaf,normalize(vViewPosition*mat3(viewMatrix)))),3.);
    float outerLeaf=clamp(.56+.43*nLeaf.y+.16*sin(plantedAt.x*2.9+plantedAt.z+plantedAt.y),.1,1.);
    outgoingLight+=diffuseColor.rgb*vec3(1.27,1.,.48)*outerLeaf*(.094+.41*thin+.59*pass)*(1.-duskLeaf);
    vec3 pool=texture2D(leafSpill,(plantedAt.xz+vec2(134.,255.))*vec2(6.,4.66)/2048.).rgb;
    outgoingLight+=duskLeaf*diffuseColor.rgb*(vec3(.053,.087,.18)+vec3(.76,.46,.16)*(pool.r+.55*pool.g)*(1.-smoothstep(2.,9.,plantedAt.y)));
    #include <opaque_fragment>`)},p.customProgramCacheKey=()=>g+(e?"windClump":"windPetal")}var Mi=B,wo=2*Math.PI,Lu=62840,Du=()=>(Lu=1664525*Lu+1013904223>>>0)/4294967296,Pt=(i,e)=>i+Du()*(e-i),ec=new Map,Q0=i=>(ec.has(i)||ec.set(i,new De(i)),ec.get(i)),To=class{constructor(){this.p=[],this.c=[],this.f=[],this.uv=[]}vertex(e,t,n,r,s=1){let o=Q0(r);this.p.push(e,t,n),this.c.push(o.r*s,o.g*s,o.b*s)}quad(e,t,n,r,s,o=1){let a=this.p.length/3;for(let c of[e,t,n,r])this.vertex(...c,s,o);this.f.push(a,a+1,a+2,a,a+2,a+3)}box(e,t,n,r,s,o,a){let c=e+r/2,l=n+o/2;e-=r/2,n-=o/2;let h=[e,t,n],u=[e,t,l],p=[c,t,l],d=[c,t,n],g=[e,t-s,n],x=[e,t-s,l],m=[c,t-s,l],f=[c,t-s,n];this.quad(h,u,p,d,a),s&&(this.quad(g,h,d,f,a,.84),this.quad(x,u,h,g,a,.84),this.quad(m,p,u,x,a,.8),this.quad(f,d,p,m,a,.83),this.quad(g,f,m,x,a,.78))}line(e,t,n,r,s,o,a){let c=Math.hypot(e-n,t-r),l=(r-t)/c*s*.5,h=-(n-e)/c*s*.5;this.quad([e-l,o,t-h],[n-l,o,r-h],[n+l,o,r+h],[e+l,o,t+h],a)}branch(e,t,n,r){let s=new Mi().subVectors(t,e).normalize(),o=new Mi().crossVectors(s,new Mi(.92,0,.24)).normalize(),a=new Mi().crossVectors(s,o),c=this.p.length/3;for(let l=0;l<5;l++){let h=o.clone().multiplyScalar(Math.cos(l*wo/5)).addScaledVector(a,Math.sin(l*wo/5)),u=e.clone().addScaledVector(h,n),p=t.clone().addScaledVector(h,r);this.vertex(u.x,u.y,u.z,7889737),this.vertex(p.x,p.y,p.z,6903361);let d=c+l*2,g=c+(l+1)%5*2;this.f.push(d,g,d+1,d+1,g,g+1)}}finish(e,t,n){let r=new _t;r.setAttribute("position",new Mt(this.p,3)),r.setAttribute("color",new Mt(this.c,3)),r.setIndex(this.f),this.norm?r.setAttribute("normal",new Mt(this.norm,3)):r.computeVertexNormals(),r.computeBoundingSphere();let s=new ti({vertexColors:!0,side:mt});t==="leaves"&&(r.setAttribute("uv",new Mt(this.uv,2)),s.map=So(),s.alphaTest=.18,s.shadowSide=mt),t==="leaves"&&(s.onBeforeCompile=a=>{a.uniforms.phase=n,a.uniforms.night=Et,a.vertexShader=`uniform float phase; varying vec3 local;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    local=position;
    `),a.fragmentShader=`uniform float night; varying vec3 local;
    float n2(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    float field(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(n2(u),n2(u+vec2(1.,0.)),f.x),mix(n2(u+vec2(0.,1.)),n2(u+vec2(1.,1.)),f.x),f.y);}
    `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb*=.76+.4*field(local.xz*1.2+local.y*.47)+.16*field(local.xz*6.+local.y*.5);
    `),t==="leaves"&&(a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*(.112+.091*max(0.,(normal*mat3(viewMatrix)).y))*mix(vec3(1.),vec3(.125,.207,.345),night);
    #include <opaque_fragment>`))},s.customProgramCacheKey=()=>t);let o=new tt(r,s);return o.name=t,o.receiveShadow=!0,o.castShadow=t==="leaves"||t==="bark",e.add(o),o}};function Uu(i,e,t){let n=new To,r=new To;r.norm=[];let s=0,o=[[7439436,5860661,6715976],[6453582,8492122,6453840],[4810313,5732180,5534023],[7965010,8032595,9149776],[9467461,10050614,9731399],[7835961,4811062,7505466,6651697]];function a(c,l,h,u,p,d,g){let x=Pt(0,wo);for(let m=0;m<g;m++){let f=m*2.39996+x,v=Pt(-.92,1),y=Math.sqrt(1-v*v)*Pt(.27,1.08)*u,_=c+y*Math.cos(f),T=l+v*p,S=h+y*Math.sin(f),E=Pt(.47,.76)*u,C=f+Pt(-1.85,1.85),b=E*Math.cos(C),M=E*Math.sin(C),R=Pt(-.6,.66)*E,D=Pt(-1.12,1.12),I=r.p.length/3,U=Pt(.78,1.28)*(.97+v*.28),O=s%2*.5+.003,F=(s>>1)*.5+.003;r.uv.push(O,F,O+.494,F,O+.494,F+.494,O,F+.494),r.vertex(_-b-M*D,T-E-R,S-M+b*D,d,U*.55),r.vertex(_+b-M*D,T-E+R,S+M+b*D,d,U*.64),r.vertex(_+b+M*D,T+E+R,S+M-b*D,d,U*1.22),r.vertex(_-b+M*D,T+E-R,S-M-b*D,d,U*1.35);for(let H=I*3;H<I*3+12;H+=3){let z=(r.p[H]-c)/u,W=(r.p[H+1]-l)/p+.43,Q=(r.p[H+2]-h)/u,ne=Math.hypot(z,W,Q)||1;r.norm.push(z/ne,W/ne,Q/ne)}r.f.push(I,I+1,I+2,I+2,I+3,I)}}for(let[c,l,h,u,p,d]of t){s=d%4;let g=o[d][Math.floor(Du()*o[d].length)];if(d===5){a(c,l+u*.69,h,u*.81,u*.47,g,25);continue}let x=c*c+h*h<11200,m=u*[2.63,2.37,2.98,2.24,2.42][d]*p,f=[1,1.14,.78,1.08,.94][d],v=[.61,.55,.77,.47,.55][d],y=Pt(0,wo),_=new Mi(c,l-.15,h),T=new Mi(c+u*Pt(-.081,.081),l+m*Pt(.26,.36),h+u*Pt(-.08,.08)),S=T.clone().add(new Mi(u*Pt(-.17,.17),m*.46,u*Pt(-.17,.17)));n.branch(_,T,u*.062,u*.042),n.branch(T,S,u*.043,u*.008);let E=x?10:8;for(let C=0;C<E;C++){let b=2.39996*C+y+Pt(-.32,.32),M=(C+Pt(.12,.85))/E,R=(1-M*.63)*Pt(.64,1.03)*u*f,D=T.clone().lerp(S,M*.74),I=new Mi(T.x+R*Math.cos(b),l+m*(.425+M*.418+Pt(-.054,.049)),T.z+R*Math.sin(b)),U=D.clone().lerp(I,.54);if(U.y+=m*Pt(.006,.048),x){n.branch(D,U,.025*u,.014*u),n.branch(U,I,.014*u,.006*u);let O=U.clone().lerp(I,.8);O.x+=u*.29*Math.sin(b),O.z-=u*.29*Math.cos(b),O.y+=m*.047,n.branch(U,O,.011*u,.003*u)}else n.branch(D,I,.022*u,.005*u);a(I.x,I.y,I.z,Pt(.54,.73)*u*f,u*v*Pt(.74,1.19),g,x?37:15)}}n.finish(i,"bark",e),Iu(r.finish(i,"leaves",e),!0)}var{sin:lt,cos:St,PI:Fr,abs:Ao,max:H1,min:nc,sqrt:ex,pow:tc}=Math,Ts=Fr*2,ut=B,Mn=350;function Pn(){return Mn=Math.imul(Mn,1664525)+1013904223>>>0,Mn/4294967296}var Se=(i,e)=>i+(e-i)*Pn(),cn=i=>i[Math.floor(Pn()*i.length)],Eo=[4416306,3630150,6914875,6522432,8560451,3037241,7705416,8888401],ic=[4222797,3238993,5603416,5732168,6062660,6588234,3958332],tx=[8491592,8492349,5206830,9218638,8688973,10134881,7244600,4817490],Fu,Vt=class{constructor(e){this.style=e,this.p=[],this.col=[],this.uv=[],this.f=[],this.w=[],this.rgb=new De}vertex(e,t,n,r=0,s=0,o=0){this.rgb.setHex(t),this.p.push(e.x,e.y,e.z),this.col.push(this.rgb.r*n,this.rgb.g*n,this.rgb.b*n),this.uv.push(r,s),this.w.push(o)}branch(e,t,n,r,s=7557435,o=6){let a=t.clone().sub(e).normalize(),c=new ut(.92,.03,.11);c.addScaledVector(a,-c.dot(a)).normalize();let l=new ut().crossVectors(a,c),h=this.w.length;for(let u=0;u<o;u++){let p=Ts*u/o,d=c.clone().multiplyScalar(St(p)).addScaledVector(l,lt(p)),g=h+u*2,x=h+(u+1)%o*2,m=Se(.75,1.14);this.vertex(e.clone().addScaledVector(d,n),s,m*.82),this.vertex(t.clone().addScaledVector(d,r),s,m),this.f.push(g,x,g+1,g+1,x,x+1)}}blade(e,t,n,r,s,o,a,c=5,l=0,h=1,u=!0){let p=this.w.length,d=St(t),g=lt(t),x=u?3:2,m=Se(-.65,.65),f=Se(-.14,.14);for(let v=0;v<=c;v++){let y=v/c,_=r*y*(.46+.54*y),T=n*y+s*(4*y*(1-y)),S=o*tc(.006+lt(Fr*y),.68),E=r*f*lt(Fr*y),C=m*(2*y-.6);for(let b=0;b<x;b++){let M=b*2/(x-1)-1,R=E+M*S,D=new ut(e.x+d*_-g*R,e.y+T+S*(M*C+.32*Ao(M)),e.z+g*_+d*R);if(this.vertex(D,a,h*(.4+.72*ex(y))*(b===0?.83:b===1?1.045:.99),M*.5+.5,y,l*y*y),b&&v){let I=p+v*x+b;this.f.push(I-x-1,I-1,I,I,I-x,I-x-1)}}}}leafCard(e,t,n,r,s,o,a,c){let l=this.w.length,h=St(t),u=lt(t),p=s*.5,d=a%2*.5+.003,g=(a>>1)*.5+.003,x=Se(-.65,.65);for(let[m,f]of[[-1,0],[1,0],[1,1],[-1,1]]){let v=n*(f-.13),y=m*p;this.vertex(new ut(e.x+h*v-u*y,e.y+(f-.13)*r+x*y,e.z+u*v+h*y),o,c*(.57+f*.63),d+.247*(m+1),g+.494*f,f*.055)}this.f.push(l,l+1,l+2,l+2,l+3,l)}finish(e,t,n=!1,r=!0,s=!1){if(!this.f.length)return;let o=new _t;for(let[d,g,x]of[["position",this.p,3],["color",this.col,3],["uv",this.uv,2],["flex",this.w,1]])o.setAttribute(d,new Mt(g,x));o.setIndex(this.f),o.computeVertexNormals(),o.computeBoundingSphere();let a=this.style==="blossoms",c=this.style==="needles",l=a||c||this.style==="crown",h=this.style==="bark",u=new ti({side:mt,vertexColors:!0});c?(u.map=Eu(),u.alphaTest=.237):a?(u.map=bu(),u.alphaTest=.28):l&&(Fu??=So(),u.map=Fu,u.alphaTest=.235),u.forceSinglePass=!0,u.onBeforeCompile=d=>{Object.assign(d.uniforms,jl,{airTime:Wi,night:Et,sunVec:qt}),d.vertexShader=`attribute float flex;varying vec3 garden;varying vec2 mid;uniform float airTime;
`+d.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    garden=position;mid=uv;
    if(flex>0.){
     float a=position.x*.29+position.z*.41+position.y*.17;
     float g=sin(airTime*1.83-a)+.42*sin(airTime*3.05-a*1.87);
     float t=sin(position.x*6.6+position.z*3.1+airTime*5.6);
     transformed+=flex*(.91+.37*sin(airTime*.69-a)+.13*sin(airTime*.46-position.x*.13-position.z*.18))*vec3(g+.26*t,.20*t+.09*g,.52*g+.26*sin(airTime*2.13+a));
    }`),d.fragmentShader=Ql+`varying vec3 garden;varying vec2 mid;uniform vec3 sunVec;uniform float night;
`+d.fragmentShader,!l&&!h&&this.style!=="moss"&&(d.uniforms.pigment={value:Dr},d.fragmentShader=`uniform sampler2D pigment;
`+d.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float a=abs(mid.x-.5);
    float atten=1.-smoothstep(.025,.23,fwidth(mid.y));
    float rib=1.-smoothstep(.006,.033,a);
    float tint=texture2D(pigment,vec2(.5+(mid.x-.5)*.78,mid.y)).g;
    float veins=smoothstep(.81,1.,cos(69.*(mid.y-.51*a+.21*a*a)+tint));
    diffuseColor.rgb*=1.+atten*step(.001,mid.y)*(.44*rib+.15*veins-.12*a+.76*(tint-.78));`)),this.style==="moss"&&(d.uniforms.spores={value:yu()},d.fragmentShader=`uniform sampler2D spores;
`+d.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 patchUV=garden.xz+vec2(.31,.6)*garden.y;
     float grain=texture2D(spores,patchUV*1.84).r;
     float matting=texture2D(spores,patchUV*.34).r;
     float patchTone=texture2D(spores,patchUV*.071).r;
     diffuseColor.rgb*=vec3(1.,1.,.96)+(.83*grain+.51*matting+.49*patchTone-.915)*vec3(1.39,1.,.74);
    `)),h&&(d.fragmentShader=d.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 barkUV=vec2(garden.x*.82+garden.z*.59,garden.y);
    float ridges=dot(garden.xz,vec2(116.,95.))+sin(garden.y*11.)*.79+sin(dot(barkUV,vec2(37.,19.)))*.42;
    float fleck=sin(3.15*ridges+sin(garden.y*29.))*cos(garden.y*61.-ridges*.38);
    float fissure=1.-smoothstep(.025,.32,abs(sin(ridges+.48*fleck)));
    float textureWeight=1.-smoothstep(.004,.018,length(fwidth(garden)));
    diffuseColor.rgb*=1.+textureWeight*(.17*fleck+.18*sin(ridges*2.6)-.42*fissure);
    diffuseColor.rgb+=vec3(.031,.023,.017)*textureWeight*(.68+.32*fleck);`)),h&&(d.fragmentShader=d.fragmentShader.replace("#include <opaque_fragment>",`
    outgoingLight+=diffuseColor.rgb*vec3(.251,.221,.172)*(1.-night);
    outgoingLight+=diffuseColor.rgb*gardenWash(garden,normal*mat3(viewMatrix),fieldAt(garden))*1.65;
    #include <opaque_fragment>`)),h||(d.fragmentShader=d.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 leafNormal=normalize(normal*mat3(viewMatrix));
    float rim=.5+.5*leafNormal.y;
    float scatter=pow(max(0.,dot(-sunVec,normalize(vViewPosition*mat3(viewMatrix)))),3.);
    float sheen=pow(max(0.,dot(normalize(vViewPosition),reflect(-(mat3(viewMatrix)*sunVec),normal))),24.);
    outgoingLight+=(1.-night)*sheen*vec3(.021,.034,.016);
    vec4 lightsG=fieldAt(garden);
    vec3 wash=gardenWash(garden,leafNormal,lightsG);
    // Warm transmission at the sunward edge, cool sky fill inside the crown.
    float through=smoothstep(.06,.86,dot(-sunVec,leafNormal));
    outgoingLight+=diffuseColor.rgb*((.17+.125*rim+.97*scatter+.41*through)
                    *${a?"vec3(.98,1.08,1.36)":"vec3(1.29,1.05,.47)"}*(1.-night)+night*vec3(.065,.103,.154));
    outgoingLight+=diffuseColor.rgb*wash*(.78+.49*rim);
    outgoingLight+=wash*vec3(.012,.012,.006)*(.12+.88*rim);
    outgoingLight*=1.-.32*lightsG.a*(1.-smoothstep(-.36,.39,garden.y));
    ${c?`float outerTip=smoothstep(.36,.92,fract(mid.y*2.));
    float edgeLight=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
    outgoingLight+=diffuseColor.rgb*(vec3(.29,.35,.267)+vec3(.55,.556,.347)*(outerTip+.5*edgeLight))*(1.-night);
    outgoingLight+=vec3(.006,.01,.004)*outerTip*(1.-night);`:""}
    ${a?"outgoingLight+=diffuseColor.rgb*(.117+.109*rim)*(1.-night);":""}
    outgoingLight+=.009*rim*vec3(.81,1.,.53)*(1.-night);
    #include <opaque_fragment>`))},u.customProgramCacheKey=()=>this.style+s;let p=new tt(o,u);return p.name=t,p.userData.wind=n,p.castShadow=!n&&r,p.receiveShadow=!0,e.add(p),this.p=this.f=this.uv=this.w=this.col=null,p}};function nx(i,e,t,n,r,s=1){let o=r?14:10,a=r?ic:tx,c=Pn()*Ts,l=Pn();for(let h=0;h<o;h++){let u=h*2.39996+c,p=(h+.5)/o,d=n*Se(.78,1.08),g=d*(r?.95:.79)*(.22+p*.87),x=d*(1.05-.68*p),m=l<.34?.118:.054,f=h===(r?6:5);(f?e:i).blade(t,u,g,x,n*Se(.09,.246),n*m*Se(.64,1.33)*s,cn(a),r?5:2,f?n*.061:0,Se(.73,1.25),r&&h%3!==0)}}function ix(i,e,t){let n=Se(0,6);for(let r=0;r<6;r++){let s=n+r*2.4,o=t*Se(.46,.98),a=t*Se(.28,.76),c=cn(ic),l=h=>new ut(e.x+St(s)*o*h,e.y+a*h+t*.269*lt(h*Fr),e.z+lt(s)*o*h);for(let h=1;h<=4;h++)i.branch(l((h-1)/4),l(h/4),.004,.003,6848580,3);for(let h=0;h<8;h++){let u=.18+.102*h,p=t*(.25-.138*u);for(let d of[-1,1])i.blade(l(u),s+1.03*d,p*.29,p,p*.172,.038*t,c,2,0,1,!1)}}}function rx(i,e,t,n){let r=e.clone().add(new ut(.13*t,t,.16*t));i.branch(e,r,.004,.002,6849862,4);for(let s=0;s<6;s++){let o=s*2.4,a=.04-.0032*s,c=e.clone().lerp(r,.74+.05*s),l=c.clone().add(new ut(a*St(o),.013,a*lt(o)));i.branch(c,l,.0018,9e-4,8427602,3);let h=.016-s*.0011;for(let u=0;u<5;u++){let p=u*Ts/5,d=i.w.length,g=(x,m,f)=>l.clone().add(new ut(h*m*St(x)+f*.49*St(o),-.95*f,h*m*lt(x)+f*.49*lt(o)));i.vertex(l,n,.64),i.vertex(g(p-.64,.65,h),n,.93),i.vertex(g(p+.64,.65,h),n,1.09),i.vertex(g(p,.94,h*1.69),n,1.35),i.f.push(d,d+1,d+2,d+1,d+3,d+2)}}}function sx(i,e,t,n,r,s,o,a){let c=a?ic:Eo,l=Pn()*6.28,h=(g,x,m,f)=>i.branch(g,x,m,f,6902846,7),u=r.clone().add(new ut(St(l)*.09*o,s*.32,lt(l)*.09*o)),p=r.clone().add(new ut(St(l+.8)*.23*o,s*.86,lt(l+.8)*.23*o)),d=.014*s;h(r,u,d*1.36,d),h(u,p,d,.008);for(let g=0;g<9;g++){let x=l+g*2.4,m=g/9,f=u.clone().lerp(p,.67*m),v=o*Se(.45,.86)*(1-.37*m),y=f.clone().add(new ut(St(x)*v*.58,s*.113,lt(x)*v*.58)),_=f.clone().add(new ut(St(x)*v,s*Se(.196,.295),lt(x)*v));h(f,y,d*.53,d*.32),h(y,_,d*.33,.008);for(let T=0;T<4;T++){let S=x+Se(-1.64,1.64),E=y.clone().lerp(_,T/4),C=E.clone().add(new ut(St(S)*o*.298,Se(.053,.139)*s,lt(S)*o*.298));h(E,C,.007,.0025);for(let b=0;b<3;b++){let M=Se(.34,.64)*o;n.leafCard(E.clone().lerp(C,.49+b*.22),S+2.4*b,M*Se(.63,1),M*Se(-.51,.97),M*Se(.81,1.22),cn(c),(g+b)%4,Se(.98,1.44))}for(let b=0;b<8;b++){let M=E.clone().lerp(C,.21+b*.096),R=S+b*2.4,D=nc(.29,o*Se(.164,.299)),I=b===4||b===7;(I?t:e).blade(M,R,D*Se(-.3,.84),D,.26*D,D*.264,cn(c),3,I?.022:0,Se(.79,1.21),!1)}}}}function ax(i,e,t,n,r){let s=(c,l,h)=>r.clone().add(new ut(c,l,h)),o=[s(0,0,0),s(.25,.49,.08),s(.43,1.04,.02),s(.31,1.54,-.13),s(.22,2.04,.06),s(.04,2.54,0),s(.18,2.91,0)],a=5851194;Au(i,o,a);for(let c=0;c<7;c++){let l=c*2.39996,h=s(.36*St(l),.024,.3*lt(l));i.branch(o[0].clone().lerp(o[1],.34),h,.09,.026,a,7),i.branch(h,s(.53*St(l),-.045,.46*lt(l)),.033,.013,a,6)}for(let[c,l,h,u,p]of[[2,-.46,1.16,.26,.75],[2,1.21,1.3,-.22,.64],[2,.34,1.44,.77,.47],[3,.51,1.72,-.76,.76],[3,-.77,1.86,-.28,.65],[4,.87,2.25,.34,.69],[4,-.34,2.38,.19,.57],[5,.13,2.83,0,.71]]){let d=s(l*.84,h-.22,u*.84),g=s(l,h,u),x=o[c].clone().lerp(d,.61).add(new ut(.045,-.095,.067)),m=new Ui([o[c],x,d,g]),f=Mn;for(let v=0;v<12;v++){let y=m.getPoint(Math.max(0,(v-.32)/12)),_=m.getPoint(Math.min(1,(v+1.26)/12));i.branch(y,_,.049-v*.00286,.047-v*.00287,a,8)}Mn=f;for(let v=0;v<20;v++)Pn();for(let v=0;v<24;v++){let y=2.39996*v,_=Se(.08,.8)*p,T=s(l+St(y)*_,h+.152-.21*_/p+.064*lt(v*5+c*2.3),u+lt(y)*_),S=d.clone().lerp(T,.69).add(new ut(.025,-.03,-.032));i.branch(d,S,.013,.0075,a,5),i.branch(S,T,.008,.0035,a,4);for(let E=0;E<14;E++){let C=y+2.4*E,b=Se(.028,.231),M=cn([3297084,4284485,5729346,6649668,3956550]),R=T.clone().add(new ut(St(C)*b,.04-.34*b,lt(C)*b));if(i.branch(T,R,.0031,.0011,a,3),(E===3||E===10?t:e).leafCard(R,C,Se(.139,.241),Se(.093,.228),Se(.152,.291),M,(v+E)%4,Se(.81,1.31)),E%4===0){let D=R.clone().add(new ut(.017*St(C),.026,.017*lt(C))),I=cn([9349715,12106853,7968068,5997377]);for(let U=0;U<7;U++){let O=C+U*2.4,F=Se(.029,.094),H=D.clone().add(new ut(F*St(O),Se(.024,.132),F*lt(O))),z=n.w.length;if(n.vertex(R,I,.53),n.vertex(R.clone().add(new ut(-.005*lt(O),.003,.005*St(O))),I,.57),n.vertex(H,I,1.31,.5,1,.007),n.f.push(z,z+1,z+2),U%2===0)for(let W=0;W<3;W++){let Q=O+W*.29-.27,ne=.042+.017*lt(v+E+W),fe=St(Q),Ee=lt(Q),Ue=H.clone().add(new ut(fe*ne,ne*(.75+.32*lt(W+v)),Ee*ne)),Fe=new ut(-.0021*Ee,3e-4,.0021*fe),q=n.w.length,J=W===2?8889442:I;n.vertex(H,J,.94,.1,.6,.007),n.vertex(H.clone().add(Fe),J,1,.8,.6,.007),n.vertex(Ue,J,1.64,.5,1,.012),n.f.push(q,q+1,q+2)}}}}}}}function Nu(i,e,t){let n=[],r=new Vt("blossoms"),s=new Vt("blossoms"),o=[],a=new Vt("bark"),c=new Vt("crown"),l=new Vt("crown"),h=new Vt("blade"),u=[[6389826,6849354,7901769],[5272657,6653508,5141571],[3891780,4550980,4485965],[7573825,8757073,9150278],[11437127,11048005,9533765]],p=(d,g,x,m)=>new ut(d.x+x*St(g),d.y+m,d.z+x*lt(g));for(let[d,g,x,m,f,v]of t){if(x>22&&d>-19&&d<4)continue;if(Ao(d-4.267)<.03&&Ao(x-9.876)<.03){let O=new Vt("needles"),F=new Vt("needles"),H=new Vt("blade"),z=Mn;ax(a,O,F,H,new ut(d-.106,g-.038,x-.625)),O.finish(i,"Black pine / paired needles"),F.finish(i,"Black pine / wind in shoots",!0,!1),H.finish(i,"Black pine / spring tips",!0,!1),Mn=z;for(let W=0;W<54+8*2148;W++)Pn();continue}if(v!==6&&(v===5||d*d+x*x>2650)){o.push([d,g,x,m,f,v]);continue}let y=v===6,_=y?[16773363,16244189,16774892,16776186,16773105,14666963,16111062]:u[v],T=cn(_),S=cn([5850167,5852222,7758926,6443846]),E=f*m*[2.73,2.64,2.92,2.47,2.68,2.51,2.09][v],C=v===2?.82:1,b=Pn()*Ts,M=12,R=new ut(d,g-.17,x),D=p(R,b,.042*m,E*.21),I=p(D,b+2,.09*m,E*.246),U=p(I,b+1,.135*m,E*.394);a.branch(R,D,.079*m,.051*m,S,9),a.branch(D,I,.052*m,.032*m,S,9),a.branch(I,U,.034*m,.005*m,S,7);for(let O=0;O<M;O++){let F=O/(M-1),H=b+2.39996*O+Se(-.24,.24),z=F<.38?D.clone().lerp(I,.13+F*2.2):I.clone().lerp(U,(F-.38)*1.27),W=m*C*(1.04-.74*F)*Se(.68,.97),Q=p(z,H+Se(-.46,.46),W*.47,E*Se(.056,.124)),ne=p(I,H,W,E*(.064+.427*F+Se(-.046,.024)));n.push([ne,m*(y?.251:.535),y?9271117:T]),a.branch(z,Q,m*.025,m*.016,S,5),a.branch(Q,ne,m*.0161,m*.0067,S,5);for(let fe=0;fe<5;fe++){let Ee=fe/5,Ue=H+(fe%2?1:-1)*Se(.37,1.49),Fe=Q.clone().lerp(ne,.14+.86*Ee),q=p(Fe,Ue,m*Se(.137,.358),E*Se(.017,.105));a.branch(Fe,q,m*.0087,m*.002,S,4);let J=cn(_),ve=(.78+F*.64)*Se(.82,1.29);for(let ge=0;ge<8;ge++){let _e=Ue+2.39996*ge,Ge=m*Se(.274,.54),ct=ge===3||ge===7,L=Fe.clone().lerp(q,Se(.52,1.14)),at=y?ct?s:r:ct?l:c,ee=Ge*Se(.38,1.16),pe=Ge*Se(-.78,1.3),se=Ge*Se(.82,1.3),de=ve*Se(.9,1.21);if(!y)at.leafCard(L,_e,ee,pe,se,ge<7?T:J,v%4,de);else{at.leafCard(L,_e,ee*.6,pe*.63,se*.49,J,(ge+fe)%4,de);let te=Mn,ie=p(L,_e,.51*ee,.48*pe);a.branch(L,ie,.0039*m,.0013*m,S,3);let He=(ge+fe)%2?1:-1;r.leafCard(ie,_e+.41*He,ee*.43,pe*.42+.07*Ge,se*.4,T,(ge+fe+1)%4,de*1.17),r.leafCard(ie,_e-1.02*He,ee*.36,.22*pe+.23*Ge,se*.38,J,(ge+fe+2)%4,de*.95),Mn=te}}for(let ge=0;ge<4;ge++){let _e=Fe.clone().lerp(q,.39+.193*ge);h.blade(_e,Ue+2.4*ge,Se(-.08,.19),Se(.125,.326),.045,.059,y?fe%3===1?12156505:6914129:J,2,0,ve,!1)}}}}Tu(i,n,e,qt,Et),o.length&&Uu(i,e,o),r.finish(i,"Sakura / open flowers"),s.finish(i,"Sakura / moving branches",!0,!1),a.finish(i,"Park / forked trunks"),c.finish(i,"Park / tree canopy"),h.finish(i,"Park / outer leaves",!1,!1),l.finish(i,"Park / wind in the crown",!0,!1)}function ox(i,e,t){let n=(c,l,h,u)=>new ut(c.x+h*St(l),c.y+u,c.z+h*lt(l)),r=[3625770,4940338,6323511,6718013,3693367],s=[9021515,9546059,11057256,7116348,8690489],o=[5598280,6849361,7441492,5337943,5800024],a=Mn;Mn=31983;for(let[c,[l,h,u,p]]of t.entries()){let d=l>-7&&l<8&&h>-11.31&&h<2;if(!d&&(Ao(l)>22||h<-18||h>12||c%4!==1)||u<-.458||p>.91)continue;let g=Se(0,Ts),x=new ut(l,u-.022,-h),m=nc(p,.57),f=m*Se(.67,1.12);for(let v=0;v<(d?3:1);v++){let y=n(x,g+v*2.37,m*Se(.12,.42),-.012),_=f*Se(.46,.86),T=v===1?s:r;for(let S=0;S<16;S++){let E=g+S*2.39996+v,C=(S+.5)/16,b=S%7===0?e:i;b.blade(y,E,(.12+.97*C)*_,_*(1.14-.65*C),_*Se(.22,.42),Se(.004,.012),cn(T),4,b===e?.052*_:0,Se(.74,1.2),!1)}}if(!(!d&&c%3===0))if(c%3===1){let v=n(x,g,.066,0);for(let y=0;y<5;y++){let _=g+y*2.39996,T=f*Se(.69,1.28),S=f*Se(.37,1.13),E=b=>n(v,_,T*b,S*b+T*.38*lt(b*Fr)),C=cn(y%2?r:s);for(let b=1;b<=8;b++)i.branch(E((b-1)/8),E(b/8),.0037-29e-5*b,.0034-29e-5*b,8162875,3);for(let b=0;b<12;b++)for(let M of[-1,1]){let R=.18+.067*b+.011*M,D=T*(.036+.19*tc(lt(Fr*tc(R,.53)),1.3));i.blade(E(R),_+M*(1.34-.55*R),(.82-R*1.16)*D,D,D*.161,.021*T,C,3,0,.83+.43*R,!1)}}}else for(let v=0;v<8;v++){let y=g+v*2.39996,_=f*Se(.36,.78);i.blade(x,y,_*Se(.29,1),_,_*.31,_*Se(.178,.295),cn(o),6,0,Se(.79,1.13),!0)}}Mn=a}function Bu(i,e,t,n,r){let s=new Vt("bark"),o=new Vt("crown"),a=new Vt("blade"),c=new Vt("blade");for(let[p,[d,g,x,m,f]]of e.entries()){let v=new ut(d,x,-g);if(f>0&&sx(s,a,c,o,v,f,nc(1.54,f*.46),p%2),f===-2){let y=v,_=5+Math.floor(7*Pn()),T=Se(-.19,.19);for(let S=1;S<=_;S++){let E=v.clone().add(new ut(.053*lt(.89*S+p)+T*S/_,-m*S*.147,.081*St(p+.65*S)));a.branch(y,E,.009,.004,4413483,3);let C=Se(.147,.241)*(1.14-.44*S/_);for(let b=0;b<3;b++){let M=b===1&&S>_*.59;(M?c:a).blade(E,p*2.4+S+b*2.09,-C*Se(.29,.91),C,.28*C,.41*C,Eo[(p+S+b)%Eo.length],3,M?.028:0,Se(.91,1.18),b===2)}y=E}continue}if(f===-1)for(let y=0;y<10;y++){let _=y*2.4+p;o.leafCard(v.clone().add(new ut(St(_)*m*.22,m*Se(.21,.48),lt(_)*m*.22)),_,m*Se(.37,.71),m*Se(.02,.62),m*Se(.6,.93),cn(Eo),(p+y)%4,Se(1.05,1.45))}nx(a,c,v,m,p%3===0),p%17===0&&ix(a,v,m*.7),p%7===1&&rx(a,v,m*.81,p%3===2?16772577:p%3===1?15058626:14799840)}ox(a,c,e);for(let[p,d,g,x]of t){let m=Math.hypot(p-g,d-x),f=Math.ceil(15*m);for(let v=0;v<f;v++){let y=(v+Pn())/f,_=p+y*(g-p),T=d+y*(x-d),S=.55+.27*lt(6.4*_+T)+.28*lt(8.4*T+_*3.6);if(S<.26||Pn()>.84)continue;let E=cn([6653759,9544010,6324290,8951107,5334831]),C=new ut(_,-.448,T+Se(.021,.089));for(let b=0;b<11;b++){let M=Se(.131,.315)*S,R=b*2.4+_,D=b===2?c:a;D.blade(C,R,M*.73,M*Se(.53,1.15),M*.32,.008*S,E,3,D===c?.018:0,Se(.76,1.26),!1)}}}let l=new Vt("blade"),h=new Vt("blade"),u=new Vt("moss");Mu(n,r,l,h,a,a,u),u.finish(i,"Water edge / cushions of moss",!1,!1),l.finish(i,"Water edge / tufted groundcover",!1,!1),h.finish(i,"Water edge / moving blades",!0,!1),s.finish(i,"Terrace stems"),o.finish(i,"Shrubs and saplings"),a.finish(i,"Wildflower beds and foliage"),c.finish(i,"Waving leaves",!0,!1)}function Ou(i,e){let t=new Float32Array(e*16*4),n=new zt(t,16,e,bt,Kt),r=new pt({transparent:!0,depthWrite:!1,side:mt,uniforms:{bones:{value:n},night:Et},vertexShader:`varying vec2 worldXZ;flat varying int actor;attribute float walker;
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
     float contact=0.;
     for(int j=6;j<=12;j+=6){
      vec4 f=texelFetch(bones,ivec2(j,actor),0);
      contact=max(contact,exp(-dot(worldXZ-f.xy,worldXZ-f.xy)*19.));
     }
     float aa=.027+.66*length(fwidth(worldXZ));
     gl_FragColor=vec4(.045,.069,.113,(.274-.211*night)*(1.-smoothstep(-aa,aa,d))+.296*contact);
    }`});r.forceSinglePass=!0;let s=new _t,o=new xt(new Float32Array(e*12),3),a=[],c=[];for(let g=0;g<e;g++){let x=g*4;a.push(x,x+1,x+2,x,x+2,x+3),c.push(g,g,g,g)}s.setIndex(a),s.setAttribute("position",o),s.setAttribute("walker",new Mt(c,1));let l=new tt(s,r);l.frustumCulled=!1,l.renderOrder=-1,i.add(l);let h,u,p,d;return{begin(g,x,m,f,v){g===0&&s.setDrawRange(0,0),s.setDrawRange(0,(g+1)*6);let y=qt.value;u=-y.x/Math.max(.32,y.y),p=-y.z/Math.max(.32,y.y),h=64*g,d=m;let _=1.8+2.05*Math.abs(u),T=1.8+2.05*Math.abs(p),S=v.x*v.y,E=v.z*v.y;for(let C=0;C<4;C++){let b=u+(C>=2?.5:-.5)*_,M=p+(C===1||C===2?.5:-.5)*T;o.setXYZ(g*4+C,x+b,m+.016+b*S+M*E,f+M)}},point(g,x,m,f,v,y){let _=x.elements,T=_[1]*m+_[5]*f+_[9]*v+_[13]-d,S=h+4*g;t[S]=_[0]*m+_[4]*f+_[8]*v+_[12]+T*u,t[S+1]=_[2]*m+_[6]*f+_[10]*v+_[14]+T*p,t[S+2]=y},end(){o.needsUpdate=!0,n.needsUpdate=!0}}}var Vu=[[-110,0,67,67,0],[-109,21,47,78,1],[-105,32,12,87,2],[-96,44,-16,90,3],[-86,52,-39,88,2],[-81,55,-50,87,1],[-76,57,-58,88,6],[-72,58,-66,89,3],[-68,59,-71,89,6],[-62,61,-77,88,3],[-57,62,-81,87,3],[-54,63,-84,87,11],[-49,66,-86,87,23],[-45,68,-88,87,25],[-41,69,-90,87,23],[-28,72,-94,86,14],[-13,73,-98,85,7],[-6,74,-99,85,6],[1,74,-100,89,6],[8,74,-101,91,4],[27,75,-102,89,2],[42,75,-101,85,2],[52,74,-98,81,1],[62,71,-94,78,0],[73,66,-89,70,0],[84,59,-82,63,0],[95,49,-71,53,0],[104,36,-58,41,0],[110,24,-44,27,0],[114,11,-26,9,0],[115,0,-9,-9,0]],lx=[Vu.map((i,e)=>e),[0,2,3,5,6,8,10,11,13,15,17,18,20,21,23,24,25,26,28,30],[0,3,8,10,13,17,19,21,23,25,27,30],[0,3,9,14,20,24,27,30]],rc=new Map,hn=i=>Math.min(1,Math.max(0,i));function cx(i,e){let t=i*4+e;if(rc.has(t))return rc.get(t);let n=[28,18,10,7][e],r=lx[e],s=[],o=[],a=i===0,c=i===3,l=i===5,h=[13,9,2,15,12,21][i],u=[1,.945,1.018,.98,.934,.985][i],p=[1,.86,1.14,.98,.9,1.05][i],d=[.87,.68,1.02,.77,.73,.815][i],g=[1,.911,.98,1.028,.987,.91][i];for(let m=0;m<r.length;m++){let[f,v,y,_,T]=Vu[r[m]];for(let S=0;S<n;S++){let E=S*2*Math.PI/n,C=Math.cos(E),b=Math.sin(E),M=Math.max(0,C),R=hn((f+45-98*C)/20)*hn((f+108)/41),D=hn((f-43)/72),I=M**(f<-55?13:33),U=hn((-58-f)/42),O=(_-y)*.5,F=b*v*(1-.08*U*C),H=y+O*(1+C)+T*I*d,z=f<0?f*g:f;H+=hn((-f-72)/27)*((p-1)*39-12*hn((-f-96)/16)),f<0&&(z+=hn((-f-71)/26)*Math.min(1,(87-H)/89)*12),i===2&&f>20&&(H-=M*6*hn((f-20)/48)),i===5&&f<0&&(H+=3*M*hn((-f-19)/30));let W=M**3*Math.exp(-(((f-72)/23)**2)),Q=a?W*(22+6*b):c?W*(13-8*b):0,ne=R*(l?6.8:c?3.8:a?2.1:.7)*(.6*Math.sin(7*E+f*.19)+.52*Math.cos(5*E-f*.31)),fe=R*(h*.71+ne);if(v>0){F+=b*fe*(1-D**5),H+=C*fe*(1-D**5)+Q,a&&(H+=M**4*(f===73?6:f===62?2:f===52?-3:0)),i===5&&(H+=M**2*hn((f-10)/29)*hn((99-f)/36)*9),z+=D*(h+ne*(1-D**5))+.23*Q,F+=(a?-9:c?6:0)*D*D;let Ee=Math.exp(-((H+4)**2/210+(f+29)**2/540));if(F+=Math.sign(b)*Ee*(l?5:12),i===4||c){let Ue=hn((.41-C)*2.4)*hn((104-f)/52)*hn((f+109)/35);F+=b*Ue*(c?12:18),H+=Math.min(0,C)*Ue*(c?13:24)}}else f>0&&(z+=h,F+=a?-9:c?6:0);if(s.push(.001*F*u,.001*z,.001*H),m){let Ee=m*n+S,Ue=m*n+(S+1)%n;o.push(Ee-n,Ee,Ue-n,Ee,Ue,Ue-n)}}}let x={p:new Float32Array(s),index:new Uint16Array(o),height:(115+h)*.001};return rc.set(t,x),x}var hx={welcome:0,terrace:4,court:5,books:0,coffee:3,team:2,grow:1,care:1,forum:3};function ku(i,e){return hx[i.guide?.story.id]??(e>>>12)%6}var qi=new B,si=new B,Yi=new B,ux=new B(0,1,0),sc=new B,zu=new B;function Gu(i,e,t,n,r,s,o=0,a=0,c=0,l=ux){let h=cx(r,s);si.copy(n).applyAxisAngle(l,o),qi.copy(l).applyAxisAngle(si,-a),Yi.crossVectors(qi,si),si.applyAxisAngle(Yi,c),qi.applyAxisAngle(Yi,c),i.form(e,si,qi,Yi,t,h);let u=(d,g,x)=>e.clone().addScaledVector(si,d*t).addScaledVector(qi,g*t).addScaledVector(Yi,x*t),p=u(0,h.height,0);if(r===1)sc.copy(e).addScaledVector(Yi,-.099*t).addScaledVector(qi,.004*t),zu.copy(sc).addScaledVector(Yi,-.042*t).addScaledVector(qi,.012*t),i.ball(sc,zu,.04*t,.038*t,si,s?8:12),i.ball(u(0,-.033,-.113),u(0,.061,-.137),.053*t,.043*t,si,s?8:14);else if(r===4||r===3){let d=r===4,g=d?-.193:-.138;i.loft(u(0,.047,-.048),u(.003,g,-.063),[[-.11,0],[.06,.063,.037],[.32,.083,.056],[.65,.088,.059],[.89,d?.082:.07,.05],[.96,d?.074:.054,.037],[1,0,0]],si,t,s?10:16)}return p}var dx=[[-.145,0],[0,.085,.101],[.17,.089,.102],[.32,.086,.095],[.61,.074,.084],[.82,.069,.073],[.87,.071,.072,.003],[.91,.067,.069],[.98,.067,.069,-.003],[1.05,.056,.058],[1.12,0]],fx=[[-.133,0],[-.073,.052,.051],[.006,.066,.069],[.073,.064,.066],[.11,.07,.07,.004],[.16,.065,.066],[.31,.068,.076,.008],[.52,.063,.066,.005],[.8,.057,.057],[.862,.056,.058,-.003],[.891,.059,.06,.001],[.915,.057,.056],[.951,.059,.061,.003],[.986,.058,.06],[1.002,.054,.056],[1.012,0]],px=[[-.129,0],[-.062,.054,.052],[0,.061,.063],[.08,.059,.064],[.132,.061,.065,.003],[.31,.061,.071,.008],[.64,.052,.059,.003],[.783,.047,.052],[.881,.051,.053],[.934,.05,.053],[.941,.039,.038],[1.018,.038,.039],[1.08,0]],mx=[[-.188,0],[-.136,.042],[-.067,.066,.071],[.018,.073,.083],[.167,.073,.08],[.37,.068,.073],[.62,.061,.063],[.82,.057,.059],[.879,.059,.06,.001],[.928,.055,.058],[1.015,.054,.057],[1.093,.04,.041],[1.18,0]],gx=[[-.18,0],[-.132,.04],[-.067,.067,.072],[.08,.075,.081],[.31,.072,.075],[.529,.066,.071],[.571,.069,.072],[.602,.069,.072],[.606,.051,.053],[.801,.045,.045],[1,.042],[1.113,0]],xx=[[-.17,0],[-.074,.041,.047],[.002,.055,.058],[.085,.056,.057],[.124,.059,.06,.002],[.188,.055,.057],[.32,.057,.057],[.58,.049,.051],[.786,.044,.045],[.826,.047,.047],[.86,.045,.045],[.87,.038,.039],[.985,.038,.039],[.99,.027,.027],[1.055,0]],vx=[[-.148,0],[0,.041,.042],[.134,.046,.046],[.279,.045,.043],[.6,.034,.036],[.91,.027,.028],[1,.026],[1.083,0]],_x=[[-.24,0],[0,.029,.021],[.26,.041,.029],[.53,.043,.027],[.76,.037,.025,.006],[.935,.031,.022,.013],[1,.021,.014,.018],[1.035,0]],yx=[[-.003,0,0,.062],[.004,.051,.134,.062],[.145,.054,.136,.063],[.184,.053,.136,.063],[.213,.052,.132,.063],[.33,.054,.132,.062],[.432,.053,.125,.056],[.51,.051,.108,.043],[.589,.051,.089,.028],[.706,.05,.071,.013],[.804,.049,.061,.005],[.89,.048,.056],[.96,.045,.05],[1,.04,.045],[1.015,0]],Mx=i=>i.filter((e,t)=>t===0||t===i.length-1||t%2===1),bx=i=>i.filter((e,t)=>t!==0&&t!==i.length-1?t%3!==2:!0),Co=[dx,fx,px,mx,gx,xx,vx,_x,yx],Sx=i=>i.filter((e,t)=>t===0||t===i.length-1||t%4===2),wx=[Co,Co.map(bx),Co.map(Mx),Co.map(Sx)];function Hu(i,e,t){let n=wx[i];return{thigh:n[0],calf:n[t?2:1],arm:n[e?4:3],lower:n[e?6:5],hand:n[7],foot:n[8]}}var ac=new Map;function Wu(i,e,t){let n=i*8+4*Number(e)+t;if(ac.has(n))return ac.get(n);let r=i===1,s=i===2,o=i===3,a=r?-.37:s?-.55:o?-.124:-.165,c=r?.192:s?.209:o?.159:e?.158:.173,l=r?.143:s?.181:o?.113:.13,h=[[a,0],[a,c,l],[a+.015,c+.002,l+.001],[a+.02,c,l],[a*.42,r?.18:.171,s?.14:.126],[.041,.169,.13],[.1,.163,.119],[.147,.168,.122,.002],[.207,.162,.119],[.354,e?.142:.156,.112],[.51,e?.152:.17,.12,.004],[.672,.184,.135,.006],[.788,.204,.125,.006],[.84,.211,.115,.003],[.876,.208,.108],[.902,.198,.102],[.928,.169,.095],[.951,.133,.084],[.973,.103,.077],[.987,.083,.068],[.996,.071,.065],[1.003,.073,.066],[1.023,.07,.063],[1.026,.054,.055],[1.059,0]],u=t===0?h:h.filter((p,d)=>(t===1?[0,1,3,4,5,7,9,11,12,13,15,16,18,19,20,22,24]:t===2?[0,1,4,6,9,11,13,15,16,19,22,24]:[0,1,6,9,13,16,19,24]).includes(d));return ac.set(n,u),u}var Xu=[2772835,4030366,5931158,9417926,3365228,5083054,8824758,6060680,2574170,7314867,9419469,4879496,4025992,10272976];var Nr=B,Br=De,oc=1,lc={mode:"color"},Tx=new Br(2630441),Ex=Xu.map(i=>new Br(i)),Ax=new Br(16775661),Cx=new Br(16777215),qu=.8;function Zu(i,e){return lc.mode==="charcoal"?e.copy(Tx):e.copy(lc.mode==="ivory"?Ax:Ex[i]).lerp(Cx,lc.mode==="ivory"?0:.045*Et.value)}var Ju=`
attribute float personId;
varying vec2 snIdentity;
vec2 encodedPerson(){return vec2(mod(personId,256.),floor(personId/256.))/255.;}
`,Rx=new pt({side:mt,vertexShader:Ju+`
 void main(){
  snIdentity=encodedPerson();
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`varying vec2 snIdentity;
 void main(){gl_FragColor=vec4(snIdentity,0.,1.);}`});function Yu(i,e){i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=Ju+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   snIdentity=encodedPerson();`),t.fragmentShader=`
   varying vec2 snIdentity;
   uniform sampler2D snBodyMask;
   uniform vec2 snSize;
   uniform float snScale,snFlat,snOn;
   float outsidePerson(vec2 offset){
    vec2 delta=textureLod(snBodyMask,(gl_FragCoord.xy+offset)/snSize,0.).rg-snIdentity;
    return step(.0019,max(abs(delta.x),abs(delta.y)));
   }
   float countNeighbors(vec2 d){
    vec2 e=vec2(-d.y,d.x);
    return outsidePerson(d)+outsidePerson(-d)+outsidePerson(e)+outsidePerson(-e);
   }
  `+t.fragmentShader.replace("#include <opaque_fragment>",`
   // Pixels per metre at this person, for the long lenses and the axonometric views.
   float metre=snScale*mix(gl_FragCoord.w,1.,snFlat);
   if(snOn>.5){
    float radius=clamp(metre*.095,2.,124.);
    float lod=clamp(log2(radius*.69),.5,6.7);
    vec2 uvBody=gl_FragCoord.xy/snSize;
    vec2 stepBody=vec2(.47,-.48)*radius/snSize;
    float top=textureLod(snBodyMask,uvBody-stepBody,lod).a;
    float bottom=textureLod(snBodyMask,uvBody+stepBody,lod).a;
    float center=textureLod(snBodyMask,uvBody,lod).a;
    outgoingLight*=.735+.275*center+.159*(bottom-top);
    float pen=min(clamp(snSize.y*(.00153+.00136*min(1.,metre*1.66/snSize.y)),1.,4.6),max(.8,metre*.016));
    float edge=countNeighbors(vec2(pen,0.))+countNeighbors(vec2(.7071*pen));
    float roll=countNeighbors(vec2(pen*3.2,0.))+countNeighbors(vec2(2.26*pen));
    float line=smoothstep(26.,70.,metre);
    float nearInk=smoothstep(.08,1.9,edge)*line;
    outgoingLight*=1.-.035*min(roll,4.)*line;
    vec3 outlineColor=outgoingLight*vec3(.18,.2,.22)+vec3(.002,.003,.004);
    outgoingLight=mix(outgoingLight,outlineColor,nearInk*.98);
    diffuseColor.a=mix(diffuseColor.a,min(1.,diffuseColor.a+.12),nearInk);
   }
   #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"figure-outline-80"}function $u(i,e){let t=new _t,n={snBodyMask:{value:null},snSize:{value:new Ke(1,1)},snScale:{value:1},snFlat:{value:0},snOn:{value:0}},r={side:mt,transparent:!0,toneMapped:!1,forceSinglePass:!0},s=new Fn({...r,vertexColors:!0,opacity:qu,colorWrite:!1}),o=new Fn({...r,vertexColors:!0,opacity:qu,depthWrite:!1});Yu(s,n),Yu(o,n);let a=[s,o];a.isMeshBasicMaterial=!0,Object.defineProperty(a,"clippingPlanes",{set(ee){s.clippingPlanes=o.clippingPlanes=ee},get(){return o.clippingPlanes}}),t.addGroup(0,0,0),t.addGroup(0,0,1);let c=new tt(t,a);c.name="Scale figures",c.frustumCulled=!1,c.renderOrder=-.5,i.add(c);let l=new Ot,h=new tt(t,Rx);h.frustumCulled=!1,h.layers.enableAll(),l.add(h),l.matrixWorldAutoUpdate=!1;let u=[],p=new Ke,d=new Br,g=0,x="",m=1e9;c.onBeforeRender=(ee,pe,se,de,te)=>{if(te!==s)return;let ie=ee.getRenderTarget();ie?p.set(ie.width,ie.height):ee.getDrawingBufferSize(p);let He=se.projectionMatrix.elements,et=se.isOrthographicCamera?1:0;n.snFlat.value=et,n.snScale.value=He[5]*p.y*.5,n.snSize.value.copy(p);let P=n.snScale.value/(et?1:Math.max(.3,m));if(n.snOn.value=P>22?1:0,!n.snOn.value)return;let w=u.find(Re=>Re.width===p.x&&Re.height===p.y);w||(u.length>1&&u.shift().dispose(),w=new Tt(p.x,p.y,{format:bt,type:sn,depthBuffer:!0,minFilter:Ct,magFilter:At,generateMipmaps:!0}),u.push(w)),n.snBodyMask.value=w.texture;let k=g+"/"+se.uuid+"/"+p.x+"/"+se.matrixWorld.elements.join();if(k===x)return;x=k;let $=ee.getActiveCubeFace(),j=ee.getActiveMipmapLevel(),Z=ee.getClearAlpha(),Ie=ee.autoClear,he=ee.shadowMap.enabled,Te=ee.localClippingEnabled;ee.getClearColor(d),h.matrixWorld.copy(c.matrixWorld),ee.shadowMap.enabled=!1,ee.autoClear=!0,ee.setClearColor(0,0),ee.setRenderTarget(w),ee.render(l,se),ee.setRenderTarget(ie,$,j),ee.setClearColor(d,Z),ee.autoClear=Ie,ee.shadowMap.enabled=he,ee.localClippingEnabled=Te};let f=(ee,pe)=>new xt(ee,pe).setUsage(El),v=0,y=0,_,T,S,E,C=0,b,M,R,D,I,U=new Nr,O=new Nr,F=new Nr,H=new Nr,z=new Nr,W=new Br;function Q(ee){if(y>=ee)return;y=Math.max(ee,y*2,4096);let pe=f(new Float32Array(y*3),3),se=f(new Float32Array(y*3),3),de=f(new Uint32Array(y*6),1),te=f(new Float32Array(y),1);_&&(te.array.set(E.array),pe.array.set(_.array),se.array.set(T.array),de.array.set(S.array),t.dispose()),_=pe,T=se,S=de,E=te,t.setAttribute("personId",E),t.setAttribute("position",_),t.setAttribute("color",T),t.setIndex(S)}let ne=[],fe=0,Ee=1/0;function Ue(ee,pe,se){let de=ne[fe++];return de&&de.off===v&&de.start===C&&de.key===ee&&de.stride===pe&&de.amount===se?!0:(ne[fe-1]={off:v,start:C,key:ee,stride:pe,amount:se},Ee=Math.min(Ee,C),!1)}let Fe=new Map;for(let ee of[5,6,8,10,12,14,16,20,24,40])Fe.set(ee,Array.from({length:ee},(pe,se)=>[Math.cos(2*Math.PI*se/ee),Math.sin(2*Math.PI*se/ee)]));function q(ee){v=C=fe=0,Ee=1/0,m=1e9,ee&&z.setFromMatrixPosition(ee.matrixWorld),c.visible=!1}function J(ee,pe,se){W.copy(ee),M=Fe.get(se),b=se,I=pe.y,D=oc++,oc>65e3&&(oc=1),m=Math.min(m,Math.max(.3,z.distanceTo(pe)-1)),R=1.04-.16*Et.value-.05*(Xi?.value||0)}let ve=new Nr(1,0,0);function ge(ee,pe,se,de=ve,te=1,ie=b){let He=se.length,et=ie===b?M:Fe.get(ie);Q(v+He*ie);let P=Ue(null,ie,He);P&&(C+=6*(He-1)*ie),F.subVectors(pe,ee);let w=Math.max(1e-5,F.length());F.multiplyScalar(1/w),U.copy(de).addScaledVector(F,-F.dot(de)),U.lengthSq()<.025&&(U.set(0,0,1),Math.abs(F.z)>.9&&U.set(0,1,0),U.addScaledVector(F,-F.dot(U))),U.normalize(),O.crossVectors(F,U).normalize();let k=_.array,$=T.array,j=E.array,Z=S.array,Ie=U.x,he=U.y,Te=U.z,Re=O.x,ce=O.y,ye=O.z,ze=W.r*R,Ae=W.g*R,ue=W.b*R;for(let Oe=0;Oe<He;Oe++){let N=se[Oe],oe=N[1]*te,me=(N[2]??N[1])*te;H.copy(ee).addScaledVector(F,w*N[0]).addScaledVector(O,te*(N[3]||0)).addScaledVector(U,te*(N[4]||0));let we=H.x,re=H.y,K=H.z;for(let Ce=0;Ce<ie;Ce++){let We=oe*et[Ce][0],Xe=me*et[Ce][1],je=3*v;k[je]=we+Ie*We+Re*Xe,k[je+1]=re+he*We+ce*Xe,k[je+2]=K+Te*We+ye*Xe;let Yt=.758+.145*(k[je+1]-I);if($[je]=ze*Yt,$[je+1]=Ae*Yt,$[je+2]=ue*Yt,j[v]=D,!P&&Oe>0){let kt=Ce===ie-1?v+1-ie:v+1;Z[C++]=v-ie,Z[C++]=v,Z[C++]=kt-ie,Z[C++]=v,Z[C++]=kt,Z[C++]=kt-ie}v++}}}function _e(ee,pe,se,de,te,ie){let{p:He,index:et}=ie,P=v;Q(v+He.length/3);let w=_.array,k=T.array,$=Ue(et,0,et.length);for(let j=0;j<He.length;j+=3){let Z=He[j]*te,Ie=He[j+1]*te,he=He[j+2]*te,Te=3*v;w[Te]=ee.x+pe.x*Z+se.x*Ie+de.x*he,w[Te+1]=ee.y+pe.y*Z+se.y*Ie+de.y*he,w[Te+2]=ee.z+pe.z*Z+se.z*Ie+de.z*he;let Re=R*(.758+.145*(w[Te+1]-I));k[Te]=W.r*Re,k[Te+1]=W.g*Re,k[Te+2]=W.b*Re,E.array[v++]=D}if($)C+=et.length;else for(let j=0;j<et.length;j++)S.array[C++]=P+et[j]}let Ge=[[0,0],[.067,.5],[.25,.866],[.5,1],[.75,.866],[.933,.5],[1,0]],ct=(ee,pe,se,de=se,te=ve,ie=b)=>ge(ee,pe,Ge.map(([He,et])=>[He,se*et,de*et]),te,1,ie),L=(ee,pe,se,de=se,te=ve,ie=b)=>ge(ee,pe,[[-.07,0],[0,se],[.62,se*.38+de*.62],[1,de],[1.08,0]],te,1,ie);function at(){if(g++,ne.length=fe,c.visible=v>0,v!==0){Ee<C&&(S.clearUpdateRanges(),S.addUpdateRange(Ee,C-Ee),S.needsUpdate=!0),t.setDrawRange(0,C),t.groups[0].count=t.groups[1].count=C,E.clearUpdateRanges(),E.addUpdateRange(0,v),E.needsUpdate=!0;for(let ee of[_,T])ee.clearUpdateRanges(),ee.addUpdateRange(0,v*3),ee.needsUpdate=!0}}return{start:q,end:at,mesh:c,loft:ge,ball:ct,link:L,local:J,ink:W,form:_e}}var Ku=()=>!1;var ai=B,{cos:bn,sin:st,PI:Po,sqrt:Px,abs:oM,max:kn,min:hc}=Math,Ix=2*Po,Ro=(i,e,t)=>i+(e-i)*t;function cc(i,e,t,n,r){let s=e.clone().sub(i),o=kn(1e-4,s.length());s.divideScalar(o);let a=hc(o,kn(0,(n*n-r*r+o*o)/(2*o))),c=Px(kn(5e-5,n*n-a*a));return t.addScaledVector(s,-s.dot(t)).normalize(),i.clone().addScaledVector(s,a).addScaledVector(t,c)}function ju(i){return i=i^61^i>>>16,i=Math.imul(i,9),i=i^i>>>4,i=Math.imul(i,668265261),(i^i>>>15)>>>0}function uc(i,e,t){let n=$u(i,e),r=Ou(i,e,t),{loft:s,link:o,ball:a}=n,c=new De,l=new ai,h=new ai,u=new ai,p=new rt,d=new ai(0,1,0),g=new De(16777215),x={theatre:[.39,.35],lecture:[.39,.354],bench:[.45,.42]},m=!1,f=1,v=1;function y(_,T,S,E,C,b,M,R,D,I,U){let O=U.identity,F=ju(O+414),H=ju(13*O+27),z=x[U.place],W=D===0,Q=D===2,ne=U.guide,fe=ne?.story.task,Ee=U.coat||U.job,Ue=ne?.wave||0,Fe=ne?.activity||0,q=u.set(T,S,E).distanceToSquared(l),J=m?f*f:q*v,ve=Ku(),ge=J>1500,_e=J>(ve?126:60),Ge=J>(ve?40:16),ct=ge?5:_e?ve?8:6:Ge?10:14,L=W?U.gait??1:0,at=U.pivot||0,ee=U.speak||0,pe=U.nod||0,se=(U.stride||(U.stair?.66:1.33))/1.33,de=new ai(-bn(C),0,st(C)),te=new ai(st(C),0,bn(C)),ie=(Ve,on,Gn=0)=>new ai(T,S,E).addScaledVector(de,M*Ve).addScaledVector(d,M*on).addScaledVector(te,M*Gn),He=(Ve,on,Gn)=>r.point(Ve,p,on.x,on.y,on.z,Gn*M);r.begin(_,T,S,E,W?R:h),Zu(ne?.story.ink!=null?ne.story.ink:U.place==="bench"?5*O%14:U.music?F%2?0:8:Ee?U.job==="barista"?1:5:(F>>>7)%14,c),U.job==="chef"&&c.lerp(g,.62),n.local(c,u,ge?5:_e?6:12);let et=ku(U,H),P=ge?3:_e?2:Ge?1:0,w=et===1||et===4||H%3===1,k=Ee?4:F%8,$=!fe&&!Q&&!W&&k===1,j=!fe&&!Q&&(Ee||k===3),Z=!!fe||!j&&(k===2||k===6),{thigh:Ie,calf:he,arm:Te,lower:Re,hand:ce,foot:ye}=Hu(P,Z,w),ze=(w?.936:1.024)*(.97+F%9*.012),Ae=Ix*b,ue=I*(1.13+.06*(F%5))+O*2.349,Oe=.5+.5*st(ue),N=.006*st(ue*1.409),oe=H&8?1:-1,me=oe*(.022+.006*(F%4)),we=Q?(U.step??.44)/M+.095:W?.944-L*(.012+.016*bn(Ae*2))-.014*at:.944,re=Q?0:W?Ro(me+.014*st(.91*ue)-.022*oe*ee,.024*st(Ae-.2),L)+at*.019*st(Ae):me+.007*st(.54*ue),K=fe?(fe==="pulse"?.222:.09)+.171*Fe:W?.022+.041*L+.027*ee+.012*pe:Q?.014+.06*st(ue*.66):Ee?.063:.013+.007*Oe+.006*(H%6),Ce=W?-.049*L*bn(Ae-.23)+oe*.022*ee+.007*st(.61*ue):.009*st(ue)+.007*(H%5-2),We=.156*ze,Xe=we+.491-.99*K*K+N,je=ie(re,we),Yt=ie(re*.83,Xe+.077,K),kt=ie(re*.78,Xe,K),In=M*ze;s(je,Yt,Wu(fe?3:j?1:$?2:0,w,P),de,In,ge?6:_e?8:Ge?14:20);let pn=ie(.65*re+.004*st(ue*.53),Xe+.223-.065*K,K+.038+.075*Fe),bi=l.clone().sub(pn),zr=ne&&J<42?-.97*bi.dot(de)/kn(.3,Math.hypot(bi.x,bi.z))*hc(1,(42-J)/22):0,Zi=(fe?(1-Ue)*.07+Ue*zr*.84:ne?zr*.82:.085*st(ue*.36))+(U.glance||0)+(W?.08*st(.41*ue):.106*st(.59*ue))+(F%7-3)*.025,Cs=pe*.129+(fe?(.34+.44*Fe)*(1-.83*Ue):Q?.074+.084*st(ue*.71):.028+.038*st(.76*ue)),Ji=W?.018*L*st(Ae)-.026*ee:-.033*oe+.022*st(ue*.41),Vr=ie(.72*re,Xe+.167-.037*K,K+.011+.04*Fe);ge||o(kt,Vr,.069*M,.055*M,de,ct),o(Vr,pn,.054*M,.048*M,de,ct);let Rs=Gu(n,pn,M,de,et,P,Zi,Cs,Ji);U.job==="chef"&&s(ie(.65*re,Xe+.29,K+.038),ie(.65*re,Xe+.43,K+.038),[[0,.093],[.3,.1],[.51,.126],[.86,.12],[1,.08],[1,0]],de,M,14),ne&&(ne.drawn=!0,ne.crown.copy(Rs).addScaledVector(d,.014)),He(0,pn,.115),He(1,Yt,.06),He(2,kt,.162),He(3,je,.115);for(let Ve of[-1,1]){let on=Ve===oe,Gn=W||Q?0:on?.007:-.008,oi=Ve<0?4:10,kr=ie(re+Ve*.081*ze,we+Gn,-Ce*Ve*.34),Si,A,V=0;if(Q)Si=ie(Ve*.117,we-.028,z?z[0]:.425),A=ie(Ve*.135,.081,z?z[1]+.02*(H%2):.444+.08*(H%2)+Ve*.026);else{let Pe=((b+(Ve===1?0:.5))%1+1)%1,Ze=kn(0,(Pe-.6)/.4),$e=Ze*Ze*(3-2*Ze),ke=st(Po*Ze),Le=.3*1.33*se,ot=W?Ro(Ve*.061,(Pe<.6?Le-1.33*se*Pe:-Le+2*Le*$e-.041*ke)/M,L):(on?-.066:.119)+(F%3-1)*.023,it=W?R.y*ot:0;if(W){let Ln=kn(0,hc(1,(Pe-.497)/.34)),Ht=Pe<.12?1-Pe/.12:Pe>.84?(Pe-.84)/.16:0;V=L*(.51*st(Po*Ln)**2-.153*st(Po*.5*Ht)**2)}let Gt=(V>0?.181:-.063)*st(V)+.06*ke*ke*L+.056*at*kn(0,Ve*st(Ae))**2;A=ie(Ve*(W?.073:on?.1:.132),.082+it+(W?Gt:0),ot),Si=cc(kr,A,te.clone().addScaledVector(de,Ve*(on?.17:.24)),.437*M,.43*M)}s(kr,Si,Ie,de,In,ct),s(Si,A,he,de,In,ct);let X=d.clone().multiplyScalar(bn(V)).addScaledVector(te,st(V)),Y=A.clone().addScaledVector(X,-.084*M),G=de.clone().applyAxisAngle(d,-Ve*(W?.08:on?.14:.245));s(Y,A.clone().addScaledVector(X,.038*M),ye,G,M,ct),He(oi,kr,.075),He(oi+1,Si,.05),He(oi+2,A,.051);let le=ie(re*.82+Ve*We,Xe-.021-Gn,K+Ce*Ve),ae=ie(.48*re+Ve*.219,Xe-.563-Gn,K+(on?.047:.102)+.013*Oe),Me,xe,Ne=U.action==="coffee"||U.action==="food";if(fe&&Ve!==ne.hand)ae.copy(ne.wrist),Me=cc(le,ae,de.clone().multiplyScalar(.47*Ve).addScaledVector(d,-.88).addScaledVector(te,-.43),.317*M,.293*M),ne.shoulder.copy(le),ne.elbow.copy(Me),xe=ae.clone().addScaledVector(te,.051*M);else if(ne&&Ve===ne.hand){let Pe=fe?.52:.147+.039*Oe,Ze=Ro(Pe,1.86,Ue),$e=Ro(-Pe*.5,3.03+ne.swing,Ue);Me=ie(re*.82+Ve*(We+.296*st(Ze)),Xe-.297*bn(Ze),K+.04+.046*Ue),ae.copy(Me).addScaledVector(de,M*Ve*.262*st($e)).addScaledVector(d,-M*.262*bn($e)).addScaledVector(te,M*(.08+.052*Ue)),xe=ae.clone().addScaledVector(de,M*Ve*.162*st($e)).addScaledVector(d,-M*.162*bn($e)).addScaledVector(te,.03*M),ne.palm.copy(xe)}else{let Pe=U.cue==null&&!Q&&!ne&&H%3===1&&Ve===(F%2?-1:1),Ze=U.cue==null&&!Q&&!ne&&!Ee&&!Ne&&!$&&!Pe&&(H>>>10)%4===0&&Ve===oe,$e=Ne&&Ve>0?kn(0,st(ue*.698))**4:0;if(W){let ke=-Ve*bn(Ae-.32)*L,Le=-.09-.06*L+.449*ke,ot=Le+.245+.072*L+.149*kn(0,ke)+.069*(1-L)*st(ue*.47+Ve);Me=le.clone().addScaledVector(te,.308*M*st(Le)).addScaledVector(d,-.308*M*bn(Le)).addScaledVector(de,Ve*.049*M),ae.copy(Me).addScaledVector(te,.262*M*st(ot)).addScaledVector(d,-.262*M*bn(ot)).addScaledVector(de,Ve*.009*M)}else if(U.music){let ke=F%2===0?1:-1,Le=.14*st(I*3.8+.56*st(I*.56)+O*.071);Ve===ke?(ae.copy(ie(ke*.32,Xe+.016,.32)),a(ie(-.04*ke,Xe+.036,.177),ie(.251*ke,Xe+.062,.282),.066,.048,d,12),o(ie(.171*ke,Xe+.053,.258),ie(.47*ke,Xe+.124,.367),.023,.014,d,8)):(ae.copy(ie(ke*(.006+Le*.39),Xe-.185+Le,.314)),o(ae,ie(ke*(.246+Le*.39),Xe+.381+Le,.234),.008,.006,de,6))}else Ne&&Ve>0?ae.copy(ie(.124,Xe-.255+.33*$e,K+.354-.144*$e)):Q?ae.copy(ie(.137*Ve,we+.157+.036*Oe,K+.306)):Ze?(ae.copy(ie(re+.157*Ve,we+.046,.078)),xe=ie(re+.116*Ve,we-.059,.074)):(Pe||Ee)&&ae.copy(ie(Ve*(.271+.057*Oe),Xe-.384+.218*Oe,K+.312+.073*Oe));if(ee>0&&Ve===oe&&!ne&&!Ne){let ke=.5+.5*st(4.81*I+O);ae.lerp(ie(Ve*(.192+.101*ke),Xe-(Q?.222:.313)+.132*ke,K+.34+.051*Oe),ee),Me=null}Me||(Me=cc(le,ae,te.clone().negate().addScaledVector(d,-.91).addScaledVector(de,Ve*.3),.307*M,.266*M))}if(s(le,Me,Te,de,In,ct),s(Me,ae,Re,de,In,ct),!xe){let Pe=new ai().subVectors(ae,Me).normalize();Pe.addScaledVector(d,W?-.3:-.16).addScaledVector(de,-Ve*.126),!Q&&!Ne&&Pe.addScaledVector(te,-.134),xe=ae.clone().addScaledVector(Pe.normalize(),M*(Ne?.091:W?.128:.149))}let qe=Ve===ne?.hand,Be=qe?de.clone().multiplyScalar(Ue).addScaledVector(te,1-Ue).normalize():te.clone().addScaledVector(de,-Ve*.31).normalize(),Qe=qe&&!_e?_n.smoothstep(Ue,.19,.77):0;if(Qe>0){let Pe=xe.clone().sub(ae),Ze=new ai().crossVectors(Pe,te).normalize();Ze.dot(de)<0&&Ze.negate();let $e=ae.clone().lerp(xe,1-.34*Qe);s(ae,$e,ce,Ze,In,ct);for(let ot=0;ot<4;ot++){let it=Ve*(ot-1.5)*M,Gt=[1.025,1.09,1.057,.966][ot],Ln=ae.clone().addScaledVector(Pe,.426).addScaledVector(Ze,it*.018),Ht=ae.clone().addScaledVector(Pe,Gt).addScaledVector(Ze,it*(.018+.013*Qe));a(Ln,Ht,(ot===3?.01:.0115)*M,.011*M,te,6)}let ke=ae.clone().lerp($e,.37).addScaledVector(Ze,-Ve*.017*M),Le=ae.clone().lerp(xe,.68).addScaledVector(Ze,-Ve*(.042+.032*Qe)*M);a(ke,Le,.016*M,.015*M,te,8)}else if(ge||s(ae,xe,ce,Be,In,ct),!_e){let Pe=ae.clone().lerp(xe,.24).addScaledVector(Be,.012*M),Ze=ae.clone().lerp(xe,.68).addScaledVector(Be,.046*M);a(Pe,Ze,.015*M,.016*M,de,6)}if(Ne&&Ve>0&&(!ne||Ve!==ne.hand)){let Pe=xe.clone().addScaledVector(te,.019);s(Pe.clone().addScaledVector(d,-.062),Pe.clone().addScaledVector(d,.065),[[0,0],[0,.04],[.91,.052],[.916,.056],[1,.056],[1,0]],de,M,10)}if(He(oi+3,le,.056),He(oi+4,Me,.042),He(oi+5,xe,.036),U.dog&&Ve===1){let Pe=.272+.019*st(Ae*4),Ze=ie(.58,Pe,.79);o(ae,Ze,.006,.006,de,6),a(ie(.58,Pe,.421),ie(.58,Pe,.93),.096,.129,de,10),a(ie(.58,Pe,.808),ie(.58,Pe+.248,.897),.091,.095,de,10),o(ie(.58,Pe+.151,.889),ie(.58,Pe+.14,1.055),.059,.041,de,8),o(ie(.58,Pe,.505),ie(.58,Pe+.174,.293),.033,.011,de,8);for(let $e of[-1,1])for(let ke of[-1,1])o(ie(.58+$e*.056,Pe,.68+ke*.152),ie(.58+$e*.066,.026+.06*kn(0,ke*$e*bn(1.8*Ae)),.68+ke*.152+ke*$e*.082*st(1.8*Ae)),.036,.02,de,6)}}}return{start(_){if(r.reset?.(),n.start(_),!_)return;l.setFromMatrixPosition(_.matrixWorld);let T=_.projectionMatrix.elements;m=!!_.isOrthographicCamera,f=1.73/T[5],v=(1.73/T[5])**2},pose:y,end(){n.end(),r.end()}}}var Io=B,{sin:Es,cos:dc,PI:fM}=Math;function Qu(i,e,t,n){let r=new Nt,s=new Nt,o=new Nt;i.add(r),e.add(s),e.add(o);let a=uc(r,t.actors.length),c=new Io,l=t.actors.map(([x,m,f,v,y,_,T],S)=>{let E=new Io(x,f+.012,-m),C=new Io(v,f+.012,-y),b=C.distanceTo(E);return{identity:S+36,dog:!1,a:E,b:C,l:b,speed:.79+S*31%49*.01,k:.887+.14*(S*11%23/22),mode:_,face:S*2.399,...T}}),h=new _t,u=new xt(new Float32Array(144),3);h.setAttribute("position",u);let p=new tt(h,new Fn({color:3949633,side:mt}));p.frustumCulled=!1,o.add(p);let d=new Io;function g(x,m){if(r.visible){a.start(m);let f=0;for(let v of l){if(v.a.y>n.constant-.23||!e.visible&&v.a.y<-.012)continue;let y=v.face,_=x*v.speed/1.33+v.identity*.557;if(v.mode)d.copy(v.a);else{let T=(x*v.speed/v.l+v.identity*.761)%2,S=T<1;if(d.lerpVectors(v.a,v.b,S?T:2-T),c.subVectors(v.b,v.a).multiplyScalar((S?1:-1)/v.l),y=Math.atan2(c.x,c.z),v.stair){let[E,C,b,M]=v.stair,R=C/(M-1),I=(v.l*(S?T:2-T)-E)/R+.5;if(d.y+=b/M*_n.clamp(I,0,M),d.y>n.constant-.23)continue;_=(S?1:-1)*(I-.5)*.5,v.grade=I>.1&&I<M-.1?(S?1:-1)*b/M:0}}a.pose(f++,d.x,d.y,d.z,y,_,v.k,c,v.mode,x,v)}a.end()}if(o.visible&&e.visible){p.visible=Et.value<.86&&n.constant>29;for(let f=0;f<8;f++){let v=x*.118-f*.174,y=dc(v)*(25+f*.51),_=Es(v)*14+f*.61,T=16+1.94*Es(1.68*v+f),S=.24*Es(x*7.15+f*3.7);for(let E=0;E<2;E++){let C=f*6+3*E,b=E?1:-1;u.setXYZ(C,y,T,_),u.setXYZ(C+1,y+.47*b*dc(v),T+S,_+.47*b*Es(v)),u.setXYZ(C+2,y+.21*Es(v),T,_-.21*dc(v))}}u.needsUpdate=!0}}return{pedestrians:r,traffic:s,sky:o,update:g}}var ed={};async function td(){let i=new Ni;await Promise.all(Object.entries(window.timber).map(async([e,[t,n,r]])=>{let[s,o]=await Promise.all([i.loadAsync(t),i.loadAsync(n)]);for(let a of[s,o])a.wrapS=a.wrapT=Xt,a.anisotropy=6;ed[e]={col:s,grain:o,mean:new B(...r)}})),delete window.timber}function nd(i,e){let{col:t,grain:n,mean:r}=ed[e];i.defines={USE_UV:""},i.customProgramCacheKey=()=>"board-"+e,i.onBeforeCompile=s=>{Object.assign(s.uniforms,{timberColor:{value:t},timberGrain:{value:n},timberMean:{value:r}}),s.vertexShader=`varying vec3 boardSample;attribute float tone;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
boardSample=vec3(uv,tone);`),s.fragmentShader=`varying vec3 boardSample;uniform sampler2D timberColor,timberGrain;uniform vec3 timberMean;
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec3 trace=texture2D(timberColor,boardSample.xy).rgb;
   float value=dot(trace,vec3(.48,.49,.03))/dot(timberMean,vec3(.48,.49,.03));
   float density=clamp((value-1.)*1.09+1.014,.5,1.72);
   diffuseColor.rgb*=boardSample.z*density*mix(vec3(1.),clamp(trace/max(timberMean,vec3(.19)),.78,1.22),.11);
   vec3 pores=texture2D(timberGrain,boardSample.xy).rgb;
   roughnessFactor=clamp(.26+.47*pores.b+.12*(1.-value),.31,.78);
   vec3 pX=dFdx(-vViewPosition),pY=dFdy(-vViewPosition);
   vec2 qX=dFdx(boardSample.xy),qY=dFdy(boardSample.xy);
   vec3 cX=cross(pY,normal),cY=cross(normal,pX);
   vec3 tang=cX*qX.x+cY*qY.x,bit=cX*qX.y+cY*qY.y;
   vec2 detail=(pores.rg*2.-1.)*.42;
   normal=normalize(normal+(detail.x*tang+detail.y*bit)*inversesqrt(max(1e-15,max(dot(tang,tang),dot(bit,bit)))));
  `)}}function id(i,e){let n=29.53846153846154,r=new Uint8Array(384*384),s=[],o=(m,f,v,y,_)=>{for(let T=Math.max(0,Math.floor((Math.min(f,y)+1-_)*n));T<Math.min(384,(Math.max(f,y)+1+_)*n);T++)for(let S=Math.max(0,Math.floor((Math.min(m,v)+6.5-_)*n));S<Math.min(384,(Math.max(m,v)+6.5+_)*n);S++){let E=(S+.5)/n-6.5-m,C=(T+.5)/n-1-f,b=T*384+S,M=Math.max(0,Math.min(1,(E*(v-m)+C*(y-f))/Math.max(1e-6,(v-m)**2+(y-f)**2))),R=Math.max(0,1-Math.hypot(E-M*(v-m),C-M*(y-f))/_);r[b]=Math.max(r[b],Math.round(R*255))}},a=i.geometry,c=a.attributes.position.array,l=a.index.array,h=new Map;for(let m=0;m<l.length;m+=3)for(let f=0;f<3;f++){let v=l[m+f],y=l[m+(f+1)%3],_=Math.min(v,y)*c.length+Math.max(v,y);h.has(_)?h.delete(_):h.set(_,[v*3,y*3])}for(let[m,f]of h.values()){if(Math.abs(c[m+1]+.435)>.003||Math.abs(c[f+1]+.435)>.003)continue;let v=c[m],y=c[m+2],_=c[f],T=c[f+2];o(v,y,_,T,.43)}let u=e.children.find(m=>m.name==="Lawn").geometry,p=u.attributes.position.array,d=u.index.array,g=new Map;for(let m=0;m<d.length;m+=3)for(let f=0;f<3;f++){let v=d[m+f],y=d[m+(f+1)%3],_=Math.min(v,y)*p.length+Math.max(v,y);g.has(_)?g.delete(_):g.set(_,[3*v,3*y])}for(let[m,f]of g.values()){if(Math.abs(p[m+1]+.435)>.015||Math.abs(p[f+1]+.435)>.015)continue;let v=p[m],y=p[m+2],_=p[f],T=p[f+2];v<-5||v>6.5||Math.min(y,T)<5||Math.max(y,T)>10.8||Math.hypot(v-_,y-T)>.83||(o(v,y,_,T,.293),Math.min(y,T)>7.89&&s.push([v,y,_,T]))}for(let m of e.children){if(!["Stone","Piers","Boulder","Shale","Pebble","Shingle"].includes(m.name))continue;let f=m.geometry.attributes.position.array,v=m.geometry.index.array;for(let y=0;y<v.length;y+=3){let _=v[y]*3;if(f[_+2]<-2||f[_+2]>12||Math.abs(f[_])>8)continue;let T=!0,S,E;for(let C=0;C<3;C++){let b=3*v[y+C],M=3*v[y+(C+1)%3],R=f[b+1]+.4345,D=f[M+1]+.4345;if(R<0==D<0)continue;let I=R/(R-D),U=f[b]+(f[M]-f[b])*I,O=f[b+2]+(f[M+2]-f[b+2])*I;T?(S=U,E=O,T=!1):o(S,E,U,O,.159)}}}let x=new zt(r,384,384,yi);return x.generateMipmaps=!0,x.magFilter=dt,x.minFilter=Ct,x.needsUpdate=!0,{edge:s,texture:x}}function rd(i){let e=i.onBeforeCompile,t=i.customProgramCacheKey();i.customProgramCacheKey=()=>t+"-garden-stone",i.onBeforeCompile=(n,r)=>{e.call(i,n,r),n.fragmentShader=n.fragmentShader.replace("#include <lights_physical_fragment>",`
   vec3 pt=cameraPosition-vViewPosition*mat3(viewMatrix);
   vec3 axis=normal*mat3(viewMatrix);
   float zone=(1.-smoothstep(5.8,7.5,abs(pt.x)))*smoothstep(-.5,1.,pt.z)*(1.-smoothstep(10.2,11.1,pt.z));
   float mossy=sin(pt.x*10.+sin(pt.z*13.))*.14+sin(pt.z*22.+pt.x*18.)*.1;
   vec2 localUV=pt.xz+pt.y*vec2(.42,.55);
   float pore=texture2D(fieldAlbedo,localUV*3.9).g/max(.025,fieldMean.g);
   float cover=zone*smoothstep(-.432,-.245,pt.y)*smoothstep(.43,.94,axis.y+mossy+(pore-1.)*.5);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.068,.091,.024)*pore,cover*.66);
   roughnessFactor=mix(roughnessFactor,.32,zone*(1.-smoothstep(-.426,-.32,pt.y)));
   #include <lights_physical_fragment>
  `).replace("#include <aomap_fragment>",`
   #include <aomap_fragment>
   vec3 stonePoint=cameraPosition-vViewPosition*mat3(viewMatrix);
   float wetZone=(1.-smoothstep(5.8,7.8,abs(stonePoint.x)))*smoothstep(-.5,1.,stonePoint.z)*(1.-smoothstep(10.2,11.1,stonePoint.z));
   float worn=stonePoint.y+.4345+.007*cos(stonePoint.z*31.)+.004*sin(stonePoint.x*46.);
   float wetBand=(1.-smoothstep(.018,.112,worn))*wetZone;
   reflectedLight.indirectDiffuse*=1.-.37*wetBand;
   reflectedLight.directDiffuse*=1.-.44*wetBand;
   reflectedLight.indirectSpecular+=wetBand*.28*reflectedLight.indirectSpecular;
  `)}}function sd(){let e=new Uint8Array(1048576),t=638;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}let r=[[.37,.34,.263],[.37,.326,.212],[.36,.342,.309],[.276,.253,.212],[.177,.185,.142],[.134,.128,.103],[.43,.392,.313]];for(let o=0;o<e.length;o+=4){let a=12+n()*14;e[o]=a,e[o+1]=a*.9,e[o+2]=a*.7,e[o+3]=255}for(let[o,a,c]of[[5900,3,8],[1920,6,13],[480,8,21]])for(let l=0;l<o;l++){let h=n()*512,u=n()*512,p=a+(c-a)*n(),d=p*(.47+.48*n()),g=n()*6.28,x=Math.cos(g),m=Math.sin(g),f=n()*.27-.16,v=r[Math.floor(n()*r.length)],y=Math.ceil(p*1.24);for(let _=-y;_<=y;_++)for(let T=-y;T<=y;T++){let S=(T*x+_*m)/p,E=(-T*m+_*x)/d,C=(S*S+E*E)*(1+f*S*E*3+.036*Math.sin(_*1.24));if(C>=1.35)continue;let b=4*((Math.floor(u+_)&511)*512+(Math.floor(h+T)&511)),M=.61+.39*Math.min(1,Math.max(0,(C-.95)/.4)),R=255*Math.max(.18,.33+.64*Math.sqrt(Math.max(0,1-C))-.19*(_*.65+T*.41)/p+.21*(n()-.5)),D=Math.min(1,Math.max(0,(1-C)*6));for(let I=0;I<3;I++)e[b+I]=e[b+I]*M*(1-D)+v[I]*R*D}}let s=new zt(e,512,512,bt);return s.wrapS=s.wrapT=Xt,s.magFilter=dt,s.generateMipmaps=!0,s.minFilter=Ct,s.needsUpdate=!0,s}var ad=`
  uniform sampler2D riverBed;
  vec3 gravel(vec2 p){
   vec2 g=p*.476+vec2(swell(p*1.95),swell(p*1.2+.34))*.038;
   vec3 quartz=texture2D(riverBed,g).rgb;
   vec3 quartz2=texture2D(riverBed,vec2(g.x+g.y,g.y-g.x)*1.38).rgb;
   float k=smoothstep(-.08,.15,swell(p*.67));
   return mix(quartz,quartz2,k)*vec3(.67,.72,.59);
  }
  // Swimmers stay beneath the rippled surface, inside the open runs of the pond.
  vec3 carp(vec3 base,vec2 p,vec2 centre,vec2 turn,float rate,float seed){
   float a=t*rate+seed;
   vec2 tangent=normalize(vec2(-turn.x*sin(a),turn.y*cos(a)));
   vec2 off=p-centre-turn*vec2(cos(a),sin(a));
   vec2 q=vec2(dot(off,tangent),dot(off,vec2(-tangent.y,tangent.x)));
   float tail=smoothstep(.016,.32,-q.x);
   q.y+=.088*tail*sin(3.85*t+seed+q.x*14.);
   float fin=1.-smoothstep(.814,1.125,length((q+vec2(.247,0.))*vec2(15.,22.)));
   float body=1.-smoothstep(.86,1.075,length(q*vec2(4.77,15.1+10.*tail)));
   float patternMix=smoothstep(.05,.19,swell(q*16.+seed));
   vec3 scales=mix(vec3(.661,.174,.038),vec3(.72,.62,.41),patternMix);
   float mask=max(.6*fin,body)*smoothstep(-.32,-.25,q.x);
   return mix(base,scales*(.67+.28*body),mask);
  }
`;function od(i,e){let t=i.name==="Smoke";i.metalness=0,i.color.set(16052973),i.envMapIntensity=.5,i.customProgramCacheKey=()=>t?"tea-mirror":"pool-mirror",i.onBeforeCompile=n=>{let[r,s]=e;Object.assign(n.uniforms,{faceMap:r.probe.map,studyMap:s.probe.map,faceVP:r.probe.vp,studyVP:s.probe.vp,faceMix:r.gain,studyMix:s.gain}),n.fragmentShader=`uniform sampler2D faceMap,studyMap;
   uniform mat4 faceVP,studyVP;
   uniform float faceMix,studyMix;
   vec3 reflectedPane(vec3 p,vec3 fallback,sampler2D capture,mat4 vp,float amount){
    vec4 q=vp*vec4(p,1.);
    vec2 uv=.5+.5*q.xy/max(q.w,.0001);
    float border=.5-max(abs(uv.x-.5),abs(uv.y-.5));
    vec4 local=textureLod(capture,uv,.67);
    return mix(fallback,local.rgb,amount*smoothstep(.0,.052,border)*local.a);
   }
  `+n.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 worldPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
   vec3 eyeVec=isOrthographic?vec3(0.,0.,1.)*mat3(viewMatrix):normalize(cameraPosition-worldPoint);
   vec3 worldNormal=normalize(normal*mat3(viewMatrix));
   vec3 rGlass=reflect(-eyeVec,worldNormal);
   float mu=clamp(abs(dot(eyeVec,worldNormal)),0.,1.);
   float f=.082+.77*pow(1.-mu,5.);
   vec3 tint=vec3(.83,.94,.92);
   vec3 skyRefl=photoGlass(rGlass,.108)*(.56-.52*nightLight);
   vec3 mapped=skyRefl;
   if(faceMix>.0&&abs(worldNormal.z)>.97&&abs(worldPoint.z-9.972)<.14)
    mapped=reflectedPane(worldPoint,skyRefl,faceMap,faceVP,faceMix);
   if(studyMix>.0&&abs(worldNormal.x)>.97&&abs(worldPoint.x-3.284)<.034)
    mapped=reflectedPane(worldPoint,skyRefl,studyMap,studyVP,studyMix);
   float loss=${t?".22":".021"};
   diffuseColor.a=clamp(f+loss,0.,.94);
   outgoingLight=(tint*mapped*f+.008*outgoingLight+.003*tint)/diffuseColor.a;
   #include <opaque_fragment>
  `)}}var Lx=`
 varying vec3 world;
 void main(){
  world=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,Dx=`
 #include <packing>
 varying vec3 world;
 uniform highp sampler2D wet;
 uniform highp sampler2D shadowTex;
 uniform mat4 wetVP,shadowVP;
 uniform float clip,night,t,valid;
 uniform vec3 sunDir;
 vec2 hash22(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.xx+p3.yz)*p3.zy);
 }
 float swell(vec2 p){
  vec2 i=floor(p),d=fract(p);
  d=d*d*(3.-2.*d);
  return mix(mix(hash22(i).x,hash22(i+vec2(1.,0.)).x,d.x),
   mix(hash22(i+vec2(0.,1.)).x,hash22(i+1.).x,d.x),d.y)-.5;
 }
 float shadeAt(vec3 p){
  vec3 v=(shadowVP*vec4(p,1.)).xyz;
  if(any(greaterThan(abs(v.xy-.5),vec2(.495))))return 1.;
  vec2 s=vec2(.00032,.00015);
  vec4 z;
  z.x=unpackRGBAToDepth(texture2D(shadowTex,v.xy+s));
  z.y=unpackRGBAToDepth(texture2D(shadowTex,v.xy-s));
  z.z=unpackRGBAToDepth(texture2D(shadowTex,v.xy+vec2(s.y,-s.x)));
  z.w=unpackRGBAToDepth(texture2D(shadowTex,v.xy+vec2(-s.y,s.x)));
  return dot(smoothstep(vec4(v.z-.00015),vec4(v.z+.00004),z),vec4(.25));
 }
 ${iu}
 #ifdef POND
 uniform sampler2D waterline;
 ${ad}
 #endif
 void main(){
  if(world.y>clip)discard;
  vec2 p=world.xz;
  vec3 eye=isOrthographic?vec3(0.,0.,1.)*mat3(viewMatrix):normalize(cameraPosition-world);
  float detail=1.-smoothstep(.007,.074,length(fwidth(p)));
  float fine=1.-smoothstep(.0022,.018,length(fwidth(p)));
  float slow=swell(p*vec2(1.8,2.31)+vec2(-.096,.13)*t);
  vec2 rs=p+vec2(.14,-.10)*slow;
  float medium=swell(rs*vec2(6.7,19.)+vec2(.23,-1.06)*t);
  float small=swell(rs.yx*vec2(38.,9.)+vec2(-1.72,.43)*t);
  float grain=swell(p*vec2(25.,90.)+vec2(.23,2.36)*t);
  vec2 slope=vec2(slow*.32+medium*.48+small*.15,medium*.61+small*.59+grain*.42*fine+slow*.28);
  slope*=.23+.77*detail;
  #ifdef POND
   slope*=.72;
  #endif
  vec3 n=normalize(vec3(.068*slope.x,1.,.078*slope.y));
  float mu=clamp(abs(dot(n,eye)),.001,1.);
  float f=.048+.86*pow(1.-mu,4.);
  vec3 ray=reflect(-eye,n);
  vec4 coord=wetVP*vec4(world,1.);
  vec2 uv=coord.xy/max(coord.w,.00001)*.5+.5;
  float width=.0016+.0025*(1.-mu);
  uv+=vec2(.009,.023)*slope;
  float spread=.44+.68*(1.-mu)+abs(slope.y)*.88;
  vec4 reflected=textureLod(wet,uv,spread)*.4;
  vec2 d=vec2(.22,1.)*width;
  reflected+=.2*(textureLod(wet,uv+d,spread+.22)+textureLod(wet,uv-d,spread+.22));
  reflected+=.1*(textureLod(wet,uv+2.9*d,spread+.8)+textureLod(wet,uv-2.9*d,spread+.8));
  vec3 sky=mix(vec3(.36,.435,.507),vec3(.011,.023,.061),night);
  float edge=.5-max(abs(uv.x-.5),abs(uv.y-.5));
  vec3 refl=mix(sky,reflected.rgb,smoothstep(.0,.018,edge)*reflected.a*valid);
  float sunny=shadeAt(world);
  float day=1.-night;
  // The drop from the pool mesh to its lining is 0.637 m. For the
  // irregular garden pond use a shallower, varying gravel bed.
  #ifdef POND
   vec2 bankUV=(p+vec2(6.5,1.))/13.;
   float contact=texture2D(waterline,bankUV).r*(1.-smoothstep(.46,.5,max(abs(bankUV.x-.5),abs(bankUV.y-.5))));
   float depth=.225+.197*(.5+swell(p*.53))+.042*swell(p*2.2);
   depth*=1.-.79*contact;
  #else
   float depth=.637;
  #endif
  vec3 intoWater=refract(-eye,n,.75019);
  float path=depth/max(.57,-intoWater.y);
  vec2 bedUV=p+path*intoWater.xz+.043*slope;
  vec3 sunRay=refract(-sunDir,vec3(0.,1.,0.),.75019);
  float beamPath=depth/max(.57,-sunRay.y);
  vec2 entry=bedUV-sunRay.xz*beamPath;
  float lit=shadeAt(vec3(entry.x,world.y,entry.y));
  float altitude=smoothstep(.075,.62,sunDir.y);
  float focus=caustic(entry,slope,detail);
  float rimShade=1.;
  #ifdef POND
   vec3 bed=mix(vec3(.072,.069,.052),gravel(bedUV),detail);
   float basin=.5+swell(bedUV*.39);
   if(bedUV.y>3.64&&bedUV.y<7.91&&bedUV.x>-3.5&&bedUV.x<4.87){
    bed=carp(bed,bedUV,vec2(.6,5.7),vec2(2.13,.77),.177,1.88);
    bed=carp(bed,bedUV,vec2(.3,5.8),vec2(2.64,.91),.162,3.7);
    bed=carp(bed,bedUV,vec2(.12,5.77),vec2(2.08,1.09),.151,4.32);
   }
   vec3 ground=mix(vec3(.018,.037,.029),bed,clamp(.29+basin*.57+.24*mu,0.,1.));
   vec3 loss=vec3(.78,.411,.525);
   vec3 haze=vec3(.041,.121,.091);
   f=min(.94,f+.133+.158*(1.-mu));
  #else
   vec2 endX=world.x< -6.?vec2(-16.5275,-8.2415):vec2(-3.017,22.2675);
   vec2 endZ=vec2(world.x< -6.?13.023:11.5215,14.688);
   float shore=min(min(entry.x-endX.x,endX.y-entry.x),min(entry.y-endZ.x,endZ.y-entry.y));
   rimShade=smoothstep(-.3,.13,shore);
   vec3 ground=vec3(.019,.068,.076)*(.957+.184*swell(bedUV*1.12));
   vec3 loss=vec3(.91,.419,.327);
   vec3 haze=vec3(.022,.142,.168);
   f=min(.94,f+.097+.145*(1.-mu));
  #endif
  float glint=pow(max(0.,dot(ray,sunDir)),550.);
  vec3 sunlight=mix(vec3(1.,.67,.39),vec3(1.,.94,.80),altitude);
  float power=lit*rimShade*day*(.19+.81*altitude);
  vec3 pass=exp(-loss*path);
  vec3 direct=ground*sunlight*power*exp(-loss*beamPath)*mix(1.,focus,.84);
  vec3 indirect=ground*mix(vec3(.035,.069,.118),vec3(.365,.44,.51),day);
  // Single scattering along the view ray. Diffuse skylight survives in
  // shadow. Soft forward scatter is strongest facing the low afternoon sun.
  float forward=pow(max(0.,dot(eye,-sunDir)),3.);
  vec3 skylight=mix(vec3(.029,.052,.105),vec3(.34,.5,.59),day);
  vec3 volume=haze*(1.-pass)*(skylight+sunlight*(.72+.71*forward)*(.68*power+.32*sunny*day));
  vec3 bedLight=(direct+indirect)*pass+volume;
  vec3 sun=sunlight*sunny*day;
  vec3 col=mix(bedLight,refl*vec3(.937,.985,.974),f)+1.82*glint*sun;
  col+=.027*pow(max(refl.r-.6,0.),.79)*vec3(1.,.62,.32);
  #ifdef POND
   col*=1.-.42*contact*contact;
  #endif
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;function ld({margin:i,clip:e,timer:t,mirror:n,stream:r,shadow:s,shadowVP:o,season:a,nocturne:c}){return new pt({side:mt,defines:r?{POND:1}:{},uniforms:{t,night:c,clip:e,sunDir:a,wet:n.map,wetVP:n.vp,waterline:{value:i||null},shadowTex:s,shadowVP:o,flux:{value:yo()},valid:n.valid,riverBed:{value:r?sd():null}},vertexShader:Lx,fragmentShader:Dx})}var Or=B,As=rt;function cd(i,e,t,n,r){let s=new Or().setComponent(t,1),o=new Wt(s,-n),a=new Wt,c=new vt,l=new vt,h=new As().makeScale(t===0?-1:1,t===1?-1:1,t===2?-1:1);h.elements[12+t]=2*n;let u=new As().makeScale(1,-1,1),p=new Ft,d=new nn,g=i.extensions.has("EXT_color_buffer_float"),x=()=>new Tt(1,1,{type:g?Rt:sn,minFilter:Ct,magFilter:dt,generateMipmaps:!0}),m=x(),f=x(),v={value:null},y={value:new As},_={value:0},T=new As,S=new Or,E=new Or,C=new Or,b=0;function M(R,D,I){let U=performance.now();if(R.getWorldDirection(E),D&&!I&&_.value&&U-b<49&&T.equals(R.projectionMatrix)&&C.dot(E)>.99965&&(R.isOrthographicCamera||S.distanceToSquared(R.position)<.045))return;let O=i.domElement.width/i.domElement.height,F=D?.48:1,H=Math.round(r*Math.min(1.28,Math.sqrt(O/1.55))*F),z=D?m:f;z.setSize(H,Math.min(Math.round(r*1.25),Math.max(96,Math.round(H/O))));let W=R.isPerspectiveCamera?p:d;W.matrixWorld.multiplyMatrices(h,R.matrixWorld).multiply(u),W.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(),W.near=R.near,W.far=R.far;let Q=W.projectionMatrix.copy(R.projectionMatrix);a.copy(o),o.distanceToPoint(R.position)<0&&a.negate(),a.constant-=.006,a.applyMatrix4(W.matrixWorldInverse),l.set(a.normal.x,a.normal.y,a.normal.z,a.constant),c.set(Math.sign(l.x),Math.sign(l.y),1,1).applyMatrix4(R.projectionMatrixInverse);let ne=l.dot(c);if(ne<1e-6){_.value=0;return}l.multiplyScalar(2/ne);let fe=Q.elements;for(let Ee=0;Ee<4;Ee++)fe[Ee*4+2]=l.getComponent(Ee)-fe[Ee*4+3];W.projectionMatrixInverse.copy(Q).invert(),y.value.multiplyMatrices(Q,W.matrixWorldInverse),i.setRenderTarget(z),i.render(e,W),v.value=z.texture,_.value=1,T.copy(R.projectionMatrix),b=U,S.copy(R.position),C.copy(E)}return{map:v,vp:y,valid:_,update:M}}function hd(i,e,t,n,r,s,o,a){let c=matchMedia("(pointer:coarse)").matches,l={value:r.constant},h={value:0},u={value:null},p={value:a.shadow.matrix},d=new xi,g=new As,x=o.map(v=>{let y=v.name==="Stream",_=y?-.435:-.042,T=cd(i,e,1,_,c?586:944);return v.geometry.computeBoundingBox(),v.material=ld({margin:v.userData.margin,clip:l,timer:h,mirror:T,stream:y,shadow:u,shadowVP:p,season:qt,nocturne:Et}),s&&v.layers.set(1),{o:v,stream:y,mirror:T,height:_}}),m=[{axis:2,h:9.971,center:new Or(14.4,1.22,9.97),radius:6.5},{axis:0,h:3.284,center:new Or(3.284,1.2,-.23),radius:3.4}];for(let v of m)v.probe=cd(i,e,v.axis,v.h,c?320:572),v.sphere=new Un(v.center,v.radius),v.gain={value:0};let f=t.children.filter(v=>v.name==="Glass"||v.name==="Smoke");for(let v of f)od(v.material,m);return(v,y,_,T)=>{if(h.value=y,l.value=r.constant,!_)return;d.setFromProjectionMatrix(g.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse));let S=i.getRenderTarget(),E=i.shadowMap.needsUpdate;for(let C of x)C.o.visible=!1;try{for(let C of f)C.visible=!1;for(let C of m){let b=C.center.distanceTo(v.position);C.gain.value=v.isPerspectiveCamera&&r.constant>1&&d.intersectsSphere(C.sphere)?1-_n.smoothstep(b,17,26):0,C.gain.value>0?C.probe.update(v,T,E):C.probe.valid.value=0}for(let C of f)C.visible=!0;for(let{o:C,stream:b,mirror:M,height:R}of x)(!b||n.visible)&&v.position.y>R+.008&&r.constant>=R&&d.intersectsBox(C.geometry.boundingBox)?M.update(v,T,E):M.valid.value=0;u.value=a.shadow.map?.texture||null}finally{for(let C of f)C.visible=!0;for(let C of x)C.o.visible=!0;i.setRenderTarget(S)}}}var ud=B,Ux={Grass:"grass",Grove:"grass",Moss:"grass",Lawn:"grass",Pine:"grass",Earth:"grass",Bank:"grass",Path:"stone",Basalt:"stone",Pier:"stone",Stone:"stone",Boulder:"stone",LanternStone:"stone",Shale:"stone",Pebble:"stone",Piers:"stone",Shingle:"stone",Plinth:"stone",Gravel:"road",Mulch:"grass",Sand:"stone",Granite:"stone"},fc={Lamp:2.36,Shine:4.65,Ribbon:3.26,Inlay:3.65,GardenGlow:5.3};function Fx(i,e,t){let n=["Glass","Smoke"].includes(i),r=["Cap","Zinc","Posts","Eaves","Track","Fold","Seam","Metal","GardenMetal","GardenGate"].includes(i),s=new _r({color:"#"+e,side:mt,flatShading:!["Boulder","Piers","Shale","Seat"].includes(i),roughness:n?.082:r?.488:.77,metalness:n?.24:r?.405:.005});return n&&(s.transparent=!0,s.depthWrite=!1,s.opacity=i==="Glass"?.184:.32,s.forceSinglePass=!0,s.envMapIntensity=1.92),s.name=i,s.userData.finish=Ux[i],fc[i]&&(s.emissive.setHex(16761220),s.emissiveIntensity=0),t&&nd(s,t),["Stone","Boulder","Piers","Shale","Shingle","Pebble"].includes(i)&&rd(s),(t||["Plaster","Plinth","Stone","Lining","Eaves","Paper","Pale","Screen"].includes(i))&&(s.defines={...s.defines,EAVE_FILTER:1}),s}async function Nx(i,e,t,n){let r=Uint8Array.fromBase64?Uint8Array.fromBase64(i.packed):Uint8Array.from(atob(i.packed),c=>c.charCodeAt(0)),s=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip")),o=new Int32Array(await new Response(s).arrayBuffer()),a=0;for(let[c,l,h,u,p,d]of i.parts){let g=o.subarray(a,a+h*3);a+=h*3;let x=o.subarray(a,a+u);a+=u;for(let y=3;y<g.length;y++)g[y]+=g[y-3];for(let y=1;y<u;y++)x[y]+=x[y-1];let m=new _t;if(m.setAttribute("position",new Mt(Float32Array.from(g,y=>y*5e-4),3)),m.setIndex(new xt(new Uint32Array(x),1)),p){let y=o.subarray(a,a+h*3);a+=h*3;let _=new Float32Array(h*2),T=new Float32Array(h);for(let S=3;S<y.length;S++)y[S]+=y[S-3];for(let S=0;S<h;S++)_[S*2]=y[S*3]/4096,_[S*2+1]=y[S*3+1]/4096,T[S]=y[S*3+2]/192;m.setAttribute("uv",new xt(_,2)),m.setAttribute("tone",new xt(T,1))}m.computeVertexNormals();let f=Fx(c,l,p),v=new tt(m,f);v.name=c,v.receiveShadow=!0,v.castShadow=!f.transparent&&!["Lawn","Grass","Grove","Pool","Stream","Lamp","Ribbon","Shine","Moss","Earth","Inlay","GardenGlow"].includes(c),(c==="Pool"||c==="Stream")&&n.push(v),(d?t:e).add(v)}delete i.packed}async function dd(i){gu();let e=new go({canvas:i,antialias:!1,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=ya,e.shadowMap.autoUpdate=!1,e.localClippingEnabled=!0,e.toneMapping=Ca;let t=new Ot,n=new Nt,r=new Nt,s=new Nt,o=new Nt,a=_u(e),c=new Wt(new ud(0,-1,0),40),l=new nn(-40,40,32,-32,.5,1150),h=new Ft(44,1,.16,1150),u=[];await td();let p=await mu(e,t,"s");t.fog=new ls(14607589,630,758);let d=new Mr(16772567,2.34),g=new ps(14215679,14929072,1.38),x=new Mr(15595519,.23);d.target.position.set(0,1,0),d.castShadow=!0,x.position.set(-40,58,-35);let m=d.shadow.camera;Object.assign(m,{left:-38,right:38,top:38,bottom:-38,near:.5,far:710}),m.updateProjectionMatrix();let f=matchMedia("(pointer:coarse)").matches,v=Math.min(e.capabilities.maxTextureSize,f?2048:4096);d.shadow.mapSize.set(v,v),d.shadow.normalBias=.006,d.shadow.bias=-9e-6*4096/v,t.add(d,d.target,g,x,n,r),r.add(s,o);let y=window.waterCherry;delete window.waterCherry,await Nx(y,n,r,u),Pu(r,y.trees,y.gardens),Nu(s,Wi,y.trees.map(([I,U,O,F,H,z])=>[I,O,-U,F,H,z]));let _=u.find(I=>I.name==="Stream"),T=id(_,r);_.userData.margin=T.texture,Bu(o,y.gardens,T.edge,r,n),y.actors=y.actors.filter((I,U)=>U!==3);let S=Qu(n,r,y,c),E=hd(e,t,n,r,c,a,u,d),C=[];for(let I of[S.pedestrians,S.sky])I.traverse(U=>{a&&U.layers.set(1)});for(let I of[d,g,x])I.layers.enable(1);t.traverse(I=>{I.isMesh&&fc[I.material.name]&&C.push(I.material),I.userData.wind&&a&&I.layers.set(1)});for(let I of n.children)I.isMesh&&!I.material.isShaderMaterial&&(I.material.clippingPlanes=[c],I.material.clipShadows=!0);function b(I){nu(I,d,g,x,e),d.position.applyAxisAngle(new ud(0,1,0),-.11),qt.value.copy(d.position).normalize();let U=Et.value;t.fog.color.setHex(14213087).lerp(new De(1055026),U),p.set(I,U,d,g,x);for(let O of C)O.emissiveIntensity=fc[O.name]*(O.name==="Lamp"?1.38+.24*U:O.name==="Inlay"?.127+1.08*U:O.name==="Ribbon"?.42+.57*U:.06+1.03*U);d.intensity*=.98+.27*U,g.intensity*=.9+.48*U,x.intensity*=1.03,e.toneMappingExposure*=1.026+.127*U,document.body.classList.toggle("night",U>.46)}function M(){let I=i.clientWidth,U=i.clientHeight;e.setPixelRatio(Math.min(f?1.62:2,Math.max(1.2,devicePixelRatio),Math.sqrt((f?15e5:269e4)/(I*U)))),e.setSize(I,U,!1)}function R(I){c.constant=I,su(I),e.shadowMap.needsUpdate=!0}function D(I,U,O,F,H){let{x:z,y:W,z:Q,a:ne,e:fe,s:Ee,lens:Ue}=I,Fe=1/((1-Ue)/568+Ue/9),q=Ue>1e-4?h:l,J=Ee*.5,ve=i.clientWidth/i.clientHeight;if(q.position.set(Math.sin(ne)*Math.cos(fe),Math.sin(fe),Math.cos(ne)*Math.cos(fe)).multiplyScalar(Fe),q.position.x+=z,q.position.y+=W,q.position.z+=Q,q.lookAt(z,W,Q),Object.assign(q,{left:-J*ve,right:J*ve,top:J,bottom:-J}),q===h){let ge=h.near/Fe;h.projectionMatrix.makePerspective(h.left*ge,h.right*ge,J*ge,-J*ge,h.near,h.far),h.projectionMatrixInverse.copy(h.projectionMatrix).invert()}else l.updateProjectionMatrix();return t.fog.near=Fe+31,t.fog.far=Fe+84,q.updateMatrixWorld(),Wi.value=H,S.update(U,q),E(q,U,O,F),a?a(t,q,O||e.shadowMap.needsUpdate,F,d):e.render(t,q),q}return p.connect(n),M(),b(10.95),a&&await eu(e,t,l),{resize:M,light:b,section:R,draw:D,actors:S,context:r,grounds:s,beds:o,beams:_o,shadows(){e.shadowMap.needsUpdate=!0}}}window.openHouse=dd;})();

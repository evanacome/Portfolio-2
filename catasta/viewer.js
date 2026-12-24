(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fu=0,Dc=1,du=2;var Uc=1,Ca=2,Xn=3,li=0,an=1,xt=2,gi=0,er=1,qn=2,Fc=3,Nc=4,pu=5,Bi=100,mu=101,gu=102,xu=103,vu=104,_u=200,yu=201,Mu=202,bu=203,na=204,ia=205,Su=206,wu=207,Tu=208,Au=209,Eu=210,Cu=211,Ru=212,Iu=213,Pu=214,Ra=0,Qr=1,Ia=2,tr=3,Pa=4,La=5,Da=6,Ua=7,Fa=0,Lu=1,Du=2,xi=0,Uu=1,Fu=2,Nu=3,Na=4,Bu=5,Ou=6,zu=7;var Bc=300,ar=301,lr=302,es=303,Ba=304,co=306,ci=1e3,Ni=1001,ra=1002,Ft=1003,Vu=1004;var ho=1005;var Lt=1006,Oa=1007;var Yn=1008;var bn=1009,Oc=1010,zc=1011,ts=1012,za=1013,Zn=1014,Sn=1015,Yt=1016,Va=1017,ka=1018,ns=1020,Vc=35902,kc=35899,Gc=1021,Hc=1022,Dt=1023,zr=1026,is=1027,rs=1028,Ga=1029,Wc=1030,Ha=1031;var Wa=1033,uo=33776,fo=33777,po=33778,mo=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ja=36196,$a=37492,Ka=37496,ja=37808,Qa=37809,el=37810,tl=37811,nl=37812,il=37813,rl=37814,sl=37815,ol=37816,al=37817,ll=37818,cl=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,xl=36285,vl=36286;var Us=2300,sa=2301,ea=2302,bc=2400,Sc=2401,wc=2402;var ku=3200,Gu=3201;var _l=0,Hu=1,vi="",_n="srgb",hi="srgb-linear",Fs="linear",gt="srgb";var ji=7680;var Tc=519,Wu=512,Xu=513,qu=514,Xc=515,Yu=516,Zu=517,Ju=518,$u=519,Ac=35044,go=35048;var qc="300 es",Bn=2e3,Ns=2001;var ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Is=Math.PI/180,Vr=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Yc(i,e){return(i%e+e)%e}function Zd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Jd(i,e,t){return i!==e?(t-i)/(e-i):0}function Ps(i,e,t){return(1-t)*i+t*e}function $d(i,e,t,n){return Ps(i,e,1-Math.exp(-t*n))}function Kd(i,e=1){return e-Math.abs(Yc(i,e*2)-e)}function jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ep(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tp(i,e){return i+Math.random()*(e-i)}function np(i){return i*(.5-Math.random())}function ip(i){i!==void 0&&(Vh=i);let e=Vh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rp(i){return i*Is}function sp(i){return i*Vr}function op(i){return(i&i-1)===0&&i!==0}function ap(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cp(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),h=o(t/2),c=s((e+n)/2),f=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),l=s((n-e)/2),p=o((n-e)/2);switch(r){case"XYX":i.set(a*f,h*d,h*u,a*c);break;case"YZY":i.set(h*u,a*f,h*d,a*c);break;case"ZXZ":i.set(h*d,h*u,a*f,a*c);break;case"XZX":i.set(a*f,h*p,h*l,a*c);break;case"YXY":i.set(h*l,a*f,h*p,a*c);break;case"ZYZ":i.set(h*p,h*l,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Br(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Et={DEG2RAD:Is,RAD2DEG:Vr,generateUUID:cr,clamp:at,euclideanModulo:Yc,mapLinear:Zd,inverseLerp:Jd,lerp:Ps,damp:$d,pingpong:Kd,smoothstep:jd,smootherstep:Qd,randInt:ep,randFloat:tp,randFloatSpread:np,seededRandom:ip,degToRad:rp,radToDeg:sp,isPowerOfTwo:op,ceilPowerOfTwo:ap,floorPowerOfTwo:lp,setQuaternionFromProperEuler:cp,normalize:sn,denormalize:Br},ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let h=n[r+0],c=n[r+1],f=n[r+2],d=n[r+3],u=s[o+0],l=s[o+1],p=s[o+2],x=s[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=l,e[t+2]=p,e[t+3]=x;return}if(d!==x||h!==u||c!==l||f!==p){let g=1-a,m=h*u+c*l+f*p+d*x,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let A=Math.sqrt(M),T=Math.atan2(A,m*b);g=Math.sin(g*T)/A,a=Math.sin(a*T)/A}let y=a*b;if(h=h*g+u*y,c=c*g+l*y,f=f*g+p*y,d=d*g+x*y,g===1-a){let A=1/Math.sqrt(h*h+c*c+f*f+d*d);h*=A,c*=A,f*=A,d*=A}}e[t]=h,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],h=n[r+1],c=n[r+2],f=n[r+3],d=s[o],u=s[o+1],l=s[o+2],p=s[o+3];return e[t]=a*p+f*d+h*l-c*u,e[t+1]=h*p+f*u+c*d-a*l,e[t+2]=c*p+f*l+a*u-h*d,e[t+3]=f*p-a*d-h*u-c*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),f=a(r/2),d=a(s/2),u=h(n/2),l=h(r/2),p=h(s/2);switch(o){case"XYZ":this._x=u*f*d+c*l*p,this._y=c*l*d-u*f*p,this._z=c*f*p+u*l*d,this._w=c*f*d-u*l*p;break;case"YXZ":this._x=u*f*d+c*l*p,this._y=c*l*d-u*f*p,this._z=c*f*p-u*l*d,this._w=c*f*d+u*l*p;break;case"ZXY":this._x=u*f*d-c*l*p,this._y=c*l*d+u*f*p,this._z=c*f*p+u*l*d,this._w=c*f*d-u*l*p;break;case"ZYX":this._x=u*f*d-c*l*p,this._y=c*l*d+u*f*p,this._z=c*f*p-u*l*d,this._w=c*f*d+u*l*p;break;case"YZX":this._x=u*f*d+c*l*p,this._y=c*l*d+u*f*p,this._z=c*f*p-u*l*d,this._w=c*f*d-u*l*p;break;case"XZY":this._x=u*f*d-c*l*p,this._y=c*l*d-u*f*p,this._z=c*f*p+u*l*d,this._w=c*f*d+u*l*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],h=t[9],c=t[2],f=t[6],d=t[10],u=n+a+d;if(u>0){let l=.5/Math.sqrt(u+1);this._w=.25/l,this._x=(f-h)*l,this._y=(s-c)*l,this._z=(o-r)*l}else if(n>a&&n>d){let l=2*Math.sqrt(1+n-a-d);this._w=(f-h)/l,this._x=.25*l,this._y=(r+o)/l,this._z=(s+c)/l}else if(a>d){let l=2*Math.sqrt(1+a-n-d);this._w=(s-c)/l,this._x=(r+o)/l,this._y=.25*l,this._z=(h+f)/l}else{let l=2*Math.sqrt(1+d-n-a);this._w=(o-r)/l,this._x=(s+c)/l,this._y=(h+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,h=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+r*c-s*h,this._y=r*f+o*h+s*a-n*c,this._z=s*f+o*c+n*h-r*a,this._w=o*f-n*a-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let h=1-a*a;if(h<=Number.EPSILON){let l=1-t;return this._w=l*o+t*this._w,this._x=l*n+t*this._x,this._y=l*r+t*this._y,this._z=l*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),f=Math.atan2(c,a),d=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*r-a*n),f=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+h*c+o*d-a*f,this.y=n+h*f+a*c-s*d,this.z=r+h*d+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,h=t.z;return this.x=r*h-s*a,this.y=s*o-n*h,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new F,kh=new Rn,tt=class i{constructor(e,t,n,r,s,o,a,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,h,c)}set(e,t,n,r,s,o,a,h,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=h,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],f=n[4],d=n[7],u=n[2],l=n[5],p=n[8],x=r[0],g=r[3],m=r[6],b=r[1],M=r[4],y=r[7],A=r[2],T=r[5],C=r[8];return s[0]=o*x+a*b+h*A,s[3]=o*g+a*M+h*T,s[6]=o*m+a*y+h*C,s[1]=c*x+f*b+d*A,s[4]=c*g+f*M+d*T,s[7]=c*m+f*y+d*C,s[2]=u*x+l*b+p*A,s[5]=u*g+l*M+p*T,s[8]=u*m+l*y+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*s*f+n*a*h+r*s*c-r*o*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],f=e[8],d=f*o-a*c,u=a*h-f*s,l=c*s-o*h,p=t*d+n*u+r*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(r*c-f*n)*x,e[2]=(a*n-r*o)*x,e[3]=u*x,e[4]=(f*t-r*h)*x,e[5]=(r*s-a*t)*x,e[6]=l*x,e[7]=(n*h-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-r*c,r*h,-r*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jl.makeScale(e,t)),this}rotate(e){return this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jl=new tt;function Zc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=kr("canvas");return i.style.display="block",i}var Gh={};function Gr(i){i in Gh||(Gh[i]=!0,console.warn(i))}function ju(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Hh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let i={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vi?Fs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hi]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var dt=hp();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=kr("canvas")),Sr.width=e.width,Sr.height=e.height;let r=Sr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ai(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},up=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ql(r[o].image)):s.push(Ql(r[o]))}else s=Ql(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fp=0,ec=new F,jt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ni,r=Ni,s=Lt,o=Yn,a=Dt,h=bn,c=i.DEFAULT_ANISOTROPY,f=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=cr(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Bc;jt.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,c=h[0],f=h[4],d=h[8],u=h[1],l=h[5],p=h[9],x=h[2],g=h[6],m=h[10];if(Math.abs(f-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+l+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(l+1)/2,A=(m+1)/2,T=(f+u)/4,C=(d+x)/4,I=(p+g)/4;return M>y&&M>A?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=T/n,s=C/n):y>A?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=T/r,s=I/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=C/s,r=I/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(d-x)/b,this.z=(u-f)/b,this.w=Math.acos((c+l+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new jt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bs=class extends jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fi=class extends jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Os=class extends Nt{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new fi(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Wn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(s,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),Do.subVectors(this.max,Ss),wr.subVectors(e.a,Ss),Tr.subVectors(e.b,Ss),Ar.subVectors(e.c,Ss),Ri.subVectors(Tr,wr),Ii.subVectors(Ar,Tr),Zi.subVectors(wr,Ar);let t=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-Zi.y,Zi.x,0];return!tc(t,wr,Tr,Ar,Do)||(t=[1,0,0,0,1,0,0,0,1],!tc(t,wr,Tr,Ar,Do))?!1:(Uo.crossVectors(Ri,Ii),t=[Uo.x,Uo.y,Uo.z],tc(t,wr,Tr,Ar,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,Lo=new Wn,wr=new F,Tr=new F,Ar=new F,Ri=new F,Ii=new F,Zi=new F,Ss=new F,Do=new F,Uo=new F,Ji=new F;function tc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ji.fromArray(i,s);let a=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),h=e.dot(Ji),c=t.dot(Ji),f=n.dot(Ji);if(Math.max(-Math.max(h,c,f),Math.min(h,c,f))>a)return!1}return!0}var dp=new Wn,ws=new F,nc=new F,Oi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ws,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(nc)),this.expandByPoint(ws.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new F,ic=new F,Fo=new F,Pi=new F,rc=new F,No=new F,sc=new F,la=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ic.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(ic);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=Pi.dot(this.direction),h=-Pi.dot(Fo),c=Pi.lengthSq(),f=Math.abs(1-o*o),d,u,l,p;if(f>0)if(d=o*h-a,u=o*a-h,p=s*f,d>=0)if(u>=-p)if(u<=p){let x=1/f;d*=x,u*=x,l=d*(d+o*u+2*a)+u*(o*d+u+2*h)+c}else u=s,d=Math.max(0,-(o*u+a)),l=-d*d+u*(u+2*h)+c;else u=-s,d=Math.max(0,-(o*u+a)),l=-d*d+u*(u+2*h)+c;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-h),s),l=-d*d+u*(u+2*h)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-h),s),l=u*(u+2*h)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-h),s),l=-d*d+u*(u+2*h)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),l=-d*d+u*(u+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ic).addScaledVector(Fo,u),l}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,h,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,h=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,h=(e.min.z-u.z)*d),n>h||a>r)||((a>n||n!==n)&&(n=a),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,s){rc.subVectors(t,e),No.subVectors(n,e),sc.crossVectors(rc,No);let o=this.direction.dot(sc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,e);let h=a*this.direction.dot(No.crossVectors(Pi,No));if(h<0)return null;let c=a*this.direction.dot(rc.cross(Pi));if(c<0||h+c>o)return null;let f=-a*Pi.dot(sc);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,r,s,o,a,h,c,f,d,u,l,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,h,c,f,d,u,l,p,x,g)}set(e,t,n,r,s,o,a,h,c,f,d,u,l,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=h,m[2]=c,m[6]=f,m[10]=d,m[14]=u,m[3]=l,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(r),c=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*f,l=o*d,p=a*f,x=a*d;t[0]=h*f,t[4]=-h*d,t[8]=c,t[1]=l+p*c,t[5]=u-x*c,t[9]=-a*h,t[2]=x-u*c,t[6]=p+l*c,t[10]=o*h}else if(e.order==="YXZ"){let u=h*f,l=h*d,p=c*f,x=c*d;t[0]=u+x*a,t[4]=p*a-l,t[8]=o*c,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=l*a-p,t[6]=x+u*a,t[10]=o*h}else if(e.order==="ZXY"){let u=h*f,l=h*d,p=c*f,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=p+l*a,t[1]=l+p*a,t[5]=o*f,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let u=o*f,l=o*d,p=a*f,x=a*d;t[0]=h*f,t[4]=p*c-l,t[8]=u*c+x,t[1]=h*d,t[5]=x*c+u,t[9]=l*c-p,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let u=o*h,l=o*c,p=a*h,x=a*c;t[0]=h*f,t[4]=x-u*d,t[8]=p*d+l,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=l*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*h,l=o*c,p=a*h,x=a*c;t[0]=h*f,t[4]=-d,t[8]=c*f,t[1]=u*d+x,t[5]=o*f,t[9]=l*d-p,t[2]=p*d-l,t[6]=a*f,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pp,e,mp)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Li.crossVectors(n,xn),Li.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Li.crossVectors(n,xn)),Li.normalize(),Bo.crossVectors(xn,Li),r[0]=Li.x,r[4]=Bo.x,r[8]=xn.x,r[1]=Li.y,r[5]=Bo.y,r[9]=xn.y,r[2]=Li.z,r[6]=Bo.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],f=n[1],d=n[5],u=n[9],l=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],M=n[7],y=n[11],A=n[15],T=r[0],C=r[4],I=r[8],v=r[12],_=r[1],E=r[5],L=r[9],U=r[13],N=r[2],B=r[6],P=r[10],O=r[14],z=r[3],k=r[7],Y=r[11],Z=r[15];return s[0]=o*T+a*_+h*N+c*z,s[4]=o*C+a*E+h*B+c*k,s[8]=o*I+a*L+h*P+c*Y,s[12]=o*v+a*U+h*O+c*Z,s[1]=f*T+d*_+u*N+l*z,s[5]=f*C+d*E+u*B+l*k,s[9]=f*I+d*L+u*P+l*Y,s[13]=f*v+d*U+u*O+l*Z,s[2]=p*T+x*_+g*N+m*z,s[6]=p*C+x*E+g*B+m*k,s[10]=p*I+x*L+g*P+m*Y,s[14]=p*v+x*U+g*O+m*Z,s[3]=b*T+M*_+y*N+A*z,s[7]=b*C+M*E+y*B+A*k,s[11]=b*I+M*L+y*P+A*Y,s[15]=b*v+M*U+y*O+A*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],h=e[9],c=e[13],f=e[2],d=e[6],u=e[10],l=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+s*h*d-r*c*d-s*a*u+n*c*u+r*a*l-n*h*l)+x*(+t*h*l-t*c*u+s*o*u-r*o*l+r*c*f-s*h*f)+g*(+t*c*d-t*a*l-s*o*d+n*o*l+s*a*f-n*c*f)+m*(-r*a*f-t*h*d+t*a*u+r*o*d-n*o*u+n*h*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],f=e[8],d=e[9],u=e[10],l=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=d*g*c-x*u*c+x*h*l-a*g*l-d*h*m+a*u*m,M=p*u*c-f*g*c-p*h*l+o*g*l+f*h*m-o*u*m,y=f*x*c-p*d*c+p*a*l-o*x*l-f*a*m+o*d*m,A=p*d*h-f*x*h-p*a*u+o*x*u+f*a*g-o*d*g,T=t*b+n*M+r*y+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=b*C,e[1]=(x*u*s-d*g*s-x*r*l+n*g*l+d*r*m-n*u*m)*C,e[2]=(a*g*s-x*h*s+x*r*c-n*g*c-a*r*m+n*h*m)*C,e[3]=(d*h*s-a*u*s-d*r*c+n*u*c+a*r*l-n*h*l)*C,e[4]=M*C,e[5]=(f*g*s-p*u*s+p*r*l-t*g*l-f*r*m+t*u*m)*C,e[6]=(p*h*s-o*g*s-p*r*c+t*g*c+o*r*m-t*h*m)*C,e[7]=(o*u*s-f*h*s+f*r*c-t*u*c-o*r*l+t*h*l)*C,e[8]=y*C,e[9]=(p*d*s-f*x*s-p*n*l+t*x*l+f*n*m-t*d*m)*C,e[10]=(o*x*s-p*a*s+p*n*c-t*x*c-o*n*m+t*a*m)*C,e[11]=(f*a*s-o*d*s-f*n*c+t*d*c+o*n*l-t*a*l)*C,e[12]=A*C,e[13]=(f*x*r-p*d*r+p*n*u-t*x*u-f*n*g+t*d*g)*C,e[14]=(p*a*r-o*x*r-p*n*h+t*x*h+o*n*g-t*a*g)*C,e[15]=(o*d*r-f*a*r+f*n*h-t*d*h-o*n*u+t*a*u)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,h=e.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-r*h,c*h+r*a,0,c*a+r*h,f*a+n,f*h-r*o,0,c*h-r*a,f*h+r*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,h=t._w,c=s+s,f=o+o,d=a+a,u=s*c,l=s*f,p=s*d,x=o*f,g=o*d,m=a*d,b=h*c,M=h*f,y=h*d,A=n.x,T=n.y,C=n.z;return r[0]=(1-(x+m))*A,r[1]=(l+y)*A,r[2]=(p-M)*A,r[3]=0,r[4]=(l-y)*T,r[5]=(1-(u+m))*T,r[6]=(g+b)*T,r[7]=0,r[8]=(p+M)*C,r[9]=(g-b)*C,r[10]=(1-(u+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Er.set(r[0],r[1],r[2]).length(),o=Er.set(r[4],r[5],r[6]).length(),a=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fn.copy(this);let c=1/s,f=1/o,d=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=f,Fn.elements[5]*=f,Fn.elements[6]*=f,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,t.setFromRotationMatrix(Fn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Bn,h=!1){let c=this.elements,f=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),l=(n+r)/(n-r),p,x;if(h)p=s/(o-s),x=o*s/(o-s);else if(a===Bn)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ns)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Bn,h=!1){let c=this.elements,f=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),l=-(n+r)/(n-r),p,x;if(h)p=1/(o-s),x=o/(o-s);else if(a===Bn)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ns)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=l,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new F,Fn=new ft,pp=new F(0,0,0),mp=new F(1,1,1),Li=new F,Bo=new F,xn=new F,Xh=new ft,qh=new Rn,dn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],h=r[1],c=r[5],f=r[9],d=r[2],u=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,l),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qh.setFromEuler(this),this.setFromQuaternion(qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gp=0,Yh=new F,Cr=new Rn,ii=new ft,Oo=new F,Ts=new F,xp=new F,vp=new Rn,Zh=new F(1,0,0),Jh=new F(0,1,0),$h=new F(0,0,1),Kh={type:"added"},_p={type:"removed"},Rr={type:"childadded",child:null},oc={type:"childremoved",child:null},yt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new dn,n=new Rn,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new tt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Jh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Jh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Ts,Oo,this.up):ii.lookAt(Oo,Ts,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(ii),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_p),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,f=h.length;c<f;c++){let d=h[c];s(e.shapes,d)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(s(e.materials,this.material[h]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];r.animations.push(s(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),l=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let h=[];for(let c in a){let f=a[c];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};yt.DEFAULT_UP=new F(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new F,ri=new F,ac=new F,si=new F,Ir=new F,Pr=new F,jh=new F,lc=new F,cc=new F,hc=new F,uc=new Tt,fc=new Tt,dc=new Tt,Fi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Nn.subVectors(e,t),r.cross(Nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Nn.subVectors(r,t),ri.subVectors(n,t),ac.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(ri),h=Nn.dot(ac),c=ri.dot(ri),f=ri.dot(ac),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,l=(c*h-a*f)*u,p=(o*f-a*h)*u;return s.set(1-l-p,p,l)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,r,s,o,a,h){return this.getBarycoord(e,t,n,r,si)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,si.x),h.addScaledVector(o,si.y),h.addScaledVector(a,si.z),h)}static getInterpolatedAttribute(e,t,n,r,s,o){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(uc,s.x),o.addScaledVector(fc,s.y),o.addScaledVector(dc,s.z),o}static isFrontFacing(e,t,n,r){return Nn.subVectors(n,t),ri.subVectors(e,t),Nn.cross(ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Nn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ir.subVectors(r,n),Pr.subVectors(s,n),lc.subVectors(e,n);let h=Ir.dot(lc),c=Pr.dot(lc);if(h<=0&&c<=0)return t.copy(n);cc.subVectors(e,r);let f=Ir.dot(cc),d=Pr.dot(cc);if(f>=0&&d<=f)return t.copy(r);let u=h*d-f*c;if(u<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(n).addScaledVector(Ir,o);hc.subVectors(e,s);let l=Ir.dot(hc),p=Pr.dot(hc);if(p>=0&&l<=p)return t.copy(s);let x=l*c-h*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Pr,a);let g=f*p-l*d;if(g<=0&&d-f>=0&&l-p>=0)return jh.subVectors(s,r),a=(d-f)/(d-f+(l-p)),t.copy(r).addScaledVector(jh,a);let m=1/(g+x+u);return o=x*m,a=u*m,t.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},zo={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Yc(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=pc(o,s,e+1/3),this.g=pc(o,s,e),this.b=pc(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=_n){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return dt.workingToColorSpace($t.copy(this),e),Math.round(at($t.r*255,0,255))*65536+Math.round(at($t.g*255,0,255))*256+Math.round(at($t.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace($t.copy(this),t);let n=$t.r,r=$t.g,s=$t.b,o=Math.max(n,r,s),a=Math.min(n,r,s),h,c,f=(a+o)/2;if(a===o)h=0,c=0;else{let d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case n:h=(r-s)/d+(r<s?6:0);break;case r:h=(s-n)/d+2;break;case s:h=(n-r)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=f,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=_n){dt.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,r=$t.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(zo);let n=Ps(Di.h,zo.h,t),r=Ps(Di.s,zo.s,t),s=Ps(Di.l,zo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Fe;Fe.NAMES=Qu;var yp=0,di=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=er,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let h=s[a];delete h.metadata,o.push(h)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pn=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oi=Mp();function Mp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let h=0;h<256;++h){let c=h-127;c<-27?(n[h]=0,n[h|256]=32768,r[h]=24,r[h|256]=24):c<-14?(n[h]=1024>>-c-14,n[h|256]=1024>>-c-14|32768,r[h]=-c-1,r[h|256]=-c-1):c<=15?(n[h]=c+15<<10,n[h|256]=c+15<<10|32768,r[h]=13,r[h|256]=13):c<128?(n[h]=31744,n[h|256]=64512,r[h]=24,r[h|256]=24):(n[h]=31744,n[h|256]=64512,r[h]=13,r[h|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let h=1;h<1024;++h){let c=h<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[h]=c|f}for(let h=1024;h<2048;++h)s[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(a[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function bp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),oi.floatView[0]=i;let e=oi.uint32View[0],t=e>>23&511;return oi.baseTable[t]+((e&8388607)>>oi.shiftTable[t])}function Sp(i){let e=i>>10;return oi.uint32View[0]=oi.mantissaTable[oi.offsetTable[e]+(i&1023)]+oi.exponentTable[e],oi.floatView[0]}var Vs=class{static toHalfFloat(e){return bp(e)}static fromHalfFloat(e){return Sp(e)}},Pt=new F,Vo=new ve,wp=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Br(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Br(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Br(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Br(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ac&&(e.usage=this.usage),e}};var ks=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gs=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tp=0,Cn=new ft,mc=new yt,Lr=new F,vn=new Wn,As=new Wn,zt=new F,ct=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zc(e)?Gs:ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];As.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(vn.min,As.min),vn.expandByPoint(zt),zt.addVectors(vn.max,As.max),vn.expandByPoint(zt)):(vn.expandByPoint(As.min),vn.expandByPoint(As.max))}vn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)zt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(zt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],h=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)zt.fromBufferAttribute(a,c),h&&(Lr.fromBufferAttribute(e,c),zt.add(Lr)),r=Math.max(r,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let I=0;I<n.count;I++)a[I]=new F,h[I]=new F;let c=new F,f=new F,d=new F,u=new ve,l=new ve,p=new ve,x=new F,g=new F;function m(I,v,_){c.fromBufferAttribute(n,I),f.fromBufferAttribute(n,v),d.fromBufferAttribute(n,_),u.fromBufferAttribute(s,I),l.fromBufferAttribute(s,v),p.fromBufferAttribute(s,_),f.sub(c),d.sub(c),l.sub(u),p.sub(u);let E=1/(l.x*p.y-p.x*l.y);isFinite(E)&&(x.copy(f).multiplyScalar(p.y).addScaledVector(d,-l.y).multiplyScalar(E),g.copy(d).multiplyScalar(l.x).addScaledVector(f,-p.x).multiplyScalar(E),a[I].add(x),a[v].add(x),a[_].add(x),h[I].add(g),h[v].add(g),h[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,v=b.length;I<v;++I){let _=b[I],E=_.start,L=_.count;for(let U=E,N=E+L;U<N;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new F,y=new F,A=new F,T=new F;function C(I){A.fromBufferAttribute(r,I),T.copy(A);let v=a[I];M.copy(v),M.sub(A.multiplyScalar(A.dot(v))).normalize(),y.crossVectors(T,v);let E=y.dot(h[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,E)}for(let I=0,v=b.length;I<v;++I){let _=b[I],E=_.start,L=_.count;for(let U=E,N=E+L;U<N;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,l=n.count;u<l;u++)n.setXYZ(u,0,0,0);let r=new F,s=new F,o=new F,a=new F,h=new F,c=new F,f=new F,d=new F;if(e)for(let u=0,l=e.count;u<l;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(f),h.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,l=t.count;u<l;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,h){let c=a.array,f=a.itemSize,d=a.normalized,u=new c.constructor(h.length*f),l=0,p=0;for(let x=0,g=h.length;x<g;x++){a.isInterleavedBufferAttribute?l=h[x]*a.data.stride+a.offset:l=h[x]*f;for(let m=0;m<f;m++)u[p++]=c[l++]}return new mt(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let h=r[a],c=e(h,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let h=[],c=s[a];for(let f=0,d=c.length;f<d;f++){let u=c[f],l=e(u,n);h.push(l)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],f=[];for(let d=0,u=c.length;d<u;d++){let l=c[d];f.push(l.toJSON(e.data))}f.length>0&&(r[h]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],d=s[c];for(let u=0,l=d.length;u<l;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new ft,$i=new la,ko=new Oi,eu=new F,Go=new F,Ho=new F,Wo=new F,gc=new F,Xo=new F,tu=new F,qo=new F,je=class extends yt{constructor(e=new ct,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Xo.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let f=a[h],d=s[h];f!==0&&(gc.fromBufferAttribute(d,e),o?Xo.addScaledVector(gc,f):Xo.addScaledVector(gc.sub(t),f))}t.add(Xo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),$i.copy(e.ray).recast(e.near),!(ko.containsPoint($i.origin)===!1&&($i.intersectSphere(ko,eu)===null||$i.origin.distanceToSquared(eu)>(e.far-e.near)**2))&&(Qh.copy(s).invert(),$i.copy(e.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,l=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,l.start),M=Math.min(a.count,Math.min(g.start+g.count,l.start+l.count));for(let y=b,A=M;y<A;y+=3){let T=a.getX(y),C=a.getX(y+1),I=a.getX(y+2);r=Yo(this,m,e,n,c,f,d,T,C,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let b=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);r=Yo(this,o,e,n,c,f,d,b,M,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],b=Math.max(g.start,l.start),M=Math.min(h.count,Math.min(g.start+g.count,l.start+l.count));for(let y=b,A=M;y<A;y+=3){let T=y,C=y+1,I=y+2;r=Yo(this,m,e,n,c,f,d,T,C,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,l.start),x=Math.min(h.count,l.start+l.count);for(let g=p,m=x;g<m;g+=3){let b=g,M=g+1,y=g+2;r=Yo(this,o,e,n,c,f,d,b,M,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Ap(i,e,t,n,r,s,o,a){let h;if(e.side===an?h=n.intersectTriangle(o,s,r,!0,a):h=n.intersectTriangle(r,s,o,e.side===li,a),h===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,e,t,n,r,s,o,a,h,c){i.getVertexPosition(a,Go),i.getVertexPosition(h,Ho),i.getVertexPosition(c,Wo);let f=Ap(i,e,t,n,Go,Ho,Wo,tu);if(f){let d=new F;Fi.getBarycoord(tu,Go,Ho,Wo,d),r&&(f.uv=Fi.getInterpolatedAttribute(r,a,h,c,d,new ve)),s&&(f.uv1=Fi.getInterpolatedAttribute(s,a,h,c,d,new ve)),o&&(f.normal=Fi.getInterpolatedAttribute(o,a,h,c,d,new F),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:h,c,normal:new F,materialIndex:0};Fi.getNormal(Go,Ho,Wo,u.normal),f.face=u,f.barycoord=d}return f}var qt=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let h=[],c=[],f=[],d=[],u=0,l=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function p(x,g,m,b,M,y,A,T,C,I,v){let _=y/C,E=A/I,L=y/2,U=A/2,N=T/2,B=C+1,P=I+1,O=0,z=0,k=new F;for(let Y=0;Y<P;Y++){let Z=Y*E-U;for(let fe=0;fe<B;fe++){let _e=fe*_-L;k[x]=_e*b,k[g]=Z*M,k[m]=N,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=T>0?1:-1,f.push(k.x,k.y,k.z),d.push(fe/C),d.push(1-Y/I),O+=1}}for(let Y=0;Y<I;Y++)for(let Z=0;Z<C;Z++){let fe=u+Z+B*Y,_e=u+Z+B*(Y+1),Se=u+(Z+1)+B*(Y+1),Ne=u+(Z+1)+B*Y;h.push(fe,_e,Ne),h.push(_e,Se,Ne),z+=6}a.addGroup(l,z,v),l+=z,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=hr(i[t]);for(let r in n)e[r]=n[r]}return e}function Ep(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var ef={clone:hr,merge:tn},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Hs=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new F,nu=new ve,iu=new ve,Kt=class extends Hs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,nu,iu),t.subVectors(iu,nu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/h,t-=o.offsetY*n/c,r*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Ur=1,ca=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let s=new Kt(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let o=new Kt(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let h=new Kt(Dr,Ur,e,t);h.layers=this.layers,this.add(h);let c=new Kt(Dr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,h]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,h,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(d,u,l),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ws=class extends jt{constructor(e=[],t=ar,n,r,s,o,a,h,c,f){super(e,t,n,r,s,o,a,h,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ha=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ws(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qt(5,5,5),s=new vt({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:gi});s.uniforms.tEquirect.value=t;let o=new je(r,s),a=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Lt),new ca(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Rt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),l=.02,p=.005;c.inputState.pinching&&u>l+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=l-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Xs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qt=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var zi=class extends jt{constructor(e=null,t=1,n=1,r,s,o,a,h,c=Ft,f=Ft,d,u){super(null,o,a,h,c,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends mt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new ft,ru=new ft,Zo=[],su=new Wn,Pp=new ft,Es=new je,Cs=new Oi,on=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),su.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Cs.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fr),ru.multiplyMatrices(n,Fr),Es.matrixWorld=ru,Es.raycast(e,Zo);for(let o=0,a=Zo.length;o<a;o++){let h=Zo[o];h.instanceId=s,h.object=this,t.push(h)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(r*this.count),r,this.count,rs,Sn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,h=r*e;s[h]=a,s.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xc=new F,Lp=new F,Dp=new tt,fn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xc.subVectors(n,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dp.getNormalMatrix(e),r=this.coplanarPoint(xc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Oi,Up=new ve(.5,.5),Jo=new F,qr=class{constructor(e=new fn,t=new fn,n=new fn,r=new fn,s=new fn,o=new fn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],h=s[2],c=s[3],f=s[4],d=s[5],u=s[6],l=s[7],p=s[8],x=s[9],g=s[10],m=s[11],b=s[12],M=s[13],y=s[14],A=s[15];if(r[0].setComponents(c-o,l-f,m-p,A-b).normalize(),r[1].setComponents(c+o,l+f,m+p,A+b).normalize(),r[2].setComponents(c+a,l+d,m+x,A+M).normalize(),r[3].setComponents(c-a,l-d,m-x,A-M).normalize(),n)r[4].setComponents(h,u,g,y).normalize(),r[5].setComponents(c-h,l-u,m-g,A-y).normalize();else if(r[4].setComponents(c-h,l-u,m-g,A-y).normalize(),t===Bn)r[5].setComponents(c+h,l+u,m+g,A+y).normalize();else if(t===Ns)r[5].setComponents(h,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=Up.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Jo.x=r.normal.x>0?e.max.x:e.min.x,Jo.y=r.normal.y>0?e.max.y:e.min.y,Jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var On=class extends jt{constructor(e,t,n,r,s,o,a,h,c){super(e,t,n,r,s,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nr=class extends jt{constructor(e,t,n=Zn,r,s,o,a=Ft,h=Ft,c,f=zr,d=1){if(f!==zr&&f!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,o,a,h,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qs=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var In=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:h};let c=this;r=Math.floor(r),s=Math.floor(s);let f=[],d=[],u=[],l=[],p=0,x=[],g=n/2,m=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(l,2));function b(){let y=new F,A=new F,T=0,C=(t-e)/n;for(let I=0;I<=s;I++){let v=[],_=I/s,E=_*(t-e)+e;for(let L=0;L<=r;L++){let U=L/r,N=U*h+a,B=Math.sin(N),P=Math.cos(N);A.x=E*B,A.y=-_*n+g,A.z=E*P,d.push(A.x,A.y,A.z),y.set(B,C,P).normalize(),u.push(y.x,y.y,y.z),l.push(U,1-_),v.push(p++)}x.push(v)}for(let I=0;I<r;I++)for(let v=0;v<s;v++){let _=x[v][I],E=x[v+1][I],L=x[v+1][I+1],U=x[v][I+1];(e>0||v!==0)&&(f.push(_,E,U),T+=3),(t>0||v!==s-1)&&(f.push(E,L,U),T+=3)}c.addGroup(m,T,0),m+=T}function M(y){let A=p,T=new ve,C=new F,I=0,v=y===!0?e:t,_=y===!0?1:-1;for(let L=1;L<=r;L++)d.push(0,g*_,0),u.push(0,_,0),l.push(.5,.5),p++;let E=p;for(let L=0;L<=r;L++){let N=L/r*h+a,B=Math.cos(N),P=Math.sin(N);C.x=v*P,C.y=g*_,C.z=v*B,d.push(C.x,C.y,C.z),u.push(0,_,0),T.x=B*.5+.5,T.y=P*.5*_+.5,l.push(T.x,T.y),p++}for(let L=0;L<r;L++){let U=A+L,N=E+L;y===!0?f.push(N,N+1,U):f.push(N+1,N,U),I+=3}c.addGroup(m,I,y===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ys=class i extends In{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,h=s-1,c;for(;a<=h;)if(r=Math.floor(a+(h-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)h=r-1;else{h=r;break}if(r=h,n[r]===o)return r/(s-1);let f=n[r],u=n[r+1]-f,l=(o-f)/u;return(r+l)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),h=t||(o.isVector2?new ve:new F);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],o=[],a=new F,h=new ft;for(let l=0;l<=e;l++){let p=l/e;r[l]=this.getTangentAt(p,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let l=1;l<=e;l++){if(s[l]=s[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(r[l-1],r[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(at(r[l-1].dot(r[l]),-1,1));s[l].applyMatrix4(h.makeRotationAxis(a,p))}o[l].crossVectors(r[l],s[l])}if(t===!0){let l=Math.acos(at(s[0].dot(s[e]),-1,1));l/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(l=-l);for(let p=1;p<=e;p++)s[p].applyMatrix4(h.makeRotationAxis(r[p],l*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends yn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new ve){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=h-this.aX,l=c-this.aY;h=u*f-l*d+this.aX,c=u*d+l*f+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ua=class extends Yr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,e=0,t=0,n=0;function r(s,o,a,h){i=s,e=a,t=-3*s+3*o-2*a-h,n=2*s-2*o+a+h}return{initCatmullRom:function(s,o,a,h,c){r(o,a,c*(a-s),c*(h-o))},initNonuniformCatmullRom:function(s,o,a,h,c,f,d){let u=(o-s)/c-(a-s)/(c+f)+(a-o)/f,l=(a-o)/f-(h-o)/(f+d)+(h-a)/d;u*=f,l*=f,r(o,a,u,l)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var $o=new F,vc=new $c,_c=new $c,yc=new $c,Zr=class extends yn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:h===0&&a===s-1&&(a=s-2,h=1);let c,f;this.closed||a>0?c=r[(a-1)%s]:($o.subVectors(r[0],r[1]).add(r[0]),c=$o);let d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:($o.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),l),x=Math.pow(d.distanceToSquared(u),l),g=Math.pow(u.distanceToSquared(f),l);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),vc.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,p,x,g),_c.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,p,x,g),yc.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,p,x,g)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),_c.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),yc.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return n.set(vc.calc(h),_c.calc(h),yc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ou(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,h=i*a;return(2*t-2*n+s+o)*h+(-3*t+3*n-2*s-o)*a+s*i+t}function Fp(i,e){let t=1-i;return t*t*e}function Np(i,e){return 2*(1-i)*i*e}function Bp(i,e){return i*i*e}function Ls(i,e,t,n){return Fp(i,e)+Np(i,t)+Bp(i,n)}function Op(i,e){let t=1-i;return t*t*t*e}function zp(i,e){let t=1-i;return 3*t*t*i*e}function Vp(i,e){return 3*(1-i)*i*i*e}function kp(i,e){return i*i*i*e}function Ds(i,e,t,n,r){return Op(i,e)+zp(i,t)+Vp(i,n)+kp(i,r)}var Zs=class extends yn{constructor(e=new ve,t=new ve,n=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ve){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ds(e,r.x,s.x,o.x,a.x),Ds(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends yn{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ds(e,r.x,s.x,o.x,a.x),Ds(e,r.y,s.y,o.y,a.y),Ds(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Js=class extends yn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends yn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends yn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ls(e,r.x,s.x,o.x),Ls(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends yn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ls(e,r.x,s.x,o.x),Ls(e,r.y,s.y,o.y),Ls(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,h=r[o===0?o:o-1],c=r[o],f=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(ou(a,h.x,c.x,f.x,d.x),ou(a,h.y,c.y,f.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:Zr,CubicBezierCurve:Zs,CubicBezierCurve3:fa,EllipseCurve:Yr,LineCurve:Js,LineCurve3:da,QuadraticBezierCurve:$s,QuadraticBezierCurve3:Ks,SplineCurve:js}),ma=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],h=a.getLength(),c=h===0?0:1-o/h;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let c=0;c<h.length;c++){let f=h[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new pa[r.type]().fromJSON(r))}return this}},ir=class extends ma{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Js(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new $s(this.currentPoint.clone(),new ve(e,t),new ve(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Zs(this.currentPoint.clone(),new ve(e,t),new ve(n,r),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new js(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,h){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,r,s,o,a,h),this}absellipse(e,t,n,r,s,o,a,h){let c=new Yr(e,t,n,r,s,o,a,h);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jr=class extends ir{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ir().fromJSON(r))}return this}};function Gp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=tf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,h,c;if(n&&(s=Yp(i,e,s,t)),i.length>80*t){a=1/0,h=1/0;let f=-1/0,d=-1/0;for(let u=t;u<r;u+=t){let l=i[u],p=i[u+1];l<a&&(a=l),p<h&&(h=p),l>f&&(f=l),p>d&&(d=p)}c=Math.max(f-a,d-h),c=c!==0?32767/c:0}return Qs(s,o,t,a,h,c,0),o}function tf(i,e,t,n,r){let s;if(r===rm(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=au(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=au(o/n|0,i[o],i[o+1],s);return s&&$r(s,s.next)&&(to(s),s=s.next),s}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($r(t,t.next)||wt(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&jp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let h=i.prev,c=i.next;if(s?Wp(i,n,r,s):Hp(i)){e.push(h.i,i.i,c.i),to(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Xp(rr(i),e),Qs(i,e,t,n,r,s,2)):o===2&&qp(i,e,t,n,r,s):Qs(rr(i),e,t,n,r,s,1);break}}}function Hp(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,h=t.y,c=n.y,f=Math.min(r,s,o),d=Math.min(a,h,c),u=Math.max(r,s,o),l=Math.max(a,h,c),p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=u&&p.y>=d&&p.y<=l&&Rs(r,a,s,h,o,c,p.x,p.y)&&wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(wt(r,s,o)>=0)return!1;let a=r.x,h=s.x,c=o.x,f=r.y,d=s.y,u=o.y,l=Math.min(a,h,c),p=Math.min(f,d,u),x=Math.max(a,h,c),g=Math.max(f,d,u),m=Ec(l,p,e,t,n),b=Ec(x,g,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=b;){if(M.x>=l&&M.x<=x&&M.y>=p&&M.y<=g&&M!==r&&M!==o&&Rs(a,f,h,d,c,u,M.x,M.y)&&wt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=l&&y.x<=x&&y.y>=p&&y.y<=g&&y!==r&&y!==o&&Rs(a,f,h,d,c,u,y.x,y.y)&&wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=l&&M.x<=x&&M.y>=p&&M.y<=g&&M!==r&&M!==o&&Rs(a,f,h,d,c,u,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=l&&y.x<=x&&y.y>=p&&y.y<=g&&y!==r&&y!==o&&Rs(a,f,h,d,c,u,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!$r(n,r)&&rf(n,t,t.next,r)&&eo(n,r)&&eo(r,n)&&(e.push(n.i,t.i,r.i),to(t),to(t.next),t=i=r),t=t.next}while(t!==i);return rr(t)}function qp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tm(o,a)){let h=sf(o,a);o=rr(o,o.next),h=rr(h,h.next),Qs(o,e,t,n,r,s,0),Qs(h,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Yp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,h=s<o-1?e[s+1]*n:i.length,c=tf(i,a,h,n,!1);c===c.next&&(c.steiner=!0),r.push(em(c))}r.sort(Zp);for(let s=0;s<r.length;s++)t=Jp(r[s],t);return t}function Zp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Jp(i,e){let t=$p(i,e);if(!t)return e;let n=sf(t,i);return rr(n,n.next),rr(t,t.next)}function $p(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if($r(i,t))return t;do{if($r(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,h=o.x,c=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&nf(r<c?n:s,r,h,c,r<c?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);eo(t,i)&&(d<f||d===f&&(t.x>o.x||t.x===o.x&&Kp(o,t)))&&(o=t,f=d)}t=t.next}while(t!==a);return o}function Kp(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function jp(i,e,t,n){let r=i;do r.z===0&&(r.z=Ec(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Qp(r)}function Qp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,h--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ec(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function em(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function nf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Rs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&nf(i,e,t,n,r,s,o,a)}function tm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!nm(i,e)&&(eo(i,e)&&eo(e,i)&&im(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||$r(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $r(i,e){return i.x===e.x&&i.y===e.y}function rf(i,e,t,n){let r=jo(wt(i,e,t)),s=jo(wt(i,e,n)),o=jo(wt(t,n,i)),a=jo(wt(t,n,e));return!!(r!==s&&o!==a||r===0&&Ko(i,t,e)||s===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||a===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jo(i){return i>0?1:i<0?-1:0}function nm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function eo(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function im(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sf(i,e){let t=Cc(i.i,i.x,i.y),n=Cc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function au(i,e,t,n){let r=Cc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Rc=class{static triangulate(e,t,n=2){return Gp(e,t,n)}},Qi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];lu(e),cu(n,e);let o=e.length;t.forEach(lu);for(let h=0;h<t.length;h++)r.push(o),o+=t[h].length,cu(n,t[h]);let a=Rc.triangulate(n,r);for(let h=0;h<a.length;h+=3)s.push(a.slice(h,h+3));return s}};function lu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function cu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var no=class i extends ct{constructor(e=new Jr([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,h=e.length;a<h;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(r,3)),this.setAttribute("uv",new Ke(s,2)),this.computeVertexNormals();function o(a){let h=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,l=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:l-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:sm,M,y=!1,A,T,C,I;m&&(M=m.getSpacedPoints(f),y=!0,u=!1,A=m.computeFrenetFrames(f,!1),T=new F,C=new F,I=new F),u||(g=0,l=0,p=0,x=0);let v=a.extractPoints(c),_=v.shape,E=v.holes;if(!Qi.isClockWise(_)){_=_.reverse();for(let ae=0,W=E.length;ae<W;ae++){let ee=E[ae];Qi.isClockWise(ee)&&(E[ae]=ee.reverse())}}function U(ae){let ee=10000000000000001e-36,q=ae[0];for(let ne=1;ne<=ae.length;ne++){let ie=ne%ae.length,j=ae[ie],Le=j.x-q.x,ze=j.y-q.y,R=Le*Le+ze*ze,S=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(q.x),Math.abs(q.y)),G=ee*S*S;if(R<=G){ae.splice(ie,1),ne--;continue}q=j}}U(_),E.forEach(U);let N=E.length,B=_;for(let ae=0;ae<N;ae++){let W=E[ae];_=_.concat(W)}function P(ae,W,ee){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(W,ee)}let O=_.length;function z(ae,W,ee){let q,ne,ie,j=ae.x-W.x,Le=ae.y-W.y,ze=ee.x-ae.x,R=ee.y-ae.y,S=j*j+Le*Le,G=j*R-Le*ze;if(Math.abs(G)>Number.EPSILON){let $=Math.sqrt(S),oe=Math.sqrt(ze*ze+R*R),Q=W.x-Le/$,De=W.y+j/$,pe=ee.x-R/oe,Ee=ee.y+ze/oe,Ie=((pe-Q)*R-(Ee-De)*ze)/(j*R-Le*ze);q=Q+j*Ie-ae.x,ne=De+Le*Ie-ae.y;let de=q*q+ne*ne;if(de<=2)return new ve(q,ne);ie=Math.sqrt(de/2)}else{let $=!1;j>Number.EPSILON?ze>Number.EPSILON&&($=!0):j<-Number.EPSILON?ze<-Number.EPSILON&&($=!0):Math.sign(Le)===Math.sign(R)&&($=!0),$?(q=-Le,ne=j,ie=Math.sqrt(S)):(q=j,ne=Le,ie=Math.sqrt(S/2))}return new ve(q/ie,ne/ie)}let k=[];for(let ae=0,W=B.length,ee=W-1,q=ae+1;ae<W;ae++,ee++,q++)ee===W&&(ee=0),q===W&&(q=0),k[ae]=z(B[ae],B[ee],B[q]);let Y=[],Z,fe=k.concat();for(let ae=0,W=N;ae<W;ae++){let ee=E[ae];Z=[];for(let q=0,ne=ee.length,ie=ne-1,j=q+1;q<ne;q++,ie++,j++)ie===ne&&(ie=0),j===ne&&(j=0),Z[q]=z(ee[q],ee[ie],ee[j]);Y.push(Z),fe=fe.concat(Z)}let _e;if(g===0)_e=Qi.triangulateShape(B,E);else{let ae=[],W=[];for(let ee=0;ee<g;ee++){let q=ee/g,ne=l*Math.cos(q*Math.PI/2),ie=p*Math.sin(q*Math.PI/2)+x;for(let j=0,Le=B.length;j<Le;j++){let ze=P(B[j],k[j],ie);xe(ze.x,ze.y,-ne),q===0&&ae.push(ze)}for(let j=0,Le=N;j<Le;j++){let ze=E[j];Z=Y[j];let R=[];for(let S=0,G=ze.length;S<G;S++){let $=P(ze[S],Z[S],ie);xe($.x,$.y,-ne),q===0&&R.push($)}q===0&&W.push(R)}}_e=Qi.triangulateShape(ae,W)}let Se=_e.length,Ne=p+x;for(let ae=0;ae<O;ae++){let W=u?P(_[ae],fe[ae],Ne):_[ae];y?(C.copy(A.normals[0]).multiplyScalar(W.x),T.copy(A.binormals[0]).multiplyScalar(W.y),I.copy(M[0]).add(C).add(T),xe(I.x,I.y,I.z)):xe(W.x,W.y,0)}for(let ae=1;ae<=f;ae++)for(let W=0;W<O;W++){let ee=u?P(_[W],fe[W],Ne):_[W];y?(C.copy(A.normals[ae]).multiplyScalar(ee.x),T.copy(A.binormals[ae]).multiplyScalar(ee.y),I.copy(M[ae]).add(C).add(T),xe(I.x,I.y,I.z)):xe(ee.x,ee.y,d/f*ae)}for(let ae=g-1;ae>=0;ae--){let W=ae/g,ee=l*Math.cos(W*Math.PI/2),q=p*Math.sin(W*Math.PI/2)+x;for(let ne=0,ie=B.length;ne<ie;ne++){let j=P(B[ne],k[ne],q);xe(j.x,j.y,d+ee)}for(let ne=0,ie=E.length;ne<ie;ne++){let j=E[ne];Z=Y[ne];for(let Le=0,ze=j.length;Le<ze;Le++){let R=P(j[Le],Z[Le],q);y?xe(R.x,R.y+M[f-1].y,M[f-1].x+ee):xe(R.x,R.y,d+ee)}}}J(),se();function J(){let ae=r.length/3;if(u){let W=0,ee=O*W;for(let q=0;q<Se;q++){let ne=_e[q];ye(ne[2]+ee,ne[1]+ee,ne[0]+ee)}W=f+g*2,ee=O*W;for(let q=0;q<Se;q++){let ne=_e[q];ye(ne[0]+ee,ne[1]+ee,ne[2]+ee)}}else{for(let W=0;W<Se;W++){let ee=_e[W];ye(ee[2],ee[1],ee[0])}for(let W=0;W<Se;W++){let ee=_e[W];ye(ee[0]+O*f,ee[1]+O*f,ee[2]+O*f)}}n.addGroup(ae,r.length/3-ae,0)}function se(){let ae=r.length/3,W=0;me(B,W),W+=B.length;for(let ee=0,q=E.length;ee<q;ee++){let ne=E[ee];me(ne,W),W+=ne.length}n.addGroup(ae,r.length/3-ae,1)}function me(ae,W){let ee=ae.length;for(;--ee>=0;){let q=ee,ne=ee-1;ne<0&&(ne=ae.length-1);for(let ie=0,j=f+g*2;ie<j;ie++){let Le=O*ie,ze=O*(ie+1),R=W+q+Le,S=W+ne+Le,G=W+ne+ze,$=W+q+ze;qe(R,S,G,$)}}}function xe(ae,W,ee){h.push(ae),h.push(W),h.push(ee)}function ye(ae,W,ee){rt(ae),rt(W),rt(ee);let q=r.length/3,ne=b.generateTopUV(n,r,q-3,q-2,q-1);D(ne[0]),D(ne[1]),D(ne[2])}function qe(ae,W,ee,q){rt(ae),rt(W),rt(q),rt(W),rt(ee),rt(q);let ne=r.length/3,ie=b.generateSideWallUV(n,r,ne-6,ne-3,ne-2,ne-1);D(ie[0]),D(ie[1]),D(ie[3]),D(ie[1]),D(ie[2]),D(ie[3])}function rt(ae){r.push(h[ae*3+0]),r.push(h[ae*3+1]),r.push(h[ae*3+2])}function D(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return om(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new pa[r.type]().fromJSON(r)),new i(n,e.options)}},sm={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],h=e[n*3+1],c=e[r*3],f=e[r*3+1];return[new ve(s,o),new ve(a,h),new ve(c,f)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],h=e[t*3+2],c=e[n*3],f=e[n*3+1],d=e[n*3+2],u=e[r*3],l=e[r*3+1],p=e[r*3+2],x=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new ve(o,1-h),new ve(c,1-d),new ve(u,1-p),new ve(x,1-m)]:[new ve(a,1-h),new ve(f,1-d),new ve(l,1-p),new ve(g,1-m)]}};function om(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var io=class i extends ct{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);let s=[],o=[],a=[],h=[],c=[],f=1/t,d=new F,u=new ve,l=new F,p=new F,x=new F,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,l.x=m*1,l.y=-g,l.z=m*0,x.copy(l),l.normalize(),h.push(l.x,l.y,l.z);break;case e.length-1:h.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,l.x=m*1,l.y=-g,l.z=m*0,p.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),h.push(l.x,l.y,l.z),x.copy(p)}for(let b=0;b<=t;b++){let M=n+b*f*r,y=Math.sin(M),A=Math.cos(M);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*y,d.y=e[T].y,d.z=e[T].x*A,o.push(d.x,d.y,d.z),u.x=b/t,u.y=T/(e.length-1),a.push(u.x,u.y);let C=h[3*T+0]*y,I=h[3*T+1],v=h[3*T+0]*A;c.push(C,I,v)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let y=M+b*e.length,A=y,T=y+e.length,C=y+e.length+1,I=y+1;s.push(A,T,I),s.push(C,I,T)}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var en=class i extends ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),h=Math.floor(r),c=a+1,f=h+1,d=e/a,u=t/h,l=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let b=m*u-o;for(let M=0;M<c;M++){let y=M*d-s;p.push(y,-b,0),x.push(0,0,1),g.push(M/a),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let b=0;b<a;b++){let M=b+c*m,y=b+c*(m+1),A=b+1+c*(m+1),T=b+1+c*m;l.push(M,y,T),l.push(y,A,T)}this.setIndex(l),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var sr=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,f=[],d=new F,u=new F,l=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],M=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let T=A/t;d.x=-e*Math.cos(r+T*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(r+T*s)*Math.sin(o+M*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+y,1-M),b.push(c++)}f.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let M=f[m][b+1],y=f[m][b],A=f[m+1][b],T=f[m+1][b+1];(m!==0||o>0)&&l.push(M,y,T),(m!==n-1||h<Math.PI)&&l.push(y,A,T)}this.setIndex(l),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class i extends ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],h=[],c=[],f=new F,d=new F,u=new F;for(let l=0;l<=n;l++)for(let p=0;p<=r;p++){let x=p/r*s,g=l/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.subVectors(d,f).normalize(),h.push(u.x,u.y,u.z),c.push(p/r),c.push(l/n)}for(let l=1;l<=n;l++)for(let p=1;p<=r;p++){let x=(r+1)*l+p-1,g=(r+1)*(l-1)+p-1,m=(r+1)*(l-1)+p,b=(r+1)*l+p;o.push(x,g,b),o.push(g,m,b)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ro=class i extends ct{constructor(e=new Ks(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,h=new F,c=new ve,f=new F,d=[],u=[],l=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(l,2));function x(){for(let M=0;M<t;M++)g(M);g(s===!1?t:0),b(),m()}function g(M){f=e.getPointAt(M/t,f);let y=o.normals[M],A=o.binormals[M];for(let T=0;T<=r;T++){let C=T/r*Math.PI*2,I=Math.sin(C),v=-Math.cos(C);h.x=v*y.x+I*A.x,h.y=v*y.y+I*A.y,h.z=v*y.z+I*A.z,h.normalize(),u.push(h.x,h.y,h.z),a.x=f.x+n*h.x,a.y=f.y+n*h.y,a.z=f.z+n*h.z,d.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let y=1;y<=r;y++){let A=(r+1)*(M-1)+(y-1),T=(r+1)*M+(y-1),C=(r+1)*M+y,I=(r+1)*(M-1)+y;p.push(A,T,I),p.push(T,C,I)}}function b(){for(let M=0;M<=t;M++)for(let y=0;y<=r;y++)c.x=M/t,c.y=y/r,l.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new pa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var mn=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var mi=class extends di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ga=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends or{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],h=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sc:s=e,a=2*t-n;break;case wc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Sc:o=e,h=2*n-t;break;case wc:o=1,h=n+r[1]-r[0];break;default:o=e-1,h=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,l=this._weightNext,p=(n-t)/(r-t),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,b=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-l)*g+(1.5+l)*x+.5*p,y=l*g-l*x;for(let A=0;A!==a;++A)s[A]=m*o[f+A]+b*o[c+A]+M*o[h+A]+y*o[d+A];return s}},_a=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,f=(n-t)/(r-t),d=1-f;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[h+u]*f;return s}},ya=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(r!==void 0&&am(r))for(let a=0,h=r.length;a!==h;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ea,s=e.length-1,o=1;for(let a=1;a<s;++a){let h=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(r)h=!0;else{let d=a*n,u=d-n,l=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[l+p]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let l=0;l!==n;++l)t[u+l]=t[d+l]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=sa;var Vi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Us;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};Ma.prototype.ValueTypeName="color";var ba=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="number";var Sa=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(r-t),c=e*a;for(let f=c+a;c!==f;c+=4)Rn.slerpFlat(s,0,o,c-a,o,c,h);return s}},so=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Mn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Us;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Mn{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName="vector";var ta={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ta=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let l=c[d],p=c[d+1];if(l.global&&(l.lastIndex=0),l.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},of=new Ta,Kr=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,Aa=class extends Kr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ta.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Nr.get(o);d===void 0&&(d=[],Nr.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=kr("img");function h(){f(),t&&t(this);let d=Nr.get(this)||[];for(let u=0;u<d.length;u++){let l=d[u];l.onLoad&&l.onLoad(this)}Nr.delete(this),s.manager.itemEnd(e)}function c(d){f(),r&&r(d),ta.remove(`image:${e}`);let u=Nr.get(this)||[];for(let l=0;l<u.length;l++){let p=u[l];p.onError&&p.onError(d)}Nr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",h,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ta.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var oo=class extends Kr{constructor(e){super(e)}load(e,t,n,r){let s=new jt,o=new Aa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ao=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},lo=class extends ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mc=new ft,hu=new F,uu=new F,Ic=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(hu),uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uu),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zn=class extends Hs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,h=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pc=class extends Ic{constructor(){super(new zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ea=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Kc="\\[\\]\\.:\\/",lm=new RegExp("["+Kc+"]","g"),jc="[^"+Kc+"]",cm="[^"+Kc.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",jc),um=/(WCOD+)?/.source.replace("WCOD",cm),fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),pm=new RegExp("^"+hm+um+fm+dm+"$"),mm=["material","materials","bones","map"],Lc=class{constructor(e,t,n){let r=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(e){let t=pm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);mm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Lc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iv=new Float32Array(1);function Qc(i,e,t,n){let r=gm(n);switch(t){case Gc:return i*e;case rs:return i*e/r.components*r.byteLength;case Ga:return i*e/r.components*r.byteLength;case Wc:return i*e*2/r.components*r.byteLength;case Ha:return i*e*2/r.components*r.byteLength;case Hc:return i*e*3/r.components*r.byteLength;case Dt:return i*e*4/r.components*r.byteLength;case Wa:return i*e*4/r.components*r.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(e,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(e,8)/2;case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fl:case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(i){switch(i){case bn:case Oc:return{byteLength:1,components:1};case ts:case zc:case Yt:return{byteLength:2,components:1};case Va:case ka:return{byteLength:2,components:4};case Zn:case za:case Sn:return{byteLength:4,components:1};case Vc:case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function If(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Sm(i){let e=new WeakMap;function t(a,h){let c=a.array,f=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,c,f),a.onUploadCallback();let l;if(c instanceof Float32Array)l=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)l=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)l=i.SHORT;else if(c instanceof Uint32Array)l=i.UNSIGNED_INT;else if(c instanceof Int32Array)l=i.INT;else if(c instanceof Int8Array)l=i.BYTE;else if(c instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:l,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,h,c){let f=h.array,d=h.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,f);else{d.sort((l,p)=>l.start-p.start);let u=0;for(let l=1;l<d.length;l++){let p=d[u],x=d[l];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let l=0,p=d.length;l<p;l++){let x=d[l];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:r,remove:s,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,S0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:wm,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Em,alphatest_fragment:Cm,alphatest_pars_fragment:Rm,aomap_fragment:Im,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Nm,iridescence_fragment:Bm,bumpmap_pars_fragment:Om,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Gm,color_fragment:Hm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:Jm,displacementmap_pars_vertex:$m,displacementmap_vertex:Km,emissivemap_fragment:jm,emissivemap_pars_fragment:Qm,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:r0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:g0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:x0,lights_toon_pars_fragment:v0,lights_phong_fragment:_0,lights_phong_pars_fragment:y0,lights_physical_fragment:M0,lights_physical_pars_fragment:b0,lights_fragment_begin:S0,lights_fragment_maps:w0,lights_fragment_end:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:R0,map_fragment:I0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:N0,morphcolor_vertex:B0,morphnormal_vertex:O0,morphtarget_pars_vertex:z0,morphtarget_vertex:V0,normal_fragment_begin:k0,normal_fragment_maps:G0,normal_pars_fragment:H0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:$0,opaque_fragment:K0,packing:j0,premultiplied_alpha_fragment:Q0,project_vertex:eg,dithering_fragment:tg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:og,shadowmap_vertex:ag,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:vg,uv_pars_fragment:_g,uv_pars_vertex:yg,uv_vertex:Mg,worldpos_vertex:bg,background_vert:Sg,background_frag:wg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Eg,cube_frag:Cg,depth_vert:Rg,depth_frag:Ig,distanceRGBA_vert:Pg,distanceRGBA_frag:Lg,equirect_vert:Dg,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Ng,meshbasic_vert:Bg,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:Vg,meshmatcap_vert:kg,meshmatcap_frag:Gg,meshnormal_vert:Hg,meshnormal_frag:Wg,meshphong_vert:Xg,meshphong_frag:qg,meshphysical_vert:Yg,meshphysical_frag:Zg,meshtoon_vert:Jg,meshtoon_frag:$g,points_vert:Kg,points_frag:jg,shadow_vert:Qg,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},Ae={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Jn={basic:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:tn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:tn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:tn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:tn([Ae.points,Ae.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:tn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:tn([Ae.common,Ae.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:tn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:tn([Ae.sprite,Ae.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:tn([Ae.common,Ae.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:tn([Ae.lights,Ae.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Jn.physical={uniforms:tn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var yl={r:0,b:0,g:0},ur=new dn,i1=new ft;function r1(i,e,t,n,r,s,o){let a=new Fe(0),h=s===!0?0:1,c,f,d=null,u=0,l=null;function p(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function x(M){let y=!1,A=p(M);A===null?m(a,h):A&&A.isColor&&(m(A,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,y){let A=p(y);A&&(A.isCubeTexture||A.mapping===co)?(f===void 0&&(f=new je(new qt(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:hr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),ur.copy(y.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(ur)),f.material.toneMapped=dt.getTransfer(A.colorSpace)!==gt,(d!==A||u!==A.version||l!==i.toneMapping)&&(f.material.needsUpdate=!0,d=A,u=A.version,l=i.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new je(new en(2,2),new vt({name:"BackgroundMaterial",uniforms:hr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(A.colorSpace)!==gt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,d=A,u=A.version,l=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,y){M.getRGB(yl,Jc(i)),n.buffers.color.setClear(yl.r,yl.g,yl.b,y,o)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),h=y,m(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,m(a,h)},render:x,addToRenderList:g,dispose:b}}function s1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,o=!1;function a(_,E,L,U,N){let B=!1,P=d(U,L,E);s!==P&&(s=P,c(s.object)),B=l(_,U,L,N),B&&p(_,U,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(_,E,L,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function h(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function d(_,E,L){let U=L.wireframe===!0,N=n[_.id];N===void 0&&(N={},n[_.id]=N);let B=N[E.id];B===void 0&&(B={},N[E.id]=B);let P=B[U];return P===void 0&&(P=u(h()),B[U]=P),P}function u(_){let E=[],L=[],U=[];for(let N=0;N<t;N++)E[N]=0,L[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:U,object:_,attributes:{},index:null}}function l(_,E,L,U){let N=s.attributes,B=E.attributes,P=0,O=L.getAttributes();for(let z in O)if(O[z].location>=0){let Y=N[z],Z=B[z];if(Z===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Y===void 0||Y.attribute!==Z||Z&&Y.data!==Z.data)return!0;P++}return s.attributesNum!==P||s.index!==U}function p(_,E,L,U){let N={},B=E.attributes,P=0,O=L.getAttributes();for(let z in O)if(O[z].location>=0){let Y=B[z];Y===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor));let Z={};Z.attribute=Y,Y&&Y.data&&(Z.data=Y.data),N[z]=Z,P++}s.attributes=N,s.attributesNum=P,s.index=U}function x(){let _=s.newAttributes;for(let E=0,L=_.length;E<L;E++)_[E]=0}function g(_){m(_,0)}function m(_,E){let L=s.newAttributes,U=s.enabledAttributes,N=s.attributeDivisors;L[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),N[_]!==E&&(i.vertexAttribDivisor(_,E),N[_]=E)}function b(){let _=s.newAttributes,E=s.enabledAttributes;for(let L=0,U=E.length;L<U;L++)E[L]!==_[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function M(_,E,L,U,N,B,P){P===!0?i.vertexAttribIPointer(_,E,L,N,B):i.vertexAttribPointer(_,E,L,U,N,B)}function y(_,E,L,U){x();let N=U.attributes,B=L.getAttributes(),P=E.defaultAttributeValues;for(let O in B){let z=B[O];if(z.location>=0){let k=N[O];if(k===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){let Y=k.normalized,Z=k.itemSize,fe=e.get(k);if(fe===void 0)continue;let _e=fe.buffer,Se=fe.type,Ne=fe.bytesPerElement,J=Se===i.INT||Se===i.UNSIGNED_INT||k.gpuType===za;if(k.isInterleavedBufferAttribute){let se=k.data,me=se.stride,xe=k.offset;if(se.isInstancedInterleavedBuffer){for(let ye=0;ye<z.locationSize;ye++)m(z.location+ye,se.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ye=0;ye<z.locationSize;ye++)g(z.location+ye);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let ye=0;ye<z.locationSize;ye++)M(z.location+ye,Z/z.locationSize,Se,Y,me*Ne,(xe+Z/z.locationSize*ye)*Ne,J)}else{if(k.isInstancedBufferAttribute){for(let se=0;se<z.locationSize;se++)m(z.location+se,k.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let se=0;se<z.locationSize;se++)g(z.location+se);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let se=0;se<z.locationSize;se++)M(z.location+se,Z/z.locationSize,Se,Y,Z*Ne,Z/z.locationSize*se*Ne,J)}}else if(P!==void 0){let Y=P[O];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(z.location,Y);break;case 3:i.vertexAttrib3fv(z.location,Y);break;case 4:i.vertexAttrib4fv(z.location,Y);break;default:i.vertexAttrib1fv(z.location,Y)}}}}b()}function A(){I();for(let _ in n){let E=n[_];for(let L in E){let U=E[L];for(let N in U)f(U[N].object),delete U[N];delete E[L]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let L in E){let U=E[L];for(let N in U)f(U[N].object),delete U[N];delete E[L]}delete n[_.id]}function C(_){for(let E in n){let L=n[E];if(L[_.id]===void 0)continue;let U=L[_.id];for(let N in U)f(U[N].object),delete U[N];delete L[_.id]}}function I(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function o1(i,e,t){let n;function r(c){n=c}function s(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function o(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),t.update(f,n,d))}function a(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let l=0;for(let p=0;p<d;p++)l+=f[p];t.update(l,n,1)}function h(c,f,d,u){if(d===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let p=0;p<c.length;p++)o(c[p],f[p],u[p]);else{l.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x]*u[x];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function a1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Dt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Sn&&!I)}function h(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=h(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:l,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:A,maxSamples:T}}function l1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new fn,a=new tt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let l=d.length!==0||u||n!==0||r;return r=u,n=d.length,l},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,l){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!r||p===null||p.length===0||s&&!g)s?f(null):c();else{let b=s?0:n,M=b*4,y=m.clippingState||null;h.value=y,y=f(p,u,M,l);for(let A=0;A!==M;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,u,l,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=h.value,p!==!0||g===null){let m=l+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=l;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function c1(i){let e=new WeakMap;function t(o,a){return a===es?o.mapping=ar:a===Ba&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===es||a===Ba)if(e.has(o)){let h=e.get(o).texture;return t(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new ha(h.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var os=4,af=[.125,.215,.35,.446,.526,.582],pr=20,eh=new zn,lf=new Fe,th=null,nh=0,ih=0,rh=!1,dr=(1+Math.sqrt(5))/2,ss=1/dr,cf=[new F(-dr,ss,0),new F(dr,ss,0),new F(-ss,0,dr),new F(ss,0,dr),new F(0,dr,-ss),new F(0,dr,ss),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],h1=new F,ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=h1}=s;th=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(th,nh,ih),this._renderer.xr.enabled=rh,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),th=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Yt,format:Dt,colorSpace:hi,depthBuffer:!1},r=hf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u1(s)),this._blurMaterial=f1(s,e,t)}return r}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,eh)}_sceneToCubeUV(e,t,n,r,s){let h=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,l=d.toneMapping;d.getClearColor(lf),d.toneMapping=xi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let x=new pn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new je(new qt,x),m=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,m=!0):(x.color.copy(lf),m=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(h.up.set(0,c[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+f[M],s.y,s.z)):y===1?(h.up.set(0,0,c[M]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+f[M],s.z)):(h.up.set(0,c[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+f[M]));let A=this._cubeSize;Ml(r,y*A,M>2?A:0,A,A),d.setRenderTarget(r),m&&d.render(g,h),d.render(e,h)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=l,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ar||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let h=this._cubeSize;Ml(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,eh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=cf[(r-s-1)%cf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new je(this._lodPlanes[r],c),u=c.uniforms,l=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*l):2*Math.PI/(2*pr-1),x=s/p,g=isFinite(s)?1+Math.floor(f*x):pr;g>pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${pr}`);let m=[],b=0;for(let C=0;C<pr;++C){let I=C/x,v=Math.exp(-I*I/2);m.push(v),C===0?b+=v:C<g&&(b+=2*v)}for(let C=0;C<m.length;C++)m[C]=m[C]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;let y=this._sizeLods[r],A=3*y*(r>M-os?r-M+os:0),T=4*(this._cubeSize-y);Ml(t,A,T,3*y,2*y),h.setRenderTarget(t),h.render(d,eh)}};function u1(i){let e=[],t=[],n=[],r=i,s=i-os+1+af.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let h=1/a;o>i-os?h=af[o-i+os-1]:o===0&&(h=0),n.push(h);let c=1/(a-2),f=-c,d=1+c,u=[f,f,d,f,d,d,f,f,d,d,f,d],l=6,p=6,x=3,g=2,m=1,b=new Float32Array(x*p*l),M=new Float32Array(g*p*l),y=new Float32Array(m*p*l);for(let T=0;T<l;T++){let C=T%3*2/3-1,I=T>2?0:-1,v=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];b.set(v,x*p*T),M.set(u,g*p*T);let _=[T,T,T,T,T,T];y.set(_,m*p*T)}let A=new ct;A.setAttribute("position",new mt(b,x)),A.setAttribute("uv",new mt(M,g)),A.setAttribute("faceIndex",new mt(y,m)),e.push(A),r>os&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hf(i,e,t){let n=new Nt(i,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ml(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function f1(i,e,t){let n=new Float32Array(pr),r=new F(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ph(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function uf(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ff(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ph(){return`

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
	`}function d1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let h=a.mapping,c=h===es||h===Ba,f=h===ar||h===lr;if(c||f){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new ls(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let l=a.image;return c&&l&&l.height>0||f&&l&&r(l)?(t===null&&(t=new ls(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let h=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&h++;return h===c}function s(a){let h=a.target;h.removeEventListener("dispose",s);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function p1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function m1(i,e,t,n){let r={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete r[u.id];let l=s.get(u);l&&(e.remove(l),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function h(d){let u=d.attributes;for(let l in u)e.update(u[l],i.ARRAY_BUFFER)}function c(d){let u=[],l=d.index,p=d.attributes.position,x=0;if(l!==null){let b=l.array;x=l.version;for(let M=0,y=b.length;M<y;M+=3){let A=b[M+0],T=b[M+1],C=b[M+2];u.push(A,T,T,C,C,A)}}else if(p!==void 0){let b=p.array;x=p.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let A=M+0,T=M+1,C=M+2;u.push(A,T,T,C,C,A)}}else return;let g=new(Zc(u)?Gs:ks)(u,1);g.version=x;let m=s.get(d);m&&e.remove(m),s.set(d,g)}function f(d){let u=s.get(d);if(u){let l=d.index;l!==null&&u.version<l.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:h,getWireframeAttribute:f}}function g1(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function h(u,l){i.drawElements(n,l,s,u*o),t.update(l,n,1)}function c(u,l,p){p!==0&&(i.drawElementsInstanced(n,l,s,u*o,p),t.update(l,n,p))}function f(u,l,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,s,u,0,p);let g=0;for(let m=0;m<p;m++)g+=l[m];t.update(g,n,1)}function d(u,l,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,l[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,l,0,s,u,0,x,0,p);let m=0;for(let b=0;b<p;b++)m+=l[b]*x[b];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function x1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function v1(i,e,t){let n=new WeakMap,r=new Tt;function s(o,a,h){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==d){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;l===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*A*4*d),C=new Bs(T,y,A,d);C.type=Sn,C.needsUpdate=!0;let I=M*4;for(let _=0;_<d;_++){let E=g[_],L=m[_],U=b[_],N=y*A*4*_;for(let B=0;B<E.count;B++){let P=B*I;l===!0&&(r.fromBufferAttribute(E,B),T[N+P+0]=r.x,T[N+P+1]=r.y,T[N+P+2]=r.z,T[N+P+3]=0),p===!0&&(r.fromBufferAttribute(L,B),T[N+P+4]=r.x,T[N+P+5]=r.y,T[N+P+6]=r.z,T[N+P+7]=0),x===!0&&(r.fromBufferAttribute(U,B),T[N+P+8]=r.x,T[N+P+9]=r.y,T[N+P+10]=r.z,T[N+P+11]=U.itemSize===4?r.w:1)}}u={count:d,texture:C,size:new ve(y,A)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let l=0;for(let x=0;x<c.length;x++)l+=c[x];let p=a.morphTargetsRelative?1:1-l;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function _1(i,e,t,n){let r=new WeakMap;function s(h){let c=n.render.frame,f=h.geometry,d=e.get(h,f);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function o(){r=new WeakMap}function a(h){let c=h.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Pf=new jt,df=new nr(1,1),Lf=new Bs,Df=new fi,Uf=new Ws,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),vf=new Float32Array(4);function cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=pf[r];if(s===void 0&&(s=new Float32Array(r),pf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=mf[e];t===void 0&&(t=new Int32Array(e),mf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function w1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),Ot(t,n)}}function T1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),Ot(t,n)}}function A1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),Ot(t,n)}}function E1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function F1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(df.compareFunction=Xc,s=df):s=Pf,t.setTexture2D(e||s,r)}function N1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Df,r)}function B1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Uf,r)}function O1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Lf,r)}function z1(i){switch(i){case 5126:return y1;case 35664:return M1;case 35665:return b1;case 35666:return S1;case 35674:return w1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return E1;case 35667:case 35671:return C1;case 35668:case 35672:return R1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return L1;case 36295:return D1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return O1}}function V1(i,e){i.uniform1fv(this.addr,e)}function k1(i,e){let t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function G1(i,e){let t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function H1(i,e){let t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function W1(i,e){let t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X1(i,e){let t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q1(i,e){let t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y1(i,e){i.uniform1iv(this.addr,e)}function Z1(i,e){i.uniform2iv(this.addr,e)}function J1(i,e){i.uniform3iv(this.addr,e)}function $1(i,e){i.uniform4iv(this.addr,e)}function K1(i,e){i.uniform1uiv(this.addr,e)}function j1(i,e){i.uniform2uiv(this.addr,e)}function Q1(i,e){i.uniform3uiv(this.addr,e)}function ex(i,e){i.uniform4uiv(this.addr,e)}function tx(i,e,t){let n=this.cache,r=e.length,s=wl(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Pf,s[o])}function nx(i,e,t){let n=this.cache,r=e.length,s=wl(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Df,s[o])}function ix(i,e,t){let n=this.cache,r=e.length,s=wl(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Uf,s[o])}function rx(i,e,t){let n=this.cache,r=e.length,s=wl(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Lf,s[o])}function sx(i){switch(i){case 5126:return V1;case 35664:return k1;case 35665:return G1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return J1;case 35669:case 35673:return $1;case 5125:return K1;case 36294:return j1;case 36295:return Q1;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return rx}}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z1(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function _f(i,e){i.seq.push(e),i.map[e.id]=e}function ox(i,e,t){let n=i.name,r=n.length;for(sh.lastIndex=0;;){let s=sh.exec(n),o=sh.lastIndex,a=s[1],h=s[2]==="]",c=s[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===r){_f(t,c===void 0?new oh(a,i,e):new ah(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new lh(a),_f(t,d)),t=d}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ox(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ax=37297,lx=0;function cx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Mf=new tt;function hx(i){dt._getMatrix(Mf,dt.workingColorSpace,i);let e=`mat3( ${Mf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+cx(i.getShaderSource(e),a)}else return s}function ux(i,e){let t=hx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,e){let t;switch(e){case Uu:t="Linear";break;case Fu:t="Reinhard";break;case Nu:t="Cineon";break;case Na:t="ACESFilmic";break;case Ou:t="AgX";break;case zu:t="Neutral";break;case Bu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new F;function dx(){dt.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xo(i){return i!==""}function Sf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(xx,_x)}var vx=new Map;function _x(i,e){let t=Qe[e];if(t===void 0){let n=vx.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ch(t)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(yx,Mx)}function Mx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ca?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Sx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function Tx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fa:e="ENVMAP_BLENDING_MULTIPLY";break;case Lu:e="ENVMAP_BLENDING_MIX";break;case Du:e="ENVMAP_BLENDING_ADD";break}return e}function Ax(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ex(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,h=bx(t),c=Sx(t),f=wx(t),d=Tx(t),u=Ax(t),l=px(t),p=mx(s),x=r.createProgram(),g,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(g=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==xi?fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=ch(o),o=Sf(o,t),o=wf(o,t),a=ch(a),a=Sf(a,t),a=wf(a,t),o=Tf(o),a=Tf(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+g+o,y=b+m+a,A=yf(r,r.VERTEX_SHADER,M),T=yf(r,r.FRAGMENT_SHADER,y);r.attachShader(x,A),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(E){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(A)||"",N=r.getShaderInfoLog(T)||"",B=L.trim(),P=U.trim(),O=N.trim(),z=!0,k=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,T);else{let Y=bf(r,A,"vertex"),Z=bf(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+Y+`
`+Z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(P===""||O==="")&&(k=!1);k&&(E.diagnostics={runnable:z,programLog:B,vertexShader:{log:P,prefix:g},fragmentShader:{log:O,prefix:m}})}r.deleteShader(A),r.deleteShader(T),I=new as(r,x),v=gx(r,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,ax)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var Cx=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}};function Rx(i,e,t,n,r,s,o){let a=new zs,h=new hh,c=new Set,f=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,l=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,_,E,L,U){let N=L.fog,B=U.geometry,P=v.isMeshStandardMaterial?L.environment:null,O=(v.isMeshStandardMaterial?t:e).get(v.envMap||P),z=O&&O.mapping===co?O.image.height:null,k=p[v.type];v.precision!==null&&(l=r.getMaxPrecision(v.precision),l!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",l,"instead."));let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Z=Y!==void 0?Y.length:0,fe=0;B.morphAttributes.position!==void 0&&(fe=1),B.morphAttributes.normal!==void 0&&(fe=2),B.morphAttributes.color!==void 0&&(fe=3);let _e,Se,Ne,J;if(k){let st=Jn[k];_e=st.vertexShader,Se=st.fragmentShader}else _e=v.vertexShader,Se=v.fragmentShader,h.update(v),Ne=h.getVertexShaderID(v),J=h.getFragmentShaderID(v);let se=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),xe=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,qe=!!v.map,rt=!!v.matcap,D=!!O,ae=!!v.aoMap,W=!!v.lightMap,ee=!!v.bumpMap,q=!!v.normalMap,ne=!!v.displacementMap,ie=!!v.emissiveMap,j=!!v.metalnessMap,Le=!!v.roughnessMap,ze=v.anisotropy>0,R=v.clearcoat>0,S=v.dispersion>0,G=v.iridescence>0,$=v.sheen>0,oe=v.transmission>0,Q=ze&&!!v.anisotropyMap,De=R&&!!v.clearcoatMap,pe=R&&!!v.clearcoatNormalMap,Ee=R&&!!v.clearcoatRoughnessMap,Ie=G&&!!v.iridescenceMap,de=G&&!!v.iridescenceThicknessMap,we=$&&!!v.sheenColorMap,He=$&&!!v.sheenRoughnessMap,Pe=!!v.specularMap,ge=!!v.specularColorMap,Ge=!!v.specularIntensityMap,V=oe&&!!v.transmissionMap,he=oe&&!!v.thicknessMap,Me=!!v.gradientMap,Ce=!!v.alphaMap,le=v.alphaTest>0,re=!!v.alphaHash,Ue=!!v.extensions,Ye=xi;v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let Ze={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:_e,fragmentShader:Se,defines:v.defines,customVertexShaderID:Ne,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:l,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:xe,instancingColor:xe&&U.instanceColor!==null,instancingMorph:xe&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:hi,alphaToCoverage:!!v.alphaToCoverage,map:qe,matcap:rt,envMap:D,envMapMode:D&&O.mapping,envMapCubeUVHeight:z,aoMap:ae,lightMap:W,bumpMap:ee,normalMap:q,displacementMap:u&&ne,emissiveMap:ie,normalMapObjectSpace:q&&v.normalMapType===Hu,normalMapTangentSpace:q&&v.normalMapType===_l,metalnessMap:j,roughnessMap:Le,anisotropy:ze,anisotropyMap:Q,clearcoat:R,clearcoatMap:De,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ee,dispersion:S,iridescence:G,iridescenceMap:Ie,iridescenceThicknessMap:de,sheen:$,sheenColorMap:we,sheenRoughnessMap:He,specularMap:Pe,specularColorMap:ge,specularIntensityMap:Ge,transmission:oe,transmissionMap:V,thicknessMap:he,gradientMap:Me,opaque:v.transparent===!1&&v.blending===er&&v.alphaToCoverage===!1,alphaMap:Ce,alphaTest:le,alphaHash:re,combine:v.combine,mapUv:qe&&x(v.map.channel),aoMapUv:ae&&x(v.aoMap.channel),lightMapUv:W&&x(v.lightMap.channel),bumpMapUv:ee&&x(v.bumpMap.channel),normalMapUv:q&&x(v.normalMap.channel),displacementMapUv:ne&&x(v.displacementMap.channel),emissiveMapUv:ie&&x(v.emissiveMap.channel),metalnessMapUv:j&&x(v.metalnessMap.channel),roughnessMapUv:Le&&x(v.roughnessMap.channel),anisotropyMapUv:Q&&x(v.anisotropyMap.channel),clearcoatMapUv:De&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(v.sheenRoughnessMap.channel),specularMapUv:Pe&&x(v.specularMap.channel),specularColorMapUv:ge&&x(v.specularColorMap.channel),specularIntensityMapUv:Ge&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:he&&x(v.thicknessMap.channel),alphaMapUv:Ce&&x(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(q||ze),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(qe||Ce),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:qe&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===gt,decodeVideoTextureEmissive:ie&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xt,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ue&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&v.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function m(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)_.push(E),_.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(b(_,v),M(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function b(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function M(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let _=p[v.type],E;if(_){let L=Jn[_];E=ef.clone(L.uniforms)}else E=v.uniforms;return E}function A(v,_){let E;for(let L=0,U=f.length;L<U;L++){let N=f[L];if(N.cacheKey===_){E=N,++E.usedTimes;break}}return E===void 0&&(E=new Ex(i,_,v,s),f.push(E)),E}function T(v){if(--v.usedTimes===0){let _=f.indexOf(v);f[_]=f[f.length-1],f.pop(),v.destroy()}}function C(v){h.remove(v)}function I(){h.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:f,dispose:I}}function Ix(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,h){i.get(o)[a]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Px(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,u,l,p,x,g){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:l,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},i[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=l,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),e++,m}function a(d,u,l,p,x,g){let m=o(d,u,l,p,x,g);l.transmission>0?n.push(m):l.transparent===!0?r.push(m):t.push(m)}function h(d,u,l,p,x,g){let m=o(d,u,l,p,x,g);l.transmission>0?n.unshift(m):l.transparent===!0?r.unshift(m):t.unshift(m)}function c(d,u){t.length>1&&t.sort(d||Px),n.length>1&&n.sort(u||Ef),r.length>1&&r.sort(u||Ef)}function f(){for(let d=e,u=i.length;d<u;d++){let l=i[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:h,finish:f,sort:c}}function Lx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Cf,i.set(n,[o])):r>=s.length?(o=new Cf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Fe};break;case"SpotLight":t={position:new F,direction:new F,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fx=0;function Nx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bx(i){let e=new Dx,t=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let r=new F,s=new ft,o=new ft;function a(c){let f=0,d=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let l=0,p=0,x=0,g=0,m=0,b=0,M=0,y=0,A=0,T=0,C=0;c.sort(Nx);for(let v=0,_=c.length;v<_;v++){let E=c[v],L=E.color,U=E.intensity,N=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=L.r*U,d+=L.g*U,u+=L.b*U;else if(E.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(E.sh.coefficients[P],U);C++}else if(E.isDirectionalLight){let P=e.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[l]=z,n.directionalShadowMap[l]=B,n.directionalShadowMatrix[l]=E.shadow.matrix,b++}n.directional[l]=P,l++}else if(E.isSpotLight){let P=e.get(E);P.position.setFromMatrixPosition(E.matrixWorld),P.color.copy(L).multiplyScalar(U),P.distance=N,P.coneCos=Math.cos(E.angle),P.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),P.decay=E.decay,n.spot[x]=P;let O=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,O.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,E.castShadow){let z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=B,y++}x++}else if(E.isRectAreaLight){let P=e.get(E);P.color.copy(L).multiplyScalar(U),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=P,g++}else if(E.isPointLight){let P=e.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),P.distance=E.distance,P.decay=E.decay,E.castShadow){let O=E.shadow,z=t.get(E);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=E.shadow.matrix,M++}n.point[p]=P,p++}else if(E.isHemisphereLight){let P=e.get(E);P.skyColor.copy(E.color).multiplyScalar(U),P.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[m]=P,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==l||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==C)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=l,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=C,n.version=Fx++)}function h(c,f){let d=0,u=0,l=0,p=0,x=0,g=f.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=n.spot[l];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),l++}else if(M.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:h,state:n}}function Rf(i){let e=new Bx(i),t=[],n=[];function r(f){c.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function h(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:h,pushLight:s,pushShadow:o}}function Ox(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Rf(i),e.set(r,[a])):s>=o.length?(a=new Rf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`;function kx(i,e,t){let n=new qr,r=new ve,s=new ve,o=new Tt,a=new ga({depthPacking:Gu}),h=new xa,c={},f=t.maxTextureSize,d={[li]:an,[an]:li,[xt]:xt},u=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:zx,fragmentShader:Vx}),l=u.clone();l.defines.HORIZONTAL_PASS=1;let p=new ct;p.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let m=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(gi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=m!==Xn&&this.type===Xn,N=m===Xn&&this.type!==Xn;for(let B=0,P=T.length;B<P;B++){let O=T[B],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let k=z.getFrameExtents();if(r.multiply(k),s.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/k.x),r.x=s.x*k.x,z.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/k.y),r.y=s.y*k.y,z.mapSize.y=s.y)),z.map===null||U===!0||N===!0){let Z=this.type!==Xn?{minFilter:Ft,magFilter:Ft}:{};z.map!==null&&z.map.dispose(),z.map=new Nt(r.x,r.y,Z),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Y=z.getViewportCount();for(let Z=0;Z<Y;Z++){let fe=z.getViewport(Z);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),L.viewport(o),z.updateMatrices(O,Z),n=z.getFrustum(),y(C,I,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Xn&&b(z,I),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(v,_,E)};function b(T,C){let I=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,l.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,l.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Nt(r.x,r.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,u,x,null),l.uniforms.shadow_pass.value=T.mapPass.texture,l.uniforms.resolution.value=T.mapSize,l.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,l,x,null)}function M(T,C,I,v){let _=null,E=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)_=E;else if(_=I.isPointLight===!0?h:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=_.uuid,U=C.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let B=N[U];B===void 0&&(B=_.clone(),N[U]=B,C.addEventListener("dispose",A)),_=B}if(_.visible=C.visible,_.wireframe=C.wireframe,v===Xn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:d[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=I}return _}function y(T,C,I,v,_){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let U=e.update(T),N=T.material;if(Array.isArray(N)){let B=U.groups;for(let P=0,O=B.length;P<O;P++){let z=B[P],k=N[z.materialIndex];if(k&&k.visible){let Y=M(T,k,v,_);T.onBeforeShadow(i,T,C,I,U,Y,z),i.renderBufferDirect(I,null,U,Y,T,z),T.onAfterShadow(i,T,C,I,U,Y,z)}}}else if(N.visible){let B=M(T,N,v,_);T.onBeforeShadow(i,T,C,I,U,B,null),i.renderBufferDirect(I,null,U,B,T,null),T.onAfterShadow(i,T,C,I,U,B,null)}}let L=T.children;for(let U=0,N=L.length;U<N;U++)y(L[U],C,I,v,_)}function A(T){T.target.removeEventListener("dispose",A);for(let I in c){let v=c[I],_=T.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var Gx={[Ra]:Qr,[Ia]:Da,[Pa]:Ua,[tr]:La,[Qr]:Ra,[Da]:Ia,[Ua]:Pa,[La]:tr};function Hx(i,e){function t(){let V=!1,he=new Tt,Me=null,Ce=new Tt(0,0,0,0);return{setMask:function(le){Me!==le&&!V&&(i.colorMask(le,le,le,le),Me=le)},setLocked:function(le){V=le},setClear:function(le,re,Ue,Ye,Ze){Ze===!0&&(le*=Ye,re*=Ye,Ue*=Ye),he.set(le,re,Ue,Ye),Ce.equals(he)===!1&&(i.clearColor(le,re,Ue,Ye),Ce.copy(he))},reset:function(){V=!1,Me=null,Ce.set(-1,0,0,0)}}}function n(){let V=!1,he=!1,Me=null,Ce=null,le=null;return{setReversed:function(re){if(he!==re){let Ue=e.get("EXT_clip_control");re?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),he=re;let Ye=le;le=null,this.setClear(Ye)}},getReversed:function(){return he},setTest:function(re){re?se(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(re){Me!==re&&!V&&(i.depthMask(re),Me=re)},setFunc:function(re){if(he&&(re=Gx[re]),Ce!==re){switch(re){case Ra:i.depthFunc(i.NEVER);break;case Qr:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=re}},setLocked:function(re){V=re},setClear:function(re){le!==re&&(he&&(re=1-re),i.clearDepth(re),le=re)},reset:function(){V=!1,Me=null,Ce=null,le=null,he=!1}}}function r(){let V=!1,he=null,Me=null,Ce=null,le=null,re=null,Ue=null,Ye=null,Ze=null;return{setTest:function(st){V||(st?se(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(st){he!==st&&!V&&(i.stencilMask(st),he=st)},setFunc:function(st,Zt,Ht){(Me!==st||Ce!==Zt||le!==Ht)&&(i.stencilFunc(st,Zt,Ht),Me=st,Ce=Zt,le=Ht)},setOp:function(st,Zt,Ht){(re!==st||Ue!==Zt||Ye!==Ht)&&(i.stencilOp(st,Zt,Ht),re=st,Ue=Zt,Ye=Ht)},setLocked:function(st){V=st},setClear:function(st){Ze!==st&&(i.clearStencil(st),Ze=st)},reset:function(){V=!1,he=null,Me=null,Ce=null,le=null,re=null,Ue=null,Ye=null,Ze=null}}}let s=new t,o=new n,a=new r,h=new WeakMap,c=new WeakMap,f={},d={},u=new WeakMap,l=[],p=null,x=!1,g=null,m=null,b=null,M=null,y=null,A=null,T=null,C=new Fe(0,0,0),I=0,v=!1,_=null,E=null,L=null,U=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=O>=2);let k=null,Y={},Z=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),_e=new Tt().fromArray(Z),Se=new Tt().fromArray(fe);function Ne(V,he,Me,Ce){let le=new Uint8Array(4),re=i.createTexture();i.bindTexture(V,re),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Me;Ue++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(he+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return re}let J={};J[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(tr),ee(!1),q(Dc),se(i.CULL_FACE),ae(gi);function se(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function me(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function xe(V,he){return d[V]!==he?(i.bindFramebuffer(V,he),d[V]=he,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function ye(V,he){let Me=l,Ce=!1;if(V){Me=u.get(he),Me===void 0&&(Me=[],u.set(he,Me));let le=V.textures;if(Me.length!==le.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ue=le.length;re<Ue;re++)Me[re]=i.COLOR_ATTACHMENT0+re;Me.length=le.length,Ce=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Me)}function qe(V){return p!==V?(i.useProgram(V),p=V,!0):!1}let rt={[Bi]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};rt[xu]=i.MIN,rt[vu]=i.MAX;let D={[_u]:i.ZERO,[yu]:i.ONE,[Mu]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(V,he,Me,Ce,le,re,Ue,Ye,Ze,st){if(V===gi){x===!0&&(me(i.BLEND),x=!1);return}if(x===!1&&(se(i.BLEND),x=!0),V!==pu){if(V!==g||st!==v){if((m!==Bi||y!==Bi)&&(i.blendEquation(i.FUNC_ADD),m=Bi,y=Bi),st)switch(V){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qn:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,M=null,A=null,T=null,C.set(0,0,0),I=0,g=V,v=st}return}le=le||he,re=re||Me,Ue=Ue||Ce,(he!==m||le!==y)&&(i.blendEquationSeparate(rt[he],rt[le]),m=he,y=le),(Me!==b||Ce!==M||re!==A||Ue!==T)&&(i.blendFuncSeparate(D[Me],D[Ce],D[re],D[Ue]),b=Me,M=Ce,A=re,T=Ue),(Ye.equals(C)===!1||Ze!==I)&&(i.blendColor(Ye.r,Ye.g,Ye.b,Ze),C.copy(Ye),I=Ze),g=V,v=!1}function W(V,he){V.side===xt?me(i.CULL_FACE):se(i.CULL_FACE);let Me=V.side===an;he&&(Me=!Me),ee(Me),V.blending===er&&V.transparent===!1?ae(gi):ae(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Ce=V.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ie(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(V){_!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),_=V)}function q(V){V!==fu?(se(i.CULL_FACE),V!==E&&(V===Dc?i.cullFace(i.BACK):V===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),E=V}function ne(V){V!==L&&(P&&i.lineWidth(V),L=V)}function ie(V,he,Me){V?(se(i.POLYGON_OFFSET_FILL),(U!==he||N!==Me)&&(i.polygonOffset(he,Me),U=he,N=Me)):me(i.POLYGON_OFFSET_FILL)}function j(V){V?se(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function Le(V){V===void 0&&(V=i.TEXTURE0+B-1),k!==V&&(i.activeTexture(V),k=V)}function ze(V,he,Me){Me===void 0&&(k===null?Me=i.TEXTURE0+B-1:Me=k);let Ce=Y[Me];Ce===void 0&&(Ce={type:void 0,texture:void 0},Y[Me]=Ce),(Ce.type!==V||Ce.texture!==he)&&(k!==Me&&(i.activeTexture(Me),k=Me),i.bindTexture(V,he||J[V]),Ce.type=V,Ce.texture=he)}function R(){let V=Y[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(V){_e.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),_e.copy(V))}function He(V){Se.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Se.copy(V))}function Pe(V,he){let Me=c.get(he);Me===void 0&&(Me=new WeakMap,c.set(he,Me));let Ce=Me.get(V);Ce===void 0&&(Ce=i.getUniformBlockIndex(he,V.name),Me.set(V,Ce))}function ge(V,he){let Ce=c.get(he).get(V);h.get(he)!==Ce&&(i.uniformBlockBinding(he,Ce,V.__bindingPointIndex),h.set(he,Ce))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},k=null,Y={},d={},u=new WeakMap,l=[],p=null,x=!1,g=null,m=null,b=null,M=null,y=null,A=null,T=null,C=new Fe(0,0,0),I=0,v=!1,_=null,E=null,L=null,U=null,N=null,_e.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:me,bindFramebuffer:xe,drawBuffers:ye,useProgram:qe,setBlending:ae,setMaterial:W,setFlipSided:ee,setCullFace:q,setLineWidth:ne,setPolygonOffset:ie,setScissorTest:j,activeTexture:Le,bindTexture:ze,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Ie,texImage3D:de,updateUBOMapping:Pe,uniformBlockBinding:ge,texStorage2D:pe,texStorage3D:Ee,texSubImage2D:$,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:De,scissor:we,viewport:He,reset:Ge}}function Wx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,f=new WeakMap,d,u=new WeakMap,l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return l?new OffscreenCanvas(R,S):kr("canvas")}function x(R,S,G){let $=1,oe=ze(R);if((oe.width>G||oe.height>G)&&($=G/Math.max(oe.width,oe.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor($*oe.width),De=Math.floor($*oe.height);d===void 0&&(d=p(Q,De));let pe=S?p(Q,De):d;return pe.width=Q,pe.height=De,pe.getContext("2d").drawImage(R,0,0,Q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+De+")."),pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,S,G,$,oe=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=S;if(S===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),S===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),S===i.RGBA){let De=oe?Fs:dt.getTransfer($);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=De===gt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(R,S){let G;return R?S===null||S===Zn||S===ns?G=i.DEPTH24_STENCIL8:S===Sn?G=i.DEPTH32F_STENCIL8:S===ts&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zn||S===ns?G=i.DEPTH_COMPONENT24:S===Sn?G=i.DEPTH_COMPONENT32F:S===ts&&(G=i.DEPTH_COMPONENT16),G}function A(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ft&&R.minFilter!==Lt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){let S=R.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&f.delete(S)}function C(R){let S=R.target;S.removeEventListener("dispose",C),_(S)}function I(R){let S=n.get(R);if(S.__webglInit===void 0)return;let G=R.source,$=u.get(G);if($){let oe=$[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&v(R),Object.keys($).length===0&&u.delete(G)}n.remove(R)}function v(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let G=R.source,$=u.get(G);delete $[S.__cacheKey],o.memory.textures--}function _(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let oe=0;oe<S.__webglFramebuffer[$].length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[$][oe]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=R.textures;for(let $=0,oe=G.length;$<oe;$++){let Q=n.get(G[$]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(R)}let E=0;function L(){E=0}function U(){let R=E;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),E+=1,R}function N(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function B(R,S){let G=n.get(R);if(R.isVideoTexture&&j(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function P(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){J(G,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function O(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){J(G,R,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function z(R,S){let G=n.get(R);if(R.version>0&&G.__version!==R.version){se(G,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let k={[ci]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},Y={[Ft]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},Z={[Wu]:i.NEVER,[$u]:i.ALWAYS,[Xu]:i.LESS,[Xc]:i.LEQUAL,[qu]:i.EQUAL,[Ju]:i.GEQUAL,[Yu]:i.GREATER,[Zu]:i.NOTEQUAL};function fe(R,S){if(S.type===Sn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Lt||S.magFilter===Oa||S.magFilter===ho||S.magFilter===Yn||S.minFilter===Lt||S.minFilter===Oa||S.minFilter===ho||S.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,k[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,k[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,k[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Y[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Y[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ft||S.minFilter!==ho&&S.minFilter!==Yn||S.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function _e(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));let $=S.source,oe=u.get($);oe===void 0&&(oe={},u.set($,oe));let Q=N(S);if(Q!==R.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),oe[Q].usedTimes++;let De=oe[R.__cacheKey];De!==void 0&&(oe[R.__cacheKey].usedTimes--,De.usedTimes===0&&v(S)),R.__cacheKey=Q,R.__webglTexture=oe[Q].texture}return G}function Se(R,S,G){return Math.floor(Math.floor(R/G)/S)}function Ne(R,S,G,$){let Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,$,S.data);else{Q.sort((de,we)=>de.start-we.start);let De=0;for(let de=1;de<Q.length;de++){let we=Q[De],He=Q[de],Pe=we.start+we.count,ge=Se(He.start,S.width,4),Ge=Se(we.start,S.width,4);He.start<=Pe+1&&ge===Ge&&Se(He.start+He.count-1,S.width,4)===ge?we.count=Math.max(we.count,He.start+He.count-we.start):(++De,Q[De]=He)}Q.length=De+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let de=0,we=Q.length;de<we;de++){let He=Q[de],Pe=Math.floor(He.start/4),ge=Math.ceil(He.count/4),Ge=Pe%S.width,V=Math.floor(Pe/S.width),he=ge,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ge,V,he,Me,G,$,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function J(R,S,G){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let oe=_e(R,S),Q=S.source;t.bindTexture($,R.__webglTexture,i.TEXTURE0+G);let De=n.get(Q);if(Q.version!==De.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let pe=dt.getPrimaries(dt.workingColorSpace),Ee=S.colorSpace===vi?null:dt.getPrimaries(S.colorSpace),Ie=S.colorSpace===vi||pe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let de=x(S.image,!1,r.maxTextureSize);de=Le(S,de);let we=s.convert(S.format,S.colorSpace),He=s.convert(S.type),Pe=M(S.internalFormat,we,He,S.colorSpace,S.isVideoTexture);fe($,S);let ge,Ge=S.mipmaps,V=S.isVideoTexture!==!0,he=De.__version===void 0||oe===!0,Me=Q.dataReady,Ce=A(S,de);if(S.isDepthTexture)Pe=y(S.format===is,S.type),he&&(V?t.texStorage2D(i.TEXTURE_2D,1,Pe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Pe,de.width,de.height,0,we,He,null));else if(S.isDataTexture)if(Ge.length>0){V&&he&&t.texStorage2D(i.TEXTURE_2D,Ce,Pe,Ge[0].width,Ge[0].height);for(let le=0,re=Ge.length;le<re;le++)ge=Ge[le],V?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ge.width,ge.height,we,He,ge.data):t.texImage2D(i.TEXTURE_2D,le,Pe,ge.width,ge.height,0,we,He,ge.data);S.generateMipmaps=!1}else V?(he&&t.texStorage2D(i.TEXTURE_2D,Ce,Pe,de.width,de.height),Me&&Ne(S,de,we,He)):t.texImage2D(i.TEXTURE_2D,0,Pe,de.width,de.height,0,we,He,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){V&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Pe,Ge[0].width,Ge[0].height,de.depth);for(let le=0,re=Ge.length;le<re;le++)if(ge=Ge[le],S.format!==Dt)if(we!==null)if(V){if(Me)if(S.layerUpdates.size>0){let Ue=Qc(ge.width,ge.height,S.format,S.type);for(let Ye of S.layerUpdates){let Ze=ge.data.subarray(Ye*Ue/ge.data.BYTES_PER_ELEMENT,(Ye+1)*Ue/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ye,ge.width,ge.height,1,we,Ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ge.width,ge.height,de.depth,we,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Pe,ge.width,ge.height,de.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ge.width,ge.height,de.depth,we,He,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Pe,ge.width,ge.height,de.depth,0,we,He,ge.data)}else{V&&he&&t.texStorage2D(i.TEXTURE_2D,Ce,Pe,Ge[0].width,Ge[0].height);for(let le=0,re=Ge.length;le<re;le++)ge=Ge[le],S.format!==Dt?we!==null?V?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,ge.width,ge.height,we,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Pe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ge.width,ge.height,we,He,ge.data):t.texImage2D(i.TEXTURE_2D,le,Pe,ge.width,ge.height,0,we,He,ge.data)}else if(S.isDataArrayTexture)if(V){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Pe,de.width,de.height,de.depth),Me)if(S.layerUpdates.size>0){let le=Qc(de.width,de.height,S.format,S.type);for(let re of S.layerUpdates){let Ue=de.data.subarray(re*le/de.data.BYTES_PER_ELEMENT,(re+1)*le/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,we,He,Ue)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,we,He,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,de.width,de.height,de.depth,0,we,He,de.data);else if(S.isData3DTexture)V?(he&&t.texStorage3D(i.TEXTURE_3D,Ce,Pe,de.width,de.height,de.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,we,He,de.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,de.width,de.height,de.depth,0,we,He,de.data);else if(S.isFramebufferTexture){if(he)if(V)t.texStorage2D(i.TEXTURE_2D,Ce,Pe,de.width,de.height);else{let le=de.width,re=de.height;for(let Ue=0;Ue<Ce;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Pe,le,re,0,we,He,null),le>>=1,re>>=1}}else if(Ge.length>0){if(V&&he){let le=ze(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Pe,le.width,le.height)}for(let le=0,re=Ge.length;le<re;le++)ge=Ge[le],V?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,we,He,ge):t.texImage2D(i.TEXTURE_2D,le,Pe,we,He,ge);S.generateMipmaps=!1}else if(V){if(he){let le=ze(de);t.texStorage2D(i.TEXTURE_2D,Ce,Pe,le.width,le.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,He,de)}else t.texImage2D(i.TEXTURE_2D,0,Pe,we,He,de);g(S)&&m($),De.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function se(R,S,G){if(S.image.length!==6)return;let $=_e(R,S),oe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let Q=n.get(oe);if(oe.version!==Q.__version||$===!0){t.activeTexture(i.TEXTURE0+G);let De=dt.getPrimaries(dt.workingColorSpace),pe=S.colorSpace===vi?null:dt.getPrimaries(S.colorSpace),Ee=S.colorSpace===vi||De===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,de=S.image[0]&&S.image[0].isDataTexture,we=[];for(let re=0;re<6;re++)!Ie&&!de?we[re]=x(S.image[re],!0,r.maxCubemapSize):we[re]=de?S.image[re].image:S.image[re],we[re]=Le(S,we[re]);let He=we[0],Pe=s.convert(S.format,S.colorSpace),ge=s.convert(S.type),Ge=M(S.internalFormat,Pe,ge,S.colorSpace),V=S.isVideoTexture!==!0,he=Q.__version===void 0||$===!0,Me=oe.dataReady,Ce=A(S,He);fe(i.TEXTURE_CUBE_MAP,S);let le;if(Ie){V&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ge,He.width,He.height);for(let re=0;re<6;re++){le=we[re].mipmaps;for(let Ue=0;Ue<le.length;Ue++){let Ye=le[Ue];S.format!==Dt?Pe!==null?V?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,0,0,Ye.width,Ye.height,Pe,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,Ge,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,0,0,Ye.width,Ye.height,Pe,ge,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue,Ge,Ye.width,Ye.height,0,Pe,ge,Ye.data)}}}else{if(le=S.mipmaps,V&&he){le.length>0&&Ce++;let re=ze(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ge,re.width,re.height)}for(let re=0;re<6;re++)if(de){V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,we[re].width,we[re].height,Pe,ge,we[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ge,we[re].width,we[re].height,0,Pe,ge,we[re].data);for(let Ue=0;Ue<le.length;Ue++){let Ze=le[Ue].image[re].image;V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,0,0,Ze.width,Ze.height,Pe,ge,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,Ge,Ze.width,Ze.height,0,Pe,ge,Ze.data)}}else{V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Pe,ge,we[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ge,Pe,ge,we[re]);for(let Ue=0;Ue<le.length;Ue++){let Ye=le[Ue];V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,0,0,Pe,ge,Ye.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue+1,Ge,Pe,ge,Ye.image[re])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),Q.__version=oe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function me(R,S,G,$,oe,Q){let De=s.convert(G.format,G.colorSpace),pe=s.convert(G.type),Ee=M(G.internalFormat,De,pe,G.colorSpace),Ie=n.get(S),de=n.get(G);if(de.__renderTarget=S,!Ie.__hasExternalTextures){let we=Math.max(1,S.width>>Q),He=Math.max(1,S.height>>Q);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Ee,we,He,S.depth,0,De,pe,null):t.texImage2D(oe,Q,Ee,we,He,0,De,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,oe,de.__webglTexture,0,ne(S)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,oe,de.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(R,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let $=S.depthTexture,oe=$&&$.isDepthTexture?$.type:null,Q=y(S.stencilBuffer,oe),De=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=ne(S);ie(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Q,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,R)}else{let $=S.textures;for(let oe=0;oe<$.length;oe++){let Q=$[oe],De=s.convert(Q.format,Q.colorSpace),pe=s.convert(Q.type),Ee=M(Q.internalFormat,De,pe,Q.colorSpace),Ie=ne(S);G&&ie(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Ee,S.width,S.height):ie(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let oe=$.__webglTexture,Q=ne(S);if(S.depthTexture.format===zr)ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(S.depthTexture.format===is)ie(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function qe(R){let S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",oe)};$.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=$}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=R.texture.mipmaps;$&&$.length>0?ye(S.__webglFramebuffer[0],R):ye(S.__webglFramebuffer,R)}else if(G){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),xe(S.__webglDepthbuffer[$],R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}else{let $=R.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),xe(S.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,S,G){let $=n.get(R);S!==void 0&&me($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&qe(R)}function D(R){let S=R.texture,G=n.get(R),$=n.get(S);R.addEventListener("dispose",C);let oe=R.textures,Q=R.isWebGLCubeRenderTarget===!0,De=oe.length>1;if(De||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[pe]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)G.__webglFramebuffer[pe][Ee]=i.createFramebuffer()}else G.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)G.__webglFramebuffer[pe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(De)for(let pe=0,Ee=oe.length;pe<Ee;pe++){let Ie=n.get(oe[pe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ie(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pe=0;pe<oe.length;pe++){let Ee=oe[pe];G.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pe]);let Ie=s.convert(Ee.format,Ee.colorSpace),de=s.convert(Ee.type),we=M(Ee.internalFormat,Ie,de,Ee.colorSpace,R.isXRRenderTarget===!0),He=ne(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,we,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,G.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),fe(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)me(G.__webglFramebuffer[pe][Ee],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee);else me(G.__webglFramebuffer[pe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let pe=0,Ee=oe.length;pe<Ee;pe++){let Ie=oe[pe],de=n.get(Ie),we=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(we=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,de.__webglTexture),fe(we,Ie),me(G.__webglFramebuffer,R,Ie,i.COLOR_ATTACHMENT0+pe,we,0),g(Ie)&&m(we)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,$.__webglTexture),fe(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)me(G.__webglFramebuffer[Ee],R,S,i.COLOR_ATTACHMENT0,pe,Ee);else me(G.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,pe,0);g(S)&&m(pe),t.unbindTexture()}R.depthBuffer&&qe(R)}function ae(R){let S=R.textures;for(let G=0,$=S.length;G<$;G++){let oe=S[G];if(g(oe)){let Q=b(R),De=n.get(oe).__webglTexture;t.bindTexture(Q,De),m(Q),t.unbindTexture()}}}let W=[],ee=[];function q(R){if(R.samples>0){if(ie(R)===!1){let S=R.textures,G=R.width,$=R.height,oe=i.COLOR_BUFFER_BIT,Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(R),pe=S.length>1;if(pe)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ee=R.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let de=n.get(S[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,oe,i.NEAREST),h===!0&&(W.length=0,ee.length=0,W.push(i.COLOR_ATTACHMENT0+Ie),R.depthBuffer&&R.resolveDepthBuffer===!1&&(W.push(Q),ee.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let de=n.get(S[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&h){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ne(R){return Math.min(r.maxSamples,R.samples)}function ie(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function j(R){let S=o.render.frame;f.get(R)!==S&&(f.set(R,S),R.update())}function Le(R,S){let G=R.colorSpace,$=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==hi&&G!==vi&&(dt.getTransfer(G)===gt?($!==Dt||oe!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=rt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ie}function Xx(i,e){function t(n,r=vi){let s,o=dt.getTransfer(r);if(n===bn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oc)return i.BYTE;if(n===zc)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Yt)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Hc)return i.RGB;if(n===Dt)return i.RGBA;if(n===zr)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===rs)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===Wc)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===$a||n===Ka)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ja||n===$a)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ja)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===dl||n===pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===fl)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===xl||n===vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends ui{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",h=1,c=null,f=null,d=null,u=null,l=null,p=null,x=typeof XRWebGLBinding<"u",g=new fh,m={},b=t.getContextAttributes(),M=null,y=null,A=[],T=[],C=new ve,I=null,v=new Kt;v.viewport=new Tt;let _=new Kt;_.viewport=new Tt;let E=[v,_],L=new Ea,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=A[J];return se===void 0&&(se=new Wr,A[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=A[J];return se===void 0&&(se=new Wr,A[J]=se),se.getGripSpace()},this.getHand=function(J){let se=A[J];return se===void 0&&(se=new Wr,A[J]=se),se.getHandSpace()};function B(J){let se=T.indexOf(J.inputSource);if(se===-1)return;let me=A[se];me!==void 0&&(me.update(J.inputSource,J.frame,c||o),me.dispatchEvent({type:J.type,data:J.inputSource}))}function P(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",O);for(let J=0;J<A.length;J++){let se=T[J];se!==null&&(T[J]=null,A[J].disconnect(se))}U=null,N=null,g.reset();for(let J in m)delete m[J];e.setRenderTarget(M),l=null,u=null,d=null,r=null,y=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:l},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",P),r.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,xe=null,ye=null;b.depth&&(ye=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=b.stencil?is:zr,xe=b.stencil?ns:Zn);let qe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(qe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Nt(u.textureWidth,u.textureHeight,{format:Dt,type:bn,depthTexture:new nr(u.textureWidth,u.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};l=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),y=new Nt(l.framebufferWidth,l.framebufferHeight,{format:Dt,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await r.requestReferenceSpace(a),Ne.setContext(r),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(J){for(let se=0;se<J.removed.length;se++){let me=J.removed[se],xe=T.indexOf(me);xe>=0&&(T[xe]=null,A[xe].disconnect(me))}for(let se=0;se<J.added.length;se++){let me=J.added[se],xe=T.indexOf(me);if(xe===-1){for(let qe=0;qe<A.length;qe++)if(qe>=T.length){T.push(me),xe=qe;break}else if(T[qe]===null){T[qe]=me,xe=qe;break}if(xe===-1)break}let ye=A[xe];ye&&ye.connect(me)}}let z=new F,k=new F;function Y(J,se,me){z.setFromMatrixPosition(se.matrixWorld),k.setFromMatrixPosition(me.matrixWorld);let xe=z.distanceTo(k),ye=se.projectionMatrix.elements,qe=me.projectionMatrix.elements,rt=ye[14]/(ye[10]-1),D=ye[14]/(ye[10]+1),ae=(ye[9]+1)/ye[5],W=(ye[9]-1)/ye[5],ee=(ye[8]-1)/ye[0],q=(qe[8]+1)/qe[0],ne=rt*ee,ie=rt*q,j=xe/(-ee+q),Le=j*-ee;if(se.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Le),J.translateZ(j),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ye[10]===-1)J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let ze=rt+j,R=D+j,S=ne-Le,G=ie+(xe-Le),$=ae*D/R*ze,oe=W*D/R*ze;J.projectionMatrix.makePerspective(S,G,$,oe,ze,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Z(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let se=J.near,me=J.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(me=g.depthFar)),L.near=_.near=v.near=se,L.far=_.far=v.far=me,(U!==L.near||N!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,N=L.far),L.layers.mask=J.layers.mask|6,v.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;let xe=J.parent,ye=L.cameras;Z(L,xe);for(let qe=0;qe<ye.length;qe++)Z(ye[qe],xe);ye.length===2?Y(L,v,_):L.projectionMatrix.copy(v.projectionMatrix),fe(J,L,xe)};function fe(J,se,me){me===null?J.matrix.copy(se.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Vr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&l===null))return h},this.setFoveation=function(J){h=J,u!==null&&(u.fixedFoveation=J),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let _e=null;function Se(J,se){if(f=se.getViewerPose(c||o),p=se,f!==null){let me=f.views;l!==null&&(e.setRenderTargetFramebuffer(y,l.framebuffer),e.setRenderTarget(y));let xe=!1;me.length!==L.cameras.length&&(L.cameras.length=0,xe=!0);for(let D=0;D<me.length;D++){let ae=me[D],W=null;if(l!==null)W=l.getViewport(ae);else{let q=d.getViewSubImage(u,ae);W=q.viewport,D===0&&(e.setRenderTargetTextures(y,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(y))}let ee=E[D];ee===void 0&&(ee=new Kt,ee.layers.enable(D),ee.viewport=new Tt,E[D]=ee),ee.matrix.fromArray(ae.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(W.x,W.y,W.width,W.height),D===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),xe===!0&&L.cameras.push(ee)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let D=d.getDepthInformation(me[0]);D&&D.isValid&&D.texture&&g.init(D,r.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let D=0;D<me.length;D++){let ae=me[D].camera;if(ae){let W=m[ae];W||(W=new qs,m[ae]=W);let ee=d.getCameraImage(ae);W.sourceTexture=ee}}}}for(let me=0;me<A.length;me++){let xe=T[me],ye=A[me];xe!==null&&ye!==void 0&&ye.update(xe,se,c||o)}_e&&_e(J,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let Ne=new If;Ne.setAnimationLoop(Se),this.setAnimationLoop=function(J){_e=J},this.dispose=function(){}}},fr=new dn,Zx=new ft;function Jx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Jc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,b,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),f(g,m)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&l(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?h(g,m,b,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,fr.copy(y),fr.x*=-1,fr.y*=-1,fr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),g.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(fr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function l(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $x(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=r[b.id];y===void 0&&(p(b),y=f(b),r[b.id]=y,b.addEventListener("dispose",g));let A=M.program;n.updateUBOMapping(b,A);let T=e.render.frame;s[b.id]!==T&&(u(b),s[b.id]=T)}function f(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),A=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=r[b.id],y=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,C=y.length;T<C;T++){let I=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,_=I.length;v<_;v++){let E=I[v];if(l(E,T,v,A)===!0){let L=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],N=0;for(let B=0;B<U.length;B++){let P=U[B],O=x(P);typeof P=="number"||typeof P=="boolean"?(E.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,L+N,E.__data)):P.isMatrix3?(E.__data[0]=P.elements[0],E.__data[1]=P.elements[1],E.__data[2]=P.elements[2],E.__data[3]=0,E.__data[4]=P.elements[3],E.__data[5]=P.elements[4],E.__data[6]=P.elements[5],E.__data[7]=0,E.__data[8]=P.elements[6],E.__data[9]=P.elements[7],E.__data[10]=P.elements[8],E.__data[11]=0):(P.toArray(E.__data,N),N+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(b,M,y,A){let T=b.value,C=M+"_"+y;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{let I=A[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function p(b){let M=b.uniforms,y=0,A=16;for(let C=0,I=M.length;C<I;C++){let v=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,E=v.length;_<E;_++){let L=v[_],U=Array.isArray(L.value)?L.value:[L.value];for(let N=0,B=U.length;N<B;N++){let P=U[N],O=x(P),z=y%A,k=z%O.boundary,Y=z+k;y+=k,Y!==0&&A-Y<O.storage&&(y+=A-Y),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=O.storage}}}let T=y%A;return T>0&&(y+=A-T),b.__size=y,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:h,update:c,dispose:m}}var Sl=class{constructor(e={}){let{canvas:t=Ku(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=_n;let T=0,C=0,I=null,v=-1,_=null,E=new Tt,L=new Tt,U=null,N=new Fe(0),B=0,P=t.width,O=t.height,z=1,k=null,Y=null,Z=new Tt(0,0,P,O),fe=new Tt(0,0,P,O),_e=!1,Se=new qr,Ne=!1,J=!1,se=new ft,me=new F,xe=new Tt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function rt(){return I===null?z:1}let D=n;function ae(w,H){return t.getContext(w,H)}try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),D===null){let H="webgl2";if(D=ae(H,w),D===null)throw ae(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let W,ee,q,ne,ie,j,Le,ze,R,S,G,$,oe,Q,De,pe,Ee,Ie,de,we,He,Pe,ge,Ge;function V(){W=new p1(D),W.init(),Pe=new Xx(D,W),ee=new a1(D,W,e,Pe),q=new Hx(D,W),ee.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),ne=new x1(D),ie=new Ix,j=new Wx(D,W,q,ie,ee,Pe,ne),Le=new c1(y),ze=new d1(y),R=new Sm(D),ge=new s1(D,R),S=new m1(D,R,ne,ge),G=new _1(D,S,R,ne),de=new v1(D,ee,j),pe=new l1(ie),$=new Rx(y,Le,ze,W,ee,ge,pe),oe=new Jx(y,ie),Q=new Lx,De=new Ox(W),Ie=new r1(y,Le,ze,q,G,l,h),Ee=new kx(y,G,ee),Ge=new $x(D,ne,ee,q),we=new o1(D,W,ne),He=new g1(D,W,ne),ne.programs=$.programs,y.capabilities=ee,y.extensions=W,y.properties=ie,y.renderLists=Q,y.shadowMap=Ee,y.state=q,y.info=ne}V();let he=new dh(y,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=W.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=W.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(P,O,!1))},this.getSize=function(w){return w.set(P,O)},this.setSize=function(w,H,K=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=w,O=H,t.width=Math.floor(w*z),t.height=Math.floor(H*z),K===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(P*z,O*z).floor()},this.setDrawingBufferSize=function(w,H,K){P=w,O=H,z=K,t.width=Math.floor(w*K),t.height=Math.floor(H*K),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,H,K,te){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,H,K,te),q.viewport(E.copy(Z).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(fe)},this.setScissor=function(w,H,K,te){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,H,K,te),q.scissor(L.copy(fe).multiplyScalar(z).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(w){q.setScissorTest(_e=w)},this.setOpaqueSort=function(w){k=w},this.setTransparentSort=function(w){Y=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,K=!0){let te=0;if(w){let X=!1;if(I!==null){let ue=I.texture.format;X=ue===Wa||ue===Ha||ue===Ga}if(X){let ue=I.texture.type,ce=ue===bn||ue===Zn||ue===ts||ue===ns||ue===Va||ue===ka,Te=Ie.getClearColor(),be=Ie.getClearAlpha(),Ve=Te.r,Je=Te.g,ke=Te.b;ce?(p[0]=Ve,p[1]=Je,p[2]=ke,p[3]=be,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Ve,x[1]=Je,x[2]=ke,x[3]=be,D.clearBufferiv(D.COLOR,0,x))}else te|=D.COLOR_BUFFER_BIT}H&&(te|=D.DEPTH_BUFFER_BIT),K&&(te|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ie.dispose(),Q.dispose(),De.dispose(),ie.dispose(),Le.dispose(),ze.dispose(),G.dispose(),ge.dispose(),Ge.dispose(),$.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ht),he.removeEventListener("sessionend",Gn),Tn.stop()};function Me(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=ne.autoReset,H=Ee.enabled,K=Ee.autoUpdate,te=Ee.needsUpdate,X=Ee.type;V(),ne.autoReset=w,Ee.enabled=H,Ee.autoUpdate=K,Ee.needsUpdate=te,Ee.type=X}function le(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){let H=w.target;H.removeEventListener("dispose",re),Ue(H)}function Ue(w){Ye(w),ie.remove(w)}function Ye(w){let H=ie.get(w).programs;H!==void 0&&(H.forEach(function(K){$.releaseProgram(K)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,K,te,X,ue){H===null&&(H=ye);let ce=X.isMesh&&X.matrixWorld.determinant()<0,Te=We(w,H,K,te,X);q.setMaterial(te,ce);let be=K.index,Ve=1;if(te.wireframe===!0){if(be=S.getWireframeAttribute(K),be===void 0)return;Ve=2}let Je=K.drawRange,ke=K.attributes.position,ot=Je.start*Ve,Be=(Je.start+Je.count)*Ve;ue!==null&&(ot=Math.max(ot,ue.start*Ve),Be=Math.min(Be,(ue.start+ue.count)*Ve)),be!==null?(ot=Math.max(ot,0),Be=Math.min(Be,be.count)):ke!=null&&(ot=Math.max(ot,0),Be=Math.min(Be,ke.count));let et=Be-ot;if(et<0||et===1/0)return;ge.setup(X,te,Te,K,be);let nt,Xe=we;if(be!==null&&(nt=R.get(be),Xe=He,Xe.setIndex(nt)),X.isMesh)te.wireframe===!0?(q.setLineWidth(te.wireframeLinewidth*rt()),Xe.setMode(D.LINES)):Xe.setMode(D.TRIANGLES);else if(X.isLine){let Oe=te.linewidth;Oe===void 0&&(Oe=1),q.setLineWidth(Oe*rt()),X.isLineSegments?Xe.setMode(D.LINES):X.isLineLoop?Xe.setMode(D.LINE_LOOP):Xe.setMode(D.LINE_STRIP)}else X.isPoints?Xe.setMode(D.POINTS):X.isSprite&&Xe.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Xe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))Xe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Oe=X._multiDrawStarts,ut=X._multiDrawCounts,lt=X._multiDrawCount,Wt=be?R.get(be).bytesPerElement:1,Hn=ie.get(te).currentProgram.getUniforms();for(let Xt=0;Xt<lt;Xt++)Hn.setValue(D,"_gl_DrawID",Xt),Xe.render(Oe[Xt]/Wt,ut[Xt])}else if(X.isInstancedMesh)Xe.renderInstances(ot,et,X.count);else if(K.isInstancedBufferGeometry){let Oe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ut=Math.min(K.instanceCount,Oe);Xe.renderInstances(ot,et,ut)}else Xe.render(ot,et)};function Ze(w,H,K){w.transparent===!0&&w.side===xt&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,br(w,H,K),w.side=li,w.needsUpdate=!0,br(w,H,K),w.side=xt):br(w,H,K)}this.compile=function(w,H,K=null){K===null&&(K=w),m=De.get(K),m.init(H),M.push(m),K.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),w!==K&&w.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let te=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ue=X.material;if(ue)if(Array.isArray(ue))for(let ce=0;ce<ue.length;ce++){let Te=ue[ce];Ze(Te,K,X),te.add(Te)}else Ze(ue,K,X),te.add(ue)}),m=M.pop(),te},this.compileAsync=function(w,H,K=null){let te=this.compile(w,H,K);return new Promise(X=>{function ue(){if(te.forEach(function(ce){ie.get(ce).currentProgram.isReady()&&te.delete(ce)}),te.size===0){X(w);return}setTimeout(ue,10)}W.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let st=null;function Zt(w){st&&st(w)}function Ht(){Tn.stop()}function Gn(){Tn.start()}let Tn=new If;Tn.setAnimationLoop(Zt),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(w){st=w,he.setAnimationLoop(w),w===null?Tn.stop():Tn.start()},he.addEventListener("sessionstart",Ht),he.addEventListener("sessionend",Gn),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,H,I),m=De.get(w,M.length),m.init(H),M.push(m),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Se.setFromProjectionMatrix(se,Bn,H.reversedDepth),J=this.localClippingEnabled,Ne=pe.init(this.clippingPlanes,J),g=Q.get(w,b.length),g.init(),b.push(g),he.enabled===!0&&he.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&Xi(ue,H,-1/0,y.sortObjects)}Xi(w,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(k,Y),qe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,qe&&Ie.addToRenderList(g,w),this.info.render.frame++,Ne===!0&&pe.beginShadows();let K=m.state.shadowsArray;Ee.render(K,w,H),Ne===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,X=g.transmissive;if(m.setupLights(),H.isArrayCamera){let ue=H.cameras;if(X.length>0)for(let ce=0,Te=ue.length;ce<Te;ce++){let be=ue[ce];Jl(te,X,w,be)}qe&&Ie.render(w);for(let ce=0,Te=ue.length;ce<Te;ce++){let be=ue[ce];_s(g,w,be,be.viewport)}}else X.length>0&&Jl(te,X,w,H),qe&&Ie.render(w),_s(g,w,H);I!==null&&C===0&&(j.updateMultisampleRenderTarget(I),j.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(y,w,H),ge.resetDefaultState(),v=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],Ne===!0&&pe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Xi(w,H,K,te){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Se.intersectsSprite(w)){te&&xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(se);let ce=G.update(w),Te=w.material;Te.visible&&g.push(w,ce,Te,K,xe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Se.intersectsObject(w))){let ce=G.update(w),Te=w.material;if(te&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),xe.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),xe.copy(ce.boundingSphere.center)),xe.applyMatrix4(w.matrixWorld).applyMatrix4(se)),Array.isArray(Te)){let be=ce.groups;for(let Ve=0,Je=be.length;Ve<Je;Ve++){let ke=be[Ve],ot=Te[ke.materialIndex];ot&&ot.visible&&g.push(w,ce,ot,K,xe.z,ke)}}else Te.visible&&g.push(w,ce,Te,K,xe.z,null)}}let ue=w.children;for(let ce=0,Te=ue.length;ce<Te;ce++)Xi(ue[ce],H,K,te)}function _s(w,H,K,te){let X=w.opaque,ue=w.transmissive,ce=w.transparent;m.setupLightsView(K),Ne===!0&&pe.setGlobalState(y.clippingPlanes,K),te&&q.viewport(E.copy(te)),X.length>0&&Mr(X,H,K),ue.length>0&&Mr(ue,H,K),ce.length>0&&Mr(ce,H,K),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Jl(w,H,K,te){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[te.id]===void 0&&(m.state.transmissionRenderTarget[te.id]=new Nt(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Yt:bn,minFilter:Yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let ue=m.state.transmissionRenderTarget[te.id],ce=te.viewport||E;ue.setSize(ce.z*y.transmissionResolutionScale,ce.w*y.transmissionResolutionScale);let Te=y.getRenderTarget(),be=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(N),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),qe&&Ie.render(K);let Je=y.toneMapping;y.toneMapping=xi;let ke=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),m.setupLightsView(te),Ne===!0&&pe.setGlobalState(y.clippingPlanes,te),Mr(w,K,te),j.updateMultisampleRenderTarget(ue),j.updateRenderTargetMipmap(ue),W.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Be=0,et=H.length;Be<et;Be++){let nt=H[Be],Xe=nt.object,Oe=nt.geometry,ut=nt.material,lt=nt.group;if(ut.side===xt&&Xe.layers.test(te.layers)){let Wt=ut.side;ut.side=an,ut.needsUpdate=!0,Io(Xe,K,te,Oe,ut,lt),ut.side=Wt,ut.needsUpdate=!0,ot=!0}}ot===!0&&(j.updateMultisampleRenderTarget(ue),j.updateRenderTargetMipmap(ue))}y.setRenderTarget(Te,be,Ve),y.setClearColor(N,B),ke!==void 0&&(te.viewport=ke),y.toneMapping=Je}function Mr(w,H,K){let te=H.isScene===!0?H.overrideMaterial:null;for(let X=0,ue=w.length;X<ue;X++){let ce=w[X],Te=ce.object,be=ce.geometry,Ve=ce.group,Je=ce.material;Je.allowOverride===!0&&te!==null&&(Je=te),Te.layers.test(K.layers)&&Io(Te,H,K,be,Je,Ve)}}function Io(w,H,K,te,X,ue){w.onBeforeRender(y,H,K,te,X,ue),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(y,H,K,te,w,ue),X.transparent===!0&&X.side===xt&&X.forceSinglePass===!1?(X.side=an,X.needsUpdate=!0,y.renderBufferDirect(K,H,te,X,w,ue),X.side=li,X.needsUpdate=!0,y.renderBufferDirect(K,H,te,X,w,ue),X.side=xt):y.renderBufferDirect(K,H,te,X,w,ue),w.onAfterRender(y,H,K,te,X,ue)}function br(w,H,K){H.isScene!==!0&&(H=ye);let te=ie.get(w),X=m.state.lights,ue=m.state.shadowsArray,ce=X.state.version,Te=$.getParameters(w,X.state,ue,H,K),be=$.getProgramCacheKey(Te),Ve=te.programs;te.environment=w.isMeshStandardMaterial?H.environment:null,te.fog=H.fog,te.envMap=(w.isMeshStandardMaterial?ze:Le).get(w.envMap||te.environment),te.envMapRotation=te.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",re),Ve=new Map,te.programs=Ve);let Je=Ve.get(be);if(Je!==void 0){if(te.currentProgram===Je&&te.lightsStateVersion===ce)return Po(w,Te),Je}else Te.uniforms=$.getUniforms(w),w.onBeforeCompile(Te,y),Je=$.acquireProgram(Te,be),Ve.set(be,Je),te.uniforms=Te.uniforms;let ke=te.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=pe.uniform),Po(w,Te),te.needsLights=ei(w),te.lightsStateVersion=ce,te.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),te.currentProgram=Je,te.uniformsList=null,Je}function ys(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=as.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Po(w,H){let K=ie.get(w);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function We(w,H,K,te,X){H.isScene!==!0&&(H=ye),j.resetTextureUnits();let ue=H.fog,ce=te.isMeshStandardMaterial?H.environment:null,Te=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hi,be=(te.isMeshStandardMaterial?ze:Le).get(te.envMap||ce),Ve=te.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ke=!!K.morphAttributes.position,ot=!!K.morphAttributes.normal,Be=!!K.morphAttributes.color,et=xi;te.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(et=y.toneMapping);let nt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Xe=nt!==void 0?nt.length:0,Oe=ie.get(te),ut=m.state.lights;if(Ne===!0&&(J===!0||w!==_)){let rn=w===_&&te.id===v;pe.setState(te,w,rn)}let lt=!1;te.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==ut.state.version||Oe.outputColorSpace!==Te||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==be||te.fog===!0&&Oe.fog!==ue||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==pe.numPlanes||Oe.numIntersection!==pe.numIntersection)||Oe.vertexAlphas!==Ve||Oe.vertexTangents!==Je||Oe.morphTargets!==ke||Oe.morphNormals!==ot||Oe.morphColors!==Be||Oe.toneMapping!==et||Oe.morphTargetsCount!==Xe)&&(lt=!0):(lt=!0,Oe.__version=te.version);let Wt=Oe.currentProgram;lt===!0&&(Wt=br(te,H,X));let Hn=!1,Xt=!1,bs=!1,St=Wt.getUniforms(),An=Oe.uniforms;if(q.useProgram(Wt.program)&&(Hn=!0,Xt=!0,bs=!0),te.id!==v&&(v=te.id,Xt=!0),Hn||_!==w){q.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(D,"projectionMatrix",w.projectionMatrix),St.setValue(D,"viewMatrix",w.matrixWorldInverse);let un=St.map.cameraPosition;un!==void 0&&un.setValue(D,me.setFromMatrixPosition(w.matrixWorld)),ee.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&St.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,Xt=!0,bs=!0)}if(X.isSkinnedMesh){St.setOptional(D,X,"bindMatrix"),St.setOptional(D,X,"bindMatrixInverse");let rn=X.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),St.setValue(D,"boneTexture",rn.boneTexture,j))}X.isBatchedMesh&&(St.setOptional(D,X,"batchingTexture"),St.setValue(D,"batchingTexture",X._matricesTexture,j),St.setOptional(D,X,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",X._indirectTexture,j),St.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",X._colorsTexture,j));let En=K.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&de.update(X,K,Wt),(Xt||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,St.setValue(D,"receiveShadow",X.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(An.envMap.value=be,An.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&H.environment!==null&&(An.envMapIntensity.value=H.environmentIntensity),Xt&&(St.setValue(D,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&hn(An,bs),ue&&te.fog===!0&&oe.refreshFogUniforms(An,ue),oe.refreshMaterialUniforms(An,te,z,O,m.state.transmissionRenderTarget[w.id]),as.upload(D,ys(Oe),An,j)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(as.upload(D,ys(Oe),An,j),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&St.setValue(D,"center",X.center),St.setValue(D,"modelViewMatrix",X.modelViewMatrix),St.setValue(D,"normalMatrix",X.normalMatrix),St.setValue(D,"modelMatrix",X.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let rn=te.uniformsGroups;for(let un=0,$l=rn.length;un<$l;un++){let Yi=rn[un];Ge.update(Yi,Wt),Ge.bind(Yi,Wt)}}return Wt}function hn(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function ei(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,H,K){let te=ie.get(w);te.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ie.get(w.texture).__webglTexture=H,ie.get(w.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:K,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let K=ie.get(w);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let Ci=D.createFramebuffer();this.setRenderTarget=function(w,H=0,K=0){I=w,T=H,C=K;let te=!0,X=null,ue=!1,ce=!1;if(w){let be=ie.get(w);if(be.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(D.FRAMEBUFFER,null),te=!1;else if(be.__webglFramebuffer===void 0)j.setupRenderTarget(w);else if(be.__hasExternalTextures)j.rebindTextures(w,ie.get(w.texture).__webglTexture,ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(be.__boundDepthTexture!==ke){if(ke!==null&&ie.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(w)}}let Ve=w.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ce=!0);let Je=ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[H])?X=Je[H][K]:X=Je[H],ue=!0):w.samples>0&&j.useMultisampledRTT(w)===!1?X=ie.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?X=Je[K]:X=Je,E.copy(w.viewport),L.copy(w.scissor),U=w.scissorTest}else E.copy(Z).multiplyScalar(z).floor(),L.copy(fe).multiplyScalar(z).floor(),U=_e;if(K!==0&&(X=Ci),q.bindFramebuffer(D.FRAMEBUFFER,X)&&te&&q.drawBuffers(w,X),q.viewport(E),q.scissor(L),q.setScissorTest(U),ue){let be=ie.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,K)}else if(ce){let be=H;for(let Ve=0;Ve<w.textures.length;Ve++){let Je=ie.get(w.textures[Ve]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ve,Je.__webglTexture,K,be)}}else if(w!==null&&K!==0){let be=ie.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,K)}v=-1},this.readRenderTargetPixels=function(w,H,K,te,X,ue,ce,Te=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(be=be[ce]),be){q.bindFramebuffer(D.FRAMEBUFFER,be);try{let Ve=w.textures[Te],Je=Ve.format,ke=Ve.type;if(!ee.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-te&&K>=0&&K<=w.height-X&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(H,K,te,X,Pe.convert(Je),Pe.convert(ke),ue))}finally{let Ve=I!==null?ie.get(I).__webglFramebuffer:null;q.bindFramebuffer(D.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,H,K,te,X,ue,ce,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(be=be[ce]),be)if(H>=0&&H<=w.width-te&&K>=0&&K<=w.height-X){q.bindFramebuffer(D.FRAMEBUFFER,be);let Ve=w.textures[Te],Je=Ve.format,ke=Ve.type;if(!ee.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(H,K,te,X,Pe.convert(Je),Pe.convert(ke),0);let Be=I!==null?ie.get(I).__webglFramebuffer:null;q.bindFramebuffer(D.FRAMEBUFFER,Be);let et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ju(D,et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.deleteBuffer(ot),D.deleteSync(et),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,K=0){let te=Math.pow(2,-K),X=Math.floor(w.image.width*te),ue=Math.floor(w.image.height*te),ce=H!==null?H.x:0,Te=H!==null?H.y:0;j.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,ce,Te,X,ue),q.unbindTexture()};let Ms=D.createFramebuffer(),qi=D.createFramebuffer();this.copyTextureToTexture=function(w,H,K=null,te=null,X=0,ue=null){ue===null&&(X!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=X,X=0):ue=0);let ce,Te,be,Ve,Je,ke,ot,Be,et,nt=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(K!==null)ce=K.max.x-K.min.x,Te=K.max.y-K.min.y,be=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,Je=K.min.y,ke=K.isBox3?K.min.z:0;else{let En=Math.pow(2,-X);ce=Math.floor(nt.width*En),Te=Math.floor(nt.height*En),w.isDataArrayTexture?be=nt.depth:w.isData3DTexture?be=Math.floor(nt.depth*En):be=1,Ve=0,Je=0,ke=0}te!==null?(ot=te.x,Be=te.y,et=te.z):(ot=0,Be=0,et=0);let Xe=Pe.convert(H.format),Oe=Pe.convert(H.type),ut;H.isData3DTexture?(j.setTexture3D(H,0),ut=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(j.setTexture2DArray(H,0),ut=D.TEXTURE_2D_ARRAY):(j.setTexture2D(H,0),ut=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let lt=D.getParameter(D.UNPACK_ROW_LENGTH),Wt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Hn=D.getParameter(D.UNPACK_SKIP_PIXELS),Xt=D.getParameter(D.UNPACK_SKIP_ROWS),bs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,Je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ke);let St=w.isDataArrayTexture||w.isData3DTexture,An=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let En=ie.get(w),rn=ie.get(H),un=ie.get(En.__renderTarget),$l=ie.get(rn.__renderTarget);q.bindFramebuffer(D.READ_FRAMEBUFFER,un.__webglFramebuffer),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,$l.__webglFramebuffer);for(let Yi=0;Yi<be;Yi++)St&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(w).__webglTexture,X,ke+Yi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(H).__webglTexture,ue,et+Yi)),D.blitFramebuffer(Ve,Je,ce,Te,ot,Be,ce,Te,D.DEPTH_BUFFER_BIT,D.NEAREST);q.bindFramebuffer(D.READ_FRAMEBUFFER,null),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||ie.has(w)){let En=ie.get(w),rn=ie.get(H);q.bindFramebuffer(D.READ_FRAMEBUFFER,Ms),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,qi);for(let un=0;un<be;un++)St?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,En.__webglTexture,X,ke+un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,En.__webglTexture,X),An?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,rn.__webglTexture,ue,et+un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,rn.__webglTexture,ue),X!==0?D.blitFramebuffer(Ve,Je,ce,Te,ot,Be,ce,Te,D.COLOR_BUFFER_BIT,D.NEAREST):An?D.copyTexSubImage3D(ut,ue,ot,Be,et+un,Ve,Je,ce,Te):D.copyTexSubImage2D(ut,ue,ot,Be,Ve,Je,ce,Te);q.bindFramebuffer(D.READ_FRAMEBUFFER,null),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else An?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(ut,ue,ot,Be,et,ce,Te,be,Xe,Oe,nt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(ut,ue,ot,Be,et,ce,Te,be,Xe,nt.data):D.texSubImage3D(ut,ue,ot,Be,et,ce,Te,be,Xe,Oe,nt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,ot,Be,ce,Te,Xe,Oe,nt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,ot,Be,nt.width,nt.height,Xe,nt.data):D.texSubImage2D(D.TEXTURE_2D,ue,ot,Be,ce,Te,Xe,Oe,nt);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Wt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Hn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,bs),ue===0&&H.generateMipmaps&&D.generateMipmap(ut),q.unbindTexture()},this.initRenderTarget=function(w){ie.get(w).__webglFramebuffer===void 0&&j.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?j.setTextureCube(w,0):w.isData3DTexture?j.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?j.setTexture2DArray(w,0):j.setTexture2D(w,0),q.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,q.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var vo=new F;function Pn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),h=Math.PI/4;vo.copy(e),vo[n]=0,vo.normalize();let c=.5*o/(o+a),f=1-vo.angleTo(i)/h;return Math.sign(vo[t])===1?f*c:a/(o+a)+c+c*(1-f)}var Tl=class i extends qt{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new F,c=new F,f=new F(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,l=this.attributes.uv.array,p=d.length/6,x=new F,g=.5/o;for(let m=0,b=0;m<d.length;m+=3,b+=2)switch(h.fromArray(d,m),c.copy(h),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=f.x*Math.sign(h.x)+c.x*s,d[m+1]=f.y*Math.sign(h.y)+c.y*s,d[m+2]=f.z*Math.sign(h.z)+c.z*s,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),l[b+0]=Pn(x,c,"z","y",s,n),l[b+1]=1-Pn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),l[b+0]=1-Pn(x,c,"z","y",s,n),l[b+1]=1-Pn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),l[b+0]=1-Pn(x,c,"x","z",s,e),l[b+1]=Pn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),l[b+0]=1-Pn(x,c,"x","z",s,e),l[b+1]=1-Pn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),l[b+0]=1-Pn(x,c,"x","y",s,e),l[b+1]=1-Pn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),l[b+0]=Pn(x,c,"x","y",s,e),l[b+1]=1-Pn(x,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Vt=Math.PI,nn=2*Vt,mr=F,mh=77,Mt=()=>(mh=Math.imul(mh,1664525)+1013904223>>>0)/4294967296,it=(i,e)=>i+(e-i)*Mt(),yo=[4154420,5667386,7311173,4944200,8231504,3627322],El=class{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.m=new ft,this.q=new Rn,this.e=new dn,this.col=new Fe}put(e,t,n,r,s,o={}){e=e.index?e.toNonIndexed():e,this.e.set(o.rx||0,o.ry||0,o.rz||0,"YXZ"),this.q.setFromEuler(this.e),this.m.compose(new mr(t,n,r),this.q,new mr(o.sx||1,o.sy||1,o.sz||1)),e=e.clone().applyMatrix4(this.m);let a=e.attributes.position.array,h=e.attributes.normal.array;this.col.setHex(s);for(let c=0;c<a.length;c+=3){this.p.push(a[c],a[c+1],a[c+2]),this.n.push(h[c],h[c+1],h[c+2]);let f=o.shade?o.shade(a[c],a[c+1],a[c+2]):1;this.c.push(this.col.r*f,this.col.g*f,this.col.b*f),this.s.push(o.rough??.7,o.glow||0,o.grain||0,o.sway||0)}return this}box(e,t,n,r,s,o,a,h={}){let c=Math.min(h.r??.012,r*.45,s*.45,o*.45);return this.put(c>.004?new Tl(r,s,o,h.seg||1,c):new qt(r,s,o),e,t,n,a,h)}cyl(e,t,n,r,s,o,a={}){return this.put(new In(a.top??r,r,s,a.seg||18,1,!!a.open),e,t,n,o,a)}ball(e,t,n,r,s,o={}){return this.put(new sr(r,o.seg||12,o.rows||8),e,t,n,s,o)}rod(e,t,n,r,s={}){let o=new mr(...e),a=new mr(...t),h=a.clone().sub(o),c=new In(s.r2??n,n,h.length(),s.seg||7,1);return c.applyQuaternion(new Rn().setFromUnitVectors(new mr(0,1,0),h.normalize())),this.put(c,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,r,s)}lathe(e,t,n={}){return this.put(new io(e.map(r=>new ve(...r)),n.seg||28),0,n.y||0,0,t,n)}tube(e,t,n,r={}){return this.put(new ro(new Zr(e.map(s=>new mr(...s)),!!r.closed),r.n||24,t,r.seg||6,!!r.closed),0,0,0,n,r)}leaf(e,t,n,r,s,o,a,h,c={}){let f=Math.cos(o),d=Math.sin(o),u=Math.cos(a),l=Math.sin(a),p=(y,A)=>{let T=Math.abs(y)*s*.32,C=A*r,I=-(c.droop||.25)*A*A*r;return[e+f*y*s+d*(C*u-T*l),t+C*l+T*u+I,n-d*y*s+f*(C*u-T*l)]},x=c.fine?[p(0,0),p(.42,.28),p(.46,.52),p(.2,.8),p(0,1),p(-.2,.8),p(-.46,.52),p(-.42,.28)]:[p(0,0),p(.5,.45),p(0,1),p(-.5,.45)],g=this.col.setHex(h),m=c.k||1,b=[d*-l*.35+(c.nx||0),.85,f*-l*.35+(c.nz||0)],M=Math.hypot(...b);for(let y of c.fine?[[0,1,2],[0,2,3],[0,3,4],[0,4,5],[0,5,6],[0,6,7]]:[[0,1,2],[0,2,3]])for(let A of y){this.p.push(...x[A]),this.n.push(b[0]/M,b[1]/M,b[2]/M);let T=m*(A===(c.fine?4:2)?1.2:A===0?.72:1);this.c.push(g.r*T,g.g*T,g.b*T),this.s.push(.62,0,2,c.sway??.3)}}geometry(){let e=new ct;for(let[t,n,r]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["surf",this.s,4]])e.setAttribute(t,new Ke(n,r));return e}};function Vn(i,e,t,n,r,s,o={}){let a=Math.round((o.n||46)*1.7*r/.35),h=o.tone??Math.floor(Mt()*6);for(let c=0;c<a;c++){let f=Mt()*nn,d=Math.acos(1-Mt()*1.15),u=r*it(.55,1.05),l=Math.sin(f)*Math.sin(d),p=Math.cos(f)*Math.sin(d),x=Math.cos(d);i.leaf(e+l*u,t+s*(.12+.88*Math.max(0,x))*it(.7,1.05),n+p*u,it(.1,.18)*(o.big||1),it(.07,.115)*(o.big||1),f+it(-.6,.6),it(-.1,.9),yo[(h+(c%3?0:1))%6],{k:.62+.55*Math.max(0,x)+Mt()*.12,nx:l*.8,nz:p*.8,sway:.25})}}function Ff(i,e,t,n,r,s,o,a,h){for(let c=0;c<o;c++){let f=Mt()*nn,d=r*it(.6,1.1),u=s*Math.sqrt(Mt())*.35;i.leaf(e+Math.sin(f)*u,t,n+Math.cos(f)*u,d,.021,f,it(.95,1.5),a,{droop:it(.12,.4),k:it(.75,1.15),sway:1})}if(h)for(let c=0;c<o/5;c++){let f=Mt()*nn,d=r*it(1,1.25),u=it(0,.22),l=e+Math.sin(f)*d*u,p=n+Math.cos(f)*d*u;i.rod([e,t,n],[l,t+d,p],.003,11118460,{seg:3,sway:1}),i.ball(l,t+d,p,.016,h,{seg:5,rows:4,sy:4.2,sway:1})}}function _o(i,e,t,n,r,s,o=7){for(let a=0;a<o;a++){let h=Mt()*nn,c=Mt()*.17,f=e+Math.sin(h)*c,d=n+Math.cos(h)*c,u=r*it(.7,1.15),l=s[Math.floor(Mt()*s.length)];i.rod([e+Math.sin(h)*c*.4,t,n+Math.cos(h)*c*.4],[f,t+u,d],.004,5667386,{seg:3,sway:.8});for(let p=0;p<6;p++)i.leaf(f,t+u,d,.052,.04,p*nn/6,.35,l,{k:1.15,droop:.1,sway:.8});i.ball(f,t+u+.008,d,.013,15916170,{seg:5,rows:4,sway:.8})}}function Al(i,e,t,n,r,s,o={}){let a=o.bark||7167824,h=t+r,c=e,f=t,d=n,u=r*.018+.02,l=o.clear??.42;for(let g=1;g<=6;g++){let m=g/6,b=e+Math.sin(m*3+e)*.06*r*m,M=t+r*.84*m,y=n+Math.cos(m*2.4+n)*.05*r*m;i.rod([c,f,d],[b,M,y],u*(1-.8*(m-1/6)),a,{r2:u*(1-.8*m),seg:7,rough:.95}),c=b,f=M,d=y}let p=o.forks||15,x=o.tone??1;for(let g=0;g<p;g++){let m=l+(1-l)*(g+.5)/p,b=g*2.4+Mt()*.5,M=s*Math.sqrt(Math.max(.08,1-Math.pow((m-.66)/.42,2)))*it(.62,.98),y=e+Math.sin(m*2.6+e)*.05*r*m,A=n+Math.cos(m*2.1+n)*.04*r*m,T=y+Math.sin(b)*M,C=A+Math.cos(b)*M,I=t+r*m+M*it(.1,.34);i.rod([y,t+r*m*.84,A],[T,I,C],u*.34,a,{r2:u*.1,seg:5,rough:.95});let v=s*it(.36,.52),_=Math.round((o.leaves||74)*2.1);for(let E=0;E<_;E++){let L=Mt()*nn,U=Math.acos(1-2*Mt()),N=v*Math.cbrt(Mt()),B=Math.sin(L)*Math.sin(U),P=Math.cos(U),O=Math.cos(L)*Math.sin(U),z=T+B*N,k=I+P*N*.72,Y=C+O*N,Z=new mr(z-e,(k-(t+r*.62))*1.1,Y-n).normalize();i.leaf(z,k,Y,it(.17,.28)*(o.leaf||1),it(.12,.19)*(o.leaf||1),L,it(-.7,.6),o.colors?o.colors[Math.floor(Mt()*o.colors.length)]:yo[(x+(E%4===0?1:E%7===0?2:0))%6],{k:.6+.4*(Z.y*.5+.5)+Mt()*.2,nx:Z.x*1.1,nz:Z.z*1.1,sway:.5,fine:E%2===0})}}}function Kx(i){let{wood:e,stone:t,metal:n,accent:r,soft:s,flowers:o}=i,a={grain:1,rough:.56},h={rough:.86,grain:3},c={rough:.38},f={rough:.92,grain:4},d={bench(u){for(let l of[-1,1])u.box(l*.72,.19,0,.22,.38,.46,t,{...h,r:.02});for(let l=0;l<6;l++)u.box(0,.43,-.225+l*.09,2.05,.05,.078,e,a);u.box(0,.355,0,1.3,.018,.05,16769966,{glow:1.5,r:0})},settee(u){for(let l of[-1,1])u.rod([l*.82,0,.2],[l*.82,.42,.18],.02,n,c),u.rod([l*.82,0,-.24],[l*.82,.86,-.34],.02,n,c),u.rod([l*.82,.4,.2],[l*.82,.4,-.27],.018,n,c),u.box(l*.82,.62,-.05,.06,.035,.46,e,a);for(let l=0;l<5;l++)u.box(0,.43,.2-l*.095,1.9,.035,.08,e,a);for(let l=0;l<4;l++)u.box(0,.54+l*.095,-.285-l*.018,1.9,.078,.03,e,{...a,rx:-.17})},curve(u){for(let l=0;l<30;l++){let p=(l+.5)/30*Vt/2-Vt/4,x=2.6;u.box(Math.sin(p)*x,.43,Math.cos(p)*x-2.6,.128,.055,.56,e,{...a,ry:p})}for(let l=0;l<12;l++){let p=(l+.5)/12*Vt/2-Vt/4,x=2.6;u.box(Math.sin(p)*x,.2,Math.cos(p)*x-2.6,.36,.4,.4,t,{...h,ry:p,r:.01})}},terraceSeat(u){for(let l=0;l<5;l++)u.box(0,.03,-.19+l*.095,1.18,.05,.082,e,a)},cushion(u){u.box(0,.12,0,.46,.13,.44,s,{...f,r:.055,seg:3})},pouf(u){u.lathe([[0,0],[.27,0],[.33,.07],[.345,.19],[.31,.33],[.2,.39],[0,.4]],r,f)},lounger(u){u.box(0,.3,.28,.62,.07,1.05,e,a),u.box(0,.52,-.45,.62,.07,.72,e,{...a,rx:.72}),u.box(0,.365,.28,.56,.07,1.02,s,{...f,r:.03,seg:2}),u.box(0,.575,-.415,.56,.07,.68,s,{...f,rx:.72,r:.03,seg:2});for(let l of[-1,1])u.rod([l*.27,0,.7],[l*.27,.28,.7],.018,n,c),u.rod([l*.27,0,-.2],[l*.27,.28,-.2],.018,n,c)},cafe(u){u.cyl(0,.735,0,.4,.03,t,{...h,rough:.4,seg:36}),u.cyl(0,.37,0,.028,.71,n,c),u.cyl(0,.012,0,.24,.024,n,{...c,seg:28}),u.cyl(.1,.8,.06,.035,.09,16447471,{seg:14,top:.042}),u.cyl(-.13,.8,-.08,.035,.09,16447471,{seg:14,top:.042}),u.cyl(0,.79,-.02,.03,.075,r,{seg:12}),Vn(u,0,.82,-.02,.055,.11,{n:60,big:.45});for(let l=0;l<3;l++){let p=l*nn/3+.4,x=Math.sin(p)*.78,g=Math.cos(p)*.78,m=p+Vt,b=Math.cos(m),M=Math.sin(m),y=(C,I)=>[x+b*C+M*I,g-M*C+b*I],A=y(0,0);u.box(A[0],.45,A[1],.42,.035,.4,e,{...a,ry:m,r:.015});let T=y(0,-.21);u.box(T[0],.7,T[1],.42,.2,.025,e,{...a,ry:m,rx:-.12,r:.01});for(let[C,I,v]of[[-.18,.17,.44],[.18,.17,.44],[-.19,-.2,.8],[.19,-.2,.8]]){let _=y(C,I),E=y(C*1.08,I*1.12);u.rod([E[0],0,E[1]],[_[0],v,_[1]],.012,n,c)}}},parasol(u){u.cyl(0,.05,0,.3,.1,t,h),u.cyl(0,1.35,0,.024,2.6,n,c);for(let l=0;l<8;l++){let p=new ct,x=l*nn/8,g=(l+1)*nn/8,m=1.5,b=[[0,2.78,0],[Math.sin(x)*m,2.38,Math.cos(x)*m],[Math.sin(g)*m,2.38,Math.cos(g)*m],[Math.sin(g)*m,2.22,Math.cos(g)*m],[Math.sin(x)*m,2.22,Math.cos(x)*m]],M=[b[0],b[1],b[2],b[1],b[4],b[3],b[1],b[3],b[2]];p.setAttribute("position",new Ke(M.flat(),3)),p.computeVertexNormals(),u.put(p,0,0,0,l%2?16249834:r,{rough:.9}),u.rod([0,2.72,0],[Math.sin(x)*1.48,2.36,Math.cos(x)*1.48],.008,n,c)}u.ball(0,2.3,0,.07,16770740,{glow:2.4})},bollard(u){u.cyl(0,.4,0,.055,.8,n,{...c,seg:16}),u.cyl(0,.84,0,.05,.09,16769708,{glow:3.2,seg:16}),u.cyl(0,.9,0,.062,.025,n,{...c,seg:16})},lamp(u){u.cyl(0,.03,0,.13,.06,n,c),u.cyl(0,1.75,0,.04,3.5,n,{...c,top:.03}),u.rod([0,3.45,0],[0,3.52,.55],.022,n,c),u.cyl(0,3.48,.6,.17,.05,n,{...c,seg:24}),u.cyl(0,3.448,.6,.15,.015,16770226,{glow:4,seg:24})},lantern(u){u.lathe([[0,0],[.13,0],[.15,.05],[.15,.33],[.1,.4],[0,.41]],16771007,{glow:2.1,rough:.5});for(let l=0;l<8;l++)u.rod([Math.sin(l*nn/8)*.155,.01,Math.cos(l*nn/8)*.155],[Math.sin(l*nn/8)*.155,.36,Math.cos(l*nn/8)*.155],.006,n,c);u.tube([[-.1,.4,0],[-.06,.55,0],[.06,.55,0],[.1,.4,0]],.007,n,{n:10})},bikes(u){for(let l=0;l<4;l++){let p=l*.62-.93;if(u.tube([[p+.2,0,-.25],[p+.2,.8,-.25],[p+.2,.86,0],[p+.2,.8,.25],[p+.2,0,.25]],.022,n,{n:20,...c}),l===2)continue;let x=[r,15855592,0,s][l];for(let M of[-.52,.52]){u.put(new pi(.335,.019,6,30),p,.35,M,2435114,{ry:Vt/2}),u.put(new pi(.315,.008,4,24),p,.35,M,13225420,{ry:Vt/2,rough:.3});for(let y=0;y<7;y++){let A=y*Vt/7;u.rod([p,.35+Math.sin(A)*.31,M+Math.cos(A)*.31],[p,.35-Math.sin(A)*.31,M-Math.cos(A)*.31],.0022,13225420,{seg:3})}}let g=[p,.32,-.05],m=[p,.82,.36],b=[p,.78,-.2];for(let[M,y]of[[g,m],[g,b],[b,m],[g,[p,.35,-.52]],[b,[p,.35,-.52]],[m,[p,.35,.52]]])u.rod(M,y,.016,x,c);u.rod([p-.22,.98,.33],[p+.22,.98,.33],.012,2435114),u.rod(m,[p,.98,.33],.012,x,c),u.box(p,.9,-.23,.13,.05,.25,3814190,{r:.02}),u.rod(b,[p,.88,-.22],.012,13225420)}},planter(u){u.box(0,.26,0,1.9,.52,.62,t,{...h,r:.03}),u.box(0,.52,0,1.76,.02,.48,3878693,{r:0,rough:1});for(let l=0;l<6;l++){let p=-.75+l*.3;l%2?Vn(u,p,.5,it(-.08,.08),.25,.42):Ff(u,p,.52,it(-.1,.1),.72,.3,30,9413466,14274470)}for(let l=0;l<5;l++)_o(u,-.7+l*.35,.52,.17,.36,o)},pot(u){u.lathe([[0,0],[.3,0],[.36,.06],[.42,.5],[.44,.56],[.4,.57],[.37,.5],[0,.49]],t,h),u.cyl(0,.5,0,.36,.02,3878693,{rough:1});for(let l=0;l<22;l++){let p=l*2.4,x=l/22;u.leaf(Math.sin(p)*.05,.5,Math.cos(p)*.05,it(.62,.95),it(.15,.22),p,1.35-.95*x,yo[l%6],{droop:.42,sway:.6,k:it(.8,1.1)})}for(let l=0;l<4;l++)Vn(u,Math.sin(l*1.57)*.24,.49,Math.cos(l*1.57)*.24,.14,.18,{n:60,big:.7})},treeBowl(u){u.lathe([[0,0],[1.02,0],[1.1,.05],[1.12,.4],[1.05,.42],[.86,.42],[.84,.34],[0,.34]],t,{...h,seg:44});for(let l=0;l<48;l++){let p=l*nn/48;u.box(Math.sin(p)*.99,.445,Math.cos(p)*.99,.118,.05,.32,e,{...a,ry:p})}u.cyl(0,.36,0,.83,.02,3878693,{rough:1,seg:36});for(let l=0;l<9;l++){let p=l*2.4,x=.34+.32*(l%3/2);Vn(u,Math.sin(p)*x,.35,Math.cos(p)*x,.22,.28,{big:.85})}for(let l=0;l<6;l++)_o(u,Math.sin(l*1.05)*.62,.35,Math.cos(l*1.05)*.62,.3,o,5);Al(u,0,.34,0,4.3,1.75,{tone:1})},streetTree(u){u.box(0,.012,0,1.5,.024,1.5,n,{...c,r:0});for(let l=0;l<9;l++)u.box(-.6+l*.15,.028,0,.09,.012,1.36,7896957,{r:0});u.cyl(0,.03,0,.34,.03,3878693,{rough:1});for(let l=0;l<5;l++)Vn(u,Math.sin(l*1.26)*.2,.03,Math.cos(l*1.26)*.2,.15,.2,{big:.7,n:60});Al(u,0,0,0,6.4,2.35,{forks:19,leaves:84,leaf:1.18,tone:3,clear:.46})},sapling(u){Al(u,0,0,0,3.4,1.2,{forks:11,leaves:64,tone:4});for(let l=0;l<5;l++)Vn(u,Math.sin(l*1.26)*.3,0,Math.cos(l*1.26)*.3,.2,.26,{big:.8})},blossom(u){Al(u,0,0,0,4.1,1.7,{forks:14,leaves:86,leaf:.72,colors:i.blossom||o,bark:5851716});for(let l=0;l<5;l++)Vn(u,Math.sin(l*1.26)*.34,0,Math.cos(l*1.26)*.34,.22,.25,{big:.8})},meadow(u){for(let l=0;l<11;l++){let p=l*2.4,x=.95*Math.sqrt((l+.5)/11);Ff(u,Math.sin(p)*x,0,Math.cos(p)*x,it(.42,.72),.4,20,[9413466,7639115,10660712][l%3],l%2?14471074:0)}for(let l=0;l<9;l++){let p=l*2.4+1,x=.95*Math.sqrt((l+.5)/9);_o(u,Math.sin(p)*x,0,Math.cos(p)*x,it(.32,.55),o,5)}for(let l=0;l<5;l++){let p=l*2.4+.4,x=.85*Math.sqrt((l+.5)/5);Vn(u,Math.sin(p)*x,0,Math.cos(p)*x,.27,.3)}},sedum(u){for(let l=0;l<9;l++){let p=l*2.4,x=.95*Math.sqrt((l+.5)/9);Vn(u,Math.sin(p)*x,-.03,Math.cos(p)*x,it(.28,.42),it(.12,.2),{big:.75,n:44})}for(let l=0;l<4;l++)_o(u,it(-.8,.8),0,it(-.8,.8),.2,o,4)},deck(u){for(let l=0;l<14;l++)u.box(0,.06,-.93+l*.1431,2,.04,.13,e,{...a,r:.004});for(let l of[-.8,0,.8])u.box(l,.02,0,.07,.04,2,n,{r:0})},pergola(u){for(let l of[-2,2])for(let p of[-1.6,1.6])u.box(l,1.35,p,.12,2.7,.12,e,a),u.box(l,.04,p,.22,.08,.22,n,c);for(let l of[-1.6,1.6])u.box(0,2.72,l,4.6,.16,.09,e,a);for(let l=0;l<12;l++)u.box(-2.1+l*.382,2.86,0,.06,.12,3.9,e,a);for(let l=0;l<3;l++){let p=-1.1+l*1.1,x=[];for(let g=0;g<=8;g++)x.push([-2+g*.5,2.62-.2*Math.sin(g/8*Vt),p]);u.tube(x,.006,2500650,{n:24,seg:4});for(let g=1;g<8;g++)u.ball(x[g][0],x[g][1]-.05,p,.036,16769704,{glow:3.6,seg:8,rows:6})}for(let l=0;l<620;l++){let p=l%4,x=it(-2.2,2.2),g=it(-1.9,1.9);Math.sin(x*2.3+g*1.7)+Math.sin(g*3.1)<-.1||u.leaf(x,2.93+Mt()*.14,g,it(.12,.2),it(.09,.14),Mt()*nn,it(-.5,.4),yo[(p+1)%6],{k:it(.75,1.15),sway:.2})}for(let[l,p]of[[-2,-1.6],[2,1.6]])for(let x=0;x<120;x++){let g=Mt()*nn,m=Mt()*2.7;u.leaf(l+Math.sin(g)*.09,m,p+Math.cos(g)*.09,it(.1,.17),it(.08,.12),g,it(-.3,.5),yo[x%6],{k:it(.7,1.1),sway:.15})}},solar(u){for(let l of[-.8,.8])u.rod([l,0,.4],[l,.62,-.4],.02,n,c);u.box(0,.42,0,1.95,.035,1.1,1517628,{rough:.14,rx:.42,r:.004});for(let l=0;l<7;l++)u.box(-.84+l*.28,.4385,0,.006,.004,1.08,8360870,{rx:.42,r:0});u.box(0,.415,0,2,.03,1.15,12896712,{...c,rx:.42,r:.004})},blanket(u){u.box(0,.012,0,1.8,.022,1.5,s,{...f,r:.004});for(let l=0;l<5;l++)u.box(-.72+l*.36,.026,0,.05,.006,1.5,16249834,{r:0});u.box(.4,.1,.3,.34,.16,.24,10976075,{r:.03,rough:.95}),u.tube([[.25,.17,.3],[.3,.32,.3],[.5,.32,.3],[.55,.17,.3]],.01,9134905,{n:12}),u.cyl(-.3,.035,.2,.11,.015,16249834),u.box(-.5,.03,-.4,.2,.03,.14,r)},chess(u){u.box(0,.72,0,.7,.05,.7,t,{...h,rough:.4}),u.box(0,.35,0,.18,.7,.18,t,h);for(let l=0;l<64;l++)(l+(l>>3))%2&&u.box(-.245+l%8*.07,.748,-.245+(l>>3)*.07,.07,.004,.07,3093554,{r:0,rough:.4});for(let l=0;l<16;l++)for(let p of[0,1]){let x=l>>3,g=-.245+l%8*.07,m=p?.245-x*.07:-.245+x*.07;if(Mt()<.22)continue;let b=x?.05:.085;u.cyl(g,.75+b/2,m,.019,b,p?16117730:2830125,{top:.009,seg:10}),u.ball(g,.75+b+.008,m,.014,p?16117730:2830125,{seg:8,rows:6})}for(let l of[-1,1])u.cyl(0,.22,l*.68,.2,.44,t,h),u.cyl(0,.455,l*.68,.21,.035,e,a)},pingpong(u){for(let l of[-1,1]){u.box(0,.74,l*.69,1.525,.045,1.36,r,{rough:.4,r:.006}),u.box(0,.764,l*.69,.018,.004,1.36,16777215,{r:0});for(let p of[-.75,.75])u.box(p,.764,l*.69,.022,.004,1.36,16777215,{r:0});u.box(0,.764,l*1.36,1.525,.004,.022,16777215,{r:0}),u.box(0,.36,l*.78,.9,.7,.1,t,h)}u.box(0,.84,0,1.75,.14,.012,14672865,{r:0,rough:.5});for(let[l,p,x]of[[.4,1.15,.5],[-.35,-1.1,2]])u.cyl(l,.777,p,.078,.014,11680328,{seg:20}),u.box(l+.1*Math.sin(x),.777,p+.1*Math.cos(x),.026,.018,.11,e,{ry:x,r:.004})},swingFrame(u){for(let l of[-1,1])u.rod([l*1.25,0,.65],[l*1.12,2.35,0],.05,e,a),u.rod([l*1.25,0,-.65],[l*1.12,2.35,0],.05,e,a);u.rod([-1.35,2.38,0],[1.35,2.38,0],.055,e,a);for(let l=0;l<9;l++)u.ball(-1+l*.25,2.29,0,.03,16769704,{glow:3,seg:8,rows:6})},swingSeat(u){for(let l of[-1,1])u.rod([l*.78,0,0],[l*.78,-1.86,.22],.012,14273713),u.rod([l*.78,0,0],[l*.78,-1.42,-.3],.012,14273713);for(let l=0;l<5;l++)u.box(0,-1.9,-.2+l*.1,1.66,.035,.085,e,a);for(let l=0;l<4;l++)u.box(0,-1.75+l*.1,-.27-l*.022,1.66,.08,.03,e,{...a,rx:-.2});u.box(-.42,-1.82,.02,.5,.1,.42,s,{...f,r:.045,seg:2}),u.box(.42,-1.82,.02,.5,.1,.42,r,{...f,r:.045,seg:2})},piano(u){u.box(0,.62,-.12,1.5,1.18,.34,r,{rough:.32,r:.015}),u.box(0,.68,.17,1.5,.06,.34,r,{rough:.32});for(let l of[-1,1])u.box(l*.7,.33,.25,.08,.66,.1,r,{rough:.32});u.box(0,1.23,-.12,1.56,.04,.4,r,{rough:.32});for(let l=0;l<35;l++)u.box(-.6+l*.0353,.722,.24,.033,.02,.16,16513263,{r:.002,rough:.3});for(let l=0;l<34;l++)[2,6].includes(l%7)||u.box(-.582+l*.0353,.738,.2,.018,.022,.1,1842205,{r:.002,rough:.3});u.box(0,.93,.07,.7,.24,.015,16447471,{rx:-.2,r:.002}),u.box(0,.48,.72,.7,.09,.32,s,{...f,r:.035,seg:2});for(let l of[-.3,.3])for(let p of[.6,.84])u.rod([l,0,p],[l,.44,p],.016,n,c);for(let l=0;l<4;l++)_o(u,-.6+l*.12,1.25,-.12,.16,o,3)},scope(u){u.cyl(0,.02,0,.17,.04,n,c),u.cyl(0,.6,0,.045,1.2,n,{...c,top:.034}),u.rod([0,1.32,-.24],[0,1.42,.32],.062,r,{...c,r2:.085,seg:16}),u.rod([0,1.305,-.32],[0,1.32,-.24],.03,n,c),u.rod([0,1.18,0],[0,1.36,0],.05,n,c)},firebowl(u){u.lathe([[0,.1],[.36,.1],[.55,.32],[.57,.42],[.5,.41],[.33,.22],[0,.2]],4867907,{rough:.7});for(let l=0;l<3;l++)u.rod([Math.sin(l*2.09)*.3,0,Math.cos(l*2.09)*.3],[Math.sin(l*2.09)*.26,.14,Math.cos(l*2.09)*.26],.02,n,c);for(let l=0;l<14;l++){let p=l*2.4,x=.3*Math.sqrt(l/14);u.ball(Math.sin(p)*x,.34,Math.cos(p)*x,.07,l%3?16753228:7035728,{glow:l%3?1.7:0,seg:7,rows:5})}},jetplate(u){u.cyl(0,.008,0,.1,.016,n,{...c,seg:18}),u.cyl(0,.017,0,.06,.006,13627122,{glow:2.6,seg:18})},library(u){for(let l of[-1,1])u.box(l*.62,.95,0,.05,1.9,.34,e,a);for(let l=0;l<5;l++)u.box(0,.1+l*.42,0,1.2,.035,.32,e,a);u.box(0,.95,-.165,1.24,1.86,.02,r,{r:0}),u.box(0,2,.03,1.5,.05,.56,n,c),u.box(0,1.76,.12,1.1,.012,.02,16769966,{glow:3,r:0});for(let l=0;l<4;l++)for(let p=-.55;p<.53;){let x=it(.022,.05),g=it(.2,.3);Mt()<.9&&u.box(p+x/2,.12+l*.42+g/2,it(-.02,.03),x*.94,g,.2,[r,s,15919833,3493978,11831898,8362623][Math.floor(Mt()*6)],{r:.003,rough:.8}),p+=x}},kiosk(u){u.box(0,1.05,0,.72,2.1,.12,n,{...c,r:.02}),u.box(0,1.28,.063,.6,1.35,.006,15660015,{glow:.9,r:0}),u.box(0,1.75,.068,.44,.09,.004,r,{r:0});for(let l=0;l<7;l++)u.box(-.08+l*7%3*.03,1.55-l*.1,.068,.34-l*5%4*.04,.018,.004,5530207,{r:0});u.box(0,.03,0,.9,.06,.34,t,h)},litStrip(u){u.box(0,0,0,1.15,.016,.018,16769190,{glow:3,r:0})},rug(u){u.box(0,.008,0,3.2,.014,2.3,s,{...f,r:.003});for(let l=0;l<6;l++)u.box(-1.35+l*.54,.0165,0,.13,.004,2.3,l%2?r:16051936,{...f,r:0})},sofa(u){u.box(0,.22,0,2.05,.2,.86,r,{...f,r:.05,seg:2});for(let l of[-.5,.5])u.box(l,.39,.05,.97,.17,.72,s,{...f,r:.06,seg:3});u.box(0,.58,-.36,2.05,.52,.2,r,{...f,r:.07,seg:3,rx:-.08});for(let l of[-1,1])u.box(l*1.02,.42,0,.17,.44,.86,r,{...f,r:.06,seg:2});for(let l of[-.65,.7])u.box(l,.6,-.19,.4,.36,.14,l<0?16051936:o[0],{...f,r:.055,seg:3,rx:-.24,rz:l*.12});for(let l of[-.9,.9])for(let p of[-.32,.32])u.rod([l,0,p],[l,.13,p],.02,e,a)},armchair(u){u.lathe([[0,.2],[.34,.2],[.4,.26],[.4,.4],[.34,.45],[0,.46]],s,f);for(let l=0;l<11;l++){let p=Vt+(l-5)*.235;u.box(Math.sin(p)*.36,.56,Math.cos(p)*.36,.115,.46-Math.abs(l-5)*.026,.1,s,{...f,ry:p,r:.045,seg:2})}for(let l=0;l<4;l++){let p=l*Vt/2+Vt/4;u.rod([Math.sin(p)*.32,0,Math.cos(p)*.32],[Math.sin(p)*.22,.24,Math.cos(p)*.22],.018,e,a)}},lowTable(u){u.cyl(0,.36,0,.45,.035,e,{...a,seg:36});for(let l=0;l<3;l++)u.rod([Math.sin(l*2.09)*.36,0,Math.cos(l*2.09)*.36],[Math.sin(l*2.09)*.2,.35,Math.cos(l*2.09)*.2],.02,e,a);u.box(.12,.395,.08,.24,.03,.17,r,{ry:.3}),u.box(.11,.422,.08,.2,.022,.15,16051936,{ry:.1}),u.cyl(-.16,.43,-.06,.05,.1,16447471,{top:.06}),Vn(u,-.16,.46,-.06,.08,.14,{n:90,big:.5})},floorLamp(u){u.cyl(0,.015,0,.16,.03,n,c),u.cyl(0,.78,0,.012,1.55,n,c),u.lathe([[.17,0],[.23,-.26],[.225,-.26],[.165,0]],16772297,{y:1.68,glow:1.6,rough:.8}),u.ball(0,1.5,0,.05,16771e3,{glow:3})},pendant(u){u.cyl(0,1,0,.005,2,2500650,{seg:5}),u.ball(0,-.16,0,.17,16773330,{glow:2.4,seg:20,rows:14}),u.cyl(0,.03,0,.04,.07,n,c)},highTable(u){u.box(0,1.03,0,1.9,.05,.6,e,a);for(let l of[-.8,.8])u.box(l,.5,0,.05,1,.5,n,c);u.rod([-.8,.25,0],[.8,.25,0],.014,n,c);for(let l=0;l<4;l++){let p=-.6+l%2*1.2,x=l<2?.58:-.58;u.cyl(p,.72,x,.17,.05,s,f),u.cyl(p,.36,x,.018,.7,n,c),u.cyl(p,.012,x,.18,.024,n,c),u.put(new pi(.13,.01,6,18),p,.28,x,n,{rx:Vt/2})}for(let l of[-.4,.35])u.cyl(l,1.1,.1,.035,.09,16447471,{top:.042});u.cyl(0,1.1,-.08,.05,.09,r),Vn(u,0,1.14,-.08,.1,.18,{n:100,big:.6})},umbrellaTable(u){d.cafe(u),d.parasol(u)},picnic(u){u.box(0,.74,0,1.9,.05,.74,e,a);for(let l of[-1,1])u.box(0,.45,l*.68,1.9,.05,.3,e,a),u.rod([l*.7,0,.75],[l*.7,.72,.2],.03,n,c),u.rod([l*.7,0,-.75],[l*.7,.72,-.2],.03,n,c),u.rod([l*.7,.42,-.72],[l*.7,.42,.72],.022,n,c)},bird(u){u.ball(0,.06,0,.045,7170659,{sz:1.7}),u.ball(0,.105,.06,.026,5591629),u.leaf(0,.06,-.06,.1,.05,Vt,.1,4539199),u.leaf(0,.105,.084,.022,.012,0,0,14263361)}};return d}var Nf={bench:"sit",settee:"sit",curve:"sit",lounger:"sit",swingFrame:"swing",piano:"piano",pingpong:"rally",scope:"view",firebowl:"fire",jets:"jets",sofa:"sit",armchair:"sit",picnic:"sit"};var gh={sit:"Sit here",swing:"Push the swing",piano:"Play the piano",rally:"Start a rally",view:"Look out",fire:"Light the fire",jets:"Start the fountain"};function Bf(i,e,t,n=!0){let r=new mn({vertexColors:!0,roughness:.7,side:xt});return t&&(r.clippingPlanes=[t],r.clipShadows=!0),r.customProgramCacheKey=()=>"outfit3"+n,r.onBeforeCompile=s=>{s.uniforms.ofNight=i,s.uniforms.ofWind=e||{value:0},s.vertexShader=`attribute vec4 surf;uniform float ofWind;varying vec4 vSurf;varying vec3 vLoc;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vSurf=surf;vLoc=position;
   ${n?`float ofPh=position.x*1.7+position.z*1.3;
   #ifdef USE_INSTANCING
   ofPh+=instanceMatrix[3].x*.6+instanceMatrix[3].z*.4;
   #endif
   float ofA=surf.w*min(position.y*.03,.12);
   transformed.x+=ofA*sin(ofWind*1.6+ofPh);transformed.z+=ofA*.7*cos(ofWind*1.3+ofPh*1.2);`:""}`),s.fragmentShader=`uniform float ofNight;varying vec4 vSurf;varying vec3 vLoc;
   float ofH(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float ofN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ofH(i),ofH(i+vec2(1,0)),f.x),mix(ofH(i+vec2(0,1)),ofH(i+vec2(1,1)),f.x),f.y);}
  `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float ofG=vSurf.z;
   if(ofG>.5&&ofG<1.5){float g=ofN(vec2(vLoc.x*2.1+vLoc.y*3.,(vLoc.z+vLoc.y)*62.))*.6+ofN(vec2(vLoc.x*5.,(vLoc.z+vLoc.y)*150.))*.4;diffuseColor.rgb*=.8+.4*g;}
   else if(ofG>2.5&&ofG<3.5){float g=ofN((vLoc.xz+vLoc.y*vec2(.7,1.1))*42.)*.6+ofN((vLoc.xz+vLoc.y*.8)*6.)*.4;diffuseColor.rgb*=.91+.17*g;}
   else if(ofG>4.5){vec2 q=vLoc.xz;float g=ofN(q*.7)*.45+ofN(q*4.6)*.3+ofN(q*38.)*.25;diffuseColor.rgb*=.62+.76*g;}
   else if(ofG>3.5){vec2 q=(vLoc.xz+vLoc.y*vec2(.6,1.))*160.;diffuseColor.rgb*=.93+.12*sin(q.x)*sin(q.y);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vSurf.x;").replace("#include <opaque_fragment>",`if(ofG>1.5&&ofG<2.5)outgoingLight+=diffuseColor.rgb*vec3(.17,.2,.09)*(1.-.75*ofNight);
   outgoingLight+=diffuseColor.rgb*vSurf.y*(.16+1.25*ofNight);
   #include <opaque_fragment>`)},r}function Of(i,e,{night:t,wind:n,plane:r,dynamicLayer:s=1,filter:o}={}){let a=new Rt;a.name="Outdoor rooms",i.add(a);let h=Kx(e.palette),c=new Map,f=[],d=Bf(t,n,r),u=Bf(t,n,r,!1),l=new yt,p=new Fe,x=new Set(["planter","pot","treeBowl","streetTree","sapling","blossom","meadow","sedum"]);for(let v of e.items)o&&!o(v)||(c.get(v[0])||c.set(v[0],[]).get(v[0])).push(v);let g=v=>{mh=v.split("").reduce((E,L)=>E*31+L.charCodeAt(0)|0,7)>>>0;let _=new El;return h[v](_),_.geometry()};for(let[v,_]of c){if(!h[v])throw new Error("Unknown piece "+v);let E=new Map;for(let U of _){let N=x.has(v)&&_.length>10?Math.floor(U[1]/24)+","+Math.floor(U[3]/24):"";(E.get(N)||E.set(N,[]).get(N)).push(U)}let L=g(v);for(let U of E.values()){let N=new on(L,d,U.length);N.name="Outdoor / "+v,N.castShadow=v!=="litStrip",N.receiveShadow=!0,U.forEach(([,B,P,O,z=0,k=1],Y)=>{l.position.set(B,P,O),l.rotation.set(0,z,0),l.scale.setScalar(k),l.updateMatrix(),N.setMatrixAt(Y,l.matrix);let Z=x.has(v)?.86+.28*((Math.sin(B*12.9+O*78.2)*43758.5%1+1)%1):1;N.setColorAt(Y,p.setRGB(Z,Z,Z*(x.has(v)?.97:1)))}),N.computeBoundingSphere(),a.add(N)}if(Nf[v])for(let[U,N,B,P,O=0,z=1,k]of _)f.push({kind:Nf[v],piece:U,x:N,y:B,z:P,yaw:O,view:k,h:{piano:1.3,scope:1.5,swingFrame:1.5,firebowl:.6}[U]||.75})}for(let v of e.turf||[]){let _=new Jr;v.pts.forEach(([N,B],P)=>P?_.lineTo(N,-B):_.moveTo(N,-B));for(let N of v.holes||[]){let B=new ir;N.forEach(([P,O],z)=>z?B.lineTo(P,-O):B.moveTo(P,-O)),_.holes.push(B)}let E=new no(_,{depth:v.h||.12,bevelEnabled:!1}),L=new El;L.put(E,0,v.y,0,v.color||7178826,{rx:-Vt/2,rough:.95,grain:v.grain??5});let U=new je(L.geometry(),u);U.name="Outdoor / turf",U.receiveShadow=!0,a.add(U)}let m={bollard:[1.7,.5],lamp:[4.2,.75,.6],lantern:[1.5,.55],pergola:[4.4,.62],floorLamp:[1.9,.28],firebowl:[2.8,.9],litStrip:[.8,.15],umbrellaTable:[0,0],parasol:[0,0],swingFrame:[2.4,.5],kiosk:[1.5,.35],library:[1.3,.35],pendant:[0,0]},b=[...c].flatMap(([v,_])=>m[v]?.[0]?_.map(E=>[E,m[v]]):[]);if(b.length){let v=new vt({transparent:!0,depthWrite:!1,blending:qn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{n:t||{value:0}},vertexShader:"varying vec2 u;varying float a;void main(){u=uv*2.-1.;a=instanceColor.r;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying float a;uniform float n;void main(){float d=length(u);if(d>1.||n<.01)discard;float f=pow(1.-d,2.2);gl_FragColor=vec4(vec3(1.,.68,.36)*f*a*n,1.);}"});r&&(v.clipping=!1);let _=new en(2,2).rotateX(-Vt/2),E=new on(_,v,b.length);E.name="Outdoor / light pools",E.renderOrder=4,b.forEach(([[,L,U,N,B=0,P=1],[O,z,k=0]],Y)=>{l.position.set(L+Math.sin(B)*k,U+.045,N+Math.cos(B)*k),l.rotation.set(0,B,0),l.scale.setScalar(O*P),l.updateMatrix(),E.setMatrixAt(Y,l.matrix),E.setColorAt(Y,p.setRGB(z,z,z))}),E.castShadow=E.receiveShadow=!1,a.add(E)}let M=new Rt;a.add(M);let y=[];for(let v of c.get("swingFrame")||[]){let _=new je(g("swingSeat"),u);_.position.set(v[1],v[2]+2.36*(v[5]||1),v[3]),_.rotation.y=v[4]||0,_.rotation.order="YXZ",_.receiveShadow=!0,M.add(_);let E=f.find(L=>L.piece==="swingFrame"&&L.x===v[1]&&L.z===v[3]);E.run=L=>{let U=Math.exp(-L*.16);return _.rotation.x=.42*U*Math.sin(L*2.05),U>.02}}for(let v of f.filter(_=>_.piece==="pingpong")){let _=new je(new sr(.026,12,8),new mn({color:16777215,emissive:8947848}));_.position.set(v.x,v.y+.79,v.z+.3),M.add(_);let E=Math.cos(v.yaw),L=Math.sin(v.yaw);v.run=U=>{let B=Math.floor(U/.62),P=U/.62-B,O=B%2?-1:1,z=O*(1.5-3*P),k=.45*Math.sin(B*2.3)*(1-P)+.45*Math.sin(B*2.3+2.3)*P,Y=P<.72?P/.72:(P-.72)/.28,Z=.79+(P<.72?.62*(1-Y*Y)*(.55+Y):.36*Y*(1.6-Y));return _.position.set(v.x+E*k+L*z,v.y+Z,v.z-L*k+E*z),U>16?(_.position.set(v.x+L*.3,v.y+.79,v.z+E*.3),!1):!0}}for(let v of f.filter(_=>_.piece==="firebowl")){let _=new je(new Ys(.24,.75,16,8,!0),new vt({transparent:!0,depthWrite:!1,side:xt,blending:qn,uniforms:{t:{value:0},a:{value:0}},vertexShader:"varying vec2 u;uniform float t;void main(){u=uv;vec3 p=position;p.x+=.06*uv.y*sin(t*7.+uv.y*6.);p.z+=.05*uv.y*cos(t*6.+uv.y*5.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;uniform float t,a;void main(){float n=.5+.5*sin(u.x*38.+t*4.)*sin(u.y*9.-t*9.);float k=(1.-u.y)*(.35+.65*n);gl_FragColor=vec4(mix(vec3(1.,.28,.05),vec3(1.,.8,.35),1.-u.y),k*a);}"}));_.position.set(v.x,v.y+.72,v.z),_.visible=!1,M.add(_),v.toggle=!0,v.run=E=>(_.visible=!0,_.material.uniforms.t.value=E,_.material.uniforms.a.value=v.off?Math.max(0,1-(E-v.off)*1.5):Math.min(1,E*1.4),v.off&&E-v.off>.8?(_.visible=!1,v.off=0,!1):!0)}for(let v of e.fountains||[]){let _=v.jets.length,E=26,L=new sr(.035,6,5),U=new on(L,new mn({color:15398906,emissive:6260884,roughness:.15,transparent:!0,opacity:.62,depthWrite:!1}),_*E);U.frustumCulled=!1,U.visible=!1,M.add(U);let N={kind:"jets",piece:"jets",x:v.x,y:v.y,z:v.z,yaw:0,h:.9,toggle:!0};f.push(N),N.run=B=>{U.visible=!0;let P=N.off?Math.max(0,1-(B-N.off)*.9):1,O=0;for(let[z,k,Y,Z]of v.jets){let fe=Z*P*Math.min(1,B*.8)*(.62+.38*Math.sin(B*1.25+z*.8+Y*.55)),_e=Math.sqrt(2*9.81*Math.max(.02,fe)),Se=2*_e/9.81;for(let Ne=0;Ne<E;Ne++){let J=(B/Se+Ne/E)%1,se=J*Se,me=_e*se-4.905*se*se,xe=.05+.12*J*J*Math.sqrt(fe);l.position.set(z+Math.sin(Ne*2.4+z)*xe,k+Math.max(.02,me),Y+Math.cos(Ne*2.4+Y)*xe),l.rotation.set(0,0,0);let ye=fe<.04?0:.75+J*.7;l.scale.set(ye,ye*(1.9-1.1*Math.sin(J*Vt)),ye),l.updateMatrix(),U.setMatrixAt(O++,l.matrix)}}return U.instanceMatrix.needsUpdate=!0,N.off&&B-N.off>1.2?(U.visible=!1,N.off=0,!1):!0}}M.traverse(v=>v.layers.set(s));let A=new Map,T=0;function C(v){if(v.run){if(v.toggle&&A.has(v)){v.off||(v.off=T-A.get(v));return}v.off=0,A.set(v,T)}}function I(v){T=v;for(let[_,E]of A)_.run(Math.max(0,v-E))||A.delete(_);return A.size>0}return{group:a,moving:M,spots:f,start:C,update:I,running:A,items:e.items.filter(v=>!o||o(v))}}var _i;function jx(){_i??=new(window.AudioContext||window.webkitAudioContext),_i.resume?.();let i=[0,2,4,7,9,12,14,16,19],e=_i.createGain();e.gain.value=.16,e.connect(_i.destination);let t=_i.currentTime+.05,n=2+Math.floor(Math.random()*3);for(let r=0;r<14;r++){n=Math.max(0,Math.min(8,n+[-2,-1,1,1,2][Math.floor(Math.random()*5)]));let s=261.63*2**((r===13?0:i[n])/12);for(let[o,a]of[[1,1],[2,.32],[3,.12],[4,.05]]){let h=_i.createOscillator(),c=_i.createGain();h.frequency.value=s*o,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a*.5,t+.008),c.gain.exponentialRampToValueAtTime(4e-4,t+1.7/o),h.connect(c).connect(e),h.start(t),h.stop(t+1.8)}if(r%4===0){let o=_i.createOscillator(),a=_i.createGain();o.frequency.value=130.81*2**([0,-3,-5,-5][r/4%4]/12),a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.35,t+.01),a.gain.exponentialRampToValueAtTime(4e-4,t+2.2),o.connect(a).connect(e),o.start(t),o.stop(t+2.3)}t+=r%4===3?.46:.23}}function zf({stand:i,kit:e,host:t=document.body,canvas:n,camera:r,range:s,sit:o,look:a,wake:h,enabled:c=()=>!0,max:f=7}){let d=document.createElement("style");d.textContent=`.of-spots{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:3}
 .of-spot{position:absolute;left:0;top:0;width:36px;height:36px;margin:-18px;padding:0;border:0;background:none;pointer-events:auto;cursor:pointer;opacity:.9;transition:opacity .2s;touch-action:manipulation}
 .of-spot::before{content:"";position:absolute;inset:12px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px #fff5,0 1px 5px #0006;transition:transform .2s}
 .of-spot:is(:hover,:focus-visible)::before{transform:scale(1.35)}
 .of-spot span{position:absolute;left:32px;top:50%;transform:translateY(-50%);white-space:nowrap;font:500 13px/1 Helvetica,Arial,sans-serif;letter-spacing:-.01em;color:#141413;background:#fffffff0;padding:7px 9px;opacity:0;pointer-events:none;transition:opacity .15s}
 .of-spot:is(:hover,:focus-visible) span{opacity:1}
 .of-up{position:absolute;left:50%;bottom:104px;transform:translateX(-50%);pointer-events:auto;border:0;background:#fffffff0;color:#141413;font:500 14px/1 Helvetica,Arial,sans-serif;padding:13px 18px;cursor:pointer}.of-up[hidden]{display:none}
 .of-spot[hidden]{display:none}@media(prefers-reduced-motion:reduce){.of-spot,.of-spot *{transition:none}}`,document.head.append(d);let u=document.createElement("div");u.className="of-spots",t.append(u);let l=Array.from({length:f},()=>{let y=document.createElement("button");return y.type="button",y.className="of-spot",y.hidden=!0,y.innerHTML="<span></span>",y.onclick=()=>b(y.spot),u.append(y),y}),p=document.createElement("button");p.type="button",p.className="of-up",p.textContent="Stand up",p.hidden=!0,u.append(p),p.onclick=()=>{p.hidden=!0,i?.(),h?.()};let x=new F,g=new F,m=new F;function b(y){y&&(y.kind==="sit"?(o?.(y),p.textContent="Stand up",p.hidden=!i):y.kind==="view"?(a?.(y),p.textContent="Step back",p.hidden=!i):(y.kind==="piano"&&jx(),e.start(y)),h?.())}function M(){let y=r(),A=c()&&y,T=A?s():0,C=[];if(A&&T>0){y.getWorldPosition(g),y.getWorldDirection(m);for(let _ of e.spots){x.set(_.x,_.y+_.h,_.z);let E=T.center?x.distanceTo(T.center):x.distanceTo(g);if(E>(T.radius??T)||x.clone().sub(g).dot(m)<.6)continue;x.project(y);let L=(x.x*.5+.5)*n.clientWidth,U=(.5-x.y*.5)*n.clientHeight;L<24||U<70||L>n.clientWidth-24||U>n.clientHeight-46||C.push([E+(_.kind==="sit"?6:0),_,L,U])}C.sort((_,E)=>_[0]-E[0]);let v=[];for(let _ of C){if(v.length>=f)break;v.every(E=>Math.hypot(E[2]-_[2],E[3]-_[3])>46)&&v.push(_)}C=v}let I=l.filter(v=>!C.some(_=>_[1]===v.spot));for(let v of C){let _=l.find(E=>E.spot===v[1]&&!E.hidden)||I.shift();_&&(_.spot!==v[1]&&(_.spot=v[1],_.firstChild.textContent=gh[v[1].kind],_.setAttribute("aria-label",gh[v[1].kind])),_.hidden=!1,_.style.transform=`translate(${v[2].toFixed(1)}px,${v[3].toFixed(1)}px)`)}for(let v of I)v.hidden||(v.hidden=!0,v.spot=null)}return{update:M,fire:b,rise(){p.hidden=!0}}}function Vf(i,e){let t=i.geometry,n=i.material,r=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),c=>c.charCodeAt(0)),s=Float32Array.from(new Int32Array(r.buffer),c=>c*.001);t.setAttribute("uv",new mt(s,2));let o=t.attributes.position.array,a=new Float32Array(s.length*2),h=new Float32Array(s.length*2);for(let c=0;c<s.length;c+=8){let f=c*1.5,d=s[c+2]-s[c],u=(o[f+3]-o[f])/d,l=(o[f+5]-o[f+2])/d;for(let p=0;p<4;p++)a.set([s[c],s[c+2],s[c+1],s[c+7]],(c/2+p)*4),h.set([u,l,(s[c+3]-s[c+1])/d,(s[c+5]-s[c+7])/d],(c/2+p)*4)}t.setAttribute("panelLimits",new mt(a,4)),t.setAttribute("panelAxes",new mt(h,4)),n.customProgramCacheKey=()=>"catasta-perforated-pink",n.onBeforeCompile=c=>{let f=`varying vec2 punchUV; varying vec4 limitsP,axesP;
`;c.vertexShader=f+`attribute vec4 panelLimits,panelAxes;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
punchUV=uv;limitsP=panelLimits;axesP=panelAxes;`),c.fragmentShader=f+c.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   // Triangular centres, 28 mm holes at 42 mm pitch. Filter to the actual
   // fraction of metal when a pixel begins to span a complete repeat.
   vec2 cell=punchUV/.042;
   vec2 df=fwidth(cell);
   float px=max(.0001,max(df.x,df.y));
   cell.y/=.8660254;
   cell.x+=.5*mod(floor(cell.y),2.);
   vec2 radial=(fract(cell)-.5)*vec2(1.,.8660254);
   float d=length(radial)-.33333;
   float resolve=1.-smoothstep(.22,.69,px);
   // Test the centre, so an entire punch is skipped at a folded edge.
   vec2 centre=punchUV-radial*.042;
   vec2 bounds=limitsP.zw+axesP.zw*(centre.x-limitsP.x);
   float margin=min(min(centre.x-limitsP.x,limitsP.y-centre.x)-.038,
       min(centre.y-bounds.x,bounds.y-centre.y)-.049);
   float cutAllowed=mix(1.,smoothstep(-px*.021,px*.021,margin),resolve);
   // A short, shaded bore through the 2 mm sheet. The visible aperture
   // narrows at oblique angles, including along the gallery at eye level.
   vec3 eyeP=normalize(vViewPosition)*mat3(viewMatrix);
   if(isOrthographic)eyeP=vec3(0.,0.,1.)*mat3(viewMatrix);
   vec2 dirP=vec2(dot(eyeP.xz,axesP.xy),eyeP.y);
   vec2 offsetP=.04762*dirP/max(.075,abs(dot(eyeP.xz,vec2(axesP.y,-axesP.x))));
   float edgeP=length(radial-offsetP)-.33333;
   float aaP=px*.52;
   float shellP=smoothstep(-aaP,aaP,d);
   float boreP=smoothstep(-aaP,aaP,edgeP);
   float averageP=min(1.,.59694+.746*length(offsetP));
   float coverage=mix(1.,mix(averageP,mix(boreP,1.,shellP),resolve),cutAllowed);
   if(coverage<.004)discard;
   diffuseColor.a*=coverage;
   // Glint along the lower lip of each cut and shade the upper return.
   float rim=(1.-smoothstep(.009,.045+px*.46,abs(d)))*resolve/(1.+4.*px);
   float insideP=resolve*boreP*(1.-shellP);
   diffuseColor.rgb*=1.+cutAllowed*(rim*(-.21-1.92*radial.y+.48*radial.x)
       +insideP*(-.34-1.68*radial.y+.33*radial.x));
  `)}}function kf(i,e){if(!i)return()=>{};let t=i.geometry,n=t.attributes.position.array,r=t.index,s=i.material;s.transparent=!0,s.depthWrite=!1,s.forceSinglePass=!0,e&&i.layers.set(1),i.renderOrder=5;let o=n.length/12,a=new Float32Array(o),h=new Float32Array(o*3),c=Array.from({length:o},(l,p)=>p);for(let l=0;l<o;l++)for(let p=0;p<3;p++){let x=12*l+p;h[l*3+p]=.25*(n[x]+n[x+3]+n[x+6]+n[x+9])}r.setUsage(go);let f=0,d=0,u=0;return l=>{let p=l.matrixWorld.elements;if(Math.abs(f-p[8])+Math.abs(d-p[9])+Math.abs(u-p[10])<1e-4)return;f=p[8],d=p[9],u=p[10];for(let m=0;m<o;m++)a[m]=f*h[m*3]+d*h[m*3+1]+u*h[m*3+2];c.sort((m,b)=>a[m]-a[b]);let x=r.array,g=0;for(let m=0;m<o;m++){let b=c[m]*4,M=b*3;n[M+4]!==n[M+7]&&(x[g++]=b,x[g++]=b+1,x[g++]=b+2),n[M+1]!==n[M+10]&&(x[g++]=b,x[g++]=b+2,x[g++]=b+3)}r.needsUpdate=!0}}var Qx=new Set(["Tile","Terrace","Quartz","Court","Platform","Tread"]),e2=new Set(["Screen","RailFrame","Balustrade","Coping","Mandarin","Door","Lagoon","VanSpice","VanHoney","VanSage"]),t2=new Set(["Bridge","Support","Steel","Aluminum","Shade","Reveal","Chrome"]);function Gf(i,e){let t=Qx.has(i),n=i==="Glass"||i==="Frost";if(t&&(e.roughness=i==="Tread"?.56:i==="Quartz"?.39:.455,e.userData.finish="marble",i==="Terrace"&&e.color.setHex(14802646),i==="Tile"&&e.color.setHex(14802647)),e2.has(i)&&(e.roughness=i==="Coping"?.265:.393,e.metalness=.225,e.envMapIntensity=1.55),t2.has(i)&&(e.roughness=i==="Chrome"?.235:.375,e.metalness=i==="Steel"||i==="Chrome"?.51:.21,e.envMapIntensity=1.66),(i==="Oak"||i==="Ash"||i==="Deck"||i==="Bench")&&(e.roughness=i==="Deck"?.51:.41,e.userData.finish="wood",i==="Deck"&&e.color.setHex(12227182),i==="Oak"&&e.color.setHex(12026971)),i==="Enamel"&&(e.color.setHex(16119542),e.envMapIntensity=1.44,e.roughness=.356,e.metalness=.248),n&&(e.color.setHex(i==="Glass"?9810365:13227736),e.roughness=i==="Glass"?.106:.32,e.metalness=.19,e.opacity=i==="Glass"?.215:.435,e.envMapIntensity=2.46),!t&&!n)return;let r=e.onBeforeCompile,s=e.customProgramCacheKey();e.customProgramCacheKey=()=>s+"-surface-"+i,e.onBeforeCompile=(o,a)=>{if(r.call(e,o,a),t){let h=i!=="Tile"&&i!=="Tread";o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec3 posTile=cameraPosition-vViewPosition*mat3(viewMatrix);
    vec3 nTile=normal*mat3(viewMatrix);
    vec2 stTile=posTile.xz/vec2(1.44,.72);
    vec2 foot=max(fwidth(stTile),vec2(.00001));
    vec2 delta=abs(fract(stTile+.5)-.5);
    vec2 seam=(1.-smoothstep(vec2(.0007,.0014),vec2(.0016,.0032)+foot*.66,delta))
              *min(vec2(1.),vec2(.0035,.006)/foot);
    float pattern=fract(52.982*fract(dot(floor(stTile),vec2(.06711,.005839))));
    float mottling=(pattern-.5)*(1.-smoothstep(.05,.39,foot.y));
    float grout=${h?"max(seam.x,seam.y)":"0."};
    diffuseColor.rgb*=1.+max(0.,nTile.y)*(.041*mottling-.19*grout);
    roughnessFactor+=max(0.,nTile.y)*(.044*mottling+.15*grout);
   `)}n&&(o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 viewToEye=normalize(vViewPosition);
    if(isOrthographic)viewToEye=vec3(0.,0.,1.);
    float glancing=pow(1.-abs(dot(viewToEye,normal)),3.);
    vec3 skyR=reflect(-viewToEye,normal)*mat3(viewMatrix);
    vec3 sheen=photoGlass(skyR,${i==="Glass"?".088":".36"});
    float glint=(1.-.87*nightLight);
    outgoingLight=mix(outgoingLight,sheen*vec3(.74,.855,.947),glint*(.335+.47*glancing));
    diffuseColor.a+=glancing*.45+.045*(1.-nightLight);
    #include <opaque_fragment>
   `))}}function Hf(i){i.fragmentShader=i.fragmentShader.replace("1.9),0.230)","1.9),0.119)").replace("dot(bumpG,normal))*0.076","dot(bumpG,normal))*0.034").replace("(grit.b-.61)*.30","(grit.b-.61)*.145")}var yi={entry:[[-18.7367,-1.1752,20.55,.5835,-.8121],[-10.9615,-7.747,24.208,1,-0],[-10.9615,18.776,24.208,1,-0],[-10.9615,23.437,24.208,1,-0],[-10.9615,.094,27.865,1,-0],[-10.9615,4.792,27.865,1,-0],[-10.9615,18.776,27.865,1,-0],[-10.9615,23.437,27.865,1,-0],[-8.2662,3.1616,13.235,.814,.5809],[-7.7504,6.7167,20.55,.5835,-.8121],[-5.5565,-.6315,9.577,.8137,.5812],[-5.5565,-.6315,13.235,.8137,.5812],[-3.9644,9.4357,13.235,.5835,-.8121],[-3.9644,9.4357,20.55,.5835,-.8121],[-2.8464,-4.4243,9.577,.8136,.5815],[-2.8543,-1.8474,24.208,-.8123,-.5833],[-2.8543,-1.8474,27.865,-.8123,-.5833],[-.795,-3.8565,20.55,-0,1],[2.5735,-12.0095,13.235,.8137,.5812],[3.866,-3.8565,20.55,-0,1],[5.3045,-15.8335,13.235,.8137,.5812],[5.0637,-12.8706,27.865,-.8121,-.5835],[7.0223,17.3278,13.235,.5835,-.8121],[7.022,17.3278,20.55,.5838,-.8119],[7.7831,-16.6563,24.208,-.8128,-.5825],[7.7831,-16.6563,27.865,-.8128,-.5825],[8.5275,-3.8565,16.892,-0,1],[10.808,20.0468,13.235,.5838,-.8119],[10.808,20.0468,20.55,.5838,-.8119],[11.1285,4.2005,9.577,-1,0],[11.1285,-10.938,13.235,-1,0],[11.1285,.416,13.235,-1,0],[11.1285,4.2005,13.235,-1,0],[17.8505,-3.8565,20.55,-0,1],[-11.536,3.9968,20.55,.5838,-.8119],[-10.9756,6.9544,13.235,.814,.5809],[-10.9615,-4.531,24.208,1,-0],[-10.9615,-7.747,27.865,1,-0],[-10.9615,9.453,27.865,1,-0],[-8.2662,3.1616,9.577,.814,.5809],[-7.7504,6.7167,16.892,.5835,-.8121],[-5.4565,-3.8565,20.55,-0,1],[-.1155,-8.2465,13.235,.8137,.5812],[2.3447,-9.0846,27.865,-.8121,-.5835],[2.5953,-7.777,5.92,-.5796,.8149],[3.2363,14.6078,13.235,.5835,-.8121],[3.2363,14.6078,20.55,.5835,-.8121],[3.866,-3.8565,16.892,-0,1],[11.1285,-7.153,13.235,-1,0],[13.225,-3.8565,20.55,-0,1],[13.2222,-24.2282,24.208,-.8127,-.5828],[13.2222,-24.2282,27.865,-.8127,-.5828],[-15.322,1.2778,20.55,.5838,-.8119],[-13.6856,10.7475,13.235,.8136,.5815],[-10.9615,.094,24.208,1,-0],[-10.9615,-4.531,27.865,1,-0],[-10.9615,14.1145,27.865,1,-0],[-2.8464,-4.4243,13.235,.8136,.5815],[-.795,-3.8565,16.892,-0,1],[-.5497,11.8888,13.235,.5835,-.8121],[-.5497,11.8888,20.55,.5835,-.8121],[-.1155,-8.2465,9.577,.8137,.5812],[-.3962,-5.2693,27.865,-.8121,-.5835],[7.9935,-19.5965,13.235,.8137,.5812],[8.5275,-3.8565,20.55,-0,1],[10.5028,-20.4423,24.208,-.8121,-.5835],[10.5028,-20.4423,27.865,-.8121,-.5835],[11.1285,.416,9.577,-1,0],[11.1285,-3.3685,13.235,-1,0]],desk:[[-10,.78,23],[-6,.78,23],[-1.2,.78,17.8],[-1.2,.78,21.1],[1,.78,-14.7],[1.95,.78,17.8],[1.95,.78,21.1],[5,.78,-14.7],[10,.78,-14.7],[15,.78,-14.7],[18.5,.78,-15.3],[19.51,1.719,10.45],[22.22,.78,11.37],[22.77,2.024,-.015],[23.41,.78,20.63],[24,.78,25.5],[24,.78,28.3],[26,15.426,-10.37],[26,15.426,-6.67],[26,19.084,-10.37],[26,19.084,-6.67],[26,22.742,-10.37],[26,22.742,-6.67],[26.093,.78,11.24],[26.96,.78,20.88],[27.21,1.719,1.88],[27.21,1.719,5.69],[27.3,.78,25.5]],reveal:[[3.1069,-7.0926,-2.9961,-11.4398,3.3528],[-16.545,16.13,-23.162,16.13,3.3528],[-23.162,19.464,-16.545,19.464,3.3528],[-29.432,2.979,-29.432,28.268,7.0104],[8.559,-2.8682,8.559,16.574,7.0104],[-27.29,25.96,-27.29,6.586,7.0104],[.4396,-8.5747,-9.9513,5.9694,7.0104],[-7.1447,5.9694,2.2999,-7.2499,7.0104],[29.233,-28.604,15.0904,-28.604,7.0104],[16.2476,-26.296,26.316,-26.296,7.0104],[-20.0941,2.639,-29.092,2.639,7.0104],[-29.092,28.608,-20.2944,28.608,7.0104],[14.5527,-28.3274,9.726,-21.5719,7.0104],[11.5855,-20.2465,15.71,-26.0194,7.0104],[10.867,5.688,10.867,-1.2243,7.0104],[8.8079,-20.2871,-17.013,15.8534,10.668],[8.559,-15.6704,8.559,14.9284,10.668],[-6.0109,4.3835,8.3614,-15.7337,10.668],[-5.0315,8.347,12.4082,20.8743,10.668],[10.867,5.688,10.867,-13.14,10.668],[8.2829,15.07,-5.9325,4.8586,10.668],[26.316,-18.241,11.0228,-18.241,10.668],[-23.162,19.464,-13.7758,19.464,10.668],[20.343,-16.336,29.233,-16.336,10.668],[11.207,-13.48,19.663,-13.48,10.668],[-17.5506,16.13,-23.162,16.13,10.668],[10.867,16.5858,10.867,11.984,10.668],[-9.1292,5.4042,12.2842,20.7853,14.3256],[-29.432,2.7281,-29.432,28.268,14.3256],[-18.8757,-12.3095,-29.2337,2.112,14.3256],[6.4835,13.7773,-7.7875,3.5263,14.3256],[29.573,-1.628,29.573,-19.12,14.3256],[10.527,-3.596,-2.7776,-3.596,14.3256],[24.409,-25.5817,24.409,-13.08,14.3256],[20.751,-12.4,20.751,-1.628,14.3256],[-27.124,25.96,-27.124,15.653,14.3256],[-27.645,3.8555,-22.275,-3.6203,14.3256],[-17.2582,-.8532,-12.3855,-7.648,14.3256],[-20.8601,9.1474,-27.5672,4.33,14.3256],[-29.092,28.608,-20.924,28.608,14.3256],[29.233,-19.46,26.256,-19.46,14.3256],[13.6305,18.9112,11.5978,17.4508,14.3256],[-21.8005,-3.698,12.2842,20.7853,17.9832],[20.411,-3.596,-7.312,-3.596,17.9832],[29.573,-1.628,29.573,-19.12,17.9832],[-29.432,2.7281,-29.432,19.124,17.9832],[-3.9905,6.2533,-14.2132,-1.0896,17.9832],[-22.8036,-6.8405,-29.2337,2.112,17.9832],[-27.124,15.79,-27.124,4.9879,17.9832],[-27.6452,3.8557,-22.275,-3.6202,17.9832],[20.751,-12.4,20.751,-3.936,17.9832],[-29.092,19.464,-20.924,19.464,17.9832],[6.4836,13.7773,1.1238,9.9268,17.9832],[26.656,-19.12,26.656,-13.08,17.9832],[-20.924,16.13,-26.784,16.13,17.9832],[-17.9783,-3.7943,-22.3291,-6.9184,17.9832],[26.316,-12.74,21.091,-12.74,17.9832],[-13.304,-3.596,-17.3621,-3.596,17.9832],[13.6305,18.9112,11.5978,17.4508,17.9832],[29.573,-1.628,29.573,-28.264,21.6408],[-29.432,2.728,-29.432,28.268,21.6408],[-29.092,28.608,-8.732,28.608,21.6408],[13.0034,-28.3279,2.4267,-13.6031,21.6408],[-18.7812,-12.4637,-29.2339,2.1117,21.6408],[29.233,-28.604,13.5418,-28.604,21.6408],[5.2686,-13.6031,14.1879,-26.0199,21.6408],[-10.7,-8.933,-10.7,4.1232,21.6408],[-24.242,24.74,-24.242,12.873,21.6408],[-27.645,3.8555,-20.7824,-5.698,21.6408],[14.7262,-26.296,26.316,-26.296,21.6408],[-8.392,28.268,-8.392,18.2558,21.6408],[20.411,-3.596,10.5898,-3.596,21.6408],[-8.732,-12.74,-18.243,-12.74,21.6408],[-10.7,16.5983,-10.7,25.96,21.6408],[-11.04,26.3,-20.244,26.3,21.6408],[-20.244,-9.273,-11.04,-9.273,21.6408],[20.751,-12.4,20.751,-3.936,21.6408],[-8.392,-3.936,-8.392,-12.4,21.6408],[-20.8601,9.1474,-27.5672,4.33,21.6408],[-2.2603,-3.596,-8.052,-3.596,21.6408],[28.144,-15.596,24.749,-15.596,21.6408],[24.069,-12.74,21.091,-12.74,21.6408],[-10.7,-9.717,-10.7,25.96,25.2984],[-3.2743,-1.7105,14.1879,-26.0199,25.2984],[-8.392,28.268,-8.392,4.669,25.2984],[13.0034,-28.3279,.0781,-10.3331,25.2984],[-.4602,-10.057,-10.36,-10.057,25.2984],[20.699,-28.604,13.5418,-28.604,25.2984],[14.7262,-26.296,20.699,-26.296,25.2984],[-14.627,28.608,-8.732,28.608,25.2984],[-11.04,26.3,-14.627,26.3,25.2984],[-8.052,-2.177,-4.8469,-2.177,25.2984]],wash:[[7.5332,28.8779,14.4478,19.2521,10.75,.8122,.5834],[11.407,6.398,20.211,6.398,7.093,-0,1],[-20.04,25.93,-11.392,25.93,21.723,-0,1],[-3.2519,-.8208,3.7819,4.2308,22.028,-.5833,.8122],[20.381,-12.787,20.381,-4.29,14.713,1,-0]],spike:[[-20.8673,22.016,5.8658],[-26.0988,22.016,8.0307],[-22.6515,22.016,2.3474],[14.824,22.016,-2.3393],[16.4862,22.016,-7.5324],[11.327,22.016,-3.8055],[-2.8207,14.7008,-19.1654],[2.2761,14.7008,-23.7508],[1.0272,14.7008,-16.0939],[-3.3073,14.7008,-13.7874],[21.9564,7.3856,-7.234],[-14.0417,3.728,20.6975],[-6.7593,3.728,23.632],[-10.0606,3.728,20.4753],[-5.62,.538,21.1],[-13.22,.538,24.8],[3.18,.538,-13.2],[12.18,.538,-13.2],[18.18,.538,-13.3],[-19.82,.488,27.1],[-18.12,.488,22.3],[4.04,.488,14.2],[2.68,.488,4.1],[1.98,.488,-4.9],[27.86,.488,-1.3],[16.98,.488,26.45],[-20.82,.488,-20.9],[-24.82,.488,-11.1],[-20.32,.488,-3.4],[-2.82,.488,-27.9],[7.58,.488,-27.9],[-11.148,11.533,12.3228],[14.0446,11.533,-16.0199],[25.3419,22.503,-7.6622],[-26.657,22.503,18.9068],[25.3419,15.183,-6.9138],[-24.8285,15.183,10.7368],[-18.0905,15.183,-6.2031],[-5.368,26.163,-6.0163],[25.3418,18.843,-7.6621],[21.44,15.1844,-5.41],[28.03,15.1844,-12.36],[27.07,15.1844,-2.51],[21.44,18.842,-5.41],[28.03,18.842,-12.36],[27.07,18.842,-2.51],[21.44,22.4996,-5.41],[28.03,22.4996,-12.36],[27.07,22.4996,-2.51],[1.53,.538,16.6],[-2.12,.538,11.1],[-.14,.538,-.02],[20.52,.538,25]],tread:[[-23.745,24.2535,7.781,1,0],[-22.17,24.2535,7.781,1,0],[-23.745,23.034,8.695,1,0],[-22.17,23.034,8.695,1,0],[-23.745,21.8145,9.61,1,0],[-22.17,21.8145,9.61,1,0],[-23.745,20.5955,10.524,1,0],[-22.17,20.5955,10.524,1,0],[-23.745,24.2535,15.096,1,0],[-22.17,24.2535,15.096,1,0],[-23.745,23.034,16.01,1,0],[-22.17,23.034,16.01,1,0],[-23.745,21.8145,16.925,1,0],[-22.17,21.8145,16.925,1,0],[-23.745,20.5955,17.839,1,0],[-22.17,20.5955,17.839,1,0],[-21.916,20.2905,11.438,1,0],[-20.341,20.2905,11.438,1,0],[-21.916,21.51,12.353,1,0],[-20.341,21.51,12.353,1,0],[-21.916,22.7295,13.267,1,0],[-20.341,22.7295,13.267,1,0],[-21.916,23.9485,14.182,1,0],[-20.341,23.9485,14.182,1,0],[-21.916,20.2905,18.754,1,0],[-20.341,20.2905,18.754,1,0],[-21.916,21.51,19.668,1,0],[-20.341,21.51,19.668,1,0],[-21.916,22.7295,20.582,1,0],[-20.341,22.7295,20.582,1,0],[-21.916,23.9485,21.497,1,0],[-20.341,23.9485,21.497,1,0],[-19.7565,27.581,22.411,0,1],[-19.7565,28.851,22.411,0,1],[-18.5375,27.581,23.326,0,1],[-18.5375,28.851,23.326,0,1],[-17.3185,27.581,24.24,0,1],[-17.3185,28.851,24.24,0,1],[-16.0995,27.581,25.154,0,1],[-16.0995,28.851,25.154,0,1],[-15.4895,-10.3,22.411,0,1],[-15.4895,-9.03,22.411,0,1],[-14.2705,-10.3,23.326,0,1],[-14.2705,-9.03,23.326,0,1],[-13.0515,-10.3,24.24,0,1],[-13.0515,-9.03,24.24,0,1],[-11.832,-10.3,25.154,0,1],[-11.832,-9.03,25.154,0,1],[-8.0625,15.887,4.123,0,1],[-8.0625,17.157,4.123,0,1],[-6.8435,15.887,5.038,0,1],[-6.8435,17.157,5.038,0,1],[-5.6245,15.887,5.952,0,1],[-5.6245,17.157,5.952,0,1],[-4.405,15.887,6.866,0,1],[-4.405,17.157,6.866,0,1],[14.7425,-2.315,17.839,0,1],[14.7425,-1.045,17.839,0,1],[15.9615,-2.315,16.925,0,1],[15.9615,-1.045,16.925,0,1],[17.1805,-2.315,16.01,0,1],[17.1805,-1.045,16.01,0,1],[18.3995,-2.315,15.096,0,1],[18.3995,-1.045,15.096,0,1],[22.171,-28.847,25.154,0,1],[22.171,-27.577,25.154,0,1],[23.39,-28.847,24.24,0,1],[23.39,-27.577,24.24,0,1],[24.6095,-28.847,23.326,0,1],[24.6095,-27.577,23.326,0,1],[25.8285,-28.847,22.411,0,1],[25.8285,-27.577,22.411,0,1],[26.413,-20.2875,4.123,1,0],[27.987,-20.2875,4.123,1,0],[26.413,-21.5065,5.038,1,0],[27.987,-21.5065,5.038,1,0],[26.413,-22.7255,5.952,1,0],[27.987,-22.7255,5.952,1,0],[26.413,-23.9445,6.866,1,0],[27.987,-23.9445,6.866,1,0],[26.413,-20.2875,11.438,1,0],[27.987,-20.2875,11.438,1,0],[26.413,-21.5065,12.353,1,0],[27.987,-21.5065,12.353,1,0],[26.413,-22.7255,13.267,1,0],[27.987,-22.7255,13.267,1,0],[26.413,-23.9445,14.182,1,0],[27.987,-23.9445,14.182,1,0],[26.413,-20.2875,18.754,1,0],[27.987,-20.2875,18.754,1,0],[26.413,-21.5065,19.668,1,0],[27.987,-21.5065,19.668,1,0],[26.413,-22.7255,20.582,1,0],[27.987,-22.7255,20.582,1,0],[26.413,-23.9445,21.497,1,0],[27.987,-23.9445,21.497,1,0],[28.241,-23.0305,1.38,1,0],[29.816,-23.0305,1.38,1,0],[28.241,-21.8115,2.294,1,0],[29.816,-21.8115,2.294,1,0],[28.241,-20.592,3.209,1,0],[29.816,-20.592,3.209,1,0],[28.241,-24.2495,7.781,1,0],[29.816,-24.2495,7.781,1,0],[28.241,-23.0305,8.695,1,0],[29.816,-23.0305,8.695,1,0],[28.241,-21.8115,9.61,1,0],[29.816,-21.8115,9.61,1,0],[28.241,-20.592,10.524,1,0],[29.816,-20.592,10.524,1,0],[28.241,-24.2495,15.096,1,0],[29.816,-24.2495,15.096,1,0],[28.241,-23.0305,16.01,1,0],[29.816,-23.0305,16.01,1,0],[28.241,-21.8115,16.925,1,0],[29.816,-21.8115,16.925,1,0],[28.241,-20.592,17.839,1,0],[29.816,-20.592,17.839,1,0]],lane:[[21,.3417,.2442],[24,.245,-.3411],[27,.3417,.2442],[30,.42,0],[33,-0,.42],[36,.42,0],[40,-0,.42],[43,.42,0],[46,-.3411,-.2451],[49,.245,-.3411],[52,-0,.42],[55,.245,-.3411],[58,.42,0],[61,-.3417,-.2442],[65,-.42,0],[68,.3411,.245],[71,-.42,0],[74,.42,4e-4],[77,.42,0],[80,-.42,-.001],[131,.42,0],[138,.42,0],[145,.42,0]]};function Cl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,h=new ct,c=0;for(let f=0;f<i.length;++f){let d=i[f],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in d.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;s[l]===void 0&&(s[l]=[]),s[l].push(d.attributes[l]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in d.morphAttributes){if(!r.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(d.morphAttributes[l])}if(e){let l;if(t)l=d.index.count;else if(d.attributes.position!==void 0)l=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,l,f),c+=l}}if(t){let f=0,d=[];for(let u=0;u<i.length;++u){let l=i[u].index;for(let p=0;p<l.count;++p)d.push(l.getX(p)+f);f+=i[u].attributes.position.count}h.setIndex(d)}for(let f in s){let d=Wf(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;h.setAttribute(f,d)}for(let f in o){let d=o[f][0].length;if(d===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[f]=[];for(let u=0;u<d;++u){let l=[];for(let x=0;x<o[f].length;++x)l.push(o[f][x][u]);let p=Wf(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;h.morphAttributes[f].push(p)}}return h}function Wf(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let o=new e(s),a=new mt(o,t,n),h=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let d=h/t;for(let u=0,l=f.count;u<l;u++)for(let p=0;p<t;p++){let x=f.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(f.array,h);h+=f.count*t}return r!==void 0&&(a.gpuType=r),a}function Xf(i){let e=[],t=[],n=[],r=[],s=[];function o(c,f,d,u,l,p,x,g){c.push(new qt(p,x,g).rotateY(l).translate(f,d,u))}function a(c,f,d,u,l,p,x){c.push(new In(p,l,x,12).translate(f,d+x/2,u))}for(let[c,f,d,u,l]of yi.entry){let p=Math.atan2(u,l),x=d-2.26;o(e,c-.04*u,x+.018,f-.04*l,p,.962,.034,.171);let g=c-.078*u+.598*l,m=f-.078*l-.598*u;o(e,g,x+1.247,m,p,.115,.211,.057),o(s,g+.03*u,x+1.27,m+.03*l,p,.081,.106,.008),o(n,g+.035*u,x+1.245,m+.035*l,p,.036,.006,.005),o(e,c-.065*u,d+.04,f-.065*l,p,.57,.072,.216),o(t,c,d-.009,f,p,.48,.026,.071)}for(let[c,f,d,u,l]of yi.reveal){let p=Math.atan2(f-u,d-c),x=Math.hypot(d-c,u-f),g=(d+c)*.5,m=(f+u)*.5;o(e,g,l-.014,m,p,x,.041,.093),o(n,g,l-.042,m,p,x-.054,.022,.055)}for(let[c,f,d,u,l,p,x]of yi.wash){let g=Math.atan2(f-u,d-c),m=Math.hypot(d-c,u-f),b=(d+c)*.5,M=(f+u)*.5;o(e,b+.078*p,l,M+.078*x,g,m,.063,.184),o(n,b+.116*p,l+.035,M+.116*x,g,m-.06,.016,.044),o(e,b+.165*p,l+.048,M+.165*x,g,m,.064,.019)}for(let[c,f,d]of yi.desk){let u=d+.18;a(e,c,f,u,.074,.067,.022),a(e,c,f+.02,u,.013,.011,.156),a(t,c,f+.169,u,.088,.056,.097),a(e,c,f+.266,u,.059,.054,.009);for(let l of[-1,1]){let p=c+.41*l;a(r,p,f+.001,d,.084,.088,.009),a(s,p,f+.141,d,.043,.043,.0025),r.push(new pi(.032,.006,5,12).translate(p+.056*l,f+.079,d))}a(e,c,f-.082,d,.601,.608,.013)}for(let[c,f,d,u,l]of yi.tread){let p=Math.atan2(-l,u);o(e,c,d+.002,f,p,.068,.006,.165),o(n,c,d+.006,f,p,.031,.004,.127)}for(let[c,f,d]of yi.spike)a(e,c,f-.089,d,.048,.056,.115),a(n,c,f+.026,d,.042,.042,.007);function h(c,f,d,u){let l=new mn({color:d,roughness:u?.31:.37,metalness:u?.03:.48});u&&(l.emissive.setHex(u),l.emissiveIntensity=0),l.name=f;let p=new je(Cl(c),l);p.name="Catasta / "+f,p.receiveShadow=!u,i.add(p)}h(r,"Ceramic",16775922),h(s,"Dark insets",5846049),h(e,"Satin trim",10855580),h(t,"Lantern",16774617,16761475),h(n,"Ribbon",16774876,16765595)}var Rl=new Map(yi.lane.map(([i,e,t])=>[i,new F(e,0,t)]));function qf(i,e,t){for(let[n,r,s]of yi.desk)if(!(Math.abs(e+.78-r)>.04||Math.abs(Math.hypot(n-i,s-t)-.91)>.05))return{face:Math.atan2(n-i,s-t),step:.477,action:i>n?"coffee":"food"};return e>3?{face:Math.PI*.5,step:.46,action:"coffee"}:{face:Math.atan2(.814,.581),step:.434}}async function Yf(i,e,t){if(!i.extensions.has("KHR_parallel_shader_compile"))return;let n=new Map,r=new Set,s=[];e.traverseVisible(u=>{if(!(u.isMesh||u.isPoints)||Array.isArray(u.material)||r.has(u.material))return;let l=u.layers.mask===2?1:0,p=u.material.clippingPlanes?.length||0;if(p>1)return;r.add(u.material);let x=l*2+p;n.has(x)||n.set(x,new Rt),n.get(x).children.push(u)});let o=i.getRenderTarget(),a=new Nt(1,1,{type:Yt}),h=i.autoClear,c=i.clippingPlanes,f=t.layers.mask,d=new Qt;try{i.autoClear=!1;for(let[u,l]of n)i.setRenderTarget(u>=2?null:a),t.layers.set(u>>1),i.clippingPlanes=u&1?[new fn]:[],i.render(d,t),s.push(i.compileAsync(l,t,e));await Promise.all(s)}finally{i.autoClear=h,i.setRenderTarget(o),a.dispose(),i.clippingPlanes=c,t.layers.mask=f}}var Mi={bounceGrid:{value:null},bounceLo:{value:new F},bounceInv:{value:new F},bounceCell:{value:1},bounceGain:{value:1},bounceCut:{value:200},bounceLamp:{value:0}};function Zf(i){Mi.bounceCut.value=i}async function Jf(i){let e=window.bounceField;delete window.bounceField;let t=document.getElementById("indirect");try{if(!e||e[0]!==i)throw Error("Light volume missing");let[,n,r,[s,o,a],h]=e,c=Uint8Array.fromBase64?Uint8Array.fromBase64(h):Uint8Array.from(atob(h),p=>p.charCodeAt(0)),f=new Uint8Array(await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),d=s*o*a;if(f.length!==4*d)throw Error("Light volume length mismatch");for(let p=0;p<f.length;p+=s)for(let x=p+1;x<p+s;x++)f[x]+=f[x-1];let u=new Uint8Array(4*d);for(let p=0;p<d;p++){f[d+p]+=f[p],f[2*d+p]+=f[d+p];for(let x=0;x<4;x++)u[4*p+x]=Math.round(f[x*d+p]*255/31)}let l=new fi(u,s,o,a);if(l.format=Dt,l.minFilter=l.magFilter=Lt,l.needsUpdate=!0,Mi.bounceGrid.value=l,Mi.bounceCell.value=r,Mi.bounceLo.value.fromArray(n),Mi.bounceInv.value.set(1/(r*s),1/(r*o),1/(r*a)),Mi.bounceLamp.value={s:.17,w:.39,v:.29}[i],t){let p=()=>Mi.bounceGain.value=Number(t.checked);t.addEventListener("change",p),p()}document.body.dataset.bounce=i}catch(n){t&&(t.parentElement.hidden=!0),console.warn("Using environment lighting only",n)}}function $f(i){Mi.bounceGrid.value&&(Object.assign(i.uniforms,Mi),i.fragmentShader=`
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
 facB*=mix(.24,1.,smoothstep(.15,4.,bounceCut-wPos.y));
 vec4 energy=texture(bounceGrid,coordB);
 vec3 bleed=energy.rgb;
 // Leave direct sun, emissive signs and the live channel-glass tint independent.
 reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.57)+.71*bleed,facB*(1.-.46*nightLight));
 reflectedLight.indirectSpecular*=mix(1.,.47+.75*bleed.g,facB);
 vec3 wax=vec3(1.,.63,.335)*bounceLamp*energy.a*(.34+.66*nightLight);
 vec3 skyBounce=(.035+.152*bleed)*mix(vec3(1.),vec3(1.08,.72,.49),phaseLight)*(1.-nightLight);
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*(wax+skyBounce)*facB;
 `))}function xh(i,e){let t=e.texture,n=9,r=384,s=192,o=new Os(r,s,n,{type:Yt,depthBuffer:!1});Object.assign(o.texture,{type:Yt,magFilter:Lt,minFilter:Lt,wrapS:ci,generateMipmaps:!1});let a=new Qt,h=new zn(-1,1,1,-1,0,1),c=new vt({defines:{ENVMAP_TYPE_CUBE_UV:"",CUBEUV_MAX_MIP:Math.log2(t.image.height/4).toFixed(1),CUBEUV_TEXEL_WIDTH:1/t.image.width,CUBEUV_TEXEL_HEIGHT:1/t.image.height},uniforms:{photo:{value:t},r:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 st;
    uniform sampler2D photo;
    uniform float r;
    #include <cube_uv_reflection_fragment>
    void main(){
     vec2 th=(st-.5)*vec2(6.283185307,3.141592654);
     vec3 d=vec3(cos(th.x)*cos(th.y),sin(th.y),sin(th.x)*cos(th.y));
     gl_FragColor=textureCubeUV(photo,d,r);
    }`}),f=new en(2,2);a.add(new je(f,c));let d=i.getRenderTarget();for(let u=0;u<n;u++)c.uniforms.r.value=u/(n-1),i.setRenderTarget(o,u),i.render(a,h);return i.setRenderTarget(d),f.dispose(),c.dispose(),o.texture}var{smoothstep:Kf}=Et,Ln={dayRadiance:{value:null},lateRadiance:{value:null},lateFiltered:{value:null},dayFiltered:{value:null},phaseLight:{value:0},nightLight:{value:0},skyYaw:{value:new tt}},ed={},td=new oo,hs,vh=null;async function jf(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),c=>c.charCodeAt(0)),t=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=1024,r=512,s=n*r,o=new Uint16Array(4*s);if(t.length!==s*4)throw Error("Incomplete lighting data");for(let c=0;c<t.length;c+=n)for(let f=c+1;f<c+n;f++)t[f]+=t[f-1];let a=new Uint16Array(256*256);for(let c=110;c<137;c++)for(let f=0;f<256;f++)a[c*256+f]=Vs.toHalfFloat(f*2**(c-128)/255);for(let c=0;c<s;c++){let f=t[3*s+c]<<8;o[c*4]=a[f+t[c]],o[c*4+1]=a[f+t[c+s]],o[c*4+2]=a[f+t[c+2*s]],o[c*4+3]=15360}let h=new zi(o,n,r,Dt,Yt);return h.mapping=es,h.colorSpace=hi,h.wrapS=ci,h.minFilter=h.magFilter=Lt,h.needsUpdate=!0,h}async function i2(){if(!window.sprigs)return;let[i,e]=await Promise.all(window.sprigs.map(f=>td.loadAsync(f))),t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d",{willReadFrequently:!0});n.translate(32,64),n.rotate(Math.PI/4),n.drawImage(i.image,-773,-231),n.resetTransform();let r=n.getImageData(0,0,64,128);for(let f=0;f<128;f++)for(let d=0;d<64;d++){let u=d/32-1,l=f/64-1,p=(f*64+d)*4,x=Math.min(255,92+r.data[p+1]*1.35+34*Math.exp(-90*Math.abs(u)));r.data[p]=x*.94,r.data[p+1]=x,r.data[p+2]=x*.78,r.data[p+3]=255*Math.min(1,Math.max(0,((1-l*l)*(.92-.23*l)-u*u)*15))}n.putImageData(r,0,0),hs=new On(t);let s=document.createElement("canvas");s.width=s.height=1024;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.image,0,0);let a=o.getImageData(0,0,1024,1024).data;o.drawImage(i.image,0,0);let h=o.getImageData(0,0,1024,1024),c=h.data;for(let f=0;f<c.length;f+=4){let d=75+1.36*c[f+1];c[f]=d*.98+(c[f]-c[f+1]*.79)*.51,c[f+1]=d,c[f+2]=d*.86+(c[f+2]-.52*c[f+1])*.31,c[f+3]=a[f]}o.putImageData(h,0,0),vh=s,delete window.sprigs}function nd(i,e,t,n){if(!vh)return!1;let r=[[48,46,154,105],[230,53,155,77],[48,434,148,115],[245,406,179,110],[552,434,166,85],[552,150,152,108],[245,780,188,98]],s=Math.floor(n*3.7)%r.length;return i.save(),i.rotate(-Math.PI/2),i.scale(1,n%2>1?-1:1),i.drawImage(vh,...r[s],-t,-e*.69,t,e*1.38),i.restore(),!0}async function r2(){let i=window.surfaces||{};await Promise.all(Object.entries(i).map(async([e,[t,n,r]])=>{let[s,o]=await Promise.all([t,n].map(a=>td.loadAsync(a)));for(let a of[s,o])a.wrapS=a.wrapT=ci,a.anisotropy=4;ed[e]={col:s,normal:o,mean:new F(...r)}})),delete window.surfaces}var s2=Qe.envmap_physical_pars_fragment.replaceAll("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","vec4(probeLight(worldNormal,1.),1.)").replaceAll("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","vec4(probeLight(reflectVec,roughness),1.)"),o2=`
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
  return c*mix(vec3(1.),vec3(.35,.54,.96),nightLight);
 #else
  return vec3(.4,.49,.55);
 #endif
}
vec3 photoGlass(vec3 dir,float r){
 vec3 c=probeLight(normalize(dir),r);
 return 1.14*c/(vec3(1.)+.36*c);
}`,Qf={stone:[3.9,.35,.108],brick:[3.65,.66,.38],grass:[2.6,.74,.24],wood:[3.8,.225,.071],road:[3.2,.85,.31],marble:[2.8,.23,.076]};function a2(i,e){let t=ed[e==="marble"?"stone":e];if(!t||!Qf[e])return;let[n,r,s]=Qf[e];Object.assign(i.uniforms,{fieldAlbedo:{value:t.col},fieldDetail:{value:t.normal},fieldMean:{value:t.mean}}),i.fragmentShader=`uniform sampler2D fieldAlbedo,fieldDetail;uniform vec3 fieldMean;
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
 `)}function l2(i,e){if(!i?.isMeshStandardMaterial||i.userData.hasDaylight)return;i.userData.hasDaylight=!0;let t=i.onBeforeCompile,n=i.customProgramCacheKey(),r=i.userData.finish;i.customProgramCacheKey=()=>n+"-sky9-"+r+e,i.onBeforeCompile=(s,o)=>{t.call(i,s,o),Object.assign(s.uniforms,Ln),s.fragmentShader=s.fragmentShader.replace("#include <envmap_physical_pars_fragment>",o2+`
`+s2),a2(s,r),e&&$f(s)}}var id=`
uniform sampler2D dayRadiance,lateRadiance;
uniform float phaseLight,nightLight;
uniform mat3 skyYaw;
vec3 visibleLight(vec3 d){
 vec3 q=skyYaw*normalize(d);
 vec2 coord=vec2(atan(q.z,q.x)*.159154943+.5,asin(clamp(q.y,-1.,1.))*.318309886+.5);
 return mix(texture2D(dayRadiance,coord).rgb,texture2D(lateRadiance,coord).rgb,phaseLight);
}`;function c2(i){let e=new ct;e.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));let t=new vt({depthWrite:!1,uniforms:Ln,vertexShader:`varying vec3 dir;
   void main(){
    vec3 viewRay=vec3(position.xy/projectionMatrix[0][0],-1.);
    viewRay.y=position.y/projectionMatrix[1][1];
    dir=viewRay*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:id+`
   varying vec3 dir;
   void main(){
    if(isOrthographic)discard;
    vec3 ray=normalize(dir);
    float up=clamp(ray.y,0.,1.);
    vec3 skyColour=visibleLight(vec3(ray.x,ray.y*.79+.143,ray.z));
    vec3 haze=mix(vec3(1.14,1.27,1.42),vec3(1.5,.818,.454),phaseLight);
    skyColour=mix(haze,skyColour,smoothstep(.068,.34,up));
    vec3 dark=mix(vec3(.058,.107,.208),vec3(.004,.011,.034),smoothstep(0.,.62,up));
    gl_FragColor=vec4(mix(skyColour,dark,nightLight),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),n=new je(e,t);n.frustumCulled=!1,n.renderOrder=1e4,n.name="Atmosphere",i.add(n)}async function rd(i,e,t){let n=window.canopy||window.avenue,[r,s]=await Promise.all([jf(n[0]),jf(n[1]),r2(),i2(),Jf(t)]);delete window.canopy,delete window.avenue;let o=i.clippingPlanes;i.clippingPlanes=[];let a=new ls(i),h=a.fromEquirectangular(r),c=a.fromEquirectangular(s);e.environment=h.texture,Ln.dayFiltered.value=xh(i,h),Ln.lateFiltered.value=xh(i,c),c.dispose(),a.dispose(),i.clippingPlanes=o,Ln.dayRadiance.value=r,Ln.lateRadiance.value=s;let f={p:1.88,w:-.66,v:2.25,s:.14}[t];return Ln.skyYaw.value.setFromMatrix4(new ft().makeRotationY(f)),c2(e),document.body.dataset.light="hdr",{connect(d){let u=new Set;d.traverse(l=>{l.isMesh&&u.add(l.material)}),e.traverse(l=>{if(l.isMesh)for(let p of Array.isArray(l.material)?l.material:[l.material]){if(p?.isShaderMaterial&&p.uniforms.behind&&(Object.assign(p.uniforms,Ln),p.fragmentShader=id+`
`+p.fragmentShader.replace("float fresnel=.04+",`
       vec3 rFrost=reflect(-viewDir,n);
       vec3 skyFrost=visibleLight(rFrost)+visibleLight(rFrost+vec3(.06,.03,.01))+visibleLight(rFrost-vec3(.06,.03,.01));
       reflection=mix(reflection,skyFrost/(6.+skyFrost)*.63,.54*(1.-evening));
       float fresnel=.04+`)),l.userData.wind&&!p.userData.airOnTips){p.userData.airOnTips=!0;let x=p.onBeforeCompile,g=p.customProgramCacheKey();p.customProgramCacheKey=()=>g+"-tip-air",p.onBeforeCompile=(m,b)=>{x.call(p,m,b),Object.assign(m.uniforms,{lateAir:Ln.phaseLight,blueAir:Ln.nightLight}),m.fragmentShader=`uniform float lateAir,blueAir;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
        float trail=isOrthographic?max(0.,vViewPosition.z-561.):max(0.,vViewPosition.z-24.);
        float cover=(1.-exp(-trail*${{s:".00126",w:".00082",v:".00131"}[t]}))*(1.-.62*blueAir);
        vec3 veil=mix(mix(vec3(.67,.763,.85),vec3(.85,.56,.35),lateAir*(1.-blueAir)),vec3(.034,.062,.134),blueAir);
        outgoingLight=mix(outgoingLight,veil,min(.32,cover));
        #include <opaque_fragment>`)}}l2(p,u.has(p)&&!p.transparent)}})},set(d,u,l,p,x){let g=Math.max(Kf(d,15.7,18.4),1-Kf(d,7.6,10.45));Ln.phaseLight.value=g,Ln.nightLight.value=u,e.environmentIntensity={p:.131,s:.114,v:.122,w:.142}[t]*(1-.53*g)*(1-u)+.019*u,p.intensity*=1-(t==="p"?.7:.59)*(1-u),x.intensity*=1-.41*(1-u),l.intensity*=1+(t==="p"?.16:.018)*(1-u),l.color.lerp(new Fe(16769983),.22*(1-g)*(1-u)),i.toneMappingExposure*=1-{p:.058,s:.069,v:.085,w:.063}[t]*(1-u)}}}function sd(){let i=Qe.shadowmap_pars_fragment,e=i.indexOf("float getShadow("),t=i.indexOf("shadowCoord.z += shadowBias;",e);if(t<0)throw Error("Unexpected Three shadow function");i=i.slice(0,t)+`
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
 `;Qe.shadowmap_pars_fragment=i.slice(0,s)+r+a+i.slice(o)}var bt={value:0},Gi={value:0},Pl={value:1},Mo={value:0},wn={value:new F},gM={value:new Fe(16768951)};var od={value:null},h2=new Fe(16766616),Il=Et.smoothstep,u2=Et.clamp;function ad(i,e,t,n,r){let s=u2((i-8)/11,0,1),o=Math.sin(s*Math.PI),a=Il(i,17.55,20.38),h=Il(i,15.1,18.45),c=Il(i,16.1,18.5)*(1-Il(i,18.5,20.2));bt.value=a,Mo.value=c;let f=(s-.5)*3.72+1.23;e.position.set(Math.sin(f)*100,22+o*74-10*h,Math.cos(f)*100).normalize().multiplyScalar(345),e.color.copy(h2).lerp(new Fe(16774111),o).lerp(new Fe(16756066),h*.77).lerp(new Fe(10272511),a),e.intensity=(3.2+o*1.16)*(1-a)*(1-.64*c)+.281*a,t.color.set(13952767).lerp(new Fe(9350891),c*.72).lerp(new Fe(8760305),a),t.groundColor.set(15128253).lerp(new Fe(6908813),a),t.intensity=(1.02+o*.11)*(1-a)*(1-.42*c)+.271*a,n.intensity=.235*(1-a)+.135*a,n.color.set(16119807).lerp(new Fe(11258623),a),r.toneMappingExposure=1.1+.11*a+.055*c,wn.value.copy(e.position).normalize(),r.shadowMap.needsUpdate=!0}function ld(i,e){let t=matchMedia("(pointer:coarse)").matches,n=t?e:e.clone(),r=t?695e3:124e4,s=r,o=0,a=0,h=0,c=0;return(f,d,u)=>{let l=performance.now();if(!f||l-h>110)a=l,o=0;else if(++o>=27){let p=(l-a)/o;p>17.7?(s=Math.max(r*.48,s*.74),c=0):p<13.1&&++c>=7?(s=Math.min(r,s*1.13),c=0):p>=13.1&&(c=0),a=l,o=0}return h=l,{target:f?n:e,scale:f?Math.min(.91,Math.sqrt(s/(d*u))):1}}}function cd(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let e=new Nt(1,1,{type:Yt,minFilter:Ft,magFilter:Ft,depthTexture:new nr(1,1,Zn),samples:Math.min(4,i.capabilities.maxSamples)}),t=ld(i,e),n=new Nt(1,1,{type:Yt,depthBuffer:!1}),r=new Qt,s=new Qt,o=new zn(-1,1,1,-1,0,1),a={raw:{value:e.texture},zmap:{value:e.depthTexture},pixel:{value:new ve},meters:{value:1},lens:{value:new F}};Object.assign(a,{evening:bt,twilight:Mo,shafts:Pl,lightDir:wn,sideSun:{value:0},shadowTex:{value:null},invVP:{value:new ft},lightVP:{value:new ft},eyeRay:{value:new F},speed:{value:0}});let h=new vt({uniforms:a,transparent:!1,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 uv0;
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
  float strength=.035+.078*golden;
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
  lit*=exp(-occlusion*mix(.097,.070,evening));
  vec4 hit=invVP*vec4(uv0*2.-1.,texture2D(zmap,uv0).x*2.-1.,1.);
  // In the axon the camera follows the subject at 568 metres. Apply
  // aerial perspective behind the subject and keep the section crisp.
  vec3 w=hit.xyz/hit.w;
  float path=lens.z>.5?max(0.,z-24.):max(0.,z-561.);
  float veil=(1.-exp(-path*.00126))*(1.-.62*evening);
  vec3 mist=mix(mix(vec3(.67,.763,.85),vec3(.85,.56,.35),twilight),vec3(.034,.062,.134),evening);
  if(z<1140.)lit=mix(air(w,lit),mist,min(.32,veil)*(1.-smoothstep(.94,.99,eyeRay.y)*(1.-lens.z)));

  // A cool horizon above the rooftops. Sky pixels have no opaque depth.
  if(z>=1140.&&lens.z>.5){
   float horizon=1.-smoothstep(-.17,.136,normalize(w-eyeRay).y);
   lit=mix(lit,mix(vec3(.54,.70,.88),vec3(.032,.055,.12),evening),.62*horizon);
  }
  if(evening>.01)lit+=evening*texture2D(halo,uv0).rgb*.34;
  gl_FragColor=vec4(lit*c.a,c.a);
 }`}),c=new vt({uniforms:{plate:{value:n.texture},zmap:a.zmap},depthWrite:!0,depthFunc:Qr,vertexShader:h.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D plate,zmap;
 void main(){
  vec4 c=texture2D(plate,uv0);
  gl_FragDepth=texture2D(zmap,uv0).x;
  gl_FragColor=vec4(c.rgb/max(.001,c.a),c.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb*=gl_FragColor.a;
 }`}),f=new en(2,2),d=()=>new Nt(1,1,{type:Yt,depthBuffer:!1}),u=d(),l=d(),p=d();a.halo={value:p.texture};let x=new Qt,g={value:e.texture},m={value:new ve},b={value:!0};x.add(new je(f,new vt({uniforms:{src:g,stride:m,first:b},vertexShader:h.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D src;uniform vec2 stride;uniform bool first;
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
   }`,depthTest:!1,depthWrite:!1})));function M(){let E=Math.ceil(i.domElement.width/5),L=Math.ceil(i.domElement.height/5);for(let U of[u,l,p])U.setSize(E,L);b.value=!0,m.value.set(1/T,1/C),g.value=e.texture,i.setRenderTarget(u),i.render(x,o),b.value=!1,m.value.set(1/E,0),g.value=u.texture,i.setRenderTarget(l),i.render(x,o),m.value.set(0,1/L),g.value=l.texture,i.setRenderTarget(p),i.render(x,o)}s.add(new je(f,h)),r.add(new je(f,c));let y=d(),A=new Qt;A.add(new je(f,new vt({uniforms:{raw:a.raw,px:a.pixel},vertexShader:h.vertexShader,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 uv0;uniform vec2 px;uniform sampler2D raw;
  void main(){
   vec2 d=px*.5;
   vec4 c=texture2D(raw,uv0+d)+texture2D(raw,uv0-d)+texture2D(raw,uv0+vec2(d.x,-d.y))+texture2D(raw,uv0+vec2(-d.x,d.y));
   gl_FragColor=vec4(c.rgb/max(c.a,.01),1.);
  }`})));let T=0,C=0,I=!0,v=(E,L,U,N,B)=>{let P=i.domElement,O=t(N,P.width,P.height),z=O.scale;O.target!==e&&(e=O.target,a.raw.value=e.texture,a.zmap.value=e.depthTexture,U=!0);let k=Math.max(1,Math.floor(P.width*z)),Y=Math.max(1,Math.floor(P.height*z));(k!==T||Y!==C)&&(U=!0,T=k,C=Y,e.setSize(T,C),n.setSize(T,C),a.pixel.value.set(1/T,1/C)),a.lens.value.set(L.near,L.far,L.isPerspectiveCamera?1:0),a.meters.value=(L.top-L.bottom)/C,U&&(L.layers.set(0),i.setRenderTarget(e),i.render(E,L),v.glass&&v.glass.visible&&v.glass.material.clippingPlanes[0].constant>7.08&&(y.setSize(Math.ceil(T/2),Math.ceil(C/2)),i.setRenderTarget(y),i.render(A,o),i.setRenderTarget(e),i.autoClear=!1,L.layers.set(2),i.render(E,L),i.autoClear=!0,L.layers.set(0)),a.sideSun.value=wn.value.dot(_.setFromMatrixColumn(L.matrixWorld,0)),a.invVP.value.multiplyMatrices(L.matrixWorld,L.projectionMatrixInverse),L.isPerspectiveCamera?a.eyeRay.value.copy(L.position):L.getWorldDirection(a.eyeRay.value).negate(),a.speed.value=N?1:0,a.shadowTex.value=B.shadow.map.texture,a.lightVP.value.copy(B.shadow.matrix),(I||bt.value>.01)&&(M(),I=!1),i.setRenderTarget(n),i.render(s,o),i.setRenderTarget(null)),i.render(r,o),i.autoClear=!1,L.layers.set(1),i.render(E,L),L.layers.set(0),i.autoClear=!0},_=new F;return v.pixel=a.pixel,v.meters=a.meters,v.back={value:y.texture},v}var hd="eQHgFVxS1vZJXttF82cX9vQ7br6fLPLsQrtQxJrZAwCjy0EakspUFIzx0+G/Zu7nN7NSsKXgPhXb94nGlBoB7SdgumK82v7thfIREIUQAORMBGPUkSZjJ6QesR6euPf2kQE60rOp3PospkrZqq5lMbBXKi1RrM8OCiF4Bnjf0zmZC7ozYcT876FN6eC7ndIXqDu+8Zu4s/aKJOzeifPp+HoT7wuN0fPm30NkPGPRDu2RBjrfX7bs5mJNDddFoB4EpQKqFnns/unBQVaspAjkFx6RznQp6yMMJInzdyX6Ke3K1WmhT++3AMpGqPObtwD4mUUNvqjFGhApmTo7R1Qt7EC3T6Sr/CnoXEE2UabiSilXwr+otNIGH/KE9y/ycxDr5AZ6V6oZ/RQbEIeN2+Ee99KNE5QjzejoQsOpvpgX+/A7bgUF+H0B8+rai++LKZ1BVxJY6I8wUBW96ZkkbtD0HU5RymG2HML4sbtFMZjQJwGJHukmUqrW6eG2YLlcL/UqtmHkYTnJ9+nxOW7gasXs+ZrG1S+SJMoMg/4C/n331u3CY9PmwZcC861IxNqdvs5GrUfDDbib9+xgThC4SkcJ8vgTe9Nz6wPq";var ud;function f2(){let i=Uint8Array.from(atob(hd),g=>g.charCodeAt(0)),e=new Int8Array(i.buffer),t=new F,n=new F,r=new F,s=new F,o=new F,a=[],h=[],c=[],f=[],d=[],u=1407,l=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,p=matchMedia("(pointer:coarse)").matches;for(let g=0;g<(p?24:57);g++){let m=g*8;n.fromArray(e,m).normalize(),r.fromArray(e,m+3).normalize(),t.crossVectors(n,r).normalize();let b=g*2.39996323,M=l()*1.9-.82,y=(.33+l()*.67)*Math.sqrt(Math.max(.01,1-M*M));s.set(y*Math.sin(b),M*.84,y*Math.cos(b));let A=.059+l()*.098;for(let T=0;T<2;T++){o.copy(n).multiplyScalar(T?.23:1).addScaledVector(t,T?1:-.2).normalize();let C=new F().crossVectors(r,o).normalize().applyAxisAngle(o,l()-.5),I=new F().crossVectors(o,C).normalize(),v=a.length/3,_=(.64+.5*l())*(.87+.3*M+.26*i[m+7]/255);for(let E=0;E<4;E++){let L=E>>1,U=E&1?1:-1;a.push(...s.clone().addScaledVector(o,L*A).addScaledVector(C,U*A*.34).toArray()),h.push(E&1,L),c.push(...I.toArray()),d.push(_,_,_*.84)}f.push(v,v+1,v+2,v+2,v+1,v+3)}}let x=new ct;for(let[g,m,b]of[["position",a,3],["uv",h,2],["normal",c,3],["color",d,3]])x.setAttribute(g,new Ke(m,b));return x.setIndex(f),x}function fd(i,e,t,n,r){if(!e.length||!hs)return;ud??=f2();let s=new mi({side:xt,vertexColors:!0,map:hs,alphaTest:.32});s.onBeforeCompile=c=>{Object.assign(c.uniforms,{airTime:t,sun:n,dark:r}),c.vertexShader=`uniform float airTime;
`+c.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vec3 base=instanceMatrix[3].xyz;
   float front=base.x*.162+base.z*.084;
   float gust=.79+.34*sin(airTime*.78-front);
   float flap=sin(airTime*4.6+dot(position,vec3(7.,4.,3.)));
   transformed+=gust*vec3(.051*sin(airTime*1.88-front+base.y*.21)+.012*uv.y*flap,.007*flap,.029*cos(airTime*1.34+front));
  `),c.fragmentShader=`uniform vec3 sun;uniform float dark;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 N=normal*mat3(viewMatrix);
   float back=pow(max(0.,dot(-sun,normalize(vViewPosition*mat3(viewMatrix)))),3.);
   outgoingLight+=diffuseColor.rgb*(.16+.37*max(0.,-dot(sun,N))+.4*back)*vec3(1.33,1.16,.48)*(1.-dark);
   #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"leaf-edge-2";let o=new on(ud,s,e.length),a=new yt,h=new Fe;e.forEach(([c,f,d],u)=>{a.position.copy(c),a.rotation.y=u*2.39996,a.scale.setScalar(Math.max(.72,Math.min(2.1,f))),a.updateMatrix(),o.setMatrixAt(u,a.matrix),o.setColorAt(u,h.setHex(d).multiplyScalar(1.23))}),o.name="Crown / individual sunlit leaves",o.userData.wind=!0,o.receiveShadow=!0,i.add(o)}function Ll(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=1757,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=h=>"rgb("+h+","+h+","+Math.round(h*.93)+")",s=(h,c)=>h+(c-h)*n();function o(h,c,f,d,u){e.save(),e.translate(h,c),e.rotate(d);let l=f,p=u*l,x=s(119,238);if(nd(e,p,l,x)){e.restore();return}e.fillStyle=r(x),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-p,-l*.13,-p*.86,-l*.67,0,-l),e.bezierCurveTo(p*1.02,-l*.58,p*.89,-l*.13,0,0),e.fill(),e.fillStyle=r(Math.min(255,x*1.17)),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-l),e.bezierCurveTo(p*1.02,-l*.58,p*.89,-l*.13,0,0),e.fill(),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-l*.87),e.strokeStyle="#eae6af8a",e.lineWidth=.85,e.stroke(),e.restore()}for(let h=0;h<4;h++){let d=function(u,l,p,x,g){let m=u+p*Math.sin(x),b=l-p*Math.cos(x);e.beginPath(),e.moveTo(u,l),e.quadraticCurveTo(u+(m-u)*.43+4,l+(b-l)*.6,m,b),e.lineWidth=.94+g*1.13,e.strokeStyle="#8e8360",e.stroke();let M=g?6:9;for(let y=1;y<M;y++){let A=(y+n()*.58)/M,T=u+A*(m-u),C=l+A*(b-l),I=x+s(.39,1.23)*(y%2?1:-1);g?d(T,C,p*s(.32,.59),I,g-1):o(T,C,f*s(.6,1.34),I,c)}o(m,b,f,x,c)};e.save(),e.translate(h%2*512,h>1?512:0),e.beginPath(),e.rect(1,1,510,510),e.clip();let c=[.38,.245,.32,.49][h],f=[31,35,28,26][h];d(253,454,s(264,319),s(-.12,.12),2),d(255,394,s(145,197),s(-1.07,-.7),2),d(254,385,s(157,205),s(.61,1.05),2),h!==1&&d(271,340,136,.11,2),e.restore()}let a=new On(i);return a.anisotropy=2,a}function dd(i,e){let t=i.geometry,n=t.attributes.uv,r=t.attributes.position,s=[],o=[],a=r.array,h=new Float32Array(r.count);for(let x=0;x<t.index.count;x+=6){let g=t.index.array[x],m=g*3,b=a[m],M=a[m+1],y=a[m+2],A=b*b+y*y,T=n.getX(g)>.4,C=!e&&(M>10.6||b<1&&M>6.15),I=(g*1597334677>>>0)/4294967296,v=!C&&(e?I<(A<13e3?.43:.095):T||I<.43),_=v?s:o;for(let U=0;U<6;U++)_.push(t.index.array[x+U]);let E=Math.hypot(a[m+3]-b,a[m+5]-y),L=e?Math.min(.55,.032+E*.095):Math.min(.127,.019+E*.104);for(let U=0;U<4;U++)h[g+U]=v?L:0}let c=new mt(h,1);t.setAttribute("sway",c),t.setIndex(o);let f=new ct;for(let x of Object.keys(t.attributes))f.setAttribute(x,t.attributes[x]);f.setIndex(s);let d=new je(f,i.material);d.name=e?"Crown tips":"Flower heads and leaf tips",d.userData.wind=!0,d.receiveShadow=!0,i.parent.add(d);let u=i.material,l=u.onBeforeCompile,p=u.customProgramCacheKey();u.onBeforeCompile=(x,g)=>{l(x,g),x.uniforms.solarLeaf=wn,x.uniforms.snWind=Gi,x.uniforms.leafSpill=od,x.uniforms.duskLeaf=bt,x.vertexShader=`uniform float snWind;attribute float sway;varying vec3 plantedAt;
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
    #include <opaque_fragment>`)},u.customProgramCacheKey=()=>p+(e?"windClump":"windPetal")}var Hi=F,Dl=2*Math.PI,pd=62840,md=()=>(pd=1664525*pd+1013904223>>>0)/4294967296,It=(i,e)=>i+md()*(e-i),_h=new Map,d2=i=>(_h.has(i)||_h.set(i,new Fe(i)),_h.get(i)),Ul=class{constructor(){this.p=[],this.c=[],this.f=[],this.uv=[]}vertex(e,t,n,r,s=1){let o=d2(r);this.p.push(e,t,n),this.c.push(o.r*s,o.g*s,o.b*s)}quad(e,t,n,r,s,o=1){let a=this.p.length/3;for(let h of[e,t,n,r])this.vertex(...h,s,o);this.f.push(a,a+1,a+2,a,a+2,a+3)}box(e,t,n,r,s,o,a){let h=e+r/2,c=n+o/2;e-=r/2,n-=o/2;let f=[e,t,n],d=[e,t,c],u=[h,t,c],l=[h,t,n],p=[e,t-s,n],x=[e,t-s,c],g=[h,t-s,c],m=[h,t-s,n];this.quad(f,d,u,l,a),s&&(this.quad(p,f,l,m,a,.84),this.quad(x,d,f,p,a,.84),this.quad(g,u,d,x,a,.8),this.quad(m,l,u,g,a,.83),this.quad(p,m,g,x,a,.78))}line(e,t,n,r,s,o,a){let h=Math.hypot(e-n,t-r),c=(r-t)/h*s*.5,f=-(n-e)/h*s*.5;this.quad([e-c,o,t-f],[n-c,o,r-f],[n+c,o,r+f],[e+c,o,t+f],a)}branch(e,t,n,r){let s=new Hi().subVectors(t,e).normalize(),o=new Hi().crossVectors(s,new Hi(.92,0,.24)).normalize(),a=new Hi().crossVectors(s,o),h=this.p.length/3;for(let c=0;c<5;c++){let f=o.clone().multiplyScalar(Math.cos(c*Dl/5)).addScaledVector(a,Math.sin(c*Dl/5)),d=e.clone().addScaledVector(f,n),u=t.clone().addScaledVector(f,r);this.vertex(d.x,d.y,d.z,7889737),this.vertex(u.x,u.y,u.z,6903361);let l=h+c*2,p=h+(c+1)%5*2;this.f.push(l,p,l+1,l+1,p,p+1)}}finish(e,t,n){let r=new ct;r.setAttribute("position",new Ke(this.p,3)),r.setAttribute("color",new Ke(this.c,3)),r.setIndex(this.f),this.norm?r.setAttribute("normal",new Ke(this.norm,3)):r.computeVertexNormals(),r.computeBoundingSphere();let s=new mi({vertexColors:!0,side:xt});t==="leaves"&&(r.setAttribute("uv",new Ke(this.uv,2)),s.map=Ll(),s.alphaTest=.18,s.shadowSide=xt),t==="leaves"&&(s.onBeforeCompile=a=>{a.uniforms.phase=n,a.uniforms.night=bt,a.vertexShader=`uniform float phase; varying vec3 local;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    local=position;
    `),a.fragmentShader=`uniform float night; varying vec3 local;
    float n2(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    float field(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(n2(u),n2(u+vec2(1.,0.)),f.x),mix(n2(u+vec2(0.,1.)),n2(u+vec2(1.,1.)),f.x),f.y);}
    `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb*=.76+.4*field(local.xz*1.2+local.y*.47)+.16*field(local.xz*6.+local.y*.5);
    `),t==="leaves"&&(a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*(.112+.091*max(0.,(normal*mat3(viewMatrix)).y))*mix(vec3(1.),vec3(.125,.207,.345),night);
    #include <opaque_fragment>`))},s.customProgramCacheKey=()=>t);let o=new je(r,s);return o.name=t,o.receiveShadow=!0,o.castShadow=t==="leaves"||t==="bark",e.add(o),o}};function gd(i,e,t){let n=new Ul,r=new Ul;r.norm=[];let s=0,o=[[7439436,5860661,6715976],[6453582,8492122,6453840],[4810313,5732180,5534023],[7965010,8032595,9149776],[9467461,10050614,9731399],[7835961,4811062,7505466,6651697]];function a(h,c,f,d,u,l,p){let x=It(0,Dl);for(let g=0;g<p;g++){let m=g*2.39996+x,b=It(-.92,1),M=Math.sqrt(1-b*b)*It(.27,1.08)*d,y=h+M*Math.cos(m),A=c+b*u,T=f+M*Math.sin(m),C=It(.47,.76)*d,I=m+It(-1.85,1.85),v=C*Math.cos(I),_=C*Math.sin(I),E=It(-.6,.66)*C,L=It(-1.12,1.12),U=r.p.length/3,N=It(.78,1.28)*(.97+b*.28),B=s%2*.5+.003,P=(s>>1)*.5+.003;r.uv.push(B,P,B+.494,P,B+.494,P+.494,B,P+.494),r.vertex(y-v-_*L,A-C-E,T-_+v*L,l,N*.55),r.vertex(y+v-_*L,A-C+E,T+_+v*L,l,N*.64),r.vertex(y+v+_*L,A+C+E,T+_-v*L,l,N*1.22),r.vertex(y-v+_*L,A+C-E,T-_-v*L,l,N*1.35);for(let O=U*3;O<U*3+12;O+=3){let z=(r.p[O]-h)/d,k=(r.p[O+1]-c)/u+.43,Y=(r.p[O+2]-f)/d,Z=Math.hypot(z,k,Y)||1;r.norm.push(z/Z,k/Z,Y/Z)}r.f.push(U,U+1,U+2,U+2,U+3,U)}}for(let[h,c,f,d,u,l]of t){s=l%4;let p=o[l][Math.floor(md()*o[l].length)];if(l===5){a(h,c+d*.69,f,d*.81,d*.47,p,25);continue}let x=h*h+f*f<11200,g=d*[2.63,2.37,2.98,2.24,2.42][l]*u,m=[1,1.14,.78,1.08,.94][l],b=[.61,.55,.77,.47,.55][l],M=It(0,Dl),y=new Hi(h,c-.15,f),A=new Hi(h+d*It(-.081,.081),c+g*It(.26,.36),f+d*It(-.08,.08)),T=A.clone().add(new Hi(d*It(-.17,.17),g*.46,d*It(-.17,.17)));n.branch(y,A,d*.062,d*.042),n.branch(A,T,d*.043,d*.008);let C=x?10:8;for(let I=0;I<C;I++){let v=2.39996*I+M+It(-.32,.32),_=(I+It(.12,.85))/C,E=(1-_*.63)*It(.64,1.03)*d*m,L=A.clone().lerp(T,_*.74),U=new Hi(A.x+E*Math.cos(v),c+g*(.425+_*.418+It(-.054,.049)),A.z+E*Math.sin(v)),N=L.clone().lerp(U,.54);if(N.y+=g*It(.006,.048),x){n.branch(L,N,.025*d,.014*d),n.branch(N,U,.014*d,.006*d);let B=N.clone().lerp(U,.8);B.x+=d*.29*Math.sin(v),B.z-=d*.29*Math.cos(v),B.y+=g*.047,n.branch(N,B,.011*d,.003*d)}else n.branch(L,U,.022*d,.005*d);a(U.x,U.y,U.z,It(.54,.73)*d*m,d*b*It(.74,1.19),p,x?37:15)}}n.finish(i,"bark",e),dd(r.finish(i,"leaves",e),!0)}var{sin:kt,cos:ln,PI:So,abs:p2,max:OM,min:yd,sqrt:m2,pow:g2}=Math,yh=So*2,Ut=F,bo=350;function gr(){return bo=Math.imul(bo,1664525)+1013904223>>>0,bo/4294967296}var $e=(i,e)=>i+(e-i)*gr(),Wi=i=>i[Math.floor(gr()*i.length)],Fl=[4416306,3630150,6914875,6522432,8560451,3037241,7705416,8888401],Mh=[4222797,3238993,5603416,5732168,6062660,6588234,3958332],x2=[8491592,8492349,5206830,9218638,8688973,10134881,7244600,4817490],xd,$n=class{constructor(e){this.style=e,this.p=[],this.col=[],this.uv=[],this.f=[],this.w=[],this.rgb=new Fe}vertex(e,t,n,r=0,s=0,o=0){this.rgb.setHex(t),this.p.push(e.x,e.y,e.z),this.col.push(this.rgb.r*n,this.rgb.g*n,this.rgb.b*n),this.uv.push(r,s),this.w.push(o)}branch(e,t,n,r,s=7557435,o=6){let a=t.clone().sub(e).normalize(),h=new Ut(.92,.03,.11);h.addScaledVector(a,-h.dot(a)).normalize();let c=new Ut().crossVectors(a,h),f=this.w.length;for(let d=0;d<o;d++){let u=yh*d/o,l=h.clone().multiplyScalar(ln(u)).addScaledVector(c,kt(u)),p=f+d*2,x=f+(d+1)%o*2,g=$e(.75,1.14);this.vertex(e.clone().addScaledVector(l,n),s,g*.82),this.vertex(t.clone().addScaledVector(l,r),s,g),this.f.push(p,x,p+1,p+1,x,x+1)}}blade(e,t,n,r,s,o,a,h=5,c=0,f=1,d=!0){let u=this.w.length,l=ln(t),p=kt(t),x=d?3:2,g=$e(-.65,.65),m=$e(-.14,.14);for(let b=0;b<=h;b++){let M=b/h,y=r*M*(.46+.54*M),A=n*M+s*(4*M*(1-M)),T=o*g2(.006+kt(So*M),.68),C=r*m*kt(So*M),I=g*(2*M-.6);for(let v=0;v<x;v++){let _=v*2/(x-1)-1,E=C+_*T,L=new Ut(e.x+l*y-p*E,e.y+A+T*(_*I+.32*p2(_)),e.z+p*y+l*E);if(this.vertex(L,a,f*(.4+.72*m2(M))*(v===0?.83:v===1?1.045:.99),_*.5+.5,M,c*M*M),v&&b){let U=u+b*x+v;this.f.push(U-x-1,U-1,U,U,U-x,U-x-1)}}}}leafCard(e,t,n,r,s,o,a,h){let c=this.w.length,f=ln(t),d=kt(t),u=s*.5,l=a%2*.5+.003,p=(a>>1)*.5+.003,x=$e(-.65,.65);for(let[g,m]of[[-1,0],[1,0],[1,1],[-1,1]]){let b=n*(m-.13),M=g*u;this.vertex(new Ut(e.x+f*b-d*M,e.y+(m-.13)*r+x*M,e.z+d*b+f*M),o,h*(.57+m*.63),l+.247*(g+1),p+.494*m,m*.055)}this.f.push(c,c+1,c+2,c+2,c+3,c)}finish(e,t,n=!1,r=!0,s=!1){if(!this.f.length)return;let o=new ct;for(let[d,u,l]of[["position",this.p,3],["color",this.col,3],["uv",this.uv,2],["flex",this.w,1]])o.setAttribute(d,new Ke(u,l));o.setIndex(this.f),o.computeVertexNormals(),o.computeBoundingSphere();let a=this.style==="crown",h=this.style==="bark",c=new mi({side:xt,vertexColors:!0});a&&(xd??=Ll(),c.map=xd,c.alphaTest=.235),c.forceSinglePass=!0,c.onBeforeCompile=d=>{Object.assign(d.uniforms,{airTime:Gi,night:bt,sunVec:wn}),d.vertexShader=`attribute float flex;varying vec3 garden;varying vec2 mid;uniform float airTime;
`+d.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    garden=position;mid=uv;
    if(flex>0.){
     float a=position.x*.29+position.z*.41+position.y*.17;
     float g=sin(airTime*1.83-a)+.42*sin(airTime*3.05-a*1.87);
     float t=sin(position.x*6.6+position.z*3.1+airTime*5.6);
     transformed+=flex*(.91+.37*sin(airTime*.69-a)+.13*sin(airTime*.46-position.x*.13-position.z*.18))*vec3(g+.26*t,.20*t+.09*g,.52*g+.26*sin(airTime*2.13+a));
    }`),d.fragmentShader=`varying vec3 garden;varying vec2 mid;uniform vec3 sunVec;uniform float night;
`+d.fragmentShader,!a&&!h&&(d.uniforms.pigment={value:hs},d.fragmentShader=`uniform sampler2D pigment;
`+d.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float a=abs(mid.x-.5);
    float atten=1.-smoothstep(.025,.23,fwidth(mid.y));
    float rib=1.-smoothstep(.006,.033,a);
    float tint=texture2D(pigment,vec2(.5+(mid.x-.5)*.78,mid.y)).g;
    float veins=smoothstep(.74,1.,cos(57.*(mid.y-.51*a)+tint));
    diffuseColor.rgb*=1.+atten*step(.001,mid.y)*(.34*rib+.093*veins-.084*a+.61*(tint-.78));`)),h&&(d.fragmentShader=d.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 s10=garden*vec3(114.,6.,112.);
    diffuseColor.rgb*=.94+.14*sin(s10.x+sin(s10.y)+s10.z)+.081*cos(.57*s10.z-.51*s10.x+sin(.53*s10.y));`)),h||(d.fragmentShader=d.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 leafNormal=normalize(normal*mat3(viewMatrix));
    float rim=.5+.5*leafNormal.y;
    float scatter=pow(max(0.,dot(-sunVec,normalize(vViewPosition*mat3(viewMatrix)))),3.);
    float warm=${s?"1.":".21"};
    float lamp=exp(-.12*abs(garden.z-90.))*step(1.,garden.x);
    outgoingLight+=diffuseColor.rgb*((.153+.11*rim+.64*scatter+.27*max(0.,dot(-sunVec,leafNormal)))*vec3(1.21,1.,.55)*(1.-night)+night*(vec3(.048,.11,.155)+vec3(.55,.32,.14)*(warm+lamp)));
    outgoingLight+=.009*rim*vec3(.81,1.,.53)*(1.-night);
    #include <opaque_fragment>`))},c.customProgramCacheKey=()=>this.style+s;let f=new je(o,c);return f.name=t,f.userData.wind=n,f.castShadow=!n&&r,f.receiveShadow=!0,e.add(f),this.p=this.f=this.uv=this.w=this.col=null,f}};function vd(i,e,t,n,r,s=1){let o=r?14:10,a=r?Mh:x2,h=gr()*yh,c=gr();for(let f=0;f<o;f++){let d=f*2.39996+h,u=(f+.5)/o,l=n*$e(.83,1.18),p=l*(r?.95:.79)*(.22+u*.87),x=l*(1.05-.68*u),g=c<.34?.118:.054,m=f===(r?6:5);(m?e:i).blade(t,d,p,x,n*$e(.09,.246),n*g*$e(.64,1.33)*s,Wi(a),r?5:2,m?n*.061:0,$e(.73,1.25),r&&f%3!==0)}}function v2(i,e,t){let n=$e(0,6);for(let r=0;r<6;r++){let s=n+r*2.4,o=t*$e(.46,.98),a=t*$e(.28,.76),h=Wi(Mh),c=f=>new Ut(e.x+ln(s)*o*f,e.y+a*f+t*.269*kt(f*So),e.z+kt(s)*o*f);for(let f=1;f<=4;f++)i.branch(c((f-1)/4),c(f/4),.004,.003,6848580,3);for(let f=0;f<8;f++){let d=.18+.102*f,u=t*(.25-.138*d);for(let l of[-1,1])i.blade(c(d),s+1.03*l,u*.29,u,u*.172,.038*t,h,2,0,1,!1)}}}function _d(i,e,t,n){let r=e.clone().add(new Ut(.13*t,t,.16*t));i.branch(e,r,.007,.003,6849862,4);for(let s=0;s<5;s++){let o=r.clone().add(new Ut(.063*ln(s*2.4),.014*s,.059*kt(s*2.4)));for(let a=0;a<4;a++){let h=a*So*.5+s,c=.036*ln(h),f=.036*kt(h),d=i.w.length;i.vertex(o,n,.67),i.vertex(o.clone().add(new Ut(c-f*.65,.027,f+c*.65)),n,1.23),i.vertex(o.clone().add(new Ut(c+f*.65,.027,f-c*.65)),n,1.09),i.f.push(d,d+1,d+2)}}}function _2(i,e,t,n,r,s,o,a){let h=a?Mh:Fl,c=gr()*6.28,f=(p,x,g,m)=>i.branch(p,x,g,m,6902846,7),d=r.clone().add(new Ut(ln(c)*.09*o,s*.32,kt(c)*.09*o)),u=r.clone().add(new Ut(ln(c+.8)*.23*o,s*.86,kt(c+.8)*.23*o)),l=.014*s;f(r,d,l*1.36,l),f(d,u,l,.008);for(let p=0;p<9;p++){let x=c+p*2.4,g=p/9,m=d.clone().lerp(u,.67*g),b=o*$e(.45,.86)*(1-.37*g),M=m.clone().add(new Ut(ln(x)*b*.58,s*.113,kt(x)*b*.58)),y=m.clone().add(new Ut(ln(x)*b,s*$e(.196,.295),kt(x)*b));f(m,M,l*.53,l*.32),f(M,y,l*.33,.008);for(let A=0;A<4;A++){let T=x+$e(-1.64,1.64),C=M.clone().lerp(y,A/4),I=C.clone().add(new Ut(ln(T)*o*.298,$e(.053,.139)*s,kt(T)*o*.298));f(C,I,.007,.0025);for(let v=0;v<3;v++){let _=$e(.31,.545)*o;n.leafCard(C.clone().lerp(I,.49+v*.22),T+2.4*v,_*$e(.63,1),_*$e(-.51,.97),_*$e(.81,1.22),Wi(h),(p+v)%4,$e(.98,1.44))}for(let v=0;v<8;v++){let _=C.clone().lerp(I,.21+v*.096),E=T+v*2.4,L=yd(.205,o*$e(.123,.214)),U=v===4||v===7;(U?t:e).blade(_,E,L*$e(-.3,.84),L,.26*L,L*.264,Wi(h),3,U?.022:0,$e(.79,1.21),!1)}}}}function Md(i,e,t){let n=[],r=[],s=new $n("bark"),o=new $n("crown"),a=new $n("crown"),h=new $n("blade"),c=[[6389826,6849354,7901769],[5272657,6653508,5141571],[3891780,4550980,4485965],[7573825,8757073,9150278],[11437127,11048005,9533765]],f=(d,u,l,p)=>new Ut(d.x+l*ln(u),d.y+p,d.z+l*kt(u));for(let[d,u,l,p,x,g]of t){if(g===5||d*d+l*l>2650){r.push([d,u,l,p,x,g]);continue}let m=c[g],b=Wi(m),M=Wi([5850167,5852222,7758926,6443846]),y=x*p*[2.73,2.64,2.92,2.47,2.68][g],A=g===2?.82:1,T=gr()*yh,C=12,I=new Ut(d,u-.17,l),v=f(I,T,.042*p,y*.21),_=f(v,T+2,.09*p,y*.246),E=f(_,T+1,.135*p,y*.394);s.branch(I,v,.079*p,.051*p,M,9),s.branch(v,_,.052*p,.032*p,M,9),s.branch(_,E,.034*p,.005*p,M,7);for(let L=0;L<C;L++){let U=L/(C-1),N=T+2.39996*L+$e(-.24,.24),B=U<.38?v.clone().lerp(_,.13+U*2.2):_.clone().lerp(E,(U-.38)*1.27),P=p*A*(1.04-.74*U)*$e(.68,.97),O=f(B,N+$e(-.46,.46),P*.47,y*$e(.056,.124)),z=f(_,N,P,y*(.064+.427*U+$e(-.046,.024)));n.push([z,p*.535,b]),s.branch(B,O,p*.025,p*.016,M,5),s.branch(O,z,p*.0161,p*.0067,M,5);for(let k=0;k<5;k++){let Y=k/5,Z=N+(k%2?1:-1)*$e(.37,1.49),fe=O.clone().lerp(z,.14+.86*Y),_e=f(fe,Z,p*$e(.137,.358),y*$e(.017,.105));s.branch(fe,_e,p*.0087,p*.002,M,4);let Se=Wi(m),Ne=(.78+U*.64)*$e(.82,1.29);for(let J=0;J<8;J++){let se=Z+2.39996*J,me=p*$e(.274,.54),xe=J===3||J===7,ye=fe.clone().lerp(_e,$e(.52,1.14));(xe?a:o).leafCard(ye,se,me*$e(.38,1.16),me*$e(-.78,1.3),me*$e(.82,1.3),J<7?b:Se,g%4,Ne*$e(.9,1.21))}for(let J=0;J<4;J++){let se=fe.clone().lerp(_e,.39+.193*J);h.blade(se,Z+2.4*J,$e(-.08,.19),$e(.125,.326),.045,.059,Se,2,0,Ne,!1)}}}}fd(i,n,e,wn,bt),r.length&&gd(i,e,r),s.finish(i,"Park / forked trunks"),o.finish(i,"Park / tree canopy"),h.finish(i,"Park / outer leaves",!1,!1),a.finish(i,"Park / wind in the crown",!0,!1)}function bh(i,e){let t=new $n("bark"),n=new $n("crown"),r=new $n("blade"),s=new $n("blade");for(let[o,[a,h,c,f,d]]of e.entries()){let u=new Ut(a,c,-h);if(c>21.92&&c<22.06&&h>4&&h<13.2&&d<=0&&a>19.15&&a<20.38&&(u.x=Math.min(u.x,20.28-f*1.23)),d>0&&_2(t,r,s,n,u,d,yd(1.54,d*.46),o%2),d===-2){let l=u,p=5+Math.floor(7*gr()),x=$e(-.19,.19);for(let g=1;g<=p;g++){let m=u.clone().add(new Ut(.053*kt(.89*g+o)+x*g/p,-f*g*.147,.081*ln(o+.65*g)));r.branch(l,m,.009,.004,4413483,3);let b=$e(.147,.241)*(1.14-.44*g/p);for(let M=0;M<3;M++){let y=M===1&&g>p*.59;(y?s:r).blade(m,o*2.4+g+M*2.09,-b*$e(.29,.91),b,.28*b,.41*b,Fl[(o+g+M)%Fl.length],3,y?.028:0,$e(.91,1.18),M===2)}l=m}continue}if(d===-1)for(let l=0;l<10;l++){let p=l*2.4+o;n.leafCard(u.clone().add(new Ut(ln(p)*f*.22,f*$e(.21,.48),kt(p)*f*.22)),p,f*$e(.37,.71),f*$e(.02,.62),f*$e(.6,.93),Wi(Fl),(o+l)%4,$e(1.05,1.45))}if(vd(r,s,u,f,o%3===0),o%17===0&&v2(r,u,f*.7),d>1.7&&f>=.5){let l=bo;for(let p=0;p<7;p++){let x=o*2.4+p*.898,g=u.clone().add(new Ut(.59*f*ln(x),0,.59*f*kt(x)));vd(r,s,g,f*.345,!1),p%3===0&&_d(r,g,f*.47,p===3?15506833:16772577)}bo=l}o%7===1&&_d(r,u,f*.81,o%3===2?16772577:o%3===1?16621457:13732537)}t.finish(i,"Terrace stems"),n.finish(i,"Shrubs and saplings"),r.finish(i,"Wildflower beds and foliage"),s.finish(i,"Waving leaves",!0,!1)}function bd(i,e,t){let n=new Float32Array(e*16*4),r=new zi(n,16,e,Dt,Sn),s=new vt({transparent:!0,depthWrite:!1,side:xt,uniforms:{bones:{value:r},night:bt},vertexShader:`varying vec2 worldXZ;flat varying int actor;attribute float walker;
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
    }`});s.forceSinglePass=!0;let o=new ct,a=new mt(new Float32Array(e*12),3),h=[],c=[];for(let x=0;x<e;x++){let g=x*4;h.push(g,g+1,g+2,g,g+2,g+3),c.push(x,x,x,x)}o.setIndex(h),o.setAttribute("position",a),o.setAttribute("walker",new Ke(c,1));let f=new je(o,s);f.frustumCulled=!1,f.renderOrder=-1,i.add(f);let d,u,l,p;return{reset(){o.setDrawRange(0,0)},begin(x,g,m,b,M){x===0&&o.setDrawRange(0,0),o.setDrawRange(0,(x+1)*6);let y=wn.value;u=-y.x/Math.max(.32,y.y),l=-y.z/Math.max(.32,y.y),t&&(u*=.147,l*=.147),d=64*x,p=m;let A=1.8+2.05*Math.abs(u),T=1.8+2.05*Math.abs(l),C=M.x*M.y,I=M.z*M.y;for(let v=0;v<4;v++){let _=u+(v>=2?.5:-.5)*A,E=l+(v===1||v===2?.5:-.5)*T;a.setXYZ(x*4+v,g+_,m+.016+_*C+E*I,b+E)}},point(x,g,m,b,M,y){let A=g.elements,T=A[1]*m+A[5]*b+A[9]*M+A[13]-p,C=d+4*x;n[C]=A[0]*m+A[4]*b+A[8]*M+A[12]+T*u,n[C+1]=A[2]*m+A[6]*b+A[10]*M+A[14]+T*l,n[C+2]=y},end(){a.needsUpdate=!0,r.needsUpdate=!0}}}var wd=[[-110,0,67,67,0],[-109,21,47,78,1],[-105,32,12,87,2],[-96,44,-16,90,3],[-86,52,-39,88,2],[-81,55,-50,87,1],[-76,57,-58,88,6],[-72,58,-66,89,3],[-68,59,-71,89,6],[-62,61,-77,88,3],[-57,62,-81,87,3],[-54,63,-84,87,11],[-49,66,-86,87,23],[-45,68,-88,87,25],[-41,69,-90,87,23],[-28,72,-94,86,14],[-13,73,-98,85,7],[-6,74,-99,85,6],[1,74,-100,89,6],[8,74,-101,91,4],[27,75,-102,89,2],[42,75,-101,85,2],[52,74,-98,81,1],[62,71,-94,78,0],[73,66,-89,70,0],[84,59,-82,63,0],[95,49,-71,53,0],[104,36,-58,41,0],[110,24,-44,27,0],[114,11,-26,9,0],[115,0,-9,-9,0]],y2=[wd.map((i,e)=>e),[0,2,3,5,6,8,10,11,13,15,17,18,20,21,23,24,25,26,28,30],[0,3,8,10,13,17,19,21,23,25,27,30],[0,3,9,14,20,24,27,30]],Sh=new Map,gn=i=>Math.min(1,Math.max(0,i));function M2(i,e){let t=i*4+e;if(Sh.has(t))return Sh.get(t);let n=[28,18,10,7][e],r=y2[e],s=[],o=[],a=i===0,h=i===3,c=i===5,f=[13,9,2,15,12,21][i],d=[1,.945,1.018,.98,.934,.985][i],u=[1,.86,1.14,.98,.9,1.05][i],l=[.87,.68,1.02,.77,.73,.815][i],p=[1,.911,.98,1.028,.987,.91][i];for(let g=0;g<r.length;g++){let[m,b,M,y,A]=wd[r[g]];for(let T=0;T<n;T++){let C=T*2*Math.PI/n,I=Math.cos(C),v=Math.sin(C),_=Math.max(0,I),E=gn((m+45-98*I)/20)*gn((m+108)/41),L=gn((m-43)/72),U=_**(m<-55?13:33),N=gn((-58-m)/42),B=(y-M)*.5,P=v*b*(1-.08*N*I),O=M+B*(1+I)+A*U*l,z=m<0?m*p:m;O+=gn((-m-72)/27)*((u-1)*39-12*gn((-m-96)/16)),m<0&&(z+=gn((-m-71)/26)*Math.min(1,(87-O)/89)*12),i===2&&m>20&&(O-=_*6*gn((m-20)/48)),i===5&&m<0&&(O+=3*_*gn((-m-19)/30));let k=_**3*Math.exp(-(((m-72)/23)**2)),Y=a?k*(22+6*v):h?k*(13-8*v):0,Z=E*(c?6.8:h?3.8:a?2.1:.7)*(.6*Math.sin(7*C+m*.19)+.52*Math.cos(5*C-m*.31)),fe=E*(f*.71+Z);if(b>0){P+=v*fe*(1-L**5),O+=I*fe*(1-L**5)+Y,a&&(O+=_**4*(m===73?6:m===62?2:m===52?-3:0)),i===5&&(O+=_**2*gn((m-10)/29)*gn((99-m)/36)*9),z+=L*(f+Z*(1-L**5))+.23*Y,P+=(a?-9:h?6:0)*L*L;let _e=Math.exp(-((O+4)**2/210+(m+29)**2/540));if(P+=Math.sign(v)*_e*(c?5:12),i===4||h){let Se=gn((.41-I)*2.4)*gn((104-m)/52)*gn((m+109)/35);P+=v*Se*(h?12:18),O+=Math.min(0,I)*Se*(h?13:24)}}else m>0&&(z+=f,P+=a?-9:h?6:0);if(s.push(.001*P*d,.001*z,.001*O),g){let _e=g*n+T,Se=g*n+(T+1)%n;o.push(_e-n,_e,Se-n,_e,Se,Se-n)}}}let x={p:new Float32Array(s),index:new Uint16Array(o),height:(115+f)*.001};return Sh.set(t,x),x}var b2={welcome:0,terrace:4,court:5,books:0,coffee:3,team:2,grow:1,care:1,forum:3};function Td(i,e){return b2[i.guide?.story.id]??(e>>>12)%6}var xr=new F,bi=new F,vr=new F,S2=new F(0,1,0),wh=new F,Sd=new F;function Ad(i,e,t,n,r,s,o=0,a=0,h=0,c=S2){let f=M2(r,s);bi.copy(n).applyAxisAngle(c,o),xr.copy(c).applyAxisAngle(bi,-a),vr.crossVectors(xr,bi),bi.applyAxisAngle(vr,h),xr.applyAxisAngle(vr,h),i.form(e,bi,xr,vr,t,f);let d=(l,p,x)=>e.clone().addScaledVector(bi,l*t).addScaledVector(xr,p*t).addScaledVector(vr,x*t),u=d(0,f.height,0);if(r===1)wh.copy(e).addScaledVector(vr,-.099*t).addScaledVector(xr,.004*t),Sd.copy(wh).addScaledVector(vr,-.042*t).addScaledVector(xr,.012*t),i.ball(wh,Sd,.04*t,.038*t,bi,s?8:12),i.ball(d(0,-.033,-.113),d(0,.061,-.137),.053*t,.043*t,bi,s?8:14);else if(r===4||r===3){let l=r===4,p=l?-.193:-.138;i.loft(d(0,.047,-.048),d(.003,p,-.063),[[-.11,0],[.06,.063,.037],[.32,.083,.056],[.65,.088,.059],[.89,l?.082:.07,.05],[.96,l?.074:.054,.037],[1,0,0]],bi,t,s?10:16)}return u}var w2=[[-.145,0],[0,.085,.101],[.17,.089,.102],[.32,.086,.095],[.61,.074,.084],[.82,.069,.073],[.87,.071,.072,.003],[.91,.067,.069],[.98,.067,.069,-.003],[1.05,.056,.058],[1.12,0]],T2=[[-.133,0],[-.073,.052,.051],[.006,.066,.069],[.073,.064,.066],[.11,.07,.07,.004],[.16,.065,.066],[.31,.068,.076,.008],[.52,.063,.066,.005],[.8,.057,.057],[.862,.056,.058,-.003],[.891,.059,.06,.001],[.915,.057,.056],[.951,.059,.061,.003],[.986,.058,.06],[1.002,.054,.056],[1.012,0]],A2=[[-.129,0],[-.062,.054,.052],[0,.061,.063],[.08,.059,.064],[.132,.061,.065,.003],[.31,.061,.071,.008],[.64,.052,.059,.003],[.783,.047,.052],[.881,.051,.053],[.934,.05,.053],[.941,.039,.038],[1.018,.038,.039],[1.08,0]],E2=[[-.188,0],[-.136,.042],[-.067,.066,.071],[.018,.073,.083],[.167,.073,.08],[.37,.068,.073],[.62,.061,.063],[.82,.057,.059],[.879,.059,.06,.001],[.928,.055,.058],[1.015,.054,.057],[1.093,.04,.041],[1.18,0]],C2=[[-.18,0],[-.132,.04],[-.067,.067,.072],[.08,.075,.081],[.31,.072,.075],[.529,.066,.071],[.571,.069,.072],[.602,.069,.072],[.606,.051,.053],[.801,.045,.045],[1,.042],[1.113,0]],R2=[[-.17,0],[-.074,.041,.047],[.002,.055,.058],[.085,.056,.057],[.124,.059,.06,.002],[.188,.055,.057],[.32,.057,.057],[.58,.049,.051],[.786,.044,.045],[.826,.047,.047],[.86,.045,.045],[.87,.038,.039],[.985,.038,.039],[.99,.027,.027],[1.055,0]],I2=[[-.148,0],[0,.041,.042],[.134,.046,.046],[.279,.045,.043],[.6,.034,.036],[.91,.027,.028],[1,.026],[1.083,0]],P2=[[-.24,0],[0,.029,.021],[.26,.041,.029],[.53,.043,.027],[.76,.037,.025,.006],[.935,.031,.022,.013],[1,.021,.014,.018],[1.035,0]],L2=[[-.003,0,0,.062],[.004,.051,.134,.062],[.145,.054,.136,.063],[.184,.053,.136,.063],[.213,.052,.132,.063],[.33,.054,.132,.062],[.432,.053,.125,.056],[.51,.051,.108,.043],[.589,.051,.089,.028],[.706,.05,.071,.013],[.804,.049,.061,.005],[.89,.048,.056],[.96,.045,.05],[1,.04,.045],[1.015,0]],D2=i=>i.filter((e,t)=>t===0||t===i.length-1||t%2===1),U2=i=>i.filter((e,t)=>t!==0&&t!==i.length-1?t%3!==2:!0),Nl=[w2,T2,A2,E2,C2,R2,I2,P2,L2],F2=i=>i.filter((e,t)=>t===0||t===i.length-1||t%4===2),N2=[Nl,Nl.map(U2),Nl.map(D2),Nl.map(F2)];function Ed(i,e,t){let n=N2[i];return{thigh:n[0],calf:n[t?2:1],arm:n[e?4:3],lower:n[e?6:5],hand:n[7],foot:n[8]}}var Th=new Map;function Cd(i,e,t){let n=i*8+4*Number(e)+t;if(Th.has(n))return Th.get(n);let r=i===1,s=i===2,o=i===3,a=r?-.37:s?-.55:o?-.124:-.165,h=r?.192:s?.209:o?.159:e?.158:.173,c=r?.143:s?.181:o?.113:.13,f=[[a,0],[a,h,c],[a+.015,h+.002,c+.001],[a+.02,h,c],[a*.42,r?.18:.171,s?.14:.126],[.041,.169,.13],[.1,.163,.119],[.147,.168,.122,.002],[.207,.162,.119],[.354,e?.142:.156,.112],[.51,e?.152:.17,.12,.004],[.672,.184,.135,.006],[.788,.204,.125,.006],[.84,.211,.115,.003],[.876,.208,.108],[.902,.198,.102],[.928,.169,.095],[.951,.133,.084],[.973,.103,.077],[.987,.083,.068],[.996,.071,.065],[1.003,.073,.066],[1.023,.07,.063],[1.026,.054,.055],[1.059,0]],d=t===0?f:f.filter((u,l)=>(t===1?[0,1,3,4,5,7,9,11,12,13,15,16,18,19,20,22,24]:t===2?[0,1,4,6,9,11,13,15,16,19,22,24]:[0,1,6,9,13,16,19,24]).includes(l));return Th.set(n,d),d}var Rd=[8199997,12728927,11094626,14977688,9381703,13587570,13074317,9782874,6954294,14249861,15244199,11353176,12071258,14646672];var us=F,fs=Fe,Ah=1,Eh={mode:"color"},B2=new fs(2630441),O2=Rd.map(i=>new fs(i)),z2=new fs(16775661),V2=new fs(16777215),Id=.8;function Ld(i,e){return Eh.mode==="charcoal"?e.copy(B2):e.copy(Eh.mode==="ivory"?z2:O2[i]).lerp(V2,Eh.mode==="ivory"?0:.045*bt.value)}var Dd=`
attribute float personId;
varying vec2 snIdentity;
vec2 encodedPerson(){return vec2(mod(personId,256.),floor(personId/256.))/255.;}
`,k2=new vt({side:xt,vertexShader:Dd+`
 void main(){
  snIdentity=encodedPerson();
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`varying vec2 snIdentity;
 void main(){gl_FragColor=vec4(snIdentity,0.,1.);}`});function Pd(i,e){i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=Dd+t.vertexShader.replace("#include <begin_vertex>",`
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
   #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"figure-outline-80"}function Ud(i,e){let t=new ct,n={snBodyMask:{value:null},snSize:{value:new ve(1,1)},snScale:{value:1},snFlat:{value:0},snOn:{value:0}},r={side:xt,transparent:!0,toneMapped:!1,forceSinglePass:!0},s=new pn({...r,vertexColors:!0,opacity:Id,colorWrite:!1}),o=new pn({...r,vertexColors:!0,opacity:Id,depthWrite:!1});Pd(s,n),Pd(o,n);let a=[s,o];a.isMeshBasicMaterial=!0,Object.defineProperty(a,"clippingPlanes",{set(W){s.clippingPlanes=o.clippingPlanes=W},get(){return o.clippingPlanes}}),t.addGroup(0,0,0),t.addGroup(0,0,1);let h=new je(t,a);h.name="Scale figures",h.frustumCulled=!1,h.renderOrder=-.5,i.add(h);let c=new Qt,f=new je(t,k2);f.frustumCulled=!1,f.layers.enableAll(),c.add(f),c.matrixWorldAutoUpdate=!1;let d=[],u=new ve,l=new fs,p=0,x="",g=1e9;h.onBeforeRender=(W,ee,q,ne,ie)=>{if(ie!==s)return;let j=W.getRenderTarget();j?u.set(j.width,j.height):W.getDrawingBufferSize(u);let Le=q.projectionMatrix.elements,ze=q.isOrthographicCamera?1:0;n.snFlat.value=ze,n.snScale.value=Le[5]*u.y*.5,n.snSize.value.copy(u);let R=n.snScale.value/(ze?1:Math.max(.3,g));if(n.snOn.value=R>22?1:0,!n.snOn.value)return;let S=d.find(Ie=>Ie.width===u.x&&Ie.height===u.y);S||(d.length>1&&d.shift().dispose(),S=new Nt(u.x,u.y,{format:Dt,type:bn,depthBuffer:!0,minFilter:Yn,magFilter:Ft,generateMipmaps:!0}),d.push(S)),n.snBodyMask.value=S.texture;let G=p+"/"+q.uuid+"/"+u.x+"/"+q.matrixWorld.elements.join();if(G===x)return;x=G;let $=W.getActiveCubeFace(),oe=W.getActiveMipmapLevel(),Q=W.getClearAlpha(),De=W.autoClear,pe=W.shadowMap.enabled,Ee=W.localClippingEnabled;W.getClearColor(l),f.matrixWorld.copy(h.matrixWorld),W.shadowMap.enabled=!1,W.autoClear=!0,W.setClearColor(0,0),W.setRenderTarget(S),W.render(c,q),W.setRenderTarget(j,$,oe),W.setClearColor(l,Q),W.autoClear=De,W.shadowMap.enabled=pe,W.localClippingEnabled=Ee};let m=(W,ee)=>new mt(W,ee).setUsage(go),b=0,M=0,y,A,T,C,I=0,v,_,E,L,U,N=new us,B=new us,P=new us,O=new us,z=new us,k=new fs;function Y(W){if(M>=W)return;M=Math.max(W,M*2,4096);let ee=m(new Float32Array(M*3),3),q=m(new Float32Array(M*3),3),ne=m(new Uint32Array(M*6),1),ie=m(new Float32Array(M),1);y&&(ie.array.set(C.array),ee.array.set(y.array),q.array.set(A.array),ne.array.set(T.array),t.dispose()),y=ee,A=q,T=ne,C=ie,t.setAttribute("personId",C),t.setAttribute("position",y),t.setAttribute("color",A),t.setIndex(T)}let Z=[],fe=0,_e=1/0;function Se(W,ee,q){let ne=Z[fe++];return ne&&ne.off===b&&ne.start===I&&ne.key===W&&ne.stride===ee&&ne.amount===q?!0:(Z[fe-1]={off:b,start:I,key:W,stride:ee,amount:q},_e=Math.min(_e,I),!1)}let Ne=new Map;for(let W of[5,6,8,10,12,14,16,20,24,40])Ne.set(W,Array.from({length:W},(ee,q)=>[Math.cos(2*Math.PI*q/W),Math.sin(2*Math.PI*q/W)]));function J(W){b=I=fe=0,_e=1/0,g=1e9,W&&z.setFromMatrixPosition(W.matrixWorld),h.visible=!1}function se(W,ee,q){k.copy(W),_=Ne.get(q),v=q,U=ee.y,L=Ah++,Ah>65e3&&(Ah=1),g=Math.min(g,Math.max(.3,z.distanceTo(ee)-1)),E=1.04-.16*bt.value-.05*(Mo?.value||0)}let me=new us(1,0,0);function xe(W,ee,q,ne=me,ie=1,j=v){let Le=q.length,ze=j===v?_:Ne.get(j);Y(b+Le*j);let R=Se(null,j,Le);R&&(I+=6*(Le-1)*j),P.subVectors(ee,W);let S=Math.max(1e-5,P.length());P.multiplyScalar(1/S),N.copy(ne).addScaledVector(P,-P.dot(ne)),N.lengthSq()<.025&&(N.set(0,0,1),Math.abs(P.z)>.9&&N.set(0,1,0),N.addScaledVector(P,-P.dot(N))),N.normalize(),B.crossVectors(P,N).normalize();let G=y.array,$=A.array,oe=C.array,Q=T.array,De=N.x,pe=N.y,Ee=N.z,Ie=B.x,de=B.y,we=B.z,He=k.r*E,Pe=k.g*E,ge=k.b*E;for(let Ge=0;Ge<Le;Ge++){let V=q[Ge],he=V[1]*ie,Me=(V[2]??V[1])*ie;O.copy(W).addScaledVector(P,S*V[0]).addScaledVector(B,ie*(V[3]||0)).addScaledVector(N,ie*(V[4]||0));let Ce=O.x,le=O.y,re=O.z;for(let Ue=0;Ue<j;Ue++){let Ye=he*ze[Ue][0],Ze=Me*ze[Ue][1],st=3*b;G[st]=Ce+De*Ye+Ie*Ze,G[st+1]=le+pe*Ye+de*Ze,G[st+2]=re+Ee*Ye+we*Ze;let Zt=.758+.145*(G[st+1]-U);if($[st]=He*Zt,$[st+1]=Pe*Zt,$[st+2]=ge*Zt,oe[b]=L,!R&&Ge>0){let Ht=Ue===j-1?b+1-j:b+1;Q[I++]=b-j,Q[I++]=b,Q[I++]=Ht-j,Q[I++]=b,Q[I++]=Ht,Q[I++]=Ht-j}b++}}}function ye(W,ee,q,ne,ie,j){let{p:Le,index:ze}=j,R=b;Y(b+Le.length/3);let S=y.array,G=A.array,$=Se(ze,0,ze.length);for(let oe=0;oe<Le.length;oe+=3){let Q=Le[oe]*ie,De=Le[oe+1]*ie,pe=Le[oe+2]*ie,Ee=3*b;S[Ee]=W.x+ee.x*Q+q.x*De+ne.x*pe,S[Ee+1]=W.y+ee.y*Q+q.y*De+ne.y*pe,S[Ee+2]=W.z+ee.z*Q+q.z*De+ne.z*pe;let Ie=E*(.758+.145*(S[Ee+1]-U));G[Ee]=k.r*Ie,G[Ee+1]=k.g*Ie,G[Ee+2]=k.b*Ie,C.array[b++]=L}if($)I+=ze.length;else for(let oe=0;oe<ze.length;oe++)T.array[I++]=R+ze[oe]}let qe=[[0,0],[.067,.5],[.25,.866],[.5,1],[.75,.866],[.933,.5],[1,0]],rt=(W,ee,q,ne=q,ie=me,j=v)=>xe(W,ee,qe.map(([Le,ze])=>[Le,q*ze,ne*ze]),ie,1,j),D=(W,ee,q,ne=q,ie=me,j=v)=>xe(W,ee,[[-.07,0],[0,q],[.62,q*.38+ne*.62],[1,ne],[1.08,0]],ie,1,j);function ae(){if(p++,Z.length=fe,h.visible=b>0,b!==0){_e<I&&(T.clearUpdateRanges(),T.addUpdateRange(_e,I-_e),T.needsUpdate=!0),t.setDrawRange(0,I),t.groups[0].count=t.groups[1].count=I,C.clearUpdateRanges(),C.addUpdateRange(0,b),C.needsUpdate=!0;for(let W of[y,A])W.clearUpdateRanges(),W.addUpdateRange(0,b*3),W.needsUpdate=!0}}return{start:J,end:ae,mesh:h,loft:xe,ball:rt,link:D,local:se,ink:k,form:ye}}var Fd=()=>!1;var Si=F,{cos:Dn,sin:ht,PI:Ol,sqrt:G2,abs:nb,max:Kn,min:Rh}=Math,H2=2*Ol,Bl=(i,e,t)=>i+(e-i)*t;function Ch(i,e,t,n,r){let s=e.clone().sub(i),o=Kn(1e-4,s.length());s.divideScalar(o);let a=Rh(o,Kn(0,(n*n-r*r+o*o)/(2*o))),h=G2(Kn(5e-5,n*n-a*a));return t.addScaledVector(s,-s.dot(t)).normalize(),i.clone().addScaledVector(s,a).addScaledVector(t,h)}function Nd(i){return i=i^61^i>>>16,i=Math.imul(i,9),i=i^i>>>4,i=Math.imul(i,668265261),(i^i>>>15)>>>0}function zl(i,e,t){let n=Ud(i,e),r=bd(i,e,t),{loft:s,link:o,ball:a}=n,h=new Fe,c=new Si,f=new Si,d=new Si,u=new ft,l=new Si(0,1,0),p=new Fe(16777215),x={theatre:[.39,.35],lecture:[.39,.354],bench:[.45,.42]},g=!1,m=1,b=1;function M(y,A,T,C,I,v,_,E,L,U,N){let B=N.identity,P=Nd(B+414),O=Nd(13*B+27),z=x[N.place],k=L===0,Y=L===2,Z=N.guide,fe=Z?.story.task,_e=N.coat||N.job,Se=Z?.wave||0,Ne=Z?.activity||0,J=d.set(A,T,C).distanceToSquared(c),se=g?m*m:J*b,me=Fd(),xe=se>1500,ye=se>(me?126:60),qe=se>(me?40:16),rt=xe?5:ye?me?8:6:qe?10:14,D=k?N.gait??1:0,ae=N.pivot||0,W=N.speak||0,ee=N.nod||0,q=(N.stride||(N.stair?.66:1.33))/1.33,ne=new Si(-Dn(I),0,ht(I)),ie=new Si(ht(I),0,Dn(I)),j=(We,hn,ei=0)=>new Si(A,T,C).addScaledVector(ne,_*We).addScaledVector(l,_*hn).addScaledVector(ie,_*ei),Le=(We,hn,ei)=>r.point(We,u,hn.x,hn.y,hn.z,ei*_);r.begin(y,A,T,C,k?E:f),Ld(Z?.story.ink!=null?Z.story.ink:N.place==="bench"?5*B%14:N.music?P%2?0:8:_e?N.job==="barista"?1:5:(P>>>7)%14,h),N.job==="chef"&&h.lerp(p,.62),n.local(h,d,xe?5:ye?6:12);let ze=Td(N,O),R=xe?3:ye?2:qe?1:0,S=ze===1||ze===4||O%3===1,G=_e?4:P%8,$=!fe&&!Y&&!k&&G===1,oe=!fe&&!Y&&(_e||G===3),Q=!!fe||!oe&&(G===2||G===6),{thigh:De,calf:pe,arm:Ee,lower:Ie,hand:de,foot:we}=Ed(R,Q,S),He=(S?.936:1.024)*(.97+P%9*.012),Pe=H2*v,ge=U*(1.13+.06*(P%5))+B*2.349,Ge=.5+.5*ht(ge),V=.006*ht(ge*1.409),he=O&8?1:-1,Me=he*(.022+.006*(P%4)),Ce=Y?(N.step??.44)/_+.095:k?.944-D*(.012+.016*Dn(Pe*2))-.014*ae:.944,le=Y?0:k?Bl(Me+.014*ht(.91*ge)-.022*he*W,.024*ht(Pe-.2),D)+ae*.019*ht(Pe):Me+.007*ht(.54*ge),re=fe?(fe==="pulse"?.222:.09)+.171*Ne:k?.022+.041*D+.027*W+.012*ee:Y?.014+.06*ht(ge*.66):_e?.063:.013+.007*Ge+.006*(O%6),Ue=k?-.049*D*Dn(Pe-.23)+he*.022*W+.007*ht(.61*ge):.009*ht(ge)+.007*(O%5-2),Ye=.156*He,Ze=Ce+.491-.99*re*re+V,st=j(le,Ce),Zt=j(le*.83,Ze+.077,re),Ht=j(le*.78,Ze,re),Gn=_*He;s(st,Zt,Cd(fe?3:oe?1:$?2:0,S,R),ne,Gn,xe?6:ye?8:qe?14:20);let Tn=j(.65*le+.004*ht(ge*.53),Ze+.223-.065*re,re+.038+.075*Ne),Xi=c.clone().sub(Tn),_s=Z&&se<42?-.97*Xi.dot(ne)/Kn(.3,Math.hypot(Xi.x,Xi.z))*Rh(1,(42-se)/22):0,Mr=(fe?(1-Se)*.07+Se*_s*.84:Z?_s*.82:.085*ht(ge*.36))+(N.glance||0)+(k?.08*ht(.41*ge):.106*ht(.59*ge))+(P%7-3)*.025,Io=ee*.129+(fe?(.34+.44*Ne)*(1-.83*Se):Y?.074+.084*ht(ge*.71):.028+.038*ht(.76*ge)),br=k?.018*D*ht(Pe)-.026*W:-.033*he+.022*ht(ge*.41),ys=j(.72*le,Ze+.167-.037*re,re+.011+.04*Ne);xe||o(Ht,ys,.069*_,.055*_,ne,rt),o(ys,Tn,.054*_,.048*_,ne,rt);let Po=Ad(n,Tn,_,ne,ze,R,Mr,Io,br);N.job==="chef"&&s(j(.65*le,Ze+.29,re+.038),j(.65*le,Ze+.43,re+.038),[[0,.093],[.3,.1],[.51,.126],[.86,.12],[1,.08],[1,0]],ne,_,14),Z&&(Z.drawn=!0,Z.crown.copy(Po).addScaledVector(l,.014)),Le(0,Tn,.115),Le(1,Zt,.06),Le(2,Ht,.162),Le(3,st,.115);for(let We of[-1,1]){let hn=We===he,ei=k||Y?0:hn?.007:-.008,Ci=We<0?4:10,Ms=j(le+We*.081*He,Ce+ei,-Ue*We*.34),qi,w,H=0;if(Y)qi=j(We*.117,Ce-.028,z?z[0]:.425),w=j(We*.135,.081,z?z[1]+.02*(O%2):.444+.08*(O%2)+We*.026);else{let Be=((v+(We===1?0:.5))%1+1)%1,et=Kn(0,(Be-.6)/.4),nt=et*et*(3-2*et),Xe=ht(Ol*et),Oe=.3*1.33*q,ut=k?Bl(We*.061,(Be<.6?Oe-1.33*q*Be:-Oe+2*Oe*nt-.041*Xe)/_,D):(hn?-.066:.119)+(P%3-1)*.023,lt=k?E.y*ut:0;if(k){let Hn=Kn(0,Rh(1,(Be-.497)/.34)),Xt=Be<.12?1-Be/.12:Be>.84?(Be-.84)/.16:0;H=D*(.51*ht(Ol*Hn)**2-.153*ht(Ol*.5*Xt)**2)}let Wt=(H>0?.181:-.063)*ht(H)+.06*Xe*Xe*D+.056*ae*Kn(0,We*ht(Pe))**2;w=j(We*(k?.073:hn?.1:.132),.082+lt+(k?Wt:0),ut),qi=Ch(Ms,w,ie.clone().addScaledVector(ne,We*(hn?.17:.24)),.437*_,.43*_)}s(Ms,qi,De,ne,Gn,rt),s(qi,w,pe,ne,Gn,rt);let K=l.clone().multiplyScalar(Dn(H)).addScaledVector(ie,ht(H)),te=w.clone().addScaledVector(K,-.084*_),X=ne.clone().applyAxisAngle(l,-We*(k?.08:hn?.14:.245));s(te,w.clone().addScaledVector(K,.038*_),we,X,_,rt),Le(Ci,Ms,.075),Le(Ci+1,qi,.05),Le(Ci+2,w,.051);let ue=j(le*.82+We*Ye,Ze-.021-ei,re+Ue*We),ce=j(.48*le+We*.219,Ze-.563-ei,re+(hn?.047:.102)+.013*Ge),Te,be,Ve=N.action==="coffee"||N.action==="food";if(fe&&We!==Z.hand)ce.copy(Z.wrist),Te=Ch(ue,ce,ne.clone().multiplyScalar(.47*We).addScaledVector(l,-.88).addScaledVector(ie,-.43),.317*_,.293*_),Z.shoulder.copy(ue),Z.elbow.copy(Te),be=ce.clone().addScaledVector(ie,.051*_);else if(Z&&We===Z.hand){let Be=fe?.52:.147+.039*Ge,et=Bl(Be,1.86,Se),nt=Bl(-Be*.5,3.03+Z.swing,Se);Te=j(le*.82+We*(Ye+.296*ht(et)),Ze-.297*Dn(et),re+.04+.046*Se),ce.copy(Te).addScaledVector(ne,_*We*.262*ht(nt)).addScaledVector(l,-_*.262*Dn(nt)).addScaledVector(ie,_*(.08+.052*Se)),be=ce.clone().addScaledVector(ne,_*We*.162*ht(nt)).addScaledVector(l,-_*.162*Dn(nt)).addScaledVector(ie,.03*_),Z.palm.copy(be)}else{let Be=N.cue==null&&!Y&&!Z&&O%3===1&&We===(P%2?-1:1),et=N.cue==null&&!Y&&!Z&&!_e&&!Ve&&!$&&!Be&&(O>>>10)%4===0&&We===he,nt=Ve&&We>0?Kn(0,ht(ge*.698))**4:0;if(k){let Xe=-We*Dn(Pe-.32)*D,Oe=-.09-.06*D+.449*Xe,ut=Oe+.245+.072*D+.149*Kn(0,Xe)+.069*(1-D)*ht(ge*.47+We);Te=ue.clone().addScaledVector(ie,.308*_*ht(Oe)).addScaledVector(l,-.308*_*Dn(Oe)).addScaledVector(ne,We*.049*_),ce.copy(Te).addScaledVector(ie,.262*_*ht(ut)).addScaledVector(l,-.262*_*Dn(ut)).addScaledVector(ne,We*.009*_)}else if(N.music){let Xe=P%2===0?1:-1,Oe=.14*ht(U*3.8+.56*ht(U*.56)+B*.071);We===Xe?(ce.copy(j(Xe*.32,Ze+.016,.32)),a(j(-.04*Xe,Ze+.036,.177),j(.251*Xe,Ze+.062,.282),.066,.048,l,12),o(j(.171*Xe,Ze+.053,.258),j(.47*Xe,Ze+.124,.367),.023,.014,l,8)):(ce.copy(j(Xe*(.006+Oe*.39),Ze-.185+Oe,.314)),o(ce,j(Xe*(.246+Oe*.39),Ze+.381+Oe,.234),.008,.006,ne,6))}else Ve&&We>0?ce.copy(j(.124,Ze-.255+.33*nt,re+.354-.144*nt)):Y?ce.copy(j(.137*We,Ce+.157+.036*Ge,re+.306)):et?(ce.copy(j(le+.157*We,Ce+.046,.078)),be=j(le+.116*We,Ce-.059,.074)):(Be||_e)&&ce.copy(j(We*(.271+.057*Ge),Ze-.384+.218*Ge,re+.312+.073*Ge));if(W>0&&We===he&&!Z&&!Ve){let Xe=.5+.5*ht(4.81*U+B);ce.lerp(j(We*(.192+.101*Xe),Ze-(Y?.222:.313)+.132*Xe,re+.34+.051*Ge),W),Te=null}Te||(Te=Ch(ue,ce,ie.clone().negate().addScaledVector(l,-.91).addScaledVector(ne,We*.3),.307*_,.266*_))}if(s(ue,Te,Ee,ne,Gn,rt),s(Te,ce,Ie,ne,Gn,rt),!be){let Be=new Si().subVectors(ce,Te).normalize();Be.addScaledVector(l,k?-.3:-.16).addScaledVector(ne,-We*.126),!Y&&!Ve&&Be.addScaledVector(ie,-.134),be=ce.clone().addScaledVector(Be.normalize(),_*(Ve?.091:k?.128:.149))}let Je=We===Z?.hand,ke=Je?ne.clone().multiplyScalar(Se).addScaledVector(ie,1-Se).normalize():ie.clone().addScaledVector(ne,-We*.31).normalize(),ot=Je&&!ye?Et.smoothstep(Se,.19,.77):0;if(ot>0){let Be=be.clone().sub(ce),et=new Si().crossVectors(Be,ie).normalize();et.dot(ne)<0&&et.negate();let nt=ce.clone().lerp(be,1-.34*ot);s(ce,nt,de,et,Gn,rt);for(let ut=0;ut<4;ut++){let lt=We*(ut-1.5)*_,Wt=[1.025,1.09,1.057,.966][ut],Hn=ce.clone().addScaledVector(Be,.426).addScaledVector(et,lt*.018),Xt=ce.clone().addScaledVector(Be,Wt).addScaledVector(et,lt*(.018+.013*ot));a(Hn,Xt,(ut===3?.01:.0115)*_,.011*_,ie,6)}let Xe=ce.clone().lerp(nt,.37).addScaledVector(et,-We*.017*_),Oe=ce.clone().lerp(be,.68).addScaledVector(et,-We*(.042+.032*ot)*_);a(Xe,Oe,.016*_,.015*_,ie,8)}else if(xe||s(ce,be,de,ke,Gn,rt),!ye){let Be=ce.clone().lerp(be,.24).addScaledVector(ke,.012*_),et=ce.clone().lerp(be,.68).addScaledVector(ke,.046*_);a(Be,et,.015*_,.016*_,ne,6)}if(Ve&&We>0&&(!Z||We!==Z.hand)){let Be=be.clone().addScaledVector(ie,.019);s(Be.clone().addScaledVector(l,-.062),Be.clone().addScaledVector(l,.065),[[0,0],[0,.04],[.91,.052],[.916,.056],[1,.056],[1,0]],ne,_,10)}if(Le(Ci+3,ue,.056),Le(Ci+4,Te,.042),Le(Ci+5,be,.036),N.dog&&We===1){let Be=.272+.019*ht(Pe*4),et=j(.58,Be,.79);o(ce,et,.006,.006,ne,6),a(j(.58,Be,.421),j(.58,Be,.93),.096,.129,ne,10),a(j(.58,Be,.808),j(.58,Be+.248,.897),.091,.095,ne,10),o(j(.58,Be+.151,.889),j(.58,Be+.14,1.055),.059,.041,ne,8),o(j(.58,Be,.505),j(.58,Be+.174,.293),.033,.011,ne,8);for(let nt of[-1,1])for(let Xe of[-1,1])o(j(.58+nt*.056,Be,.68+Xe*.152),j(.58+nt*.066,.026+.06*Kn(0,Xe*nt*Dn(1.8*Pe)),.68+Xe*.152+Xe*nt*.082*ht(1.8*Pe)),.036,.02,ne,6)}}}return{start(y){if(r.reset?.(),n.start(y),!y)return;c.setFromMatrixPosition(y.matrixWorld);let A=y.projectionMatrix.elements;g=!!y.isOrthographicCamera,m=1.73/A[5],b=(1.73/A[5])**2},pose:M,end(){n.end(),r.end()}}}var Vl=F,{sin:wo,cos:Ih,PI:kl}=Math;function Bd(i,e,t,n){let r=new Rt,s=new Rt,o=new Rt;i.add(r),e.add(s),e.add(o);let a=new Vl,h=t.actors.map(([B,P,O,z,k,Y,Z],fe)=>{let _e=new Vl(B,O+.012,-P),Se=new Vl(z,O+.012,-k),Ne=Se.distanceTo(_e);Rl.has(fe)&&(_e.add(Rl.get(fe)),Se.add(Rl.get(fe)));let J=!!Z?.job||O>2&&Y===1&&Math.abs(O/3.6576-Math.round(O/3.6576))<1e-5,se=Y===2?qf(B,O,-P):null;return B===23.68&&P===8.29&&(_e.x-=.14,Z={...Z,face:-.88,action:"coffee"}),{indoor:J,identity:fe+36,dog:fe%17===3&&O<.04&&Y===0,a:_e,b:Se,l:Ne,speed:.79+fe*31%49*.01,k:.887+.14*(fe*11%23/22),mode:Y,face:fe*2.399,...se,...Z}}),c=h.filter(B=>B.indoor).length,f=zl(r,h.length-c),d=zl(r,c,!0),u=[],l=new Fe;function p(B,P,O,z,k){B.index&&(B=B.toNonIndexed()),B.translate(P,O,z),l.setHex(k);let Y=[];for(let Z=0;Z<B.attributes.position.count;Z++)Y.push(...l.toArray());B.setAttribute("color",new Ke(Y,3)),u.push(B)}function x(B,P,O,...z){p(new qt(B,P,O),...z)}x(1.83,.4,4.38,0,.53,0,10333353),x(1.77,.29,4.11,0,.775,-.04,14278364),x(1.67,.55,2.34,0,1.127,-.21,2635839),x(1.65,.103,2.21,0,1.423,-.23,11847629);for(let B of[-1,1]){p(new qt(1.65,.05,.9).rotateX(.71*B),0,1.13,-.22+B*1.43,2703431),x(.054,.56,.096,B*.84,1.12,-.27,2633773);for(let P of[-1,1])p(new In(.327,.327,.215,12).rotateZ(kl/2),B*.843,.325,P*1.43,2106152),p(new In(.195,.195,.016,10).rotateZ(kl/2),B*.957,.325,P*1.43,10791332),x(.43,.145,.07,B*.61,.692,P*2.19,P>0?16774608:15945016)}let g=[],m=[16777215,2519930,14080219,5924713,11755608,3687505,15129293];for(let[B,P,O,z,k,Y,Z]of t.routes)for(let fe=0;fe<Z;fe++){let _e=(B==="W Kingston Av"?27:B==="W Park Av"?14:0)+fe*4.48+O*1.89+P*1.18;g.push({sign:P,length:z,center:k,points:Y,phase:_e})}let b=new on(Cl(u),new mn({vertexColors:!0,roughness:.39,metalness:.18}),g.length);b.frustumCulled=!1,b.receiveShadow=!0,s.add(b);let M=document.createElement("canvas");M.width=M.height=128;let y=M.getContext("2d"),A=y.createRadialGradient(64,64,4,64,64,64);A.addColorStop(0,"white"),A.addColorStop(.44,"#ffffffaa"),A.addColorStop(1,"#ffffff00"),y.fillStyle=A,y.fillRect(0,0,128,128);let T=new On(M),C=new on(new en(3.35,6.79).rotateX(-kl/2),new pn({color:1975090,transparent:!0,depthWrite:!1,opacity:.7,map:T}),g.length),I=new on(new en(3,6).rotateX(-kl/2),new pn({color:16768946,map:T,transparent:!0,depthWrite:!1,blending:qn}),g.length);C.frustumCulled=I.frustumCulled=!1,s.add(C,I);let v=new yt;g.forEach((B,P)=>b.setColorAt(P,l.setHex(m[P%7])));let _=new ct,E=new mt(new Float32Array(144),3);_.setAttribute("position",E);let L=new je(_,new pn({color:3949633,side:xt}));L.frustumCulled=!1,o.add(L);let U=new Vl;function N(B,P){if(r.visible){f.start(P),d.start(P);let O=0,z=0;for(let k of h){if(k.a.y>n.constant-.23||!e.visible&&k.a.y<-.012)continue;let Y=k.face,Z=B*k.speed/1.33+k.identity*.557;if(k.mode)U.copy(k.a);else{let _e=(B*k.speed/k.l+k.identity*.761)%2,Se=_e<1;if(U.lerpVectors(k.a,k.b,Se?_e:2-_e),a.subVectors(k.b,k.a).multiplyScalar((Se?1:-1)/k.l),Y=Math.atan2(a.x,a.z),k.stair){let[Ne,J,se,me]=k.stair,xe=J/(me-1),qe=(k.l*(Se?_e:2-_e)-Ne)/xe+.5;if(U.y+=se/me*Et.clamp(qe,0,me),U.y>n.constant-.23)continue;Z=(Se?1:-1)*(qe-.5)*.5,k.grade=qe>.1&&qe<me-.1?(Se?1:-1)*se/me:0}}(k.indoor?d:f).pose(k.indoor?z++:O++,U.x,U.y,U.z,Y,Z,k.k,a,k.mode,B,k)}f.end(),d.end()}if(s.visible&&e.visible){g.forEach(({sign:O,length:z,center:k,points:Y,phase:Z},fe)=>{let _e=Et.euclideanModulo(k/z+(B-Z)*O/54,1)*(Y.length-1),Se=Math.floor(_e),Ne=Y[Se],J=Y[Se+1],se=_e-Se,me=Y[Math.max(0,Se-1)],xe=Y[Math.min(Y.length-1,Se+2)],ye=Math.atan2(O*(xe[0]-me[0]),O*(me[1]-xe[1]));v.position.set(Ne[0]+(J[0]-Ne[0])*se,-.205,-Ne[1]-(J[1]-Ne[1])*se),v.rotation.y=ye,v.scale.set(1,1+fe%3*.053,1),v.updateMatrix(),b.setMatrixAt(fe,v.matrix),v.position.y=-.179,v.updateMatrix(),C.setMatrixAt(fe,v.matrix),v.translateZ(3.92),v.updateMatrix(),I.setMatrixAt(fe,v.matrix)});for(let O of[b,C,I])O.instanceMatrix.needsUpdate=!0;I.material.opacity=.54*bt.value,I.visible=bt.value>.02}if(o.visible&&e.visible){L.visible=bt.value<.86&&n.constant>29;for(let O=0;O<8;O++){let z=B*.118-O*.069,k=Ih(z)*(43+O*.7),Y=wo(z)*32+O*.61,Z=32+1.54*wo(1.68*z+O),fe=.24*wo(B*7.15+O*3.7);for(let _e=0;_e<2;_e++){let Se=O*6+3*_e,Ne=_e?1:-1;E.setXYZ(Se,k,Z,Y),E.setXYZ(Se+1,k+.47*Ne*Ih(z),Z+fe,Y+.47*Ne*wo(z)),E.setXYZ(Se+2,k+.21*wo(z),Z,Y-.21*Ih(z))}}E.needsUpdate=!0}}return{pedestrians:r,traffic:s,sky:o,update:N}}var Od={palette:{wood:11045746,stone:15263458,metal:3882818,accent:12071258,soft:15186371,flowers:[14712987,15975375,12071258,16445678],blossom:[15976915,15312824,16510704]},items:[["pingpong",-27,-.012,-3,0,1],["chess",-20,-.012,-27,.4,1],["swingFrame",-29,-.012,5,1.571,1],["planter",-28.2,-.012,-27.5,0,1],["settee",-25.85,-.012,-27.5,0,1],["library",-11.05,.002,3,1.571,1],["armchair",-9.4,.002,3.95,2.271,1],["armchair",-9.4,.002,2.05,.871,1],["floorLamp",-10.9,.002,1.55,1.571,1],["cafe",-10.906,.002,18.17,.3,1],["cafe",-8.306,.002,18.17,1.2,1],["piano",-1.914,.002,-14.713,0,1],["pot",-3.114,.002,-14.913,0,.9],["pot",-.714,.002,-14.913,1,.9],["rug",9.039,-.012,-2.908,.4,1],["sofa",8.474,-.012,-4.243,.4,1],["lowTable",9.039,-.012,-2.908,.4,1],["armchair",8.466,-.012,-1.309,3,1],["armchair",10.585,-.012,-2.204,-2.2,1],["floorLamp",6.955,-.012,-3.601,.4,1],["pot",10.028,-.012,-5.063,.4,.9],["treeBowl",-2.113,.028,26.276,.1,.95],["treeBowl",.892,.028,26.175,1.1,.8],["planter",6.8,-.012,28.2,0,1],["settee",9.15,-.012,28.2,0,1],["picnic",-22,-.012,14.4,.3,1],["picnic",-28,-.012,20,-.2,1],["rug",6.134,-.012,8.089,-.5,1],["sofa",6.83,-.012,6.817,-.5,1],["lowTable",6.134,-.012,8.089,-.5,1],["armchair",4.526,-.012,8.635,2.1,1],["armchair",6.544,-.012,9.737,-3.1,1],["floorLamp",5.382,-.012,6.025,-.5,1],["pot",8.437,-.012,7.524,-.5,.9],["firebowl",-19.237,-.012,-8.24,0,1],["settee",-19.237,-.012,-6.49,3.142,1],["settee",-20.987,-.012,-8.24,1.571,1],["settee",-17.487,-.012,-8.24,-1.571,1],["highTable",9,-.012,-10,.2,1],["armchair",-9.459,.002,-7.285,2.2,1],["armchair",-8.541,.002,-8.715,-.2,1],["lowTable",-8.705,.002,-7.811,1,.8],["pot",-9.631,.002,-8.405,1,.8],["planter",-30,-.012,-13.8,1.571,1],["settee",-30,-.012,-16.15,1.571,1],["bikes",-31,-.007,28,1.571,1],["bikes",19.29,-.012,28.447,0,1],["streetTree",-10,-.012,29.6,0,1],["streetTree",4,-.064,31,0,1],["streetTree",-24,-.064,31.4,0,1],["planter",11.01,-.012,21.078,.6,1],["settee",12.949,-.012,19.751,.6,1],["planter",19.517,1.272,1.686,1.571,1],["settee",19.517,1.272,-.664,1.571,1],["blossom",2,-.012,-1,0,1],["swingFrame",-15.644,-.012,28.513,0,1],["planter",25.759,.939,-6.245,0,1],["settee",28.109,.939,-6.245,0,1],["chess",16.6,.939,-4,.2,1],["armchair",1.188,3.66,-23.349,1.5,1],["armchair",2.812,3.66,-23.851,-.9,1],["lowTable",2.103,3.66,-23.266,.3,.8],["pot",1.778,3.66,-24.317,.3,.8],["planter",17.18,3.66,-21.874,0,1],["settee",19.53,3.66,-21.874,0,1],["armchair",-10.611,3.66,9.68,1.2,1],["armchair",-8.911,3.66,9.68,-1.2,1],["lowTable",-9.761,3.66,10.03,0,.8],["pot",-9.761,3.66,8.93,0,.8],["picnic",24,3.66,-23,.2,1],["lounger",-2.085,3.66,-18.591,.5,1],["lounger",-.944,3.66,-19.214,.5,1],["rug",-24.99,7.318,7.1,.1,1],["sofa",-25.135,7.326,5.657,.1,1],["lowTable",-24.99,7.318,7.1,.1,1],["armchair",-26.009,7.318,8.458,2.7,1],["armchair",-23.721,7.318,8.228,-2.5,1],["floorLamp",-26.777,7.326,5.821,.1,1],["pot",-23.408,7.326,5.333,.1,.9],["planter",-28,7.346,15.2,1.571,1],["settee",-28,7.326,12.85,1.571,1],["cafe",.7,7.318,13,.3,1],["cafe",3.3,7.318,13,1.2,1],["treeBowl",4.872,7.318,9.325,0,1],["settee",2.372,7.318,9.525,1.571,1],["settee",7.372,7.318,9.525,-1.571,1],["library",-10,7.318,12.95,0,1],["armchair",-10.95,7.318,14.6,.7,1],["armchair",-9.05,7.318,14.6,-.7,1],["floorLamp",-8.55,7.318,13.1,0,1],["planter",14.8,7.326,-27,0,1],["settee",17.15,7.326,-27,0,1],["armchair",-3.833,7.318,12.169,1.4,1],["armchair",-2.167,7.318,11.831,-1,1],["lowTable",-2.93,7.318,12.343,.2,.8],["pot",-3.149,7.318,11.265,.2,.8],["pingpong",6,7.318,-13.2,.6,1],["chess",9.759,7.318,-12.748,.2,1],["pot",-27,7.326,4,0,1],["planter",4.81,7.318,-8.196,-.9,1],["settee",6.271,7.318,-6.356,-.9,1],["rug",10.566,10.983,-15.157,.1,1],["sofa",10.421,10.983,-16.6,.1,1],["lowTable",10.566,10.983,-15.157,.1,1],["armchair",9.547,10.983,-13.798,2.7,1],["armchair",11.835,10.983,-14.028,-2.5,1],["floorLamp",8.78,10.983,-16.435,.1,1],["pot",12.148,10.983,-16.924,.1,.9],["armchair",16.187,10.983,-15.491,1.2,1],["armchair",17.887,10.983,-15.491,-1.2,1],["lowTable",17.037,10.983,-15.141,0,.8],["pot",17.037,10.983,-16.241,0,.8],["planter",20.8,10.983,-17.3,0,1],["settee",23.15,10.983,-17.3,0,1],["cafe",-21.3,10.983,17.4,.3,1],["cafe",-18.7,10.983,17.4,1.2,1],["armchair",-11.677,10.983,8.819,1.7,1],["armchair",-10.185,10.983,8.004,-.7,1],["lowTable",-10.764,10.983,8.719,.5,.8],["pot",-11.291,10.983,7.754,.5,.8],["planter",9.5,10.983,3.2,1.571,1],["settee",9.5,10.983,.85,1.571,1],["pot",-8,10.983,6,0,1],["pot",5,10.983,-14,0,1],["rug",-13.98,14.641,-5.502,.2,1],["sofa",-14.268,14.641,-6.923,.2,1],["lowTable",-13.98,14.641,-5.502,.2,1],["armchair",-14.859,14.641,-4.048,2.8,1],["armchair",-12.605,14.633,-4.505,-2.4,1],["floorLamp",-15.885,14.641,-6.595,.2,1],["pot",-12.583,14.641,-7.418,.2,.9],["planter",-28,14.641,9.2,1.571,1],["settee",-28,14.661,6.85,1.571,1],["rug",26.9,14.661,-17.2,-1.571,1],["sofa",28.35,14.641,-17.2,-1.571,1],["lowTable",26.9,14.661,-17.2,-1.571,1],["armchair",25.65,14.661,-18.35,1.029,1],["armchair",25.65,14.661,-16.05,-4.171,1],["floorLamp",28.35,14.641,-18.85,-1.571,1],["pot",28.5,14.641,-15.45,-1.571,.9],["cafe",-28.148,14.641,20.229,1.871,1],["cafe",-28.148,14.641,17.629,2.771,1],["treeBowl",14.759,14.633,2.252,0,1],["settee",12.259,14.633,2.452,1.571,1],["settee",17.259,14.633,2.452,-1.571,1],["pot",-22,14.633,2.4,0,1],["lounger",23.363,14.641,-2.871,.2,1],["lounger",24.637,14.641,-3.129,.2,1],["pot",-28.4,14.661,3,0,1],["swingFrame",27,14.641,-26.5,1.571,1],["sedum",2.99,22.068,22.85,6.2,.95],["meadow",-25.75,22.096,21.35,5.46,.97],["sedum",-1.57,22.068,19.79,2.34,.88],["meadow",-2.95,22.068,18.47,1.61,.91],["sedum",-26.53,22.076,14.69,5.11,.98],["sedum",3.89,22.076,13.19,3.71,1.03],["sedum",8.33,22.076,17.03,5.72,.9],["sedum",-27.91,22.096,24.71,1.79,.86],["sedum",-28.03,22.076,12.77,2.47,1.04],["sedum",-6.25,22.068,17.33,3.81,.92],["sedum",2.03,22.068,18.11,2.07,.88],["sedum",23.93,22.076,-3.01,2.89,1.07],["sedum",23.51,22.11,-10.87,4.52,1.15],["meadow",-27.19,22.096,27.05,2.36,1],["meadow",-6.55,22.076,7.13,1.95,.98],["sedum",-26.05,22.076,23.39,3.55,1.06],["sedum",-24.97,22.076,25.79,3.96,.88],["sedum",3.23,22.068,20.51,.85,.93],["meadow",-18.37,22.076,-10.27,2.54,1],["meadow",28.67,22.076,-9.43,2,.93],["meadow",-4.15,22.068,16.31,3.77,1.05],["sedum",12.59,22.076,19.43,1.36,.9],["sedum",6.47,22.068,25.55,2.14,.9],["meadow",10.61,22.076,18.41,4.64,.94],["meadow",5.51,22.076,14.69,3.86,.93],["sedum",-25.27,22.076,-1.69,5.59,.91],["sedum",1.55,22.068,21.53,.62,1.1],["meadow",25.73,22.076,-14.65,4.48,1.15],["sedum",28.37,22.096,-5.53,2.43,.91],["meadow",27.95,22.076,-26.71,5.08,1.03],["meadow",-6.67,22.068,15.11,4.55,1.13],["sedum",5.21,22.068,23.93,.41,.86],["meadow",-28.21,22.076,16.91,6.16,.95],["sedum",-24.31,22.076,27.77,2.09,1],["sedum",-28.15,22.076,22.07,4.98,1],["sedum",24.05,22.076,-5.17,4.85,.89],["meadow",-27.07,22.076,1.19,.54,1.01],["sedum",-22.69,22.076,26.51,1.06,.98],["meadow",28.55,22.076,-14.47,3.65,1.1],["sedum",21.89,22.076,-2.23,5.65,.87],["meadow",-.13,22.068,18.23,.19,.99],["sedum",-21.49,22.076,-6.79,2.61,.86],["sedum",-23.77,22.076,-3.55,4.46,1.07],["sedum",1.49,22.068,16.19,4.6,.89],["sedum",-15.01,22.076,-11.77,6.22,1.12],["meadow",-25.57,22.096,16.61,3.88,1.02],["sedum",4.01,22.068,18.77,5.23,.97],["sedum",28.49,22.096,-7.51,.48,.86],["sedum",-.37,22.068,21.29,2.85,.86],["sedum",-25.51,22.096,13.07,2.65,1.14],["deck",-3.697,21.956,9.465,-.6,1],["deck",-4.826,21.948,11.116,-.6,1],["deck",-5.955,21.948,12.767,-.6,1],["deck",-2.046,21.956,10.595,-.6,1],["deck",-3.175,21.948,12.245,-.6,1],["deck",-4.305,21.948,13.896,-.6,1],["deck",-.395,21.956,11.724,-.6,1],["deck",-1.525,21.948,13.375,-.6,1],["deck",-2.654,21.948,15.025,-.6,1],["deck",1.255,21.956,12.853,-.6,1],["deck",.126,21.948,14.504,-.6,1],["deck",-1.003,21.948,16.155,-.6,1],["deck",7.289,21.948,18.2,-.6,1],["deck",6.159,21.948,19.851,-.6,1],["deck",5.03,21.948,21.501,-.6,1],["deck",8.939,21.948,19.329,-.6,1],["deck",7.81,21.948,20.98,-.6,1],["deck",6.681,21.948,22.631,-.6,1],["deck",10.59,21.948,20.459,-.6,1],["deck",9.461,21.948,22.109,-.6,1],["deck",8.331,21.948,23.76,-.6,1],["pergola",-2.35,22.028,12.81,-.6,1],["sofa",-1.842,22.028,12.067,-.6,1],["lowTable",-2.576,22.028,13.14,-.6,1],["armchair",-3.988,22.028,12.901,1.8,1],["armchair",-1.842,22.028,14.369,-3,1],["firebowl",7.81,22.028,20.98,-.6,1],["settee",6.822,22.028,22.424,2.542,1],["settee",6.366,22.028,19.992,.971,1],["settee",9.254,22.028,21.968,-2.171,1],["pot",-6.285,22.028,12.539,-.6,1],["pot",-.788,22.028,16.546,-.6,1],["blossom",7.561,22.036,14.265,-.6,1],["sapling",1.886,22.028,20.074,-.6,1],["blossom",-4.215,22.036,6.685,.4,1],["sapling",14.265,22.036,19.341,1.4,1],["scope",9.919,21.998,25.333,1,1,[1,-8]],["solar",-15.8,29.263,-5,0,1],["solar",-15.8,29.263,-2.6,0,1],["solar",-15.8,29.263,-.2,0,1],["solar",-15.8,29.263,2.2,0,1],["solar",-15.8,29.263,4.6,0,1],["solar",-15.8,29.263,16.6,0,1],["solar",-15.8,29.263,19,0,1],["lounger",-16.005,29.263,11.935,0,1],["lounger",-14.705,29.263,11.935,0,1],["solar",2.192,29.263,-1.938,.9,1],["solar",3.65,29.263,-3.784,.9,1],["solar",5.108,29.263,-5.631,.9,1],["umbrellaTable",7.267,29.263,-8.377,.3,1],["solar",9.483,29.263,-11.17,.9,1],["solar",10.941,29.263,-13.016,.9,1],["solar",12.4,29.263,-14.862,.9,1],["solar",13.858,29.263,-16.709,.9,1]],fountains:[],turf:[{y:21.956,h:.14,color:6454342,pts:[[-28.93,20.63],[-28.93,27.89],[-28.75,28.07],[-21.43,28.13],[-21.07,27.89],[-21.01,27.05],[-20.77,26.81],[-20.77,26.51],[-21.01,26.27],[-21.07,25.73],[-21.43,25.49],[-21.97,25.67],[-23.95,25.67],[-24.31,25.55],[-24.67,25.19],[-24.79,24.77],[-24.79,22.73],[-25.09,22.43],[-25.21,21.11],[-25.15,20.51],[-25.33,20.33],[-25.69,20.33],[-26.35,20.87],[-27.07,21.11],[-27.97,20.81],[-28.57,20.39]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[-7.15,13.79],[-7.15,17.39],[6.89,27.53],[7.31,27.53],[7.61,27.23],[8.69,25.73],[8.69,25.37],[8.21,24.95],[4.07,22.19],[3.35,21.59],[3.35,21.23],[4.79,19.19],[4.85,18.83],[3.83,16.91],[2.87,15.83],[1.79,15.35],[1.49,15.41],[.05,17.45],[-.43,17.81],[-6.49,13.67],[-6.79,13.55]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[-28.75,11.15],[-28.93,11.33],[-28.93,17.51],[-28.57,17.75],[-27.43,17.09],[-26.59,16.91],[-26.05,17.03],[-25.57,17.33],[-25.39,17.27],[-25.15,16.85],[-25.21,15.77],[-24.85,15.41],[-24.85,12.77],[-25.39,12.47],[-26.11,12.53],[-26.71,12.29],[-27.19,12.35],[-27.55,12.23],[-27.91,11.87],[-27.91,11.63],[-28.39,11.15]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[.65,10.85],[.65,11.09],[.95,11.39],[2.69,12.53],[2.99,12.83],[2.99,13.43],[4.31,14.27],[5.21,15.17],[6.17,16.55],[6.65,16.55],[6.95,16.67],[12.11,20.27],[12.53,20.27],[13.13,19.55],[13.13,19.25],[12.89,19.01],[1.25,10.67],[1.01,10.61]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[-6.37,5.27],[-6.73,5.51],[-6.73,6.53],[-7.15,7.01],[-7.15,7.37],[-6.97,7.55],[-6.25,7.67],[-5.77,8.15],[-5.65,8.63],[-5.29,8.87],[-5.11,8.81],[-4.81,8.45],[-4.99,7.49],[-4.93,7.19],[-4.63,6.83],[-4.63,6.47]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[26.03,-4.51],[25.85,-4.69],[25.37,-4.81],[25.01,-5.17],[25.01,-5.41],[24.83,-5.59],[24.11,-5.89],[23.93,-5.83],[23.33,-5.23],[23.27,-4.81],[22.73,-4.27],[21.77,-3.67],[21.59,-2.77],[21.35,-2.35],[21.35,-1.99],[21.71,-1.75],[24.95,-1.81],[25.13,-1.99],[25.13,-3.61],[25.55,-4.03],[25.85,-4.09],[26.03,-4.27]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[-21.43,-7.69],[-21.79,-7.45],[-28.93,2.51],[-28.93,3.05],[-28.75,3.23],[-28.39,3.23],[-27.55,2.45],[-27.49,2.03],[-27.13,1.67],[-26.71,1.55],[-26.35,1.19],[-25.69,.17],[-25.69,-.01],[-25.45,-.25],[-25.45,-.49],[-25.21,-.73],[-25.21,-.91],[-24.79,-1.33],[-24.55,-1.39],[-23.65,-2.65],[-23.65,-2.89],[-23.23,-3.31],[-23.17,-3.67],[-22.57,-4.33],[-22.45,-4.87],[-21.61,-5.53],[-21.55,-6.01],[-21.07,-6.49],[-21.07,-7.45]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[28.67,-10.51],[28.19,-10.39],[28.01,-10.21],[27.95,-9.79],[27.59,-9.43],[27.17,-9.31],[26.99,-9.13],[27.17,-7.93],[27.95,-7.27],[28.01,-6.37],[27.95,-6.07],[27.59,-5.71],[27.17,-5.59],[26.87,-5.05],[26.87,-4.81],[27.11,-4.57],[27.47,-4.57],[28.55,-4.21],[28.85,-4.27],[29.03,-4.45],[29.03,-10.27]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[-13.21,-11.77],[-13.39,-11.95],[-14.05,-12.19],[-15.85,-12.19],[-17.47,-11.83],[-18.43,-11.83],[-18.91,-11.47],[-19.81,-10.21],[-19.81,-9.97],[-19.45,-9.73],[-17.17,-9.73],[-16.81,-9.97],[-16.75,-10.81],[-16.39,-11.17],[-16.03,-11.29],[-13.57,-11.29],[-13.21,-11.53]],holes:[]},{y:21.956,h:.14,color:6454342,pts:[[29.03,-14.89],[28.67,-15.13],[28.19,-15.01],[25.13,-14.95],[24.95,-14.77],[24.89,-12.79],[24.47,-12.37],[24.11,-12.25],[21.89,-12.19],[21.71,-12.01],[21.59,-10.27],[21.95,-10.03],[22.37,-10.15],[23.03,-10.15],[23.63,-9.91],[23.99,-10.15],[24.05,-10.93],[24.47,-11.35],[24.77,-11.41],[25.01,-11.65],[25.01,-11.89],[25.79,-12.55],[26.03,-13.57],[26.45,-14.05],[27.35,-14.17],[28.67,-13.93],[29.03,-14.17]],holes:[]}]};var Ph=F,X2={ParkGrass:"grass",Parking:"road",Mulch:"grass",Court:"stone",Platform:"stone",Walk:"stone",BrickBase:"brick",Asphalt:"road",Meadow:"grass",Sedum:"grass",Tile:"marble",Quartz:"stone",Tread:"stone",Paving:"stone",Oak:"wood",Ash:"wood",Terrace:"stone",Deck:"wood",Clay:"brick"},q2=new Set(["KingGo","KingStop","StoreRed","StoreGreen","ShopGlass","Mint","Sand","CarBody","Crossing","Parking","Yard","Hedge","Signal","Beacon","Mulch","Bench","ParkGrass","Granite","SignalGo","SignalStop","Sage","Linen","Putty","BrickBase","Flashing","Front","Walk","Shake","Charcoal","Pewter","Meadow","Asphalt","Paint","Stripe","Buff","Stone","Clay","Shadow","Sash","Slate","Eave","Fascia","Night","Bronze","Paving","StreetPole","StreetLight","StreetBed"]),Y2=new Set(["VanSage","VanHoney","VanSpice","Chrome","Aluminum","Flashing","Brass","Enamel","Pearl","Shade","Support","Coping","Bridge","Screen","RailFrame","Balustrade","Mandarin","Lagoon","Reef","Door","Reveal","Steel"]),Lh={Ribbon:3.65,Lantern:5.25,SignalGo:.38,SignalStop:.38,Service:3.8,StreetLight:6.5,Lights:4.6,Lightbar:4.2,Glass:.043,Frost:.082,Opal:3.3,Reading:2.8,LampShade:.55,StairLight:1.5,Night:.29,Reef:.025,Mandarin:.038,Balustrade:.036,Screen:.036,RailFrame:.036};function Vd(i,e){let t=i==="Glass"||i==="Frost",n=Y2.has(i),r=new mn({color:"#"+e,side:xt,flatShading:!0,roughness:t?.135:i==="Enamel"?.376:n?.431:.81,metalness:t?.17:i==="Enamel"?.24:n?.18:.015});t&&(r.transparent=!0,r.depthWrite=!1,r.opacity=i==="Glass"?.257:.367,r.forceSinglePass=!0,r.envMapIntensity=1.88),r.name=i,r.userData.finish=X2[i],Lh[i]&&(r.emissive.setHex(i==="SignalGo"?8051336:i==="SignalStop"?15554369:i==="Glass"?16762248:16761984),r.emissiveIntensity=0);let s=["Shake","Charcoal","Pewter"].includes(i),o=["Putty","Linen","Sage","Mint","Sand"].includes(i);return(s||o||i==="Deck"||i==="Enamel"||i==="Court"||i==="Tile"||i==="Paving")&&(r.customProgramCacheKey=()=>i,r.onBeforeCompile=a=>{let h=s||o||i==="Deck"?`
     vec3 nC=normal*mat3(viewMatrix);
     vec2 uvC=${s?"vec2(dot(placeC.xz,normalize(vec2(.001,0.)+vec2(nC.z,-nC.x))),placeC.y/max(.18,length(nC.xz)))/vec2(.47,.18)":o?"vec2(0.,placeC.y/.161)":"placeC.xz/vec2(2.83,.146)"};
     vec2 wd=max(vec2(.0001),fwidth(uvC));
     uvC.x+=mod(floor(uvC.y),${s?"2.)*.5":"3.)*.333"};
     vec2 groove=(1.-smoothstep(vec2(.001,.008),vec2(.008,.021)+wd,abs(fract(uvC+.5)-.5)))*(1.-smoothstep(.048,.62,wd));
     float tone=fract(sin(dot(floor(uvC),vec2(47.93,68.17)))*1587.52)-.5;
     diffuseColor.rgb*=1.+${o?"(1.-abs(nC.y))*(-.245*groove.y+(.5-fract(uvC.y))*.071*(1.-smoothstep(.1,.55,wd.y)))":s?"-.25*max(groove.x,groove.y)+tone*.13*(1.-smoothstep(.15,.79,wd.y))":"abs(nC.y)*(-.25*max(groove.x,groove.y)+tone*.089*(1.-smoothstep(.15,.79,wd.y)))"};
    `:i==="Enamel"?`
     vec3 axisC=abs(normal*mat3(viewMatrix));
     vec3 basisC=normal*mat3(viewMatrix);
     float uC=dot(placeC.xz,vec2(basisC.z,-basisC.x));
     vec2 fc=vec2(uC/.48,placeC.y/3.6576);
     vec2 dc=abs(fract(fc+.5)-.5);
     vec2 fw=max(fwidth(fc),vec2(.00004));
     vec2 ribs=(1.-smoothstep(vec2(.003,.0007),vec2(.008,.002)+fw,dc))*(1.-smoothstep(.09,.47,fw));
     float blade=(1.-smoothstep(.006,.027+fw.x,abs(fract(fc.x+.483)-.5)))*(1.-smoothstep(.06,.38,fw.x));
     float faceC=1.-axisC.y;
     float resolveC=1.-smoothstep(.07,.27,fw.x);
     float phaseC=fract(fc.x+.5)-.5;
     float foldC=sin(phaseC*103.)*exp(-pow(abs(phaseC)*31.,2.));
     float rollC=sin(phaseC*6.283+placeC.y*.16);
     vec3 tangentC=mat3(viewMatrix)*vec3(basisC.z,0.,-basisC.x);
     normal=normalize(normal+tangentC*faceC*resolveC*(.185*foldC+.011*rollC));
     roughnessFactor+=faceC*resolveC*(.085*ribs.x+.015*rollC);
     diffuseColor.rgb*=1.+faceC*(-.34*ribs.x-.18*ribs.y+.109*blade-.012*resolveC*rollC);
    `:`
     vec2 fc=placeC.xz/vec2(1.82,.91);fc.x+=mod(floor(fc.y),2.)*.5;
     vec2 dc=abs(fract(fc+.5)-.5);
     vec2 fw=max(fwidth(fc),vec2(.0001));
     vec2 joint=(1.-smoothstep(vec2(.0008,.002),vec2(.002,.004)+fw,dc))*(1.-smoothstep(.035,.2,fw));
     diffuseColor.rgb*=1.-.18*max(joint.x,joint.y)-.023*fract(sin(dot(floor(fc),vec2(21.17,75.07)))*4583.1);
   `;a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 placeC=cameraPosition-vViewPosition*mat3(viewMatrix);
`+h)}),Gf(i,r),r}async function Z2(i,e,t){let n=Uint8Array.fromBase64?Uint8Array.fromBase64(i.packed):Uint8Array.from(atob(i.packed),a=>a.charCodeAt(0)),r=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),s=new Int32Array(await new Response(r).arrayBuffer()),o=0;for(let[a,h,c,f]of i.parts){let d=s.subarray(o,o+c*3);o+=c*3;let u=s.subarray(o,o+f);o+=f;for(let g=3;g<d.length;g++)d[g]+=d[g-3];for(let g=1;g<f;g++)u[g]+=u[g-1];let l=new ct;if(l.setAttribute("position",new Ke(Float32Array.from(d,g=>g*.001),3)),a==="Lightbar"){let g=[],m=l.attributes.position;for(let b=0;b<f;b+=3){let M=m.getY(u[b])%3.6576;(M<2.078||M>2.11)&&g.push(u[b],u[b+1],u[b+2])}l.setIndex(g)}else l.setIndex(new mt(new Uint32Array(u),1));l.computeVertexNormals();let p=Vd(a,h),x=new je(l,p);a==="Screen"&&Vf(x,i.screenUV),x.name=a,x.receiveShadow=!0,x.castShadow=a!=="Screen"&&!p.transparent&&!["Meadow","Paint","Stripe","Lights","Lightbar","Asphalt","Paving","Tile"].includes(a),(q2.has(a)?t:e).add(x)}delete i.packed}function zd(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"white"),n.addColorStop(.38,"#ffffff99"),n.addColorStop(1,"#ffffff00"),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new pn({map:new On(e),color:16759409,transparent:!0,depthWrite:!1,blending:qn}),s=new on(new en(2,2).rotateX(-Math.PI/2),r,i.length),o=new yt;return i.forEach(([a,h,c,f,d],u)=>{o.position.set(a,c+.021,-h),o.scale.set(f,1,f),o.updateMatrix(),s.setMatrixAt(u,o.matrix)}),s.name="Pools of light",s}async function J2(){let{courtSpill:i,bounceField:e}=window;if(!i||!e)return null;delete window.courtSpill;let[t,n,r]=e[3],s=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),c=>c.charCodeAt(0)),o=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip")),a=new Uint8Array(await new Response(o).arrayBuffer());if(a.length!==t*n*r)throw Error("Facade illumination grid mismatch");for(let c=0;c<a.length;c+=t)for(let f=c+1;f<c+t;f++)a[f]+=a[f-1];let h=new fi(a,t,n,r);return h.format=rs,h.minFilter=h.magFilter=Lt,h.unpackAlignment=1,h.needsUpdate=!0,h}function $2(i,e){e&&i.traverse(t=>{let n=t.material;if(!n?.isMeshLambertMaterial)return;let r=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-court-foliage-"+t.name,n.onBeforeCompile=(o,a)=>{r.call(n,o,a),o.uniforms.sunVec&&(o.uniforms.gardenField={value:e},o.fragmentShader=`uniform highp sampler3D gardenField;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
     if(night>.001){
       float lampPower=texture(gardenField,(garden-vec3(-33.,-1.6,-33.))/(.515*vec3(129.,68.,129.))).r;
       outgoingLight+=diffuseColor.rgb*vec3(1.73,1.25,.69)*lampPower*lampPower*night;
     }
     #include <opaque_fragment>`))}})}async function kd(i){sd();let e=new Sl({canvas:i,antialias:!1,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Ca,e.shadowMap.autoUpdate=!1,e.localClippingEnabled=!0,e.toneMapping=Na;let t=new Qt,n=new Rt,r=new Rt,s=new Rt,o=new Rt,a=cd(e),h=new fn(new Ph(0,-1,0),40),c=new zn(-40,40,32,-32,.5,1150),f=new Kt(44,1,.16,1150),d=await J2(),u=await rd(e,t,"s");t.fog=new Xs(14607589,630,758);let l=new jr(16772567,2.34),p=new lo(14215679,14929072,1.38),x=new jr(15595519,.23);l.target.position.set(0,8,0),l.castShadow=!0,x.position.set(-40,58,-35);let g=l.shadow.camera;Object.assign(g,{left:-87,right:87,top:87,bottom:-87,near:.5,far:710}),g.updateProjectionMatrix();let m=matchMedia("(pointer:coarse)").matches,b=Math.min(e.capabilities.maxTextureSize,m?2048:4096);l.shadow.mapSize.set(b,b),l.shadow.normalBias=.011,l.shadow.bias=-21e-6*4096/b,t.add(l,l.target,p,x,n,r),r.add(s),n.add(o);let M=window.catasta;delete window.catasta,await Z2(M,n,r),Xf(n),Md(s,Gi,M.trees.map(([P,O,z,k,Y])=>[P,-.036,-O,z,k,Y])),bh(o,M.gardens),$2(o,d),bh(s,M.yards);let y=Of(n,Od,{night:bt,wind:Gi,plane:h,filter:m?P=>!["sedum","cushion"].includes(P[0])||(P[1]*7|0)%2===0:null}),A=Bd(n,r,M,h),T=zd(M.lanterns.filter(P=>P[2]>=0)),C=zd(M.lanterns.filter(P=>P[2]<0));n.add(T),r.add(C);let I=[],v=[];for(let P of[A.pedestrians,A.traffic,A.sky])P.traverse(O=>{a&&O.layers.set(1)});for(let P of[l,p,x])P.layers.enable(1);t.traverse(P=>{if(P.isMesh&&/^(King|Signal)(Go|Stop)$/.test(P.material.name)){let O=P.material.name.endsWith("Go");P.material.emissive.setHex(O?5177255:16725012),P.castShadow=!1,v.push([P.material,P.material.name.startsWith("King"),O]),a&&P.layers.set(1)}else P.isMesh&&Lh[P.material.name]&&I.push(P.material);P.userData.wind&&a&&P.layers.set(1)}),n.traverse(P=>{P.isMesh&&!P.material.isShaderMaterial&&(P.material.clippingPlanes=[h],P.material.clipShadows=!0)});let _=new je(new qt(62.33,.68,60.22),Vd("Base","dfdfda"));_.position.y=-.392,t.add(_);function E(P){ad(P,l,p,x,e),l.position.applyAxisAngle(new Ph(0,1,0),-.51),l.position.lerp(new Ph(-106,279,-173),Et.smoothstep(P,18.93,20.32)),wn.value.copy(l.position).normalize();let O=bt.value;t.fog.color.setHex(14213087).lerp(new Fe(1055026),O),u.set(P,O,l,p,x);for(let z of I)z.emissiveIntensity=Lh[z.name]*(O+(z.name==="Ribbon"?.032:z.name==="Lantern"?.068:z.name==="Lights"?.19:z.name==="Lightbar"?.15:["Service","Reading","Opal","LampShade","StairLight"].includes(z.name)?.095:.008));T.material.opacity=.091*O,p.intensity*=.84+.32*O,x.intensity*=.84,e.toneMappingExposure*=.95+.103*O,C.material.opacity=.286*O,document.body.classList.toggle("night",O>.46)}function L(){let P=i.clientWidth,O=i.clientHeight;e.setPixelRatio(Math.min(m?1.62:2,Math.max(1.2,devicePixelRatio),Math.sqrt((m?15e5:269e4)/(P*O)))),e.setSize(P,O,!1)}function U(P){h.constant=P,Zf(P),e.shadowMap.needsUpdate=!0}function N(P,O,z,k,Y){let{x:Z,y:fe,z:_e,a:Se,e:Ne,s:J,lens:se}=P,me=1/((1-se)/568+se/16),xe=se>1e-4?f:c,ye=J*.5,qe=i.clientWidth/i.clientHeight;if(xe.position.set(Math.sin(Se)*Math.cos(Ne),Math.sin(Ne),Math.cos(Se)*Math.cos(Ne)).multiplyScalar(me),xe.position.x+=Z,xe.position.y+=fe,xe.position.z+=_e,xe.lookAt(Z,fe,_e),Object.assign(xe,{left:-ye*qe,right:ye*qe,top:ye,bottom:-ye}),xe===f){let D=f.near/me;f.projectionMatrix.makePerspective(f.left*D,f.right*D,ye*D,-ye*D,f.near,f.far),f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}else c.updateProjectionMatrix();t.fog.near=me+58,t.fog.far=me+205,xe.updateMatrixWorld(),y.update(O),Gi.value=Y,B(xe),A.update(O,xe);let rt=(O+4)%54;for(let[D,ae,W]of v){let ee=ae?rt>26&&rt<50:rt<23;D.emissiveIntensity=W===ee?1.75+1.75*bt.value:.001}return a?a(t,xe,z||e.shadowMap.needsUpdate,k,l):e.render(t,xe),xe}u.connect(n),n.traverse(P=>{let O=P.material;if(!O?.isMeshStandardMaterial||O.transparent||O.userData.roomLight)return;O.userData.roomLight=!0;let z=["Enamel","Shade","Coping","Support","Bridge","Screen","RailFrame","Balustrade","Aluminum","Terrace","Roof","Mandarin","Lagoon","Door","StairLight","Tread","Edge","Steel"].includes(O.name),k=O.onBeforeCompile,Y=O.customProgramCacheKey();O.customProgramCacheKey=()=>Y+"-court5-"+!!z,O.onBeforeCompile=(Z,fe)=>{k.call(O,Z,fe),O.userData.finish==="marble"&&Hf(Z),Z.uniforms.bounceGrid&&(d&&(Z.uniforms.wallIrradiance={value:d},Z.fragmentShader=`uniform highp sampler3D wallIrradiance;
`+Z.fragmentShader),Z.fragmentShader=Z.fragmentShader.replace("mix(.24,1.,smoothstep(.15,4.,bounceCut","mix(.24+.71*nightLight,1.,smoothstep(.15,4.,bounceCut").replace("vec3 wax=vec3(1.,.63,.335)*bounceLamp*energy.a*(.34+.66*nightLight);",`
     vec3 faceN=normal*mat3(viewMatrix);
     reflectedLight.directSpecular*=1.-.83*nightLight;
     float wallEnergy=${d?"texture(wallIrradiance,(wPos+.16*faceN-bounceLo)*bounceInv).r":"energy.a"};
     float curLight=${z?"wallEnergy*wallEnergy":"max(energy.a*energy.a,wallEnergy*wallEnergy*.83)"};
     vec3 copper=mix(vec3(1.,.70,.495),vec3(1.,.54,.26),smoothstep(.04,.78,curLight));
     vec3 wax=copper*curLight*(.058+.134*phaseLight+.97*nightLight)*(.98+.21*faceN.y);
     wax+=vec3(.021,.025,.033)*nightLight;`))}});let B=kf(n.getObjectByName("Screen"),a);return L(),E(10.95),a&&await Yf(e,t,c),{resize:L,light:E,section:U,draw:N,actors:A,context:r,grounds:s,beds:o,beams:Pl,shadows(){e.shadowMap.needsUpdate=!0},rooms:y}}var Re=i=>document.getElementById(i),jn=Re("stage"),yr=document.body;var K2={back:"M20 12H4m7-7-7 7 7 7",next:"M4 12h16m-7-7 7 7-7 7",tree:"M7 21v-6m-4 3h8M4 15a4 4 0 0 1-.5-7.6 4.5 4.5 0 1 1 8.8 0A4 4 0 0 1 11 15m4-10a4 4 0 0 1 4.5 4A4 4 0 0 1 18 16m-1 0v5m-3 0h7",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",full:"M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5",close:"M5 5l14 14M5 19 19 5",sun:"M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Zm-3-12v6m-3-3h6",play:"M7 4v16l12-8z",pause:"M8 5v14m8 0V5",pan:"M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4",minus:"M4 12h16",plus:"M4 12h16M12 4v16",cube:"M12 2 3 7v10l9 5 9-5V7L12 2Zm0 20V12l9-5M3 7l9 5",layers:"M12 3 1 9l11 6 11-6L12 3ZM2 13l10 5 10-5M2 17l10 5 10-5",pin:"M19 10c0 4-7 11-7 11s-7-7-7-11a7 7 0 0 1 14 0ZM14.5 10a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9.5 9a2.5 2.5 0 1 1 4 2c-1.5 1-1.5 1.7-1.5 3M12 17h.01"};function Zl(i){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+K2[i]+'"'+(i==="play"?' fill="currentColor"':"")+"/></svg>"}document.querySelectorAll("[data-icon]").forEach(i=>{i.insertAdjacentHTML("afterbegin",Zl(i.dataset.icon)),i.textContent||(i.title=i.ariaLabel||"")});var Co=[["South End entrance","White metal wraps the end of the residential wing. The open corner beneath it leads from the sidewalk to the plaza.",[6.82,13.9,30.3],[10.2,10.8,25,.87,-.094,30,1]],["Community court","Food trucks line the raised concrete court. Broad steps lead down to the coffee counter, shared tables and shaded seats below.",[14,1,14],[18.6,2.12,14.72,.62,.432,19.74,.74]],["Garden terraces","The broad landings give neighbors room to pause. Trees and low planting soften the edges between the shared decks and private windows.",[25.5,23,-8],[21,22,-3,.23,.38,18,.8]],["Open galleries","Pink perforated steel panels trace the stairs and pale walkways. Turquoise and red doors open onto the galleries above the gardens.",[-12,25,8],[-13.5,24,7,1.25,.39,19,.66]]],j2=[[5.29503,6.24494,15.91141,.68462,-.28672,17.4,1],[14.26624,2.62046,4.62239,.14658,-.0513,16.4,1],[19.94677,22.39087,-16.89308,.53307,.08254,16.5,1],[-10.02221,26.87652,4.48501,-.01174,.02209,16.7,1]],Q2=["entrance","court","terrace","gallery"],ms=!1,Ro=([i,e,t,n,r,s,o])=>({x:i,y:e,z:t,a:n,e:r,s,lens:o}),Yd=()=>Math.max(1,1.29*innerHeight/innerWidth),vs=()=>Ro([0,13.1,0,.665,.478,70.8*Yd(),0]),Uh=i=>{if(ms){let r=Ro(j2[i]);return r.s*=Math.min(1.27,Math.max(1,innerHeight/innerWidth*.91)),r}let e=Ro(Co[i][3]),t=innerHeight/innerWidth,n=i===1&&t>1.35;if(e.s*=Math.max(1,Math.min(n?2.08:1.47,(n?.902:.83)*t)),innerWidth<=720&&(e.y-=e.s*.057),n&&(e.x+=1.69,e.z-=.89,e.lens=.64),t>1.35&&i===3){let r=Math.min(1,(t-1.35)*1.53);e.x+=1.36*r,e.z-=4.1*r,e.s*=1+.18*r}return e},Fh=3.6576,ql=matchMedia("(prefers-reduced-motion: reduce)").matches,pt=vs(),At={...pt},Ti,cn,Gt=!0,Yl=!1,ds=!1,To=!0,Qn=-1,gs=4,Gd=0,Hd=0,Ao=0,wi=null,Wd=10.95,Ai=!1,_r=new Map,Bh=(i,e,t)=>Re(i).setAttribute("aria-"+e,String(t)),Dh=new F;function xs(i){for(let[e,t]of[["places","moments"],["sceneMenu","sceneButton"],["help","info"]])Re(e).hidden=i!==e,Bh(t,"expanded",i===e);yr.classList.toggle("menu-open",!!i),yr.classList.toggle("panel-open",!Re("cut").hidden||i==="help")}function Ei(i,e){Bh(i,"pressed",e)}function Oh(i){Yl=i,Ei("play",i),Re("play").innerHTML=Zl(i?"pause":"play"),Re("play").title=i?"Stop orbit":"Auto orbit"}function Nh(){Ti=null,Oh(!1),At={...pt},Gt=!0,Ao=performance.now()+155}function kn(i){Oh(!1);let e=Math.atan2(Math.sin(i.a-pt.a),Math.cos(i.a-pt.a));i.a=pt.a+e,At=i,Ti=ql?null:{start:performance.now(),from:{...pt}},Ti||(pt={...At}),Gt=!0}function zh(i){ms=!1,Ei("near",!1),Re("near").textContent="Closer look",Qn=i,yr.classList.toggle("focused",i>=0),Re("detail").hidden=i<0,Re("project").innerHTML=Zl("back")+(i<0?"Projects":"Overview"),!(i<0)&&(Re("counter").textContent="0"+(i+1)+" / 04",Re("name").textContent=Co[i][0],Re("story").textContent=Co[i][1])}function ps(){zh(-1),Eo(!1),xs(null),ds=!1,Ei("pan",!1),yr.classList.remove("pan"),kn(vs())}function Hl(i){Eo(!1),xs(null),zh(i),kn(Uh(i))}function ev(i){Re("pins").hidden=!To||Qn>=0||!Re("cut").hidden||pt.s<30||pt.lens>.09,!Re("pins").hidden&&Co.forEach((e,t)=>{Dh.fromArray(e[2]).project(i);let n=(.5+Dh.x*.5)*innerWidth,r=(.5-Dh.y*.5)*innerHeight,s=Re("spot"+t);s.hidden=n<18||r<76||n>innerWidth-18||r>innerHeight-(innerWidth<=720?115:78),s.style.transform="translate(-50%,-50%) translate("+n.toFixed(1)+"px,"+r.toFixed(1)+"px)"})}function Wl(i){cn.light(i),Gt=!0;let e=Math.round(i*60),t=Math.floor(e/60);Re("time").textContent=(t%12||12)+":"+String(e%60).padStart(2,"0")+(t>=12?" PM":" AM"),Re("night").innerHTML=Zl(i>18.93?"sun":"moon")+(i>18.93?"Day":"Night"),Re("sun").value=i}function Xl(i){i=Et.clamp(i,.1,30.4),Re("height").value=i,gs=Math.min(7,Math.floor(i/Fh)),Re("level").textContent=i>29.27?"Roof":"Floor "+(gs+1),Re("metres").textContent=i.toFixed(1)+" m",cn.section(i),Gt=!0}function Eo(i){Re("cut").hidden=!i,Bh("section","expanded",i),xs(null),i?((Qn>=0||At.lens>.01)&&(zh(-1),kn(vs())),Xl(+Re("height").value)):(cn.section(40),Gt=!0,Ai&&kn(vs()),Ai=!1,Ei("plan",!1))}function Gl(i){let e=At.s;Nh(),At.s=Et.clamp(e*i,4,Math.max(161,Yd()*107))}function Xd(i,e){let t=pt.s/innerHeight;At.x+=(-i*Math.cos(pt.a)-e*Math.sin(pt.a)*Math.sin(pt.e))*t,At.z+=(i*Math.sin(pt.a)-e*Math.cos(pt.a)*Math.sin(pt.e))*t,At.y+=e*t*Math.cos(pt.e);for(let n of["x","y","z"])At[n]=Et.clamp(At[n],n==="y"?-14:-98,n==="y"?65:98)}function qd(i,e){At.a-=i*.0056,At.e=Et.clamp(At.e+e*.0042,At.lens>.1?-.43:.092,1.569),Ai=!1,Ei("plan",!1)}function tv(){Co.forEach(([i],e)=>{for(let t of["pins","places"]){let n=document.createElement("button");n.setAttribute("aria-label","Explore "+i),n.onclick=()=>Hl(e),t==="pins"?(n.className="pin",n.id="spot"+e,n.textContent="0"+(e+1),n.title=i):n.innerHTML="<b>0"+(e+1)+"</b>"+i,Re(t).appendChild(n)}});for(let[i,e]of[["sceneButton","sceneMenu"],["moments","places"],["info","help"]])Re(i).onclick=()=>xs(Re(e).hidden?e:null);Re("neighborhood").onclick=()=>{Re("context").checked||Re("context").click(),ps();let i=innerHeight/innerWidth;kn(Ro(i>1.22?[27,7,24,.64,.7,Math.max(158,88*i),0]:[32,6.7,24,.53,.67,148,0]))},Re("project").onclick=i=>{Qn>=0&&(i.preventDefault(),ps())},Re("near").onclick=()=>{Qn<0||(ms=!ms,Ei("near",ms),Re("near").textContent=ms?"Wider view":"Closer look",kn(Uh(Qn)))},Re("prev").onclick=()=>Hl((Qn+3)%4),Re("next").onclick=()=>Hl((Qn+1)%4),Re("leave").onclick=Re("overview").onclick=Re("home").onclick=ps,Re("play").onclick=()=>{Ti=null,At={...pt},Oh(!Yl)},Re("pan").onclick=()=>{ds=!ds,Ei("pan",ds),yr.classList.toggle("pan",ds)},Re("minus").onclick=()=>Gl(1.23),Re("plus").onclick=()=>Gl(.812),Re("markers").onclick=()=>{To=!To,Ei("markers",To),Gt=!0},Re("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},document.fullscreenEnabled||(Re("full").hidden=!0),Re("section").onclick=()=>Eo(Re("cut").hidden),Re("uncut").onclick=()=>Eo(!1),Re("plan").onclick=()=>{Ai=!Ai,Ei("plan",Ai),kn(Ai?Ro([0,13,0,0,1.57068,Math.max(76,70*innerHeight/innerWidth),0]):vs())},Re("height").oninput=i=>{Xl(+i.target.value),Ao=performance.now()+155},Re("lower").onclick=()=>Xl(Math.max(0,gs-1)*Fh+1.9),Re("raise").onclick=()=>Xl(Math.min(7,gs+1)*Fh+1.9),Re("sheet").onclick=()=>{Re("caption").textContent="Catasta  /  Floor "+(gs+1),Re("paper").src="../drawings/catasta-"+(7+gs)+".webp",Re("drawing").showModal()},Re("dismiss").onclick=()=>Re("drawing").close(),Re("sun").oninput=i=>{wi=null,Wl(+i.target.value),Ao=performance.now()+190},Re("night").onclick=()=>{let i=+Re("sun").value;i<18.94&&(Wd=i),wi={from:i,to:i>18.93?Wd:20.85,start:performance.now()}},Re("animate").checked=!ql,Re("breeze").checked=!ql;for(let[i,e]of Object.entries({context:cn.context,trees:cn.grounds,garden:cn.beds,people:cn.actors.pedestrians,traffic:cn.actors.traffic,birds:cn.actors.sky}))Re(i).onchange=t=>{e.visible=t.target.checked,cn.shadows(),Gt=!0};Re("rays").onchange=i=>{cn.beams.value=+i.target.checked,Gt=!0},Re("indirect").addEventListener("change",()=>Gt=!0),jn.oncontextmenu=i=>i.preventDefault(),jn.onpointerdown=i=>{xs(null),Nh(),jn.setPointerCapture(i.pointerId),_r.set(i.pointerId,[i.clientX,i.clientY])},jn.onpointermove=i=>{let e=_r.get(i.pointerId);if(!e)return;let t=i.clientX-e[0],n=i.clientY-e[1];if(_r.size===2){let r=[..._r.values()].find(s=>s!==e);At.s=Et.clamp(At.s*Math.hypot(r[0]-e[0],r[1]-e[1])/Math.max(1,Math.hypot(r[0]-i.clientX,r[1]-i.clientY)),4,195),Xd(t/2,n/2)}else ds||i.shiftKey||i.buttons>1?Xd(t,n):qd(t,n);_r.set(i.pointerId,[i.clientX,i.clientY]),Ao=performance.now()+120},jn.onpointercancel=jn.onlostpointercapture=jn.onpointerup=i=>_r.delete(i.pointerId),jn.addEventListener("wheel",i=>{i.preventDefault(),Gl(Math.exp(Et.clamp(i.deltaY,-190,190)*.0015))},{passive:!1}),window.addEventListener("keydown",i=>{Re("drawing").open||i.target.tagName==="INPUT"&&i.key!=="Escape"||(i.key==="Home"?ps():i.key==="Escape"?yr.classList.contains("menu-open")?xs(null):Re("cut").hidden?ps():Eo(!1):i.key.startsWith("Arrow")?(i.preventDefault(),Nh(),qd(i.key==="ArrowRight"?25:i.key==="ArrowLeft"?-25:0,i.key==="ArrowUp"?25:i.key==="ArrowDown"?-25:0)):(i.key==="+"||i.key==="-")&&Gl(i.key==="+"?.85:1.18))}),window.addEventListener("resize",()=>{cn.resize(),Qn>=0?kn(Uh(Qn)):Ai||kn(vs()),Gt=!0})}async function nv(){cn=await kd(jn),tv(),Wl(10.95);function i(){let[h,...c]=location.hash.slice(1).split("-"),f=Q2.indexOf(h);f<0&&h!=="axon"||(wi=null,Wl(c.includes("night")?20.85:10.95),ps(),f>=0&&(Hl(f),c.includes("close")&&Re("near").click()),Ti=null,pt={...At},Gt=!0)}i(),window.addEventListener("hashchange",i);let e=null,t=null,n=h=>{t??={...At};let c=h.view?h.view[0]:h.yaw,f=.035,d=c+Math.PI,u=h.kind==="view"?.5:.05,l=[h.x+Math.sin(c)*u,h.y+(h.kind==="view"?1.62:1.18),h.z+Math.cos(c)*u],p=16,x=d-pt.a;x=Math.atan2(Math.sin(x),Math.cos(x)),kn({x:l[0]-p*Math.sin(d)*Math.cos(f),y:l[1]-p*Math.sin(f),z:l[2]-p*Math.cos(d)*Math.cos(f),a:pt.a+x,e:f,s:2*p*Math.tan((innerWidth<innerHeight?78:66)*Math.PI/360),lens:1})},r=zf({kit:cn.rooms,canvas:jn,camera:()=>e,range:()=>pt.s<52&&!Ai?{center:new F(pt.x,pt.y,pt.z),radius:Math.max(20,pt.s*.7)}:0,sit:n,look:n,stand:()=>{t&&kn(t),t=null},wake:()=>{Gt=!0},enabled:()=>To}),s=0,o=!1;function a(h){if(requestAnimationFrame(a),document.hidden||h-s<11.16)return;let c=Math.min(.06,(h-s)/1e3);if(s=h,Yl&&(At.a=pt.a+=c*.092),wi){let p=ql?1:Math.min(1,(h-wi.start)/1080);Wl(Et.lerp(wi.from,wi.to,p*p*(3-2*p))),p===1&&(wi=null)}let f=Yl||wi!==null||Ao>h;if(Ti){let p=Math.min(1,(h-Ti.start)/1130);for(let x in pt)pt[x]=Et.lerp(Ti.from[x],At[x],p*p*(3-2*p));p===1&&(Ti=null),f=!0}else for(let p in pt){let x=At[p]-pt[p];x&&(pt[p]+=Math.abs(x)<1e-4?x:x*(_r.size?.74:.34),f=!0)}let d=Re("animate").checked,u=Re("breeze").checked;if(d&&(Gd+=c),u&&(Hd+=c),Gt=Gt||f||o,!d&&!u&&!Gt)return;let l=cn.draw(pt,Gd,Gt,f,Hd);e=l,Gt&&ev(l),r.update(),Gt=!1,o=f}a(performance.now()),Re("intro").hidden=!0,yr.dataset.ready="yes"}nv().catch(i=>{console.error(i),Re("status").textContent="The 3D view could not start. Enable WebGL 2 or open the drawings below."});})();

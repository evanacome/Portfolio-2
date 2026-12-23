(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qc=0,bl=1,Yc=2;var wl=1,Ra=2,Bn=3,$n=0,Qt=1,xt=2,ri=0,Oi=1,Gi=2,Tl=3,Al=4,Zc=5,Si=100,Jc=101,$c=102,Kc=103,jc=104,Qc=200,eh=201,th=202,nh=203,la=204,ca=205,ih=206,rh=207,sh=208,ah=209,oh=210,lh=211,ch=212,hh=213,uh=214,Pa=0,Pr=1,Ia=2,zi=3,La=4,Da=5,Ua=6,Fa=7,Na=0,dh=1,fh=2,si=0,ph=1,mh=2,gh=3,Ba=4,xh=5,_h=6,vh=7;var El=300,Hi=301,Wi=302,Ir=303,Oa=304,Ts=306,Kn=1e3,Mi=1001,ha=1002,Vt=1003,yh=1004;var As=1005;var Pt=1006,za=1007;var Ci=1008;var Un=1009,Cl=1010,Rl=1011,Lr=1012,ka=1013,On=1014,xn=1015,Ht=1016,Va=1017,Ga=1018,Dr=1020,Pl=35902,Il=35899,Ll=1021,Dl=1022,zt=1023,yr=1026,Ur=1027,Fr=1028,Ha=1029,Ul=1030,Wa=1031;var Xa=1033,Es=33776,Cs=33777,Rs=33778,Ps=33779,qa=35840,Ya=35841,Za=35842,Ja=35843,$a=36196,Ka=37492,ja=37496,Qa=37808,eo=37809,to=37810,no=37811,io=37812,ro=37813,so=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,xo=36283,_o=36284,vo=36285,yo=36286;var os=2300,ua=2301,aa=2302,ml=2400,gl=2401,xl=2402;var Mh=3200,Sh=3201;var Mo=0,bh=1,ai="",fn="srgb",jn="srgb-linear",ls="linear",ot="srgb";var Bi=7680;var _l=519,wh=512,Th=513,Ah=514,Fl=515,Eh=516,Ch=517,Rh=518,Ph=519,vl=35044,Is=35048;var Nl="300 es",Pn=2e3,cs=2001;var Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wc=1234567,ss=Math.PI/180,Mr=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Bl(i,e){return(i%e+e)%e}function sd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ad(i,e,t){return i!==e?(t-i)/(e-i):0}function as(i,e,t){return(1-t)*i+t*e}function od(i,e,t,n){return as(i,e,1-Math.exp(-t*n))}function ld(i,e=1){return e-Math.abs(Bl(i,e*2)-e)}function cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dd(i,e){return i+Math.random()*(e-i)}function fd(i){return i*(.5-Math.random())}function pd(i){i!==void 0&&(wc=i);let e=wc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function md(i){return i*ss}function gd(i){return i*Mr}function xd(i){return(i&i-1)===0&&i!==0}function _d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yd(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),h=a(t/2),l=s((e+n)/2),c=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*c,h*u,h*f,o*l);break;case"YZY":i.set(h*f,o*c,h*u,o*l);break;case"ZXZ":i.set(h*u,h*f,o*c,o*l);break;case"XZX":i.set(o*c,h*g,h*d,o*l);break;case"YXY":i.set(h*d,o*c,h*g,o*l);break;case"ZYZ":i.set(h*g,h*d,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _r(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:ss,RAD2DEG:Mr,generateUUID:Nr,clamp:Ye,euclideanModulo:Bl,mapLinear:sd,inverseLerp:ad,lerp:as,damp:od,pingpong:ld,smoothstep:cd,smootherstep:hd,randInt:ud,randFloat:dd,randFloatSpread:fd,seededRandom:pd,degToRad:md,radToDeg:gd,isPowerOfTwo:xd,ceilPowerOfTwo:_d,floorPowerOfTwo:vd,setQuaternionFromProperEuler:yd,normalize:jt,denormalize:_r},Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let h=n[r+0],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=h,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||h!==f||l!==d||c!==g){let m=1-o,p=h*f+l*d+c*g+u*x,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),A=Math.atan2(E,p*w);m=Math.sin(m*A)/E,o=Math.sin(o*A)/E}let S=o*w;if(h=h*m+f*S,l=l*m+d*S,c=c*m+g*S,u=u*m+x*S,m===1-o){let E=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=E,l*=E,c*=E,u*=E}}e[t]=h,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],h=n[r+1],l=n[r+2],c=n[r+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+c*u+h*d-l*f,e[t+1]=h*g+c*f+l*u-o*d,e[t+2]=l*g+c*d+o*f-h*u,e[t+3]=c*g-o*u-h*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,h=Math.sin,l=o(n/2),c=o(r/2),u=o(s/2),f=h(n/2),d=h(r/2),g=h(s/2);switch(a){case"XYZ":this._x=f*c*u+l*d*g,this._y=l*d*u-f*c*g,this._z=l*c*g+f*d*u,this._w=l*c*u-f*d*g;break;case"YXZ":this._x=f*c*u+l*d*g,this._y=l*d*u-f*c*g,this._z=l*c*g-f*d*u,this._w=l*c*u+f*d*g;break;case"ZXY":this._x=f*c*u-l*d*g,this._y=l*d*u+f*c*g,this._z=l*c*g+f*d*u,this._w=l*c*u-f*d*g;break;case"ZYX":this._x=f*c*u-l*d*g,this._y=l*d*u+f*c*g,this._z=l*c*g-f*d*u,this._w=l*c*u+f*d*g;break;case"YZX":this._x=f*c*u+l*d*g,this._y=l*d*u+f*c*g,this._z=l*c*g-f*d*u,this._w=l*c*u-f*d*g;break;case"XZY":this._x=f*c*u-l*d*g,this._y=l*d*u-f*c*g,this._z=l*c*g+f*d*u,this._w=l*c*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],h=t[9],l=t[2],c=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-h)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(h+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,h=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+r*l-s*h,this._y=r*c+a*h+s*o-n*l,this._z=s*c+a*l+n*h-r*o,this._w=a*c-n*o-r*h-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),u=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,h=e.w,l=2*(a*r-o*n),c=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+h*l+a*u-o*c,this.y=n+h*c+o*l-s*u,this.z=r+h*u+s*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,h=t.z;return this.x=r*h-s*o,this.y=s*a-n*h,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yo=new B,Tc=new ei,Xe=class i{constructor(e,t,n,r,s,a,o,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,l)}set(e,t,n,r,s,a,o,h,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=h,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],c=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],w=r[1],b=r[4],S=r[7],E=r[2],A=r[5],C=r[8];return s[0]=a*x+o*w+h*E,s[3]=a*m+o*b+h*A,s[6]=a*p+o*S+h*C,s[1]=l*x+c*w+u*E,s[4]=l*m+c*b+u*A,s[7]=l*p+c*S+u*C,s[2]=f*x+d*w+g*E,s[5]=f*m+d*b+g*A,s[8]=f*p+d*S+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*s*c+n*o*h+r*s*l-r*a*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],u=c*a-o*l,f=o*h-c*s,d=l*s-a*h,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-c*n)*x,e[2]=(o*n-r*a)*x,e[3]=f*x,e[4]=(c*t-r*h)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(n*h-l*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let h=Math.cos(s),l=Math.sin(s);return this.set(n*h,n*l,-n*(h*a+l*o)+a+e,-r*l,r*h,-r*(-l*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zo=new Xe;function Ol(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=Sr("canvas");return i.style.display="block",i}var Ac={};function br(i){i in Ac||(Ac[i]=!0,console.warn(i))}function Lh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ec=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let i={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ai?ls:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jn]:{primaries:e,whitePoint:n,transfer:ls,toXYZ:Ec,fromXYZ:Cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Ec,fromXYZ:Cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var Ke=Md();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Sr("canvas")),rr.width=e.width,rr.height=e.height;let r=rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Jn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sd=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Jo(r[a].image)):s.push(Jo(r[a]))}else s=Jo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,$o=new B,Jt=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,r=Mi,s=Pt,a=Ci,o=zt,h=Un,l=i.DEFAULT_ANISOTROPY,c=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Nr(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=El;Jt.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,l=h[0],c=h[4],u=h[8],f=h[1],d=h[5],g=h[9],x=h[2],m=h[6],p=h[10];if(Math.abs(c-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,S=(d+1)/2,E=(p+1)/2,A=(c+f)/4,C=(u+x)/4,F=(g+m)/4;return b>S&&b>E?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=A/n,s=C/n):S>E?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=A/r,s=F/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=C/s,r=F/s),this.set(n,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-c)*(f-c));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(f-c)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Jt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hs=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ti=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},us=class extends Gt{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ti(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Fn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(s,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Gs.subVectors(this.max,Qr),sr.subVectors(e.a,Qr),ar.subVectors(e.b,Qr),or.subVectors(e.c,Qr),pi.subVectors(ar,sr),mi.subVectors(or,ar),Di.subVectors(sr,or);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Di.z,Di.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Di.z,0,-Di.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Di.y,Di.x,0];return!Ko(t,sr,ar,or,Gs)||(t=[1,0,0,0,1,0,0,0,1],!Ko(t,sr,ar,or,Gs))?!1:(Hs.crossVectors(pi,mi),t=[Hs.x,Hs.y,Hs.z],Ko(t,sr,ar,or,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new B,new B,new B,new B,new B,new B,new B,new B],En=new B,Vs=new Fn,sr=new B,ar=new B,or=new B,pi=new B,mi=new B,Di=new B,Qr=new B,Gs=new B,Hs=new B,Ui=new B;function Ko(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ui.fromArray(i,s);let o=r.x*Math.abs(Ui.x)+r.y*Math.abs(Ui.y)+r.z*Math.abs(Ui.z),h=e.dot(Ui),l=t.dot(Ui),c=n.dot(Ui);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var wd=new Fn,es=new B,jo=new B,bi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);let t=es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(jo)),this.expandByPoint(es.copy(e.center).sub(jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new B,Qo=new B,Ws=new B,gi=new B,el=new B,Xs=new B,tl=new B,pa=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Qo.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(Qo);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ws),o=gi.dot(this.direction),h=-gi.dot(Ws),l=gi.lengthSq(),c=Math.abs(1-a*a),u,f,d,g;if(c>0)if(u=a*h-o,f=a*o-h,g=s*c,u>=0)if(f>=-g)if(f<=g){let x=1/c;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*h)+l}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+l;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+l;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-h),s),d=-u*u+f*(f+2*h)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-h),s),d=f*(f+2*h)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-h),s),d=-u*u+f*(f+2*h)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Qo).addScaledVector(Ws,f),d}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),r=Wn.dot(Wn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,h=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,h=(e.min.z-f.z)*u),n>h||o>r)||((o>n||n!==n)&&(n=o),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,r,s){el.subVectors(t,e),Xs.subVectors(n,e),tl.crossVectors(el,Xs);let a=this.direction.dot(tl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,e);let h=o*this.direction.dot(Xs.crossVectors(gi,Xs));if(h<0)return null;let l=o*this.direction.dot(el.cross(gi));if(l<0||h+l>a)return null;let c=-o*gi.dot(tl);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,r,s,a,o,h,l,c,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,l,c,u,f,d,g,x,m)}set(e,t,n,r,s,a,o,h,l,c,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=h,p[2]=l,p[6]=c,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),s=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(r),l=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*c,d=a*u,g=o*c,x=o*u;t[0]=h*c,t[4]=-h*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-o*h,t[2]=x-f*l,t[6]=g+d*l,t[10]=a*h}else if(e.order==="YXZ"){let f=h*c,d=h*u,g=l*c,x=l*u;t[0]=f+x*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=d*o-g,t[6]=x+f*o,t[10]=a*h}else if(e.order==="ZXY"){let f=h*c,d=h*u,g=l*c,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*c,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let f=a*c,d=a*u,g=o*c,x=o*u;t[0]=h*c,t[4]=g*l-d,t[8]=f*l+x,t[1]=h*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let f=a*h,d=a*l,g=o*h,x=o*l;t[0]=h*c,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*h,d=a*l,g=o*h,x=o*l;t[0]=h*c,t[4]=-u,t[8]=l*c,t[1]=f*u+x,t[5]=a*c,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*c,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Td,e,Ad)}lookAt(e,t,n){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(n,un),xi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(n,un)),xi.normalize(),qs.crossVectors(un,xi),r[0]=xi.x,r[4]=qs.x,r[8]=un.x,r[1]=xi.y,r[5]=qs.y,r[9]=un.y,r[2]=xi.z,r[6]=qs.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],c=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],b=n[7],S=n[11],E=n[15],A=r[0],C=r[4],F=r[8],_=r[12],y=r[1],R=r[5],I=r[9],D=r[13],H=r[2],U=r[6],L=r[10],V=r[14],O=r[3],q=r[7],J=r[11],te=r[15];return s[0]=a*A+o*y+h*H+l*O,s[4]=a*C+o*R+h*U+l*q,s[8]=a*F+o*I+h*L+l*J,s[12]=a*_+o*D+h*V+l*te,s[1]=c*A+u*y+f*H+d*O,s[5]=c*C+u*R+f*U+d*q,s[9]=c*F+u*I+f*L+d*J,s[13]=c*_+u*D+f*V+d*te,s[2]=g*A+x*y+m*H+p*O,s[6]=g*C+x*R+m*U+p*q,s[10]=g*F+x*I+m*L+p*J,s[14]=g*_+x*D+m*V+p*te,s[3]=w*A+b*y+S*H+E*O,s[7]=w*C+b*R+S*U+E*q,s[11]=w*F+b*I+S*L+E*J,s[15]=w*_+b*D+S*V+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],h=e[9],l=e[13],c=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*h*u-r*l*u-s*o*f+n*l*f+r*o*d-n*h*d)+x*(+t*h*d-t*l*f+s*a*f-r*a*d+r*l*c-s*h*c)+m*(+t*l*u-t*o*d-s*a*u+n*a*d+s*o*c-n*l*c)+p*(-r*o*c-t*h*u+t*o*f+r*a*u-n*a*f+n*h*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=u*m*l-x*f*l+x*h*d-o*m*d-u*h*p+o*f*p,b=g*f*l-c*m*l-g*h*d+a*m*d+c*h*p-a*f*p,S=c*x*l-g*u*l+g*o*d-a*x*d-c*o*p+a*u*p,E=g*u*h-c*x*h-g*o*f+a*x*f+c*o*m-a*u*m,A=t*w+n*b+r*S+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=w*C,e[1]=(x*f*s-u*m*s-x*r*d+n*m*d+u*r*p-n*f*p)*C,e[2]=(o*m*s-x*h*s+x*r*l-n*m*l-o*r*p+n*h*p)*C,e[3]=(u*h*s-o*f*s-u*r*l+n*f*l+o*r*d-n*h*d)*C,e[4]=b*C,e[5]=(c*m*s-g*f*s+g*r*d-t*m*d-c*r*p+t*f*p)*C,e[6]=(g*h*s-a*m*s-g*r*l+t*m*l+a*r*p-t*h*p)*C,e[7]=(a*f*s-c*h*s+c*r*l-t*f*l-a*r*d+t*h*d)*C,e[8]=S*C,e[9]=(g*u*s-c*x*s-g*n*d+t*x*d+c*n*p-t*u*p)*C,e[10]=(a*x*s-g*o*s+g*n*l-t*x*l-a*n*p+t*o*p)*C,e[11]=(c*o*s-a*u*s-c*n*l+t*u*l+a*n*d-t*o*d)*C,e[12]=E*C,e[13]=(c*x*r-g*u*r+g*n*f-t*x*f-c*n*m+t*u*m)*C,e[14]=(g*o*r-a*x*r-g*n*h+t*x*h+a*n*m-t*o*m)*C,e[15]=(a*u*r-c*o*r+c*n*h-t*u*h-a*n*f+t*o*f)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,h=e.z,l=s*a,c=s*o;return this.set(l*a+n,l*o-r*h,l*h+r*o,0,l*o+r*h,c*o+n,c*h-r*a,0,l*h-r*o,c*h+r*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,h=t._w,l=s+s,c=a+a,u=o+o,f=s*l,d=s*c,g=s*u,x=a*c,m=a*u,p=o*u,w=h*l,b=h*c,S=h*u,E=n.x,A=n.y,C=n.z;return r[0]=(1-(x+p))*E,r[1]=(d+S)*E,r[2]=(g-b)*E,r[3]=0,r[4]=(d-S)*A,r[5]=(1-(f+p))*A,r[6]=(m+w)*A,r[7]=0,r[8]=(g+b)*C,r[9]=(m-w)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=lr.set(r[0],r[1],r[2]).length(),a=lr.set(r[4],r[5],r[6]).length(),o=lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Cn.copy(this);let l=1/s,c=1/a,u=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Pn,h=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(h)g=s/(a-s),x=a*s/(a-s);else if(o===Pn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===cs)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Pn,h=!1){let l=this.elements,c=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(h)g=1/(a-s),x=a/(a-s);else if(o===Pn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===cs)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new B,Cn=new nt,Td=new B(0,0,0),Ad=new B(1,1,1),xi=new B,qs=new B,un=new B,Rc=new nt,Pc=new ei,Sn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],h=r[1],l=r[5],c=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ed=0,Ic=new B,cr=new ei,Xn=new nt,Ys=new B,ts=new B,Cd=new B,Rd=new ei,Lc=new B(1,0,0),Dc=new B(0,1,0),Uc=new B(0,0,1),Fc={type:"added"},Pd={type:"removed"},hr={type:"childadded",child:null},nl={type:"childremoved",child:null},bt=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Sn,n=new ei,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new Xe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Lc,e)}rotateY(e){return this.rotateOnAxis(Dc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lc,e)}translateY(e){return this.translateOnAxis(Dc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ys.copy(e):Ys.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(ts,Ys,this.up):Xn.lookAt(Ys,ts,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),cr.setFromRotationMatrix(Xn),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fc),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fc),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,Cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,Rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];s(e.shapes,u)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(s(e.materials,this.material[h]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];r.animations.push(s(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};bt.DEFAULT_UP=new B(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new B,qn=new B,il=new B,Yn=new B,ur=new B,dr=new B,Nc=new B,rl=new B,sl=new B,al=new B,ol=new yt,ll=new yt,cl=new yt,yi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Rn.subVectors(r,t),qn.subVectors(n,t),il.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(qn),h=Rn.dot(il),l=qn.dot(qn),c=qn.dot(il),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*h-o*c)*f,g=(a*c-o*h)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,r,s,a,o,h){return this.getBarycoord(e,t,n,r,Yn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,Yn.x),h.addScaledVector(a,Yn.y),h.addScaledVector(o,Yn.z),h)}static getInterpolatedAttribute(e,t,n,r,s,a){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,n),cl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ol,s.x),a.addScaledVector(ll,s.y),a.addScaledVector(cl,s.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),qn.subVectors(e,t),Rn.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Rn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ur.subVectors(r,n),dr.subVectors(s,n),rl.subVectors(e,n);let h=ur.dot(rl),l=dr.dot(rl);if(h<=0&&l<=0)return t.copy(n);sl.subVectors(e,r);let c=ur.dot(sl),u=dr.dot(sl);if(c>=0&&u<=c)return t.copy(r);let f=h*u-c*l;if(f<=0&&h>=0&&c<=0)return a=h/(h-c),t.copy(n).addScaledVector(ur,a);al.subVectors(e,s);let d=ur.dot(al),g=dr.dot(al);if(g>=0&&d<=g)return t.copy(s);let x=d*l-h*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(dr,o);let m=c*g-d*u;if(m<=0&&u-c>=0&&d-g>=0)return Nc.subVectors(s,r),o=(u-c)/(u-c+(d-g)),t.copy(r).addScaledVector(Nc,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(ur,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=Bl(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=hl(a,s,e+1/3),this.g=hl(a,s,e),this.b=hl(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=fn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Ke.workingToColorSpace(Yt.copy(this),e),Math.round(Ye(Yt.r*255,0,255))*65536+Math.round(Ye(Yt.g*255,0,255))*256+Math.round(Ye(Yt.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,r=Yt.g,s=Yt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:h=(r-s)/u+(r<s?6:0);break;case r:h=(s-n)/u+2;break;case s:h=(n-r)/u+4;break}h/=6}return e.h=h,e.s=l,e.l=c,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=fn){Ke.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,r=Yt.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Zs);let n=as(_i.h,Zs.h,t),r=as(_i.s,Zs.s,t),s=as(_i.l,Zs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Te;Te.NAMES=Dh;var Id=0,ni=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Oi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let h=s[o];delete h.metadata,a.push(h)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pn=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zn=Ld();function Ld(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let h=0;h<256;++h){let l=h-127;l<-27?(n[h]=0,n[h|256]=32768,r[h]=24,r[h|256]=24):l<-14?(n[h]=1024>>-l-14,n[h|256]=1024>>-l-14|32768,r[h]=-l-1,r[h|256]=-l-1):l<=15?(n[h]=l+15<<10,n[h|256]=l+15<<10|32768,r[h]=13,r[h|256]=13):l<128?(n[h]=31744,n[h|256]=64512,r[h]=24,r[h|256]=24):(n[h]=31744,n[h|256]=64512,r[h]=13,r[h|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let h=1;h<1024;++h){let l=h<<13,c=0;for(;(l&8388608)===0;)l<<=1,c-=8388608;l&=-8388609,c+=947912704,s[h]=l|c}for(let h=1024;h<2048;++h)s[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)a[h]=h<<23;a[31]=1199570944,a[32]=2147483648;for(let h=33;h<63;++h)a[h]=2147483648+(h-32<<23);a[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(o[h]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Dd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ye(i,-65504,65504),Zn.floatView[0]=i;let e=Zn.uint32View[0],t=e>>23&511;return Zn.baseTable[t]+((e&8388607)>>Zn.shiftTable[t])}function Ud(i){let e=i>>10;return Zn.uint32View[0]=Zn.mantissaTable[Zn.offsetTable[e]+(i&1023)]+Zn.exponentTable[e],Zn.floatView[0]}var fs=class{static toHalfFloat(e){return Dd(e)}static fromHalfFloat(e){return Ud(e)}},Rt=new B,Js=new Ze,Fd=0,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_r(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_r(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_r(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_r(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_r(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}};var ps=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ms=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nd=0,Mn=new nt,ul=new bt,fr=new B,dn=new Fn,ns=new Fn,Bt=new B,rt=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ol(e)?ms:ps)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(dn.min,ns.min),dn.expandByPoint(Bt),Bt.addVectors(dn.max,ns.max),dn.expandByPoint(Bt)):(dn.expandByPoint(ns.min),dn.expandByPoint(ns.max))}dn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Bt.fromBufferAttribute(o,l),h&&(fr.fromBufferAttribute(e,l),Bt.add(fr)),r=Math.max(r,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let F=0;F<n.count;F++)o[F]=new B,h[F]=new B;let l=new B,c=new B,u=new B,f=new Ze,d=new Ze,g=new Ze,x=new B,m=new B;function p(F,_,y){l.fromBufferAttribute(n,F),c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,F),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,y),c.sub(l),u.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(R),o[F].add(x),o[_].add(x),o[y].add(x),h[F].add(m),h[_].add(m),h[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,_=w.length;F<_;++F){let y=w[F],R=y.start,I=y.count;for(let D=R,H=R+I;D<H;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new B,S=new B,E=new B,A=new B;function C(F){E.fromBufferAttribute(r,F),A.copy(E);let _=o[F];b.copy(_),b.sub(E.multiplyScalar(E.dot(_))).normalize(),S.crossVectors(A,_);let R=S.dot(h[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,R)}for(let F=0,_=w.length;F<_;++F){let y=w[F],R=y.start,I=y.count;for(let D=R,H=R+I;D<H;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new B,s=new B,a=new B,o=new B,h=new B,l=new B,c=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(c),h.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,h){let l=o.array,c=o.itemSize,u=o.normalized,f=new l.constructor(h.length*c),d=0,g=0;for(let x=0,m=h.length;x<m;x++){o.isInterleavedBufferAttribute?d=h[x]*o.data.stride+o.offset:d=h[x]*c;for(let p=0;p<c;p++)f[g++]=l[d++]}return new it(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let h=r[o],l=e(h,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let h=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let f=l[c],d=e(f,n);h.push(d)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];c.push(d.toJSON(e.data))}c.length>0&&(r[h]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new nt,Fi=new pa,$s=new bi,Oc=new B,Ks=new B,js=new B,Qs=new B,dl=new B,ea=new B,zc=new B,ta=new B,qe=class extends bt{constructor(e=new rt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ea.set(0,0,0);for(let h=0,l=s.length;h<l;h++){let c=o[h],u=s[h];c!==0&&(dl.fromBufferAttribute(u,e),a?ea.addScaledVector(dl,c):ea.addScaledVector(dl.sub(t),c))}t.add(ea)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),Fi.copy(e.ray).recast(e.near),!($s.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere($s,Oc)===null||Fi.origin.distanceToSquared(Oc)>(e.far-e.near)**2))&&(Bc.copy(s).invert(),Fi.copy(e.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,h=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=w,E=b;S<E;S+=3){let A=o.getX(S),C=o.getX(S+1),F=o.getX(S+2);r=na(this,p,e,n,l,c,u,A,C,F),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let w=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);r=na(this,a,e,n,l,c,u,w,b,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(h.count,Math.min(m.start+m.count,d.start+d.count));for(let S=w,E=b;S<E;S+=3){let A=S,C=S+1,F=S+2;r=na(this,p,e,n,l,c,u,A,C,F),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(h.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let w=m,b=m+1,S=m+2;r=na(this,a,e,n,l,c,u,w,b,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Bd(i,e,t,n,r,s,a,o){let h;if(e.side===Qt?h=n.intersectTriangle(a,s,r,!0,o):h=n.intersectTriangle(r,s,a,e.side===$n,o),h===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ta);return l<t.near||l>t.far?null:{distance:l,point:ta.clone(),object:i}}function na(i,e,t,n,r,s,a,o,h,l){i.getVertexPosition(o,Ks),i.getVertexPosition(h,js),i.getVertexPosition(l,Qs);let c=Bd(i,e,t,n,Ks,js,Qs,zc);if(c){let u=new B;yi.getBarycoord(zc,Ks,js,Qs,u),r&&(c.uv=yi.getInterpolatedAttribute(r,o,h,l,u,new Ze)),s&&(c.uv1=yi.getInterpolatedAttribute(s,o,h,l,u,new Ze)),a&&(c.normal=yi.getInterpolatedAttribute(a,o,h,l,u,new B),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:h,c:l,normal:new B,materialIndex:0};yi.getNormal(Ks,js,Qs,f.normal),c.face=f,c.barycoord=u}return c}var mn=class i extends rt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let h=[],l=[],c=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(u,2));function g(x,m,p,w,b,S,E,A,C,F,_){let y=S/C,R=E/F,I=S/2,D=E/2,H=A/2,U=C+1,L=F+1,V=0,O=0,q=new B;for(let J=0;J<L;J++){let te=J*R-D;for(let he=0;he<U;he++){let Ce=he*y-I;q[x]=Ce*w,q[m]=te*b,q[p]=H,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=A>0?1:-1,c.push(q.x,q.y,q.z),u.push(he/C),u.push(1-J/F),V+=1}}for(let J=0;J<F;J++)for(let te=0;te<C;te++){let he=f+te+U*J,Ce=f+te+U*(J+1),be=f+(te+1)+U*(J+1),De=f+(te+1)+U*J;h.push(he,Ce,De),h.push(Ce,be,De),O+=6}o.addGroup(d,O,_),d+=O,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=Xi(i[t]);for(let r in n)e[r]=n[r]}return e}function Od(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Uh={clone:Xi,merge:$t},zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gs=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new B,kc=new Ze,Vc=new Ze,Zt=class extends gs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,kc,Vc),t.subVectors(Vc,kc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ss*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/h,t-=a.offsetY*n/l,r*=a.width/h,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pr=-90,mr=1,ma=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(pr,mr,e,t);r.layers=this.layers,this.add(r);let s=new Zt(pr,mr,e,t);s.layers=this.layers,this.add(s);let a=new Zt(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(pr,mr,e,t);o.layers=this.layers,this.add(o);let h=new Zt(pr,mr,e,t);h.layers=this.layers,this.add(h);let l=new Zt(pr,mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,h]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,h,l,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xs=class extends Jt{constructor(e=[],t=Hi,n,r,s,a,o,h,l,c){super(e,t,n,r,s,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mn(5,5,5),s=new wt({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ri});s.uniforms.tEquirect.value=t;let a=new qe(r,s),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Pt),new ma(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ot=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vd={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return o!==null&&(o.visible=r!==null),h!==null&&(h.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var _s=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sn=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var wi=class extends Jt{constructor(e=null,t=1,n=1,r,s,a,o,h,l=Vt,c=Vt,u,f){super(null,a,o,h,l,c,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends it{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new nt,Gc=new nt,ia=[],Hc=new Fn,Gd=new nt,is=new qe,rs=new bi,In=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Gd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Hc.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Hc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),rs.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),e.ray.intersectsSphere(rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,gr),Gc.multiplyMatrices(n,gr),is.matrixWorld=Gc,is.raycast(e,ia);for(let a=0,o=ia.length;a<o;a++){let h=ia[a];h.instanceId=s,h.object=this,t.push(h)}ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(r*this.count),r,this.count,Fr,xn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=r*e;s[h]=o,s.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fl=new B,Hd=new B,Wd=new Xe,rn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fl.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wd.getNormalMatrix(e),r=this.coplanarPoint(fl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new bi,Xd=new Ze(.5,.5),ra=new B,Er=class{constructor(e=new rn,t=new rn,n=new rn,r=new rn,s=new rn,a=new rn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],h=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],w=s[12],b=s[13],S=s[14],E=s[15];if(r[0].setComponents(l-a,d-c,p-g,E-w).normalize(),r[1].setComponents(l+a,d+c,p+g,E+w).normalize(),r[2].setComponents(l+o,d+u,p+x,E+b).normalize(),r[3].setComponents(l-o,d-u,p-x,E-b).normalize(),n)r[4].setComponents(h,f,m,S).normalize(),r[5].setComponents(l-h,d-f,p-m,E-S).normalize();else if(r[4].setComponents(l-h,d-f,p-m,E-S).normalize(),t===Pn)r[5].setComponents(l+h,d+f,p+m,E+S).normalize();else if(t===cs)r[5].setComponents(h,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);let t=Xd.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ra.x=r.normal.x>0?e.max.x:e.min.x,ra.y=r.normal.y>0?e.max.y:e.min.y,ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ln=class extends Jt{constructor(e,t,n,r,s,a,o,h,l){super(e,t,n,r,s,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ki=class extends Jt{constructor(e,t,n=On,r,s,a,o=Vt,h=Vt,l,c=yr,u=1){if(c!==yr&&c!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,h,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vs=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ti=class i extends rt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:h};let l=this;r=Math.floor(r),s=Math.floor(s);let c=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;w(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function w(){let S=new B,E=new B,A=0,C=(t-e)/n;for(let F=0;F<=s;F++){let _=[],y=F/s,R=y*(t-e)+e;for(let I=0;I<=r;I++){let D=I/r,H=D*h+o,U=Math.sin(H),L=Math.cos(H);E.x=R*U,E.y=-y*n+m,E.z=R*L,u.push(E.x,E.y,E.z),S.set(U,C,L).normalize(),f.push(S.x,S.y,S.z),d.push(D,1-y),_.push(g++)}x.push(_)}for(let F=0;F<r;F++)for(let _=0;_<s;_++){let y=x[_][F],R=x[_+1][F],I=x[_+1][F+1],D=x[_][F+1];(e>0||_!==0)&&(c.push(y,R,D),A+=3),(t>0||_!==s-1)&&(c.push(R,I,D),A+=3)}l.addGroup(p,A,0),p+=A}function b(S){let E=g,A=new Ze,C=new B,F=0,_=S===!0?e:t,y=S===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let R=g;for(let I=0;I<=r;I++){let H=I/r*h+o,U=Math.cos(H),L=Math.sin(H);C.x=_*L,C.y=m*y,C.z=_*U,u.push(C.x,C.y,C.z),f.push(0,y,0),A.x=U*.5+.5,A.y=L*.5*y+.5,d.push(A.x,A.y),g++}for(let I=0;I<r;I++){let D=E+I,H=R+I;S===!0?c.push(H,H+1,D):c.push(H+1,H,D),F+=3}l.addGroup(p,F,S===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var an=class i extends rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),h=Math.floor(r),l=o+1,c=h+1,u=e/o,f=t/h,d=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let w=p*f-a;for(let b=0;b<l;b++){let S=b*u-s;g.push(S,-w,0),x.push(0,0,1),m.push(b/o),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let w=0;w<o;w++){let b=w+l*p,S=w+l*(p+1),E=w+1+l*(p+1),A=w+1+l*p;d.push(b,S,A),d.push(S,E,A)}this.setIndex(d),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ys=class i extends rt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],h=[],l=[],c=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),f.subVectors(u,c).normalize(),h.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,w=(r+1)*d+g;a.push(x,m,w),a.push(m,p,w)}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Nn=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ii=class extends ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xa=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_a=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends Vi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],h=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gl:s=e,o=2*t-n;break;case xl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case gl:a=e,h=2*n-t;break;case xl:a=1,h=n+r[1]-r[0];break;default:a=e-1,h=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(h-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,w=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*x+.5*g,S=d*m-d*x;for(let E=0;E!==o;++E)s[E]=p*a[c+E]+w*a[l+E]+b*a[h+E]+S*a[u+E];return s}},ya=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=(n-t)/(r-t),u=1-c;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[h+f]*c;return s}},Ma=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case os:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return os;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(r!==void 0&&qd(r))for(let o=0,h=r.length;o!==h;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===aa,s=e.length-1,a=1;for(let o=1;o<s;++o){let h=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(r)h=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,h=a*n,l=0;l!==n;++l)t[h+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ua;var Ai=class extends gn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=os;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};Sa.prototype.ValueTypeName="color";var ba=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="number";var wa=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(r-t),l=e*o;for(let c=l+o;l!==c;l+=4)ei.slerpFlat(s,0,a,l-o,a,l,h);return s}},Ms=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends gn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=os;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName="vector";var oa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Aa=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fh=new Aa,Cr=class{constructor(e){this.manager=e!==void 0?e:Fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,Ea=class extends Cr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=oa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=xr.get(a);u===void 0&&(u=[],xr.set(a,u)),u.push({onLoad:t,onError:r})}return a}let o=Sr("img");function h(){c(),t&&t(this);let u=xr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}xr.delete(this),s.manager.itemEnd(e)}function l(u){c(),r&&r(u),oa.remove(`image:${e}`);let f=xr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}xr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oa.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Ss=class extends Cr{constructor(e){super(e)}load(e,t,n,r){let s=new Jt,a=new Ea(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},bs=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ws=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pl=new nt,Wc=new B,Xc=new B,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Dn=class extends gs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ml=class extends yl{constructor(){super(new Dn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ca=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kl="\\[\\]\\.:\\/",Yd=new RegExp("["+kl+"]","g"),Vl="[^"+kl+"]",Zd="[^"+kl.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",Vl),$d=/(WCOD+)?/.source.replace("WCOD",Zd),Kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),Qd=new RegExp("^"+Jd+$d+Kd+jd+"$"),ef=["material","materials","bones","map"],Sl=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(e){let t=Qd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ef.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Sl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);function Gl(i,e,t,n){let r=tf(n);switch(t){case Ll:return i*e;case Fr:return i*e/r.components*r.byteLength;case Ha:return i*e/r.components*r.byteLength;case Ul:return i*e*2/r.components*r.byteLength;case Wa:return i*e*2/r.components*r.byteLength;case Dl:return i*e*3/r.components*r.byteLength;case zt:return i*e*4/r.components*r.byteLength;case Xa:return i*e*4/r.components*r.byteLength;case Es:case Cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rs:case Ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(e,8)/2;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case po:case mo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xo:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vo:case yo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tf(i){switch(i){case Un:case Cl:return{byteLength:1,components:1};case Lr:case Rl:case Ht:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case On:case ka:case xn:return{byteLength:4,components:1};case Pl:case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function su(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function cf(i){let e=new WeakMap;function t(o,h){let l=o.array,c=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,c),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,l){let c=h.array,u=h.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:r,remove:s,update:a}}var hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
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
#endif`,df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gf=`#ifdef USE_AOMAP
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
#endif`,xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_f=`#ifdef USE_BATCHING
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
#endif`,vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,wf=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Df=`#define PI 3.141592653589793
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
} // validated`,Uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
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
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,lp=`struct PhysicalMaterial {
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
}`,cp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define LAMBERT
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
}`,Em=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:hf,alphahash_pars_fragment:uf,alphamap_fragment:df,alphamap_pars_fragment:ff,alphatest_fragment:pf,alphatest_pars_fragment:mf,aomap_fragment:gf,aomap_pars_fragment:xf,batching_pars_vertex:_f,batching_vertex:vf,begin_vertex:yf,beginnormal_vertex:Mf,bsdfs:Sf,iridescence_fragment:bf,bumpmap_pars_fragment:wf,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Cf,color_fragment:Rf,color_pars_fragment:Pf,color_pars_vertex:If,color_vertex:Lf,common:Df,cube_uv_reflection_fragment:Uf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Nf,displacementmap_vertex:Bf,emissivemap_fragment:Of,emissivemap_pars_fragment:zf,colorspace_fragment:kf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Wf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:np,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:$f,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:jf,lights_lambert_fragment:Qf,lights_lambert_pars_fragment:ep,lights_pars_begin:tp,lights_toon_fragment:ip,lights_toon_pars_fragment:rp,lights_phong_fragment:sp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:xp,map_particle_fragment:_p,map_particle_pars_fragment:vp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:Sp,morphcolor_vertex:bp,morphnormal_vertex:wp,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ap,normal_fragment_begin:Ep,normal_fragment_maps:Cp,normal_pars_fragment:Rp,normal_pars_vertex:Pp,normal_vertex:Ip,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Np,opaque_fragment:Bp,packing:Op,premultiplied_alpha_fragment:zp,project_vertex:kp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:Jp,skinning_pars_vertex:$p,skinning_vertex:Kp,skinnormal_vertex:jp,specularmap_fragment:Qp,specularmap_pars_fragment:em,tonemapping_fragment:tm,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:rm,uv_pars_fragment:sm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:dm,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:xm,distanceRGBA_frag:_m,equirect_vert:vm,equirect_frag:ym,linedashed_vert:Mm,linedashed_frag:Sm,meshbasic_vert:bm,meshbasic_frag:wm,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Em,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Pm,meshphong_vert:Im,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Nm,points_vert:Bm,points_frag:Om,shadow_vert:zm,shadow_frag:km,sprite_vert:Vm,sprite_frag:Gm},pe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},zn={basic:{uniforms:$t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:$t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:$t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:$t([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:$t([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:$t([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:$t([pe.points,pe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:$t([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:$t([pe.common,pe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:$t([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:$t([pe.sprite,pe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:$t([pe.common,pe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:$t([pe.lights,pe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};zn.physical={uniforms:$t([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var So={r:0,b:0,g:0},qi=new Sn,Hm=new nt;function Wm(i,e,t,n,r,s,a){let o=new Te(0),h=s===!0?0:1,l,c,u=null,f=0,d=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?t:e).get(S)),S}function x(b){let S=!1,E=g(b);E===null?p(o,h):E&&E.isColor&&(p(E,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,S){let E=g(S);E&&(E.isCubeTexture||E.mapping===Ts)?(c===void 0&&(c=new qe(new mn(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Xi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),qi.copy(S.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(qi)),c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==ot,(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new qe(new an(2,2),new wt({name:"BackgroundMaterial",uniforms:Xi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,S){b.getRGB(So,zl(i)),n.buffers.color.setClear(So.r,So.g,So.b,S,a)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),h=S,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,p(o,h)},render:x,addToRenderList:m,dispose:w}}function Xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(y,R,I,D,H){let U=!1,L=u(D,I,R);s!==L&&(s=L,l(s.object)),U=d(y,D,I,H),U&&g(y,D,I,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(y,R,I,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function h(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function u(y,R,I){let D=I.wireframe===!0,H=n[y.id];H===void 0&&(H={},n[y.id]=H);let U=H[R.id];U===void 0&&(U={},H[R.id]=U);let L=U[D];return L===void 0&&(L=f(h()),U[D]=L),L}function f(y){let R=[],I=[],D=[];for(let H=0;H<t;H++)R[H]=0,I[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:D,object:y,attributes:{},index:null}}function d(y,R,I,D){let H=s.attributes,U=R.attributes,L=0,V=I.getAttributes();for(let O in V)if(V[O].location>=0){let J=H[O],te=U[O];if(te===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),J===void 0||J.attribute!==te||te&&J.data!==te.data)return!0;L++}return s.attributesNum!==L||s.index!==D}function g(y,R,I,D){let H={},U=R.attributes,L=0,V=I.getAttributes();for(let O in V)if(V[O].location>=0){let J=U[O];J===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(J=y.instanceColor));let te={};te.attribute=J,J&&J.data&&(te.data=J.data),H[O]=te,L++}s.attributes=H,s.attributesNum=L,s.index=D}function x(){let y=s.newAttributes;for(let R=0,I=y.length;R<I;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let I=s.newAttributes,D=s.enabledAttributes,H=s.attributeDivisors;I[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),H[y]!==R&&(i.vertexAttribDivisor(y,R),H[y]=R)}function w(){let y=s.newAttributes,R=s.enabledAttributes;for(let I=0,D=R.length;I<D;I++)R[I]!==y[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function b(y,R,I,D,H,U,L){L===!0?i.vertexAttribIPointer(y,R,I,H,U):i.vertexAttribPointer(y,R,I,D,H,U)}function S(y,R,I,D){x();let H=D.attributes,U=I.getAttributes(),L=R.defaultAttributeValues;for(let V in U){let O=U[V];if(O.location>=0){let q=H[V];if(q===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){let J=q.normalized,te=q.itemSize,he=e.get(q);if(he===void 0)continue;let Ce=he.buffer,be=he.type,De=he.bytesPerElement,W=be===i.INT||be===i.UNSIGNED_INT||q.gpuType===ka;if(q.isInterleavedBufferAttribute){let K=q.data,re=K.stride,_e=q.offset;if(K.isInstancedInterleavedBuffer){for(let fe=0;fe<O.locationSize;fe++)p(O.location+fe,K.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let fe=0;fe<O.locationSize;fe++)m(O.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let fe=0;fe<O.locationSize;fe++)b(O.location+fe,te/O.locationSize,be,J,re*De,(_e+te/O.locationSize*fe)*De,W)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,q.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<O.locationSize;K++)m(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let K=0;K<O.locationSize;K++)b(O.location+K,te/O.locationSize,be,J,te*De,te/O.locationSize*K*De,W)}}else if(L!==void 0){let J=L[V];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(O.location,J);break;case 3:i.vertexAttrib3fv(O.location,J);break;case 4:i.vertexAttrib4fv(O.location,J);break;default:i.vertexAttrib1fv(O.location,J)}}}}w()}function E(){F();for(let y in n){let R=n[y];for(let I in R){let D=R[I];for(let H in D)c(D[H].object),delete D[H];delete R[I]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let I in R){let D=R[I];for(let H in D)c(D[H].object),delete D[H];delete R[I]}delete n[y.id]}function C(y){for(let R in n){let I=n[R];if(I[y.id]===void 0)continue;let D=I[y.id];for(let H in D)c(D[H].object),delete D[H];delete I[y.id]}}function F(){_(),a=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function qm(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];t.update(d,n,1)}function h(l,c,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],c[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function Ym(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==zt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let F=C===Ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xn&&!F)}function h(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:E,maxSamples:A}}function Zm(i){let e=this,t=null,n=0,r=!1,s=!1,a=new rn,o=new Xe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=c(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?c(null):l();else{let w=s?0:n,b=w*4,S=p.clippingState||null;h.value=S,S=c(g,f,b,d);for(let E=0;E!==b;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=h.value,g!==!0||m===null){let p=d+x*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=d;b!==x;++b,S+=4)a.copy(u[b]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Jm(i){let e=new WeakMap;function t(a,o){return o===Ir?a.mapping=Hi:o===Oa&&(a.mapping=Wi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ir||o===Oa)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let l=new ga(h.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Or=4,Nh=[.125,.215,.35,.446,.526,.582],Ji=20,Hl=new Dn,Bh=new Te,Wl=null,Xl=0,ql=0,Yl=!1,Zi=(1+Math.sqrt(5))/2,Br=1/Zi,Oh=[new B(-Zi,Br,0),new B(Zi,Br,0),new B(-Br,0,Zi),new B(Br,0,Zi),new B(0,Zi,-Br),new B(0,Zi,Br),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],$m=new B,kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=$m}=s;Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,Xl,ql),this._renderer.xr.enabled=Yl,e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:Ht,format:zt,colorSpace:jn,depthBuffer:!1},r=zh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(s)),this._blurMaterial=jm(s,e,t)}return r}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,r,s){let h=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Bh),u.toneMapping=si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new pn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new qe(new mn,x),p=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,p=!0):(x.color.copy(Bh),p=!0);for(let b=0;b<6;b++){let S=b%3;S===0?(h.up.set(0,l[b],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+c[b],s.y,s.z)):S===1?(h.up.set(0,0,l[b]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+c[b],s.z)):(h.up.set(0,l[b],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+c[b]));let E=this._cubeSize;bo(r,S*E,b>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,h),u.render(e,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Hi||e.mapping===Wi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new qe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let h=this._cubeSize;bo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Oh[(r-s-1)%Oh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new qe(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ji-1),x=s/g,m=isFinite(s)?1+Math.floor(c*x):Ji;m>Ji&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);let p=[],w=0;for(let C=0;C<Ji;++C){let F=C/x,_=Math.exp(-F*F/2);p.push(_),C===0?w+=_:C<m&&(w+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let S=this._sizeLods[r],E=3*S*(r>b-Or?r-b+Or:0),A=4*(this._cubeSize-S);bo(t,E,A,3*S,2*S),h.setRenderTarget(t),h.render(u,Hl)}};function Km(i){let e=[],t=[],n=[],r=i,s=i-Or+1+Nh.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let h=1/o;a>i-Or?h=Nh[a-i+Or-1]:a===0&&(h=0),n.push(h);let l=1/(o-2),c=-l,u=1+l,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*d),b=new Float32Array(m*g*d),S=new Float32Array(p*g*d);for(let A=0;A<d;A++){let C=A%3*2/3-1,F=A>2?0:-1,_=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];w.set(_,x*g*A),b.set(f,m*g*A);let y=[A,A,A,A,A,A];S.set(y,p*g*A)}let E=new rt;E.setAttribute("position",new it(w,x)),E.setAttribute("uv",new it(b,m)),E.setAttribute("faceIndex",new it(S,p)),e.push(E),r>Or&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zh(i,e,t){let n=new Gt(i,e,t);return n.texture.mapping=Ts,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function jm(i,e,t){let n=new Float32Array(Ji),r=new B(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ic(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function kh(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Vh(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ic(){return`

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
	`}function Qm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,l=h===Ir||h===Oa,c=h===Hi||h===Wi;if(l||c){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new kr(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||c&&d&&r(d)?(t===null&&(t=new kr(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function s(o){let h=o.target;h.removeEventListener("dispose",s);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function e0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function t0(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function h(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let b=0,S=w.length;b<S;b+=3){let E=w[b+0],A=w[b+1],C=w[b+2];f.push(E,A,A,C,C,E)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,S=w.length/3-1;b<S;b+=3){let E=b+0,A=b+1,C=b+2;f.push(E,A,A,C,C,E)}}else return;let m=new(Ol(f)?ms:ps)(f,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function c(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:c}}function n0(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function h(f,d){i.drawElements(n,d,s,f*a),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*a,g),t.update(d,n,g))}function c(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*x[w];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function i0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function r0(i,e,t){let n=new WeakMap,r=new yt;function s(a,o,h){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==u){let _=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let S=o.attributes.position.count*b,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*E*4*u),C=new hs(A,S,E,u);C.type=xn,C.needsUpdate=!0;let F=b*4;for(let y=0;y<u;y++){let R=m[y],I=p[y],D=w[y],H=S*E*4*y;for(let U=0;U<R.count;U++){let L=U*F;d===!0&&(r.fromBufferAttribute(R,U),A[H+L+0]=r.x,A[H+L+1]=r.y,A[H+L+2]=r.z,A[H+L+3]=0),g===!0&&(r.fromBufferAttribute(I,U),A[H+L+4]=r.x,A[H+L+5]=r.y,A[H+L+6]=r.z,A[H+L+7]=0),x===!0&&(r.fromBufferAttribute(D,U),A[H+L+8]=r.x,A[H+L+9]=r.y,A[H+L+10]=r.z,A[H+L+11]=D.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new Ze(S,E)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function s0(i,e,t,n){let r=new WeakMap;function s(h){let l=n.render.frame,c=h.geometry,u=e.get(h,c);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var au=new Jt,Gh=new ki(1,1),ou=new hs,lu=new ti,cu=new xs,Hh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Hh[r];if(s===void 0&&(s=new Float32Array(r),Hh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ao(i,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function a0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function h0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),Ft(t,n)}}function u0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),Ft(t,n)}}function d0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),Ft(t,n)}}function f0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function x0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function v0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function M0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=Fl,s=Gh):s=au,t.setTexture2D(e||s,r)}function S0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||lu,r)}function b0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||cu,r)}function w0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ou,r)}function T0(i){switch(i){case 5126:return a0;case 35664:return o0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return _0;case 36295:return v0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return w0}}function A0(i,e){i.uniform1fv(this.addr,e)}function E0(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function C0(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function R0(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function P0(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I0(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L0(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function D0(i,e){i.uniform1iv(this.addr,e)}function U0(i,e){i.uniform2iv(this.addr,e)}function F0(i,e){i.uniform3iv(this.addr,e)}function N0(i,e){i.uniform4iv(this.addr,e)}function B0(i,e){i.uniform1uiv(this.addr,e)}function O0(i,e){i.uniform2uiv(this.addr,e)}function z0(i,e){i.uniform3uiv(this.addr,e)}function k0(i,e){i.uniform4uiv(this.addr,e)}function V0(i,e,t){let n=this.cache,r=e.length,s=Ao(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||au,s[a])}function G0(i,e,t){let n=this.cache,r=e.length,s=Ao(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||lu,s[a])}function H0(i,e,t){let n=this.cache,r=e.length,s=Ao(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||cu,s[a])}function W0(i,e,t){let n=this.cache,r=e.length,s=Ao(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ou,s[a])}function X0(i){switch(i){case 5126:return A0;case 35664:return E0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return I0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return F0;case 35669:case 35673:return N0;case 5125:return B0;case 36294:return O0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return W0}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T0(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X0(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function Zh(i,e){i.seq.push(e),i.map[e.id]=e}function q0(i,e,t){let n=i.name,r=n.length;for(Zl.lastIndex=0;;){let s=Zl.exec(n),a=Zl.lastIndex,o=s[1],h=s[2]==="]",l=s[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===r){Zh(t,l===void 0?new Jl(o,i,e):new $l(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Kl(o),Zh(t,u)),t=u}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);q0(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Jh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Y0=37297,Z0=0;function J0(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $h=new Xe;function $0(i){Ke._getMatrix($h,Ke.workingColorSpace,i);let e=`mat3( ${$h.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case ls:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+J0(i.getShaderSource(e),o)}else return s}function K0(i,e){let t=$0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j0(i,e){let t;switch(e){case ph:t="Linear";break;case mh:t="Reinhard";break;case gh:t="Cineon";break;case Ba:t="ACESFilmic";break;case _h:t="AgX";break;case vh:t="Neutral";break;case xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wo=new B;function Q0(){Ke.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),e=wo.y.toFixed(4),t=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function tg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ng(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ls(i){return i!==""}function jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(ig,sg)}var rg=new Map;function sg(i,e){let t=He[e];if(t===void 0){let n=rg.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(ag,og)}function og(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function lg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function cg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Wi:e="ENVMAP_TYPE_CUBE";break;case Ts:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:e="ENVMAP_MODE_REFRACTION";break}return e}function ug(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Na:e="ENVMAP_BLENDING_MULTIPLY";break;case dh:e="ENVMAP_BLENDING_MIX";break;case fh:e="ENVMAP_BLENDING_ADD";break}return e}function dg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,h=lg(t),l=cg(t),c=hg(t),u=ug(t),f=dg(t),d=eg(t),g=tg(s),x=r.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?He.tonemapping_pars_fragment:"",t.toneMapping!==si?j0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,K0("linearToOutputTexel",t.outputColorSpace),Q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),a=jl(a),a=jh(a,t),a=Qh(a,t),o=jl(o),o=jh(o,t),o=Qh(o,t),a=eu(a),o=eu(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+a,S=w+p+o,E=Jh(r,r.VERTEX_SHADER,b),A=Jh(r,r.FRAGMENT_SHADER,S);r.attachShader(x,E),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(E)||"",H=r.getShaderInfoLog(A)||"",U=I.trim(),L=D.trim(),V=H.trim(),O=!0,q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,A);else{let J=Kh(r,E,"vertex"),te=Kh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+J+`
`+te)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(L===""||V==="")&&(q=!1);q&&(R.diagnostics={runnable:O,programLog:U,vertexShader:{log:L,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(E),r.deleteShader(A),F=new zr(r,x),_=ng(r,x)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Y0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var pg=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ec(e),t.set(e,n)),n}},ec=class{constructor(e){this.id=pg++,this.code=e,this.usedTimes=0}};function mg(i,e,t,n,r,s,a){let o=new ds,h=new Ql,l=new Set,c=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,R,I,D){let H=I.fog,U=D.geometry,L=_.isMeshStandardMaterial?I.environment:null,V=(_.isMeshStandardMaterial?t:e).get(_.envMap||L),O=V&&V.mapping===Ts?V.image.height:null,q=g[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,te=J!==void 0?J.length:0,he=0;U.morphAttributes.position!==void 0&&(he=1),U.morphAttributes.normal!==void 0&&(he=2),U.morphAttributes.color!==void 0&&(he=3);let Ce,be,De,W;if(q){let Ve=zn[q];Ce=Ve.vertexShader,be=Ve.fragmentShader}else Ce=_.vertexShader,be=_.fragmentShader,h.update(_),De=h.getVertexShaderID(_),W=h.getFragmentShaderID(_);let K=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),_e=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,Ue=!!_.map,je=!!_.matcap,P=!!V,Qe=!!_.aoMap,Le=!!_.lightMap,oe=!!_.bumpMap,ve=!!_.normalMap,st=!!_.displacementMap,Re=!!_.emissiveMap,ke=!!_.metalnessMap,ft=!!_.roughnessMap,lt=_.anisotropy>0,T=_.clearcoat>0,v=_.dispersion>0,G=_.iridescence>0,$=_.sheen>0,Q=_.transmission>0,Z=lt&&!!_.anisotropyMap,ue=T&&!!_.clearcoatMap,ee=T&&!!_.clearcoatNormalMap,Pe=T&&!!_.clearcoatRoughnessMap,ye=G&&!!_.iridescenceMap,ne=G&&!!_.iridescenceThicknessMap,de=$&&!!_.sheenColorMap,Ae=$&&!!_.sheenRoughnessMap,we=!!_.specularMap,ce=!!_.specularColorMap,We=!!_.specularIntensityMap,N=Q&&!!_.transmissionMap,se=Q&&!!_.thicknessMap,le=!!_.gradientMap,Me=!!_.alphaMap,ie=_.alphaTest>0,j=!!_.alphaHash,Ee=!!_.extensions,Ne=si;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let xe={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:be,defines:_.defines,customVertexShaderID:De,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:_e,instancingColor:_e&&D.instanceColor!==null,instancingMorph:_e&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:jn,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:je,envMap:P,envMapMode:P&&V.mapping,envMapCubeUVHeight:O,aoMap:Qe,lightMap:Le,bumpMap:oe,normalMap:ve,displacementMap:f&&st,emissiveMap:Re,normalMapObjectSpace:ve&&_.normalMapType===bh,normalMapTangentSpace:ve&&_.normalMapType===Mo,metalnessMap:ke,roughnessMap:ft,anisotropy:lt,anisotropyMap:Z,clearcoat:T,clearcoatMap:ue,clearcoatNormalMap:ee,clearcoatRoughnessMap:Pe,dispersion:v,iridescence:G,iridescenceMap:ye,iridescenceThicknessMap:ne,sheen:$,sheenColorMap:de,sheenRoughnessMap:Ae,specularMap:we,specularColorMap:ce,specularIntensityMap:We,transmission:Q,transmissionMap:N,thicknessMap:se,gradientMap:le,opaque:_.transparent===!1&&_.blending===Oi&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:ie,alphaHash:j,combine:_.combine,mapUv:Ue&&x(_.map.channel),aoMapUv:Qe&&x(_.aoMap.channel),lightMapUv:Le&&x(_.lightMap.channel),bumpMapUv:oe&&x(_.bumpMap.channel),normalMapUv:ve&&x(_.normalMap.channel),displacementMapUv:st&&x(_.displacementMap.channel),emissiveMapUv:Re&&x(_.emissiveMap.channel),metalnessMapUv:ke&&x(_.metalnessMap.channel),roughnessMapUv:ft&&x(_.roughnessMap.channel),anisotropyMapUv:Z&&x(_.anisotropyMap.channel),clearcoatMapUv:ue&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(_.sheenRoughnessMap.channel),specularMapUv:we&&x(_.specularMap.channel),specularColorMapUv:ce&&x(_.specularColorMap.channel),specularIntensityMapUv:We&&x(_.specularIntensityMap.channel),transmissionMapUv:N&&x(_.transmissionMap.channel),thicknessMapUv:se&&x(_.thicknessMap.channel),alphaMapUv:Me&&x(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ve||lt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ue||Me),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:he,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&Ke.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:Re&&_.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xt,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ee&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&_.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(w(y,_),b(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function w(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function b(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function S(_){let y=g[_.type],R;if(y){let I=zn[y];R=Uh.clone(I.uniforms)}else R=_.uniforms;return R}function E(_,y){let R;for(let I=0,D=c.length;I<D;I++){let H=c[I];if(H.cacheKey===y){R=H,++R.usedTimes;break}}return R===void 0&&(R=new fg(i,y,_,s),c.push(R)),R}function A(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),_.destroy()}}function C(_){h.remove(_)}function F(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:F}}function gg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,h){i.get(a)[o]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function xg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function h(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||xg),n.length>1&&n.sort(f||nu),r.length>1&&r.sort(f||nu)}function c(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:h,finish:c,sort:l}}function _g(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new iu,i.set(n,[a])):r>=s.length?(a=new iu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Te};break;case"SpotLight":t={position:new B,direction:new B,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mg=0;function Sg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bg(i){let e=new vg,t=yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let r=new B,s=new nt,a=new nt;function o(l){let c=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,w=0,b=0,S=0,E=0,A=0,C=0;l.sort(Sg);for(let _=0,y=l.length;_<y;_++){let R=l[_],I=R.color,D=R.intensity,H=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=I.r*D,u+=I.g*D,f+=I.b*D;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],D);C++}else if(R.isDirectionalLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,O=t.get(R);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=R.shadow.matrix,w++}n.directional[d]=L,d++}else if(R.isSpotLight){let L=e.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(I).multiplyScalar(D),L.distance=H,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[x]=L;let V=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,V.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=V.matrix,R.castShadow){let O=t.get(R);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=U,S++}x++}else if(R.isRectAreaLight){let L=e.get(R);L.color.copy(I).multiplyScalar(D),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=L,m++}else if(R.isPointLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let V=R.shadow,O=t.get(R);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=L,g++}else if(R.isHemisphereLight){let L=e.get(R);L.skyColor.copy(R.color).multiplyScalar(D),L.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==w||F.numPointShadows!==b||F.numSpotShadows!==S||F.numSpotMaps!==E||F.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,F.directionalLength=d,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=w,F.numPointShadows=b,F.numSpotShadows=S,F.numSpotMaps=E,F.numLightProbes=C,n.version=Mg++)}function h(l,c){let u=0,f=0,d=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let b=l[p];if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),u++}else if(b.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:h,state:n}}function ru(i){let e=new bg(i),t=[],n=[];function r(c){l.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function h(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:a}}function wg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new ru(i),e.set(r,[o])):s>=a.length?(o=new ru(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function Eg(i,e,t){let n=new Er,r=new Ze,s=new Ze,a=new yt,o=new xa({depthPacking:Sh}),h=new _a,l={},c=t.maxTextureSize,u={[$n]:Qt,[Qt]:$n,[xt]:xt},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Tg,fragmentShader:Ag}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new rt;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let p=this.type;this.render=function(A,C,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ri),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==Bn&&this.type===Bn,H=p===Bn&&this.type!==Bn;for(let U=0,L=A.length;U<L;U++){let V=A[U],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let q=O.getFrameExtents();if(r.multiply(q),s.copy(O.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/q.x),r.x=s.x*q.x,O.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/q.y),r.y=s.y*q.y,O.mapSize.y=s.y)),O.map===null||D===!0||H===!0){let te=this.type!==Bn?{minFilter:Vt,magFilter:Vt}:{};O.map!==null&&O.map.dispose(),O.map=new Gt(r.x,r.y,te),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let J=O.getViewportCount();for(let te=0;te<J;te++){let he=O.getViewport(te);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),I.viewport(a),O.updateMatrices(V,te),n=O.getFrustum(),S(C,F,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===Bn&&w(O,F),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,R)};function w(A,C){let F=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Gt(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,F,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,F,d,x,null)}function b(A,C,F,_){let y=null,R=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)y=R;else if(y=F.isPointLight===!0?h:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let I=y.uuid,D=C.uuid,H=l[I];H===void 0&&(H={},l[I]=H);let U=H[D];U===void 0&&(U=y.clone(),H[D]=U,C.addEventListener("dispose",E)),y=U}if(y.visible=C.visible,y.wireframe=C.wireframe,_===Bn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=i.properties.get(y);I.light=F}return y}function S(A,C,F,_,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Bn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);let D=e.update(A),H=A.material;if(Array.isArray(H)){let U=D.groups;for(let L=0,V=U.length;L<V;L++){let O=U[L],q=H[O.materialIndex];if(q&&q.visible){let J=b(A,q,_,y);A.onBeforeShadow(i,A,C,F,D,J,O),i.renderBufferDirect(F,null,D,J,A,O),A.onAfterShadow(i,A,C,F,D,J,O)}}}else if(H.visible){let U=b(A,H,_,y);A.onBeforeShadow(i,A,C,F,D,U,null),i.renderBufferDirect(F,null,D,U,A,null),A.onAfterShadow(i,A,C,F,D,U,null)}}let I=A.children;for(let D=0,H=I.length;D<H;D++)S(I[D],C,F,_,y)}function E(A){A.target.removeEventListener("dispose",E);for(let F in l){let _=l[F],y=A.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Cg={[Pa]:Pr,[Ia]:Ua,[La]:Fa,[zi]:Da,[Pr]:Pa,[Ua]:Ia,[Fa]:La,[Da]:zi};function Rg(i,e){function t(){let N=!1,se=new yt,le=null,Me=new yt(0,0,0,0);return{setMask:function(ie){le!==ie&&!N&&(i.colorMask(ie,ie,ie,ie),le=ie)},setLocked:function(ie){N=ie},setClear:function(ie,j,Ee,Ne,xe){xe===!0&&(ie*=Ne,j*=Ne,Ee*=Ne),se.set(ie,j,Ee,Ne),Me.equals(se)===!1&&(i.clearColor(ie,j,Ee,Ne),Me.copy(se))},reset:function(){N=!1,le=null,Me.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,le=null,Me=null,ie=null;return{setReversed:function(j){if(se!==j){let Ee=e.get("EXT_clip_control");j?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),se=j;let Ne=ie;ie=null,this.setClear(Ne)}},getReversed:function(){return se},setTest:function(j){j?K(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(j){le!==j&&!N&&(i.depthMask(j),le=j)},setFunc:function(j){if(se&&(j=Cg[j]),Me!==j){switch(j){case Pa:i.depthFunc(i.NEVER);break;case Pr:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=j}},setLocked:function(j){N=j},setClear:function(j){ie!==j&&(se&&(j=1-j),i.clearDepth(j),ie=j)},reset:function(){N=!1,le=null,Me=null,ie=null,se=!1}}}function r(){let N=!1,se=null,le=null,Me=null,ie=null,j=null,Ee=null,Ne=null,xe=null;return{setTest:function(Ve){N||(Ve?K(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!N&&(i.stencilMask(Ve),se=Ve)},setFunc:function(Ve,Mt,ut){(le!==Ve||Me!==Mt||ie!==ut)&&(i.stencilFunc(Ve,Mt,ut),le=Ve,Me=Mt,ie=ut)},setOp:function(Ve,Mt,ut){(j!==Ve||Ee!==Mt||Ne!==ut)&&(i.stencilOp(Ve,Mt,ut),j=Ve,Ee=Mt,Ne=ut)},setLocked:function(Ve){N=Ve},setClear:function(Ve){xe!==Ve&&(i.clearStencil(Ve),xe=Ve)},reset:function(){N=!1,se=null,le=null,Me=null,ie=null,j=null,Ee=null,Ne=null,xe=null}}}let s=new t,a=new n,o=new r,h=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,w=null,b=null,S=null,E=null,A=null,C=new Te(0,0,0),F=0,_=!1,y=null,R=null,I=null,D=null,H=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=V>=2);let q=null,J={},te=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Ce=new yt().fromArray(te),be=new yt().fromArray(he);function De(N,se,le,Me){let ie=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<le;Ee++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(se+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return j}let W={};W[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(zi),oe(!1),ve(bl),K(i.CULL_FACE),Qe(ri);function K(N){c[N]!==!0&&(i.enable(N),c[N]=!0)}function re(N){c[N]!==!1&&(i.disable(N),c[N]=!1)}function _e(N,se){return u[N]!==se?(i.bindFramebuffer(N,se),u[N]=se,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function fe(N,se){let le=d,Me=!1;if(N){le=f.get(se),le===void 0&&(le=[],f.set(se,le));let ie=N.textures;if(le.length!==ie.length||le[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Ee=ie.length;j<Ee;j++)le[j]=i.COLOR_ATTACHMENT0+j;le.length=ie.length,Me=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Me=!0);Me&&i.drawBuffers(le)}function Ue(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let je={[Si]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[$c]:i.FUNC_REVERSE_SUBTRACT};je[Kc]=i.MIN,je[jc]=i.MAX;let P={[Qc]:i.ZERO,[eh]:i.ONE,[th]:i.SRC_COLOR,[la]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[lh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(N,se,le,Me,ie,j,Ee,Ne,xe,Ve){if(N===ri){x===!0&&(re(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),N!==Zc){if(N!==m||Ve!==_){if((p!==Si||S!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,S=Si),Ve)switch(N){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Al:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,b=null,E=null,A=null,C.set(0,0,0),F=0,m=N,_=Ve}return}ie=ie||se,j=j||le,Ee=Ee||Me,(se!==p||ie!==S)&&(i.blendEquationSeparate(je[se],je[ie]),p=se,S=ie),(le!==w||Me!==b||j!==E||Ee!==A)&&(i.blendFuncSeparate(P[le],P[Me],P[j],P[Ee]),w=le,b=Me,E=j,A=Ee),(Ne.equals(C)===!1||xe!==F)&&(i.blendColor(Ne.r,Ne.g,Ne.b,xe),C.copy(Ne),F=xe),m=N,_=!1}function Le(N,se){N.side===xt?re(i.CULL_FACE):K(i.CULL_FACE);let le=N.side===Qt;se&&(le=!le),oe(le),N.blending===Oi&&N.transparent===!1?Qe(ri):Qe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let Me=N.stencilWrite;o.setTest(Me),Me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function ve(N){N!==qc?(K(i.CULL_FACE),N!==R&&(N===bl?i.cullFace(i.BACK):N===Yc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),R=N}function st(N){N!==I&&(L&&i.lineWidth(N),I=N)}function Re(N,se,le){N?(K(i.POLYGON_OFFSET_FILL),(D!==se||H!==le)&&(i.polygonOffset(se,le),D=se,H=le)):re(i.POLYGON_OFFSET_FILL)}function ke(N){N?K(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function ft(N){N===void 0&&(N=i.TEXTURE0+U-1),q!==N&&(i.activeTexture(N),q=N)}function lt(N,se,le){le===void 0&&(q===null?le=i.TEXTURE0+U-1:le=q);let Me=J[le];Me===void 0&&(Me={type:void 0,texture:void 0},J[le]=Me),(Me.type!==N||Me.texture!==se)&&(q!==le&&(i.activeTexture(le),q=le),i.bindTexture(N,se||W[N]),Me.type=N,Me.texture=se)}function T(){let N=J[q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(N){Ce.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ce.copy(N))}function Ae(N){be.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),be.copy(N))}function we(N,se){let le=l.get(se);le===void 0&&(le=new WeakMap,l.set(se,le));let Me=le.get(N);Me===void 0&&(Me=i.getUniformBlockIndex(se,N.name),le.set(N,Me))}function ce(N,se){let Me=l.get(se).get(N);h.get(se)!==Me&&(i.uniformBlockBinding(se,Me,N.__bindingPointIndex),h.set(se,Me))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},q=null,J={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,w=null,b=null,S=null,E=null,A=null,C=new Te(0,0,0),F=0,_=!1,y=null,R=null,I=null,D=null,H=null,Ce.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:re,bindFramebuffer:_e,drawBuffers:fe,useProgram:Ue,setBlending:Qe,setMaterial:Le,setFlipSided:oe,setCullFace:ve,setLineWidth:st,setPolygonOffset:Re,setScissorTest:ke,activeTexture:ft,bindTexture:lt,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:G,texImage2D:ye,texImage3D:ne,updateUBOMapping:we,uniformBlockBinding:ce,texStorage2D:ee,texStorage3D:Pe,texSubImage2D:$,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:ue,scissor:de,viewport:Ae,reset:We}}function Pg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,c=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return d?new OffscreenCanvas(T,v):Sr("canvas")}function x(T,v,G){let $=1,Q=lt(T);if((Q.width>G||Q.height>G)&&($=G/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Z=Math.floor($*Q.width),ue=Math.floor($*Q.height);u===void 0&&(u=g(Z,ue));let ee=v?g(Z,ue):u;return ee.width=Z,ee.height=ue,ee.getContext("2d").drawImage(T,0,0,Z,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+ue+")."),ee}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,v,G,$,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=v;if(v===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),v===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let ue=Q?ls:Ke.getTransfer($);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=ue===ot?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function S(T,v){let G;return T?v===null||v===On||v===Dr?G=i.DEPTH24_STENCIL8:v===xn?G=i.DEPTH32F_STENCIL8:v===Lr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===On||v===Dr?G=i.DEPTH_COMPONENT24:v===xn?G=i.DEPTH_COMPONENT32F:v===Lr&&(G=i.DEPTH_COMPONENT16),G}function E(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Vt&&T.minFilter!==Pt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){let v=T.target;v.removeEventListener("dispose",A),F(v),v.isVideoTexture&&c.delete(v)}function C(T){let v=T.target;v.removeEventListener("dispose",C),y(v)}function F(T){let v=n.get(T);if(v.__webglInit===void 0)return;let G=T.source,$=f.get(G);if($){let Q=$[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(T),Object.keys($).length===0&&f.delete(G)}n.remove(T)}function _(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let G=T.source,$=f.get(G);delete $[v.__cacheKey],a.memory.textures--}function y(T){let v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let Q=0;Q<v.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)i.deleteFramebuffer(v.__webglFramebuffer[$]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=T.textures;for(let $=0,Q=G.length;$<Q;$++){let Z=n.get(G[$]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(T)}let R=0;function I(){R=0}function D(){let T=R;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),R+=1,T}function H(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function U(T,v){let G=n.get(T);if(T.isVideoTexture&&ke(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,T,v);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function L(T,v){let G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){W(G,T,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function V(T,v){let G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){W(G,T,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function O(T,v){let G=n.get(T);if(T.version>0&&G.__version!==T.version){K(G,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let q={[Kn]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},J={[Vt]:i.NEAREST,[yh]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},te={[wh]:i.NEVER,[Ph]:i.ALWAYS,[Th]:i.LESS,[Fl]:i.LEQUAL,[Ah]:i.EQUAL,[Rh]:i.GEQUAL,[Eh]:i.GREATER,[Ch]:i.NOTEQUAL};function he(T,v){if(v.type===xn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Pt||v.magFilter===za||v.magFilter===As||v.magFilter===Ci||v.minFilter===Pt||v.minFilter===za||v.minFilter===As||v.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,q[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,q[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,q[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,J[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,J[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Vt||v.minFilter!==As&&v.minFilter!==Ci||v.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ce(T,v){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));let $=v.source,Q=f.get($);Q===void 0&&(Q={},f.set($,Q));let Z=H(v);if(Z!==T.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[Z].usedTimes++;let ue=Q[T.__cacheKey];ue!==void 0&&(Q[T.__cacheKey].usedTimes--,ue.usedTimes===0&&_(v)),T.__cacheKey=Z,T.__webglTexture=Q[Z].texture}return G}function be(T,v,G){return Math.floor(Math.floor(T/G)/v)}function De(T,v,G,$){let Z=T.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,$,v.data);else{Z.sort((ne,de)=>ne.start-de.start);let ue=0;for(let ne=1;ne<Z.length;ne++){let de=Z[ue],Ae=Z[ne],we=de.start+de.count,ce=be(Ae.start,v.width,4),We=be(de.start,v.width,4);Ae.start<=we+1&&ce===We&&be(Ae.start+Ae.count-1,v.width,4)===ce?de.count=Math.max(de.count,Ae.start+Ae.count-de.start):(++ue,Z[ue]=Ae)}Z.length=ue+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ne=0,de=Z.length;ne<de;ne++){let Ae=Z[ne],we=Math.floor(Ae.start/4),ce=Math.ceil(Ae.count/4),We=we%v.width,N=Math.floor(we/v.width),se=ce,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,We,N,se,le,G,$,v.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function W(T,v,G){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let Q=Ce(T,v),Z=v.source;t.bindTexture($,T.__webglTexture,i.TEXTURE0+G);let ue=n.get(Z);if(Z.version!==ue.__version||Q===!0){t.activeTexture(i.TEXTURE0+G);let ee=Ke.getPrimaries(Ke.workingColorSpace),Pe=v.colorSpace===ai?null:Ke.getPrimaries(v.colorSpace),ye=v.colorSpace===ai||ee===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ne=x(v.image,!1,r.maxTextureSize);ne=ft(v,ne);let de=s.convert(v.format,v.colorSpace),Ae=s.convert(v.type),we=b(v.internalFormat,de,Ae,v.colorSpace,v.isVideoTexture);he($,v);let ce,We=v.mipmaps,N=v.isVideoTexture!==!0,se=ue.__version===void 0||Q===!0,le=Z.dataReady,Me=E(v,ne);if(v.isDepthTexture)we=S(v.format===Ur,v.type),se&&(N?t.texStorage2D(i.TEXTURE_2D,1,we,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,we,ne.width,ne.height,0,de,Ae,null));else if(v.isDataTexture)if(We.length>0){N&&se&&t.texStorage2D(i.TEXTURE_2D,Me,we,We[0].width,We[0].height);for(let ie=0,j=We.length;ie<j;ie++)ce=We[ie],N?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce.width,ce.height,de,Ae,ce.data):t.texImage2D(i.TEXTURE_2D,ie,we,ce.width,ce.height,0,de,Ae,ce.data);v.generateMipmaps=!1}else N?(se&&t.texStorage2D(i.TEXTURE_2D,Me,we,ne.width,ne.height),le&&De(v,ne,de,Ae)):t.texImage2D(i.TEXTURE_2D,0,we,ne.width,ne.height,0,de,Ae,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,we,We[0].width,We[0].height,ne.depth);for(let ie=0,j=We.length;ie<j;ie++)if(ce=We[ie],v.format!==zt)if(de!==null)if(N){if(le)if(v.layerUpdates.size>0){let Ee=Gl(ce.width,ce.height,v.format,v.type);for(let Ne of v.layerUpdates){let xe=ce.data.subarray(Ne*Ee/ce.data.BYTES_PER_ELEMENT,(Ne+1)*Ee/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ne,ce.width,ce.height,1,de,xe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ce.width,ce.height,ne.depth,de,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,we,ce.width,ce.height,ne.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ce.width,ce.height,ne.depth,de,Ae,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,we,ce.width,ce.height,ne.depth,0,de,Ae,ce.data)}else{N&&se&&t.texStorage2D(i.TEXTURE_2D,Me,we,We[0].width,We[0].height);for(let ie=0,j=We.length;ie<j;ie++)ce=We[ie],v.format!==zt?de!==null?N?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ce.width,ce.height,de,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,we,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce.width,ce.height,de,Ae,ce.data):t.texImage2D(i.TEXTURE_2D,ie,we,ce.width,ce.height,0,de,Ae,ce.data)}else if(v.isDataArrayTexture)if(N){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,we,ne.width,ne.height,ne.depth),le)if(v.layerUpdates.size>0){let ie=Gl(ne.width,ne.height,v.format,v.type);for(let j of v.layerUpdates){let Ee=ne.data.subarray(j*ie/ne.data.BYTES_PER_ELEMENT,(j+1)*ie/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ne.width,ne.height,1,de,Ae,Ee)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,Ae,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,ne.width,ne.height,ne.depth,0,de,Ae,ne.data);else if(v.isData3DTexture)N?(se&&t.texStorage3D(i.TEXTURE_3D,Me,we,ne.width,ne.height,ne.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,Ae,ne.data)):t.texImage3D(i.TEXTURE_3D,0,we,ne.width,ne.height,ne.depth,0,de,Ae,ne.data);else if(v.isFramebufferTexture){if(se)if(N)t.texStorage2D(i.TEXTURE_2D,Me,we,ne.width,ne.height);else{let ie=ne.width,j=ne.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,we,ie,j,0,de,Ae,null),ie>>=1,j>>=1}}else if(We.length>0){if(N&&se){let ie=lt(We[0]);t.texStorage2D(i.TEXTURE_2D,Me,we,ie.width,ie.height)}for(let ie=0,j=We.length;ie<j;ie++)ce=We[ie],N?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,de,Ae,ce):t.texImage2D(i.TEXTURE_2D,ie,we,de,Ae,ce);v.generateMipmaps=!1}else if(N){if(se){let ie=lt(ne);t.texStorage2D(i.TEXTURE_2D,Me,we,ie.width,ie.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ae,ne)}else t.texImage2D(i.TEXTURE_2D,0,we,de,Ae,ne);m(v)&&p($),ue.__version=Z.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function K(T,v,G){if(v.image.length!==6)return;let $=Ce(T,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);let Z=n.get(Q);if(Q.version!==Z.__version||$===!0){t.activeTexture(i.TEXTURE0+G);let ue=Ke.getPrimaries(Ke.workingColorSpace),ee=v.colorSpace===ai?null:Ke.getPrimaries(v.colorSpace),Pe=v.colorSpace===ai||ue===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ye=v.isCompressedTexture||v.image[0].isCompressedTexture,ne=v.image[0]&&v.image[0].isDataTexture,de=[];for(let j=0;j<6;j++)!ye&&!ne?de[j]=x(v.image[j],!0,r.maxCubemapSize):de[j]=ne?v.image[j].image:v.image[j],de[j]=ft(v,de[j]);let Ae=de[0],we=s.convert(v.format,v.colorSpace),ce=s.convert(v.type),We=b(v.internalFormat,we,ce,v.colorSpace),N=v.isVideoTexture!==!0,se=Z.__version===void 0||$===!0,le=Q.dataReady,Me=E(v,Ae);he(i.TEXTURE_CUBE_MAP,v);let ie;if(ye){N&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,We,Ae.width,Ae.height);for(let j=0;j<6;j++){ie=de[j].mipmaps;for(let Ee=0;Ee<ie.length;Ee++){let Ne=ie[Ee];v.format!==zt?we!==null?N?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,0,0,Ne.width,Ne.height,we,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,We,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,0,0,Ne.width,Ne.height,we,ce,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee,We,Ne.width,Ne.height,0,we,ce,Ne.data)}}}else{if(ie=v.mipmaps,N&&se){ie.length>0&&Me++;let j=lt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,We,j.width,j.height)}for(let j=0;j<6;j++)if(ne){N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,de[j].width,de[j].height,we,ce,de[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,We,de[j].width,de[j].height,0,we,ce,de[j].data);for(let Ee=0;Ee<ie.length;Ee++){let xe=ie[Ee].image[j].image;N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,0,0,xe.width,xe.height,we,ce,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,We,xe.width,xe.height,0,we,ce,xe.data)}}else{N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,we,ce,de[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,We,we,ce,de[j]);for(let Ee=0;Ee<ie.length;Ee++){let Ne=ie[Ee];N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,0,0,we,ce,Ne.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee+1,We,we,ce,Ne.image[j])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function re(T,v,G,$,Q,Z){let ue=s.convert(G.format,G.colorSpace),ee=s.convert(G.type),Pe=b(G.internalFormat,ue,ee,G.colorSpace),ye=n.get(v),ne=n.get(G);if(ne.__renderTarget=v,!ye.__hasExternalTextures){let de=Math.max(1,v.width>>Z),Ae=Math.max(1,v.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,Pe,de,Ae,v.depth,0,ue,ee,null):t.texImage2D(Q,Z,Pe,de,Ae,0,ue,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,ne.__webglTexture,0,st(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,ne.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(T,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let $=v.depthTexture,Q=$&&$.isDepthTexture?$.type:null,Z=S(v.stencilBuffer,Q),ue=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=st(v);Re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Z,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,T)}else{let $=v.textures;for(let Q=0;Q<$.length;Q++){let Z=$[Q],ue=s.convert(Z.format,Z.colorSpace),ee=s.convert(Z.type),Pe=b(Z.internalFormat,ue,ee,Z.colorSpace),ye=st(v);G&&Re(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,Pe,v.width,v.height):Re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,Pe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),U(v.depthTexture,0);let Q=$.__webglTexture,Z=st(v);if(v.depthTexture.format===yr)Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Ur)Re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ue(T){let v=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=$}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=T.texture.mipmaps;$&&$.length>0?fe(v.__webglFramebuffer[0],T):fe(v.__webglFramebuffer,T)}else if(G){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),_e(v.__webglDepthbuffer[$],T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{let $=T.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),_e(v.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(T,v,G){let $=n.get(T);v!==void 0&&re($.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ue(T)}function P(T){let v=T.texture,G=n.get(T),$=n.get(v);T.addEventListener("dispose",C);let Q=T.textures,Z=T.isWebGLCubeRenderTarget===!0,ue=Q.length>1;if(ue||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[ee]=[];for(let Pe=0;Pe<v.mipmaps.length;Pe++)G.__webglFramebuffer[ee][Pe]=i.createFramebuffer()}else G.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)G.__webglFramebuffer[ee]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ue)for(let ee=0,Pe=Q.length;ee<Pe;ee++){let ye=n.get(Q[ee]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Re(T)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){let Pe=Q[ee];G.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ee]);let ye=s.convert(Pe.format,Pe.colorSpace),ne=s.convert(Pe.type),de=b(Pe.internalFormat,ye,ne,Pe.colorSpace,T.isXRRenderTarget===!0),Ae=st(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,de,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,G.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),he(i.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)re(G.__webglFramebuffer[ee][Pe],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Pe);else re(G.__webglFramebuffer[ee],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);m(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ee=0,Pe=Q.length;ee<Pe;ee++){let ye=Q[ee],ne=n.get(ye),de=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(de=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),he(de,ye),re(G.__webglFramebuffer,T,ye,i.COLOR_ATTACHMENT0+ee,de,0),m(ye)&&p(de)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,$.__webglTexture),he(ee,v),v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)re(G.__webglFramebuffer[Pe],T,v,i.COLOR_ATTACHMENT0,ee,Pe);else re(G.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,ee,0);m(v)&&p(ee),t.unbindTexture()}T.depthBuffer&&Ue(T)}function Qe(T){let v=T.textures;for(let G=0,$=v.length;G<$;G++){let Q=v[G];if(m(Q)){let Z=w(T),ue=n.get(Q).__webglTexture;t.bindTexture(Z,ue),p(Z),t.unbindTexture()}}}let Le=[],oe=[];function ve(T){if(T.samples>0){if(Re(T)===!1){let v=T.textures,G=T.width,$=T.height,Q=i.COLOR_BUFFER_BIT,Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(T),ee=v.length>1;if(ee)for(let ye=0;ye<v.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let Pe=T.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ye=0;ye<v.length;ye++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ye]);let ne=n.get(v[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,Q,i.NEAREST),h===!0&&(Le.length=0,oe.length=0,Le.push(i.COLOR_ATTACHMENT0+ye),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Le.push(Z),oe.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ye=0;ye<v.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ye]);let ne=n.get(v[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&h){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function st(T){return Math.min(r.maxSamples,T.samples)}function Re(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ke(T){let v=a.render.frame;c.get(T)!==v&&(c.set(T,v),T.update())}function ft(T,v){let G=T.colorSpace,$=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==jn&&G!==ai&&(Ke.getTransfer(G)===ot?($!==zt||Q!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function lt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=L,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=je,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Re}function Ig(i,e){function t(n,r=ai){let s,a=Ke.getTransfer(r);if(n===Un)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Rl)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Ht)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Dl)return i.RGB;if(n===zt)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===Fr)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===Ul)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===Es||n===Cs||n===Rs||n===Ps)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Es)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Es)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===Ja)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ka||n===ja)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$a||n===Ka)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===eo||n===to||n===no||n===io||n===ro||n===so||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qa)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===mo||n===go)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===po)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xo||n===_o||n===vo||n===yo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:Lg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends Qn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",h=1,l=null,c=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new tc,p={},w=t.getContextAttributes(),b=null,S=null,E=[],A=[],C=new Ze,F=null,_=new Zt;_.viewport=new yt;let y=new Zt;y.viewport=new yt;let R=[_,y],I=new Ca,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=E[W];return K===void 0&&(K=new Tr,E[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=E[W];return K===void 0&&(K=new Tr,E[W]=K),K.getGripSpace()},this.getHand=function(W){let K=E[W];return K===void 0&&(K=new Tr,E[W]=K),K.getHandSpace()};function U(W){let K=A.indexOf(W.inputSource);if(K===-1)return;let re=E[K];re!==void 0&&(re.update(W.inputSource,W.frame,l||a),re.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",V);for(let W=0;W<E.length;W++){let K=A[W];K!==null&&(A[W]=null,E[W].disconnect(K))}D=null,H=null,m.reset();for(let W in p)delete p[W];e.setRenderTarget(b),d=null,f=null,u=null,r=null,S=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",L),r.addEventListener("inputsourceschange",V),w.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,_e=null,fe=null;w.depth&&(fe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=w.stencil?Ur:yr,_e=w.stencil?Dr:On);let Ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Gt(f.textureWidth,f.textureHeight,{format:zt,type:Un,depthTexture:new ki(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Gt(d.framebufferWidth,d.framebufferHeight,{format:zt,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await r.requestReferenceSpace(o),De.setContext(r),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(W){for(let K=0;K<W.removed.length;K++){let re=W.removed[K],_e=A.indexOf(re);_e>=0&&(A[_e]=null,E[_e].disconnect(re))}for(let K=0;K<W.added.length;K++){let re=W.added[K],_e=A.indexOf(re);if(_e===-1){for(let Ue=0;Ue<E.length;Ue++)if(Ue>=A.length){A.push(re),_e=Ue;break}else if(A[Ue]===null){A[Ue]=re,_e=Ue;break}if(_e===-1)break}let fe=E[_e];fe&&fe.connect(re)}}let O=new B,q=new B;function J(W,K,re){O.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(re.matrixWorld);let _e=O.distanceTo(q),fe=K.projectionMatrix.elements,Ue=re.projectionMatrix.elements,je=fe[14]/(fe[10]-1),P=fe[14]/(fe[10]+1),Qe=(fe[9]+1)/fe[5],Le=(fe[9]-1)/fe[5],oe=(fe[8]-1)/fe[0],ve=(Ue[8]+1)/Ue[0],st=je*oe,Re=je*ve,ke=_e/(-oe+ve),ft=ke*-oe;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ft),W.translateZ(ke),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),fe[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let lt=je+ke,T=P+ke,v=st-ft,G=Re+(_e-ft),$=Qe*P/T*lt,Q=Le*P/T*lt;W.projectionMatrix.makePerspective(v,G,$,Q,lt,T),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function te(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let K=W.near,re=W.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(re=m.depthFar)),I.near=y.near=_.near=K,I.far=y.far=_.far=re,(D!==I.near||H!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,H=I.far),I.layers.mask=W.layers.mask|6,_.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;let _e=W.parent,fe=I.cameras;te(I,_e);for(let Ue=0;Ue<fe.length;Ue++)te(fe[Ue],_e);fe.length===2?J(I,_,y):I.projectionMatrix.copy(_.projectionMatrix),he(W,I,_e)};function he(W,K,re){re===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(re.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Mr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(W){h=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(W){return p[W]};let Ce=null;function be(W,K){if(c=K.getViewerPose(l||a),g=K,c!==null){let re=c.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let _e=!1;re.length!==I.cameras.length&&(I.cameras.length=0,_e=!0);for(let P=0;P<re.length;P++){let Qe=re[P],Le=null;if(d!==null)Le=d.getViewport(Qe);else{let ve=u.getViewSubImage(f,Qe);Le=ve.viewport,P===0&&(e.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(S))}let oe=R[P];oe===void 0&&(oe=new Zt,oe.layers.enable(P),oe.viewport=new yt,R[P]=oe),oe.matrix.fromArray(Qe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Qe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Le.x,Le.y,Le.width,Le.height),P===0&&(I.matrix.copy(oe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),_e===!0&&I.cameras.push(oe)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(re[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<re.length;P++){let Qe=re[P].camera;if(Qe){let Le=p[Qe];Le||(Le=new vs,p[Qe]=Le);let oe=u.getCameraImage(Qe);Le.sourceTexture=oe}}}}for(let re=0;re<E.length;re++){let _e=A[re],fe=E[re];_e!==null&&fe!==void 0&&fe.update(_e,K,l||a)}Ce&&Ce(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let De=new su;De.setAnimationLoop(be),this.setAnimationLoop=function(W){Ce=W},this.dispose=function(){}}},Yi=new Sn,Ug=new nt;function Fg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,b,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?h(m,p,w,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),b=w.envMap,S=w.envMapRotation;b&&(m.envMap.value=b,Yi.copy(S),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Yi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ng(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(w,b){let S=b.program;n.uniformBlockBinding(w,S)}function l(w,b){let S=r[w.id];S===void 0&&(g(w),S=c(w),r[w.id]=S,w.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(w,E);let A=e.render.frame;s[w.id]!==A&&(f(w),s[w.id]=A)}function c(w){let b=u();w.__bindingPointIndex=b;let S=i.createBuffer(),E=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=r[w.id],S=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,C=S.length;A<C;A++){let F=Array.isArray(S[A])?S[A]:[S[A]];for(let _=0,y=F.length;_<y;_++){let R=F[_];if(d(R,A,_,E)===!0){let I=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],H=0;for(let U=0;U<D.length;U++){let L=D[U],V=x(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,I+H,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,H),H+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,b,S,E){let A=w.value,C=b+"_"+S;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{let F=E[C];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return E[C]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function g(w){let b=w.uniforms,S=0,E=16;for(let C=0,F=b.length;C<F;C++){let _=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,R=_.length;y<R;y++){let I=_[y],D=Array.isArray(I.value)?I.value:[I.value];for(let H=0,U=D.length;H<U;H++){let L=D[H],V=x(L),O=S%E,q=O%V.boundary,J=O+q;S+=q,J!==0&&E-J<V.storage&&(S+=E-J),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=V.storage}}}let A=S%E;return A>0&&(S+=E-A),w.__size=S,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let w in r)i.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:h,update:l,dispose:p}}var To=class{constructor(e={}){let{canvas:t=Ih(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,E=!1;this._outputColorSpace=fn;let A=0,C=0,F=null,_=-1,y=null,R=new yt,I=new yt,D=null,H=new Te(0),U=0,L=t.width,V=t.height,O=1,q=null,J=null,te=new yt(0,0,L,V),he=new yt(0,0,L,V),Ce=!1,be=new Er,De=!1,W=!1,K=new nt,re=new B,_e=new yt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function je(){return F===null?O:1}let P=n;function Qe(M,z){return t.getContext(M,z)}try{let M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ie,!1),P===null){let z="webgl2";if(P=Qe(z,M),P===null)throw Qe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Le,oe,ve,st,Re,ke,ft,lt,T,v,G,$,Q,Z,ue,ee,Pe,ye,ne,de,Ae,we,ce,We;function N(){Le=new e0(P),Le.init(),we=new Ig(P,Le),oe=new Ym(P,Le,e,we),ve=new Rg(P,Le),oe.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),st=new i0(P),Re=new gg,ke=new Pg(P,Le,ve,Re,oe,we,st),ft=new Jm(S),lt=new Qm(S),T=new cf(P),ce=new Xm(P,T),v=new t0(P,T,st,ce),G=new s0(P,v,T,st),ne=new r0(P,oe,ke),ee=new Zm(Re),$=new mg(S,ft,lt,Le,oe,ce,ee),Q=new Fg(S,Re),Z=new _g,ue=new wg(Le),ye=new Wm(S,ft,lt,ve,G,d,h),Pe=new Eg(S,G,oe),We=new Ng(P,st,oe,ve),de=new qm(P,Le,st),Ae=new n0(P,Le,st),st.programs=$.programs,S.capabilities=oe,S.extensions=Le,S.properties=Re,S.renderLists=Z,S.shadowMap=Pe,S.state=ve,S.info=st}N();let se=new nc(S,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=Le.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Le.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(M){M!==void 0&&(O=M,this.setSize(L,V,!1))},this.getSize=function(M){return M.set(L,V)},this.setSize=function(M,z,X=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=M,V=z,t.width=Math.floor(M*O),t.height=Math.floor(z*O),X===!0&&(t.style.width=M+"px",t.style.height=z+"px"),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(L*O,V*O).floor()},this.setDrawingBufferSize=function(M,z,X){L=M,V=z,O=X,t.width=Math.floor(M*X),t.height=Math.floor(z*X),this.setViewport(0,0,M,z)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(te)},this.setViewport=function(M,z,X,Y){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,z,X,Y),ve.viewport(R.copy(te).multiplyScalar(O).round())},this.getScissor=function(M){return M.copy(he)},this.setScissor=function(M,z,X,Y){M.isVector4?he.set(M.x,M.y,M.z,M.w):he.set(M,z,X,Y),ve.scissor(I.copy(he).multiplyScalar(O).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(M){ve.setScissorTest(Ce=M)},this.setOpaqueSort=function(M){q=M},this.setTransparentSort=function(M){J=M},this.getClearColor=function(M){return M.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,X=!0){let Y=0;if(M){let k=!1;if(F!==null){let ae=F.texture.format;k=ae===Xa||ae===Wa||ae===Ha}if(k){let ae=F.texture.type,ge=ae===Un||ae===On||ae===Lr||ae===Dr||ae===Va||ae===Ga,Ie=ye.getClearColor(),Se=ye.getClearAlpha(),Oe=Ie.r,Ge=Ie.g,Fe=Ie.b;ge?(g[0]=Oe,g[1]=Ge,g[2]=Fe,g[3]=Se,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Oe,x[1]=Ge,x[2]=Fe,x[3]=Se,P.clearBufferiv(P.COLOR,0,x))}else Y|=P.COLOR_BUFFER_BIT}z&&(Y|=P.DEPTH_BUFFER_BIT),X&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),ye.dispose(),Z.dispose(),ue.dispose(),Re.dispose(),ft.dispose(),lt.dispose(),G.dispose(),ce.dispose(),We.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",ut),se.removeEventListener("sessionend",$r),Dt.stop()};function le(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let M=st.autoReset,z=Pe.enabled,X=Pe.autoUpdate,Y=Pe.needsUpdate,k=Pe.type;N(),st.autoReset=M,Pe.enabled=z,Pe.autoUpdate=X,Pe.needsUpdate=Y,Pe.type=k}function ie(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function j(M){let z=M.target;z.removeEventListener("dispose",j),Ee(z)}function Ee(M){Ne(M),Re.remove(M)}function Ne(M){let z=Re.get(M).programs;z!==void 0&&(z.forEach(function(X){$.releaseProgram(X)}),M.isShaderMaterial&&$.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,X,Y,k,ae){z===null&&(z=fe);let ge=k.isMesh&&k.matrixWorld.determinant()<0,Ie=ct(M,z,X,Y,k);ve.setMaterial(Y,ge);let Se=X.index,Oe=1;if(Y.wireframe===!0){if(Se=v.getWireframeAttribute(X),Se===void 0)return;Oe=2}let Ge=X.drawRange,Fe=X.attributes.position,Je=Ge.start*Oe,ht=(Ge.start+Ge.count)*Oe;ae!==null&&(Je=Math.max(Je,ae.start*Oe),ht=Math.min(ht,(ae.start+ae.count)*Oe)),Se!==null?(Je=Math.max(Je,0),ht=Math.min(ht,Se.count)):Fe!=null&&(Je=Math.max(Je,0),ht=Math.min(ht,Fe.count));let St=ht-Je;if(St<0||St===1/0)return;ce.setup(k,Y,Ie,X,Se);let mt,dt=de;if(Se!==null&&(mt=T.get(Se),dt=Ae,dt.setIndex(mt)),k.isMesh)Y.wireframe===!0?(ve.setLineWidth(Y.wireframeLinewidth*je()),dt.setMode(P.LINES)):dt.setMode(P.TRIANGLES);else if(k.isLine){let Be=Y.linewidth;Be===void 0&&(Be=1),ve.setLineWidth(Be*je()),k.isLineSegments?dt.setMode(P.LINES):k.isLineLoop?dt.setMode(P.LINE_LOOP):dt.setMode(P.LINE_STRIP)}else k.isPoints?dt.setMode(P.POINTS):k.isSprite&&dt.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))dt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Be=k._multiDrawStarts,_t=k._multiDrawCounts,et=k._multiDrawCount,cn=Se?T.get(Se).bytesPerElement:1,ir=Re.get(Y).currentProgram.getUniforms();for(let hn=0;hn<et;hn++)ir.setValue(P,"_gl_DrawID",hn),dt.render(Be[hn]/cn,_t[hn])}else if(k.isInstancedMesh)dt.renderInstances(Je,St,k.count);else if(X.isInstancedBufferGeometry){let Be=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,_t=Math.min(X.instanceCount,Be);dt.renderInstances(Je,St,_t)}else dt.render(Je,St)};function xe(M,z,X){M.transparent===!0&&M.side===xt&&M.forceSinglePass===!1?(M.side=Qt,M.needsUpdate=!0,Xt(M,z,X),M.side=$n,M.needsUpdate=!0,Xt(M,z,X),M.side=xt):Xt(M,z,X)}this.compile=function(M,z,X=null){X===null&&(X=M),p=ue.get(X),p.init(z),b.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),M!==X&&M.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ae=k.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){let Ie=ae[ge];xe(Ie,X,k),Y.add(Ie)}else xe(ae,X,k),Y.add(ae)}),p=b.pop(),Y},this.compileAsync=function(M,z,X=null){let Y=this.compile(M,z,X);return new Promise(k=>{function ae(){if(Y.forEach(function(ge){Re.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){k(M);return}setTimeout(ae,10)}Le.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Ve=null;function Mt(M){Ve&&Ve(M)}function ut(){Dt.stop()}function $r(){Dt.start()}let Dt=new su;Dt.setAnimationLoop(Mt),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(M){Ve=M,se.setAnimationLoop(M),M===null?Dt.stop():Dt.start()},se.addEventListener("sessionstart",ut),se.addEventListener("sessionend",$r),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(z),z=se.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,z,F),p=ue.get(M,b.length),p.init(z),b.push(p),K.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),be.setFromProjectionMatrix(K,Pn,z.reversedDepth),W=this.localClippingEnabled,De=ee.init(this.clippingPlanes,W),m=Z.get(M,w.length),m.init(),w.push(m),se.enabled===!0&&se.isPresenting===!0){let ae=S.xr.getDepthSensingMesh();ae!==null&&tn(ae,z,-1/0,S.sortObjects)}tn(M,z,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(q,J),Ue=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ue&&ye.addToRenderList(m,M),this.info.render.frame++,De===!0&&ee.beginShadows();let X=p.state.shadowsArray;Pe.render(X,M,z),De===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ae=z.cameras;if(k.length>0)for(let ge=0,Ie=ae.length;ge<Ie;ge++){let Se=ae[ge];An(Y,k,M,Se)}Ue&&ye.render(M);for(let ge=0,Ie=ae.length;ge<Ie;ge++){let Se=ae[ge];Tn(m,M,Se,Se.viewport)}}else k.length>0&&An(Y,k,M,z),Ue&&ye.render(M),Tn(m,M,z);F!==null&&C===0&&(ke.updateMultisampleRenderTarget(F),ke.updateRenderTargetMipmap(F)),M.isScene===!0&&M.onAfterRender(S,M,z),ce.resetDefaultState(),_=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],De===!0&&ee.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function tn(M,z,X,Y){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||be.intersectsSprite(M)){Y&&_e.setFromMatrixPosition(M.matrixWorld).applyMatrix4(K);let ge=G.update(M),Ie=M.material;Ie.visible&&m.push(M,ge,Ie,X,_e.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||be.intersectsObject(M))){let ge=G.update(M),Ie=M.material;if(Y&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),_e.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),_e.copy(ge.boundingSphere.center)),_e.applyMatrix4(M.matrixWorld).applyMatrix4(K)),Array.isArray(Ie)){let Se=ge.groups;for(let Oe=0,Ge=Se.length;Oe<Ge;Oe++){let Fe=Se[Oe],Je=Ie[Fe.materialIndex];Je&&Je.visible&&m.push(M,ge,Je,X,_e.z,Fe)}}else Ie.visible&&m.push(M,ge,Ie,X,_e.z,null)}}let ae=M.children;for(let ge=0,Ie=ae.length;ge<Ie;ge++)tn(ae[ge],z,X,Y)}function Tn(M,z,X,Y){let k=M.opaque,ae=M.transmissive,ge=M.transparent;p.setupLightsView(X),De===!0&&ee.setGlobalState(S.clippingPlanes,X),Y&&ve.viewport(R.copy(Y)),k.length>0&&er(k,z,X),ae.length>0&&er(ae,z,X),ge.length>0&&er(ge,z,X),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function An(M,z,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Gt(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Ht:Un,minFilter:Ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ae=p.state.transmissionRenderTarget[Y.id],ge=Y.viewport||R;ae.setSize(ge.z*S.transmissionResolutionScale,ge.w*S.transmissionResolutionScale);let Ie=S.getRenderTarget(),Se=S.getActiveCubeFace(),Oe=S.getActiveMipmapLevel();S.setRenderTarget(ae),S.getClearColor(H),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5),S.clear(),Ue&&ye.render(X);let Ge=S.toneMapping;S.toneMapping=si;let Fe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),De===!0&&ee.setGlobalState(S.clippingPlanes,Y),er(M,X,Y),ke.updateMultisampleRenderTarget(ae),ke.updateRenderTargetMipmap(ae),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ht=0,St=z.length;ht<St;ht++){let mt=z[ht],dt=mt.object,Be=mt.geometry,_t=mt.material,et=mt.group;if(_t.side===xt&&dt.layers.test(Y.layers)){let cn=_t.side;_t.side=Qt,_t.needsUpdate=!0,tr(dt,X,Y,Be,_t,et),_t.side=cn,_t.needsUpdate=!0,Je=!0}}Je===!0&&(ke.updateMultisampleRenderTarget(ae),ke.updateRenderTargetMipmap(ae))}S.setRenderTarget(Ie,Se,Oe),S.setClearColor(H,U),Fe!==void 0&&(Y.viewport=Fe),S.toneMapping=Ge}function er(M,z,X){let Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ae=M.length;k<ae;k++){let ge=M[k],Ie=ge.object,Se=ge.geometry,Oe=ge.group,Ge=ge.material;Ge.allowOverride===!0&&Y!==null&&(Ge=Y),Ie.layers.test(X.layers)&&tr(Ie,z,X,Se,Ge,Oe)}}function tr(M,z,X,Y,k,ae){M.onBeforeRender(S,z,X,Y,k,ae),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(S,z,X,Y,M,ae),k.transparent===!0&&k.side===xt&&k.forceSinglePass===!1?(k.side=Qt,k.needsUpdate=!0,S.renderBufferDirect(X,z,Y,k,M,ae),k.side=$n,k.needsUpdate=!0,S.renderBufferDirect(X,z,Y,k,M,ae),k.side=xt):S.renderBufferDirect(X,z,Y,k,M,ae),M.onAfterRender(S,z,X,Y,k,ae)}function Xt(M,z,X){z.isScene!==!0&&(z=fe);let Y=Re.get(M),k=p.state.lights,ae=p.state.shadowsArray,ge=k.state.version,Ie=$.getParameters(M,k.state,ae,z,X),Se=$.getProgramCacheKey(Ie),Oe=Y.programs;Y.environment=M.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(M.isMeshStandardMaterial?lt:ft).get(M.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Oe===void 0&&(M.addEventListener("dispose",j),Oe=new Map,Y.programs=Oe);let Ge=Oe.get(Se);if(Ge!==void 0){if(Y.currentProgram===Ge&&Y.lightsStateVersion===ge)return at(M,Ie),Ge}else Ie.uniforms=$.getUniforms(M),M.onBeforeCompile(Ie,S),Ge=$.acquireProgram(Ie,Se),Oe.set(Se,Ge),Y.uniforms=Ie.uniforms;let Fe=Y.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Fe.clippingPlanes=ee.uniform),at(M,Ie),Y.needsLights=Et(M),Y.lightsStateVersion=ge,Y.needsLights&&(Fe.ambientLightColor.value=k.state.ambient,Fe.lightProbe.value=k.state.probe,Fe.directionalLights.value=k.state.directional,Fe.directionalLightShadows.value=k.state.directionalShadow,Fe.spotLights.value=k.state.spot,Fe.spotLightShadows.value=k.state.spotShadow,Fe.rectAreaLights.value=k.state.rectArea,Fe.ltc_1.value=k.state.rectAreaLTC1,Fe.ltc_2.value=k.state.rectAreaLTC2,Fe.pointLights.value=k.state.point,Fe.pointLightShadows.value=k.state.pointShadow,Fe.hemisphereLights.value=k.state.hemi,Fe.directionalShadowMap.value=k.state.directionalShadowMap,Fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Fe.spotShadowMap.value=k.state.spotShadowMap,Fe.spotLightMatrix.value=k.state.spotLightMatrix,Fe.spotLightMap.value=k.state.spotLightMap,Fe.pointShadowMap.value=k.state.pointShadowMap,Fe.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Ge,Y.uniformsList=null,Ge}function ln(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=zr.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function at(M,z){let X=Re.get(M);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ct(M,z,X,Y,k){z.isScene!==!0&&(z=fe),ke.resetTextureUnits();let ae=z.fog,ge=Y.isMeshStandardMaterial?z.environment:null,Ie=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:jn,Se=(Y.isMeshStandardMaterial?lt:ft).get(Y.envMap||ge),Oe=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ge=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Fe=!!X.morphAttributes.position,Je=!!X.morphAttributes.normal,ht=!!X.morphAttributes.color,St=si;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(St=S.toneMapping);let mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=mt!==void 0?mt.length:0,Be=Re.get(Y),_t=p.state.lights;if(De===!0&&(W===!0||M!==y)){let Kt=M===y&&Y.id===_;ee.setState(Y,M,Kt)}let et=!1;Y.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==_t.state.version||Be.outputColorSpace!==Ie||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Se||Y.fog===!0&&Be.fog!==ae||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ee.numPlanes||Be.numIntersection!==ee.numIntersection)||Be.vertexAlphas!==Oe||Be.vertexTangents!==Ge||Be.morphTargets!==Fe||Be.morphNormals!==Je||Be.morphColors!==ht||Be.toneMapping!==St||Be.morphTargetsCount!==dt)&&(et=!0):(et=!0,Be.__version=Y.version);let cn=Be.currentProgram;et===!0&&(cn=Xt(Y,z,k));let ir=!1,hn=!1,jr=!1,vt=cn.getUniforms(),vn=Be.uniforms;if(ve.useProgram(cn.program)&&(ir=!0,hn=!0,jr=!0),Y.id!==_&&(_=Y.id,hn=!0),ir||y!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(P,"projectionMatrix",M.projectionMatrix),vt.setValue(P,"viewMatrix",M.matrixWorldInverse);let nn=vt.map.cameraPosition;nn!==void 0&&nn.setValue(P,re.setFromMatrixPosition(M.matrixWorld)),oe.logarithmicDepthBuffer&&vt.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&vt.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,hn=!0,jr=!0)}if(k.isSkinnedMesh){vt.setOptional(P,k,"bindMatrix"),vt.setOptional(P,k,"bindMatrixInverse");let Kt=k.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),vt.setValue(P,"boneTexture",Kt.boneTexture,ke))}k.isBatchedMesh&&(vt.setOptional(P,k,"batchingTexture"),vt.setValue(P,"batchingTexture",k._matricesTexture,ke),vt.setOptional(P,k,"batchingIdTexture"),vt.setValue(P,"batchingIdTexture",k._indirectTexture,ke),vt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&vt.setValue(P,"batchingColorTexture",k._colorsTexture,ke));let yn=X.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ne.update(k,X,cn),(hn||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,vt.setValue(P,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(vn.envMap.value=Se,vn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(vn.envMapIntensity.value=z.environmentIntensity),hn&&(vt.setValue(P,"toneMappingExposure",S.toneMappingExposure),Be.needsLights&&tt(vn,jr),ae&&Y.fog===!0&&Q.refreshFogUniforms(vn,ae),Q.refreshMaterialUniforms(vn,Y,O,V,p.state.transmissionRenderTarget[M.id]),zr.upload(P,ln(Be),vn,ke)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(zr.upload(P,ln(Be),vn,ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&vt.setValue(P,"center",k.center),vt.setValue(P,"modelViewMatrix",k.modelViewMatrix),vt.setValue(P,"normalMatrix",k.normalMatrix),vt.setValue(P,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Kt=Y.uniformsGroups;for(let nn=0,qo=Kt.length;nn<qo;nn++){let Li=Kt[nn];We.update(Li,cn),We.bind(Li,cn)}}return cn}function tt(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function Et(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,z,X){let Y=Re.get(M);Y.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Re.get(M.texture).__webglTexture=z,Re.get(M.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let X=Re.get(M);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let Gn=P.createFramebuffer();this.setRenderTarget=function(M,z=0,X=0){F=M,A=z,C=X;let Y=!0,k=null,ae=!1,ge=!1;if(M){let Se=Re.get(M);if(Se.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(Se.__webglFramebuffer===void 0)ke.setupRenderTarget(M);else if(Se.__hasExternalTextures)ke.rebindTextures(M,Re.get(M.texture).__webglTexture,Re.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Fe=M.depthTexture;if(Se.__boundDepthTexture!==Fe){if(Fe!==null&&Re.has(Fe)&&(M.width!==Fe.image.width||M.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(M)}}let Oe=M.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ge=!0);let Ge=Re.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ge[z])?k=Ge[z][X]:k=Ge[z],ae=!0):M.samples>0&&ke.useMultisampledRTT(M)===!1?k=Re.get(M).__webglMultisampledFramebuffer:Array.isArray(Ge)?k=Ge[X]:k=Ge,R.copy(M.viewport),I.copy(M.scissor),D=M.scissorTest}else R.copy(te).multiplyScalar(O).floor(),I.copy(he).multiplyScalar(O).floor(),D=Ce;if(X!==0&&(k=Gn),ve.bindFramebuffer(P.FRAMEBUFFER,k)&&Y&&ve.drawBuffers(M,k),ve.viewport(R),ve.scissor(I),ve.setScissorTest(D),ae){let Se=Re.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,X)}else if(ge){let Se=z;for(let Oe=0;Oe<M.textures.length;Oe++){let Ge=Re.get(M.textures[Oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Oe,Ge.__webglTexture,X,Se)}}else if(M!==null&&X!==0){let Se=Re.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(M,z,X,Y,k,ae,ge,Ie=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){ve.bindFramebuffer(P.FRAMEBUFFER,Se);try{let Oe=M.textures[Ie],Ge=Oe.format,Fe=Oe.type;if(!oe.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-Y&&X>=0&&X<=M.height-k&&(M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ie),P.readPixels(z,X,Y,k,we.convert(Ge),we.convert(Fe),ae))}finally{let Oe=F!==null?Re.get(F).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(M,z,X,Y,k,ae,ge,Ie=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se)if(z>=0&&z<=M.width-Y&&X>=0&&X<=M.height-k){ve.bindFramebuffer(P.FRAMEBUFFER,Se);let Oe=M.textures[Ie],Ge=Oe.format,Fe=Oe.type;if(!oe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ie),P.readPixels(z,X,Y,k,we.convert(Ge),we.convert(Fe),0);let ht=F!==null?Re.get(F).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,ht);let St=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Lh(P,St,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae),P.deleteBuffer(Je),P.deleteSync(St),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,X=0){let Y=Math.pow(2,-X),k=Math.floor(M.image.width*Y),ae=Math.floor(M.image.height*Y),ge=z!==null?z.x:0,Ie=z!==null?z.y:0;ke.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,ge,Ie,k,ae),ve.unbindTexture()};let nr=P.createFramebuffer(),Kr=P.createFramebuffer();this.copyTextureToTexture=function(M,z,X=null,Y=null,k=0,ae=null){ae===null&&(k!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=k,k=0):ae=0);let ge,Ie,Se,Oe,Ge,Fe,Je,ht,St,mt=M.isCompressedTexture?M.mipmaps[ae]:M.image;if(X!==null)ge=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Se=X.isBox3?X.max.z-X.min.z:1,Oe=X.min.x,Ge=X.min.y,Fe=X.isBox3?X.min.z:0;else{let yn=Math.pow(2,-k);ge=Math.floor(mt.width*yn),Ie=Math.floor(mt.height*yn),M.isDataArrayTexture?Se=mt.depth:M.isData3DTexture?Se=Math.floor(mt.depth*yn):Se=1,Oe=0,Ge=0,Fe=0}Y!==null?(Je=Y.x,ht=Y.y,St=Y.z):(Je=0,ht=0,St=0);let dt=we.convert(z.format),Be=we.convert(z.type),_t;z.isData3DTexture?(ke.setTexture3D(z,0),_t=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ke.setTexture2DArray(z,0),_t=P.TEXTURE_2D_ARRAY):(ke.setTexture2D(z,0),_t=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);let et=P.getParameter(P.UNPACK_ROW_LENGTH),cn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ir=P.getParameter(P.UNPACK_SKIP_PIXELS),hn=P.getParameter(P.UNPACK_SKIP_ROWS),jr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);let vt=M.isDataArrayTexture||M.isData3DTexture,vn=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let yn=Re.get(M),Kt=Re.get(z),nn=Re.get(yn.__renderTarget),qo=Re.get(Kt.__renderTarget);ve.bindFramebuffer(P.READ_FRAMEBUFFER,nn.__webglFramebuffer),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,qo.__webglFramebuffer);for(let Li=0;Li<Se;Li++)vt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.get(M).__webglTexture,k,Fe+Li),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Re.get(z).__webglTexture,ae,St+Li)),P.blitFramebuffer(Oe,Ge,ge,Ie,Je,ht,ge,Ie,P.DEPTH_BUFFER_BIT,P.NEAREST);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||Re.has(M)){let yn=Re.get(M),Kt=Re.get(z);ve.bindFramebuffer(P.READ_FRAMEBUFFER,nr),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,Kr);for(let nn=0;nn<Se;nn++)vt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yn.__webglTexture,k,Fe+nn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yn.__webglTexture,k),vn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.__webglTexture,ae,St+nn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kt.__webglTexture,ae),k!==0?P.blitFramebuffer(Oe,Ge,ge,Ie,Je,ht,ge,Ie,P.COLOR_BUFFER_BIT,P.NEAREST):vn?P.copyTexSubImage3D(_t,ae,Je,ht,St+nn,Oe,Ge,ge,Ie):P.copyTexSubImage2D(_t,ae,Je,ht,Oe,Ge,ge,Ie);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else vn?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(_t,ae,Je,ht,St,ge,Ie,Se,dt,Be,mt.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(_t,ae,Je,ht,St,ge,Ie,Se,dt,mt.data):P.texSubImage3D(_t,ae,Je,ht,St,ge,Ie,Se,dt,Be,mt):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ae,Je,ht,ge,Ie,dt,Be,mt.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ae,Je,ht,mt.width,mt.height,dt,mt.data):P.texSubImage2D(P.TEXTURE_2D,ae,Je,ht,ge,Ie,dt,Be,mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,et),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,cn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ir),P.pixelStorei(P.UNPACK_SKIP_ROWS,hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,jr),ae===0&&z.generateMipmaps&&P.generateMipmap(_t),ve.unbindTexture()},this.initRenderTarget=function(M){Re.get(M).__webglFramebuffer===void 0&&ke.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ke.setTextureCube(M,0):M.isData3DTexture?ke.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ke.setTexture2DArray(M,0):ke.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){A=0,C=0,F=null,ve.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function hu(i,e){let t=i.geometry,n=i.material,r=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),l=>l.charCodeAt(0)),s=Float32Array.from(new Int32Array(r.buffer),l=>l*.001);t.setAttribute("uv",new it(s,2));let a=t.attributes.position.array,o=new Float32Array(s.length*2),h=new Float32Array(s.length*2);for(let l=0;l<s.length;l+=8){let c=l*1.5,u=s[l+2]-s[l],f=(a[c+3]-a[c])/u,d=(a[c+5]-a[c+2])/u;for(let g=0;g<4;g++)o.set([s[l],s[l+2],s[l+1],s[l+7]],(l/2+g)*4),h.set([f,d,(s[l+3]-s[l+1])/u,(s[l+5]-s[l+7])/u],(l/2+g)*4)}t.setAttribute("panelLimits",new it(o,4)),t.setAttribute("panelAxes",new it(h,4)),n.customProgramCacheKey=()=>"catasta-perforated-pink",n.onBeforeCompile=l=>{let c=`varying vec2 punchUV; varying vec4 limitsP,axesP;
`;l.vertexShader=c+`attribute vec4 panelLimits,panelAxes;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
punchUV=uv;limitsP=panelLimits;axesP=panelAxes;`),l.fragmentShader=c+l.fragmentShader.replace("#include <color_fragment>",`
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
  `)}}function uu(i,e){if(!i)return()=>{};let t=i.geometry,n=t.attributes.position.array,r=t.index,s=i.material;s.transparent=!0,s.depthWrite=!1,s.forceSinglePass=!0,e&&i.layers.set(1),i.renderOrder=5;let a=n.length/12,o=new Float32Array(a),h=new Float32Array(a*3),l=Array.from({length:a},(d,g)=>g);for(let d=0;d<a;d++)for(let g=0;g<3;g++){let x=12*d+g;h[d*3+g]=.25*(n[x]+n[x+3]+n[x+6]+n[x+9])}r.setUsage(Is);let c=0,u=0,f=0;return d=>{let g=d.matrixWorld.elements;if(Math.abs(c-g[8])+Math.abs(u-g[9])+Math.abs(f-g[10])<1e-4)return;c=g[8],u=g[9],f=g[10];for(let p=0;p<a;p++)o[p]=c*h[p*3]+u*h[p*3+1]+f*h[p*3+2];l.sort((p,w)=>o[p]-o[w]);let x=r.array,m=0;for(let p=0;p<a;p++){let w=l[p]*4,b=w*3;n[b+4]!==n[b+7]&&(x[m++]=w,x[m++]=w+1,x[m++]=w+2),n[b+1]!==n[b+10]&&(x[m++]=w,x[m++]=w+2,x[m++]=w+3)}r.needsUpdate=!0}}var Bg=new Set(["Tile","Terrace","Quartz","Court","Platform","Tread"]),Og=new Set(["Screen","RailFrame","Balustrade","Coping","Mandarin","Door","Lagoon","VanSpice","VanHoney","VanSage"]),zg=new Set(["Bridge","Support","Steel","Aluminum","Shade","Reveal","Chrome"]);function du(i,e){let t=Bg.has(i),n=i==="Glass"||i==="Frost";if(t&&(e.roughness=i==="Tread"?.56:i==="Quartz"?.39:.455,e.userData.finish="marble",i==="Terrace"&&e.color.setHex(14802646),i==="Tile"&&e.color.setHex(14802647)),Og.has(i)&&(e.roughness=i==="Coping"?.265:.393,e.metalness=.225,e.envMapIntensity=1.55),zg.has(i)&&(e.roughness=i==="Chrome"?.235:.375,e.metalness=i==="Steel"||i==="Chrome"?.51:.21,e.envMapIntensity=1.66),(i==="Oak"||i==="Ash"||i==="Deck"||i==="Bench")&&(e.roughness=i==="Deck"?.51:.41,e.userData.finish="wood",i==="Deck"&&e.color.setHex(12227182),i==="Oak"&&e.color.setHex(12026971)),i==="Enamel"&&(e.color.setHex(16119542),e.envMapIntensity=1.44,e.roughness=.356,e.metalness=.248),n&&(e.color.setHex(i==="Glass"?9810365:13227736),e.roughness=i==="Glass"?.106:.32,e.metalness=.19,e.opacity=i==="Glass"?.215:.435,e.envMapIntensity=2.46),!t&&!n)return;let r=e.onBeforeCompile,s=e.customProgramCacheKey();e.customProgramCacheKey=()=>s+"-surface-"+i,e.onBeforeCompile=(a,o)=>{if(r.call(e,a,o),t){let h=i!=="Tile"&&i!=="Tread";a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   `)}n&&(a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 viewToEye=normalize(vViewPosition);
    if(isOrthographic)viewToEye=vec3(0.,0.,1.);
    float glancing=pow(1.-abs(dot(viewToEye,normal)),3.);
    vec3 skyR=reflect(-viewToEye,normal)*mat3(viewMatrix);
    vec3 sheen=photoGlass(skyR,${i==="Glass"?".088":".36"});
    float glint=(1.-.87*nightLight);
    outgoingLight=mix(outgoingLight,sheen*vec3(.74,.855,.947),glint*(.335+.47*glancing));
    diffuseColor.a+=glancing*.45+.045*(1.-nightLight);
    #include <opaque_fragment>
   `))}}function fu(i){i.fragmentShader=i.fragmentShader.replace("1.9),0.230)","1.9),0.119)").replace("dot(bumpG,normal))*0.076","dot(bumpG,normal))*0.034").replace("(grit.b-.61)*.30","(grit.b-.61)*.145")}var oi={entry:[[-18.7367,-1.1752,20.55,.5835,-.8121],[-10.9615,-7.747,24.208,1,-0],[-10.9615,18.776,24.208,1,-0],[-10.9615,23.437,24.208,1,-0],[-10.9615,.094,27.865,1,-0],[-10.9615,4.792,27.865,1,-0],[-10.9615,18.776,27.865,1,-0],[-10.9615,23.437,27.865,1,-0],[-8.2662,3.1616,13.235,.814,.5809],[-7.7504,6.7167,20.55,.5835,-.8121],[-5.5565,-.6315,9.577,.8137,.5812],[-5.5565,-.6315,13.235,.8137,.5812],[-3.9644,9.4357,13.235,.5835,-.8121],[-3.9644,9.4357,20.55,.5835,-.8121],[-2.8464,-4.4243,9.577,.8136,.5815],[-2.8543,-1.8474,24.208,-.8123,-.5833],[-2.8543,-1.8474,27.865,-.8123,-.5833],[-.795,-3.8565,20.55,-0,1],[2.5735,-12.0095,13.235,.8137,.5812],[3.866,-3.8565,20.55,-0,1],[5.3045,-15.8335,13.235,.8137,.5812],[5.0637,-12.8706,27.865,-.8121,-.5835],[7.0223,17.3278,13.235,.5835,-.8121],[7.022,17.3278,20.55,.5838,-.8119],[7.7831,-16.6563,24.208,-.8128,-.5825],[7.7831,-16.6563,27.865,-.8128,-.5825],[8.5275,-3.8565,16.892,-0,1],[10.808,20.0468,13.235,.5838,-.8119],[10.808,20.0468,20.55,.5838,-.8119],[11.1285,4.2005,9.577,-1,0],[11.1285,-10.938,13.235,-1,0],[11.1285,.416,13.235,-1,0],[11.1285,4.2005,13.235,-1,0],[17.8505,-3.8565,20.55,-0,1],[-11.536,3.9968,20.55,.5838,-.8119],[-10.9756,6.9544,13.235,.814,.5809],[-10.9615,-4.531,24.208,1,-0],[-10.9615,-7.747,27.865,1,-0],[-10.9615,9.453,27.865,1,-0],[-8.2662,3.1616,9.577,.814,.5809],[-7.7504,6.7167,16.892,.5835,-.8121],[-5.4565,-3.8565,20.55,-0,1],[-.1155,-8.2465,13.235,.8137,.5812],[2.3447,-9.0846,27.865,-.8121,-.5835],[2.5953,-7.777,5.92,-.5796,.8149],[3.2363,14.6078,13.235,.5835,-.8121],[3.2363,14.6078,20.55,.5835,-.8121],[3.866,-3.8565,16.892,-0,1],[11.1285,-7.153,13.235,-1,0],[13.225,-3.8565,20.55,-0,1],[13.2222,-24.2282,24.208,-.8127,-.5828],[13.2222,-24.2282,27.865,-.8127,-.5828],[-15.322,1.2778,20.55,.5838,-.8119],[-13.6856,10.7475,13.235,.8136,.5815],[-10.9615,.094,24.208,1,-0],[-10.9615,-4.531,27.865,1,-0],[-10.9615,14.1145,27.865,1,-0],[-2.8464,-4.4243,13.235,.8136,.5815],[-.795,-3.8565,16.892,-0,1],[-.5497,11.8888,13.235,.5835,-.8121],[-.5497,11.8888,20.55,.5835,-.8121],[-.1155,-8.2465,9.577,.8137,.5812],[-.3962,-5.2693,27.865,-.8121,-.5835],[7.9935,-19.5965,13.235,.8137,.5812],[8.5275,-3.8565,20.55,-0,1],[10.5028,-20.4423,24.208,-.8121,-.5835],[10.5028,-20.4423,27.865,-.8121,-.5835],[11.1285,.416,9.577,-1,0],[11.1285,-3.3685,13.235,-1,0]],desk:[[-10,.78,23],[-6,.78,23],[-1.2,.78,17.8],[-1.2,.78,21.1],[1,.78,-14.7],[1.95,.78,17.8],[1.95,.78,21.1],[5,.78,-14.7],[10,.78,-14.7],[15,.78,-14.7],[18.5,.78,-15.3],[19.51,1.719,10.45],[22.22,.78,11.37],[22.77,2.024,-.015],[23.41,.78,20.63],[24,.78,25.5],[24,.78,28.3],[26,15.426,-10.37],[26,15.426,-6.67],[26,19.084,-10.37],[26,19.084,-6.67],[26,22.742,-10.37],[26,22.742,-6.67],[26.093,.78,11.24],[26.96,.78,20.88],[27.21,1.719,1.88],[27.21,1.719,5.69],[27.3,.78,25.5]],reveal:[[3.1069,-7.0926,-2.9961,-11.4398,3.3528],[-16.545,16.13,-23.162,16.13,3.3528],[-23.162,19.464,-16.545,19.464,3.3528],[-29.432,2.979,-29.432,28.268,7.0104],[8.559,-2.8682,8.559,16.574,7.0104],[-27.29,25.96,-27.29,6.586,7.0104],[.4396,-8.5747,-9.9513,5.9694,7.0104],[-7.1447,5.9694,2.2999,-7.2499,7.0104],[29.233,-28.604,15.0904,-28.604,7.0104],[16.2476,-26.296,26.316,-26.296,7.0104],[-20.0941,2.639,-29.092,2.639,7.0104],[-29.092,28.608,-20.2944,28.608,7.0104],[14.5527,-28.3274,9.726,-21.5719,7.0104],[11.5855,-20.2465,15.71,-26.0194,7.0104],[10.867,5.688,10.867,-1.2243,7.0104],[8.8079,-20.2871,-17.013,15.8534,10.668],[8.559,-15.6704,8.559,14.9284,10.668],[-6.0109,4.3835,8.3614,-15.7337,10.668],[-5.0315,8.347,12.4082,20.8743,10.668],[10.867,5.688,10.867,-13.14,10.668],[8.2829,15.07,-5.9325,4.8586,10.668],[26.316,-18.241,11.0228,-18.241,10.668],[-23.162,19.464,-13.7758,19.464,10.668],[20.343,-16.336,29.233,-16.336,10.668],[11.207,-13.48,19.663,-13.48,10.668],[-17.5506,16.13,-23.162,16.13,10.668],[10.867,16.5858,10.867,11.984,10.668],[-9.1292,5.4042,12.2842,20.7853,14.3256],[-29.432,2.7281,-29.432,28.268,14.3256],[-18.8757,-12.3095,-29.2337,2.112,14.3256],[6.4835,13.7773,-7.7875,3.5263,14.3256],[29.573,-1.628,29.573,-19.12,14.3256],[10.527,-3.596,-2.7776,-3.596,14.3256],[24.409,-25.5817,24.409,-13.08,14.3256],[20.751,-12.4,20.751,-1.628,14.3256],[-27.124,25.96,-27.124,15.653,14.3256],[-27.645,3.8555,-22.275,-3.6203,14.3256],[-17.2582,-.8532,-12.3855,-7.648,14.3256],[-20.8601,9.1474,-27.5672,4.33,14.3256],[-29.092,28.608,-20.924,28.608,14.3256],[29.233,-19.46,26.256,-19.46,14.3256],[13.6305,18.9112,11.5978,17.4508,14.3256],[-21.8005,-3.698,12.2842,20.7853,17.9832],[20.411,-3.596,-7.312,-3.596,17.9832],[29.573,-1.628,29.573,-19.12,17.9832],[-29.432,2.7281,-29.432,19.124,17.9832],[-3.9905,6.2533,-14.2132,-1.0896,17.9832],[-22.8036,-6.8405,-29.2337,2.112,17.9832],[-27.124,15.79,-27.124,4.9879,17.9832],[-27.6452,3.8557,-22.275,-3.6202,17.9832],[20.751,-12.4,20.751,-3.936,17.9832],[-29.092,19.464,-20.924,19.464,17.9832],[6.4836,13.7773,1.1238,9.9268,17.9832],[26.656,-19.12,26.656,-13.08,17.9832],[-20.924,16.13,-26.784,16.13,17.9832],[-17.9783,-3.7943,-22.3291,-6.9184,17.9832],[26.316,-12.74,21.091,-12.74,17.9832],[-13.304,-3.596,-17.3621,-3.596,17.9832],[13.6305,18.9112,11.5978,17.4508,17.9832],[29.573,-1.628,29.573,-28.264,21.6408],[-29.432,2.728,-29.432,28.268,21.6408],[-29.092,28.608,-8.732,28.608,21.6408],[13.0034,-28.3279,2.4267,-13.6031,21.6408],[-18.7812,-12.4637,-29.2339,2.1117,21.6408],[29.233,-28.604,13.5418,-28.604,21.6408],[5.2686,-13.6031,14.1879,-26.0199,21.6408],[-10.7,-8.933,-10.7,4.1232,21.6408],[-24.242,24.74,-24.242,12.873,21.6408],[-27.645,3.8555,-20.7824,-5.698,21.6408],[14.7262,-26.296,26.316,-26.296,21.6408],[-8.392,28.268,-8.392,18.2558,21.6408],[20.411,-3.596,10.5898,-3.596,21.6408],[-8.732,-12.74,-18.243,-12.74,21.6408],[-10.7,16.5983,-10.7,25.96,21.6408],[-11.04,26.3,-20.244,26.3,21.6408],[-20.244,-9.273,-11.04,-9.273,21.6408],[20.751,-12.4,20.751,-3.936,21.6408],[-8.392,-3.936,-8.392,-12.4,21.6408],[-20.8601,9.1474,-27.5672,4.33,21.6408],[-2.2603,-3.596,-8.052,-3.596,21.6408],[28.144,-15.596,24.749,-15.596,21.6408],[24.069,-12.74,21.091,-12.74,21.6408],[-10.7,-9.717,-10.7,25.96,25.2984],[-3.2743,-1.7105,14.1879,-26.0199,25.2984],[-8.392,28.268,-8.392,4.669,25.2984],[13.0034,-28.3279,.0781,-10.3331,25.2984],[-.4602,-10.057,-10.36,-10.057,25.2984],[20.699,-28.604,13.5418,-28.604,25.2984],[14.7262,-26.296,20.699,-26.296,25.2984],[-14.627,28.608,-8.732,28.608,25.2984],[-11.04,26.3,-14.627,26.3,25.2984],[-8.052,-2.177,-4.8469,-2.177,25.2984]],wash:[[7.5332,28.8779,14.4478,19.2521,10.75,.8122,.5834],[11.407,6.398,20.211,6.398,7.093,-0,1],[-20.04,25.93,-11.392,25.93,21.723,-0,1],[-3.2519,-.8208,3.7819,4.2308,22.028,-.5833,.8122],[20.381,-12.787,20.381,-4.29,14.713,1,-0]],spike:[[-20.8673,22.016,5.8658],[-26.0988,22.016,8.0307],[-22.6515,22.016,2.3474],[14.824,22.016,-2.3393],[16.4862,22.016,-7.5324],[11.327,22.016,-3.8055],[-2.8207,14.7008,-19.1654],[2.2761,14.7008,-23.7508],[1.0272,14.7008,-16.0939],[-3.3073,14.7008,-13.7874],[21.9564,7.3856,-7.234],[-14.0417,3.728,20.6975],[-6.7593,3.728,23.632],[-10.0606,3.728,20.4753],[-5.62,.538,21.1],[-13.22,.538,24.8],[3.18,.538,-13.2],[12.18,.538,-13.2],[18.18,.538,-13.3],[-19.82,.488,27.1],[-18.12,.488,22.3],[4.04,.488,14.2],[2.68,.488,4.1],[1.98,.488,-4.9],[27.86,.488,-1.3],[16.98,.488,26.45],[-20.82,.488,-20.9],[-24.82,.488,-11.1],[-20.32,.488,-3.4],[-2.82,.488,-27.9],[7.58,.488,-27.9],[-11.148,11.533,12.3228],[14.0446,11.533,-16.0199],[25.3419,22.503,-7.6622],[-26.657,22.503,18.9068],[25.3419,15.183,-6.9138],[-24.8285,15.183,10.7368],[-18.0905,15.183,-6.2031],[-5.368,26.163,-6.0163],[25.3418,18.843,-7.6621],[21.44,15.1844,-5.41],[28.03,15.1844,-12.36],[27.07,15.1844,-2.51],[21.44,18.842,-5.41],[28.03,18.842,-12.36],[27.07,18.842,-2.51],[21.44,22.4996,-5.41],[28.03,22.4996,-12.36],[27.07,22.4996,-2.51],[1.53,.538,16.6],[-2.12,.538,11.1],[-.14,.538,-.02],[20.52,.538,25]],tread:[[-23.745,24.2535,7.781,1,0],[-22.17,24.2535,7.781,1,0],[-23.745,23.034,8.695,1,0],[-22.17,23.034,8.695,1,0],[-23.745,21.8145,9.61,1,0],[-22.17,21.8145,9.61,1,0],[-23.745,20.5955,10.524,1,0],[-22.17,20.5955,10.524,1,0],[-23.745,24.2535,15.096,1,0],[-22.17,24.2535,15.096,1,0],[-23.745,23.034,16.01,1,0],[-22.17,23.034,16.01,1,0],[-23.745,21.8145,16.925,1,0],[-22.17,21.8145,16.925,1,0],[-23.745,20.5955,17.839,1,0],[-22.17,20.5955,17.839,1,0],[-21.916,20.2905,11.438,1,0],[-20.341,20.2905,11.438,1,0],[-21.916,21.51,12.353,1,0],[-20.341,21.51,12.353,1,0],[-21.916,22.7295,13.267,1,0],[-20.341,22.7295,13.267,1,0],[-21.916,23.9485,14.182,1,0],[-20.341,23.9485,14.182,1,0],[-21.916,20.2905,18.754,1,0],[-20.341,20.2905,18.754,1,0],[-21.916,21.51,19.668,1,0],[-20.341,21.51,19.668,1,0],[-21.916,22.7295,20.582,1,0],[-20.341,22.7295,20.582,1,0],[-21.916,23.9485,21.497,1,0],[-20.341,23.9485,21.497,1,0],[-19.7565,27.581,22.411,0,1],[-19.7565,28.851,22.411,0,1],[-18.5375,27.581,23.326,0,1],[-18.5375,28.851,23.326,0,1],[-17.3185,27.581,24.24,0,1],[-17.3185,28.851,24.24,0,1],[-16.0995,27.581,25.154,0,1],[-16.0995,28.851,25.154,0,1],[-15.4895,-10.3,22.411,0,1],[-15.4895,-9.03,22.411,0,1],[-14.2705,-10.3,23.326,0,1],[-14.2705,-9.03,23.326,0,1],[-13.0515,-10.3,24.24,0,1],[-13.0515,-9.03,24.24,0,1],[-11.832,-10.3,25.154,0,1],[-11.832,-9.03,25.154,0,1],[-8.0625,15.887,4.123,0,1],[-8.0625,17.157,4.123,0,1],[-6.8435,15.887,5.038,0,1],[-6.8435,17.157,5.038,0,1],[-5.6245,15.887,5.952,0,1],[-5.6245,17.157,5.952,0,1],[-4.405,15.887,6.866,0,1],[-4.405,17.157,6.866,0,1],[14.7425,-2.315,17.839,0,1],[14.7425,-1.045,17.839,0,1],[15.9615,-2.315,16.925,0,1],[15.9615,-1.045,16.925,0,1],[17.1805,-2.315,16.01,0,1],[17.1805,-1.045,16.01,0,1],[18.3995,-2.315,15.096,0,1],[18.3995,-1.045,15.096,0,1],[22.171,-28.847,25.154,0,1],[22.171,-27.577,25.154,0,1],[23.39,-28.847,24.24,0,1],[23.39,-27.577,24.24,0,1],[24.6095,-28.847,23.326,0,1],[24.6095,-27.577,23.326,0,1],[25.8285,-28.847,22.411,0,1],[25.8285,-27.577,22.411,0,1],[26.413,-20.2875,4.123,1,0],[27.987,-20.2875,4.123,1,0],[26.413,-21.5065,5.038,1,0],[27.987,-21.5065,5.038,1,0],[26.413,-22.7255,5.952,1,0],[27.987,-22.7255,5.952,1,0],[26.413,-23.9445,6.866,1,0],[27.987,-23.9445,6.866,1,0],[26.413,-20.2875,11.438,1,0],[27.987,-20.2875,11.438,1,0],[26.413,-21.5065,12.353,1,0],[27.987,-21.5065,12.353,1,0],[26.413,-22.7255,13.267,1,0],[27.987,-22.7255,13.267,1,0],[26.413,-23.9445,14.182,1,0],[27.987,-23.9445,14.182,1,0],[26.413,-20.2875,18.754,1,0],[27.987,-20.2875,18.754,1,0],[26.413,-21.5065,19.668,1,0],[27.987,-21.5065,19.668,1,0],[26.413,-22.7255,20.582,1,0],[27.987,-22.7255,20.582,1,0],[26.413,-23.9445,21.497,1,0],[27.987,-23.9445,21.497,1,0],[28.241,-23.0305,1.38,1,0],[29.816,-23.0305,1.38,1,0],[28.241,-21.8115,2.294,1,0],[29.816,-21.8115,2.294,1,0],[28.241,-20.592,3.209,1,0],[29.816,-20.592,3.209,1,0],[28.241,-24.2495,7.781,1,0],[29.816,-24.2495,7.781,1,0],[28.241,-23.0305,8.695,1,0],[29.816,-23.0305,8.695,1,0],[28.241,-21.8115,9.61,1,0],[29.816,-21.8115,9.61,1,0],[28.241,-20.592,10.524,1,0],[29.816,-20.592,10.524,1,0],[28.241,-24.2495,15.096,1,0],[29.816,-24.2495,15.096,1,0],[28.241,-23.0305,16.01,1,0],[29.816,-23.0305,16.01,1,0],[28.241,-21.8115,16.925,1,0],[29.816,-21.8115,16.925,1,0],[28.241,-20.592,17.839,1,0],[29.816,-20.592,17.839,1,0]],lane:[[21,.3417,.2442],[24,.245,-.3411],[27,.3417,.2442],[30,.42,0],[33,-0,.42],[36,.42,0],[40,-0,.42],[43,.42,0],[46,-.3411,-.2451],[49,.245,-.3411],[52,-0,.42],[55,.245,-.3411],[58,.42,0],[61,-.3417,-.2442],[65,-.42,0],[68,.3411,.245],[71,-.42,0],[74,.42,4e-4],[77,.42,0],[80,-.42,-.001],[131,.42,0],[138,.42,0],[145,.42,0]]};function Eo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,h=new rt,l=0;for(let c=0;c<i.length;++c){let u=i[c],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,d,c),l+=d}}if(t){let c=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+c);c+=i[f].attributes.position.count}h.setIndex(u)}for(let c in s){let u=pu(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;h.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[c].length;++x)d.push(a[c][x][f]);let g=pu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;h.morphAttributes[c].push(g)}}return h}function pu(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let a=new e(s),o=new it(a,t,n),h=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=h/t;for(let f=0,d=c.count;f<d;f++)for(let g=0;g<t;g++){let x=c.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(c.array,h);h+=c.count*t}return r!==void 0&&(o.gpuType=r),o}function mu(i){let e=[],t=[],n=[],r=[],s=[];function a(l,c,u,f,d,g,x,m){l.push(new mn(g,x,m).rotateY(d).translate(c,u,f))}function o(l,c,u,f,d,g,x){l.push(new Ti(g,d,x,12).translate(c,u+x/2,f))}for(let[l,c,u,f,d]of oi.entry){let g=Math.atan2(f,d),x=u-2.26;a(e,l-.04*f,x+.018,c-.04*d,g,.962,.034,.171);let m=l-.078*f+.598*d,p=c-.078*d-.598*f;a(e,m,x+1.247,p,g,.115,.211,.057),a(s,m+.03*f,x+1.27,p+.03*d,g,.081,.106,.008),a(n,m+.035*f,x+1.245,p+.035*d,g,.036,.006,.005),a(e,l-.065*f,u+.04,c-.065*d,g,.57,.072,.216),a(t,l,u-.009,c,g,.48,.026,.071)}for(let[l,c,u,f,d]of oi.reveal){let g=Math.atan2(c-f,u-l),x=Math.hypot(u-l,f-c),m=(u+l)*.5,p=(c+f)*.5;a(e,m,d-.014,p,g,x,.041,.093),a(n,m,d-.042,p,g,x-.054,.022,.055)}for(let[l,c,u,f,d,g,x]of oi.wash){let m=Math.atan2(c-f,u-l),p=Math.hypot(u-l,f-c),w=(u+l)*.5,b=(c+f)*.5;a(e,w+.078*g,d,b+.078*x,m,p,.063,.184),a(n,w+.116*g,d+.035,b+.116*x,m,p-.06,.016,.044),a(e,w+.165*g,d+.048,b+.165*x,m,p,.064,.019)}for(let[l,c,u]of oi.desk){let f=u+.18;o(e,l,c,f,.074,.067,.022),o(e,l,c+.02,f,.013,.011,.156),o(t,l,c+.169,f,.088,.056,.097),o(e,l,c+.266,f,.059,.054,.009);for(let d of[-1,1]){let g=l+.41*d;o(r,g,c+.001,u,.084,.088,.009),o(s,g,c+.141,u,.043,.043,.0025),r.push(new ys(.032,.006,5,12).translate(g+.056*d,c+.079,u))}o(e,l,c-.082,u,.601,.608,.013)}for(let[l,c,u,f,d]of oi.tread){let g=Math.atan2(-d,f);a(e,l,u+.002,c,g,.068,.006,.165),a(n,l,u+.006,c,g,.031,.004,.127)}for(let[l,c,u]of oi.spike)o(e,l,c-.089,u,.048,.056,.115),o(n,l,c+.026,u,.042,.042,.007);function h(l,c,u,f){let d=new Nn({color:u,roughness:f?.31:.37,metalness:f?.03:.48});f&&(d.emissive.setHex(f),d.emissiveIntensity=0),d.name=c;let g=new qe(Eo(l),d);g.name="Catasta / "+c,g.receiveShadow=!f,i.add(g)}h(r,"Ceramic",16775922),h(s,"Dark insets",5846049),h(e,"Satin trim",10855580),h(t,"Lantern",16774617,16761475),h(n,"Ribbon",16774876,16765595)}var Co=new Map(oi.lane.map(([i,e,t])=>[i,new B(e,0,t)]));function gu(i,e,t){for(let[n,r,s]of oi.desk)if(!(Math.abs(e+.78-r)>.04||Math.abs(Math.hypot(n-i,s-t)-.91)>.05))return{face:Math.atan2(n-i,s-t),step:.477,action:i>n?"coffee":"food"};return e>3?{face:Math.PI*.5,step:.46,action:"coffee"}:{face:Math.atan2(.814,.581),step:.434}}async function xu(i,e,t){if(!i.extensions.has("KHR_parallel_shader_compile"))return;let n=new Map,r=new Set,s=[];e.traverseVisible(f=>{if(!(f.isMesh||f.isPoints)||Array.isArray(f.material)||r.has(f.material))return;let d=f.layers.mask===2?1:0,g=f.material.clippingPlanes?.length||0;if(g>1)return;r.add(f.material);let x=d*2+g;n.has(x)||n.set(x,new Ot),n.get(x).children.push(f)});let a=i.getRenderTarget(),o=new Gt(1,1,{type:Ht}),h=i.autoClear,l=i.clippingPlanes,c=t.layers.mask,u=new sn;try{i.autoClear=!1;for(let[f,d]of n)i.setRenderTarget(f>=2?null:o),t.layers.set(f>>1),i.clippingPlanes=f&1?[new rn]:[],i.render(u,t),s.push(i.compileAsync(d,t,e));await Promise.all(s)}finally{i.autoClear=h,i.setRenderTarget(a),o.dispose(),i.clippingPlanes=l,t.layers.mask=c}}var li={bounceGrid:{value:null},bounceLo:{value:new B},bounceInv:{value:new B},bounceCell:{value:1},bounceGain:{value:1},bounceCut:{value:200},bounceLamp:{value:0}};function _u(i){li.bounceCut.value=i}async function vu(i){let e=window.bounceField;delete window.bounceField;let t=document.getElementById("indirect");try{if(!e||e[0]!==i)throw Error("Light volume missing");let[,n,r,[s,a,o],h]=e,l=Uint8Array.fromBase64?Uint8Array.fromBase64(h):Uint8Array.from(atob(h),g=>g.charCodeAt(0)),c=new Uint8Array(await new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),u=s*a*o;if(c.length!==4*u)throw Error("Light volume length mismatch");for(let g=0;g<c.length;g+=s)for(let x=g+1;x<g+s;x++)c[x]+=c[x-1];let f=new Uint8Array(4*u);for(let g=0;g<u;g++){c[u+g]+=c[g],c[2*u+g]+=c[u+g];for(let x=0;x<4;x++)f[4*g+x]=Math.round(c[x*u+g]*255/31)}let d=new ti(f,s,a,o);if(d.format=zt,d.minFilter=d.magFilter=Pt,d.needsUpdate=!0,li.bounceGrid.value=d,li.bounceCell.value=r,li.bounceLo.value.fromArray(n),li.bounceInv.value.set(1/(r*s),1/(r*a),1/(r*o)),li.bounceLamp.value={s:.17,w:.39,v:.29}[i],t){let g=()=>li.bounceGain.value=Number(t.checked);t.addEventListener("change",g),g()}document.body.dataset.bounce=i}catch(n){t&&(t.parentElement.hidden=!0),console.warn("Using environment lighting only",n)}}function yu(i){li.bounceGrid.value&&(Object.assign(i.uniforms,li),i.fragmentShader=`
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
 `))}function rc(i,e){let t=e.texture,n=9,r=384,s=192,a=new us(r,s,n,{type:Ht,depthBuffer:!1});Object.assign(a.texture,{type:Ht,magFilter:Pt,minFilter:Pt,wrapS:Kn,generateMipmaps:!1});let o=new sn,h=new Dn(-1,1,1,-1,0,1),l=new wt({defines:{ENVMAP_TYPE_CUBE_UV:"",CUBEUV_MAX_MIP:Math.log2(t.image.height/4).toFixed(1),CUBEUV_TEXEL_WIDTH:1/t.image.width,CUBEUV_TEXEL_HEIGHT:1/t.image.height},uniforms:{photo:{value:t},r:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 st;
    uniform sampler2D photo;
    uniform float r;
    #include <cube_uv_reflection_fragment>
    void main(){
     vec2 th=(st-.5)*vec2(6.283185307,3.141592654);
     vec3 d=vec3(cos(th.x)*cos(th.y),sin(th.y),sin(th.x)*cos(th.y));
     gl_FragColor=textureCubeUV(photo,d,r);
    }`}),c=new an(2,2);o.add(new qe(c,l));let u=i.getRenderTarget();for(let f=0;f<n;f++)l.uniforms.r.value=f/(n-1),i.setRenderTarget(a,f),i.render(o,h);return i.setRenderTarget(u),c.dispose(),l.dispose(),a.texture}var{smoothstep:Mu}=It,bn={dayRadiance:{value:null},lateRadiance:{value:null},lateFiltered:{value:null},dayFiltered:{value:null},phaseLight:{value:0},nightLight:{value:0},skyYaw:{value:new Xe}},wu={},Tu=new Ss,Gr,sc=null;async function Su(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),l=>l.charCodeAt(0)),t=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=1024,r=512,s=n*r,a=new Uint16Array(4*s);if(t.length!==s*4)throw Error("Incomplete lighting data");for(let l=0;l<t.length;l+=n)for(let c=l+1;c<l+n;c++)t[c]+=t[c-1];let o=new Uint16Array(256*256);for(let l=110;l<137;l++)for(let c=0;c<256;c++)o[l*256+c]=fs.toHalfFloat(c*2**(l-128)/255);for(let l=0;l<s;l++){let c=t[3*s+l]<<8;a[l*4]=o[c+t[l]],a[l*4+1]=o[c+t[l+s]],a[l*4+2]=o[c+t[l+2*s]],a[l*4+3]=15360}let h=new wi(a,n,r,zt,Ht);return h.mapping=Ir,h.colorSpace=jn,h.wrapS=Kn,h.minFilter=h.magFilter=Pt,h.needsUpdate=!0,h}async function Vg(){if(!window.sprigs)return;let[i,e]=await Promise.all(window.sprigs.map(c=>Tu.loadAsync(c))),t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d",{willReadFrequently:!0});n.translate(32,64),n.rotate(Math.PI/4),n.drawImage(i.image,-773,-231),n.resetTransform();let r=n.getImageData(0,0,64,128);for(let c=0;c<128;c++)for(let u=0;u<64;u++){let f=u/32-1,d=c/64-1,g=(c*64+u)*4,x=Math.min(255,92+r.data[g+1]*1.35+34*Math.exp(-90*Math.abs(f)));r.data[g]=x*.94,r.data[g+1]=x,r.data[g+2]=x*.78,r.data[g+3]=255*Math.min(1,Math.max(0,((1-d*d)*(.92-.23*d)-f*f)*15))}n.putImageData(r,0,0),Gr=new Ln(t);let s=document.createElement("canvas");s.width=s.height=1024;let a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(e.image,0,0);let o=a.getImageData(0,0,1024,1024).data;a.drawImage(i.image,0,0);let h=a.getImageData(0,0,1024,1024),l=h.data;for(let c=0;c<l.length;c+=4){let u=75+1.36*l[c+1];l[c]=u*.98+(l[c]-l[c+1]*.79)*.51,l[c+1]=u,l[c+2]=u*.86+(l[c+2]-.52*l[c+1])*.31,l[c+3]=o[c]}a.putImageData(h,0,0),sc=s,delete window.sprigs}function Au(i,e,t,n){if(!sc)return!1;let r=[[48,46,154,105],[230,53,155,77],[48,434,148,115],[245,406,179,110],[552,434,166,85],[552,150,152,108],[245,780,188,98]],s=Math.floor(n*3.7)%r.length;return i.save(),i.rotate(-Math.PI/2),i.scale(1,n%2>1?-1:1),i.drawImage(sc,...r[s],-t,-e*.69,t,e*1.38),i.restore(),!0}async function Gg(){let i=window.surfaces||{};await Promise.all(Object.entries(i).map(async([e,[t,n,r]])=>{let[s,a]=await Promise.all([t,n].map(o=>Tu.loadAsync(o)));for(let o of[s,a])o.wrapS=o.wrapT=Kn,o.anisotropy=4;wu[e]={col:s,normal:a,mean:new B(...r)}})),delete window.surfaces}var Hg=He.envmap_physical_pars_fragment.replaceAll("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","vec4(probeLight(worldNormal,1.),1.)").replaceAll("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","vec4(probeLight(reflectVec,roughness),1.)"),Wg=`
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
}`,bu={stone:[3.9,.35,.108],brick:[3.65,.66,.38],grass:[2.6,.74,.24],wood:[3.8,.225,.071],road:[3.2,.85,.31],marble:[2.8,.23,.076]};function Xg(i,e){let t=wu[e==="marble"?"stone":e];if(!t||!bu[e])return;let[n,r,s]=bu[e];Object.assign(i.uniforms,{fieldAlbedo:{value:t.col},fieldDetail:{value:t.normal},fieldMean:{value:t.mean}}),i.fragmentShader=`uniform sampler2D fieldAlbedo,fieldDetail;uniform vec3 fieldMean;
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
 `)}function qg(i,e){if(!i?.isMeshStandardMaterial||i.userData.hasDaylight)return;i.userData.hasDaylight=!0;let t=i.onBeforeCompile,n=i.customProgramCacheKey(),r=i.userData.finish;i.customProgramCacheKey=()=>n+"-sky9-"+r+e,i.onBeforeCompile=(s,a)=>{t.call(i,s,a),Object.assign(s.uniforms,bn),s.fragmentShader=s.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Wg+`
`+Hg),Xg(s,r),e&&yu(s)}}var Eu=`
uniform sampler2D dayRadiance,lateRadiance;
uniform float phaseLight,nightLight;
uniform mat3 skyYaw;
vec3 visibleLight(vec3 d){
 vec3 q=skyYaw*normalize(d);
 vec2 coord=vec2(atan(q.z,q.x)*.159154943+.5,asin(clamp(q.y,-1.,1.))*.318309886+.5);
 return mix(texture2D(dayRadiance,coord).rgb,texture2D(lateRadiance,coord).rgb,phaseLight);
}`;function Yg(i){let e=new rt;e.setAttribute("position",new $e([-1,-1,0,3,-1,0,-1,3,0],3));let t=new wt({depthWrite:!1,uniforms:bn,vertexShader:`varying vec3 dir;
   void main(){
    vec3 viewRay=vec3(position.xy/projectionMatrix[0][0],-1.);
    viewRay.y=position.y/projectionMatrix[1][1];
    dir=viewRay*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:Eu+`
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
   }`}),n=new qe(e,t);n.frustumCulled=!1,n.renderOrder=1e4,n.name="Atmosphere",i.add(n)}async function Cu(i,e,t){let n=window.canopy||window.avenue,[r,s]=await Promise.all([Su(n[0]),Su(n[1]),Gg(),Vg(),vu(t)]);delete window.canopy,delete window.avenue;let a=i.clippingPlanes;i.clippingPlanes=[];let o=new kr(i),h=o.fromEquirectangular(r),l=o.fromEquirectangular(s);e.environment=h.texture,bn.dayFiltered.value=rc(i,h),bn.lateFiltered.value=rc(i,l),l.dispose(),o.dispose(),i.clippingPlanes=a,bn.dayRadiance.value=r,bn.lateRadiance.value=s;let c={p:1.88,w:-.66,v:2.25,s:.14}[t];return bn.skyYaw.value.setFromMatrix4(new nt().makeRotationY(c)),Yg(e),document.body.dataset.light="hdr",{connect(u){let f=new Set;u.traverse(d=>{d.isMesh&&f.add(d.material)}),e.traverse(d=>{if(d.isMesh)for(let g of Array.isArray(d.material)?d.material:[d.material]){if(g?.isShaderMaterial&&g.uniforms.behind&&(Object.assign(g.uniforms,bn),g.fragmentShader=Eu+`
`+g.fragmentShader.replace("float fresnel=.04+",`
       vec3 rFrost=reflect(-viewDir,n);
       vec3 skyFrost=visibleLight(rFrost)+visibleLight(rFrost+vec3(.06,.03,.01))+visibleLight(rFrost-vec3(.06,.03,.01));
       reflection=mix(reflection,skyFrost/(6.+skyFrost)*.63,.54*(1.-evening));
       float fresnel=.04+`)),d.userData.wind&&!g.userData.airOnTips){g.userData.airOnTips=!0;let x=g.onBeforeCompile,m=g.customProgramCacheKey();g.customProgramCacheKey=()=>m+"-tip-air",g.onBeforeCompile=(p,w)=>{x.call(g,p,w),Object.assign(p.uniforms,{lateAir:bn.phaseLight,blueAir:bn.nightLight}),p.fragmentShader=`uniform float lateAir,blueAir;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
        float trail=isOrthographic?max(0.,vViewPosition.z-561.):max(0.,vViewPosition.z-24.);
        float cover=(1.-exp(-trail*${{s:".00126",w:".00082",v:".00131"}[t]}))*(1.-.62*blueAir);
        vec3 veil=mix(mix(vec3(.67,.763,.85),vec3(.85,.56,.35),lateAir*(1.-blueAir)),vec3(.034,.062,.134),blueAir);
        outgoingLight=mix(outgoingLight,veil,min(.32,cover));
        #include <opaque_fragment>`)}}qg(g,f.has(g)&&!g.transparent)}})},set(u,f,d,g,x){let m=Math.max(Mu(u,15.7,18.4),1-Mu(u,7.6,10.45));bn.phaseLight.value=m,bn.nightLight.value=f,e.environmentIntensity={p:.131,s:.114,v:.122,w:.142}[t]*(1-.53*m)*(1-f)+.019*f,g.intensity*=1-(t==="p"?.7:.59)*(1-f),x.intensity*=1-.41*(1-f),d.intensity*=1+(t==="p"?.16:.018)*(1-f),d.color.lerp(new Te(16769983),.22*(1-m)*(1-f)),i.toneMappingExposure*=1-{p:.058,s:.069,v:.085,w:.063}[t]*(1-f)}}}function Ru(){let i=He.shadowmap_pars_fragment,e=i.indexOf("float getShadow("),t=i.indexOf("shadowCoord.z += shadowBias;",e);if(t<0)throw Error("Unexpected Three shadow function");i=i.slice(0,t)+`
  vec3 rx=dFdx(shadowCoord.xyz),ry=dFdy(shadowCoord.xyz);
  float det=rx.x*ry.y-rx.y*ry.x;
  vec2 sl=vec2(ry.y*rx.z-rx.y*ry.z,rx.x*ry.z-ry.x*rx.z)/(abs(det)>1.e-17?det:1.);
  sl*=min(1.,4./max(length(sl),1.e-8));
  shadowCoord.z += shadowBias;
 `+i.slice(t+28);let r="#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",s=i.indexOf(r,e),a=i.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",s);if(s<0||a<0)throw Error("Unexpected Three filter type");let o=`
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
 `;He.shadowmap_pars_fragment=i.slice(0,s)+r+o+i.slice(a)}var Tt={value:0},$i={value:0},Po={value:1},ac={value:0},_n={value:new B},X1={value:new Te(16768951)};var Pu={value:null},Zg=new Te(16766616),Ro=It.smoothstep,Jg=It.clamp;function Iu(i,e,t,n,r){let s=Jg((i-8)/11,0,1),a=Math.sin(s*Math.PI),o=Ro(i,17.55,20.38),h=Ro(i,15.1,18.45),l=Ro(i,16.1,18.5)*(1-Ro(i,18.5,20.2));Tt.value=o,ac.value=l;let c=(s-.5)*3.72+1.23;e.position.set(Math.sin(c)*100,22+a*74-10*h,Math.cos(c)*100).normalize().multiplyScalar(345),e.color.copy(Zg).lerp(new Te(16774111),a).lerp(new Te(16756066),h*.77).lerp(new Te(10272511),o),e.intensity=(3.2+a*1.16)*(1-o)*(1-.64*l)+.281*o,t.color.set(13952767).lerp(new Te(9350891),l*.72).lerp(new Te(8760305),o),t.groundColor.set(15128253).lerp(new Te(6908813),o),t.intensity=(1.02+a*.11)*(1-o)*(1-.42*l)+.271*o,n.intensity=.235*(1-o)+.135*o,n.color.set(16119807).lerp(new Te(11258623),o),r.toneMappingExposure=1.1+.11*o+.055*l,_n.value.copy(e.position).normalize(),r.shadowMap.needsUpdate=!0}function Lu(i,e){let t=matchMedia("(pointer:coarse)").matches,n=t?e:e.clone(),r=t?695e3:124e4,s=r,a=0,o=0,h=0,l=0;return(c,u,f)=>{let d=performance.now();if(!c||d-h>110)o=d,a=0;else if(++a>=27){let g=(d-o)/a;g>17.7?(s=Math.max(r*.48,s*.74),l=0):g<13.1&&++l>=7?(s=Math.min(r,s*1.13),l=0):g>=13.1&&(l=0),o=d,a=0}return h=d,{target:c?n:e,scale:c?Math.min(.91,Math.sqrt(s/(u*f))):1}}}function Du(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let e=new Gt(1,1,{type:Ht,minFilter:Vt,magFilter:Vt,depthTexture:new ki(1,1,On),samples:Math.min(4,i.capabilities.maxSamples)}),t=Lu(i,e),n=new Gt(1,1,{type:Ht,depthBuffer:!1}),r=new sn,s=new sn,a=new Dn(-1,1,1,-1,0,1),o={raw:{value:e.texture},zmap:{value:e.depthTexture},pixel:{value:new Ze},meters:{value:1},lens:{value:new B}};Object.assign(o,{evening:Tt,twilight:ac,shafts:Po,lightDir:_n,sideSun:{value:0},shadowTex:{value:null},invVP:{value:new nt},lightVP:{value:new nt},eyeRay:{value:new B},speed:{value:0}});let h=new wt({uniforms:o,transparent:!1,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 uv0;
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
 }`}),l=new wt({uniforms:{plate:{value:n.texture},zmap:o.zmap},depthWrite:!0,depthFunc:Pr,vertexShader:h.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D plate,zmap;
 void main(){
  vec4 c=texture2D(plate,uv0);
  gl_FragDepth=texture2D(zmap,uv0).x;
  gl_FragColor=vec4(c.rgb/max(.001,c.a),c.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb*=gl_FragColor.a;
 }`}),c=new an(2,2),u=()=>new Gt(1,1,{type:Ht,depthBuffer:!1}),f=u(),d=u(),g=u();o.halo={value:g.texture};let x=new sn,m={value:e.texture},p={value:new Ze},w={value:!0};x.add(new qe(c,new wt({uniforms:{src:m,stride:p,first:w},vertexShader:h.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D src;uniform vec2 stride;uniform bool first;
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
   }`,depthTest:!1,depthWrite:!1})));function b(){let R=Math.ceil(i.domElement.width/5),I=Math.ceil(i.domElement.height/5);for(let D of[f,d,g])D.setSize(R,I);w.value=!0,p.value.set(1/A,1/C),m.value=e.texture,i.setRenderTarget(f),i.render(x,a),w.value=!1,p.value.set(1/R,0),m.value=f.texture,i.setRenderTarget(d),i.render(x,a),p.value.set(0,1/I),m.value=d.texture,i.setRenderTarget(g),i.render(x,a)}s.add(new qe(c,h)),r.add(new qe(c,l));let S=u(),E=new sn;E.add(new qe(c,new wt({uniforms:{raw:o.raw,px:o.pixel},vertexShader:h.vertexShader,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 uv0;uniform vec2 px;uniform sampler2D raw;
  void main(){
   vec2 d=px*.5;
   vec4 c=texture2D(raw,uv0+d)+texture2D(raw,uv0-d)+texture2D(raw,uv0+vec2(d.x,-d.y))+texture2D(raw,uv0+vec2(-d.x,d.y));
   gl_FragColor=vec4(c.rgb/max(c.a,.01),1.);
  }`})));let A=0,C=0,F=!0,_=(R,I,D,H,U)=>{let L=i.domElement,V=t(H,L.width,L.height),O=V.scale;V.target!==e&&(e=V.target,o.raw.value=e.texture,o.zmap.value=e.depthTexture,D=!0);let q=Math.max(1,Math.floor(L.width*O)),J=Math.max(1,Math.floor(L.height*O));(q!==A||J!==C)&&(D=!0,A=q,C=J,e.setSize(A,C),n.setSize(A,C),o.pixel.value.set(1/A,1/C)),o.lens.value.set(I.near,I.far,I.isPerspectiveCamera?1:0),o.meters.value=(I.top-I.bottom)/C,D&&(I.layers.set(0),i.setRenderTarget(e),i.render(R,I),_.glass&&_.glass.visible&&_.glass.material.clippingPlanes[0].constant>7.08&&(S.setSize(Math.ceil(A/2),Math.ceil(C/2)),i.setRenderTarget(S),i.render(E,a),i.setRenderTarget(e),i.autoClear=!1,I.layers.set(2),i.render(R,I),i.autoClear=!0,I.layers.set(0)),o.sideSun.value=_n.value.dot(y.setFromMatrixColumn(I.matrixWorld,0)),o.invVP.value.multiplyMatrices(I.matrixWorld,I.projectionMatrixInverse),I.isPerspectiveCamera?o.eyeRay.value.copy(I.position):I.getWorldDirection(o.eyeRay.value).negate(),o.speed.value=H?1:0,o.shadowTex.value=U.shadow.map.texture,o.lightVP.value.copy(U.shadow.matrix),(F||Tt.value>.01)&&(b(),F=!1),i.setRenderTarget(n),i.render(s,a),i.setRenderTarget(null)),i.render(r,a),i.autoClear=!1,I.layers.set(1),i.render(R,I),I.layers.set(0),i.autoClear=!0},y=new B;return _.pixel=o.pixel,_.meters=o.meters,_.back={value:S.texture},_}var Uu="eQHgFVxS1vZJXttF82cX9vQ7br6fLPLsQrtQxJrZAwCjy0EakspUFIzx0+G/Zu7nN7NSsKXgPhXb94nGlBoB7SdgumK82v7thfIREIUQAORMBGPUkSZjJ6QesR6euPf2kQE60rOp3PospkrZqq5lMbBXKi1RrM8OCiF4Bnjf0zmZC7ozYcT876FN6eC7ndIXqDu+8Zu4s/aKJOzeifPp+HoT7wuN0fPm30NkPGPRDu2RBjrfX7bs5mJNDddFoB4EpQKqFnns/unBQVaspAjkFx6RznQp6yMMJInzdyX6Ke3K1WmhT++3AMpGqPObtwD4mUUNvqjFGhApmTo7R1Qt7EC3T6Sr/CnoXEE2UabiSilXwr+otNIGH/KE9y/ycxDr5AZ6V6oZ/RQbEIeN2+Ee99KNE5QjzejoQsOpvpgX+/A7bgUF+H0B8+rai++LKZ1BVxJY6I8wUBW96ZkkbtD0HU5RymG2HML4sbtFMZjQJwGJHukmUqrW6eG2YLlcL/UqtmHkYTnJ9+nxOW7gasXs+ZrG1S+SJMoMg/4C/n331u3CY9PmwZcC861IxNqdvs5GrUfDDbib9+xgThC4SkcJ8vgTe9Nz6wPq";var Fu;function $g(){let i=Uint8Array.from(atob(Uu),m=>m.charCodeAt(0)),e=new Int8Array(i.buffer),t=new B,n=new B,r=new B,s=new B,a=new B,o=[],h=[],l=[],c=[],u=[],f=1407,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,g=matchMedia("(pointer:coarse)").matches;for(let m=0;m<(g?24:57);m++){let p=m*8;n.fromArray(e,p).normalize(),r.fromArray(e,p+3).normalize(),t.crossVectors(n,r).normalize();let w=m*2.39996323,b=d()*1.9-.82,S=(.33+d()*.67)*Math.sqrt(Math.max(.01,1-b*b));s.set(S*Math.sin(w),b*.84,S*Math.cos(w));let E=.059+d()*.098;for(let A=0;A<2;A++){a.copy(n).multiplyScalar(A?.23:1).addScaledVector(t,A?1:-.2).normalize();let C=new B().crossVectors(r,a).normalize().applyAxisAngle(a,d()-.5),F=new B().crossVectors(a,C).normalize(),_=o.length/3,y=(.64+.5*d())*(.87+.3*b+.26*i[p+7]/255);for(let R=0;R<4;R++){let I=R>>1,D=R&1?1:-1;o.push(...s.clone().addScaledVector(a,I*E).addScaledVector(C,D*E*.34).toArray()),h.push(R&1,I),l.push(...F.toArray()),u.push(y,y,y*.84)}c.push(_,_+1,_+2,_+2,_+1,_+3)}}let x=new rt;for(let[m,p,w]of[["position",o,3],["uv",h,2],["normal",l,3],["color",u,3]])x.setAttribute(m,new $e(p,w));return x.setIndex(c),x}function Nu(i,e,t,n,r){if(!e.length||!Gr)return;Fu??=$g();let s=new ii({side:xt,vertexColors:!0,map:Gr,alphaTest:.32});s.onBeforeCompile=l=>{Object.assign(l.uniforms,{airTime:t,sun:n,dark:r}),l.vertexShader=`uniform float airTime;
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
   #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"leaf-edge-2";let a=new In(Fu,s,e.length),o=new bt,h=new Te;e.forEach(([l,c,u],f)=>{o.position.copy(l),o.rotation.y=f*2.39996,o.scale.setScalar(Math.max(.72,Math.min(2.1,c))),o.updateMatrix(),a.setMatrixAt(f,o.matrix),a.setColorAt(f,h.setHex(u).multiplyScalar(1.23))}),a.name="Crown / individual sunlit leaves",a.userData.wind=!0,a.receiveShadow=!0,i.add(a)}function Io(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=1757,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=h=>"rgb("+h+","+h+","+Math.round(h*.93)+")",s=(h,l)=>h+(l-h)*n();function a(h,l,c,u,f){e.save(),e.translate(h,l),e.rotate(u);let d=c,g=f*d,x=s(119,238);if(Au(e,g,d,x)){e.restore();return}e.fillStyle=r(x),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-g,-d*.13,-g*.86,-d*.67,0,-d),e.bezierCurveTo(g*1.02,-d*.58,g*.89,-d*.13,0,0),e.fill(),e.fillStyle=r(Math.min(255,x*1.17)),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-d),e.bezierCurveTo(g*1.02,-d*.58,g*.89,-d*.13,0,0),e.fill(),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-d*.87),e.strokeStyle="#eae6af8a",e.lineWidth=.85,e.stroke(),e.restore()}for(let h=0;h<4;h++){let u=function(f,d,g,x,m){let p=f+g*Math.sin(x),w=d-g*Math.cos(x);e.beginPath(),e.moveTo(f,d),e.quadraticCurveTo(f+(p-f)*.43+4,d+(w-d)*.6,p,w),e.lineWidth=.94+m*1.13,e.strokeStyle="#8e8360",e.stroke();let b=m?6:9;for(let S=1;S<b;S++){let E=(S+n()*.58)/b,A=f+E*(p-f),C=d+E*(w-d),F=x+s(.39,1.23)*(S%2?1:-1);m?u(A,C,g*s(.32,.59),F,m-1):a(A,C,c*s(.6,1.34),F,l)}a(p,w,c,x,l)};e.save(),e.translate(h%2*512,h>1?512:0),e.beginPath(),e.rect(1,1,510,510),e.clip();let l=[.38,.245,.32,.49][h],c=[31,35,28,26][h];u(253,454,s(264,319),s(-.12,.12),2),u(255,394,s(145,197),s(-1.07,-.7),2),u(254,385,s(157,205),s(.61,1.05),2),h!==1&&u(271,340,136,.11,2),e.restore()}let o=new Ln(i);return o.anisotropy=2,o}function Bu(i,e){let t=i.geometry,n=t.attributes.uv,r=t.attributes.position,s=[],a=[],o=r.array,h=new Float32Array(r.count);for(let x=0;x<t.index.count;x+=6){let m=t.index.array[x],p=m*3,w=o[p],b=o[p+1],S=o[p+2],E=w*w+S*S,A=n.getX(m)>.4,C=!e&&(b>10.6||w<1&&b>6.15),F=(m*1597334677>>>0)/4294967296,_=!C&&(e?F<(E<13e3?.43:.095):A||F<.43),y=_?s:a;for(let D=0;D<6;D++)y.push(t.index.array[x+D]);let R=Math.hypot(o[p+3]-w,o[p+5]-S),I=e?Math.min(.55,.032+R*.095):Math.min(.127,.019+R*.104);for(let D=0;D<4;D++)h[m+D]=_?I:0}let l=new it(h,1);t.setAttribute("sway",l),t.setIndex(a);let c=new rt;for(let x of Object.keys(t.attributes))c.setAttribute(x,t.attributes[x]);c.setIndex(s);let u=new qe(c,i.material);u.name=e?"Crown tips":"Flower heads and leaf tips",u.userData.wind=!0,u.receiveShadow=!0,i.parent.add(u);let f=i.material,d=f.onBeforeCompile,g=f.customProgramCacheKey();f.onBeforeCompile=(x,m)=>{d(x,m),x.uniforms.solarLeaf=_n,x.uniforms.snWind=$i,x.uniforms.leafSpill=Pu,x.uniforms.duskLeaf=Tt,x.vertexShader=`uniform float snWind;attribute float sway;varying vec3 plantedAt;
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
    #include <opaque_fragment>`)},f.customProgramCacheKey=()=>g+(e?"windClump":"windPetal")}var Ri=B,Lo=2*Math.PI,Ou=62840,zu=()=>(Ou=1664525*Ou+1013904223>>>0)/4294967296,Ct=(i,e)=>i+zu()*(e-i),oc=new Map,Kg=i=>(oc.has(i)||oc.set(i,new Te(i)),oc.get(i)),Do=class{constructor(){this.p=[],this.c=[],this.f=[],this.uv=[]}vertex(e,t,n,r,s=1){let a=Kg(r);this.p.push(e,t,n),this.c.push(a.r*s,a.g*s,a.b*s)}quad(e,t,n,r,s,a=1){let o=this.p.length/3;for(let h of[e,t,n,r])this.vertex(...h,s,a);this.f.push(o,o+1,o+2,o,o+2,o+3)}box(e,t,n,r,s,a,o){let h=e+r/2,l=n+a/2;e-=r/2,n-=a/2;let c=[e,t,n],u=[e,t,l],f=[h,t,l],d=[h,t,n],g=[e,t-s,n],x=[e,t-s,l],m=[h,t-s,l],p=[h,t-s,n];this.quad(c,u,f,d,o),s&&(this.quad(g,c,d,p,o,.84),this.quad(x,u,c,g,o,.84),this.quad(m,f,u,x,o,.8),this.quad(p,d,f,m,o,.83),this.quad(g,p,m,x,o,.78))}line(e,t,n,r,s,a,o){let h=Math.hypot(e-n,t-r),l=(r-t)/h*s*.5,c=-(n-e)/h*s*.5;this.quad([e-l,a,t-c],[n-l,a,r-c],[n+l,a,r+c],[e+l,a,t+c],o)}branch(e,t,n,r){let s=new Ri().subVectors(t,e).normalize(),a=new Ri().crossVectors(s,new Ri(.92,0,.24)).normalize(),o=new Ri().crossVectors(s,a),h=this.p.length/3;for(let l=0;l<5;l++){let c=a.clone().multiplyScalar(Math.cos(l*Lo/5)).addScaledVector(o,Math.sin(l*Lo/5)),u=e.clone().addScaledVector(c,n),f=t.clone().addScaledVector(c,r);this.vertex(u.x,u.y,u.z,7889737),this.vertex(f.x,f.y,f.z,6903361);let d=h+l*2,g=h+(l+1)%5*2;this.f.push(d,g,d+1,d+1,g,g+1)}}finish(e,t,n){let r=new rt;r.setAttribute("position",new $e(this.p,3)),r.setAttribute("color",new $e(this.c,3)),r.setIndex(this.f),this.norm?r.setAttribute("normal",new $e(this.norm,3)):r.computeVertexNormals(),r.computeBoundingSphere();let s=new ii({vertexColors:!0,side:xt});t==="leaves"&&(r.setAttribute("uv",new $e(this.uv,2)),s.map=Io(),s.alphaTest=.18,s.shadowSide=xt),t==="leaves"&&(s.onBeforeCompile=o=>{o.uniforms.phase=n,o.uniforms.night=Tt,o.vertexShader=`uniform float phase; varying vec3 local;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    local=position;
    `),o.fragmentShader=`uniform float night; varying vec3 local;
    float n2(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    float field(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(n2(u),n2(u+vec2(1.,0.)),f.x),mix(n2(u+vec2(0.,1.)),n2(u+vec2(1.,1.)),f.x),f.y);}
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb*=.76+.4*field(local.xz*1.2+local.y*.47)+.16*field(local.xz*6.+local.y*.5);
    `),t==="leaves"&&(o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*(.112+.091*max(0.,(normal*mat3(viewMatrix)).y))*mix(vec3(1.),vec3(.125,.207,.345),night);
    #include <opaque_fragment>`))},s.customProgramCacheKey=()=>t);let a=new qe(r,s);return a.name=t,a.receiveShadow=!0,a.castShadow=t==="leaves"||t==="bark",e.add(a),a}};function ku(i,e,t){let n=new Do,r=new Do;r.norm=[];let s=0,a=[[7439436,5860661,6715976],[6453582,8492122,6453840],[4810313,5732180,5534023],[7965010,8032595,9149776],[9467461,10050614,9731399],[7835961,4811062,7505466,6651697]];function o(h,l,c,u,f,d,g){let x=Ct(0,Lo);for(let m=0;m<g;m++){let p=m*2.39996+x,w=Ct(-.92,1),b=Math.sqrt(1-w*w)*Ct(.27,1.08)*u,S=h+b*Math.cos(p),E=l+w*f,A=c+b*Math.sin(p),C=Ct(.47,.76)*u,F=p+Ct(-1.85,1.85),_=C*Math.cos(F),y=C*Math.sin(F),R=Ct(-.6,.66)*C,I=Ct(-1.12,1.12),D=r.p.length/3,H=Ct(.78,1.28)*(.97+w*.28),U=s%2*.5+.003,L=(s>>1)*.5+.003;r.uv.push(U,L,U+.494,L,U+.494,L+.494,U,L+.494),r.vertex(S-_-y*I,E-C-R,A-y+_*I,d,H*.55),r.vertex(S+_-y*I,E-C+R,A+y+_*I,d,H*.64),r.vertex(S+_+y*I,E+C+R,A+y-_*I,d,H*1.22),r.vertex(S-_+y*I,E+C-R,A-y-_*I,d,H*1.35);for(let V=D*3;V<D*3+12;V+=3){let O=(r.p[V]-h)/u,q=(r.p[V+1]-l)/f+.43,J=(r.p[V+2]-c)/u,te=Math.hypot(O,q,J)||1;r.norm.push(O/te,q/te,J/te)}r.f.push(D,D+1,D+2,D+2,D+3,D)}}for(let[h,l,c,u,f,d]of t){s=d%4;let g=a[d][Math.floor(zu()*a[d].length)];if(d===5){o(h,l+u*.69,c,u*.81,u*.47,g,25);continue}let x=h*h+c*c<11200,m=u*[2.63,2.37,2.98,2.24,2.42][d]*f,p=[1,1.14,.78,1.08,.94][d],w=[.61,.55,.77,.47,.55][d],b=Ct(0,Lo),S=new Ri(h,l-.15,c),E=new Ri(h+u*Ct(-.081,.081),l+m*Ct(.26,.36),c+u*Ct(-.08,.08)),A=E.clone().add(new Ri(u*Ct(-.17,.17),m*.46,u*Ct(-.17,.17)));n.branch(S,E,u*.062,u*.042),n.branch(E,A,u*.043,u*.008);let C=x?10:8;for(let F=0;F<C;F++){let _=2.39996*F+b+Ct(-.32,.32),y=(F+Ct(.12,.85))/C,R=(1-y*.63)*Ct(.64,1.03)*u*p,I=E.clone().lerp(A,y*.74),D=new Ri(E.x+R*Math.cos(_),l+m*(.425+y*.418+Ct(-.054,.049)),E.z+R*Math.sin(_)),H=I.clone().lerp(D,.54);if(H.y+=m*Ct(.006,.048),x){n.branch(I,H,.025*u,.014*u),n.branch(H,D,.014*u,.006*u);let U=H.clone().lerp(D,.8);U.x+=u*.29*Math.sin(_),U.z-=u*.29*Math.cos(_),U.y+=m*.047,n.branch(H,U,.011*u,.003*u)}else n.branch(I,D,.022*u,.005*u);o(D.x,D.y,D.z,Ct(.54,.73)*u*p,u*w*Ct(.74,1.19),g,x?37:15)}}n.finish(i,"bark",e),Bu(r.finish(i,"leaves",e),!0)}var{sin:kt,cos:en,PI:Us,abs:jg,max:fy,min:Wu,sqrt:Qg,pow:ex}=Math,lc=Us*2,Lt=B,Ds=350;function Ki(){return Ds=Math.imul(Ds,1664525)+1013904223>>>0,Ds/4294967296}var ze=(i,e)=>i+(e-i)*Ki(),Pi=i=>i[Math.floor(Ki()*i.length)],Uo=[4416306,3630150,6914875,6522432,8560451,3037241,7705416,8888401],cc=[4222797,3238993,5603416,5732168,6062660,6588234,3958332],tx=[8491592,8492349,5206830,9218638,8688973,10134881,7244600,4817490],Vu,kn=class{constructor(e){this.style=e,this.p=[],this.col=[],this.uv=[],this.f=[],this.w=[],this.rgb=new Te}vertex(e,t,n,r=0,s=0,a=0){this.rgb.setHex(t),this.p.push(e.x,e.y,e.z),this.col.push(this.rgb.r*n,this.rgb.g*n,this.rgb.b*n),this.uv.push(r,s),this.w.push(a)}branch(e,t,n,r,s=7557435,a=6){let o=t.clone().sub(e).normalize(),h=new Lt(.92,.03,.11);h.addScaledVector(o,-h.dot(o)).normalize();let l=new Lt().crossVectors(o,h),c=this.w.length;for(let u=0;u<a;u++){let f=lc*u/a,d=h.clone().multiplyScalar(en(f)).addScaledVector(l,kt(f)),g=c+u*2,x=c+(u+1)%a*2,m=ze(.75,1.14);this.vertex(e.clone().addScaledVector(d,n),s,m*.82),this.vertex(t.clone().addScaledVector(d,r),s,m),this.f.push(g,x,g+1,g+1,x,x+1)}}blade(e,t,n,r,s,a,o,h=5,l=0,c=1,u=!0){let f=this.w.length,d=en(t),g=kt(t),x=u?3:2,m=ze(-.65,.65),p=ze(-.14,.14);for(let w=0;w<=h;w++){let b=w/h,S=r*b*(.46+.54*b),E=n*b+s*(4*b*(1-b)),A=a*ex(.006+kt(Us*b),.68),C=r*p*kt(Us*b),F=m*(2*b-.6);for(let _=0;_<x;_++){let y=_*2/(x-1)-1,R=C+y*A,I=new Lt(e.x+d*S-g*R,e.y+E+A*(y*F+.32*jg(y)),e.z+g*S+d*R);if(this.vertex(I,o,c*(.4+.72*Qg(b))*(_===0?.83:_===1?1.045:.99),y*.5+.5,b,l*b*b),_&&w){let D=f+w*x+_;this.f.push(D-x-1,D-1,D,D,D-x,D-x-1)}}}}leafCard(e,t,n,r,s,a,o,h){let l=this.w.length,c=en(t),u=kt(t),f=s*.5,d=o%2*.5+.003,g=(o>>1)*.5+.003,x=ze(-.65,.65);for(let[m,p]of[[-1,0],[1,0],[1,1],[-1,1]]){let w=n*(p-.13),b=m*f;this.vertex(new Lt(e.x+c*w-u*b,e.y+(p-.13)*r+x*b,e.z+u*w+c*b),a,h*(.57+p*.63),d+.247*(m+1),g+.494*p,p*.055)}this.f.push(l,l+1,l+2,l+2,l+3,l)}finish(e,t,n=!1,r=!0,s=!1){if(!this.f.length)return;let a=new rt;for(let[u,f,d]of[["position",this.p,3],["color",this.col,3],["uv",this.uv,2],["flex",this.w,1]])a.setAttribute(u,new $e(f,d));a.setIndex(this.f),a.computeVertexNormals(),a.computeBoundingSphere();let o=this.style==="crown",h=this.style==="bark",l=new ii({side:xt,vertexColors:!0});o&&(Vu??=Io(),l.map=Vu,l.alphaTest=.235),l.forceSinglePass=!0,l.onBeforeCompile=u=>{Object.assign(u.uniforms,{airTime:$i,night:Tt,sunVec:_n}),u.vertexShader=`attribute float flex;varying vec3 garden;varying vec2 mid;uniform float airTime;
`+u.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    garden=position;mid=uv;
    if(flex>0.){
     float a=position.x*.29+position.z*.41+position.y*.17;
     float g=sin(airTime*1.83-a)+.42*sin(airTime*3.05-a*1.87);
     float t=sin(position.x*6.6+position.z*3.1+airTime*5.6);
     transformed+=flex*(.91+.37*sin(airTime*.69-a)+.13*sin(airTime*.46-position.x*.13-position.z*.18))*vec3(g+.26*t,.20*t+.09*g,.52*g+.26*sin(airTime*2.13+a));
    }`),u.fragmentShader=`varying vec3 garden;varying vec2 mid;uniform vec3 sunVec;uniform float night;
`+u.fragmentShader,!o&&!h&&(u.uniforms.pigment={value:Gr},u.fragmentShader=`uniform sampler2D pigment;
`+u.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float a=abs(mid.x-.5);
    float atten=1.-smoothstep(.025,.23,fwidth(mid.y));
    float rib=1.-smoothstep(.006,.033,a);
    float tint=texture2D(pigment,vec2(.5+(mid.x-.5)*.78,mid.y)).g;
    float veins=smoothstep(.74,1.,cos(57.*(mid.y-.51*a)+tint));
    diffuseColor.rgb*=1.+atten*step(.001,mid.y)*(.34*rib+.093*veins-.084*a+.61*(tint-.78));`)),h&&(u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 s10=garden*vec3(114.,6.,112.);
    diffuseColor.rgb*=.94+.14*sin(s10.x+sin(s10.y)+s10.z)+.081*cos(.57*s10.z-.51*s10.x+sin(.53*s10.y));`)),h||(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 leafNormal=normalize(normal*mat3(viewMatrix));
    float rim=.5+.5*leafNormal.y;
    float scatter=pow(max(0.,dot(-sunVec,normalize(vViewPosition*mat3(viewMatrix)))),3.);
    float warm=${s?"1.":".21"};
    float lamp=exp(-.12*abs(garden.z-90.))*step(1.,garden.x);
    outgoingLight+=diffuseColor.rgb*((.153+.11*rim+.64*scatter+.27*max(0.,dot(-sunVec,leafNormal)))*vec3(1.21,1.,.55)*(1.-night)+night*(vec3(.048,.11,.155)+vec3(.55,.32,.14)*(warm+lamp)));
    outgoingLight+=.009*rim*vec3(.81,1.,.53)*(1.-night);
    #include <opaque_fragment>`))},l.customProgramCacheKey=()=>this.style+s;let c=new qe(a,l);return c.name=t,c.userData.wind=n,c.castShadow=!n&&r,c.receiveShadow=!0,e.add(c),this.p=this.f=this.uv=this.w=this.col=null,c}};function Gu(i,e,t,n,r,s=1){let a=r?14:10,o=r?cc:tx,h=Ki()*lc,l=Ki();for(let c=0;c<a;c++){let u=c*2.39996+h,f=(c+.5)/a,d=n*ze(.83,1.18),g=d*(r?.95:.79)*(.22+f*.87),x=d*(1.05-.68*f),m=l<.34?.118:.054,p=c===(r?6:5);(p?e:i).blade(t,u,g,x,n*ze(.09,.246),n*m*ze(.64,1.33)*s,Pi(o),r?5:2,p?n*.061:0,ze(.73,1.25),r&&c%3!==0)}}function nx(i,e,t){let n=ze(0,6);for(let r=0;r<6;r++){let s=n+r*2.4,a=t*ze(.46,.98),o=t*ze(.28,.76),h=Pi(cc),l=c=>new Lt(e.x+en(s)*a*c,e.y+o*c+t*.269*kt(c*Us),e.z+kt(s)*a*c);for(let c=1;c<=4;c++)i.branch(l((c-1)/4),l(c/4),.004,.003,6848580,3);for(let c=0;c<8;c++){let u=.18+.102*c,f=t*(.25-.138*u);for(let d of[-1,1])i.blade(l(u),s+1.03*d,f*.29,f,f*.172,.038*t,h,2,0,1,!1)}}}function Hu(i,e,t,n){let r=e.clone().add(new Lt(.13*t,t,.16*t));i.branch(e,r,.007,.003,6849862,4);for(let s=0;s<5;s++){let a=r.clone().add(new Lt(.063*en(s*2.4),.014*s,.059*kt(s*2.4)));for(let o=0;o<4;o++){let h=o*Us*.5+s,l=.036*en(h),c=.036*kt(h),u=i.w.length;i.vertex(a,n,.67),i.vertex(a.clone().add(new Lt(l-c*.65,.027,c+l*.65)),n,1.23),i.vertex(a.clone().add(new Lt(l+c*.65,.027,c-l*.65)),n,1.09),i.f.push(u,u+1,u+2)}}}function ix(i,e,t,n,r,s,a,o){let h=o?cc:Uo,l=Ki()*6.28,c=(g,x,m,p)=>i.branch(g,x,m,p,6902846,7),u=r.clone().add(new Lt(en(l)*.09*a,s*.32,kt(l)*.09*a)),f=r.clone().add(new Lt(en(l+.8)*.23*a,s*.86,kt(l+.8)*.23*a)),d=.014*s;c(r,u,d*1.36,d),c(u,f,d,.008);for(let g=0;g<9;g++){let x=l+g*2.4,m=g/9,p=u.clone().lerp(f,.67*m),w=a*ze(.45,.86)*(1-.37*m),b=p.clone().add(new Lt(en(x)*w*.58,s*.113,kt(x)*w*.58)),S=p.clone().add(new Lt(en(x)*w,s*ze(.196,.295),kt(x)*w));c(p,b,d*.53,d*.32),c(b,S,d*.33,.008);for(let E=0;E<4;E++){let A=x+ze(-1.64,1.64),C=b.clone().lerp(S,E/4),F=C.clone().add(new Lt(en(A)*a*.298,ze(.053,.139)*s,kt(A)*a*.298));c(C,F,.007,.0025);for(let _=0;_<3;_++){let y=ze(.31,.545)*a;n.leafCard(C.clone().lerp(F,.49+_*.22),A+2.4*_,y*ze(.63,1),y*ze(-.51,.97),y*ze(.81,1.22),Pi(h),(g+_)%4,ze(.98,1.44))}for(let _=0;_<8;_++){let y=C.clone().lerp(F,.21+_*.096),R=A+_*2.4,I=Wu(.205,a*ze(.123,.214)),D=_===4||_===7;(D?t:e).blade(y,R,I*ze(-.3,.84),I,.26*I,I*.264,Pi(h),3,D?.022:0,ze(.79,1.21),!1)}}}}function Xu(i,e,t){let n=[],r=[],s=new kn("bark"),a=new kn("crown"),o=new kn("crown"),h=new kn("blade"),l=[[6389826,6849354,7901769],[5272657,6653508,5141571],[3891780,4550980,4485965],[7573825,8757073,9150278],[11437127,11048005,9533765]],c=(u,f,d,g)=>new Lt(u.x+d*en(f),u.y+g,u.z+d*kt(f));for(let[u,f,d,g,x,m]of t){if(m===5||u*u+d*d>2650){r.push([u,f,d,g,x,m]);continue}let p=l[m],w=Pi(p),b=Pi([5850167,5852222,7758926,6443846]),S=x*g*[2.73,2.64,2.92,2.47,2.68][m],E=m===2?.82:1,A=Ki()*lc,C=12,F=new Lt(u,f-.17,d),_=c(F,A,.042*g,S*.21),y=c(_,A+2,.09*g,S*.246),R=c(y,A+1,.135*g,S*.394);s.branch(F,_,.079*g,.051*g,b,9),s.branch(_,y,.052*g,.032*g,b,9),s.branch(y,R,.034*g,.005*g,b,7);for(let I=0;I<C;I++){let D=I/(C-1),H=A+2.39996*I+ze(-.24,.24),U=D<.38?_.clone().lerp(y,.13+D*2.2):y.clone().lerp(R,(D-.38)*1.27),L=g*E*(1.04-.74*D)*ze(.68,.97),V=c(U,H+ze(-.46,.46),L*.47,S*ze(.056,.124)),O=c(y,H,L,S*(.064+.427*D+ze(-.046,.024)));n.push([O,g*.535,w]),s.branch(U,V,g*.025,g*.016,b,5),s.branch(V,O,g*.0161,g*.0067,b,5);for(let q=0;q<5;q++){let J=q/5,te=H+(q%2?1:-1)*ze(.37,1.49),he=V.clone().lerp(O,.14+.86*J),Ce=c(he,te,g*ze(.137,.358),S*ze(.017,.105));s.branch(he,Ce,g*.0087,g*.002,b,4);let be=Pi(p),De=(.78+D*.64)*ze(.82,1.29);for(let W=0;W<8;W++){let K=te+2.39996*W,re=g*ze(.274,.54),_e=W===3||W===7,fe=he.clone().lerp(Ce,ze(.52,1.14));(_e?o:a).leafCard(fe,K,re*ze(.38,1.16),re*ze(-.78,1.3),re*ze(.82,1.3),W<7?w:be,m%4,De*ze(.9,1.21))}for(let W=0;W<4;W++){let K=he.clone().lerp(Ce,.39+.193*W);h.blade(K,te+2.4*W,ze(-.08,.19),ze(.125,.326),.045,.059,be,2,0,De,!1)}}}}Nu(i,n,e,_n,Tt),r.length&&ku(i,e,r),s.finish(i,"Park / forked trunks"),a.finish(i,"Park / tree canopy"),h.finish(i,"Park / outer leaves",!1,!1),o.finish(i,"Park / wind in the crown",!0,!1)}function hc(i,e){let t=new kn("bark"),n=new kn("crown"),r=new kn("blade"),s=new kn("blade");for(let[a,[o,h,l,c,u]]of e.entries()){let f=new Lt(o,l,-h);if(l>21.92&&l<22.06&&h>4&&h<13.2&&u<=0&&o>19.15&&o<20.38&&(f.x=Math.min(f.x,20.28-c*1.23)),u>0&&ix(t,r,s,n,f,u,Wu(1.54,u*.46),a%2),u===-2){let d=f,g=5+Math.floor(7*Ki()),x=ze(-.19,.19);for(let m=1;m<=g;m++){let p=f.clone().add(new Lt(.053*kt(.89*m+a)+x*m/g,-c*m*.147,.081*en(a+.65*m)));r.branch(d,p,.009,.004,4413483,3);let w=ze(.147,.241)*(1.14-.44*m/g);for(let b=0;b<3;b++){let S=b===1&&m>g*.59;(S?s:r).blade(p,a*2.4+m+b*2.09,-w*ze(.29,.91),w,.28*w,.41*w,Uo[(a+m+b)%Uo.length],3,S?.028:0,ze(.91,1.18),b===2)}d=p}continue}if(u===-1)for(let d=0;d<10;d++){let g=d*2.4+a;n.leafCard(f.clone().add(new Lt(en(g)*c*.22,c*ze(.21,.48),kt(g)*c*.22)),g,c*ze(.37,.71),c*ze(.02,.62),c*ze(.6,.93),Pi(Uo),(a+d)%4,ze(1.05,1.45))}if(Gu(r,s,f,c,a%3===0),a%17===0&&nx(r,f,c*.7),u>1.7&&c>=.5){let d=Ds;for(let g=0;g<7;g++){let x=a*2.4+g*.898,m=f.clone().add(new Lt(.59*c*en(x),0,.59*c*kt(x)));Gu(r,s,m,c*.345,!1),g%3===0&&Hu(r,m,c*.47,g===3?15506833:16772577)}Ds=d}a%7===1&&Hu(r,f,c*.81,a%3===2?16772577:a%3===1?16621457:13732537)}t.finish(i,"Terrace stems"),n.finish(i,"Shrubs and saplings"),r.finish(i,"Wildflower beds and foliage"),s.finish(i,"Waving leaves",!0,!1)}function qu(i,e,t){let n=new Float32Array(e*16*4),r=new wi(n,16,e,zt,xn),s=new wt({transparent:!0,depthWrite:!1,side:xt,uniforms:{bones:{value:r},night:Tt},vertexShader:`varying vec2 worldXZ;flat varying int actor;attribute float walker;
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
    }`});s.forceSinglePass=!0;let a=new rt,o=new it(new Float32Array(e*12),3),h=[],l=[];for(let x=0;x<e;x++){let m=x*4;h.push(m,m+1,m+2,m,m+2,m+3),l.push(x,x,x,x)}a.setIndex(h),a.setAttribute("position",o),a.setAttribute("walker",new $e(l,1));let c=new qe(a,s);c.frustumCulled=!1,c.renderOrder=-1,i.add(c);let u,f,d,g;return{reset(){a.setDrawRange(0,0)},begin(x,m,p,w,b){x===0&&a.setDrawRange(0,0),a.setDrawRange(0,(x+1)*6);let S=_n.value;f=-S.x/Math.max(.32,S.y),d=-S.z/Math.max(.32,S.y),t&&(f*=.147,d*=.147),u=64*x,g=p;let E=1.8+2.05*Math.abs(f),A=1.8+2.05*Math.abs(d),C=b.x*b.y,F=b.z*b.y;for(let _=0;_<4;_++){let y=f+(_>=2?.5:-.5)*E,R=d+(_===1||_===2?.5:-.5)*A;o.setXYZ(x*4+_,m+y,p+.016+y*C+R*F,w+R)}},point(x,m,p,w,b,S){let E=m.elements,A=E[1]*p+E[5]*w+E[9]*b+E[13]-g,C=u+4*x;n[C]=E[0]*p+E[4]*w+E[8]*b+E[12]+A*f,n[C+1]=E[2]*p+E[6]*w+E[10]*b+E[14]+A*d,n[C+2]=S},end(){o.needsUpdate=!0,r.needsUpdate=!0}}}var{sin:wn,cos:Hr,PI:uc,abs:Fo,sqrt:rx,max:Fs,min:yy}=Math,dc=[1265754,233883,2388331,11849576,1526356,2393748,6198382,4221272,1523523,8759634,7649994,3107182,224116,9681758],Zu=dc.map(i=>new Te(i)),sx=dc.map((i,e)=>Zu[e].clone().lerp(new Te(e%2?15135934:12380918),.145));function Yu(i){return i=i^61^i>>>16,i=Math.imul(i,9),i=i^i>>>4,i=Math.imul(i,668265261),(i^i>>>15)>>>0}function fc(i,e,t=!1){let n=e*150,r=new rt,s=qu(i,e,t),a=(L,V)=>new it(L,V).setUsage(Is),o=a(new Float32Array(n*3),3),h=a(new Float32Array(n*3),3),l=a(new Uint32Array(e*282),1);r.setAttribute("position",o),r.setAttribute("color",h),r.setIndex(l);let c=new pn({vertexColors:!0,side:xt,toneMapped:!1}),u=new qe(r,c);u.frustumCulled=!1,u.name="Catasta / scale figures",i.add(u);let f=new nt,d=new Te,g=new B,x=0,m=0,p=0,w=1,b=0,S,E,A,C,F,_;function y(L,V){let O=L*C;o.setXYZ(m,S+w*O+b*C*V*x,E+C*V,A+b*O-w*C*V*x),h.setXYZ(m++,d.r,d.g,d.b)}function R(L,V,O){l.array[p++]=L,l.array[p++]=V,l.array[p++]=O}function I(L,V,O,q,J,te,he,Ce){let be=m;y(L,V),y(O,q),y(J,te),y(he,Ce),R(be,be+1,be+2),R(be,be+2,be+3)}function D(L,V,O,q,J,te=J){let he=O-L,Ce=q-V,be=1/rx(1e-6+he*he+Ce*Ce),De=Ce*be,W=-he*be;L+=W*J*.48,V-=De*J*.48,O-=W*te*.48,q+=De*te*.48,I(L-J*De,V-J*W,L+J*De,V+J*W,O+te*De,q+te*W,O-te*De,q-te*W)}function H(L,V,O,q){s.point(L,f,V,O,0,q)}function U(L,V,O,q,J,te,he,Ce,be,De,W){let K=W.identity,re=Yu(K*53+14),_e=Yu(K+378),fe=be===2,Ue=be===0,je=!!W.job||W.coat;C=he,S=V,E=O,A=q;let P=je?W.job==="barista"?1:5:(re>>>7)%dc.length;d.copy(Zu[P]).lerp(sx[P],Tt.value),f.set(w*he,0,-b*he,V,0,he,0,O,b*he,0,w*he,q,0,0,0,1),s.begin(L,V,O,q,Ue?Ce:g);let Qe=w*wn(J)+b*Hr(J),Le=1-Qe*Qe,oe=Qe*(1.36-.36*Qe*Qe),ve=je?7:_e%9,st=ve===0||ve===1||ve===4,Re=ve===3||ve===6,ke=De*(1.28+_e%7*.104)+K*4.57,ft=.5+.5*wn(ke*.83),lt=2*uc*te,T=wn(lt),v=Hr(lt),G=W.action==="coffee"||W.action==="food",$=W.action==="coffee",Q=G?Fs(0,wn(.68*ke))**4:0,Z=!G&&!je&&!Ue&&!fe&&_e%7===2,ue=fe?(W.step??.44)/he+.056:Ue?.968-.023*Hr(2*lt):.987,ee=Ue?.015*T:fe?0:.008*wn(ke*.77)+(_e%2?.018:-.017),Pe=je?.071+.06*ft:fe?_e%3===0?-.122+.055*ft:.044+.092*ft:Ue?.071:.017+.024*(ft-.45),ye=ee+oe*Pe+(Ue?.014*v:.009*wn(ke*.55)),ne=ue+.562+(Ue?0:.006*wn(ke)),de=ye+.022*oe,Ae=(.898+re%12*.018)*(_?1.14:1),we=Ae*(.101+.054*Le+(Re?.019:0)),ce=(st?.072:.092)*Ae+.019*Le,We=Ae*(.102+.023*Le),N=ne-.105,se=de+oe*(.018+(je?.017:0)+.019*Q),le=ne+.137-.031*Q-.028*Fo(Pe),Me=(ve===0?.063:.059)*Ae;D(de,ne-.044,se,le-.063,.024*Ae,.024*Ae);let ie=m;for(let xe=0;xe<12;xe++){let Ve=uc*2*xe/12,Mt=Hr(Ve);y(se+Me*(1+.23*Mt)*wn(Ve)+.011*Mt*oe,le+.099*Mt),xe>=2&&R(ie,ie+xe-1,ie+xe)}if(H(0,se,le+.023,.063),H(1,de,ne,.039),H(2,ye,N,we),H(3,ee,ue,.097),I(de-.026,ne+.03,de+.026,ne+.03,ye+we,N,ye-we,N),I(ye-we,N,ye+we,N,ee+ce,ue+.153,ee-ce,ue+.153),I(ee-ce,ue+.154,ee+ce,ue+.154,ee+We,ue-.046,ee-We,ue-.046),st&&!fe){let xe=ve!==4,Ve=ue-(xe?.63:.384),Mt=(xe?.286:.218)*(Ue?1+.26*Fo(oe*T):1),ut=ee-(Ue?.077*oe:.015*oe);I(ee-ce,ue+.158,ee+ce,ue+.158,ut+Mt,Ve+.046,ut-Mt,Ve+.046),I(ut-Mt,Ve+.046,ut+Mt,Ve+.046,ut+Mt*.71,Ve-.026,ut-Mt*.72,Ve-.026)}else if(!fe&&(Re||je)){let xe=je?.146:.179;I(ee-ce,ue+.17,ee+ce,ue+.17,ee+xe,ue-.23,ee-xe,ue-.21)}let j=fe&&W.step===.434&&Math.abs(O-.951)<.003,Ee=j?.413*he*(b*wn(J)-w*Hr(J)):0;function Ne(xe){o.setX(xe,o.getX(xe)+b*Ee),o.setZ(xe,o.getZ(xe)-w*Ee)}for(let xe=-1;xe<=1;xe+=2){let Ve=xe<0?4:10,Mt=xe*(.018+.054*Le),ut=ee+Mt,$r=ue+.015,Dt,tn,Tn,An;if(fe)Dt=ut+.405*oe+xe*(.02+.052*Le),tn=ue-.023+.021*xe,Tn=Dt+oe*(_e%3===0?.164:.045)+xe*(.086+.023*Le),An=.045,st&&(I(ut-.063,ue+.138,ut+.052,ue+.16,Dt+.117*oe,tn+.056,Dt+.018*oe,tn-.067),I(ut-.055,ue+.085,Dt+.078*oe,tn+.065,Dt-.003*oe,tn-.102,ut-.086,ue-.065));else if(Ue){let tt=xe*T,Et=Fs(0,xe*v),Gn=(W.stair?.329:.674)*Math.asin(tt)/uc-.093*Et+.118*tt*Et;Tn=xe*(.04+.059*Le)+oe*Gn,An=.043+.172*Et*Et+.008*tt*tt+(W.grade||0)*tt*.51,Dt=ut*.55+Tn*.45+oe*(.207*Et+.016),tn=(ue+An)*.496+.083*tt*Et}else Dt=ut+xe*.02+.022*oe,Tn=xe*(.078+.038*Le+re%7*.008)+oe*(_e%2?-.028:.039),tn=.49,An=.045;D(ut,$r,Dt,tn,.053*Ae,.032*Ae),D(Dt,tn,Tn,An,.033*Ae,.023*Ae);let er=Tn+oe*.111+xe*Le*.082;if(D(Tn,.022+An-.045,er,An-.021,.021,.017),j){for(let tt=m-8;tt<m;tt++)Ne(tt);Ne(m-11),Ne(m-10),st&&(Ne(m-18),Ne(m-17),Ne(m-15),Ne(m-14))}H(Ve,ut,$r,.052),H(Ve+1,Dt,tn,.032),H(Ve+2,Tn,An,.029);let tr=ye+xe*we*.86,Xt=tr+xe*(.05+.016*Le),ln=N-.296,at=Xt+xe*.032,ct=ln-.276;if(Ue){let tt=-T*xe;Xt+=oe*(tt*.168-.049),ln+=.042*tt*tt,at+=oe*(tt*.31+.044),ct+=.175*Fs(0,tt)+.059*Fo(tt)}else if(W.dog&&xe===1)Xt+=oe*.064,at+=oe*.29,ct+=.071;else if(je)Xt+=oe*.066,ln+=.012,at=Xt+oe*(.217+.103*ft)+.079*xe,ct=ln+.101*wn(ke+xe*1.65)+.018;else if(xe===1&&(G||Z))Xt=ye+oe*(.122+.119*Q)+.144*Le,ln+=.019+.121*Q,at=ye+oe*(.387-.234*Q)+Le*.135,ct=ln+(Z?.146:.018+.206*Q),$?(I(at-.041,ct-.049,at+.041,ct-.049,at+.056,ct+.069,at-.056,ct+.069),D(at-.06,ct+.07,at+.06,ct+.07,.012)):Z?D(at,ct-.028,at-.044*oe,ct+.102,.015):D(at-.053,ct+.023,at+.065,ct+.027,.034,.026);else if(fe||xe===(_e%2?1:-1)&&re%5!==0){let tt=fe&&xe===-1?.17*ft:.37*ft;Xt+=oe*(fe?.098:.05),at=Xt+oe*.24+xe*.115*Le,ct=ln-.142+tt}else xe<0&&_e%4===0&&(I(at-.082,ct-.063,at+.105,ct-.063,at+.116,ct-.318,at-.085,ct-.294),D(at-.056,ct-.09,at,ct,.011),D(at+.06,ct-.09,at,ct,.011));if(D(tr,N,Xt,ln,.038*Ae,.024*Ae),D(Xt,ln,at,ct,.024*Ae,.019*Ae),W.dog&&xe===1){let tt=1.24*oe+Le*.53,Et=.264+.022*wn(4*lt),Gn=Fo(oe)*.71+.29;D(at,ct,tt,Et+.026,.006),I(tt-.205*Gn,Et+.05,tt+.14*Gn,Et+.081,tt+.138*Gn,Et-.063,tt-.166*Gn,Et-.053);let nr=tt+.167*oe;D(nr,Et+.133,nr+.079*oe,Et+.022,.068,.064),D(nr-.025*oe,Et+.115,nr-.076*oe,Et+.231,.035,.003),D(tt-.166*oe,Et+.013,tt-.296*oe,Et+.147,.025,.012);for(let Kr of[-1,1])for(let M of[-1,1]){let z=tt+Kr*.131*Gn,X=.033+.069*Fs(0,M*Kr*Hr(lt*1.84));D(z,Et,z+M*.107*wn(lt*1.84)*Kr,X,.026,.019)}}H(Ve+3,tr,N,.038),H(Ve+4,Xt,ln,.025),H(Ve+5,at,ct,.022)}}return{start(L){s.reset(),m=p=0,L&&(x=L.isPerspectiveCamera?0:.41*Fs(0,1-L.matrixWorld.elements[5]/.57)**2,w=L.matrixWorld.elements[0],b=L.matrixWorld.elements[2],_=!L.isPerspectiveCamera&&L.top-L.bottom>55)},pose:U,end(){if(m>n||p>l.count)throw Error("Scale figure batch overflow");r.setDrawRange(0,p);for(let L of[o,h,l])L.clearUpdateRanges(),L.addUpdateRange(0,L===l?p:3*m),L.needsUpdate=!0;s.end()}}}var No=B,{sin:Ns,cos:pc,PI:Bo}=Math;function Ju(i,e,t,n){let r=new Ot,s=new Ot,a=new Ot;i.add(r),e.add(s),e.add(a);let o=new No,h=t.actors.map(([U,L,V,O,q,J,te],he)=>{let Ce=new No(U,V+.012,-L),be=new No(O,V+.012,-q),De=be.distanceTo(Ce);Co.has(he)&&(Ce.add(Co.get(he)),be.add(Co.get(he)));let W=!!te?.job||V>2&&J===1&&Math.abs(V/3.6576-Math.round(V/3.6576))<1e-5,K=J===2?gu(U,V,-L):null;return U===23.68&&L===8.29&&(Ce.x-=.14,te={...te,face:-.88,action:"coffee"}),{indoor:W,identity:he+36,dog:he%17===3&&V<.04&&J===0,a:Ce,b:be,l:De,speed:.79+he*31%49*.01,k:.887+.14*(he*11%23/22),mode:J,face:he*2.399,...K,...te}}),l=h.filter(U=>U.indoor).length,c=fc(r,h.length-l),u=fc(r,l,!0),f=[],d=new Te;function g(U,L,V,O,q){U.index&&(U=U.toNonIndexed()),U.translate(L,V,O),d.setHex(q);let J=[];for(let te=0;te<U.attributes.position.count;te++)J.push(...d.toArray());U.setAttribute("color",new $e(J,3)),f.push(U)}function x(U,L,V,...O){g(new mn(U,L,V),...O)}x(1.83,.4,4.38,0,.53,0,10333353),x(1.77,.29,4.11,0,.775,-.04,14278364),x(1.67,.55,2.34,0,1.127,-.21,2635839),x(1.65,.103,2.21,0,1.423,-.23,11847629);for(let U of[-1,1]){g(new mn(1.65,.05,.9).rotateX(.71*U),0,1.13,-.22+U*1.43,2703431),x(.054,.56,.096,U*.84,1.12,-.27,2633773);for(let L of[-1,1])g(new Ti(.327,.327,.215,12).rotateZ(Bo/2),U*.843,.325,L*1.43,2106152),g(new Ti(.195,.195,.016,10).rotateZ(Bo/2),U*.957,.325,L*1.43,10791332),x(.43,.145,.07,U*.61,.692,L*2.19,L>0?16774608:15945016)}let m=[],p=[16777215,2519930,14080219,5924713,11755608,3687505,15129293];for(let[U,L,V,O,q,J,te]of t.routes)for(let he=0;he<te;he++){let Ce=(U==="W Kingston Av"?27:U==="W Park Av"?14:0)+he*4.48+V*1.89+L*1.18;m.push({sign:L,length:O,center:q,points:J,phase:Ce})}let w=new In(Eo(f),new Nn({vertexColors:!0,roughness:.39,metalness:.18}),m.length);w.frustumCulled=!1,w.receiveShadow=!0,s.add(w);let b=document.createElement("canvas");b.width=b.height=128;let S=b.getContext("2d"),E=S.createRadialGradient(64,64,4,64,64,64);E.addColorStop(0,"white"),E.addColorStop(.44,"#ffffffaa"),E.addColorStop(1,"#ffffff00"),S.fillStyle=E,S.fillRect(0,0,128,128);let A=new Ln(b),C=new In(new an(3.35,6.79).rotateX(-Bo/2),new pn({color:1975090,transparent:!0,depthWrite:!1,opacity:.7,map:A}),m.length),F=new In(new an(3,6).rotateX(-Bo/2),new pn({color:16768946,map:A,transparent:!0,depthWrite:!1,blending:Gi}),m.length);C.frustumCulled=F.frustumCulled=!1,s.add(C,F);let _=new bt;m.forEach((U,L)=>w.setColorAt(L,d.setHex(p[L%7])));let y=new rt,R=new it(new Float32Array(144),3);y.setAttribute("position",R);let I=new qe(y,new pn({color:3949633,side:xt}));I.frustumCulled=!1,a.add(I);let D=new No;function H(U,L){if(r.visible){c.start(L),u.start(L);let V=0,O=0;for(let q of h){if(q.a.y>n.constant-.23||!e.visible&&q.a.y<-.012)continue;let J=q.face,te=U*q.speed/1.33+q.identity*.557;if(q.mode)D.copy(q.a);else{let Ce=(U*q.speed/q.l+q.identity*.761)%2,be=Ce<1;if(D.lerpVectors(q.a,q.b,be?Ce:2-Ce),o.subVectors(q.b,q.a).multiplyScalar((be?1:-1)/q.l),J=Math.atan2(o.x,o.z),q.stair){let[De,W,K,re]=q.stair,_e=W/(re-1),Ue=(q.l*(be?Ce:2-Ce)-De)/_e+.5;if(D.y+=K/re*It.clamp(Ue,0,re),D.y>n.constant-.23)continue;te=(be?1:-1)*(Ue-.5)*.5,q.grade=Ue>.1&&Ue<re-.1?(be?1:-1)*K/re:0}}(q.indoor?u:c).pose(q.indoor?O++:V++,D.x,D.y,D.z,J,te,q.k,o,q.mode,U,q)}c.end(),u.end()}if(s.visible&&e.visible){m.forEach(({sign:V,length:O,center:q,points:J,phase:te},he)=>{let Ce=It.euclideanModulo(q/O+(U-te)*V/54,1)*(J.length-1),be=Math.floor(Ce),De=J[be],W=J[be+1],K=Ce-be,re=J[Math.max(0,be-1)],_e=J[Math.min(J.length-1,be+2)],fe=Math.atan2(V*(_e[0]-re[0]),V*(re[1]-_e[1]));_.position.set(De[0]+(W[0]-De[0])*K,-.205,-De[1]-(W[1]-De[1])*K),_.rotation.y=fe,_.scale.set(1,1+he%3*.053,1),_.updateMatrix(),w.setMatrixAt(he,_.matrix),_.position.y=-.179,_.updateMatrix(),C.setMatrixAt(he,_.matrix),_.translateZ(3.92),_.updateMatrix(),F.setMatrixAt(he,_.matrix)});for(let V of[w,C,F])V.instanceMatrix.needsUpdate=!0;F.material.opacity=.54*Tt.value,F.visible=Tt.value>.02}if(a.visible&&e.visible){I.visible=Tt.value<.86&&n.constant>29;for(let V=0;V<8;V++){let O=U*.118-V*.069,q=pc(O)*(43+V*.7),J=Ns(O)*32+V*.61,te=32+1.54*Ns(1.68*O+V),he=.24*Ns(U*7.15+V*3.7);for(let Ce=0;Ce<2;Ce++){let be=V*6+3*Ce,De=Ce?1:-1;R.setXYZ(be,q,te,J),R.setXYZ(be+1,q+.47*De*pc(O),te+he,J+.47*De*Ns(O)),R.setXYZ(be+2,q+.21*Ns(O),te,J-.21*pc(O))}}R.needsUpdate=!0}}return{pedestrians:r,traffic:s,sky:a,update:H}}var mc=B,ax={ParkGrass:"grass",Parking:"road",Mulch:"grass",Court:"stone",Platform:"stone",Walk:"stone",BrickBase:"brick",Asphalt:"road",Meadow:"grass",Sedum:"grass",Tile:"marble",Quartz:"stone",Tread:"stone",Paving:"stone",Oak:"wood",Ash:"wood",Terrace:"stone",Deck:"wood",Clay:"brick"},ox=new Set(["KingGo","KingStop","StoreRed","StoreGreen","ShopGlass","Mint","Sand","CarBody","Crossing","Parking","Yard","Hedge","Signal","Beacon","Mulch","Bench","ParkGrass","Granite","SignalGo","SignalStop","Sage","Linen","Putty","BrickBase","Flashing","Front","Walk","Shake","Charcoal","Pewter","Meadow","Asphalt","Paint","Stripe","Buff","Stone","Clay","Shadow","Sash","Slate","Eave","Fascia","Night","Bronze","Paving","StreetPole","StreetLight","StreetBed"]),lx=new Set(["VanSage","VanHoney","VanSpice","Chrome","Aluminum","Flashing","Brass","Enamel","Pearl","Shade","Support","Coping","Bridge","Screen","RailFrame","Balustrade","Mandarin","Lagoon","Reef","Door","Reveal","Steel"]),gc={Ribbon:3.65,Lantern:5.25,SignalGo:.38,SignalStop:.38,Service:3.8,StreetLight:6.5,Lights:4.6,Lightbar:4.2,Glass:.043,Frost:.082,Opal:3.3,Reading:2.8,LampShade:.55,StairLight:1.5,Night:.29,Reef:.025,Mandarin:.038,Balustrade:.036,Screen:.036,RailFrame:.036};function Ku(i,e){let t=i==="Glass"||i==="Frost",n=lx.has(i),r=new Nn({color:"#"+e,side:xt,flatShading:!0,roughness:t?.135:i==="Enamel"?.376:n?.431:.81,metalness:t?.17:i==="Enamel"?.24:n?.18:.015});t&&(r.transparent=!0,r.depthWrite=!1,r.opacity=i==="Glass"?.257:.367,r.forceSinglePass=!0,r.envMapIntensity=1.88),r.name=i,r.userData.finish=ax[i],gc[i]&&(r.emissive.setHex(i==="SignalGo"?8051336:i==="SignalStop"?15554369:i==="Glass"?16762248:16761984),r.emissiveIntensity=0);let s=["Shake","Charcoal","Pewter"].includes(i),a=["Putty","Linen","Sage","Mint","Sand"].includes(i);return(s||a||i==="Deck"||i==="Enamel"||i==="Court"||i==="Tile"||i==="Paving")&&(r.customProgramCacheKey=()=>i,r.onBeforeCompile=o=>{let h=s||a||i==="Deck"?`
     vec3 nC=normal*mat3(viewMatrix);
     vec2 uvC=${s?"vec2(dot(placeC.xz,normalize(vec2(.001,0.)+vec2(nC.z,-nC.x))),placeC.y/max(.18,length(nC.xz)))/vec2(.47,.18)":a?"vec2(0.,placeC.y/.161)":"placeC.xz/vec2(2.83,.146)"};
     vec2 wd=max(vec2(.0001),fwidth(uvC));
     uvC.x+=mod(floor(uvC.y),${s?"2.)*.5":"3.)*.333"};
     vec2 groove=(1.-smoothstep(vec2(.001,.008),vec2(.008,.021)+wd,abs(fract(uvC+.5)-.5)))*(1.-smoothstep(.048,.62,wd));
     float tone=fract(sin(dot(floor(uvC),vec2(47.93,68.17)))*1587.52)-.5;
     diffuseColor.rgb*=1.+${a?"(1.-abs(nC.y))*(-.245*groove.y+(.5-fract(uvC.y))*.071*(1.-smoothstep(.1,.55,wd.y)))":s?"-.25*max(groove.x,groove.y)+tone*.13*(1.-smoothstep(.15,.79,wd.y))":"abs(nC.y)*(-.25*max(groove.x,groove.y)+tone*.089*(1.-smoothstep(.15,.79,wd.y)))"};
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
   `;o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 placeC=cameraPosition-vViewPosition*mat3(viewMatrix);
`+h)}),du(i,r),r}async function cx(i,e,t){let n=Uint8Array.fromBase64?Uint8Array.fromBase64(i.packed):Uint8Array.from(atob(i.packed),o=>o.charCodeAt(0)),r=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),s=new Int32Array(await new Response(r).arrayBuffer()),a=0;for(let[o,h,l,c]of i.parts){let u=s.subarray(a,a+l*3);a+=l*3;let f=s.subarray(a,a+c);a+=c;for(let m=3;m<u.length;m++)u[m]+=u[m-3];for(let m=1;m<c;m++)f[m]+=f[m-1];let d=new rt;if(d.setAttribute("position",new $e(Float32Array.from(u,m=>m*.001),3)),o==="Lightbar"){let m=[],p=d.attributes.position;for(let w=0;w<c;w+=3){let b=p.getY(f[w])%3.6576;(b<2.078||b>2.11)&&m.push(f[w],f[w+1],f[w+2])}d.setIndex(m)}else d.setIndex(new it(new Uint32Array(f),1));d.computeVertexNormals();let g=Ku(o,h),x=new qe(d,g);o==="Screen"&&hu(x,i.screenUV),x.name=o,x.receiveShadow=!0,x.castShadow=o!=="Screen"&&!g.transparent&&!["Meadow","Paint","Stripe","Lights","Lightbar","Asphalt","Paving","Tile"].includes(o),(ox.has(o)?t:e).add(x)}delete i.packed}function $u(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"white"),n.addColorStop(.38,"#ffffff99"),n.addColorStop(1,"#ffffff00"),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new pn({map:new Ln(e),color:16759409,transparent:!0,depthWrite:!1,blending:Gi}),s=new In(new an(2,2).rotateX(-Math.PI/2),r,i.length),a=new bt;return i.forEach(([o,h,l,c,u],f)=>{a.position.set(o,l+.021,-h),a.scale.set(c,1,c),a.updateMatrix(),s.setMatrixAt(f,a.matrix)}),s.name="Pools of light",s}async function hx(){let{courtSpill:i,bounceField:e}=window;if(!i||!e)return null;delete window.courtSpill;let[t,n,r]=e[3],s=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),l=>l.charCodeAt(0)),a=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip")),o=new Uint8Array(await new Response(a).arrayBuffer());if(o.length!==t*n*r)throw Error("Facade illumination grid mismatch");for(let l=0;l<o.length;l+=t)for(let c=l+1;c<l+t;c++)o[c]+=o[c-1];let h=new ti(o,t,n,r);return h.format=Fr,h.minFilter=h.magFilter=Pt,h.unpackAlignment=1,h.needsUpdate=!0,h}function ux(i,e){e&&i.traverse(t=>{let n=t.material;if(!n?.isMeshLambertMaterial)return;let r=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-court-foliage-"+t.name,n.onBeforeCompile=(a,o)=>{r.call(n,a,o),a.uniforms.sunVec&&(a.uniforms.gardenField={value:e},a.fragmentShader=`uniform highp sampler3D gardenField;
`+a.fragmentShader.replace("#include <opaque_fragment>",`
     if(night>.001){
       float lampPower=texture(gardenField,(garden-vec3(-33.,-1.6,-33.))/(.515*vec3(129.,68.,129.))).r;
       outgoingLight+=diffuseColor.rgb*vec3(1.73,1.25,.69)*lampPower*lampPower*night;
     }
     #include <opaque_fragment>`))}})}async function ju(i){Ru();let e=new To({canvas:i,antialias:!1,alpha:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Ra,e.shadowMap.autoUpdate=!1,e.localClippingEnabled=!0,e.toneMapping=Ba;let t=new sn,n=new Ot,r=new Ot,s=new Ot,a=new Ot,o=Du(e),h=new rn(new mc(0,-1,0),40),l=new Dn(-40,40,32,-32,.5,1150),c=new Zt(44,1,.16,1150),u=await hx(),f=await Cu(e,t,"s");t.fog=new _s(14607589,630,758);let d=new Rr(16772567,2.34),g=new ws(14215679,14929072,1.38),x=new Rr(15595519,.23);d.target.position.set(0,8,0),d.castShadow=!0,x.position.set(-40,58,-35);let m=d.shadow.camera;Object.assign(m,{left:-87,right:87,top:87,bottom:-87,near:.5,far:710}),m.updateProjectionMatrix();let p=matchMedia("(pointer:coarse)").matches,w=Math.min(e.capabilities.maxTextureSize,p?2048:4096);d.shadow.mapSize.set(w,w),d.shadow.normalBias=.011,d.shadow.bias=-21e-6*4096/w,t.add(d,d.target,g,x,n,r),r.add(s),n.add(a);let b=window.catasta;delete window.catasta,await cx(b,n,r),mu(n),Xu(s,$i,b.trees.map(([U,L,V,O,q])=>[U,-.036,-L,V,O,q])),hc(a,b.gardens),ux(a,u),hc(s,b.yards);let S=Ju(n,r,b,h),E=$u(b.lanterns.filter(U=>U[2]>=0)),A=$u(b.lanterns.filter(U=>U[2]<0));n.add(E),r.add(A);let C=[],F=[];for(let U of[S.pedestrians,S.traffic,S.sky])U.traverse(L=>{o&&L.layers.set(1)});for(let U of[d,g,x])U.layers.enable(1);t.traverse(U=>{if(U.isMesh&&/^(King|Signal)(Go|Stop)$/.test(U.material.name)){let L=U.material.name.endsWith("Go");U.material.emissive.setHex(L?5177255:16725012),U.castShadow=!1,F.push([U.material,U.material.name.startsWith("King"),L]),o&&U.layers.set(1)}else U.isMesh&&gc[U.material.name]&&C.push(U.material);U.userData.wind&&o&&U.layers.set(1)}),n.traverse(U=>{U.isMesh&&!U.material.isShaderMaterial&&(U.material.clippingPlanes=[h],U.material.clipShadows=!0)});let _=new qe(new mn(62.33,.68,60.22),Ku("Base","dfdfda"));_.position.y=-.392,t.add(_);function y(U){Iu(U,d,g,x,e),d.position.applyAxisAngle(new mc(0,1,0),-.51),d.position.lerp(new mc(-106,279,-173),It.smoothstep(U,18.93,20.32)),_n.value.copy(d.position).normalize();let L=Tt.value;t.fog.color.setHex(14213087).lerp(new Te(1055026),L),f.set(U,L,d,g,x);for(let V of C)V.emissiveIntensity=gc[V.name]*(L+(V.name==="Ribbon"?.032:V.name==="Lantern"?.068:V.name==="Lights"?.19:V.name==="Lightbar"?.15:["Service","Reading","Opal","LampShade","StairLight"].includes(V.name)?.095:.008));E.material.opacity=.091*L,g.intensity*=.84+.32*L,x.intensity*=.84,e.toneMappingExposure*=.95+.103*L,A.material.opacity=.286*L,document.body.classList.toggle("night",L>.46)}function R(){let U=i.clientWidth,L=i.clientHeight;e.setPixelRatio(Math.min(p?1.62:2,Math.max(1.2,devicePixelRatio),Math.sqrt((p?15e5:269e4)/(U*L)))),e.setSize(U,L,!1)}function I(U){h.constant=U,_u(U),e.shadowMap.needsUpdate=!0}function D(U,L,V,O,q){let{x:J,y:te,z:he,a:Ce,e:be,s:De,lens:W}=U,K=1/((1-W)/568+W/16),re=W>1e-4?c:l,_e=De*.5,fe=i.clientWidth/i.clientHeight;if(re.position.set(Math.sin(Ce)*Math.cos(be),Math.sin(be),Math.cos(Ce)*Math.cos(be)).multiplyScalar(K),re.position.x+=J,re.position.y+=te,re.position.z+=he,re.lookAt(J,te,he),Object.assign(re,{left:-_e*fe,right:_e*fe,top:_e,bottom:-_e}),re===c){let je=c.near/K;c.projectionMatrix.makePerspective(c.left*je,c.right*je,_e*je,-_e*je,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}else l.updateProjectionMatrix();t.fog.near=K+58,t.fog.far=K+205,re.updateMatrixWorld(),$i.value=q,H(re),S.update(L,re);let Ue=(L+4)%54;for(let[je,P,Qe]of F){let Le=P?Ue>26&&Ue<50:Ue<23;je.emissiveIntensity=Qe===Le?1.75+1.75*Tt.value:.001}return o?o(t,re,V||e.shadowMap.needsUpdate,O,d):e.render(t,re),re}f.connect(n),n.traverse(U=>{let L=U.material;if(!L?.isMeshStandardMaterial||L.transparent||L.userData.roomLight)return;L.userData.roomLight=!0;let V=["Enamel","Shade","Coping","Support","Bridge","Screen","RailFrame","Balustrade","Aluminum","Terrace","Roof","Mandarin","Lagoon","Door","StairLight","Tread","Edge","Steel"].includes(L.name),O=L.onBeforeCompile,q=L.customProgramCacheKey();L.customProgramCacheKey=()=>q+"-court5-"+!!V,L.onBeforeCompile=(J,te)=>{O.call(L,J,te),L.userData.finish==="marble"&&fu(J),J.uniforms.bounceGrid&&(u&&(J.uniforms.wallIrradiance={value:u},J.fragmentShader=`uniform highp sampler3D wallIrradiance;
`+J.fragmentShader),J.fragmentShader=J.fragmentShader.replace("mix(.24,1.,smoothstep(.15,4.,bounceCut","mix(.24+.71*nightLight,1.,smoothstep(.15,4.,bounceCut").replace("vec3 wax=vec3(1.,.63,.335)*bounceLamp*energy.a*(.34+.66*nightLight);",`
     vec3 faceN=normal*mat3(viewMatrix);
     reflectedLight.directSpecular*=1.-.83*nightLight;
     float wallEnergy=${u?"texture(wallIrradiance,(wPos+.16*faceN-bounceLo)*bounceInv).r":"energy.a"};
     float curLight=${V?"wallEnergy*wallEnergy":"max(energy.a*energy.a,wallEnergy*wallEnergy*.83)"};
     vec3 copper=mix(vec3(1.,.70,.495),vec3(1.,.54,.26),smoothstep(.04,.78,curLight));
     vec3 wax=copper*curLight*(.058+.134*phaseLight+.97*nightLight)*(.98+.21*faceN.y);
     wax+=vec3(.021,.025,.033)*nightLight;`))}});let H=uu(n.getObjectByName("Screen"),o);return R(),y(10.95),o&&await xu(e,t,l),{resize:R,light:y,section:I,draw:D,actors:S,context:r,grounds:s,beds:a,beams:Po,shadows(){e.shadowMap.needsUpdate=!0}}}var me=i=>document.getElementById(i),ci=me("stage"),Qi=document.body;var dx={back:"M20 12H4m7-7-7 7 7 7",next:"M4 12h16m-7-7 7 7-7 7",tree:"M7 21v-6m-4 3h8M4 15a4 4 0 0 1-.5-7.6 4.5 4.5 0 1 1 8.8 0A4 4 0 0 1 11 15m4-10a4 4 0 0 1 4.5 4A4 4 0 0 1 18 16m-1 0v5m-3 0h7",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",full:"M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5",close:"M5 5l14 14M5 19 19 5",sun:"M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Zm-3-12v6m-3-3h6",play:"M7 4v16l12-8z",pause:"M8 5v14m8 0V5",pan:"M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4",minus:"M4 12h16",plus:"M4 12h16M12 4v16",cube:"M12 2 3 7v10l9 5 9-5V7L12 2Zm0 20V12l9-5M3 7l9 5",layers:"M12 3 1 9l11 6 11-6L12 3ZM2 13l10 5 10-5M2 17l10 5 10-5",pin:"M19 10c0 4-7 11-7 11s-7-7-7-11a7 7 0 0 1 14 0ZM14.5 10a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9.5 9a2.5 2.5 0 1 1 4 2c-1.5 1-1.5 1.7-1.5 3M12 17h.01"};function Xo(i){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+dx[i]+'"'+(i==="play"?' fill="currentColor"':"")+"/></svg>"}document.querySelectorAll("[data-icon]").forEach(i=>{i.insertAdjacentHTML("afterbegin",Xo(i.dataset.icon)),i.textContent||(i.title=i.ariaLabel||"")});var zs=[["South End entrance","White metal wraps the end of the residential wing. The open corner beneath it leads from the sidewalk to the plaza.",[6.82,13.9,30.3],[10.2,10.8,25,.87,-.094,30,1]],["Community court","Food trucks line the raised concrete court. Broad steps lead down to the coffee counter, shared tables and shaded seats below.",[14,1,14],[18.6,2.12,14.72,.62,.432,19.74,.74]],["Garden terraces","The broad landings give neighbors room to pause. Trees and low planting soften the edges between the shared decks and private windows.",[25.5,23,-8],[21,22,-3,.23,.38,18,.8]],["Open galleries","Pink perforated steel panels trace the stairs and pale walkways. Turquoise and red doors open onto the galleries above the gardens.",[-12,25,8],[-13.5,24,7,1.25,.39,19,.66]]],fx=[[5.29503,6.24494,15.91141,.68462,-.28672,17.4,1],[14.26624,2.62046,4.62239,.14658,-.0513,16.4,1],[19.94677,22.39087,-16.89308,.53307,.08254,16.5,1],[-10.02221,26.87652,4.48501,-.01174,.02209,16.7,1]],px=["entrance","court","terrace","gallery"],qr=!1,ks=([i,e,t,n,r,s,a])=>({x:i,y:e,z:t,a:n,e:r,s,lens:a}),rd=()=>Math.max(1,1.29*innerHeight/innerWidth),Jr=()=>ks([0,13.1,0,.665,.478,70.8*rd(),0]),_c=i=>{if(qr){let r=ks(fx[i]);return r.s*=Math.min(1.27,Math.max(1,innerHeight/innerWidth*.91)),r}let e=ks(zs[i][3]),t=innerHeight/innerWidth,n=i===1&&t>1.35;if(e.s*=Math.max(1,Math.min(n?2.08:1.47,(n?.902:.83)*t)),innerWidth<=720&&(e.y-=e.s*.057),n&&(e.x+=1.69,e.z-=.89,e.lens=.64),t>1.35&&i===3){let r=Math.min(1,(t-1.35)*1.53);e.x+=1.36*r,e.z-=4.1*r,e.s*=1+.18*r}return e},vc=3.6576,Ho=matchMedia("(prefers-reduced-motion: reduce)").matches,pt=Jr(),At={...pt},ui,on,Wt=!0,Wo=!1,Wr=!1,zo=!0,Vn=-1,Yr=4,Qu=0,ed=0,Bs=0,hi=null,td=10.95,Ii=!1,ji=new Map,Mc=(i,e,t)=>me(i).setAttribute("aria-"+e,String(t)),xc=new B;function Zr(i){for(let[e,t]of[["places","moments"],["sceneMenu","sceneButton"],["help","info"]])me(e).hidden=i!==e,Mc(t,"expanded",i===e);Qi.classList.toggle("menu-open",!!i),Qi.classList.toggle("panel-open",!me("cut").hidden||i==="help")}function fi(i,e){Mc(i,"pressed",e)}function Sc(i){Wo=i,fi("play",i),me("play").innerHTML=Xo(i?"pause":"play"),me("play").title=i?"Stop orbit":"Auto orbit"}function yc(){ui=null,Sc(!1),At={...pt},Wt=!0,Bs=performance.now()+155}function di(i){Sc(!1);let e=Math.atan2(Math.sin(i.a-pt.a),Math.cos(i.a-pt.a));i.a=pt.a+e,At=i,ui=Ho?null:{start:performance.now(),from:{...pt}},ui||(pt={...At}),Wt=!0}function bc(i){qr=!1,fi("near",!1),me("near").textContent="Closer look",Vn=i,Qi.classList.toggle("focused",i>=0),me("detail").hidden=i<0,me("project").innerHTML=Xo("back")+(i<0?"Projects":"Overview"),!(i<0)&&(me("counter").textContent="0"+(i+1)+" / 04",me("name").textContent=zs[i][0],me("story").textContent=zs[i][1])}function Xr(){bc(-1),Os(!1),Zr(null),Wr=!1,fi("pan",!1),Qi.classList.remove("pan"),di(Jr())}function ko(i){Os(!1),Zr(null),bc(i),di(_c(i))}function mx(i){me("pins").hidden=!zo||Vn>=0||!me("cut").hidden||pt.s<30||pt.lens>.09,!me("pins").hidden&&zs.forEach((e,t)=>{xc.fromArray(e[2]).project(i);let n=(.5+xc.x*.5)*innerWidth,r=(.5-xc.y*.5)*innerHeight,s=me("spot"+t);s.hidden=n<18||r<76||n>innerWidth-18||r>innerHeight-(innerWidth<=720?115:78),s.style.transform="translate(-50%,-50%) translate("+n.toFixed(1)+"px,"+r.toFixed(1)+"px)"})}function Vo(i){on.light(i),Wt=!0;let e=Math.round(i*60),t=Math.floor(e/60);me("time").textContent=(t%12||12)+":"+String(e%60).padStart(2,"0")+(t>=12?" PM":" AM"),me("night").innerHTML=Xo(i>18.93?"sun":"moon")+(i>18.93?"Day":"Night"),me("sun").value=i}function Go(i){i=It.clamp(i,.1,30.4),me("height").value=i,Yr=Math.min(7,Math.floor(i/vc)),me("level").textContent=i>29.27?"Roof":"Floor "+(Yr+1),me("metres").textContent=i.toFixed(1)+" m",on.section(i),Wt=!0}function Os(i){me("cut").hidden=!i,Mc("section","expanded",i),Zr(null),i?((Vn>=0||At.lens>.01)&&(bc(-1),di(Jr())),Go(+me("height").value)):(on.section(40),Wt=!0,Ii&&di(Jr()),Ii=!1,fi("plan",!1))}function Oo(i){let e=At.s;yc(),At.s=It.clamp(e*i,4,Math.max(161,rd()*107))}function nd(i,e){let t=pt.s/innerHeight;At.x+=(-i*Math.cos(pt.a)-e*Math.sin(pt.a)*Math.sin(pt.e))*t,At.z+=(i*Math.sin(pt.a)-e*Math.cos(pt.a)*Math.sin(pt.e))*t,At.y+=e*t*Math.cos(pt.e);for(let n of["x","y","z"])At[n]=It.clamp(At[n],n==="y"?-14:-98,n==="y"?65:98)}function id(i,e){At.a-=i*.0056,At.e=It.clamp(At.e+e*.0042,At.lens>.1?-.43:.092,1.569),Ii=!1,fi("plan",!1)}function gx(){zs.forEach(([i],e)=>{for(let t of["pins","places"]){let n=document.createElement("button");n.setAttribute("aria-label","Explore "+i),n.onclick=()=>ko(e),t==="pins"?(n.className="pin",n.id="spot"+e,n.textContent="0"+(e+1),n.title=i):n.innerHTML="<b>0"+(e+1)+"</b>"+i,me(t).appendChild(n)}});for(let[i,e]of[["sceneButton","sceneMenu"],["moments","places"],["info","help"]])me(i).onclick=()=>Zr(me(e).hidden?e:null);me("neighborhood").onclick=()=>{me("context").checked||me("context").click(),Xr();let i=innerHeight/innerWidth;di(ks(i>1.22?[27,7,24,.64,.7,Math.max(158,88*i),0]:[32,6.7,24,.53,.67,148,0]))},me("project").onclick=i=>{Vn>=0&&(i.preventDefault(),Xr())},me("near").onclick=()=>{Vn<0||(qr=!qr,fi("near",qr),me("near").textContent=qr?"Wider view":"Closer look",di(_c(Vn)))},me("prev").onclick=()=>ko((Vn+3)%4),me("next").onclick=()=>ko((Vn+1)%4),me("leave").onclick=me("overview").onclick=me("home").onclick=Xr,me("play").onclick=()=>{ui=null,At={...pt},Sc(!Wo)},me("pan").onclick=()=>{Wr=!Wr,fi("pan",Wr),Qi.classList.toggle("pan",Wr)},me("minus").onclick=()=>Oo(1.23),me("plus").onclick=()=>Oo(.812),me("markers").onclick=()=>{zo=!zo,fi("markers",zo),Wt=!0},me("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},document.fullscreenEnabled||(me("full").hidden=!0),me("section").onclick=()=>Os(me("cut").hidden),me("uncut").onclick=()=>Os(!1),me("plan").onclick=()=>{Ii=!Ii,fi("plan",Ii),di(Ii?ks([0,13,0,0,1.57068,Math.max(76,70*innerHeight/innerWidth),0]):Jr())},me("height").oninput=i=>{Go(+i.target.value),Bs=performance.now()+155},me("lower").onclick=()=>Go(Math.max(0,Yr-1)*vc+1.9),me("raise").onclick=()=>Go(Math.min(7,Yr+1)*vc+1.9),me("sheet").onclick=()=>{me("caption").textContent="Catasta  /  Floor "+(Yr+1),me("paper").src="../drawings/catasta-"+(7+Yr)+".webp",me("drawing").showModal()},me("dismiss").onclick=()=>me("drawing").close(),me("sun").oninput=i=>{hi=null,Vo(+i.target.value),Bs=performance.now()+190},me("night").onclick=()=>{let i=+me("sun").value;i<18.94&&(td=i),hi={from:i,to:i>18.93?td:20.85,start:performance.now()}},me("animate").checked=!Ho,me("breeze").checked=!Ho;for(let[i,e]of Object.entries({context:on.context,trees:on.grounds,garden:on.beds,people:on.actors.pedestrians,traffic:on.actors.traffic,birds:on.actors.sky}))me(i).onchange=t=>{e.visible=t.target.checked,on.shadows(),Wt=!0};me("rays").onchange=i=>{on.beams.value=+i.target.checked,Wt=!0},me("indirect").addEventListener("change",()=>Wt=!0),ci.oncontextmenu=i=>i.preventDefault(),ci.onpointerdown=i=>{Zr(null),yc(),ci.setPointerCapture(i.pointerId),ji.set(i.pointerId,[i.clientX,i.clientY])},ci.onpointermove=i=>{let e=ji.get(i.pointerId);if(!e)return;let t=i.clientX-e[0],n=i.clientY-e[1];if(ji.size===2){let r=[...ji.values()].find(s=>s!==e);At.s=It.clamp(At.s*Math.hypot(r[0]-e[0],r[1]-e[1])/Math.max(1,Math.hypot(r[0]-i.clientX,r[1]-i.clientY)),4,195),nd(t/2,n/2)}else Wr||i.shiftKey||i.buttons>1?nd(t,n):id(t,n);ji.set(i.pointerId,[i.clientX,i.clientY]),Bs=performance.now()+120},ci.onpointercancel=ci.onlostpointercapture=ci.onpointerup=i=>ji.delete(i.pointerId),ci.addEventListener("wheel",i=>{i.preventDefault(),Oo(Math.exp(It.clamp(i.deltaY,-190,190)*.0015))},{passive:!1}),window.addEventListener("keydown",i=>{me("drawing").open||i.target.tagName==="INPUT"&&i.key!=="Escape"||(i.key==="Home"?Xr():i.key==="Escape"?Qi.classList.contains("menu-open")?Zr(null):me("cut").hidden?Xr():Os(!1):i.key.startsWith("Arrow")?(i.preventDefault(),yc(),id(i.key==="ArrowRight"?25:i.key==="ArrowLeft"?-25:0,i.key==="ArrowUp"?25:i.key==="ArrowDown"?-25:0)):(i.key==="+"||i.key==="-")&&Oo(i.key==="+"?.85:1.18))}),window.addEventListener("resize",()=>{on.resize(),Vn>=0?di(_c(Vn)):Ii||di(Jr()),Wt=!0})}async function xx(){on=await ju(ci),gx(),Vo(10.95);function i(){let[r,...s]=location.hash.slice(1).split("-"),a=px.indexOf(r);a<0&&r!=="axon"||(hi=null,Vo(s.includes("night")?20.85:10.95),Xr(),a>=0&&(ko(a),s.includes("close")&&me("near").click()),ui=null,pt={...At},Wt=!0)}i(),window.addEventListener("hashchange",i);let e=0,t=!1;function n(r){if(requestAnimationFrame(n),document.hidden||r-e<11.16)return;let s=Math.min(.06,(r-e)/1e3);if(e=r,Wo&&(At.a=pt.a+=s*.092),hi){let c=Ho?1:Math.min(1,(r-hi.start)/1080);Vo(It.lerp(hi.from,hi.to,c*c*(3-2*c))),c===1&&(hi=null)}let a=Wo||hi!==null||Bs>r;if(ui){let c=Math.min(1,(r-ui.start)/1130);for(let u in pt)pt[u]=It.lerp(ui.from[u],At[u],c*c*(3-2*c));c===1&&(ui=null),a=!0}else for(let c in pt){let u=At[c]-pt[c];u&&(pt[c]+=Math.abs(u)<1e-4?u:u*(ji.size?.74:.34),a=!0)}let o=me("animate").checked,h=me("breeze").checked;if(o&&(Qu+=s),h&&(ed+=s),Wt=Wt||a||t,!o&&!h&&!Wt)return;let l=on.draw(pt,Qu,Wt,a,ed);Wt&&mx(l),Wt=!1,t=a}n(performance.now()),me("intro").hidden=!0,Qi.dataset.ready="yes"}xx().catch(i=>{console.error(i),me("status").textContent="The 3D view could not start. Enable WebGL 2 or open the drawings below."});})();

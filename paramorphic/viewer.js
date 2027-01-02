(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Sn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uh=0,kc=1,fh=2;var zc=1,Fo=2,Bn=3,Yn=0,Qt=1,dt=2,ei=0,Pi=1,Vc=2,Gc=3,Hc=4,dh=5,gi=100,ph=101,mh=102,gh=103,vh=104,xh=200,Ah=201,yh=202,Mh=203,po=204,mo=205,wh=206,Eh=207,Sh=208,bh=209,Th=210,_h=211,Ch=212,Rh=213,Ph=214,Lo=0,Oo=1,No=2,Di=3,ko=4,zo=5,Vo=6,Go=7,Ho=0,Dh=1,Ih=2,ti=0,Bh=1,Uh=2,Fh=3,Qo=4,Lh=5,Oh=6,Nh=7;var Qc=300,Li=301,Oi=302,Ps=303,Wo=304,Rr=306,wn=1e3,mi=1001,go=1002,kt=1003,kh=1004;var Pr=1005;var Ft=1006,Xo=1007;var dn=1008;var tn=1009,Wc=1010,Xc=1011,Ds=1012,Yo=1013,Ai=1014,nn=1015,yi=1016,Jo=1017,Zo=1018,Is=1020,Yc=35902,Jc=35899,Zc=1021,jc=1022,Pt=1023,vs=1026,Bs=1027,jo=1028,Ko=1029,Dr=1030,qo=1031;var $o=1033,Ir=33776,Br=33777,Ur=33778,Fr=33779,ea=35840,ta=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37808,ca=37809,la=37810,ha=37811,ua=37812,fa=37813,da=37814,pa=37815,ma=37816,ga=37817,va=37818,xa=37819,Aa=37820,ya=37821,Ma=36492,wa=36494,Ea=36495,Sa=36283,ba=36284,Ta=36285,_a=36286;var lr=2300,vo=2301,uo=2302,Dc=2400,Ic=2401,Bc=2402;var zh=3200,Ca=3201;var Ra=0,Vh=1,Tn="",Et="srgb",Jn="srgb-linear",hr="linear",ft="srgb";var Ri=7680;var Uc=519,Gh=512,Hh=513,Qh=514,Kc=515,Wh=516,Xh=517,Yh=518,Jh=519,Fc=35044,qc=35048;var $c="300 es",Mn=2e3,ur=2001;var Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gl=1234567,ar=Math.PI/180,xs=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function el(i,e){return(i%e+e)%e}function bf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tf(i,e,t){return i!==e?(t-i)/(e-i):0}function cr(i,e,t){return(1-t)*i+t*e}function _f(i,e,t,n){return cr(i,e,1-Math.exp(-t*n))}function Cf(i,e=1){return e-Math.abs(el(i,e*2)-e)}function Rf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Df(i,e){return i+Math.floor(Math.random()*(e-i+1))}function If(i,e){return i+Math.random()*(e-i)}function Bf(i){return i*(.5-Math.random())}function Uf(i){i!==void 0&&(Gl=i);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ff(i){return i*ar}function Lf(i){return i*xs}function Of(i){return(i&i-1)===0&&i!==0}function Nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),p=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ms(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ni={DEG2RAD:ar,RAD2DEG:xs,generateUUID:Us,clamp:tt,euclideanModulo:el,mapLinear:bf,inverseLerp:Tf,lerp:cr,damp:_f,pingpong:Cf,smoothstep:Rf,smootherstep:Pf,randInt:Df,randFloat:If,randFloatSpread:Bf,seededRandom:Uf,degToRad:Ff,radToDeg:Lf,isPowerOfTwo:Of,ceilPowerOfTwo:Nf,floorPowerOfTwo:kf,setQuaternionFromProperEuler:zf,normalize:Ht,denormalize:ms},ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(f!==y||c!==p||l!==d||h!==g){let m=1-a,u=c*p+l*d+h*g+f*y,_=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){let b=Math.sqrt(E),T=Math.atan2(b,u*_);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let M=a*_;if(c=c*m+p*M,l=l*m+d*M,h=h*m+g*M,f=f*m+y*M,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*d-l*p,e[t+1]=c*g+h*p+l*f-a*d,e[t+2]=l*g+h*d+a*p-c*f,e[t+3]=h*g-a*f-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),p=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*d*g,this._y=l*d*f-p*h*g,this._z=l*h*g+p*d*f,this._w=l*h*f-p*d*g;break;case"YXZ":this._x=p*h*f+l*d*g,this._y=l*d*f-p*h*g,this._z=l*h*g-p*d*f,this._w=l*h*f+p*d*g;break;case"ZXY":this._x=p*h*f-l*d*g,this._y=l*d*f+p*h*g,this._z=l*h*g+p*d*f,this._w=l*h*f-p*d*g;break;case"ZYX":this._x=p*h*f-l*d*g,this._y=l*d*f+p*h*g,this._z=l*h*g-p*d*f,this._w=l*h*f+p*d*g;break;case"YZX":this._x=p*h*f+l*d*g,this._y=l*d*f+p*h*g,this._z=l*h*g-p*d*f,this._w=l*h*f-p*d*g;break;case"XZY":this._x=p*h*f-l*d*g,this._y=l*d*f-p*h*g,this._z=l*h*g+p*d*f,this._w=l*h*f+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new B,Hl=new ln,Je=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],d=n[5],g=n[8],y=s[0],m=s[3],u=s[6],_=s[1],E=s[4],M=s[7],b=s[2],T=s[5],R=s[8];return r[0]=o*y+a*_+c*b,r[3]=o*m+a*E+c*T,r[6]=o*u+a*M+c*R,r[1]=l*y+h*_+f*b,r[4]=l*m+h*E+f*T,r[7]=l*u+h*M+f*R,r[2]=p*y+d*_+g*b,r[5]=p*m+d*E+g*T,r[8]=p*u+d*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,p=a*c-h*r,d=l*r-o*c,g=t*f+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=p*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lc.makeScale(e,t)),this}rotate(e){return this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lc=new Je;function tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){let i=As("canvas");return i.style.display="block",i}var Ql={};function ys(i){i in Ql||(Ql[i]=!0,console.warn(i))}function jh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wl=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){let i={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jn]:{primaries:e,whitePoint:n,transfer:hr,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var ot=Vf();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=As("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gf=0,Ms=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hc(s[o].image)):r.push(hc(s[o]))}else r=hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hf=0,uc=new B,zt=class i extends Rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=Ft,o=dn,a=Pt,c=tn,l=i.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Us(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Qc;zt.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],p=c[1],d=c[5],g=c[9],y=c[2],m=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,M=(d+1)/2,b=(u+1)/2,T=(h+p)/4,R=(f+y)/4,D=(g+m)/4;return E>M&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=R/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=D/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=R/r,s=D/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-y)/_,this.z=(p-h)/_,this.w=Math.acos((l+d+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends Rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new zt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(e.matrixWorld),this.union(Xr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),Yr.subVectors(this.max,er),ns.subVectors(e.a,er),is.subVectors(e.b,er),ss.subVectors(e.c,er),ci.subVectors(is,ns),li.subVectors(ss,is),bi.subVectors(ns,ss);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-bi.z,bi.y,ci.z,0,-ci.x,li.z,0,-li.x,bi.z,0,-bi.x,-ci.y,ci.x,0,-li.y,li.x,0,-bi.y,bi.x,0];return!fc(t,ns,is,ss,Yr)||(t=[1,0,0,0,1,0,0,0,1],!fc(t,ns,is,ss,Yr))?!1:(Jr.crossVectors(ci,li),t=[Jr.x,Jr.y,Jr.z],fc(t,ns,is,ss,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new B,new B,new B,new B,new B,new B,new B,new B],xn=new B,Xr=new Pn,ns=new B,is=new B,ss=new B,ci=new B,li=new B,bi=new B,er=new B,Yr=new B,Jr=new B,Ti=new B;function fc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=e.dot(Ti),l=t.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qf=new Pn,tr=new B,dc=new B,Dn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(dc)),this.expandByPoint(tr.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vn=new B,pc=new B,Zr=new B,hi=new B,mc=new B,jr=new B,gc=new B,ws=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pc.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zr),a=hi.dot(this.direction),c=-hi.dot(Zr),l=hi.lengthSq(),h=Math.abs(1-o*o),f,p,d,g;if(h>0)if(f=o*c-a,p=o*a-c,g=r*h,f>=0)if(p>=-g)if(p<=g){let y=1/h;f*=y,p*=y,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(pc).addScaledVector(Zr,p),d}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){mc.subVectors(t,e),jr.subVectors(n,e),gc.crossVectors(mc,jr);let o=this.direction.dot(gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let c=a*this.direction.dot(jr.crossVectors(hi,jr));if(c<0)return null;let l=a*this.direction.dot(mc.cross(hi));if(l<0||c+l>o)return null;let h=-a*hi.dot(gc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,p,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,p,d,g,y,m)}set(e,t,n,s,r,o,a,c,l,h,f,p,d,g,y,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=g,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*h,d=o*f,g=a*h,y=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=p-y*l,t[9]=-a*c,t[2]=y-p*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,d=c*f,g=l*h,y=l*f;t[0]=p+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,d=c*f,g=l*h,y=l*f;t[0]=p-y*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,d=o*f,g=a*h,y=a*f;t[0]=c*h,t[4]=g*l-d,t[8]=p*l+y,t[1]=c*f,t[5]=y*l+p,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=y-p*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+g,t[10]=p-y*f}else if(e.order==="XZY"){let p=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=p*f+y,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wf,e,Xf)}lookAt(e,t,n){let s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),ui.crossVectors(n,qt),ui.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),ui.crossVectors(n,qt)),ui.normalize(),Kr.crossVectors(qt,ui),s[0]=ui.x,s[4]=Kr.x,s[8]=qt.x,s[1]=ui.y,s[5]=Kr.y,s[9]=qt.y,s[2]=ui.z,s[6]=Kr.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],d=n[13],g=n[2],y=n[6],m=n[10],u=n[14],_=n[3],E=n[7],M=n[11],b=n[15],T=s[0],R=s[4],D=s[8],w=s[12],x=s[1],P=s[5],O=s[9],N=s[13],k=s[2],W=s[6],z=s[10],j=s[14],H=s[3],q=s[7],ue=s[11],fe=s[15];return r[0]=o*T+a*x+c*k+l*H,r[4]=o*R+a*P+c*W+l*q,r[8]=o*D+a*O+c*z+l*ue,r[12]=o*w+a*N+c*j+l*fe,r[1]=h*T+f*x+p*k+d*H,r[5]=h*R+f*P+p*W+d*q,r[9]=h*D+f*O+p*z+d*ue,r[13]=h*w+f*N+p*j+d*fe,r[2]=g*T+y*x+m*k+u*H,r[6]=g*R+y*P+m*W+u*q,r[10]=g*D+y*O+m*z+u*ue,r[14]=g*w+y*N+m*j+u*fe,r[3]=_*T+E*x+M*k+b*H,r[7]=_*R+E*P+M*W+b*q,r[11]=_*D+E*O+M*z+b*ue,r[15]=_*w+E*N+M*j+b*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],p=e[10],d=e[14],g=e[3],y=e[7],m=e[11],u=e[15];return g*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*d-n*c*d)+y*(+t*c*d-t*l*p+r*o*p-s*o*d+s*l*h-r*c*h)+m*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+u*(-s*a*h-t*c*f+t*a*p+s*o*f-n*o*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],p=e[10],d=e[11],g=e[12],y=e[13],m=e[14],u=e[15],_=f*m*l-y*p*l+y*c*d-a*m*d-f*c*u+a*p*u,E=g*p*l-h*m*l-g*c*d+o*m*d+h*c*u-o*p*u,M=h*y*l-g*f*l+g*a*d-o*y*d-h*a*u+o*f*u,b=g*f*c-h*y*c-g*a*p+o*y*p+h*a*m-o*f*m,T=t*_+n*E+s*M+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=_*R,e[1]=(y*p*r-f*m*r-y*s*d+n*m*d+f*s*u-n*p*u)*R,e[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*u+n*c*u)*R,e[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*d-n*c*d)*R,e[4]=E*R,e[5]=(h*m*r-g*p*r+g*s*d-t*m*d-h*s*u+t*p*u)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*u-t*c*u)*R,e[7]=(o*p*r-h*c*r+h*s*l-t*p*l-o*s*d+t*c*d)*R,e[8]=M*R,e[9]=(g*f*r-h*y*r-g*n*d+t*y*d+h*n*u-t*f*u)*R,e[10]=(o*y*r-g*a*r+g*n*l-t*y*l-o*n*u+t*a*u)*R,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*d-t*a*d)*R,e[12]=b*R,e[13]=(h*y*s-g*f*s+g*n*p-t*y*p-h*n*m+t*f*m)*R,e[14]=(g*a*s-o*y*s-g*n*c+t*y*c+o*n*m-t*a*m)*R,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*p+t*a*p)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,p=r*l,d=r*h,g=r*f,y=o*h,m=o*f,u=a*f,_=c*l,E=c*h,M=c*f,b=n.x,T=n.y,R=n.z;return s[0]=(1-(y+u))*b,s[1]=(d+M)*b,s[2]=(g-E)*b,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(p+u))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+E)*R,s[9]=(m-_)*R,s[10]=(1-(p+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let l=1/r,h=1/o,f=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Mn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===Mn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ur)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Mn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===Mn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===ur)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new B,An=new lt,Wf=new B(0,0,0),Xf=new B(1,1,1),ui=new B,Kr=new B,qt=new B,Yl=new lt,Jl=new ln,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yf=0,Zl=new B,os=new ln,Gn=new lt,qr=new B,nr=new B,Jf=new B,Zf=new ln,jl=new B(1,0,0),Kl=new B(0,1,0),ql=new B(0,0,1),$l={type:"added"},jf={type:"removed"},as={type:"childadded",child:null},vc={type:"childremoved",child:null},Rt=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new un,n=new ln,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Je}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis(Kl,e)}rotateZ(e){return this.rotateOnAxis(ql,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis(Kl,e)}translateZ(e){return this.translateOnAxis(ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(nr,qr,this.up):Gn.lookAt(qr,nr,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Gn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($l),as.child=e,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jf),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($l),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,Jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new B(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new B,Hn=new B,xc=new B,Qn=new B,cs=new B,ls=new B,eh=new B,Ac=new B,yc=new B,Mc=new B,wc=new ut,Ec=new ut,Sc=new ut,pi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Hn.subVectors(n,t),xc.subVectors(e,t);let o=yn.dot(yn),a=yn.dot(Hn),c=yn.dot(xc),l=Hn.dot(Hn),h=Hn.dot(xc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-a*h)*p,g=(o*h-a*c)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return wc.setScalar(0),Ec.setScalar(0),Sc.setScalar(0),wc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Hn.subVectors(e,t),yn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),ls.subVectors(r,n),Ac.subVectors(e,n);let c=cs.dot(Ac),l=ls.dot(Ac);if(c<=0&&l<=0)return t.copy(n);yc.subVectors(e,s);let h=cs.dot(yc),f=ls.dot(yc);if(h>=0&&f<=h)return t.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(cs,o);Mc.subVectors(e,r);let d=cs.dot(Mc),g=ls.dot(Mc);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ls,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return eh.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(eh,a);let u=1/(m+y+p);return o=y*u,a=p*u,t.copy(n).addScaledVector(cs,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},$r={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=el(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bc(o,r,e+1/3),this.g=bc(o,r,e),this.b=bc(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return ot.workingToColorSpace(Nt.copy(this),e),Math.round(tt(Nt.r*255,0,255))*65536+Math.round(tt(Nt.g*255,0,255))*256+Math.round(tt(Nt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Et){ot.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL($r);let n=cr(fi.h,$r.h,t),s=cr(fi.s,$r.s,t),r=cr(fi.l,$r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Ie;Ie.NAMES=Kh;var Kf=0,Zn=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Pi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wn=qf();function qf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function $f(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=tt(i,-65504,65504),Wn.floatView[0]=i;let e=Wn.uint32View[0],t=e>>23&511;return Wn.baseTable[t]+((e&8388607)>>Wn.shiftTable[t])}function ed(i){let e=i>>10;return Wn.uint32View[0]=Wn.mantissaTable[Wn.offsetTable[e]+(i&1023)]+Wn.exponentTable[e],Wn.floatView[0]}var pr=class{static toHalfFloat(e){return $f(e)}static fromHalfFloat(e){return ed(e)}},yt=new B,eo=new ke,td=0,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:td++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fc&&(e.usage=this.usage),e}};var mr=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},nd=0,an=new lt,Tc=new Rt,hs=new B,$t=new Pn,ir=new Pn,Ct=new B,At=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tl(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors($t.min,ir.min),$t.expandByPoint(Ct),Ct.addVectors($t.max,ir.max),$t.expandByPoint(Ct)):($t.expandByPoint(ir.min),$t.expandByPoint(ir.max))}$t.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ct.fromBufferAttribute(a,l),c&&(hs.fromBufferAttribute(e,l),Ct.add(hs)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new B,c[D]=new B;let l=new B,h=new B,f=new B,p=new ke,d=new ke,g=new ke,y=new B,m=new B;function u(D,w,x){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,x),p.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,x),h.sub(l),f.sub(l),d.sub(p),g.sub(p);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[D].add(y),a[w].add(y),a[x].add(y),c[D].add(m),c[w].add(m),c[x].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,w=_.length;D<w;++D){let x=_[D],P=x.start,O=x.count;for(let N=P,k=P+O;N<k;N+=3)u(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let E=new B,M=new B,b=new B,T=new B;function R(D){b.fromBufferAttribute(s,D),T.copy(b);let w=a[D];E.copy(w),E.sub(b.multiplyScalar(b.dot(w))).normalize(),M.crossVectors(T,w);let P=M.dot(c[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,P)}for(let D=0,w=_.length;D<w;++D){let x=_[D],P=x.start,O=x.count;for(let N=P,k=P+O;N<k;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,f=new B;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let u=0;u<h;u++)p[g++]=l[d++]}return new st(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],d=e(p,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new lt,_i=new ws,to=new Dn,nh=new B,no=new B,io=new B,so=new B,_c=new B,ro=new B,ih=new B,oo=new B,ct=class extends Rt{constructor(e=new At,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(_c.fromBufferAttribute(f,e),o?ro.addScaledVector(_c,h):ro.addScaledVector(_c.sub(t),h))}t.add(ro)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(to.containsPoint(_i.origin)===!1&&(_i.intersectSphere(to,nh)===null||_i.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),_i.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],_=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=E;M<b;M+=3){let T=a.getX(M),R=a.getX(M+1),D=a.getX(M+2);s=ao(this,u,e,n,l,h,f,T,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,u=y;m<u;m+=3){let _=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=ao(this,o,e,n,l,h,f,_,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],u=o[m.materialIndex],_=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=E;M<b;M+=3){let T=M,R=M+1,D=M+2;s=ao(this,u,e,n,l,h,f,T,R,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,u=y;m<u;m+=3){let _=m,E=m+1,M=m+2;s=ao(this,o,e,n,l,h,f,_,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function id(i,e,t,n,s,r,o,a){let c;if(e.side===Qt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Yn,a),c===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oo);return l<t.near||l>t.far?null:{distance:l,point:oo.clone(),object:i}}function ao(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,no),i.getVertexPosition(c,io),i.getVertexPosition(l,so);let h=id(i,e,t,n,no,io,so,ih);if(h){let f=new B;pi.getBarycoord(ih,no,io,so,f),s&&(h.uv=pi.getInterpolatedAttribute(s,a,c,l,f,new ke)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,c,l,f,new ke)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,c,l,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new B,materialIndex:0};pi.getNormal(no,io,so,p.normal),h.face=p,h.barycoord=f}return h}var Es=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function g(y,m,u,_,E,M,b,T,R,D,w){let x=M/R,P=b/D,O=M/2,N=b/2,k=T/2,W=R+1,z=D+1,j=0,H=0,q=new B;for(let ue=0;ue<z;ue++){let fe=ue*P-N;for(let Be=0;Be<W;Be++){let Qe=Be*x-O;q[y]=Qe*_,q[m]=fe*E,q[u]=k,l.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[u]=T>0?1:-1,h.push(q.x,q.y,q.z),f.push(Be/R),f.push(1-ue/D),j+=1}}for(let ue=0;ue<D;ue++)for(let fe=0;fe<R;fe++){let Be=p+fe+W*ue,Qe=p+fe+W*(ue+1),We=p+(fe+1)+W*(ue+1),et=p+(fe+1)+W*ue;c.push(Be,Qe,et),c.push(Qe,We,et),H+=6}a.addGroup(d,H,w),d+=H,p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=Ni(i[t]);for(let s in n)e[s]=n[s]}return e}function sd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var qh={clone:Ni,merge:Vt},rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new B,sh=new ke,rh=new ke,Ut=class extends vr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,sh,rh),t.subVectors(rh,sh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},us=-90,fs=1,Mo=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(us,fs,e,t);s.layers=this.layers,this.add(s);let r=new Ut(us,fs,e,t);r.layers=this.layers,this.add(r);let o=new Ut(us,fs,e,t);o.layers=this.layers,this.add(o);let a=new Ut(us,fs,e,t);a.layers=this.layers,this.add(a);let c=new Ut(us,fs,e,t);c.layers=this.layers,this.add(c);let l=new Ut(us,fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xr=class extends zt{constructor(e=[],t=Li,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wo=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ei});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===dn&&(t.minFilter=Ft),new Mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ad={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),u=this._getHandJoint(l,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ar=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ii=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var In=class extends zt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=kt,h=kt,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new lt,oh=new lt,co=[],ah=new Pn,cd=new lt,sr=new ct,rr=new Dn,yr=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),ah.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),rr.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),oh.multiplyMatrices(n,ds),sr.matrixWorld=oh,sr.raycast(e,co);for(let o=0,a=co.length;o<a;o++){let c=co[o];c.instanceId=r,c.object=this,t.push(c)}co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(s*this.count),s,this.count,jo,nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cc=new B,ld=new B,hd=new Je,Jt=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Cc.subVectors(n,t).cross(ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hd.getNormalMatrix(e),s=this.coplanarPoint(Cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Dn,ud=new ke(.5,.5),lo=new B,bs=class{constructor(e=new Jt,t=new Jt,n=new Jt,s=new Jt,r=new Jt,o=new Jt){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],d=r[7],g=r[8],y=r[9],m=r[10],u=r[11],_=r[12],E=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,u-g,b-_).normalize(),s[1].setComponents(l+o,d+h,u+g,b+_).normalize(),s[2].setComponents(l+a,d+f,u+y,b+E).normalize(),s[3].setComponents(l-a,d-f,u-y,b-E).normalize(),n)s[4].setComponents(c,p,m,M).normalize(),s[5].setComponents(l-c,d-p,u-m,b-M).normalize();else if(s[4].setComponents(l-c,d-p,u-m,b-M).normalize(),t===Mn)s[5].setComponents(l+c,d+p,u+m,b+M).normalize();else if(t===ur)s[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=ud.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mr=class extends zt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},wr=class extends zt{constructor(e,t,n=Ai,s,r,o,a=kt,c=kt,l,h=vs,f=1){if(h!==vs&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Er=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Kn=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,p=t/c,d=[],g=[],y=[],m=[];for(let u=0;u<h;u++){let _=u*p-o;for(let E=0;E<l;E++){let M=E*f-r;g.push(M,-_,0),y.push(0,0,1),m.push(E/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let _=0;_<a;_++){let E=_+l*u,M=_+l*(u+1),b=_+1+l*(u+1),T=_+1+l*u;d.push(E,M,T),d.push(M,b,T)}this.setIndex(d),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qn=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bi=class extends Zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ts=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},So=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ic:r=e,a=2*t-n;break;case Bc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ic:o=e,c=2*n-t;break;case Bc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,u=-p*m+2*p*y-p*g,_=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,E=(-1-d)*m+(1.5+d)*y+.5*g,M=d*m-d*y;for(let b=0;b!==a;++b)r[b]=u*o[h+b]+_*o[l+b]+E*o[c+b]+M*o[f+b];return r}},bo=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*h;return r}},To=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},en=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new So(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&fd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,p=f-n,d=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[p+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=vo;var vi=class extends en{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=lr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="color";var Co=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="number";var Ro=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Sr=class extends en{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends en{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=lr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="vector";var fo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Do=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$h=new Do,_s=class{constructor(e){this.manager=e!==void 0?e:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_s.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=new WeakMap,Io=class extends _s{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=ps.get(o);f===void 0&&(f=[],ps.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=As("img");function c(){h(),t&&t(this);let f=ps.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}ps.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),fo.remove(`image:${e}`);let p=ps.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(f)}ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var En=class extends _s{constructor(e){super(e)}load(e,t,n,s){let r=new zt,o=new Io(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},br=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rc=new lt,ch=new B,lh=new B,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(ch),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var hh=new lt,or=new B,Pc=new B,Lc=class extends Bo{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(e.matrixWorld),n.position.copy(or),Pc.copy(n.position),Pc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pc),n.updateMatrixWorld(),s.makeTranslation(-or.x,-or.y,-or.z),hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh,n.coordinateSystem,n.reversedDepth)}},Tr=class extends Cs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_r=class extends vr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oc=class extends Bo{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fi=class extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uo=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var il="\\[\\]\\.:\\/",dd=new RegExp("["+il+"]","g"),sl="[^"+il+"]",pd="[^"+il.replace("\\.","")+"]",md=/((?:WC+[\/:])*)/.source.replace("WC",sl),gd=/(WCOD+)?/.source.replace("WCOD",pd),vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),Ad=new RegExp("^"+md+gd+vd+xd+"$"),yd=["material","materials","bones","map"],Nc=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dd,"")}static parseTrackName(e){let t=Ad.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Nc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);var $n=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cr=class extends Rn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function rl(i,e,t,n){let s=Md(n);switch(t){case Zc:return i*e;case jo:return i*e/s.components*s.byteLength;case Ko:return i*e/s.components*s.byteLength;case Dr:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case Pt:return i*e*4/s.components*s.byteLength;case $o:return i*e*4/s.components*s.byteLength;case Ir:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:case ia:return Math.max(i,16)*Math.max(e,8)/4;case ea:case na:return Math.max(i,8)*Math.max(e,8)/2;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ma:case wa:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Md(i){switch(i){case tn:case Wc:return{byteLength:1,components:1};case Ds:case Xc:case yi:return{byteLength:2,components:1};case Jo:case Zo:return{byteLength:2,components:4};case Ai:case Yo:case nn:return{byteLength:4,components:1};case Yc:case Jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Eu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ed(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){let g=f[p],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,f[p]=y)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,Jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zd=`vec3 transformedNormal = objectNormal;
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
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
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
#endif`,wp=`struct PhysicalMaterial {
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
}`,Ep=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Dm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,jm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Sd,alphahash_pars_fragment:bd,alphamap_fragment:Td,alphamap_pars_fragment:_d,alphatest_fragment:Cd,alphatest_pars_fragment:Rd,aomap_fragment:Pd,aomap_pars_fragment:Dd,batching_pars_vertex:Id,batching_vertex:Bd,begin_vertex:Ud,beginnormal_vertex:Fd,bsdfs:Ld,iridescence_fragment:Od,bumpmap_pars_fragment:Nd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:zd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Hd,color_pars_fragment:Qd,color_pars_vertex:Wd,color_vertex:Xd,common:Yd,cube_uv_reflection_fragment:Jd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:jd,displacementmap_vertex:Kd,emissivemap_fragment:qd,emissivemap_pars_fragment:$d,colorspace_fragment:ep,colorspace_pars_fragment:tp,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:op,fog_vertex:ap,fog_pars_vertex:cp,fog_fragment:lp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:fp,lights_lambert_fragment:dp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:vp,lights_toon_pars_fragment:xp,lights_phong_fragment:Ap,lights_phong_pars_fragment:yp,lights_physical_fragment:Mp,lights_physical_pars_fragment:wp,lights_fragment_begin:Ep,lights_fragment_maps:Sp,lights_fragment_end:bp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Rp,map_fragment:Pp,map_pars_fragment:Dp,map_particle_fragment:Ip,map_particle_pars_fragment:Bp,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Fp,morphinstance_vertex:Lp,morphcolor_vertex:Op,morphnormal_vertex:Np,morphtarget_pars_vertex:kp,morphtarget_vertex:zp,normal_fragment_begin:Vp,normal_fragment_maps:Gp,normal_pars_fragment:Hp,normal_pars_vertex:Qp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:jp,opaque_fragment:Kp,packing:qp,premultiplied_alpha_fragment:$p,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:cm,skinbase_vertex:lm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:fm,specularmap_fragment:dm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:vm,transmission_pars_fragment:xm,uv_pars_fragment:Am,uv_pars_vertex:ym,uv_vertex:Mm,worldpos_vertex:wm,background_vert:Em,background_frag:Sm,backgroundCube_vert:bm,backgroundCube_frag:Tm,cube_vert:_m,cube_frag:Cm,depth_vert:Rm,depth_frag:Pm,distanceRGBA_vert:Dm,distanceRGBA_frag:Im,equirect_vert:Bm,equirect_frag:Um,linedashed_vert:Fm,linedashed_frag:Lm,meshbasic_vert:Om,meshbasic_frag:Nm,meshlambert_vert:km,meshlambert_frag:zm,meshmatcap_vert:Vm,meshmatcap_frag:Gm,meshnormal_vert:Hm,meshnormal_frag:Qm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:Ym,meshphysical_frag:Jm,meshtoon_vert:Zm,meshtoon_frag:jm,points_vert:Km,points_frag:qm,shadow_vert:$m,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng},xe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Un={basic:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Vt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Vt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Vt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Vt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Vt([xe.points,xe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Vt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Vt([xe.common,xe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Vt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Vt([xe.sprite,xe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Vt([xe.common,xe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Vt([xe.lights,xe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Un.physical={uniforms:Vt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Pa={r:0,b:0,g:0},ki=new un,ig=new lt;function sg(i,e,t,n,s,r,o){let a=new Ie(0),c=r===!0?0:1,l,h,f=null,p=0,d=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function y(E){let M=!1,b=g(E);b===null?u(a,c):b&&b.isColor&&(u(b,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,M){let b=g(M);b&&(b.isCubeTexture||b.mapping===Rr)?(h===void 0&&(h=new ct(new Es(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Ni(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(M.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(ki)),h.material.toneMapped=ot.getTransfer(b.colorSpace)!==ft,(f!==b||p!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ct(new Kn(2,2),new St({name:"BackgroundMaterial",uniforms:Ni(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(b.colorSpace)!==ft,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function u(E,M){E.getRGB(Pa,nl(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),c=M,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,u(a,c)},render:y,addToRenderList:m,dispose:_}}function rg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(x,P,O,N,k){let W=!1,z=f(N,O,P);r!==z&&(r=z,l(r.object)),W=d(x,N,O,k),W&&g(x,N,O,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(x,P,O,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function f(x,P,O){let N=O.wireframe===!0,k=n[x.id];k===void 0&&(k={},n[x.id]=k);let W=k[P.id];W===void 0&&(W={},k[P.id]=W);let z=W[N];return z===void 0&&(z=p(c()),W[N]=z),z}function p(x){let P=[],O=[],N=[];for(let k=0;k<t;k++)P[k]=0,O[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:N,object:x,attributes:{},index:null}}function d(x,P,O,N){let k=r.attributes,W=P.attributes,z=0,j=O.getAttributes();for(let H in j)if(j[H].location>=0){let ue=k[H],fe=W[H];if(fe===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor)),ue===void 0||ue.attribute!==fe||fe&&ue.data!==fe.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function g(x,P,O,N){let k={},W=P.attributes,z=0,j=O.getAttributes();for(let H in j)if(j[H].location>=0){let ue=W[H];ue===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ue=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ue=x.instanceColor));let fe={};fe.attribute=ue,ue&&ue.data&&(fe.data=ue.data),k[H]=fe,z++}r.attributes=k,r.attributesNum=z,r.index=N}function y(){let x=r.newAttributes;for(let P=0,O=x.length;P<O;P++)x[P]=0}function m(x){u(x,0)}function u(x,P){let O=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;O[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),k[x]!==P&&(i.vertexAttribDivisor(x,P),k[x]=P)}function _(){let x=r.newAttributes,P=r.enabledAttributes;for(let O=0,N=P.length;O<N;O++)P[O]!==x[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function E(x,P,O,N,k,W,z){z===!0?i.vertexAttribIPointer(x,P,O,k,W):i.vertexAttribPointer(x,P,O,N,k,W)}function M(x,P,O,N){y();let k=N.attributes,W=O.getAttributes(),z=P.defaultAttributeValues;for(let j in W){let H=W[j];if(H.location>=0){let q=k[j];if(q===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),q!==void 0){let ue=q.normalized,fe=q.itemSize,Be=e.get(q);if(Be===void 0)continue;let Qe=Be.buffer,We=Be.type,et=Be.bytesPerElement,J=We===i.INT||We===i.UNSIGNED_INT||q.gpuType===Yo;if(q.isInterleavedBufferAttribute){let $=q.data,Ee=$.stride,Ue=q.offset;if($.isInstancedInterleavedBuffer){for(let Re=0;Re<H.locationSize;Re++)u(H.location+Re,$.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Re=0;Re<H.locationSize;Re++)m(H.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let Re=0;Re<H.locationSize;Re++)E(H.location+Re,fe/H.locationSize,We,ue,Ee*et,(Ue+fe/H.locationSize*Re)*et,J)}else{if(q.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)u(H.location+$,q.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let $=0;$<H.locationSize;$++)m(H.location+$);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let $=0;$<H.locationSize;$++)E(H.location+$,fe/H.locationSize,We,ue,fe*et,fe/H.locationSize*$*et,J)}}else if(z!==void 0){let ue=z[j];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(H.location,ue);break;case 3:i.vertexAttrib3fv(H.location,ue);break;case 4:i.vertexAttrib4fv(H.location,ue);break;default:i.vertexAttrib1fv(H.location,ue)}}}}_()}function b(){D();for(let x in n){let P=n[x];for(let O in P){let N=P[O];for(let k in N)h(N[k].object),delete N[k];delete P[O]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;let P=n[x.id];for(let O in P){let N=P[O];for(let k in N)h(N[k].object),delete N[k];delete P[O]}delete n[x.id]}function R(x){for(let P in n){let O=n[P];if(O[x.id]===void 0)continue;let N=O[x.id];for(let k in N)h(N[k].object),delete N[k];delete O[x.id]}}function D(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function og(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,n,1)}function c(l,h,f,p){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y]*p[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ag(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Pt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==tn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==nn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:b,maxSamples:T}}function cg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Jt,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,E=_*4,M=u.clippingState||null;c.value=M,M=h(g,p,E,d);for(let b=0;b!==E;++b)M[b]=t[b];u.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,p,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let u=d+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,M=d;E!==y;++E,M+=4)o.copy(f[E]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function lg(i){let e=new WeakMap;function t(o,a){return a===Ps?o.mapping=Li:a===Wo&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ps||a===Wo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new wo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ls=4,eu=[.125,.215,.35,.446,.526,.582],Gi=20,ol=new _r,tu=new Ie,al=null,cl=0,ll=0,hl=!1,Vi=(1+Math.sqrt(5))/2,Fs=1/Vi,nu=[new B(-Vi,Fs,0),new B(Vi,Fs,0),new B(-Fs,0,Vi),new B(Fs,0,Vi),new B(0,Vi,-Fs),new B(0,Vi,Fs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],hg=new B,Ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=hg}=r;al=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(al,cl,ll),this._renderer.xr.enabled=hl,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),al=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:yi,format:Pt,colorSpace:Jn,depthBuffer:!1},s=iu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=fg(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,ol)}_sceneToCubeUV(e,t,n,s,r){let c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(tu),f.toneMapping=ti,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let y=new fn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new ct(new Es,y),u=!1,_=e.background;_?_.isColor&&(y.color.copy(_),e.background=null,u=!0):(y.color.copy(tu),u=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):M===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let b=this._cubeSize;Da(s,M*b,E>2?b:0,b,b),f.setRenderTarget(s),u&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Li||e.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Da(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nu[(s-r-1)%nu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ct(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);let u=[],_=0;for(let R=0;R<Gi;++R){let D=R/y,w=Math.exp(-D*D/2);u.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<u.length;R++)u[R]=u[R]/_;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:E}=this;p.dTheta.value=g,p.mipInt.value=E-n;let M=this._sizeLods[s],b=3*M*(s>E-Ls?s-E+Ls:0),T=4*(this._cubeSize-M);Da(t,b,T,3*M,2*M),c.setRenderTarget(t),c.render(f,ol)}};function ug(i){let e=[],t=[],n=[],s=i,r=i-Ls+1+eu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ls?c=eu[o-i+Ls-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,y=3,m=2,u=1,_=new Float32Array(y*g*d),E=new Float32Array(m*g*d),M=new Float32Array(u*g*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,D=T>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];_.set(w,y*g*T),E.set(p,m*g*T);let x=[T,T,T,T,T,T];M.set(x,u*g*T)}let b=new At;b.setAttribute("position",new st(_,y)),b.setAttribute("uv",new st(E,m)),b.setAttribute("faceIndex",new st(M,u)),e.push(b),s>Ls&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function iu(i,e,t){let n=new hn(i,e,t);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function fg(i,e,t){let n=new Float32Array(Gi),s=new B(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function su(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ru(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function dg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ps||c===Wo,h=c===Li||c===Oi;if(l||h){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Ns(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ns(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function pg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,e,t,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(f){let p=f.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function l(f){let p=[],d=f.index,g=f.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let E=0,M=_.length;E<M;E+=3){let b=_[E+0],T=_[E+1],R=_[E+2];p.push(b,T,T,R,R,b)}}else if(g!==void 0){let _=g.array;y=g.version;for(let E=0,M=_.length/3-1;E<M;E+=3){let b=E+0,T=E+1,R=E+2;p.push(b,T,T,R,R,b)}}else return;let m=new(tl(p)?gr:mr)(p,1);m.version=y;let u=r.get(f);u&&e.remove(u),r.set(f,m)}function h(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function gg(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function l(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),t.update(d,n,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=d[u];t.update(m,n,1)}function f(p,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)l(p[u]/o,d[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,y,0,g);let u=0;for(let _=0;_<g;_++)u+=d[_]*y[_];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xg(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let M=a.attributes.position.count*E,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*b*4*f),R=new fr(T,M,b,f);R.type=nn,R.needsUpdate=!0;let D=E*4;for(let x=0;x<f;x++){let P=m[x],O=u[x],N=_[x],k=M*b*4*x;for(let W=0;W<P.count;W++){let z=W*D;d===!0&&(s.fromBufferAttribute(P,W),T[k+z+0]=s.x,T[k+z+1]=s.y,T[k+z+2]=s.z,T[k+z+3]=0),g===!0&&(s.fromBufferAttribute(O,W),T[k+z+4]=s.x,T[k+z+5]=s.y,T[k+z+6]=s.z,T[k+z+7]=0),y===!0&&(s.fromBufferAttribute(N,W),T[k+z+8]=s.x,T[k+z+9]=s.y,T[k+z+10]=s.z,T[k+z+11]=N.itemSize===4?s.w:1)}}p={count:f,texture:R,size:new ke(M,b)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Ag(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Su=new zt,ou=new wr(1,1),bu=new fr,Tu=new yo,_u=new xr,au=[],cu=[],lu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ua(i,e){let t=cu[e];t===void 0&&(t=new Int32Array(e),cu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function Sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),Tt(t,n)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;hu.set(n),i.uniformMatrix3fv(this.addr,!1,hu),Tt(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(bt(t,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),Tt(t,n)}}function _g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ou.compareFunction=Kc,r=ou):r=Su,t.setTexture2D(e||r,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tu,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_u,s)}function Ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bu,s)}function kg(i){switch(i){case 5126:return yg;case 35664:return Mg;case 35665:return wg;case 35666:return Eg;case 35674:return Sg;case 35675:return bg;case 35676:return Tg;case 5124:case 35670:return _g;case 35667:case 35671:return Cg;case 35668:case 35672:return Rg;case 35669:case 35673:return Pg;case 5125:return Dg;case 36294:return Ig;case 36295:return Bg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Ng}}function zg(i,e){i.uniform1fv(this.addr,e)}function Vg(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Gg(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Hg(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wg(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xg(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yg(i,e){i.uniform1iv(this.addr,e)}function Jg(i,e){i.uniform2iv(this.addr,e)}function Zg(i,e){i.uniform3iv(this.addr,e)}function jg(i,e){i.uniform4iv(this.addr,e)}function Kg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function $g(i,e){i.uniform3uiv(this.addr,e)}function e0(i,e){i.uniform4uiv(this.addr,e)}function t0(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Su,r[o])}function n0(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tu,r[o])}function i0(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_u,r[o])}function s0(i,e,t){let n=this.cache,s=e.length,r=Ua(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bu,r[o])}function r0(i){switch(i){case 5126:return zg;case 35664:return Vg;case 35665:return Gg;case 35666:return Hg;case 35674:return Qg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return Yg;case 35667:case 35671:return Jg;case 35668:case 35672:return Zg;case 35669:case 35673:return jg;case 5125:return Kg;case 36294:return qg;case 36295:return $g;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}var fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}},dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r0(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ul=/(\w+)(\])?(\[|\.)?/g;function fu(i,e){i.seq.push(e),i.map[e.id]=e}function o0(i,e,t){let n=i.name,s=n.length;for(ul.lastIndex=0;;){let r=ul.exec(n),o=ul.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fu(t,l===void 0?new fl(a,i,e):new dl(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new pl(a),fu(t,f)),t=f}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);o0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function du(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a0=37297,c0=0;function l0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pu=new Je;function h0(i){ot._getMatrix(pu,ot.workingColorSpace,i);let e=`mat3( ${pu.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case hr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+l0(i.getShaderSource(e),a)}else return r}function u0(i,e){let t=h0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f0(i,e){let t;switch(e){case Bh:t="Linear";break;case Uh:t="Reinhard";break;case Fh:t="Cineon";break;case Qo:t="ACESFilmic";break;case Oh:t="AgX";break;case Nh:t="Neutral";break;case Lh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ia=new B;function d0(){ot.getLuminanceCoefficients(Ia);let i=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function m0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Lr(i){return i!==""}function gu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(v0,A0)}var x0=new Map;function A0(i,e){let t=ze[e];if(t===void 0){let n=x0.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ml(t)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(y0,M0)}function M0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function w0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function E0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Oi:e="ENVMAP_TYPE_CUBE";break;case Rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:e="ENVMAP_MODE_REFRACTION";break}return e}function b0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ho:e="ENVMAP_BLENDING_MULTIPLY";break;case Dh:e="ENVMAP_BLENDING_MIX";break;case Ih:e="ENVMAP_BLENDING_ADD";break}return e}function T0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=w0(t),l=E0(t),h=S0(t),f=b0(t),p=T0(t),d=p0(t),g=m0(r),y=s.createProgram(),m,u,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),u.length>0&&(u+=`
`)):(m=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),u=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?ze.tonemapping_pars_fragment:"",t.toneMapping!==ti?f0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,u0("linearToOutputTexel",t.outputColorSpace),d0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),o=ml(o),o=gu(o,t),o=vu(o,t),a=ml(a),a=gu(a,t),a=vu(a,t),o=xu(o),a=xu(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=_+m+o,M=_+u+a,b=du(s,s.VERTEX_SHADER,E),T=du(s,s.FRAGMENT_SHADER,M);s.attachShader(y,b),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",N=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(T)||"",W=O.trim(),z=N.trim(),j=k.trim(),H=!0,q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,b,T);else{let ue=mu(s,b,"vertex"),fe=mu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+ue+`
`+fe)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||j==="")&&(q=!1);q&&(P.diagnostics={runnable:H,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:j,prefix:u}})}s.deleteShader(b),s.deleteShader(T),D=new Os(s,y),w=g0(s,y)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,a0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=T,this}var C0=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vl(e),t.set(e,n)),n}},vl=class{constructor(e){this.id=C0++,this.code=e,this.usedTimes=0}};function R0(i,e,t,n,s,r,o){let a=new dr,c=new gl,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,x,P,O,N){let k=O.fog,W=N.geometry,z=w.isMeshStandardMaterial?O.environment:null,j=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),H=j&&j.mapping===Rr?j.image.height:null,q=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=ue!==void 0?ue.length:0,Be=0;W.morphAttributes.position!==void 0&&(Be=1),W.morphAttributes.normal!==void 0&&(Be=2),W.morphAttributes.color!==void 0&&(Be=3);let Qe,We,et,J;if(q){let je=Un[q];Qe=je.vertexShader,We=je.fragmentShader}else Qe=w.vertexShader,We=w.fragmentShader,c.update(w),et=c.getVertexShaderID(w),J=c.getFragmentShaderID(w);let $=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,Re=N.isBatchedMesh===!0,qe=!!w.map,pt=!!w.matcap,C=!!j,ht=!!w.aoMap,ee=!!w.lightMap,Ae=!!w.bumpMap,oe=!!w.normalMap,pe=!!w.displacementMap,re=!!w.emissiveMap,te=!!w.metalnessMap,Xe=!!w.roughnessMap,$e=w.anisotropy>0,S=w.clearcoat>0,v=w.dispersion>0,F=w.iridescence>0,X=w.sheen>0,Z=w.transmission>0,Q=$e&&!!w.anisotropyMap,_e=S&&!!w.clearcoatMap,ce=S&&!!w.clearcoatNormalMap,Me=S&&!!w.clearcoatRoughnessMap,be=F&&!!w.iridescenceMap,ae=F&&!!w.iridescenceThicknessMap,ge=X&&!!w.sheenColorMap,Le=X&&!!w.sheenRoughnessMap,we=!!w.specularMap,le=!!w.specularColorMap,Fe=!!w.specularIntensityMap,I=Z&&!!w.transmissionMap,ie=Z&&!!w.thicknessMap,de=!!w.gradientMap,ye=!!w.alphaMap,K=w.alphaTest>0,Y=!!w.alphaHash,Se=!!w.extensions,Ve=ti;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let Ge={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:Qe,fragmentShader:We,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Re,batchingColor:Re&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Jn,alphaToCoverage:!!w.alphaToCoverage,map:qe,matcap:pt,envMap:C,envMapMode:C&&j.mapping,envMapCubeUVHeight:H,aoMap:ht,lightMap:ee,bumpMap:Ae,normalMap:oe,displacementMap:p&&pe,emissiveMap:re,normalMapObjectSpace:oe&&w.normalMapType===Vh,normalMapTangentSpace:oe&&w.normalMapType===Ra,metalnessMap:te,roughnessMap:Xe,anisotropy:$e,anisotropyMap:Q,clearcoat:S,clearcoatMap:_e,clearcoatNormalMap:ce,clearcoatRoughnessMap:Me,dispersion:v,iridescence:F,iridescenceMap:be,iridescenceThicknessMap:ae,sheen:X,sheenColorMap:ge,sheenRoughnessMap:Le,specularMap:we,specularColorMap:le,specularIntensityMap:Fe,transmission:Z,transmissionMap:I,thicknessMap:ie,gradientMap:de,opaque:w.transparent===!1&&w.blending===Pi&&w.alphaToCoverage===!1,alphaMap:ye,alphaTest:K,alphaHash:Y,combine:w.combine,mapUv:qe&&y(w.map.channel),aoMapUv:ht&&y(w.aoMap.channel),lightMapUv:ee&&y(w.lightMap.channel),bumpMapUv:Ae&&y(w.bumpMap.channel),normalMapUv:oe&&y(w.normalMap.channel),displacementMapUv:pe&&y(w.displacementMap.channel),emissiveMapUv:re&&y(w.emissiveMap.channel),metalnessMapUv:te&&y(w.metalnessMap.channel),roughnessMapUv:Xe&&y(w.roughnessMap.channel),anisotropyMapUv:Q&&y(w.anisotropyMap.channel),clearcoatMapUv:_e&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:ce&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Le&&y(w.sheenRoughnessMap.channel),specularMapUv:we&&y(w.specularMap.channel),specularColorMapUv:le&&y(w.specularColorMap.channel),specularIntensityMapUv:Fe&&y(w.specularIntensityMap.channel),transmissionMapUv:I&&y(w.transmissionMap.channel),thicknessMapUv:ie&&y(w.thicknessMap.channel),alphaMapUv:ye&&y(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(oe||$e),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(qe||ye),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ee,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Be,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:qe&&w.map.isVideoTexture===!0&&ot.getTransfer(w.map.colorSpace)===ft,decodeVideoTextureEmissive:re&&w.emissiveMap.isVideoTexture===!0&&ot.getTransfer(w.emissiveMap.colorSpace)===ft,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===dt,flipSided:w.side===Qt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Se&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&w.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function u(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)x.push(P),x.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(x,w),E(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function _(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function E(w,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){let x=g[w.type],P;if(x){let O=Un[x];P=qh.clone(O.uniforms)}else P=w.uniforms;return P}function b(w,x){let P;for(let O=0,N=h.length;O<N;O++){let k=h[O];if(k.cacheKey===x){P=k,++P.usedTimes;break}}return P===void 0&&(P=new _0(i,x,w,r),h.push(P)),P}function T(w){if(--w.usedTimes===0){let x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:b,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:D}}function P0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function D0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,p,d,g,y,m){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},i[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=y,u.group=m),e++,u}function a(f,p,d,g,y,m){let u=o(f,p,d,g,y,m);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):t.push(u)}function c(f,p,d,g,y,m){let u=o(f,p,d,g,y,m);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):t.unshift(u)}function l(f,p){t.length>1&&t.sort(f||D0),n.length>1&&n.sort(p||yu),s.length>1&&s.sort(p||yu)}function h(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function I0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Mu,i.set(n,[o])):s>=r.length?(o=new Mu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ie};break;case"SpotLight":t={position:new B,direction:new B,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function U0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F0=0;function L0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O0(i){let e=new B0,t=U0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new lt,o=new lt;function a(l){let h=0,f=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,y=0,m=0,u=0,_=0,E=0,M=0,b=0,T=0,R=0;l.sort(L0);for(let w=0,x=l.length;w<x;w++){let P=l[w],O=P.color,N=P.intensity,k=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*N,f+=O.g*N,p+=O.b*N;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],N);R++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,H=t.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=z,d++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(O).multiplyScalar(N),z.distance=k,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[y]=z;let j=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,j.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[y]=j.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=W,M++}y++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(O).multiplyScalar(N),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=z,m++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let j=P.shadow,H=t.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=z,g++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(N),z.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[u]=z,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==m||D.hemiLength!==u||D.numDirectionalShadows!==_||D.numPointShadows!==E||D.numSpotShadows!==M||D.numSpotMaps!==b||D.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,D.directionalLength=d,D.pointLength=g,D.spotLength=y,D.rectAreaLength=m,D.hemiLength=u,D.numDirectionalShadows=_,D.numPointShadows=E,D.numSpotShadows=M,D.numSpotMaps=b,D.numLightProbes=R,n.version=F0++)}function c(l,h){let f=0,p=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let E=l[u];if(E.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(E.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(E.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function wu(i){let e=new O0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function N0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wu(i),e.set(s,[a])):r>=o.length?(a=new wu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z0=`uniform sampler2D shadow_pass;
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
}`;function V0(i,e,t){let n=new bs,s=new ke,r=new ke,o=new ut,a=new Ts({depthPacking:Ca}),c=new Eo,l={},h=t.maxTextureSize,f={[Yn]:Qt,[Qt]:Yn,[dt]:dt},p=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:k0,fragmentShader:z0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ct(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let u=this.type;this.render=function(T,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ei),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=u!==Bn&&this.type===Bn,k=u===Bn&&this.type!==Bn;for(let W=0,z=T.length;W<z;W++){let j=T[W],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let q=H.getFrameExtents();if(s.multiply(q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,H.mapSize.y=r.y)),H.map===null||N===!0||k===!0){let fe=this.type!==Bn?{minFilter:kt,magFilter:kt}:{};H.map!==null&&H.map.dispose(),H.map=new hn(s.x,s.y,fe),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ue=H.getViewportCount();for(let fe=0;fe<ue;fe++){let Be=H.getViewport(fe);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),O.viewport(o),H.updateMatrices(j,fe),n=H.getFrustum(),M(R,D,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Bn&&_(H,D),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(w,x,P)};function _(T,R){let D=e.update(y);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hn(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,D,p,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,D,d,y,null)}function E(T,R,D,w){let x=null,P=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)x=P;else if(x=D.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let O=x.uuid,N=R.uuid,k=l[O];k===void 0&&(k={},l[O]=k);let W=k[N];W===void 0&&(W=x.clone(),k[N]=W,R.addEventListener("dispose",b)),x=W}if(x.visible=R.visible,x.wireframe=R.wireframe,w===Bn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:f[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let O=i.properties.get(x);O.light=D}return x}function M(T,R,D,w,x){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Bn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let N=e.update(T),k=T.material;if(Array.isArray(k)){let W=N.groups;for(let z=0,j=W.length;z<j;z++){let H=W[z],q=k[H.materialIndex];if(q&&q.visible){let ue=E(T,q,w,x);T.onBeforeShadow(i,T,R,D,N,ue,H),i.renderBufferDirect(D,null,N,ue,T,H),T.onAfterShadow(i,T,R,D,N,ue,H)}}}else if(k.visible){let W=E(T,k,w,x);T.onBeforeShadow(i,T,R,D,N,W,null),i.renderBufferDirect(D,null,N,W,T,null),T.onAfterShadow(i,T,R,D,N,W,null)}}let O=T.children;for(let N=0,k=O.length;N<k;N++)M(O[N],R,D,w,x)}function b(T){T.target.removeEventListener("dispose",b);for(let D in l){let w=l[D],x=T.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var G0={[Lo]:Oo,[No]:Vo,[ko]:Go,[Di]:zo,[Oo]:Lo,[Vo]:No,[Go]:ko,[zo]:Di};function H0(i,e){function t(){let I=!1,ie=new ut,de=null,ye=new ut(0,0,0,0);return{setMask:function(K){de!==K&&!I&&(i.colorMask(K,K,K,K),de=K)},setLocked:function(K){I=K},setClear:function(K,Y,Se,Ve,Ge){Ge===!0&&(K*=Ve,Y*=Ve,Se*=Ve),ie.set(K,Y,Se,Ve),ye.equals(ie)===!1&&(i.clearColor(K,Y,Se,Ve),ye.copy(ie))},reset:function(){I=!1,de=null,ye.set(-1,0,0,0)}}}function n(){let I=!1,ie=!1,de=null,ye=null,K=null;return{setReversed:function(Y){if(ie!==Y){let Se=e.get("EXT_clip_control");Y?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ie=Y;let Ve=K;K=null,this.setClear(Ve)}},getReversed:function(){return ie},setTest:function(Y){Y?$(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Y){de!==Y&&!I&&(i.depthMask(Y),de=Y)},setFunc:function(Y){if(ie&&(Y=G0[Y]),ye!==Y){switch(Y){case Lo:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case Di:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Vo:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Y}},setLocked:function(Y){I=Y},setClear:function(Y){K!==Y&&(ie&&(Y=1-Y),i.clearDepth(Y),K=Y)},reset:function(){I=!1,de=null,ye=null,K=null,ie=!1}}}function s(){let I=!1,ie=null,de=null,ye=null,K=null,Y=null,Se=null,Ve=null,Ge=null;return{setTest:function(je){I||(je?$(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(je){ie!==je&&!I&&(i.stencilMask(je),ie=je)},setFunc:function(je,Lt,Dt){(de!==je||ye!==Lt||K!==Dt)&&(i.stencilFunc(je,Lt,Dt),de=je,ye=Lt,K=Dt)},setOp:function(je,Lt,Dt){(Y!==je||Se!==Lt||Ve!==Dt)&&(i.stencilOp(je,Lt,Dt),Y=je,Se=Lt,Ve=Dt)},setLocked:function(je){I=je},setClear:function(je){Ge!==je&&(i.clearStencil(je),Ge=je)},reset:function(){I=!1,ie=null,de=null,ye=null,K=null,Y=null,Se=null,Ve=null,Ge=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,d=[],g=null,y=!1,m=null,u=null,_=null,E=null,M=null,b=null,T=null,R=new Ie(0,0,0),D=0,w=!1,x=null,P=null,O=null,N=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=j>=2);let q=null,ue={},fe=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Qe=new ut().fromArray(fe),We=new ut().fromArray(Be);function et(I,ie,de,ye){let K=new Uint8Array(4),Y=i.createTexture();i.bindTexture(I,Y),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<de;Se++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(ie+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return Y}let J={};J[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Di),Ae(!1),oe(kc),$(i.CULL_FACE),ht(ei);function $(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ee(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ue(I,ie){return f[I]!==ie?(i.bindFramebuffer(I,ie),f[I]=ie,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ie),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Re(I,ie){let de=d,ye=!1;if(I){de=p.get(ie),de===void 0&&(de=[],p.set(ie,de));let K=I.textures;if(de.length!==K.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,Se=K.length;Y<Se;Y++)de[Y]=i.COLOR_ATTACHMENT0+Y;de.length=K.length,ye=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,ye=!0);ye&&i.drawBuffers(de)}function qe(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let pt={[gi]:i.FUNC_ADD,[ph]:i.FUNC_SUBTRACT,[mh]:i.FUNC_REVERSE_SUBTRACT};pt[gh]=i.MIN,pt[vh]=i.MAX;let C={[xh]:i.ZERO,[Ah]:i.ONE,[yh]:i.SRC_COLOR,[po]:i.SRC_ALPHA,[Th]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[wh]:i.DST_ALPHA,[Mh]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[Ch]:i.ONE_MINUS_CONSTANT_COLOR,[Rh]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(I,ie,de,ye,K,Y,Se,Ve,Ge,je){if(I===ei){y===!0&&(Ee(i.BLEND),y=!1);return}if(y===!1&&($(i.BLEND),y=!0),I!==dh){if(I!==m||je!==w){if((u!==gi||M!==gi)&&(i.blendEquation(i.FUNC_ADD),u=gi,M=gi),je)switch(I){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}_=null,E=null,b=null,T=null,R.set(0,0,0),D=0,m=I,w=je}return}K=K||ie,Y=Y||de,Se=Se||ye,(ie!==u||K!==M)&&(i.blendEquationSeparate(pt[ie],pt[K]),u=ie,M=K),(de!==_||ye!==E||Y!==b||Se!==T)&&(i.blendFuncSeparate(C[de],C[ye],C[Y],C[Se]),_=de,E=ye,b=Y,T=Se),(Ve.equals(R)===!1||Ge!==D)&&(i.blendColor(Ve.r,Ve.g,Ve.b,Ge),R.copy(Ve),D=Ge),m=I,w=!1}function ee(I,ie){I.side===dt?Ee(i.CULL_FACE):$(i.CULL_FACE);let de=I.side===Qt;ie&&(de=!de),Ae(de),I.blending===Pi&&I.transparent===!1?ht(ei):ht(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ye=I.stencilWrite;a.setTest(ye),ye&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),re(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(I){x!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),x=I)}function oe(I){I!==uh?($(i.CULL_FACE),I!==P&&(I===kc?i.cullFace(i.BACK):I===fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),P=I}function pe(I){I!==O&&(z&&i.lineWidth(I),O=I)}function re(I,ie,de){I?($(i.POLYGON_OFFSET_FILL),(N!==ie||k!==de)&&(i.polygonOffset(ie,de),N=ie,k=de)):Ee(i.POLYGON_OFFSET_FILL)}function te(I){I?$(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Xe(I){I===void 0&&(I=i.TEXTURE0+W-1),q!==I&&(i.activeTexture(I),q=I)}function $e(I,ie,de){de===void 0&&(q===null?de=i.TEXTURE0+W-1:de=q);let ye=ue[de];ye===void 0&&(ye={type:void 0,texture:void 0},ue[de]=ye),(ye.type!==I||ye.texture!==ie)&&(q!==de&&(i.activeTexture(de),q=de),i.bindTexture(I,ie||J[I]),ye.type=I,ye.texture=ie)}function S(){let I=ue[q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(I){Qe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Qe.copy(I))}function Le(I){We.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),We.copy(I))}function we(I,ie){let de=l.get(ie);de===void 0&&(de=new WeakMap,l.set(ie,de));let ye=de.get(I);ye===void 0&&(ye=i.getUniformBlockIndex(ie,I.name),de.set(I,ye))}function le(I,ie){let ye=l.get(ie).get(I);c.get(ie)!==ye&&(i.uniformBlockBinding(ie,ye,I.__bindingPointIndex),c.set(ie,ye))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,ue={},f={},p=new WeakMap,d=[],g=null,y=!1,m=null,u=null,_=null,E=null,M=null,b=null,T=null,R=new Ie(0,0,0),D=0,w=!1,x=null,P=null,O=null,N=null,k=null,Qe.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:Ee,bindFramebuffer:Ue,drawBuffers:Re,useProgram:qe,setBlending:ht,setMaterial:ee,setFlipSided:Ae,setCullFace:oe,setLineWidth:pe,setPolygonOffset:re,setScissorTest:te,activeTexture:Xe,bindTexture:$e,unbindTexture:S,compressedTexImage2D:v,compressedTexImage3D:F,texImage2D:be,texImage3D:ae,updateUBOMapping:we,uniformBlockBinding:le,texStorage2D:ce,texStorage3D:Me,texSubImage2D:X,texSubImage3D:Z,compressedTexSubImage2D:Q,compressedTexSubImage3D:_e,scissor:ge,viewport:Le,reset:Fe}}function Q0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return d?new OffscreenCanvas(S,v):As("canvas")}function y(S,v,F){let X=1,Z=$e(S);if((Z.width>F||Z.height>F)&&(X=F/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Q=Math.floor(X*Z.width),_e=Math.floor(X*Z.height);f===void 0&&(f=g(Q,_e));let ce=v?g(Q,_e):f;return ce.width=Q,ce.height=_e,ce.getContext("2d").drawImage(S,0,0,Q,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Q+"x"+_e+")."),ce}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),S;return S}function m(S){return S.generateMipmaps}function u(S){i.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(S,v,F,X,Z=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Q=v;if(v===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),v===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),v===i.RGBA){let _e=Z?hr:ot.getTransfer(X);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=_e===ft?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(S,v){let F;return S?v===null||v===Ai||v===Is?F=i.DEPTH24_STENCIL8:v===nn?F=i.DEPTH32F_STENCIL8:v===Ds&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ai||v===Is?F=i.DEPTH_COMPONENT24:v===nn?F=i.DEPTH_COMPONENT32F:v===Ds&&(F=i.DEPTH_COMPONENT16),F}function b(S,v){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==kt&&S.minFilter!==Ft?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function T(S){let v=S.target;v.removeEventListener("dispose",T),D(v),v.isVideoTexture&&h.delete(v)}function R(S){let v=S.target;v.removeEventListener("dispose",R),x(v)}function D(S){let v=n.get(S);if(v.__webglInit===void 0)return;let F=S.source,X=p.get(F);if(X){let Z=X[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(S),Object.keys(X).length===0&&p.delete(F)}n.remove(S)}function w(S){let v=n.get(S);i.deleteTexture(v.__webglTexture);let F=S.source,X=p.get(F);delete X[v.__cacheKey],o.memory.textures--}function x(S){let v=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(v.__webglFramebuffer[X]))for(let Z=0;Z<v.__webglFramebuffer[X].length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[X][Z]);else i.deleteFramebuffer(v.__webglFramebuffer[X]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[X])}else{if(Array.isArray(v.__webglFramebuffer))for(let X=0;X<v.__webglFramebuffer.length;X++)i.deleteFramebuffer(v.__webglFramebuffer[X]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let X=0;X<v.__webglColorRenderbuffer.length;X++)v.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[X]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let F=S.textures;for(let X=0,Z=F.length;X<Z;X++){let Q=n.get(F[X]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(F[X])}n.remove(S)}let P=0;function O(){P=0}function N(){let S=P;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),P+=1,S}function k(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function W(S,v){let F=n.get(S);if(S.isVideoTexture&&te(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&F.__version!==S.version){let X=S.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(F,S,v);return}}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function z(S,v){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){J(F,S,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function j(S,v){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){J(F,S,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function H(S,v){let F=n.get(S);if(S.version>0&&F.__version!==S.version){$(F,S,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let q={[wn]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},ue={[kt]:i.NEAREST,[kh]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},fe={[Gh]:i.NEVER,[Jh]:i.ALWAYS,[Hh]:i.LESS,[Kc]:i.LEQUAL,[Qh]:i.EQUAL,[Yh]:i.GEQUAL,[Wh]:i.GREATER,[Xh]:i.NOTEQUAL};function Be(S,v){if(v.type===nn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ft||v.magFilter===Xo||v.magFilter===Pr||v.magFilter===dn||v.minFilter===Ft||v.minFilter===Xo||v.minFilter===Pr||v.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,q[v.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,q[v.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,q[v.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ue[v.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ue[v.minFilter]),v.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kt||v.minFilter!==Pr&&v.minFilter!==dn||v.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Qe(S,v){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",T));let X=v.source,Z=p.get(X);Z===void 0&&(Z={},p.set(X,Z));let Q=k(v);if(Q!==S.__cacheKey){Z[Q]===void 0&&(Z[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Z[Q].usedTimes++;let _e=Z[S.__cacheKey];_e!==void 0&&(Z[S.__cacheKey].usedTimes--,_e.usedTimes===0&&w(v)),S.__cacheKey=Q,S.__webglTexture=Z[Q].texture}return F}function We(S,v,F){return Math.floor(Math.floor(S/F)/v)}function et(S,v,F,X){let Q=S.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,X,v.data);else{Q.sort((ae,ge)=>ae.start-ge.start);let _e=0;for(let ae=1;ae<Q.length;ae++){let ge=Q[_e],Le=Q[ae],we=ge.start+ge.count,le=We(Le.start,v.width,4),Fe=We(ge.start,v.width,4);Le.start<=we+1&&le===Fe&&We(Le.start+Le.count-1,v.width,4)===le?ge.count=Math.max(ge.count,Le.start+Le.count-ge.start):(++_e,Q[_e]=Le)}Q.length=_e+1;let ce=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ae=0,ge=Q.length;ae<ge;ae++){let Le=Q[ae],we=Math.floor(Le.start/4),le=Math.ceil(Le.count/4),Fe=we%v.width,I=Math.floor(we/v.width),ie=le,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Fe,I,ie,de,F,X,v.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function J(S,v,F){let X=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(X=i.TEXTURE_3D);let Z=Qe(S,v),Q=v.source;t.bindTexture(X,S.__webglTexture,i.TEXTURE0+F);let _e=n.get(Q);if(Q.version!==_e.__version||Z===!0){t.activeTexture(i.TEXTURE0+F);let ce=ot.getPrimaries(ot.workingColorSpace),Me=v.colorSpace===Tn?null:ot.getPrimaries(v.colorSpace),be=v.colorSpace===Tn||ce===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ae=y(v.image,!1,s.maxTextureSize);ae=Xe(v,ae);let ge=r.convert(v.format,v.colorSpace),Le=r.convert(v.type),we=E(v.internalFormat,ge,Le,v.colorSpace,v.isVideoTexture);Be(X,v);let le,Fe=v.mipmaps,I=v.isVideoTexture!==!0,ie=_e.__version===void 0||Z===!0,de=Q.dataReady,ye=b(v,ae);if(v.isDepthTexture)we=M(v.format===Bs,v.type),ie&&(I?t.texStorage2D(i.TEXTURE_2D,1,we,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,we,ae.width,ae.height,0,ge,Le,null));else if(v.isDataTexture)if(Fe.length>0){I&&ie&&t.texStorage2D(i.TEXTURE_2D,ye,we,Fe[0].width,Fe[0].height);for(let K=0,Y=Fe.length;K<Y;K++)le=Fe[K],I?de&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,le.width,le.height,ge,Le,le.data):t.texImage2D(i.TEXTURE_2D,K,we,le.width,le.height,0,ge,Le,le.data);v.generateMipmaps=!1}else I?(ie&&t.texStorage2D(i.TEXTURE_2D,ye,we,ae.width,ae.height),de&&et(v,ae,ge,Le)):t.texImage2D(i.TEXTURE_2D,0,we,ae.width,ae.height,0,ge,Le,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){I&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,we,Fe[0].width,Fe[0].height,ae.depth);for(let K=0,Y=Fe.length;K<Y;K++)if(le=Fe[K],v.format!==Pt)if(ge!==null)if(I){if(de)if(v.layerUpdates.size>0){let Se=rl(le.width,le.height,v.format,v.type);for(let Ve of v.layerUpdates){let Ge=le.data.subarray(Ve*Se/le.data.BYTES_PER_ELEMENT,(Ve+1)*Se/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Ve,le.width,le.height,1,ge,Ge)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,le.width,le.height,ae.depth,ge,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,we,le.width,le.height,ae.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,le.width,le.height,ae.depth,ge,Le,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,we,le.width,le.height,ae.depth,0,ge,Le,le.data)}else{I&&ie&&t.texStorage2D(i.TEXTURE_2D,ye,we,Fe[0].width,Fe[0].height);for(let K=0,Y=Fe.length;K<Y;K++)le=Fe[K],v.format!==Pt?ge!==null?I?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,le.width,le.height,ge,le.data):t.compressedTexImage2D(i.TEXTURE_2D,K,we,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?de&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,le.width,le.height,ge,Le,le.data):t.texImage2D(i.TEXTURE_2D,K,we,le.width,le.height,0,ge,Le,le.data)}else if(v.isDataArrayTexture)if(I){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,we,ae.width,ae.height,ae.depth),de)if(v.layerUpdates.size>0){let K=rl(ae.width,ae.height,v.format,v.type);for(let Y of v.layerUpdates){let Se=ae.data.subarray(Y*K/ae.data.BYTES_PER_ELEMENT,(Y+1)*K/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,ae.width,ae.height,1,ge,Le,Se)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ge,Le,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,ae.width,ae.height,ae.depth,0,ge,Le,ae.data);else if(v.isData3DTexture)I?(ie&&t.texStorage3D(i.TEXTURE_3D,ye,we,ae.width,ae.height,ae.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ge,Le,ae.data)):t.texImage3D(i.TEXTURE_3D,0,we,ae.width,ae.height,ae.depth,0,ge,Le,ae.data);else if(v.isFramebufferTexture){if(ie)if(I)t.texStorage2D(i.TEXTURE_2D,ye,we,ae.width,ae.height);else{let K=ae.width,Y=ae.height;for(let Se=0;Se<ye;Se++)t.texImage2D(i.TEXTURE_2D,Se,we,K,Y,0,ge,Le,null),K>>=1,Y>>=1}}else if(Fe.length>0){if(I&&ie){let K=$e(Fe[0]);t.texStorage2D(i.TEXTURE_2D,ye,we,K.width,K.height)}for(let K=0,Y=Fe.length;K<Y;K++)le=Fe[K],I?de&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,ge,Le,le):t.texImage2D(i.TEXTURE_2D,K,we,ge,Le,le);v.generateMipmaps=!1}else if(I){if(ie){let K=$e(ae);t.texStorage2D(i.TEXTURE_2D,ye,we,K.width,K.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Le,ae)}else t.texImage2D(i.TEXTURE_2D,0,we,ge,Le,ae);m(v)&&u(X),_e.__version=Q.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function $(S,v,F){if(v.image.length!==6)return;let X=Qe(S,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+F);let Q=n.get(Z);if(Z.version!==Q.__version||X===!0){t.activeTexture(i.TEXTURE0+F);let _e=ot.getPrimaries(ot.workingColorSpace),ce=v.colorSpace===Tn?null:ot.getPrimaries(v.colorSpace),Me=v.colorSpace===Tn||_e===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let be=v.isCompressedTexture||v.image[0].isCompressedTexture,ae=v.image[0]&&v.image[0].isDataTexture,ge=[];for(let Y=0;Y<6;Y++)!be&&!ae?ge[Y]=y(v.image[Y],!0,s.maxCubemapSize):ge[Y]=ae?v.image[Y].image:v.image[Y],ge[Y]=Xe(v,ge[Y]);let Le=ge[0],we=r.convert(v.format,v.colorSpace),le=r.convert(v.type),Fe=E(v.internalFormat,we,le,v.colorSpace),I=v.isVideoTexture!==!0,ie=Q.__version===void 0||X===!0,de=Z.dataReady,ye=b(v,Le);Be(i.TEXTURE_CUBE_MAP,v);let K;if(be){I&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Fe,Le.width,Le.height);for(let Y=0;Y<6;Y++){K=ge[Y].mipmaps;for(let Se=0;Se<K.length;Se++){let Ve=K[Se];v.format!==Pt?we!==null?I?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se,0,0,Ve.width,Ve.height,we,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se,Fe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se,0,0,Ve.width,Ve.height,we,le,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se,Fe,Ve.width,Ve.height,0,we,le,Ve.data)}}}else{if(K=v.mipmaps,I&&ie){K.length>0&&ye++;let Y=$e(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Fe,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ae){I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ge[Y].width,ge[Y].height,we,le,ge[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Fe,ge[Y].width,ge[Y].height,0,we,le,ge[Y].data);for(let Se=0;Se<K.length;Se++){let Ge=K[Se].image[Y].image;I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se+1,0,0,Ge.width,Ge.height,we,le,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se+1,Fe,Ge.width,Ge.height,0,we,le,Ge.data)}}else{I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,we,le,ge[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Fe,we,le,ge[Y]);for(let Se=0;Se<K.length;Se++){let Ve=K[Se];I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se+1,0,0,we,le,Ve.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Se+1,Fe,we,le,Ve.image[Y])}}}m(v)&&u(i.TEXTURE_CUBE_MAP),Q.__version=Z.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Ee(S,v,F,X,Z,Q){let _e=r.convert(F.format,F.colorSpace),ce=r.convert(F.type),Me=E(F.internalFormat,_e,ce,F.colorSpace),be=n.get(v),ae=n.get(F);if(ae.__renderTarget=v,!be.__hasExternalTextures){let ge=Math.max(1,v.width>>Q),Le=Math.max(1,v.height>>Q);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,Q,Me,ge,Le,v.depth,0,_e,ce,null):t.texImage2D(Z,Q,Me,ge,Le,0,_e,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),re(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Z,ae.__webglTexture,0,pe(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Z,ae.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(S,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,S),v.depthBuffer){let X=v.depthTexture,Z=X&&X.isDepthTexture?X.type:null,Q=M(v.stencilBuffer,Z),_e=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=pe(v);re(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Q,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,S)}else{let X=v.textures;for(let Z=0;Z<X.length;Z++){let Q=X[Z],_e=r.convert(Q.format,Q.colorSpace),ce=r.convert(Q.type),Me=E(Q.internalFormat,_e,ce,Q.colorSpace),be=pe(v);F&&re(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,Me,v.width,v.height):re(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,Me,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Me,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(v.depthTexture);X.__renderTarget=v,(!X.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);let Z=X.__webglTexture,Q=pe(v);if(v.depthTexture.format===vs)re(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(v.depthTexture.format===Bs)re(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function qe(S){let v=n.get(S),F=S.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==S.depthTexture){let X=S.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),X){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=X}if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let X=S.texture.mipmaps;X&&X.length>0?Re(v.__webglFramebuffer[0],S):Re(v.__webglFramebuffer,S)}else if(F){v.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[X]),v.__webglDepthbuffer[X]===void 0)v.__webglDepthbuffer[X]=i.createRenderbuffer(),Ue(v.__webglDepthbuffer[X],S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Q)}}else{let X=S.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ue(v.__webglDepthbuffer,S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(S,v,F){let X=n.get(S);v!==void 0&&Ee(X.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&qe(S)}function C(S){let v=S.texture,F=n.get(S),X=n.get(v);S.addEventListener("dispose",R);let Z=S.textures,Q=S.isWebGLCubeRenderTarget===!0,_e=Z.length>1;if(_e||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=v.version,o.memory.textures++),Q){F.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ce]=[];for(let Me=0;Me<v.mipmaps.length;Me++)F.__webglFramebuffer[ce][Me]=i.createFramebuffer()}else F.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)F.__webglFramebuffer[ce]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ce=0,Me=Z.length;ce<Me;ce++){let be=n.get(Z[ce]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&re(S)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ce=0;ce<Z.length;ce++){let Me=Z[ce];F.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ce]);let be=r.convert(Me.format,Me.colorSpace),ae=r.convert(Me.type),ge=E(Me.internalFormat,be,ae,Me.colorSpace,S.isXRRenderTarget===!0),Le=pe(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,F.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(F.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Be(i.TEXTURE_CUBE_MAP,v);for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)Ee(F.__webglFramebuffer[ce][Me],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me);else Ee(F.__webglFramebuffer[ce],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(v)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ce=0,Me=Z.length;ce<Me;ce++){let be=Z[ce],ae=n.get(be),ge=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ge=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ae.__webglTexture),Be(ge,be),Ee(F.__webglFramebuffer,S,be,i.COLOR_ATTACHMENT0+ce,ge,0),m(be)&&u(ge)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ce=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,X.__webglTexture),Be(ce,v),v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)Ee(F.__webglFramebuffer[Me],S,v,i.COLOR_ATTACHMENT0,ce,Me);else Ee(F.__webglFramebuffer,S,v,i.COLOR_ATTACHMENT0,ce,0);m(v)&&u(ce),t.unbindTexture()}S.depthBuffer&&qe(S)}function ht(S){let v=S.textures;for(let F=0,X=v.length;F<X;F++){let Z=v[F];if(m(Z)){let Q=_(S),_e=n.get(Z).__webglTexture;t.bindTexture(Q,_e),u(Q),t.unbindTexture()}}}let ee=[],Ae=[];function oe(S){if(S.samples>0){if(re(S)===!1){let v=S.textures,F=S.width,X=S.height,Z=i.COLOR_BUFFER_BIT,Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(S),ce=v.length>1;if(ce)for(let be=0;be<v.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Me=S.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let be=0;be<v.length;be++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let ae=n.get(v[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,F,X,0,0,F,X,Z,i.NEAREST),c===!0&&(ee.length=0,Ae.length=0,ee.push(i.COLOR_ATTACHMENT0+be),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ee.push(Q),Ae.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let be=0;be<v.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let ae=n.get(v[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let v=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function pe(S){return Math.min(s.maxSamples,S.samples)}function re(S){let v=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function te(S){let v=o.render.frame;h.get(S)!==v&&(h.set(S,v),S.update())}function Xe(S,v){let F=S.colorSpace,X=S.format,Z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||F!==Jn&&F!==Tn&&(ot.getTransfer(F)===ft?(X!==Pt||Z!==tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function $e(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=pt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=re}function W0(i,e){function t(n,s=Tn){let r,o=ot.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Pt)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===Dr)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===Ir||n===Br||n===Ur||n===Fr)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===va||n===xa||n===Aa||n===ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===aa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===la)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===da)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===wa||n===Ea)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ma)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===ba||n===Ta||n===_a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var X0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y0=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:X0,fragmentShader:Y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Al=class extends Rn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new xl,u={},_=t.getContextAttributes(),E=null,M=null,b=[],T=[],R=new ke,D=null,w=new Ut;w.viewport=new ut;let x=new Ut;x.viewport=new ut;let P=[w,x],O=new Uo,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let $=b[J];return $===void 0&&($=new Ss,b[J]=$),$.getTargetRaySpace()},this.getControllerGrip=function(J){let $=b[J];return $===void 0&&($=new Ss,b[J]=$),$.getGripSpace()},this.getHand=function(J){let $=b[J];return $===void 0&&($=new Ss,b[J]=$),$.getHandSpace()};function W(J){let $=T.indexOf(J.inputSource);if($===-1)return;let Ee=b[$];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,l||o),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let J=0;J<b.length;J++){let $=T[J];$!==null&&(T[J]=null,b[J].disconnect($))}N=null,k=null,m.reset();for(let J in u)delete u[J];e.setRenderTarget(E),d=null,p=null,f=null,s=null,M=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ue=null,Re=null;_.depth&&(Re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=_.stencil?Bs:vs,Ue=_.stencil?Is:Ai);let qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(qe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new hn(p.textureWidth,p.textureHeight,{format:Pt,type:tn,depthTexture:new wr(p.textureWidth,p.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new hn(d.framebufferWidth,d.framebufferHeight,{format:Pt,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(J){for(let $=0;$<J.removed.length;$++){let Ee=J.removed[$],Ue=T.indexOf(Ee);Ue>=0&&(T[Ue]=null,b[Ue].disconnect(Ee))}for(let $=0;$<J.added.length;$++){let Ee=J.added[$],Ue=T.indexOf(Ee);if(Ue===-1){for(let qe=0;qe<b.length;qe++)if(qe>=T.length){T.push(Ee),Ue=qe;break}else if(T[qe]===null){T[qe]=Ee,Ue=qe;break}if(Ue===-1)break}let Re=b[Ue];Re&&Re.connect(Ee)}}let H=new B,q=new B;function ue(J,$,Ee){H.setFromMatrixPosition($.matrixWorld),q.setFromMatrixPosition(Ee.matrixWorld);let Ue=H.distanceTo(q),Re=$.projectionMatrix.elements,qe=Ee.projectionMatrix.elements,pt=Re[14]/(Re[10]-1),C=Re[14]/(Re[10]+1),ht=(Re[9]+1)/Re[5],ee=(Re[9]-1)/Re[5],Ae=(Re[8]-1)/Re[0],oe=(qe[8]+1)/qe[0],pe=pt*Ae,re=pt*oe,te=Ue/(-Ae+oe),Xe=te*-Ae;if($.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Xe),J.translateZ(te),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Re[10]===-1)J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let $e=pt+te,S=C+te,v=pe-Xe,F=re+(Ue-Xe),X=ht*C/S*$e,Z=ee*C/S*$e;J.projectionMatrix.makePerspective(v,F,X,Z,$e,S),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function fe(J,$){$===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices($.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let $=J.near,Ee=J.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),O.near=x.near=w.near=$,O.far=x.far=w.far=Ee,(N!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),N=O.near,k=O.far),O.layers.mask=J.layers.mask|6,w.layers.mask=O.layers.mask&3,x.layers.mask=O.layers.mask&5;let Ue=J.parent,Re=O.cameras;fe(O,Ue);for(let qe=0;qe<Re.length;qe++)fe(Re[qe],Ue);Re.length===2?ue(O,w,x):O.projectionMatrix.copy(w.projectionMatrix),Be(J,O,Ue)};function Be(J,$,Ee){Ee===null?J.matrix.copy($.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply($.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=xs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(J){return u[J]};let Qe=null;function We(J,$){if(h=$.getViewerPose(l||o),g=$,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ue=!1;Ee.length!==O.cameras.length&&(O.cameras.length=0,Ue=!0);for(let C=0;C<Ee.length;C++){let ht=Ee[C],ee=null;if(d!==null)ee=d.getViewport(ht);else{let oe=f.getViewSubImage(p,ht);ee=oe.viewport,C===0&&(e.setRenderTargetTextures(M,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(M))}let Ae=P[C];Ae===void 0&&(Ae=new Ut,Ae.layers.enable(C),Ae.viewport=new ut,P[C]=Ae),Ae.matrix.fromArray(ht.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ht.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(ee.x,ee.y,ee.width,ee.height),C===0&&(O.matrix.copy(Ae.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ue===!0&&O.cameras.push(Ae)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let C=f.getDepthInformation(Ee[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Re&&Re.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let C=0;C<Ee.length;C++){let ht=Ee[C].camera;if(ht){let ee=u[ht];ee||(ee=new Er,u[ht]=ee);let Ae=f.getCameraImage(ht);ee.sourceTexture=Ae}}}}for(let Ee=0;Ee<b.length;Ee++){let Ue=T[Ee],Re=b[Ee];Ue!==null&&Re!==void 0&&Re.update(Ue,$,l||o)}Qe&&Qe(J,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let et=new Eu;et.setAnimationLoop(We),this.setAnimationLoop=function(J){Qe=J},this.dispose=function(){}}},zi=new un,J0=new lt;function Z0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,nl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,_,E,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,_,E):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Qt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Qt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=e.get(u),E=_.envMap,M=_.envMapRotation;E&&(m.envMap.value=E,zi.copy(M),zi.x*=-1,zi.y*=-1,zi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(zi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,_,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=E*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Qt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let _=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,E){let M=E.program;n.uniformBlockBinding(_,M)}function l(_,E){let M=s[_.id];M===void 0&&(g(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",m));let b=E.program;n.updateUBOMapping(_,b);let T=e.render.frame;r[_.id]!==T&&(p(_),r[_.id]=T)}function h(_){let E=f();_.__bindingPointIndex=E;let M=i.createBuffer(),b=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let E=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,R=M.length;T<R;T++){let D=Array.isArray(M[T])?M[T]:[M[T]];for(let w=0,x=D.length;w<x;w++){let P=D[w];if(d(P,T,w,b)===!0){let O=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],k=0;for(let W=0;W<N.length;W++){let z=N[W],j=y(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+k,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,E,M,b){let T=_.value,R=E+"_"+M;if(b[R]===void 0)return typeof T=="number"||typeof T=="boolean"?b[R]=T:b[R]=T.clone(),!0;{let D=b[R];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return b[R]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(_){let E=_.uniforms,M=0,b=16;for(let R=0,D=E.length;R<D;R++){let w=Array.isArray(E[R])?E[R]:[E[R]];for(let x=0,P=w.length;x<P;x++){let O=w[x],N=Array.isArray(O.value)?O.value:[O.value];for(let k=0,W=N.length;k<W;k++){let z=N[k],j=y(z),H=M%b,q=H%j.boundary,ue=H+q;M+=q,ue!==0&&b-ue<j.storage&&(M+=b-ue),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=j.storage}}}let T=M%b;return T>0&&(M+=b-T),_.__size=M,_.__cache={},this}function y(_){let E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=48,E.storage=48):_.isMatrix4?(E.boundary=64,E.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),E}function m(_){let E=_.target;E.removeEventListener("dispose",m);let M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Ba=class{constructor(e={}){let{canvas:t=Zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,u=null,_=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,b=!1;this._outputColorSpace=Et;let T=0,R=0,D=null,w=-1,x=null,P=new ut,O=new ut,N=null,k=new Ie(0),W=0,z=t.width,j=t.height,H=1,q=null,ue=null,fe=new ut(0,0,z,j),Be=new ut(0,0,z,j),Qe=!1,We=new bs,et=!1,J=!1,$=new lt,Ee=new B,Ue=new ut,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function pt(){return D===null?H:1}let C=n;function ht(A,U){return t.getContext(A,U)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",K,!1),C===null){let U="webgl2";if(C=ht(U,A),C===null)throw ht(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ee,Ae,oe,pe,re,te,Xe,$e,S,v,F,X,Z,Q,_e,ce,Me,be,ae,ge,Le,we,le,Fe;function I(){ee=new pg(C),ee.init(),we=new W0(C,ee),Ae=new ag(C,ee,e,we),oe=new H0(C,ee),Ae.reversedDepthBuffer&&p&&oe.buffers.depth.setReversed(!0),pe=new vg(C),re=new P0,te=new Q0(C,ee,oe,re,Ae,we,pe),Xe=new lg(M),$e=new dg(M),S=new Ed(C),le=new rg(C,S),v=new mg(C,S,pe,le),F=new Ag(C,v,S,pe),ae=new xg(C,Ae,te),ce=new cg(re),X=new R0(M,Xe,$e,ee,Ae,le,ce),Z=new Z0(M,re),Q=new I0,_e=new N0(ee),be=new sg(M,Xe,$e,oe,F,d,c),Me=new V0(M,F,Ae),Fe=new j0(C,pe,Ae,oe),ge=new og(C,ee,pe),Le=new gg(C,ee,pe),pe.programs=X.programs,M.capabilities=Ae,M.extensions=ee,M.properties=re,M.renderLists=Q,M.shadowMap=Me,M.state=oe,M.info=pe}I();let ie=new Al(M,C);this.xr=ie,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(z,j,!1))},this.getSize=function(A){return A.set(z,j)},this.setSize=function(A,U,V=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,j=U,t.width=Math.floor(A*H),t.height=Math.floor(U*H),V===!0&&(t.style.width=A+"px",t.style.height=U+"px"),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(z*H,j*H).floor()},this.setDrawingBufferSize=function(A,U,V){z=A,j=U,H=V,t.width=Math.floor(A*V),t.height=Math.floor(U*V),this.setViewport(0,0,A,U)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,U,V,G){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,U,V,G),oe.viewport(P.copy(fe).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(Be)},this.setScissor=function(A,U,V,G){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,U,V,G),oe.scissor(O.copy(Be).multiplyScalar(H).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(A){oe.setScissorTest(Qe=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){ue=A},this.getClearColor=function(A){return A.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,V=!0){let G=0;if(A){let L=!1;if(D!==null){let se=D.texture.format;L=se===$o||se===qo||se===Ko}if(L){let se=D.texture.type,ne=se===tn||se===Ai||se===Ds||se===Is||se===Jo||se===Zo,ve=be.getClearColor(),me=be.getClearAlpha(),Pe=ve.r,He=ve.g,De=ve.b;ne?(g[0]=Pe,g[1]=He,g[2]=De,g[3]=me,C.clearBufferuiv(C.COLOR,0,g)):(y[0]=Pe,y[1]=He,y[2]=De,y[3]=me,C.clearBufferiv(C.COLOR,0,y))}else G|=C.COLOR_BUFFER_BIT}U&&(G|=C.DEPTH_BUFFER_BIT),V&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",K,!1),be.dispose(),Q.dispose(),_e.dispose(),re.dispose(),Xe.dispose(),$e.dispose(),F.dispose(),le.dispose(),Fe.dispose(),X.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Dt),ie.removeEventListener("sessionend",_n),sn.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=pe.autoReset,U=Me.enabled,V=Me.autoUpdate,G=Me.needsUpdate,L=Me.type;I(),pe.autoReset=A,Me.enabled=U,Me.autoUpdate=V,Me.needsUpdate=G,Me.type=L}function K(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Y(A){let U=A.target;U.removeEventListener("dispose",Y),Se(U)}function Se(A){Ve(A),re.remove(A)}function Ve(A){let U=re.get(A).programs;U!==void 0&&(U.forEach(function(V){X.releaseProgram(V)}),A.isShaderMaterial&&X.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,V,G,L,se){U===null&&(U=Re);let ne=L.isMesh&&L.matrixWorld.determinant()<0,ve=Oe(A,U,V,G,L);oe.setMaterial(G,ne);let me=V.index,Pe=1;if(G.wireframe===!0){if(me=v.getWireframeAttribute(V),me===void 0)return;Pe=2}let He=V.drawRange,De=V.attributes.position,Ke=He.start*Pe,Te=(He.start+He.count)*Pe;se!==null&&(Ke=Math.max(Ke,se.start*Pe),Te=Math.min(Te,(se.start+se.count)*Pe)),me!==null?(Ke=Math.max(Ke,0),Te=Math.min(Te,me.count)):De!=null&&(Ke=Math.max(Ke,0),Te=Math.min(Te,De.count));let Ye=Te-Ke;if(Ye<0||Ye===1/0)return;le.setup(L,G,ve,V,me);let Ze,Ne=ge;if(me!==null&&(Ze=S.get(me),Ne=Le,Ne.setIndex(Ze)),L.isMesh)G.wireframe===!0?(oe.setLineWidth(G.wireframeLinewidth*pt()),Ne.setMode(C.LINES)):Ne.setMode(C.TRIANGLES);else if(L.isLine){let Ce=G.linewidth;Ce===void 0&&(Ce=1),oe.setLineWidth(Ce*pt()),L.isLineSegments?Ne.setMode(C.LINES):L.isLineLoop?Ne.setMode(C.LINE_LOOP):Ne.setMode(C.LINE_STRIP)}else L.isPoints?Ne.setMode(C.POINTS):L.isSprite&&Ne.setMode(C.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Ne.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Ce=L._multiDrawStarts,rt=L._multiDrawCounts,nt=L._multiDrawCount,It=me?S.get(me).bytesPerElement:1,Cn=re.get(G).currentProgram.getUniforms();for(let Bt=0;Bt<nt;Bt++)Cn.setValue(C,"_gl_DrawID",Bt),Ne.render(Ce[Bt]/It,rt[Bt])}else if(L.isInstancedMesh)Ne.renderInstances(Ke,Ye,L.count);else if(V.isInstancedBufferGeometry){let Ce=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,rt=Math.min(V.instanceCount,Ce);Ne.renderInstances(Ke,Ye,rt)}else Ne.render(Ke,Ye)};function Ge(A,U,V){A.transparent===!0&&A.side===dt&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,es(A,U,V),A.side=Yn,A.needsUpdate=!0,es(A,U,V),A.side=dt):es(A,U,V)}this.compile=function(A,U,V=null){V===null&&(V=A),u=_e.get(V),u.init(U),E.push(u),V.traverseVisible(function(L){L.isLight&&L.layers.test(U.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),A!==V&&A.traverseVisible(function(L){L.isLight&&L.layers.test(U.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();let G=new Set;return A.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let se=L.material;if(se)if(Array.isArray(se))for(let ne=0;ne<se.length;ne++){let ve=se[ne];Ge(ve,V,L),G.add(ve)}else Ge(se,V,L),G.add(se)}),u=E.pop(),G},this.compileAsync=function(A,U,V=null){let G=this.compile(A,U,V);return new Promise(L=>{function se(){if(G.forEach(function(ne){re.get(ne).currentProgram.isReady()&&G.delete(ne)}),G.size===0){L(A);return}setTimeout(se,10)}ee.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let je=null;function Lt(A){je&&je(A)}function Dt(){sn.stop()}function _n(){sn.start()}let sn=new Eu;sn.setAnimationLoop(Lt),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(A){je=A,ie.setAnimationLoop(A),A===null?sn.stop():sn.start()},ie.addEventListener("sessionstart",Dt),ie.addEventListener("sessionend",_n),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,U,D),u=_e.get(A,E.length),u.init(U),E.push(u),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),We.setFromProjectionMatrix($,Mn,U.reversedDepth),J=this.localClippingEnabled,et=ce.init(this.clippingPlanes,J),m=Q.get(A,_.length),m.init(),_.push(m),ie.enabled===!0&&ie.isPresenting===!0){let se=M.xr.getDepthSensingMesh();se!==null&&wi(se,U,-1/0,M.sortObjects)}wi(A,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(q,ue),qe=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,qe&&be.addToRenderList(m,A),this.info.render.frame++,et===!0&&ce.beginShadows();let V=u.state.shadowsArray;Me.render(V,A,U),et===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,L=m.transmissive;if(u.setupLights(),U.isArrayCamera){let se=U.cameras;if(L.length>0)for(let ne=0,ve=se.length;ne<ve;ne++){let me=se[ne];oc(G,L,A,me)}qe&&be.render(A);for(let ne=0,ve=se.length;ne<ve;ne++){let me=se[ne];js(m,A,me,me.viewport)}}else L.length>0&&oc(G,L,A,U),qe&&be.render(A),js(m,A,U);D!==null&&R===0&&(te.updateMultisampleRenderTarget(D),te.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(M,A,U),le.resetDefaultState(),w=-1,x=null,E.pop(),E.length>0?(u=E[E.length-1],et===!0&&ce.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function wi(A,U,V,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)u.pushLight(A),A.castShadow&&u.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||We.intersectsSprite(A)){G&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);let ne=F.update(A),ve=A.material;ve.visible&&m.push(A,ne,ve,V,Ue.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||We.intersectsObject(A))){let ne=F.update(A),ve=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Ue.copy(ne.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(ve)){let me=ne.groups;for(let Pe=0,He=me.length;Pe<He;Pe++){let De=me[Pe],Ke=ve[De.materialIndex];Ke&&Ke.visible&&m.push(A,ne,Ke,V,Ue.z,De)}}else ve.visible&&m.push(A,ne,ve,V,Ue.z,null)}}let se=A.children;for(let ne=0,ve=se.length;ne<ve;ne++)wi(se[ne],U,V,G)}function js(A,U,V,G){let L=A.opaque,se=A.transmissive,ne=A.transparent;u.setupLightsView(V),et===!0&&ce.setGlobalState(M.clippingPlanes,V),G&&oe.viewport(P.copy(G)),L.length>0&&$i(L,U,V),se.length>0&&$i(se,U,V),ne.length>0&&$i(ne,U,V),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function oc(A,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new hn(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?yi:tn,minFilter:dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let se=u.state.transmissionRenderTarget[G.id],ne=G.viewport||P;se.setSize(ne.z*M.transmissionResolutionScale,ne.w*M.transmissionResolutionScale);let ve=M.getRenderTarget(),me=M.getActiveCubeFace(),Pe=M.getActiveMipmapLevel();M.setRenderTarget(se),M.getClearColor(k),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),qe&&be.render(V);let He=M.toneMapping;M.toneMapping=ti;let De=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),et===!0&&ce.setGlobalState(M.clippingPlanes,G),$i(A,V,G),te.updateMultisampleRenderTarget(se),te.updateRenderTargetMipmap(se),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Te=0,Ye=U.length;Te<Ye;Te++){let Ze=U[Te],Ne=Ze.object,Ce=Ze.geometry,rt=Ze.material,nt=Ze.group;if(rt.side===dt&&Ne.layers.test(G.layers)){let It=rt.side;rt.side=Qt,rt.needsUpdate=!0,Qr(Ne,V,G,Ce,rt,nt),rt.side=It,rt.needsUpdate=!0,Ke=!0}}Ke===!0&&(te.updateMultisampleRenderTarget(se),te.updateRenderTargetMipmap(se))}M.setRenderTarget(ve,me,Pe),M.setClearColor(k,W),De!==void 0&&(G.viewport=De),M.toneMapping=He}function $i(A,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let L=0,se=A.length;L<se;L++){let ne=A[L],ve=ne.object,me=ne.geometry,Pe=ne.group,He=ne.material;He.allowOverride===!0&&G!==null&&(He=G),ve.layers.test(V.layers)&&Qr(ve,U,V,me,He,Pe)}}function Qr(A,U,V,G,L,se){A.onBeforeRender(M,U,V,G,L,se),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),L.onBeforeRender(M,U,V,G,A,se),L.transparent===!0&&L.side===dt&&L.forceSinglePass===!1?(L.side=Qt,L.needsUpdate=!0,M.renderBufferDirect(V,U,G,L,A,se),L.side=Yn,L.needsUpdate=!0,M.renderBufferDirect(V,U,G,L,A,se),L.side=dt):M.renderBufferDirect(V,U,G,L,A,se),A.onAfterRender(M,U,V,G,L,se)}function es(A,U,V){U.isScene!==!0&&(U=Re);let G=re.get(A),L=u.state.lights,se=u.state.shadowsArray,ne=L.state.version,ve=X.getParameters(A,L.state,se,U,V),me=X.getProgramCacheKey(ve),Pe=G.programs;G.environment=A.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(A.isMeshStandardMaterial?$e:Xe).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Pe===void 0&&(A.addEventListener("dispose",Y),Pe=new Map,G.programs=Pe);let He=Pe.get(me);if(He!==void 0){if(G.currentProgram===He&&G.lightsStateVersion===ne)return Wr(A,ve),He}else ve.uniforms=X.getUniforms(A),A.onBeforeCompile(ve,M),He=X.acquireProgram(ve,me),Pe.set(me,He),G.uniforms=ve.uniforms;let De=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=ce.uniform),Wr(A,ve),G.needsLights=kn(A),G.lightsStateVersion=ne,G.needsLights&&(De.ambientLightColor.value=L.state.ambient,De.lightProbe.value=L.state.probe,De.directionalLights.value=L.state.directional,De.directionalLightShadows.value=L.state.directionalShadow,De.spotLights.value=L.state.spot,De.spotLightShadows.value=L.state.spotShadow,De.rectAreaLights.value=L.state.rectArea,De.ltc_1.value=L.state.rectAreaLTC1,De.ltc_2.value=L.state.rectAreaLTC2,De.pointLights.value=L.state.point,De.pointLightShadows.value=L.state.pointShadow,De.hemisphereLights.value=L.state.hemi,De.directionalShadowMap.value=L.state.directionalShadowMap,De.directionalShadowMatrix.value=L.state.directionalShadowMatrix,De.spotShadowMap.value=L.state.spotShadowMap,De.spotLightMatrix.value=L.state.spotLightMatrix,De.spotLightMap.value=L.state.spotLightMap,De.pointShadowMap.value=L.state.pointShadowMap,De.pointShadowMatrix.value=L.state.pointShadowMatrix),G.currentProgram=He,G.uniformsList=null,He}function Ks(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Os.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Wr(A,U){let V=re.get(A);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Oe(A,U,V,G,L){U.isScene!==!0&&(U=Re),te.resetTextureUnits();let se=U.fog,ne=G.isMeshStandardMaterial?U.environment:null,ve=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Jn,me=(G.isMeshStandardMaterial?$e:Xe).get(G.envMap||ne),Pe=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,He=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!V.morphAttributes.position,Ke=!!V.morphAttributes.normal,Te=!!V.morphAttributes.color,Ye=ti;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ye=M.toneMapping);let Ze=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ne=Ze!==void 0?Ze.length:0,Ce=re.get(G),rt=u.state.lights;if(et===!0&&(J===!0||A!==x)){let Gt=A===x&&G.id===w;ce.setState(G,A,Gt)}let nt=!1;G.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==rt.state.version||Ce.outputColorSpace!==ve||L.isBatchedMesh&&Ce.batching===!1||!L.isBatchedMesh&&Ce.batching===!0||L.isBatchedMesh&&Ce.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Ce.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Ce.instancing===!1||!L.isInstancedMesh&&Ce.instancing===!0||L.isSkinnedMesh&&Ce.skinning===!1||!L.isSkinnedMesh&&Ce.skinning===!0||L.isInstancedMesh&&Ce.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Ce.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Ce.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Ce.instancingMorph===!1&&L.morphTexture!==null||Ce.envMap!==me||G.fog===!0&&Ce.fog!==se||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ce.numPlanes||Ce.numIntersection!==ce.numIntersection)||Ce.vertexAlphas!==Pe||Ce.vertexTangents!==He||Ce.morphTargets!==De||Ce.morphNormals!==Ke||Ce.morphColors!==Te||Ce.toneMapping!==Ye||Ce.morphTargetsCount!==Ne)&&(nt=!0):(nt=!0,Ce.__version=G.version);let It=Ce.currentProgram;nt===!0&&(It=es(G,U,L));let Cn=!1,Bt=!1,$s=!1,xt=It.getUniforms(),rn=Ce.uniforms;if(oe.useProgram(It.program)&&(Cn=!0,Bt=!0,$s=!0),G.id!==w&&(w=G.id,Bt=!0),Cn||x!==A){oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(C,"projectionMatrix",A.projectionMatrix),xt.setValue(C,"viewMatrix",A.matrixWorldInverse);let Yt=xt.map.cameraPosition;Yt!==void 0&&Yt.setValue(C,Ee.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&xt.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xt.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,Bt=!0,$s=!0)}if(L.isSkinnedMesh){xt.setOptional(C,L,"bindMatrix"),xt.setOptional(C,L,"bindMatrixInverse");let Gt=L.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),xt.setValue(C,"boneTexture",Gt.boneTexture,te))}L.isBatchedMesh&&(xt.setOptional(C,L,"batchingTexture"),xt.setValue(C,"batchingTexture",L._matricesTexture,te),xt.setOptional(C,L,"batchingIdTexture"),xt.setValue(C,"batchingIdTexture",L._indirectTexture,te),xt.setOptional(C,L,"batchingColorTexture"),L._colorsTexture!==null&&xt.setValue(C,"batchingColorTexture",L._colorsTexture,te));let on=V.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ae.update(L,V,It),(Bt||Ce.receiveShadow!==L.receiveShadow)&&(Ce.receiveShadow=L.receiveShadow,xt.setValue(C,"receiveShadow",L.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(rn.envMap.value=me,rn.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),Bt&&(xt.setValue(C,"toneMappingExposure",M.toneMappingExposure),Ce.needsLights&&Xt(rn,$s),se&&G.fog===!0&&Z.refreshFogUniforms(rn,se),Z.refreshMaterialUniforms(rn,G,H,j,u.state.transmissionRenderTarget[A.id]),Os.upload(C,Ks(Ce),rn,te)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Os.upload(C,Ks(Ce),rn,te),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xt.setValue(C,"center",L.center),xt.setValue(C,"modelViewMatrix",L.modelViewMatrix),xt.setValue(C,"normalMatrix",L.normalMatrix),xt.setValue(C,"modelMatrix",L.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Gt=G.uniformsGroups;for(let Yt=0,ac=Gt.length;Yt<ac;Yt++){let Si=Gt[Yt];Fe.update(Si,It),Fe.bind(Si,It)}}return It}function Xt(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function kn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,U,V){let G=re.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),re.get(A.texture).__webglTexture=U,re.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let V=re.get(A);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let ai=C.createFramebuffer();this.setRenderTarget=function(A,U=0,V=0){D=A,T=U,R=V;let G=!0,L=null,se=!1,ne=!1;if(A){let me=re.get(A);if(me.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(me.__webglFramebuffer===void 0)te.setupRenderTarget(A);else if(me.__hasExternalTextures)te.rebindTextures(A,re.get(A.texture).__webglTexture,re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let De=A.depthTexture;if(me.__boundDepthTexture!==De){if(De!==null&&re.has(De)&&(A.width!==De.image.width||A.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(A)}}let Pe=A.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ne=!0);let He=re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[U])?L=He[U][V]:L=He[U],se=!0):A.samples>0&&te.useMultisampledRTT(A)===!1?L=re.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?L=He[V]:L=He,P.copy(A.viewport),O.copy(A.scissor),N=A.scissorTest}else P.copy(fe).multiplyScalar(H).floor(),O.copy(Be).multiplyScalar(H).floor(),N=Qe;if(V!==0&&(L=ai),oe.bindFramebuffer(C.FRAMEBUFFER,L)&&G&&oe.drawBuffers(A,L),oe.viewport(P),oe.scissor(O),oe.setScissorTest(N),se){let me=re.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,V)}else if(ne){let me=U;for(let Pe=0;Pe<A.textures.length;Pe++){let He=re.get(A.textures[Pe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Pe,He.__webglTexture,V,me)}}else if(A!==null&&V!==0){let me=re.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,me.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(A,U,V,G,L,se,ne,ve=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ne!==void 0&&(me=me[ne]),me){oe.bindFramebuffer(C.FRAMEBUFFER,me);try{let Pe=A.textures[ve],He=Pe.format,De=Pe.type;if(!Ae.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&V>=0&&V<=A.height-L&&(A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ve),C.readPixels(U,V,G,L,we.convert(He),we.convert(De),se))}finally{let Pe=D!==null?re.get(D).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(A,U,V,G,L,se,ne,ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ne!==void 0&&(me=me[ne]),me)if(U>=0&&U<=A.width-G&&V>=0&&V<=A.height-L){oe.bindFramebuffer(C.FRAMEBUFFER,me);let Pe=A.textures[ve],He=Pe.format,De=Pe.type;if(!Ae.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ke),C.bufferData(C.PIXEL_PACK_BUFFER,se.byteLength,C.STREAM_READ),A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ve),C.readPixels(U,V,G,L,we.convert(He),we.convert(De),0);let Te=D!==null?re.get(D).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,Te);let Ye=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await jh(C,Ye,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ke),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,se),C.deleteBuffer(Ke),C.deleteSync(Ye),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,V=0){let G=Math.pow(2,-V),L=Math.floor(A.image.width*G),se=Math.floor(A.image.height*G),ne=U!==null?U.x:0,ve=U!==null?U.y:0;te.setTexture2D(A,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,ne,ve,L,se),oe.unbindTexture()};let qs=C.createFramebuffer(),Ei=C.createFramebuffer();this.copyTextureToTexture=function(A,U,V=null,G=null,L=0,se=null){se===null&&(L!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=L,L=0):se=0);let ne,ve,me,Pe,He,De,Ke,Te,Ye,Ze=A.isCompressedTexture?A.mipmaps[se]:A.image;if(V!==null)ne=V.max.x-V.min.x,ve=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Pe=V.min.x,He=V.min.y,De=V.isBox3?V.min.z:0;else{let on=Math.pow(2,-L);ne=Math.floor(Ze.width*on),ve=Math.floor(Ze.height*on),A.isDataArrayTexture?me=Ze.depth:A.isData3DTexture?me=Math.floor(Ze.depth*on):me=1,Pe=0,He=0,De=0}G!==null?(Ke=G.x,Te=G.y,Ye=G.z):(Ke=0,Te=0,Ye=0);let Ne=we.convert(U.format),Ce=we.convert(U.type),rt;U.isData3DTexture?(te.setTexture3D(U,0),rt=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(te.setTexture2DArray(U,0),rt=C.TEXTURE_2D_ARRAY):(te.setTexture2D(U,0),rt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let nt=C.getParameter(C.UNPACK_ROW_LENGTH),It=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Cn=C.getParameter(C.UNPACK_SKIP_PIXELS),Bt=C.getParameter(C.UNPACK_SKIP_ROWS),$s=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ze.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),C.pixelStorei(C.UNPACK_SKIP_ROWS,He),C.pixelStorei(C.UNPACK_SKIP_IMAGES,De);let xt=A.isDataArrayTexture||A.isData3DTexture,rn=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let on=re.get(A),Gt=re.get(U),Yt=re.get(on.__renderTarget),ac=re.get(Gt.__renderTarget);oe.bindFramebuffer(C.READ_FRAMEBUFFER,Yt.__webglFramebuffer),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let Si=0;Si<me;Si++)xt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,re.get(A).__webglTexture,L,De+Si),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,re.get(U).__webglTexture,se,Ye+Si)),C.blitFramebuffer(Pe,He,ne,ve,Ke,Te,ne,ve,C.DEPTH_BUFFER_BIT,C.NEAREST);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(L!==0||A.isRenderTargetTexture||re.has(A)){let on=re.get(A),Gt=re.get(U);oe.bindFramebuffer(C.READ_FRAMEBUFFER,qs),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ei);for(let Yt=0;Yt<me;Yt++)xt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,on.__webglTexture,L,De+Yt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,on.__webglTexture,L),rn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Gt.__webglTexture,se,Ye+Yt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Gt.__webglTexture,se),L!==0?C.blitFramebuffer(Pe,He,ne,ve,Ke,Te,ne,ve,C.COLOR_BUFFER_BIT,C.NEAREST):rn?C.copyTexSubImage3D(rt,se,Ke,Te,Ye+Yt,Pe,He,ne,ve):C.copyTexSubImage2D(rt,se,Ke,Te,Pe,He,ne,ve);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else rn?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(rt,se,Ke,Te,Ye,ne,ve,me,Ne,Ce,Ze.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(rt,se,Ke,Te,Ye,ne,ve,me,Ne,Ze.data):C.texSubImage3D(rt,se,Ke,Te,Ye,ne,ve,me,Ne,Ce,Ze):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,se,Ke,Te,ne,ve,Ne,Ce,Ze.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,se,Ke,Te,Ze.width,Ze.height,Ne,Ze.data):C.texSubImage2D(C.TEXTURE_2D,se,Ke,Te,ne,ve,Ne,Ce,Ze);C.pixelStorei(C.UNPACK_ROW_LENGTH,nt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,It),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Cn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,$s),se===0&&U.generateMipmaps&&C.generateMipmap(rt),oe.unbindTexture()},this.initRenderTarget=function(A){re.get(A).__webglFramebuffer===void 0&&te.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?te.setTextureCube(A,0):A.isData3DTexture?te.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?te.setTexture2DArray(A,0):te.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){T=0,R=0,D=null,oe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function Cu(i){let e=ze.shadowmap_pars_fragment,t=e.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),n=e.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",t);if(t<0||n<0)throw Error("Unexpected shadow library");let s=i?9:13,r="";for(let c=0;c<s;c++){let l=c*2.39996323,h=Math.sqrt((c+.08)/s);r+="visibility+=texture2DCompare(shadowMap, shadowCoord.xy+disk*vec2("+(h*Math.cos(l)).toFixed(5)+","+(h*Math.sin(l)).toFixed(5)+`), refZ);
`}ze.lights_fragment_begin=ze.lights_fragment_begin.replaceAll("RE_Direct( directLight,","if ( directLight.visible ) RE_Direct( directLight,").replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.visible = directLight.color.r > .0001;"),ze.shadowmap_pars_fragment=e.slice(0,t)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
   vec2 px=vec2(1.)/shadowMapSize;
   vec2 diag=vec2(1.,-1.)*.00058;
   vec2 center=shadowCoord.xy;
   float refZ=shadowCoord.z;
   vec4 z=vec4(
    unpackRGBAToDepth(texture2D(shadowMap,center+diag)),
    unpackRGBAToDepth(texture2D(shadowMap,center-diag)),
    unpackRGBAToDepth(texture2D(shadowMap,center+diag.xx)),
    unpackRGBAToDepth(texture2D(shadowMap,center-diag.xx)));
   vec4 separation=max(vec4(0.),vec4(refZ)-z);
   float delta=max(0.,refZ-unpackRGBAToDepth(texture2D(shadowMap,center)));
   float gap=(dot(separation,vec4(1.))+delta)/max(1.,dot(step(vec4(.00055),separation),vec4(1.))+step(.00055,delta));
   float blocker=smoothstep(.002,.013,gap);
   float rad=clamp(.00025+.038*gap,.00026,.00248);
   vec2 disk=max(px*1.19,vec2(rad));
   refZ-=.000018+blocker*min(.00049,.23*rad);
   float visibility=0.;
   ${r}
   shadow=visibility/${s}.0;
   shadow=mix(shadow,1.,.062*smoothstep(.023,.065,gap));
   `+e.slice(n);let o="#if defined( USE_FOG ) && defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && (defined(STANDARD) || defined(LAMBERT))";ze.fog_pars_vertex+=`
`+o+`
varying vec3 vSunEye;varying vec3 vAirPath;
#endif
`,ze.fog_pars_fragment+=`
`+o+`
varying vec3 vSunEye;varying vec3 vAirPath;
#endif
`,ze.fog_vertex+=`
`+o+`
 vSunEye=(directionalShadowMatrix[0]*vec4(cameraPosition,1.)).xyz;vAirPath=mvPosition.xyz;
#endif
`;let a=i?5:8;ze.fog_fragment=`
  #ifdef USE_FOG
   float distanceFog=max(vFogDepth-4.,0.);
   float airFog=1.-exp(-fogDensity*distanceFog*.63);
   vec3 airColour=fogColor;
   ${o}
    vec3 rayDir=normalize(vAirPath);
    vec3 towardSun=directionalLights[0].direction;
    float facing=clamp(dot(rayDir,towardSun),0.,1.);
    float day=smoothstep(.04,2.4,directionalLights[0].color.r);
    float atmosphere=pow(facing,3.);
    
    float deck=1.-.62*smoothstep(6.,22.,cameraPosition.y);
    float hot=atmosphere*day*deck;
    if(hot>.042){
     // Single-scattering approximation. Samples lie between the camera and the shaded surface.
     vec3 start=vSunEye;
     vec3 slope=vDirectionalShadowCoord[0].xyz-start;
     float reach=min(1.,23./max(.01,length(vAirPath)));
     vec3 stepDir=slope*reach/${a}.0;
     float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     vec3 p=start+stepDir*(.22+.56*jitter);
     float lit=0.;
     for(int q=0;q<${a};q++){
      float w=texture2DCompare(directionalShadowMap[0],p.xy,p.z-.00024);
      vec2 guard=abs(p.xy-.5);
      lit+=mix(w,.52,smoothstep(.45,.5,max(guard.x,guard.y)));
      p+=stepDir;
     }
     vec3 honey=normalize(directionalLights[0].color+vec3(.005))*vec3(1.35,1.32,1.27);
     float glow=lit/${a}.0*hot*(1.-exp(-length(vAirPath)*.088));
     gl_FragColor.rgb+=glow*(.11+.19*atmosphere)*honey*(1.-gl_FragColor.rgb*.84);
    }
    airFog*=deck;
    airColour=mix(airColour,vec3(1.,.898,.71),hot*.55);
   #endif
   gl_FragColor.rgb=mix(gl_FragColor.rgb,airColour,clamp(airFog,0.,.58));
  #endif
 `}var Pu={},Du={value:1},zs;async function Ru(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),t=>t.charCodeAt(0));return new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async function Iu(){let[i,e,t]=window.gardenBake;delete window.gardenBake,zs=new In(await Ru(e),i,i,Dr),zs.minFilter=dn,zs.magFilter=Ft,zs.generateMipmaps=!0,zs.needsUpdate=!0,await Promise.all(Object.entries(t).map(async([n,s])=>Pu[n]=await Ru(s)))}function Bu(i){Du.value=+i}function Fa(i,e,t){let n=Pu[i+"|"+e],s=t.material,r=t.geometry.attributes.position.count;if(n&&n.length!==r)throw Error("Different model revision");let o=new Uint8Array(r*3);if(!n)o.fill(255);else for(let l=0;l<r;l++){let h=n[l];o[l*3]=h,o[l*3+1]=h,o[l*3+2]=h}if(t.geometry.setAttribute("color",new st(o,3,!0)),s.vertexColors=!0,!e.startsWith("Lawn")&&!i.startsWith("08")||s.userData.ground)return;s.userData.ground=!0;let a=s.onBeforeCompile,c=s.customProgramCacheKey();s.onBeforeCompile=(l,h)=>{a.call(s,l,h),Object.assign(l.uniforms,{castField:{value:zs},underleaf:Du}),l.fragmentShader=`uniform sampler2D castField;uniform float underleaf;
`+l.fragmentShader.replace("#include <lights_fragment_end>",`
   #include <lights_fragment_end>
   vec2 lawnHit=(cameraPosition-vViewPosition*mat3(viewMatrix)).xz*.025+.5;
   vec2 cover=texture2D(castField,lawnHit).rg;
   float inner=1.-smoothstep(.45,.5,max(abs(lawnHit.x-.5),abs(lawnHit.y-.5)));
   float edgeShade=inner*clamp(cover.x+.87*cover.y*underleaf,0.,.87);
   reflectedLight.indirectDiffuse*=1.-edgeShade;
   reflectedLight.directDiffuse*=1.-.69*edgeShade;
   reflectedLight.indirectSpecular*=1.-edgeShade;
  `)},s.customProgramCacheKey=()=>c+"-ground"}var{smoothstep:Uu}=ni,Fn={sunPath:{value:new B},dayRadiance:{value:null},lateRadiance:{value:null},lateFiltered:{value:null},phaseLight:{value:0},nightLight:{value:0},skyYaw:{value:new Je}},Ou={},Nu=new En,K0=null;async function Fu(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),l=>l.charCodeAt(0)),t=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=1024,s=512,r=n*s,o=new Uint16Array(4*r);if(t.length!==r*4)throw Error("Incomplete lighting data");for(let l=0;l<t.length;l+=n)for(let h=l+1;h<l+n;h++)t[h]+=t[h-1];let a=new Uint16Array(256*256);for(let l=110;l<137;l++)for(let h=0;h<256;h++)a[l*256+h]=pr.toHalfFloat(h*2**(l-128)/255);for(let l=0;l<r;l++){let h=t[3*r+l]<<8;o[l*4]=a[h+t[l]],o[l*4+1]=a[h+t[l+r]],o[l*4+2]=a[h+t[l+2*r]],o[l*4+3]=15360}let c=new In(o,n,s,Pt,yi);return c.mapping=Ps,c.colorSpace=Jn,c.wrapS=wn,c.minFilter=c.magFilter=Ft,c.needsUpdate=!0,c}async function q0(){if(!window.sprigs)return;let[i,e]=await Promise.all(window.sprigs.map(a=>Nu.loadAsync(a))),t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.image,0,0);let s=n.getImageData(0,0,1024,1024).data;n.drawImage(i.image,0,0);let r=n.getImageData(0,0,1024,1024),o=r.data;for(let a=0;a<o.length;a+=4){let c=75+1.36*o[a+1];o[a]=c*.98+(o[a]-o[a+1]*.79)*.51,o[a+1]=c,o[a+2]=c*.86+(o[a+2]-.52*o[a+1])*.31,o[a+3]=s[a]}n.putImageData(r,0,0),K0=t,delete window.sprigs}async function $0(){let i=window.surfaces||{};await Promise.all(Object.entries(i).map(async([e,[t,n,s]])=>{let[r,o]=await Promise.all([t,n].map(a=>Nu.loadAsync(a)));for(let a of[r,o])a.wrapS=a.wrapT=wn,a.anisotropy=4;Ou[e]={col:r,normal:o,mean:new B(...s)}})),delete window.surfaces}var ev=ze.envmap_physical_pars_fragment.replaceAll("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","vec4(probeLight(worldNormal,1.),1.)").replaceAll("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","vec4(probeLight(reflectVec,roughness),1.)"),tv=`
uniform float phaseLight,nightLight;
uniform sampler2D lateFiltered;
uniform mat3 skyYaw;
vec3 probeLight(vec3 v,float clarity){
 #if defined(ENVMAP_TYPE_CUBE_UV) && defined(USE_ENVMAP)
  vec3 direction=skyYaw*v;
  vec3 c=textureCubeUV(envMap,direction,clarity).rgb;
  if(phaseLight>.0001)c=mix(c,textureCubeUV(lateFiltered,direction,clarity).rgb,phaseLight);
  c=mix(c,vec3(dot(c,vec3(.23,.69,.08))),(1.-smoothstep(.06,.56,direction.y))*.55);
  c=mix(c,c*vec3(.84,.98,1.17),smoothstep(.0,.5,direction.y)*(1.-phaseLight));
  return c*mix(vec3(1.),vec3(.35,.54,.96),nightLight);
 #else
  return vec3(.4,.49,.55);
 #endif
}
vec3 photoGlass(vec3 dir,float r){
 vec3 c=probeLight(normalize(dir),r);
 return 1.14*c/(vec3(1.)+.36*c);
}`,Lu={stone:[3.6,.52,.18],brick:[3.65,.66,.38],grass:[2.6,.83,.31],wood:[1.67,.72,.18],road:[3.2,.85,.31],marble:[2.8,.23,.076]};function nv(i,e){let t=Ou[e==="marble"?"stone":e];if(!t||!Lu[e])return;let[n,s,r]=Lu[e];Object.assign(i.uniforms,{fieldAlbedo:{value:t.col},fieldDetail:{value:t.normal},fieldMean:{value:t.mean}}),i.fragmentShader=`uniform sampler2D fieldAlbedo,fieldDetail;uniform vec3 fieldMean;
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
  vec3 rawFilm=texture2D(fieldAlbedo,fieldUv).rgb;
  ${e==="grass"||e==="road"?`
   vec2 big=vec2(fieldUv.x*.219+fieldUv.y*.167,fieldUv.y*.219-fieldUv.x*.167);
   rawFilm=mix(rawFilm,texture2D(fieldAlbedo,big).rgb,.29);`:""}
  vec3 measured=clamp(rawFilm/max(fieldMean,vec3(.025)),.19,2.);
  float shadeG=dot(measured,vec3(.26,.62,.12));
  vec3 ratioG=mix(vec3(shadeG),measured,${e==="grass"?".39":".26"});
  diffuseColor.rgb*=mix(vec3(1.),clamp(ratioG*ratioG,.185,1.9),${s.toFixed(3)});
  vec3 grit=texture2D(fieldDetail,fieldUv).rgb;
  roughnessFactor=clamp(roughnessFactor+(grit.b-.61)*.30,.1,.99);
  vec2 dG=grit.rg*2.-1.;
  vec3 bumpG=mat3(viewMatrix)*(fieldU*dG.x+fieldV*dG.y);
  normal=normalize(normal+(bumpG-normal*dot(bumpG,normal))*${r.toFixed(3)});
 `)}function iv(i){if(!i?.isMeshStandardMaterial||i.userData.hasDaylight)return;i.userData.hasDaylight=!0;let e=i.onBeforeCompile,t=i.customProgramCacheKey(),n=i.userData.finish;i.customProgramCacheKey=()=>t+"-hdr6-"+n,i.onBeforeCompile=(s,r)=>{e.call(i,s,r),Object.assign(s.uniforms,Fn),s.fragmentShader=s.fragmentShader.replace("#include <envmap_physical_pars_fragment>",tv+`
`+ev),nv(s,n)}}var ku=`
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
}`;function sv(i){let e=new At;e.setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3));let t=new St({depthWrite:!1,uniforms:Fn,vertexShader:`varying vec3 dir;
   void main(){
    vec3 viewRay=vec3(position.xy/projectionMatrix[0][0],-1.);
    viewRay.y=position.y/projectionMatrix[1][1];
    dir=viewRay*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:ku+`
   uniform vec3 sunPath;
   varying vec3 dir;
   void main(){
    if(isOrthographic)discard;
    vec3 ray=normalize(dir);
    float up=clamp(ray.y,0.,1.);
    vec3 skyColour=visibleLight(vec3(ray.x,ray.y*.79+.143,ray.z));
    vec3 haze=mix(vec3(.62,.90,1.24),vec3(1.16,.80,.74),phaseLight);
    skyColour=mix(haze,skyColour,smoothstep(-.02,.10,up));
    vec3 air=mix(vec3(.71,1.00,1.29),vec3(.109,.35,.675),pow(smoothstep(-.042,.434,up),.45));
    skyColour=mix(air,skyColour,mix(.11,1.,phaseLight));
    vec3 dark=mix(vec3(.058,.107,.208),vec3(.004,.011,.034),smoothstep(0.,.62,up));
    // The disc and forward scattering sit behind geometry, in the live sun direction.
    float distanceSun=length(ray-sunPath);
    float disk=1.-smoothstep(.0041,.0055+fwidth(distanceSun),distanceSun);
    float halo=1.14*exp(-distanceSun*15.)+.155*exp(-distanceSun*3.8);
    vec3 sunTint=mix(vec3(1.,.94,.84),vec3(1.,.64,.28),phaseLight);
    skyColour+=sunTint*(3.9*halo+disk*9.)*pow(1.-nightLight,2.);
    gl_FragColor=vec4(mix(skyColour,dark,nightLight),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),n=new ct(e,t);n.frustumCulled=!1,n.renderOrder=1e4,n.name="Atmosphere",i.add(n)}async function zu(i,e,t){let n=window.canopy||window.avenue,[s,r]=await Promise.all([Fu(n[0]),Fu(n[1]),$0(),q0()]);delete window.canopy,delete window.avenue;let o=i.clippingPlanes;i.clippingPlanes=[];let a=new Ns(i);e.environment=a.fromEquirectangular(s).texture,Fn.lateFiltered.value=a.fromEquirectangular(r).texture,a.dispose(),i.clippingPlanes=o,Fn.dayRadiance.value=s,Fn.lateRadiance.value=r;let c={p:1.88,w:-.66,v:2.25,s:.14}[t];return Fn.skyYaw.value.setFromMatrix4(new lt().makeRotationY(c)),sv(e),document.body.dataset.light="hdr",{connect(){e.traverse(l=>{if(l.isMesh)for(let h of Array.isArray(l.material)?l.material:[l.material])h?.isShaderMaterial&&h.uniforms.behind&&(Object.assign(h.uniforms,Fn),h.fragmentShader=ku+`
`+h.fragmentShader.replace("float fresnel=.04+",`
       vec3 rFrost=reflect(-viewDir,n);
       vec3 skyFrost=visibleLight(rFrost)+visibleLight(rFrost+vec3(.06,.03,.01))+visibleLight(rFrost-vec3(.06,.03,.01));
       reflection=mix(reflection,skyFrost/(6.+skyFrost)*.63,.54*(1.-evening));
       float fresnel=.04+`)),iv(h)})},set(l,h,f,p,d){let g=Math.max(Uu(l,15.7,18.4),1-Uu(l,7.6,10.45));Fn.sunPath.value.copy(f.position).sub(f.target.position).normalize(),Fn.phaseLight.value=g,Fn.nightLight.value=h,e.environmentIntensity={p:.131,s:.113,v:.139,w:.145}[t]*(1-.53*g)*(1-h)+.019*h,p.intensity*=1-(t==="p"?.7:.59)*(1-h),d.intensity*=1-.41*(1-h),f.intensity*=1+(t==="p"?.16:.018)*(1-h),f.color.lerp(new Ie(16769983),.22*(1-g)*(1-h)),i.toneMappingExposure*=1+.17*h,p.intensity*=1+.35*h,i.toneMappingExposure*=1-{p:.058,s:.095,v:.13,w:.089}[t]*(1-h)}}}var La={yardSun:{value:null},yardLamp:{value:null},yardLevel:{value:new B}},Oa=!1,Ml={};async function Vu(){let i=window.bounceBake;if(delete window.bounceBake,!i)return!1;let[e,t,n]=i,s=new En;async function r(a){let c=await s.loadAsync(a);return c.colorSpace=Tn,c.generateMipmaps=!1,c.minFilter=c.magFilter=Ft,c}async function o(a){let c=Uint8Array.fromBase64?Uint8Array.fromBase64(n[a]):Uint8Array.from(atob(n[a]),l=>l.charCodeAt(0));Ml[a]=new Uint16Array(await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}try{let[a,c]=await Promise.all([r(e),r(t),...Object.keys(n).map(o)]);return La.yardSun.value=a,La.yardLamp.value=c,Oa=!0,!0}catch(a){return console.warn("Using live lighting only",a),!1}}function wl(i,e,t){let n=(1-t)*(.49+.51*Math.exp(-Math.pow((e-15.5)/4.5,2)));La.yardLevel.value.set(i&&Oa?1:0,n,t),document.body.dataset.bounce=Oa?i?"on":"off":"unavailable"}function Na(i,e,t){if(!Oa)return;let n=e.startsWith("Lawn")||i.startsWith("08");if(!n){if(!i.startsWith("05")||!Ml[e])return;let a=Ml[e],c=t.geometry;if(a.length!==c.index.count*2)return;t.geometry=c.toNonIndexed(),t.geometry.setAttribute("yardUV",new st(a,2,!0)),c.dispose()}let s=t.material;if(s.userData.hasBounce)return;s.userData.hasBounce=!0;let r=s.onBeforeCompile,o=s.customProgramCacheKey();s.customProgramCacheKey=()=>o+(n?"-yard":"-timber"),s.onBeforeCompile=(a,c)=>{r.call(s,a,c),Object.assign(a.uniforms,La),a.vertexShader=(n?"":"attribute vec2 yardUV;")+`varying vec2 vYard;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vYard=`+(n?"position.xz*.025+.5":"yardUV")+";"),a.fragmentShader=`uniform sampler2D yardSun,yardLamp; uniform vec3 yardLevel; varying vec2 vYard;
`+a.fragmentShader.replace("#include <aomap_fragment>",`
   #include <aomap_fragment>
   ${n?`float groundWeight=1.-smoothstep(.35,.484,max(abs(vYard.x-.5),abs(vYard.y-.5)));
   vec2 hit=(clamp(vYard,0.,1.)*506.+3.)/1024.;`:`float groundWeight=step(.0001,vYard.x);
   vec2 hit=vYard;`}
   vec3 lightDay=texture2D(yardSun,hit).rgb;
   vec3 lightLate=texture2D(yardLamp,hit).rgb;
   float weight=groundWeight*yardLevel.x;
   vec3 flux=.75*(lightDay*lightDay*yardLevel.y+lightLate*lightLate*yardLevel.z*.78);
   // Replace part of the original ambient approximation to keep deep joints dark.
   reflectedLight.indirectDiffuse*=1.-weight*(yardLevel.y*.34+yardLevel.z*.19);
   reflectedLight.indirectDiffuse+=weight*diffuseColor.rgb*flux*${n?"1.29":"1.88"};
   `)}}var Gu={type:"change"},Sl={type:"start"},Qu={type:"end"},ka=new ws,Hu=new Jt,rv=Math.cos(70*ni.DEG2RAD),_t=new B,Zt=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},El=1e-6,za=class extends Cr{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Sn.ROTATE,MIDDLE:Sn.DOLLY,RIGHT:Sn.PAN},this.touches={ONE:bn.ROTATE,TWO:bn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new ln,this._lastTargetPosition=new B,this._quat=new ln().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $n,this._sphericalDelta=new $n,this._scale=1,this._panOffset=new B,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new B,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=av.bind(this),this._onPointerDown=ov.bind(this),this._onPointerUp=cv.bind(this),this._onContextMenu=mv.bind(this),this._onMouseWheel=uv.bind(this),this._onKeyDown=fv.bind(this),this._onTouchStart=dv.bind(this),this._onTouchMove=pv.bind(this),this._onMouseDown=lv.bind(this),this._onMouseMove=hv.bind(this),this._interceptControlDown=gv.bind(this),this._interceptControlUp=vv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gu),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;_t.copy(t).sub(this.target),_t.applyQuaternion(this._quat),this._spherical.setFromVector3(_t),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Zt:n>Math.PI&&(n-=Zt),s<-Math.PI?s+=Zt:s>Math.PI&&(s-=Zt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(_t.setFromSpherical(this._spherical),_t.applyQuaternion(this._quatInverse),t.copy(this.target).add(_t),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=_t.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=_t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ka.origin.copy(this.object.position),ka.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ka.direction))<rv?this.object.lookAt(this.target):(Hu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ka.intersectPlane(Hu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>El||8*(1-this._lastQuaternion.dot(this.object.quaternion))>El||this._lastTargetPosition.distanceToSquared(this.target)>El?(this.dispatchEvent(Gu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zt/60*this.autoRotateSpeed*e:Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){_t.setFromMatrixColumn(t,0),_t.multiplyScalar(-e),this._panOffset.add(_t)}_panUp(e,t){this.screenSpacePanning===!0?_t.setFromMatrixColumn(t,1):(_t.setFromMatrixColumn(t,0),_t.crossVectors(this.object.up,_t)),_t.multiplyScalar(e),this._panOffset.add(_t)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;_t.copy(s).sub(this.target);let r=_t.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ov(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function av(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function cv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qu),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function lv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Sn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Sn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Sn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Sl)}function hv(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function uv(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(Sl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qu))}function fv(i){this.enabled!==!1&&this._handleKeyDown(i)}function dv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case bn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case bn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case bn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Sl)}function pv(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function mv(i){this.enabled!==!1&&i.preventDefault()}function gv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wu(i,e,t){let n=new Fi,s=[],r=[];for(let d=0;d<4;d++){let g=2.4*d,y=Math.cos(g),m=Math.sin(g),u=d%2?.007:.004;s.push(y*.011-m*u,0,m*.011+y*u,y*.011+m*u,0,m*.011-y*u,y*.041,.92-d*.091,m*.041);for(let _=0;_<3;_++)r.push(y*.52,.87,m*.52)}n.setAttribute("position",new Mt(s,3)),n.setAttribute("normal",new Mt(r,3));let o=8077,a=()=>((o=Math.imul(o,1664525)+1013904223)>>>0)/4294967296,c=t?26e3:81600,l=new Float32Array(c*4);for(let d=0;d<c;d++){let g=a()*12.6,y=a()*12.6;l[4*d]=g,l[4*d+1]=y,l[4*d+2]=(.042+.084*a())*(.925+.117*Math.sin(g*3.23+y)*Math.sin(y*4.7-g)),l[4*d+3]=a()*6.28318}n.setAttribute("seedPoint",new jn(l,4)),n.instanceCount=c,n.boundingSphere=new Dn(new B(0,0,-.78),7.66);let h=new Bi({color:8957010,side:dt});h.customProgramCacheKey=()=>"yard-sward-v1",h.onBeforeCompile=d=>{d.uniforms.lawnTime=e,d.vertexShader=`attribute vec4 seedPoint; varying vec3 bladeColour;uniform float lawnTime;
`+d.vertexShader.replace("#include <beginnormal_vertex>",`
    float cs=cos(seedPoint.w),sn=sin(seedPoint.w);
    mat2 orient=mat2(cs,sn,-sn,cs);
    vec3 objectNormal=normal;
    objectNormal.xz=orient*normal.xz;
   `).replace("#include <begin_vertex>",`
    #include <begin_vertex>
    // Reuse the same world-aligned seeds. Blades vanish before a cell wraps behind the viewer.
    vec2 focus=cameraPosition.xz-vec2(viewMatrix[0][2],viewMatrix[2][2])*3.58;
    vec2 root=seedPoint.xy+12.6*floor((focus-seedPoint.xy)/12.6+.5);
    vec2 bounds=min(root-vec2(-12.99,-19.34),vec2(23.24,8.62)-root);
    float turf=smoothstep(.0,.13,min(bounds.x,bounds.y));
    float reach=turf*(1.-smoothstep(4.05,6.27,distance(focus,root)))*(1.-smoothstep(4.,9.,cameraPosition.y));
    vec2 off=orient*position.xz*mix(.19,1.,reach);
    float gust=sin(lawnTime*1.8+root.x*3.3+root.y*1.58)+.42*sin(lawnTime*3.7-root.y*6.);
    off.x+=position.y*.011*(gust+.45);
    transformed=vec3(root.x+off.x,position.y*seedPoint.z*reach-.002,root.y+off.y);
    float yellow=fract(seedPoint.w*3.711);
    bladeColour=mix(vec3(.38,.46,.32),mix(vec3(1.01,1.42,.92),vec3(2.52,1.95,1.04),yellow),position.y);
    bladeColour*=.94+.26*sin(root.x*2.2-root.y*4.3)*cos(root.x*5.2+root.y*2.4);
   `),d.fragmentShader=`varying vec3 bladeColour;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=bladeColour;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)};let f=new ct(n,h);f.name="Lawn \xB7 near blades",f.frustumCulled=!1,f.receiveShadow=!0,Fa("08 Meadow","Bunch",f),Na("08 Meadow","Bunch",f);let p=h.onBeforeCompile;return h.onBeforeCompile=(d,g)=>{p(d,g),d.vertexShader=d.vertexShader.replace("vYard=position.xz*.025+.5;","").replace("vec2 bounds=min(",h.userData.hasBounce?"vYard=root*.025+.5; vec2 bounds=min(":"vec2 bounds=min(")},i.add(f),f}function Xu(i,e,t,n){let s=n?210:580,r=[],o=[],a=246,c=()=>((a=Math.imul(a,1664525)+1013904223)>>>0)/4294967296;for(let[E,M,b,T,R]of e)if(!(E>23.2)){o.push([E,-M,T]);for(let D=0;D<s;D++){let w=6.283*c(),x=.077+.595*Math.pow(c(),1.43),P=T*(1+.18*Math.sin(w*3+.55*E)+.11*Math.cos(w*6-M)),O=T*(.054+c()*.13)*(1-x*.69);r.push(E+P*x*Math.cos(w),-M+P*x*Math.sin(w),O,6.283*c())}}let l=new Fi,h=[],f=[],p=[];for(let E=0;E<3;E++){let M=E*2.399,b=Math.cos(M),T=Math.sin(M);for(let[R,D,w]of[[0,-.008,0],[0,.008,0],[.63,-.006,.017],[.63,.006,.017],[.91,0,.054]])h.push(b*w+T*D,R,T*w-b*D),f.push(.55*b,.83,.55*T),p.push(R,0)}let d=[];for(let E=0;E<3;E++)for(let M of[0,1,2,2,1,3,2,3,4])d.push(M+E*5);l.setIndex(d),l.setAttribute("position",new Mt(h,3)),l.setAttribute("normal",new Mt(f,3)),l.setAttribute("bud",new jn(new Float32Array(r),4)),l.instanceCount=r.length/4;let g=new Bi({color:7836488,side:dt});g.onBeforeCompile=E=>{E.uniforms.windAtRoot=t,E.vertexShader=`uniform float windAtRoot;attribute vec4 bud;varying vec3 tint;
`+E.vertexShader.replace("#include <begin_vertex>",`
   float c=cos(bud.w),ss=sin(bud.w);
   vec2 tip=mat2(c,ss,-ss,c)*position.xz;
   tip.x+=position.y*position.y*(.012+.035*sin(windAtRoot*1.93+bud.x*.94+bud.y*2.68));
   vec3 transformed=vec3(bud.x+tip.x,bud.z*position.y-.002,bud.y+tip.y);
   tint=mix(vec3(.12,.18,.075),mix(vec3(1.7,1.47,.74),vec3(.78,1.,1.1),fract(bud.w*7.3)),position.y);
  `),E.fragmentShader=`varying vec3 tint;
`+E.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=tint;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`)};let y=new ct(l,g);y.receiveShadow=!0,y.frustumCulled=!1,i.add(y);let m=new Kn(1,1);m.rotateX(-Math.PI/2);let u=new St({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:"varying vec2 coord; void main(){coord=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 coord; void main(){float r=dot(coord,coord);gl_FragColor=vec4(.05,.046,.018,.54*exp(-217.*r)+.28*exp(-25.*r));}"}),_=new yr(m,u,o.length);o.forEach(([E,M,b],T)=>_.setMatrixAt(T,new lt().makeScale(b*1.62,1,b*1.62).setPosition(E,.003,M))),_.renderOrder=1,i.add(_)}var mn={value:0},Hi={value:new B(-.5,.7,.5)},Yu={value:0};var bl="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";function xv(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(bl):Uint8Array.from(atob(bl),b=>b.charCodeAt(0)),t=new DataView(e.buffer),n=i?5164:e.length/16,s=n*2,r=new Float32Array(s*12),o=new Uint8Array(s*8),a=new Int8Array(s*16),c=new Int8Array(s*12),l=new Uint32Array(s*6),h=724;function f(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}let p=new B,d=new B,g=new B,y=new B,m=new B,u=new B,_=new B,E=(b,T)=>b.set(t.getInt8(T)/125,t.getInt8(T+1)/125,t.getInt8(T+2)/125);for(let b=0;b<n;b++){let T=b*16;p.set(t.getInt16(T,!0)/6500,t.getInt16(T+2,!0)/6500,t.getInt16(T+4,!0)/6500),E(d,T+6).normalize(),E(g,T+9).normalize(),y.crossVectors(g,d).normalize();let R=(.059+f()*.056)*(i?1.23:1);for(let D=0;D<2;D++){let w=b*2+D,x=w*4;m.copy(d).multiplyScalar(D?.08:1).addScaledVector(y,D?-1:.27).addScaledVector(g,.44*(f()-.5)).normalize(),u.crossVectors(g,m).normalize().applyAxisAngle(m,(f()-.5)*1.6),_.crossVectors(m,u).normalize();let P=(.263+.088*f())*R;for(let O=0;O<4;O++){let N=x+O,k=O&1?1:-1,W=O>>1;r[N*3]=p.x+m.x*R*W+u.x*k*P,r[N*3+1]=p.y+m.y*R*W+u.y*k*P-.004*W,r[N*3+2]=p.z+m.z*R*W+u.z*k*P,c[N*3]=127*_.x,c[N*3+1]=127*_.y,c[N*3+2]=127*_.z,o[2*N]=(O&1)*255,o[2*N+1]=W*255,a[4*N]=t.getInt8(T+12),a[4*N+1]=t.getInt8(T+13),a[4*N+2]=t.getInt8(T+14),a[4*N+3]=t.getUint8(T+15)>>1}l.set([x,x+1,x+2,x+2,x+1,x+3],w*6)}}let M=new At;return M.setIndex(new st(l,1)),M.setAttribute("position",new st(r,3)),M.setAttribute("uv",new st(o,2,!0)),M.setAttribute("normal",new st(c,3,!0)),M.setAttribute("skyOpen",new st(a,4,!0)),M.computeBoundingSphere(),M.boundingSphere.radius+=.24,M}var Av=`
 vec3 worldTip=(modelMatrix*vec4(position,1.)).xyz;
 float t=leafTime;
 float front=dot(worldTip.xz,vec2(.53,.29));
 float gust=.63+.35*sin(.6*t-.5*front);
 float bend=smoothstep(.9,4.4,position.y);
 float flap=sin(t*4.13+worldTip.x*4.+worldTip.y*5.3);
 transformed.x+=gust*bend*(.067*sin(t*1.17+front)+.017*flap);
 transformed.y+=.014*gust*bend*cos(t*2.1+worldTip.z*2.4);
 transformed.z+=.027*gust*bend*sin(t*1.13+front);
`;function Ju(i,e,t,n){let s=xv(t),r=new fn({map:i.leaves_diff,side:dt,alphaToCoverage:!0,alphaTest:.5}),o={value:new Ie},a={value:new Ie};r.customProgramCacheKey=()=>"param-leaves-1",r.onBeforeCompile=l=>{Object.assign(l.uniforms,{leafTime:e,keyDir:Hi,keyRadiance:o,atmos:a,night:mn}),l.vertexShader=`uniform float leafTime,night;uniform vec3 keyDir,keyRadiance,atmos;attribute vec4 skyOpen;varying vec3 leafLit;varying vec2 leafUV;
`+l.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    ${Av}
    leafUV=uv;
    vec3 axis=normalize(mat3(modelMatrix)*normal);
    vec3 viewRay=normalize(cameraPosition-worldTip);
    vec3 outward=mat3(modelMatrix)*skyOpen.xyz/length(modelMatrix[1].xyz);
    float lightDepth=dot(outward,keyDir);
    float exposure=smoothstep(-.03,.92,skyOpen.w*.81+.77*lightDepth);
    float sky=.23+.97*sqrt(skyOpen.w);
    float fleck=.5+.5*sin(dot(axis,vec3(76.,58.,81.)));
    float face=dot(faceforward(axis,-viewRay,axis),keyDir);
    float transmit=max(0.,-face);
    float halo=pow(max(0.,dot(-viewRay,keyDir)),4.);
    float side=clamp(.32+.47*face,.0,.88);
    vec3 fresh=mix(vec3(.61,.86,.62),vec3(1.17,1.,.55),.25*fleck+.75*skyOpen.w);
    vec3 diffuse=atmos*(.22+.86*sky)*fresh;
    vec3 subsurface=vec3(1.15,1.,.48)*(.48+1.04*halo)*transmit;
    vec3 beam=keyRadiance*(.045+exposure*(.68+.27*fleck))*(side*fresh+subsurface);
    float sheen=pow(max(0.,dot(reflect(-keyDir,axis),viewRay)),22.);
    leafLit=(diffuse+beam+.27*sheen*exposure*keyRadiance)*(.81+.32*fleck);
   `),l.fragmentShader=`varying vec3 leafLit;varying vec2 leafUV;
`+l.fragmentShader.replace("#include <map_fragment>",`
    vec2 q=leafUV*2.-1.;
    float k=1.-q.y*q.y;
    float mask=(k*(.93-.21*q.y)-q.x*q.x);
    float width=max(.07,fwidth(mask)*.8);
    diffuseColor.a=smoothstep(-width,width,mask);
    if(diffuseColor.a<.025)discard;
    vec2 sampleUV=vec2(726.,1024.-289.)+vec2(104.,106.)*leafUV.y+vec2(34.,-34.)*q.x*k*.74;
    vec3 pigment=texture2D(map,sampleUV/1024.).rgb;
    pigment=clamp(pigment,vec3(.024,.049,.013),vec3(.25,.32,.15));
    diffuseColor.rgb*=pigment*leafLit;
   `).replace("#include <alphatest_fragment>","")};let c=new Ts({depthPacking:Ca,side:dt});return c.onBeforeCompile=l=>{l.vertexShader=`varying vec2 coord;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coord=uv;`),l.fragmentShader=`varying vec2 coord;
`+l.fragmentShader.replace("#include <alphatest_fragment>","if(dot(coord-.5,coord-.5)>.195)discard;")},{plant(l,h,f){let p=r.clone();p.onBeforeCompile=r.onBeforeCompile,p.customProgramCacheKey=r.customProgramCacheKey,p.color.copy(f);let d=new ct(s,p);d.matrixAutoUpdate=!1,d.matrix.copy(h),d.castShadow=!0,d.customDepthMaterial=c,d.name="Beech leaves",l.add(d)},update(){o.value.copy(n.color).multiplyScalar(n.intensity*.655),a.value.setRGB(.3,.369,.423).multiplyScalar(1-mn.value*.91)}}}async function Zu(i,e,t,n,s){let[r,o,a,c]=window.grove;delete window.grove;let l=Uint8Array.fromBase64?Uint8Array.fromBase64(a):Uint8Array.from(atob(a),b=>b.charCodeAt(0)),h=await new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),f=new En,p={};await Promise.all(Object.keys(c).filter(b=>b!=="leaves_nor_gl"&&b!=="leaves_alpha").map(async b=>{let T=p[b]=await f.loadAsync(c[b].startsWith("data:")?c[b]:"data:image/jpeg;base64,"+c[b]);T.wrapS=T.wrapT=wn,T.anisotropy=4,b.includes("diff")&&(T.colorSpace=Et)}));let d={},g=0;for(let[b,T,R]of o){let D=new Int16Array(h,g,T*5),w=new Float32Array(T*3),x=new Float32Array(T*2);g+=T*10;for(let O=0;O<T;O++){for(let N=0;N<3;N++)w[O*3+N]=D[O*5+N]/6200;for(let N=0;N<2;N++)x[O*2+N]=D[O*5+3+N]/6200}let P=d[b]=new At;P.setAttribute("position",new st(w,3)),P.setAttribute("uv",new st(x,2)),P.setIndex(new st(new Uint16Array(h,g,R*3),1)),g+=R*6,P.computeVertexNormals(),P.computeBoundingSphere()}let y=new qn({map:p.diff,normalMap:p.nor_gl,normalScale:new ke(.73,.73),roughness:.88,color:15327696,side:dt}),m=new qn({color:7361083,roughness:.88,side:dt}),u=new cn;u.name="07 Tree canopy",i.add(u);let _=Ju(p,e,n,s),E=new qn({color:7365448,roughness:.85,side:dt}),M=[[20.7,-10.6,1.12],[15.8,-12.2,1.43],[19.8,2.72,1.38],[15.72,2.49,.94],[7.8,-17.8,1.33],[-9.85,-17.26,1.39],[-8.03,6.2,.85],[43.3,-10.44,1.95],[40.1,-15.93,1.56],[43.2,-33.6,1.82]];for(let[b,[T,R,D]]of M.entries())r.push([T,-R,b*2.17,D,.97+.08*Math.cos(b),b%3===1,.92+Math.sin(b)*.14]);for(let[b,[T,R,D,w,x,P,O]]of r.entries()){let N=new Rt;N.position.set(T,-.016,-R),N.rotation.y=D,N.scale.set(w*x*(1.08+.13*Math.sin(D*7.2)),w,w*(P?1.08:.96)*(.97+.12*Math.cos(D*3.8))),N.updateMatrix();let k=new Ie(P?15267798:16771758).multiplyScalar((P?1.46:1.74)*O);_.plant(u,N.matrix,k);for(let W of[n||b>=18?"trunklow":"trunk",n||b>=18?"branchlow":"branchmid"]){let z=new ct(d[W],W.startsWith("trunk")?y:E);z.castShadow=z.receiveShadow=!0,z.matrixAutoUpdate=!1,z.matrix.copy(N.matrix),u.add(z)}}return Xu(u,r,e,n),{group:u,sync(){return _.update(),!1}}}function ju(i,e){let t=new Float32Array(e*16*4),n=new In(t,16,e,Pt,nn),s=new St({transparent:!0,depthWrite:!1,side:dt,uniforms:{bones:{value:n},night:mn},vertexShader:`varying vec2 worldXZ;flat varying int actor;attribute float walker;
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
    }`});s.forceSinglePass=!0;let r=new At,o=new st(new Float32Array(e*12),3),a=[],c=[];for(let g=0;g<e;g++){let y=g*4;a.push(y,y+1,y+2,y,y+2,y+3),c.push(g,g,g,g)}r.setIndex(a),r.setAttribute("position",o),r.setAttribute("walker",new Mt(c,1));let l=new ct(r,s);l.frustumCulled=!1,l.renderOrder=-1,i.add(l);let h,f,p,d;return{begin(g,y,m,u,_){g===0&&r.setDrawRange(0,0),r.setDrawRange(0,(g+1)*6);let E=Hi.value;f=-E.x/Math.max(.32,E.y),p=-E.z/Math.max(.32,E.y),h=64*g,d=m;let M=1.8+2.05*Math.abs(f),b=1.8+2.05*Math.abs(p),T=_.x*_.y,R=_.z*_.y;for(let D=0;D<4;D++){let w=f+(D>=2?.5:-.5)*M,x=p+(D===1||D===2?.5:-.5)*b;o.setXYZ(g*4+D,y+w,m+.016+w*T+x*R,u+x)}},point(g,y,m,u,_,E){let M=y.elements,b=M[1]*m+M[5]*u+M[9]*_+M[13]-d,T=h+4*g;t[T]=M[0]*m+M[4]*u+M[8]*_+M[12]+b*f,t[T+1]=M[2]*m+M[6]*u+M[10]*_+M[14]+b*p,t[T+2]=E},end(){o.needsUpdate=!0,n.needsUpdate=!0}}}var qu=[[-110,0,67,67,0],[-109,21,47,78,1],[-105,32,12,87,2],[-96,44,-16,90,3],[-86,52,-39,88,2],[-81,55,-50,87,1],[-76,57,-58,88,6],[-72,58,-66,89,3],[-68,59,-71,89,6],[-62,61,-77,88,3],[-57,62,-81,87,3],[-54,63,-84,87,11],[-49,66,-86,87,23],[-45,68,-88,87,25],[-41,69,-90,87,23],[-28,72,-94,86,14],[-13,73,-98,85,7],[-6,74,-99,85,6],[1,74,-100,89,6],[8,74,-101,91,4],[27,75,-102,89,2],[42,75,-101,85,2],[52,74,-98,81,1],[62,71,-94,78,0],[73,66,-89,70,0],[84,59,-82,63,0],[95,49,-71,53,0],[104,36,-58,41,0],[110,24,-44,27,0],[114,11,-26,9,0],[115,0,-9,-9,0]],yv=[qu.map((i,e)=>e),[0,2,3,5,6,8,10,11,13,15,17,18,20,21,23,24,25,26,28,30],[0,3,8,10,13,17,19,21,23,25,27,30],[0,3,9,14,20,24,27,30]],Tl=new Map,jt=i=>Math.min(1,Math.max(0,i));function Mv(i,e){let t=i*4+e;if(Tl.has(t))return Tl.get(t);let n=[28,18,10,7][e],s=yv[e],r=[],o=[],a=i===0,c=i===3,l=i===5,h=[13,9,2,15,12,21][i],f=[1,.945,1.018,.98,.934,.985][i],p=[1,.86,1.14,.98,.9,1.05][i],d=[.87,.68,1.02,.77,.73,.815][i],g=[1,.911,.98,1.028,.987,.91][i];for(let m=0;m<s.length;m++){let[u,_,E,M,b]=qu[s[m]];for(let T=0;T<n;T++){let R=T*2*Math.PI/n,D=Math.cos(R),w=Math.sin(R),x=Math.max(0,D),P=jt((u+45-98*D)/20)*jt((u+108)/41),O=jt((u-43)/72),N=x**(u<-55?13:33),k=jt((-58-u)/42),W=(M-E)*.5,z=w*_*(1-.08*k*D),j=E+W*(1+D)+b*N*d,H=u<0?u*g:u;j+=jt((-u-72)/27)*((p-1)*39-12*jt((-u-96)/16)),u<0&&(H+=jt((-u-71)/26)*Math.min(1,(87-j)/89)*12),i===2&&u>20&&(j-=x*6*jt((u-20)/48)),i===5&&u<0&&(j+=3*x*jt((-u-19)/30));let q=x**3*Math.exp(-(((u-72)/23)**2)),ue=a?q*(22+6*w):c?q*(13-8*w):0,fe=P*(l?6.8:c?3.8:a?2.1:.7)*(.6*Math.sin(7*R+u*.19)+.52*Math.cos(5*R-u*.31)),Be=P*(h*.71+fe);if(_>0){z+=w*Be*(1-O**5),j+=D*Be*(1-O**5)+ue,a&&(j+=x**4*(u===73?6:u===62?2:u===52?-3:0)),i===5&&(j+=x**2*jt((u-10)/29)*jt((99-u)/36)*9),H+=O*(h+fe*(1-O**5))+.23*ue,z+=(a?-9:c?6:0)*O*O;let Qe=Math.exp(-((j+4)**2/210+(u+29)**2/540));if(z+=Math.sign(w)*Qe*(l?5:12),i===4||c){let We=jt((.41-D)*2.4)*jt((104-u)/52)*jt((u+109)/35);z+=w*We*(c?12:18),j+=Math.min(0,D)*We*(c?13:24)}}else u>0&&(H+=h,z+=a?-9:c?6:0);if(r.push(.001*z*f,.001*H,.001*j),m){let Qe=m*n+T,We=m*n+(T+1)%n;o.push(Qe-n,Qe,We-n,Qe,We,We-n)}}}let y={p:new Float32Array(r),index:new Uint16Array(o),height:(115+h)*.001};return Tl.set(t,y),y}var wv={welcome:0,terrace:4,court:5,books:0,coffee:3,team:2,grow:1,care:1,forum:3};function $u(i,e){return wv[i.guide?.story.id]??(e>>>12)%6}var Qi=new B,ii=new B,Wi=new B,Ev=new B(0,1,0),_l=new B,Ku=new B;function ef(i,e,t,n,s,r,o=0,a=0,c=0,l=Ev){let h=Mv(s,r);ii.copy(n).applyAxisAngle(l,o),Qi.copy(l).applyAxisAngle(ii,-a),Wi.crossVectors(Qi,ii),ii.applyAxisAngle(Wi,c),Qi.applyAxisAngle(Wi,c),i.form(e,ii,Qi,Wi,t,h);let f=(d,g,y)=>e.clone().addScaledVector(ii,d*t).addScaledVector(Qi,g*t).addScaledVector(Wi,y*t),p=f(0,h.height,0);if(s===1)_l.copy(e).addScaledVector(Wi,-.099*t).addScaledVector(Qi,.004*t),Ku.copy(_l).addScaledVector(Wi,-.042*t).addScaledVector(Qi,.012*t),i.ball(_l,Ku,.04*t,.038*t,ii,r?8:12),i.ball(f(0,-.033,-.113),f(0,.061,-.137),.053*t,.043*t,ii,r?8:14);else if(s===4||s===3){let d=s===4,g=d?-.193:-.138;i.loft(f(0,.047,-.048),f(.003,g,-.063),[[-.11,0],[.06,.063,.037],[.32,.083,.056],[.65,.088,.059],[.89,d?.082:.07,.05],[.96,d?.074:.054,.037],[1,0,0]],ii,t,r?10:16)}return p}var Sv=[[-.145,0],[0,.085,.101],[.17,.089,.102],[.32,.086,.095],[.61,.074,.084],[.82,.069,.073],[.87,.071,.072,.003],[.91,.067,.069],[.98,.067,.069,-.003],[1.05,.056,.058],[1.12,0]],bv=[[-.133,0],[-.073,.052,.051],[.006,.066,.069],[.073,.064,.066],[.11,.07,.07,.004],[.16,.065,.066],[.31,.068,.076,.008],[.52,.063,.066,.005],[.8,.057,.057],[.862,.056,.058,-.003],[.891,.059,.06,.001],[.915,.057,.056],[.951,.059,.061,.003],[.986,.058,.06],[1.002,.054,.056],[1.012,0]],Tv=[[-.129,0],[-.062,.054,.052],[0,.061,.063],[.08,.059,.064],[.132,.061,.065,.003],[.31,.061,.071,.008],[.64,.052,.059,.003],[.783,.047,.052],[.881,.051,.053],[.934,.05,.053],[.941,.039,.038],[1.018,.038,.039],[1.08,0]],_v=[[-.188,0],[-.136,.042],[-.067,.066,.071],[.018,.073,.083],[.167,.073,.08],[.37,.068,.073],[.62,.061,.063],[.82,.057,.059],[.879,.059,.06,.001],[.928,.055,.058],[1.015,.054,.057],[1.093,.04,.041],[1.18,0]],Cv=[[-.18,0],[-.132,.04],[-.067,.067,.072],[.08,.075,.081],[.31,.072,.075],[.529,.066,.071],[.571,.069,.072],[.602,.069,.072],[.606,.051,.053],[.801,.045,.045],[1,.042],[1.113,0]],Rv=[[-.17,0],[-.074,.041,.047],[.002,.055,.058],[.085,.056,.057],[.124,.059,.06,.002],[.188,.055,.057],[.32,.057,.057],[.58,.049,.051],[.786,.044,.045],[.826,.047,.047],[.86,.045,.045],[.87,.038,.039],[.985,.038,.039],[.99,.027,.027],[1.055,0]],Pv=[[-.148,0],[0,.041,.042],[.134,.046,.046],[.279,.045,.043],[.6,.034,.036],[.91,.027,.028],[1,.026],[1.083,0]],Dv=[[-.24,0],[0,.029,.021],[.26,.041,.029],[.53,.043,.027],[.76,.037,.025,.006],[.935,.031,.022,.013],[1,.021,.014,.018],[1.035,0]],Iv=[[-.003,0,0,.062],[.004,.051,.134,.062],[.145,.054,.136,.063],[.184,.053,.136,.063],[.213,.052,.132,.063],[.33,.054,.132,.062],[.432,.053,.125,.056],[.51,.051,.108,.043],[.589,.051,.089,.028],[.706,.05,.071,.013],[.804,.049,.061,.005],[.89,.048,.056],[.96,.045,.05],[1,.04,.045],[1.015,0]],Bv=i=>i.filter((e,t)=>t===0||t===i.length-1||t%2===1),Uv=i=>i.filter((e,t)=>t!==0&&t!==i.length-1?t%3!==2:!0),Va=[Sv,bv,Tv,_v,Cv,Rv,Pv,Dv,Iv],Fv=i=>i.filter((e,t)=>t===0||t===i.length-1||t%4===2),Lv=[Va,Va.map(Uv),Va.map(Bv),Va.map(Fv)];function tf(i,e,t){let n=Lv[i];return{thigh:n[0],calf:n[t?2:1],arm:n[e?4:3],lower:n[e?6:5],hand:n[7],foot:n[8]}}var Cl=new Map;function nf(i,e,t){let n=i*8+4*Number(e)+t;if(Cl.has(n))return Cl.get(n);let s=i===1,r=i===2,o=i===3,a=s?-.37:r?-.55:o?-.124:-.165,c=s?.192:r?.209:o?.159:e?.158:.173,l=s?.143:r?.181:o?.113:.13,h=[[a,0],[a,c,l],[a+.015,c+.002,l+.001],[a+.02,c,l],[a*.42,s?.18:.171,r?.14:.126],[.041,.169,.13],[.1,.163,.119],[.147,.168,.122,.002],[.207,.162,.119],[.354,e?.142:.156,.112],[.51,e?.152:.17,.12,.004],[.672,.184,.135,.006],[.788,.204,.125,.006],[.84,.211,.115,.003],[.876,.208,.108],[.902,.198,.102],[.928,.169,.095],[.951,.133,.084],[.973,.103,.077],[.987,.083,.068],[.996,.071,.065],[1.003,.073,.066],[1.023,.07,.063],[1.026,.054,.055],[1.059,0]],f=t===0?h:h.filter((p,d)=>(t===1?[0,1,3,4,5,7,9,11,12,13,15,16,18,19,20,22,24]:t===2?[0,1,4,6,9,11,13,15,16,19,22,24]:[0,1,6,9,13,16,19,24]).includes(d));return Cl.set(n,f),f}var sf=[3487870,5922752,6975406,10330854,4277647,7567568,8357307,6251417,3092848,9080792,10857448,5462184,4870064,9475548];var Vs=B,Gs=Ie,Rl=1,Pl={mode:"color"},Ov=new Gs(2630441),Nv=sf.map(i=>new Gs(i)),kv=new Gs(16775661),zv=new Gs(16777215),rf=.8;function af(i,e){return Pl.mode==="charcoal"?e.copy(Ov):e.copy(Pl.mode==="ivory"?kv:Nv[i]).lerp(zv,Pl.mode==="ivory"?0:.045*mn.value)}var cf=`
attribute float personId;
varying vec2 snIdentity;
vec2 encodedPerson(){return vec2(mod(personId,256.),floor(personId/256.))/255.;}
`,Vv=new St({side:dt,vertexShader:cf+`
 void main(){
  snIdentity=encodedPerson();
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`varying vec2 snIdentity;
 void main(){gl_FragColor=vec4(snIdentity,0.,1.);}`});function of(i,e){i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=cf+t.vertexShader.replace("#include <begin_vertex>",`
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
   #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"figure-outline-80"}function lf(i,e){let t=new At,n={snBodyMask:{value:null},snSize:{value:new ke(1,1)},snScale:{value:1},snFlat:{value:0},snOn:{value:0}},s={side:dt,transparent:!0,toneMapped:!1,forceSinglePass:!0},r=new fn({...s,vertexColors:!0,opacity:rf,colorWrite:!1}),o=new fn({...s,vertexColors:!0,opacity:rf,depthWrite:!1});of(r,n),of(o,n);let a=[r,o];a.isMeshBasicMaterial=!0,Object.defineProperty(a,"clippingPlanes",{set(ee){r.clippingPlanes=o.clippingPlanes=ee},get(){return o.clippingPlanes}}),t.addGroup(0,0,0),t.addGroup(0,0,1);let c=new ct(t,a);c.name="Scale figures",c.frustumCulled=!1,c.renderOrder=-.5,i.add(c);let l=new Ii,h=new ct(t,Vv);h.frustumCulled=!1,h.layers.enableAll(),l.add(h),l.matrixWorldAutoUpdate=!1;let f=[],p=new ke,d=new Gs,g=0,y="",m=1e9;c.onBeforeRender=(ee,Ae,oe,pe,re)=>{if(re!==r)return;let te=ee.getRenderTarget();te?p.set(te.width,te.height):ee.getDrawingBufferSize(p);let Xe=oe.projectionMatrix.elements,$e=oe.isOrthographicCamera?1:0;n.snFlat.value=$e,n.snScale.value=Xe[5]*p.y*.5,n.snSize.value.copy(p);let S=n.snScale.value/($e?1:Math.max(.3,m));if(n.snOn.value=S>22?1:0,!n.snOn.value)return;let v=f.find(be=>be.width===p.x&&be.height===p.y);v||(f.length>1&&f.shift().dispose(),v=new hn(p.x,p.y,{format:Pt,type:tn,depthBuffer:!0,minFilter:dn,magFilter:kt,generateMipmaps:!0}),f.push(v)),n.snBodyMask.value=v.texture;let F=g+"/"+oe.uuid+"/"+p.x+"/"+oe.matrixWorld.elements.join();if(F===y)return;y=F;let X=ee.getActiveCubeFace(),Z=ee.getActiveMipmapLevel(),Q=ee.getClearAlpha(),_e=ee.autoClear,ce=ee.shadowMap.enabled,Me=ee.localClippingEnabled;ee.getClearColor(d),h.matrixWorld.copy(c.matrixWorld),ee.shadowMap.enabled=!1,ee.autoClear=!0,ee.setClearColor(0,0),ee.setRenderTarget(v),ee.render(l,oe),ee.setRenderTarget(te,X,Z),ee.setClearColor(d,Q),ee.autoClear=_e,ee.shadowMap.enabled=ce,ee.localClippingEnabled=Me};let u=(ee,Ae)=>new st(ee,Ae).setUsage(qc),_=0,E=0,M,b,T,R,D=0,w,x,P,O,N,k=new Vs,W=new Vs,z=new Vs,j=new Vs,H=new Vs,q=new Gs;function ue(ee){if(E>=ee)return;E=Math.max(ee,E*2,4096);let Ae=u(new Float32Array(E*3),3),oe=u(new Float32Array(E*3),3),pe=u(new Uint32Array(E*6),1),re=u(new Float32Array(E),1);M&&(re.array.set(R.array),Ae.array.set(M.array),oe.array.set(b.array),pe.array.set(T.array),t.dispose()),M=Ae,b=oe,T=pe,R=re,t.setAttribute("personId",R),t.setAttribute("position",M),t.setAttribute("color",b),t.setIndex(T)}let fe=[],Be=0,Qe=1/0;function We(ee,Ae,oe){let pe=fe[Be++];return pe&&pe.off===_&&pe.start===D&&pe.key===ee&&pe.stride===Ae&&pe.amount===oe?!0:(fe[Be-1]={off:_,start:D,key:ee,stride:Ae,amount:oe},Qe=Math.min(Qe,D),!1)}let et=new Map;for(let ee of[5,6,8,10,12,14,16,20,24,40])et.set(ee,Array.from({length:ee},(Ae,oe)=>[Math.cos(2*Math.PI*oe/ee),Math.sin(2*Math.PI*oe/ee)]));function J(ee){_=D=Be=0,Qe=1/0,m=1e9,ee&&H.setFromMatrixPosition(ee.matrixWorld),c.visible=!1}function $(ee,Ae,oe){q.copy(ee),x=et.get(oe),w=oe,N=Ae.y,O=Rl++,Rl>65e3&&(Rl=1),m=Math.min(m,Math.max(.3,H.distanceTo(Ae)-1)),P=1.04-.16*mn.value-.05*(Yu?.value||0)}let Ee=new Vs(1,0,0);function Ue(ee,Ae,oe,pe=Ee,re=1,te=w){let Xe=oe.length,$e=te===w?x:et.get(te);ue(_+Xe*te);let S=We(null,te,Xe);S&&(D+=6*(Xe-1)*te),z.subVectors(Ae,ee);let v=Math.max(1e-5,z.length());z.multiplyScalar(1/v),k.copy(pe).addScaledVector(z,-z.dot(pe)),k.lengthSq()<.025&&(k.set(0,0,1),Math.abs(z.z)>.9&&k.set(0,1,0),k.addScaledVector(z,-z.dot(k))),k.normalize(),W.crossVectors(z,k).normalize();let F=M.array,X=b.array,Z=R.array,Q=T.array,_e=k.x,ce=k.y,Me=k.z,be=W.x,ae=W.y,ge=W.z,Le=q.r*P,we=q.g*P,le=q.b*P;for(let Fe=0;Fe<Xe;Fe++){let I=oe[Fe],ie=I[1]*re,de=(I[2]??I[1])*re;j.copy(ee).addScaledVector(z,v*I[0]).addScaledVector(W,re*(I[3]||0)).addScaledVector(k,re*(I[4]||0));let ye=j.x,K=j.y,Y=j.z;for(let Se=0;Se<te;Se++){let Ve=ie*$e[Se][0],Ge=de*$e[Se][1],je=3*_;F[je]=ye+_e*Ve+be*Ge,F[je+1]=K+ce*Ve+ae*Ge,F[je+2]=Y+Me*Ve+ge*Ge;let Lt=.758+.145*(F[je+1]-N);if(X[je]=Le*Lt,X[je+1]=we*Lt,X[je+2]=le*Lt,Z[_]=O,!S&&Fe>0){let Dt=Se===te-1?_+1-te:_+1;Q[D++]=_-te,Q[D++]=_,Q[D++]=Dt-te,Q[D++]=_,Q[D++]=Dt,Q[D++]=Dt-te}_++}}}function Re(ee,Ae,oe,pe,re,te){let{p:Xe,index:$e}=te,S=_;ue(_+Xe.length/3);let v=M.array,F=b.array,X=We($e,0,$e.length);for(let Z=0;Z<Xe.length;Z+=3){let Q=Xe[Z]*re,_e=Xe[Z+1]*re,ce=Xe[Z+2]*re,Me=3*_;v[Me]=ee.x+Ae.x*Q+oe.x*_e+pe.x*ce,v[Me+1]=ee.y+Ae.y*Q+oe.y*_e+pe.y*ce,v[Me+2]=ee.z+Ae.z*Q+oe.z*_e+pe.z*ce;let be=P*(.758+.145*(v[Me+1]-N));F[Me]=q.r*be,F[Me+1]=q.g*be,F[Me+2]=q.b*be,R.array[_++]=O}if(X)D+=$e.length;else for(let Z=0;Z<$e.length;Z++)T.array[D++]=S+$e[Z]}let qe=[[0,0],[.067,.5],[.25,.866],[.5,1],[.75,.866],[.933,.5],[1,0]],pt=(ee,Ae,oe,pe=oe,re=Ee,te=w)=>Ue(ee,Ae,qe.map(([Xe,$e])=>[Xe,oe*$e,pe*$e]),re,1,te),C=(ee,Ae,oe,pe=oe,re=Ee,te=w)=>Ue(ee,Ae,[[-.07,0],[0,oe],[.62,oe*.38+pe*.62],[1,pe],[1.08,0]],re,1,te);function ht(){if(g++,fe.length=Be,c.visible=_>0,_!==0){Qe<D&&(T.clearUpdateRanges(),T.addUpdateRange(Qe,D-Qe),T.needsUpdate=!0),t.setDrawRange(0,D),t.groups[0].count=t.groups[1].count=D,R.clearUpdateRanges(),R.addUpdateRange(0,_),R.needsUpdate=!0;for(let ee of[M,b])ee.clearUpdateRanges(),ee.addUpdateRange(0,_*3),ee.needsUpdate=!0}}return{start:J,end:ht,mesh:c,loft:Ue,ball:pt,link:C,local:$,ink:q,form:Re}}var hf=()=>!1;var si=B,{cos:gn,sin:it,PI:Ha,sqrt:Gv,abs:sw,max:Ln,min:Il}=Math,Hv=2*Ha,Ga=(i,e,t)=>i+(e-i)*t;function Dl(i,e,t,n,s){let r=e.clone().sub(i),o=Ln(1e-4,r.length());r.divideScalar(o);let a=Il(o,Ln(0,(n*n-s*s+o*o)/(2*o))),c=Gv(Ln(5e-5,n*n-a*a));return t.addScaledVector(r,-r.dot(t)).normalize(),i.clone().addScaledVector(r,a).addScaledVector(t,c)}function uf(i){return i=i^61^i>>>16,i=Math.imul(i,9),i=i^i>>>4,i=Math.imul(i,668265261),(i^i>>>15)>>>0}function Bl(i,e,t){let n=lf(i,e),s=ju(i,e,t),{loft:r,link:o,ball:a}=n,c=new Ie,l=new si,h=new si,f=new si,p=new lt,d=new si(0,1,0),g=new Ie(16777215),y={theatre:[.39,.35],lecture:[.39,.354],bench:[.45,.42]},m=!1,u=1,_=1;function E(M,b,T,R,D,w,x,P,O,N,k){let W=k.identity,z=uf(W+414),j=uf(13*W+27),H=y[k.place],q=O===0,ue=O===2,fe=k.guide,Be=fe?.story.task,Qe=k.coat||k.job,We=fe?.wave||0,et=fe?.activity||0,J=f.set(b,T,R).distanceToSquared(l),$=m?u*u:J*_,Ee=hf(),Ue=$>1500,Re=$>(Ee?126:60),qe=$>(Ee?40:16),pt=Ue?5:Re?Ee?8:6:qe?10:14,C=q?k.gait??1:0,ht=k.pivot||0,ee=k.speak||0,Ae=k.nod||0,oe=(k.stride||(k.stair?.66:1.33))/1.33,pe=new si(-gn(D),0,it(D)),re=new si(it(D),0,gn(D)),te=(Oe,Xt,kn=0)=>new si(b,T,R).addScaledVector(pe,x*Oe).addScaledVector(d,x*Xt).addScaledVector(re,x*kn),Xe=(Oe,Xt,kn)=>s.point(Oe,p,Xt.x,Xt.y,Xt.z,kn*x);s.begin(M,b,T,R,q?P:h),af(fe?.story.ink!=null?fe.story.ink:k.place==="bench"?5*W%14:k.music?z%2?0:8:Qe?k.job==="barista"?1:5:(z>>>7)%14,c),k.job==="chef"&&c.lerp(g,.62),n.local(c,f,Ue?5:Re?6:12);let $e=$u(k,j),S=Ue?3:Re?2:qe?1:0,v=$e===1||$e===4||j%3===1,F=Qe?4:z%8,X=!Be&&!ue&&!q&&F===1,Z=!Be&&!ue&&(Qe||F===3),Q=!!Be||!Z&&(F===2||F===6),{thigh:_e,calf:ce,arm:Me,lower:be,hand:ae,foot:ge}=tf(S,Q,v),Le=(v?.936:1.024)*(.97+z%9*.012),we=Hv*w,le=N*(1.13+.06*(z%5))+W*2.349,Fe=.5+.5*it(le),I=.006*it(le*1.409),ie=j&8?1:-1,de=ie*(.022+.006*(z%4)),ye=ue?(k.step??.44)/x+.095:q?.944-C*(.012+.016*gn(we*2))-.014*ht:.944,K=ue?0:q?Ga(de+.014*it(.91*le)-.022*ie*ee,.024*it(we-.2),C)+ht*.019*it(we):de+.007*it(.54*le),Y=Be?(Be==="pulse"?.222:.09)+.171*et:q?.022+.041*C+.027*ee+.012*Ae:ue?.014+.06*it(le*.66):Qe?.063:.013+.007*Fe+.006*(j%6),Se=q?-.049*C*gn(we-.23)+ie*.022*ee+.007*it(.61*le):.009*it(le)+.007*(j%5-2),Ve=.156*Le,Ge=ye+.491-.99*Y*Y+I,je=te(K,ye),Lt=te(K*.83,Ge+.077,Y),Dt=te(K*.78,Ge,Y),_n=x*Le;r(je,Lt,nf(Be?3:Z?1:X?2:0,v,S),pe,_n,Ue?6:Re?8:qe?14:20);let sn=te(.65*K+.004*it(le*.53),Ge+.223-.065*Y,Y+.038+.075*et),wi=l.clone().sub(sn),js=fe&&$<42?-.97*wi.dot(pe)/Ln(.3,Math.hypot(wi.x,wi.z))*Il(1,(42-$)/22):0,$i=(Be?(1-We)*.07+We*js*.84:fe?js*.82:.085*it(le*.36))+(k.glance||0)+(q?.08*it(.41*le):.106*it(.59*le))+(z%7-3)*.025,Qr=Ae*.129+(Be?(.34+.44*et)*(1-.83*We):ue?.074+.084*it(le*.71):.028+.038*it(.76*le)),es=q?.018*C*it(we)-.026*ee:-.033*ie+.022*it(le*.41),Ks=te(.72*K,Ge+.167-.037*Y,Y+.011+.04*et);Ue||o(Dt,Ks,.069*x,.055*x,pe,pt),o(Ks,sn,.054*x,.048*x,pe,pt);let Wr=ef(n,sn,x,pe,$e,S,$i,Qr,es);k.job==="chef"&&r(te(.65*K,Ge+.29,Y+.038),te(.65*K,Ge+.43,Y+.038),[[0,.093],[.3,.1],[.51,.126],[.86,.12],[1,.08],[1,0]],pe,x,14),fe&&(fe.drawn=!0,fe.crown.copy(Wr).addScaledVector(d,.014)),Xe(0,sn,.115),Xe(1,Lt,.06),Xe(2,Dt,.162),Xe(3,je,.115);for(let Oe of[-1,1]){let Xt=Oe===ie,kn=q||ue?0:Xt?.007:-.008,ai=Oe<0?4:10,qs=te(K+Oe*.081*Le,ye+kn,-Se*Oe*.34),Ei,A,U=0;if(ue)Ei=te(Oe*.117,ye-.028,H?H[0]:.425),A=te(Oe*.135,.081,H?H[1]+.02*(j%2):.444+.08*(j%2)+Oe*.026);else{let Te=((w+(Oe===1?0:.5))%1+1)%1,Ye=Ln(0,(Te-.6)/.4),Ze=Ye*Ye*(3-2*Ye),Ne=it(Ha*Ye),Ce=.3*1.33*oe,rt=q?Ga(Oe*.061,(Te<.6?Ce-1.33*oe*Te:-Ce+2*Ce*Ze-.041*Ne)/x,C):(Xt?-.066:.119)+(z%3-1)*.023,nt=q?P.y*rt:0;if(q){let Cn=Ln(0,Il(1,(Te-.497)/.34)),Bt=Te<.12?1-Te/.12:Te>.84?(Te-.84)/.16:0;U=C*(.51*it(Ha*Cn)**2-.153*it(Ha*.5*Bt)**2)}let It=(U>0?.181:-.063)*it(U)+.06*Ne*Ne*C+.056*ht*Ln(0,Oe*it(we))**2;A=te(Oe*(q?.073:Xt?.1:.132),.082+nt+(q?It:0),rt),Ei=Dl(qs,A,re.clone().addScaledVector(pe,Oe*(Xt?.17:.24)),.437*x,.43*x)}r(qs,Ei,_e,pe,_n,pt),r(Ei,A,ce,pe,_n,pt);let V=d.clone().multiplyScalar(gn(U)).addScaledVector(re,it(U)),G=A.clone().addScaledVector(V,-.084*x),L=pe.clone().applyAxisAngle(d,-Oe*(q?.08:Xt?.14:.245));r(G,A.clone().addScaledVector(V,.038*x),ge,L,x,pt),Xe(ai,qs,.075),Xe(ai+1,Ei,.05),Xe(ai+2,A,.051);let se=te(K*.82+Oe*Ve,Ge-.021-kn,Y+Se*Oe),ne=te(.48*K+Oe*.219,Ge-.563-kn,Y+(Xt?.047:.102)+.013*Fe),ve,me,Pe=k.action==="coffee"||k.action==="food";if(Be&&Oe!==fe.hand)ne.copy(fe.wrist),ve=Dl(se,ne,pe.clone().multiplyScalar(.47*Oe).addScaledVector(d,-.88).addScaledVector(re,-.43),.317*x,.293*x),fe.shoulder.copy(se),fe.elbow.copy(ve),me=ne.clone().addScaledVector(re,.051*x);else if(fe&&Oe===fe.hand){let Te=Be?.52:.147+.039*Fe,Ye=Ga(Te,1.86,We),Ze=Ga(-Te*.5,3.03+fe.swing,We);ve=te(K*.82+Oe*(Ve+.296*it(Ye)),Ge-.297*gn(Ye),Y+.04+.046*We),ne.copy(ve).addScaledVector(pe,x*Oe*.262*it(Ze)).addScaledVector(d,-x*.262*gn(Ze)).addScaledVector(re,x*(.08+.052*We)),me=ne.clone().addScaledVector(pe,x*Oe*.162*it(Ze)).addScaledVector(d,-x*.162*gn(Ze)).addScaledVector(re,.03*x),fe.palm.copy(me)}else{let Te=k.cue==null&&!ue&&!fe&&j%3===1&&Oe===(z%2?-1:1),Ye=k.cue==null&&!ue&&!fe&&!Qe&&!Pe&&!X&&!Te&&(j>>>10)%4===0&&Oe===ie,Ze=Pe&&Oe>0?Ln(0,it(le*.698))**4:0;if(q){let Ne=-Oe*gn(we-.32)*C,Ce=-.09-.06*C+.449*Ne,rt=Ce+.245+.072*C+.149*Ln(0,Ne)+.069*(1-C)*it(le*.47+Oe);ve=se.clone().addScaledVector(re,.308*x*it(Ce)).addScaledVector(d,-.308*x*gn(Ce)).addScaledVector(pe,Oe*.049*x),ne.copy(ve).addScaledVector(re,.262*x*it(rt)).addScaledVector(d,-.262*x*gn(rt)).addScaledVector(pe,Oe*.009*x)}else if(k.music){let Ne=z%2===0?1:-1,Ce=.14*it(N*3.8+.56*it(N*.56)+W*.071);Oe===Ne?(ne.copy(te(Ne*.32,Ge+.016,.32)),a(te(-.04*Ne,Ge+.036,.177),te(.251*Ne,Ge+.062,.282),.066,.048,d,12),o(te(.171*Ne,Ge+.053,.258),te(.47*Ne,Ge+.124,.367),.023,.014,d,8)):(ne.copy(te(Ne*(.006+Ce*.39),Ge-.185+Ce,.314)),o(ne,te(Ne*(.246+Ce*.39),Ge+.381+Ce,.234),.008,.006,pe,6))}else Pe&&Oe>0?ne.copy(te(.124,Ge-.255+.33*Ze,Y+.354-.144*Ze)):ue?ne.copy(te(.137*Oe,ye+.157+.036*Fe,Y+.306)):Ye?(ne.copy(te(K+.157*Oe,ye+.046,.078)),me=te(K+.116*Oe,ye-.059,.074)):(Te||Qe)&&ne.copy(te(Oe*(.271+.057*Fe),Ge-.384+.218*Fe,Y+.312+.073*Fe));if(ee>0&&Oe===ie&&!fe&&!Pe){let Ne=.5+.5*it(4.81*N+W);ne.lerp(te(Oe*(.192+.101*Ne),Ge-(ue?.222:.313)+.132*Ne,Y+.34+.051*Fe),ee),ve=null}ve||(ve=Dl(se,ne,re.clone().negate().addScaledVector(d,-.91).addScaledVector(pe,Oe*.3),.307*x,.266*x))}if(r(se,ve,Me,pe,_n,pt),r(ve,ne,be,pe,_n,pt),!me){let Te=new si().subVectors(ne,ve).normalize();Te.addScaledVector(d,q?-.3:-.16).addScaledVector(pe,-Oe*.126),!ue&&!Pe&&Te.addScaledVector(re,-.134),me=ne.clone().addScaledVector(Te.normalize(),x*(Pe?.091:q?.128:.149))}let He=Oe===fe?.hand,De=He?pe.clone().multiplyScalar(We).addScaledVector(re,1-We).normalize():re.clone().addScaledVector(pe,-Oe*.31).normalize(),Ke=He&&!Re?ni.smoothstep(We,.19,.77):0;if(Ke>0){let Te=me.clone().sub(ne),Ye=new si().crossVectors(Te,re).normalize();Ye.dot(pe)<0&&Ye.negate();let Ze=ne.clone().lerp(me,1-.34*Ke);r(ne,Ze,ae,Ye,_n,pt);for(let rt=0;rt<4;rt++){let nt=Oe*(rt-1.5)*x,It=[1.025,1.09,1.057,.966][rt],Cn=ne.clone().addScaledVector(Te,.426).addScaledVector(Ye,nt*.018),Bt=ne.clone().addScaledVector(Te,It).addScaledVector(Ye,nt*(.018+.013*Ke));a(Cn,Bt,(rt===3?.01:.0115)*x,.011*x,re,6)}let Ne=ne.clone().lerp(Ze,.37).addScaledVector(Ye,-Oe*.017*x),Ce=ne.clone().lerp(me,.68).addScaledVector(Ye,-Oe*(.042+.032*Ke)*x);a(Ne,Ce,.016*x,.015*x,re,8)}else if(Ue||r(ne,me,ae,De,_n,pt),!Re){let Te=ne.clone().lerp(me,.24).addScaledVector(De,.012*x),Ye=ne.clone().lerp(me,.68).addScaledVector(De,.046*x);a(Te,Ye,.015*x,.016*x,pe,6)}if(Pe&&Oe>0&&(!fe||Oe!==fe.hand)){let Te=me.clone().addScaledVector(re,.019);r(Te.clone().addScaledVector(d,-.062),Te.clone().addScaledVector(d,.065),[[0,0],[0,.04],[.91,.052],[.916,.056],[1,.056],[1,0]],pe,x,10)}if(Xe(ai+3,se,.056),Xe(ai+4,ve,.042),Xe(ai+5,me,.036),k.dog&&Oe===1){let Te=.272+.019*it(we*4),Ye=te(.58,Te,.79);o(ne,Ye,.006,.006,pe,6),a(te(.58,Te,.421),te(.58,Te,.93),.096,.129,pe,10),a(te(.58,Te,.808),te(.58,Te+.248,.897),.091,.095,pe,10),o(te(.58,Te+.151,.889),te(.58,Te+.14,1.055),.059,.041,pe,8),o(te(.58,Te,.505),te(.58,Te+.174,.293),.033,.011,pe,8);for(let Ze of[-1,1])for(let Ne of[-1,1])o(te(.58+Ze*.056,Te,.68+Ne*.152),te(.58+Ze*.066,.026+.06*Ln(0,Ne*Ze*gn(1.8*we)),.68+Ne*.152+Ne*Ze*.082*it(1.8*we)),.036,.02,pe,6)}}}return{start(M){if(s.reset?.(),n.start(M),!M)return;l.setFromMatrixPosition(M.matrixWorld);let b=M.projectionMatrix.elements;m=!!M.isOrthographicCamera,u=1.73/b[5],_=(1.73/b[5])**2},pose:E,end(){n.end(),s.end()}}}var he=i=>document.getElementById(i),vn=(i,e,t)=>new B(i,e,t),{sin:Qv,cos:Wv,PI:Zi,max:tc,min:Ws}=Math,Xv={back:"M20 12H4m7-7-7 7 7 7",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",layers:"m2 8 10-5 10 5-10 5zM3 12l9 5 9-5M3 16l9 5 9-5",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",prev:"m15 5-7 7 7 7",next:"m9 5 7 7-7 7",x:"M5 5l14 14M19 5 5 19",sun:"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0",cube:"m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10",pan:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3",focus:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5m5-3a3 3 0 1 1 6 0 3 3 0 1 1-6 0",pin:"M12 22S4.8 14 4.8 9.5a7.2 7.2 0 1 1 14.4 0C19.2 14 12 22 12 22ZM9 9.5a3 3 0 1 1 6 0 3 3 0 1 1-6 0",play:"M7 4v16l12-8z",pause:"M7 4v16M17 4v16",study:"M3 20V8m5 12V4m5 16V2m4 4 4 14",expand:"M3 10V3h7m4 18h7v-7M3 3l7 7m4 4 7 7",plan:"M3 3h18v18H3zM3 11h8V3M15 21v-7h6"},Nl=i=>'<svg viewBox="0 0 24 24" fill="'+(i==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6" aria-hidden="true"><path d="'+Xv[i]+'"/></svg>';document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=Nl(i.dataset.icon));for(let i of document.querySelectorAll("button[title]"))i.setAttribute("aria-label",i.title);var Vr=matchMedia("(max-width:760px)").matches;Cu(Vr);var wt;try{wt=new Ba({canvas:he("stage"),context:he("stage").getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"})||void 0,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch(i){throw he("load").querySelector("span").textContent="Your browser needs WebGL 2 to show this model.",i}var Kt=new Ii,at=new Ut(37,1,.045,260),vt=new za(at,wt.domElement);vt.enableDamping=!0;vt.dampingFactor=.105;vt.minDistance=.65;vt.maxDistance=72;vt.maxPolarAngle=Zi*.516;vt.screenSpacePanning=!0;vt.autoRotateSpeed=.57;wt.outputColorSpace=Et;wt.toneMapping=Qo;wt.toneMappingExposure=1;wt.shadowMap.enabled=!0;wt.shadowMap.type=Fo;wt.shadowMap.autoUpdate=!1;var mf=new Jt(vn(0,-1,0),12);wt.clippingPlanes=[mf];Kt.background=new Ie(13625071);Kt.fog=new Ar(13756138,.006);var Wt=new Rs(16773591,2.7),zr=new br(15332863,14338206,1.5),Ka=new Rs(16772042,.67);Wt.castShadow=!0;Wt.shadow.mapSize.setScalar(Vr?2048:3072);Wt.shadow.normalBias=.008;Wt.shadow.bias=-72e-6;Object.assign(Wt.shadow.camera,{left:-26.75,right:26.75,bottom:-26.75,top:26.75,near:.1,far:99});Wt.shadow.camera.updateProjectionMatrix();Wt.target.position.set(4.25,0,-5.5);Ka.position.set(5,3,-3);Kt.add(Wt,Wt.target,zr,Ka);var Yv=[[-1.3,3.22,-1.35,7.4],[-5.4,2,11.4,6],[-10,2,14.2,5.6],[9.7,1,-6.2,5.2],[1.75,1.9,.14,5.6]].map(([i,e,t,n])=>{let s=new Tr(16763020,0,n,1.5);return s.position.set(i,e,t),Kt.add(s),s}),Qa=new Ie,Jv=new Ie(12837362),Zv=new Ie(1387591),Za,gf,[ff,jv,df]=window.finishes,Kv=new En,vf={};delete window.finishes;async function qv(){await Promise.all(Object.entries(df).map(async([i,e])=>{vf[i]=await Promise.all(e.map(async(t,n)=>{let s=await Kv.loadAsync(t);return n||(s.colorSpace=Et),s.wrapS=s.wrapT=wn,s.anisotropy=4,s})),delete df[i]}))}var ja=new Map,Qs=new Map,qa={value:0},xf={value:1};var Or=["Ash","Oak","Birch","Cedar","Bark"],$v=["Nickel","Ocean","Leaf","Berry","Sun","Flax","Bark"];function ex(i,e,t){let n=e.startsWith("08"),s=e.startsWith("07")&&i!=="Bark",r=i.startsWith("Lawn"),o=["Frost","Glass"].includes(i),a=Or.includes(i)||r||i==="Paving"||i==="Plaster",c=i+"-"+(s?"tree":n?"grass":e.startsWith("05")?"main":"");if(ja.has(c))return ja.get(c);let[l,h,f]=t[i],p=new Ie().setRGB(l/255,h/255,f/255,Et);r&&p.multiplyScalar(.86);let d=new qn({color:p,roughness:o?.21:i==="Nickel"?.28:.77,metalness:i==="Nickel"?.56:i==="Alloy"?.25:o?.14:0,side:dt,flatShading:!$v.includes(i),transparent:o,opacity:i==="Frost"?.49:o?.73:1,depthWrite:!o});if(d.name=i,["Oak","Birch","Cedar","Ash"].includes(i)&&d.color.multiply(new Ie(.992,1.044,1.15)),i==="Paving"&&d.color.multiplyScalar(.895),d.forceSinglePass=!0,d.shadowSide=dt,["Berry","Sun","Ocean","Leaf"].includes(i)&&(d.roughness=.27,d.metalness=.07),i==="Flax"&&(d.roughness=.85),i==="Glass"&&(d.roughness=.139,d.metalness=.225,d.opacity=.65),i==="Frost"&&(d.roughness=.41,d.metalness=.07),ff[i]){let g=ff[i],y=vf[g],[m,u,_,E]=jv[g];d.map=y[0],d.normalMap=y[1],d.normalScale.setScalar(i==="Teal"?.115:_),d.roughnessMap=y[2],d.roughness=i==="Teal"?.48:r?1:E,r&&(d.roughnessMap=null),Or.includes(i)&&d.normalScale.multiplyScalar(.92),d.customProgramCacheKey=()=>g+(i==="Teal"?"-teal":"-scan"),d.onBeforeCompile=M=>{r&&(M.fragmentShader=M.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.directSpecular*=.091;reflectedLight.indirectSpecular*=.30;`));let b=i==="Teal"?.16:Or.includes(i)?u*.76:u;M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>",`
    vec3 pigmentMap=texture2D(map,vMapUv).rgb;
    float luminanceScan=dot(pigmentMap,vec3(.2126,.7152,.0722));
    float surfaceVar=clamp(luminanceScan/${m.toFixed(4)},.045,2.35);
    diffuseColor.rgb*=mix(1.,surfaceVar,${b.toFixed(4)});
    ${r?"diffuseColor.rgb*=.88+.22*texture2D(map,vMapUv*.197+vec2(.34)).g;diffuseColor.rgb*=vec3(.935,1.,1.01);":""}
   `)}}else(s||n||a)&&(d.customProgramCacheKey=()=>s?"tree":n?"grass":Or.includes(i)?"grain":c,d.onBeforeCompile=g=>{Object.assign(g.uniforms,{t:qa,wind:xf}),g.vertexShader=`uniform float t,wind;varying vec3 site;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
site=position;`+(s?"transformed.x+=wind*max(0.,position.y-.8)*(.008*sin(t*1.24+position.x*.96+position.z*.69)+.003*cos(t*2.1+position.z*3.));":n?"transformed.x+=wind*position.y*.23*sin(t*2.+position.x*4.1+position.z*3.7);":"")),g.fragmentShader=`varying vec3 site;
`+g.fragmentShader.replace("#include <common>",`#include <common>
    float pn(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(pn(i),pn(i+vec2(1,0)),f.x),mix(pn(i+vec2(0,1)),pn(i+1.),f.x),f.y);}
   `).replace("#include <color_fragment>",`#include <color_fragment>
`+(s||n?"diffuseColor.rgb*=.79+.32*vn(site.xz*4.+site.y);":r?"diffuseColor.rgb*=.69+.35*vn(site.xz*.74)+.15*vn(site.xz*7.5)+.12*vn(site.xz*48.);":Or.includes(i)?"vec2 sUV=vec2((site.x+site.z*.71)*93.,site.y*4.3);diffuseColor.rgb*=.79+.25*vn(sUV)+.14*vn(sUV*.27);":"diffuseColor.rgb*=.88+.18*vn((site.xz+site.y)*4.9);"))});return ja.set(c,d),d}async function Af(i){let[e,t,n]=window["param"+i];delete window["param"+i];let s=Uint8Array.fromBase64?Uint8Array.fromBase64(n):Uint8Array.from(atob(n),a=>a.charCodeAt(0)),r=await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=0;for(let[a,c,l,h,f,p,d]of t){if(!Qs.has(a)){let b=new cn;b.name=a,Qs.set(a,b),Kt.add(b)}let g=new Float32Array(3*l),y=new Uint16Array(r,o,3*l);o+=l*6;let m=0;for(let b=0;b<3;b++)for(let T=0;T<l;T++)m=m+y[l*b+T]&65535,g[3*T+b]=m*p[b]+f[b];let u=l<65536?Uint16Array:Uint32Array,_=new u(r.slice(o,o+3*h*u.BYTES_PER_ELEMENT));o+=_.byteLength;for(let b=1;b<_.length;b++)_[b]+=_[b-1];let E=new At;if(E.setAttribute("position",new st(g,3)),E.setIndex(new st(_,1)),E.computeVertexNormals(),E.computeBoundingSphere(),d.length){let[b,T]=d,R=new Float32Array(2*l),D=new Uint16Array(r,o,2*l);o+=4*l;let w=0;for(let x=0;x<2;x++)for(let P=0;P<l;P++)w=w+D[l*x+P]&65535,R[2*P+x]=w*T[x]+b[x];E.setAttribute("uv",new st(R,2))}let M=new ct(E,ex(c,a,e));M.name=c,M.receiveShadow=!0,M.castShadow=!["Glass","Frost","Lawn","Lawn2","Asphalt"].includes(c)&&!a.startsWith("08"),a.startsWith("05")?M.renderOrder=-2:c.startsWith("Lawn")&&(M.renderOrder=4),Fa(a,c,M),Na(a,c,M),Qs.get(a).add(M)}if(o!==r.byteLength)throw Error("Model data incomplete")}var nc=new cn;Kt.add(nc);var tx=[[-3.12,.46,.7],[2.75,-.47,.98],[3.24,-1.12,.7],[-4.3,2.37,.97],[-4.95,3.03,.68],[6.64,-2.4,.71],[-5.14,-13.43,.65],[-6.64,-12.84,.91],[-10.05,-12,.7],[-8.96,-12.05,.64],[-3.36,-13.38,.71],[11.5,3,.83],[12,3.8,.72],[-9,2.96,.75],[1.01,3.96,.67],[2.54,2.69,.7],[-9.9,9.5,.89]],nx=[[-10,-6,1,-6,1.1,.74],[-2.7,-4.66,8.6,-4.6,.93,1],[-6.4,4,-4.95,-5.1,1,.73],[3.95,-2.3,4.4,4.2,1.19,.77],[-12.06,-11.76,-2.5,-11.68,.76,.7],[-1.64,10,11.6,10.38,.87,.97],[11.9,8,12,-4.5,1.03,.75]],Wa=Bl(nc,40),Nr=vn(0,0,0);function ix(i){Wa.start(at);let e=0;for(let[t,n,s]of tx)Wa.pose(e,t,.003,-n,Math.atan2(-t,n)+e*.18,0,s,Nr,1,i,{identity:6+e}),e++;for(let[t,n,s,r,o,a]of nx){let c=Math.hypot(s-t,r-n),l=(i*o+e*5.43)%(c*2),h=l>c?-1:1,f=1-Math.abs(l/c-1);Nr.set(h*(s-t)/c,0,-h*(r-n)/c),Wa.pose(e,t+(s-t)*f,.003,-(n+(r-n)*f),Math.atan2(Nr.x,Nr.z),i*o/(1.36*a),a,Nr,0,i,{identity:e+9}),e++}Wa.end()}function sx(){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,0,48,48,48);t.addColorStop(0,"rgba(41,26,17,.52)"),t.addColorStop(.57,"rgba(41,26,17,.22)"),t.addColorStop(1,"rgba(41,26,17,0)"),e.fillStyle=t,e.fillRect(0,0,96,96);let n=new fn({map:new Mr(i),transparent:!0,depthWrite:!1});for(let[s,r,o,a]of[[0,-1,4.8,4.7],[-11.45,14.2,3,2.5],[-8.5,14.1,2.8,2],[-6,14.8,1.8,1.6],[-3.2,14.7,1.8,1.55]]){let c=new ct(new Kn(o,a),n);c.position.set(s,.002,r),c.rotation.x=-Zi/2,Kt.add(c)}}var Ll;function kl(){let i=+he("time").value,e=ni.smoothstep(i,17.1,20.26),t=Math.exp(-Math.pow((i-17.9)/1.28,2)),n=(i-12.9)*.223;Hi.value.set(-Qv(n),tc(.1,.86*Wv(n)),.63).normalize().applyAxisAngle(vn(0,1,0),.69),Wt.position.copy(Hi.value).multiplyScalar(40).add(Wt.target.position),Wt.intensity=(2.95-.58*t)*(1-e),Wt.color.set(16772045).lerp(Qa.set(16757620),t),zr.intensity=1.42-.86*e,zr.color.set(15004159).lerp(Qa.set(9348581),e),zr.groundColor.set(14603963).lerp(Qa.set(4478065),e),Ka.intensity=.36-.3*e,mn.value=e,wt.toneMappingExposure=1,Ll.set(i,e,Wt,zr,Ka),wl(he("bounceLight").checked,i,e),Yv.forEach((s,r)=>s.intensity=e*(r===0?32:r===3?11:16));for(let s of ja.values())(s.name==="Glass"||s.name==="White"||s.name==="Frost")&&(s.emissive.set(16760181),s.emissiveIntensity=e*(s.name==="White"?3:s.name==="Glass"?.45:.085));Kt.background.copy(Jv).lerp(Qa.set(16439482),t).lerp(Zv,e),Kt.fog.color.copy(Kt.background),Kt.fog.density=.0118+.0055*t-.002*e,document.body.classList.toggle("dark",e>.52),he("hour").textContent=(Math.floor(i)%12||12)+":"+String(Math.round(i*60)%60).padStart(2,"0")+(i>=12?" PM":" AM"),he("night").textContent=i>18.5?"Day":"Night",Js=!0,wt.shadowMap.needsUpdate=e<.9999}var Xs=[["Installation",[0,1.24,-.86],[-6.75,3.45,6.55],6.5],["Sit",[-3.25,.49,14.65],[.8,1.22,-3.36],2.5],["Demonstrate",[-6,1,14.93],[1.44,1.05,-3.6],2.5],["Display",[-11.38,.89,14],[-.4,1.4,-4.11],3.35],["Shade",[-8.51,1.1,14],[.71,1.47,-3.87],3.76],["Schoolyard",[-4.6,1.16,5.45],[12,28,-27],25.4],["Timber & string",[-.36,1.42,-.8],[-3.1,.05,-1.75],2.6],["Four prototypes",[-7.46,.93,14.45],[.3,1.5,-8.91],12.7],["Process studies",[.41,1.02,-6.81],[.75,4.2,10.6],22.1],["Under the trees",[.2,1.51,-.91],[-6.99,-.09,4.28],5.1],["Lawn level",[.263,1.389,-1.389],[-4.104,-.252,4.689],5.4],["Filtered light",[-1.41,1.74,-4.21],[3.33,-.41,-9.14],7.4]],Zs=0,On=0,Xa;var oi=null,ji=!1,qi=!1,pf=15.5,Hs=!1,kr=!1,Ki=0,Ya=0,Ul=0,Ji=null,rx=37*Zi/360,ri=new URLSearchParams(location.search);function ox(i){let[,e,t,n]=Xs[i],s=vn(...t),r=vn(...e),o=at.aspect,a=innerWidth<650?1.16:1,c=tc(s.length(),n*a/(2*Math.tan(rx)*o));if(s.setLength(Ws(c,i===7?13:65)),(i===7||i===8||i===5)&&o<1.17&&(s.y+=i===5?12:6,s.x+=i===7?3:1),i===7||i===8)i===8?(s.set(.45,8.85,4.1),at.fov=2*Math.atan(22.8/(2*s.length()*o))*180/Zi,o<1.05&&(s.set(6.1,20.4,1.2),at.fov=o<.62?82:71)):o<1?(s.set(-7.2,9.5,-3),at.fov=o<.6?91:76):(s.set(-.14,1,-6.5),at.fov=2*Math.atan(12.6/(13*o))*180/Zi);else if(at.fov=37,o<.9&&i<7){let l=i===0?5.25:i===5?20:i===6?2.1:Math.min(n,3.1);at.fov=i===5?65:51,s.setLength(Math.min(i===5?57:i===0?14:i===6?5:7,l/(2*Math.tan(at.fov*Zi/360)*o))),i===0&&(s.y+=1.8),i===5&&(s.set(1.2,33,-11),at.fov=55),i>0&&i<5&&(s.setLength(3.38),at.fov=2*Math.atan(n*1.1/(2*s.length()*o))*180/Zi)}return i===11&&(at.fov=o<.85?65:54,s.copy(vn(...t))),i===10&&(at.fov=o<.88?65:50.4,s.copy(vn(...t)),o<1.14&&s.multiplyScalar(Math.min(1.58,1.14/o))),i===9&&(at.fov=o<.8?69:46,s.copy(vn(...t))),at.updateProjectionMatrix(),[r,s]}function ic(){oi=null,vt.autoRotate=!1,Hs=!1,he("play").innerHTML=Nl("play"),he("play").classList.remove("active")}function zl(i,e,t){ic(),vt.enabled=!0,vt.update();let n=new $n().setFromVector3(at.position.clone().sub(vt.target)),s=new $n().setFromVector3(e);s.theta=n.theta+Math.atan2(Math.sin(s.theta-n.theta),Math.cos(s.theta-n.theta)),oi={a:vt.target.clone(),b:i,start:n,end:s,time:performance.now(),duration:t?0:980},t&&yf(performance.now())}function yf(i){if(!oi)return;let{a:e,b:t,start:n,end:s,time:r,duration:o}=oi,a=o===0?1:Ws(1,tc(0,(i-r)/o));a=a*a*(3-2*a),vt.target.copy(e).lerp(t,a);let c=(l,h)=>l+a*(h-l);at.position.setFromSphericalCoords(c(n.radius,s.radius),c(n.phi,s.phi),c(n.theta,s.theta)).add(vt.target),a===1&&(oi=null)}function Mi(i){for(let[e,t]of[["scenes","scene"],["views","moments"]]){let n=i===e&&he(e).hidden;he(e).hidden=!n,he(t).setAttribute("aria-expanded",n),he(t).classList.toggle("active",n)}}function sc(){for(let[i,e]of Qs)e.visible=i.startsWith("Study")?i.startsWith("Study "+On+" "):i.startsWith("00 School")?he("campus").checked:!/^(07|08)/.test(i)||he("garden").checked;Bu(he("garden").checked),nc.visible=he("figures").checked,wt.shadowMap.needsUpdate=!0}function Hr(i,e=!1){qi&&(he("cut").value=8,Ys()),Zs=i,Mi(),qi=!1,ic(),i!==8&&On&&(On=0,he("bank").hidden=!0,he("archive").classList.remove("active"),sc());let[t,n]=ox(i);zl(t,n,e),he("where").textContent=Xs[i][0];for(let s of[0,1,2,3,4,5,6,7,9,10,11])he("pos"+s).classList.toggle("active",s===i);he("home").classList.toggle("active",i===5),ji=i===5,Mf()}function Mf(){he("pins").classList.toggle("active",ji),he("marks").hidden=!ji}function ax(){if(Mi(),qi){he("cut").value=8,Ys(),Hr(Zs);return}let i=On>0;qi=!0,ic(),at.fov=37,at.updateProjectionMatrix();let e=i?vn(.5,0,-6.8):vn(-4.3,0,4.65),t=tc(i?17:40,(i?38:36)/at.aspect);at.aspect<.72&&(at.fov=51),zl(e,vn(.01,Ws(68,t),.15)),he("where").textContent="Plan",he("cut").value=2.95,Ys()}async function rc(i){Mi(),Xa||(Xa=new Promise((e,t)=>{let n=document.createElement("script");n.src="studies.js",n.onload=()=>e(Af(1)),n.onerror=t,document.head.appendChild(n)})),he("where").textContent="Loading studies\u2026";try{await Xa}catch{he("where").textContent="Retry studies",Xa=null;return}On=i,he("bank").hidden=!1,he("archive").classList.add("active");for(let e=1;e<7;e++)he("set"+e).classList.toggle("active",e===i);sc(),(Zs!==8||qi)&&Hr(8),he("where").textContent="Set "+On+" / 6"}function Ys(){let i=+he("cut").value;mf.constant=i===8?150:i,he("height").textContent=i===8?"Full height":i.toFixed(2)+" m",wt.shadowMap.needsUpdate=!0}function Nn(i){qi&&(he("cut").value=8,Ys()),i===8?rc(1):Hr(i)}function $a(i){if(On)rc((On+5+i)%6+1);else{let e=[0,1,2,3,4,5,6,7,9,10,11];Nn(e[(e.indexOf(Zs)+e.length+i)%e.length])}}function Gr(i){Ki=(i+5)%5,he("picture").src="../assets/paramorphic-"+(Ki+1)+".webp",he("caption").textContent=["Chemistry garden","Timber and string","Physical prototypes","Parametric studies","The exhibition"][Ki],he("image").open||he("image").showModal()}function Vl(i,e,t,n,s){let r=document.createElement("button");r.id=e,r.title=t,r.setAttribute("aria-label",t),r.innerHTML=n,r.onclick=s,he(i).append(r)}for(let i of[0,1,2,3,4,5,6,7,9,10,11])Vl("places","pos"+i,Xs[i][0],"<span>"+String(i>=9?i:i+1).padStart(2,"0")+"</span>"+Xs[i][0],()=>Nn(i));for(let i=0;i<5;i++)Vl("marks","mark"+i,Xs[i][0],"0"+(i+1),()=>Nn(i));for(let i=1;i<=6;i++)Vl("sets","set"+i,"Study set "+i,""+i,()=>rc(i));he("next").onclick=()=>$a(1);he("prev").onclick=()=>$a(-1);he("home").onclick=()=>Nn(5);he("reset").onclick=()=>{he("cut").value=8,Ys(),Nn(0)};he("where").onclick=he("moments").onclick=()=>Mi("views");he("scene").onclick=()=>Mi("scenes");he("review").onclick=he("archive").onclick=()=>Nn(On?0:8);he("leave").onclick=()=>Nn(0);he("pins").onclick=()=>{!ji&&Zs!==5&&!qi?Nn(5):(ji=!ji,Mf())};he("ref").onclick=()=>{Mi(),Gr(0)};he("dismiss").onclick=()=>he("image").close();he("prior").onclick=()=>Gr(Ki-1);he("following").onclick=()=>Gr(Ki+1);he("flat").onclick=ax;he("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();document.fullscreenEnabled||(he("full").hidden=!0);he("pan").onclick=()=>{kr=!kr,vt.mouseButtons.LEFT=kr?Sn.PAN:Sn.ROTATE,vt.touches.ONE=kr?bn.PAN:bn.ROTATE,he("pan").classList.toggle("active",kr)};he("play").onclick=()=>{oi=null,Hs=!Hs,vt.autoRotate=Hs,he("play").innerHTML=Nl(Hs?"pause":"play"),he("play").classList.toggle("active",Hs)};function ec(i){let e=at.position.clone().sub(vt.target).multiplyScalar(i);zl(vt.target.clone(),e,!1),oi.duration=230}he("more").onclick=()=>ec(.8);he("less").onclick=()=>ec(1.25);he("motion").checked=!matchMedia("(prefers-reduced-motion:reduce)").matches;for(let i of["campus","garden","figures"])he(i).onchange=sc;he("cut").oninput=Ys;he("time").oninput=()=>{Ji=null,kl()};he("night").onclick=()=>{let i=+he("time").value;i<=18.5&&(pf=i),Ji=[performance.now(),i,i>18.5?pf:20.7]};vt.addEventListener("start",()=>{ic(),Mi()});window.addEventListener("keydown",i=>{if(!i.target.matches("input")){if(he("image").open){i.key==="ArrowLeft"&&Gr(Ki-1),i.key==="ArrowRight"&&Gr(Ki+1);return}i.key==="Escape"&&(Mi(),On&&Nn(0)),i.key==="ArrowLeft"&&$a(-1),i.key==="ArrowRight"&&$a(1),(i.key==="+"||i.key==="=")&&ec(.8),i.key==="-"&&ec(1.25)}});var Xi=vn(0,0,0);function cx(){for(let i=0;i<5;i++){let e=he("mark"+i),t=Xs[i][1];Xi.set(...t),Xi.y+=i===0?1.73:1.07,Xi.project(at);let n=(Xi.x*.5+.5)*innerWidth,s=(.5-Xi.y*.5)*innerHeight;e.hidden=Xi.z>1||Xi.z<-1||n<16||n>innerWidth-17||s<76||s>innerHeight-87,e.style.transform="translate("+(n-16)+"px,"+(s-16)+"px)"}}var wf=!1,Js=!0,Ol=1,Yi=1,Fl=0,Ja=16;function Ef(){at.aspect=innerWidth/innerHeight,at.updateProjectionMatrix(),Ol=Ws(devicePixelRatio,Vr?1.45:1.85,Math.sqrt(3e6/(innerHeight*innerWidth))),Yi=1,wt.setPixelRatio(Ol),wt.setSize(innerWidth,innerHeight),wf&&Hr(Zs,!0),Js=!0}Ef();addEventListener("resize",Ef);vt.addEventListener("change",()=>Js=!0);function Sf(i){requestAnimationFrame(Sf);let e=Ws(.07,(i-Ya)/1e3);if(!document.hidden&&!window.hold&&!(!he("motion").checked&&!Js&&!oi&&!Ji&&!vt.autoRotate&&!wt.shadowMap.needsUpdate&&!vt.update(e))){if(Ya&&he("motion").checked&&!oi&&!Ji){let t=i-Ya;if(t<250&&(Ja=.94*Ja+.06*t,Fl++),Fl>54){let n=Ja>17.85?Math.max(.68,Yi-.14):Ja<13.6?Math.min(1,Yi+.08):Yi;n!==Yi&&(Yi=n,wt.setPixelRatio(Math.max(.72,Ol*Yi))),Fl=0}}if(Ya=i,Ji){let[t,n,s]=Ji,r=Ws(1,(i-t)/1100);he("time").value=n+(s-n)*r*r*(3-2*r),kl(),r===1&&(Ji=null)}yf(i),vt.update(e),at.position.y<.115&&(at.position.y=.115),at.updateMatrixWorld(),xf.value=1,he("motion").checked&&(Ul+=e),qa.value=Ul,gf.visible=at.position.y<9.05,Za.sync(at)&&(wt.shadowMap.needsUpdate=!0),nc.visible&&ix(Ul),ji&&cx(),wt.render(Kt,at),Js=!1}}async function lx(){let i=Zu(Kt,qa,mn,Vr,Wt),e=zu(wt,Kt,"p"),[,,t]=await Promise.all([qv(),Iu(),Vu()]),n=he("bounceLight");n.disabled=!t,n.checked=t&&ri.get("gi")!=="0",n.onchange=()=>{wl(n.checked,+he("time").value,mn.value),Js=!0},await Af(0),gf=Wu(Qs.get("08 Meadow"),qa,Vr),Ll=await e,Za=await i,Qs.set(Za.group.name,Za.group),sx(),sc(),Ll.connect(),ri.get("view")==="light"&&(he("time").value=17.95),ri.get("night")==="1"&&(he("time").value=20.7),kl(),Hr(ri.get("view")==="school"?5:ri.get("view")==="detail"?6:ri.get("view")==="trees"?9:ri.get("view")==="d5"?10:ri.get("view")==="light"?11:0,!0),wf=!0,window.realistic=(()=>{const c=.5588,s=.8293,F=Math.atan2(s,c),X=-1.0759,Z=-.3799,A=24*Zi/180;return{get:()=>{const t=vt.target,d=at.position.clone().sub(t),l=d.length();return{view:{x:c*t.x+s*t.z-X,y:t.y,z:-s*t.x+c*t.z-Z,a:Math.atan2(d.x,d.z)+F,e:Math.asin(Math.max(-1,Math.min(1,d.y/l))),s:2*l*Math.tan(at.fov*Zi/360)},time:+he("time").value,play:he("motion").checked}},set(o){ic();const w=o.view,x=w.x+X,z=w.z+Z,a=w.a-F,e=Math.min(1.55,w.e);at.fov=24;at.updateProjectionMatrix();const d=Math.max(.7,Math.min(71,w.s/(2*Math.tan(A/2))));vt.target.set(c*x-s*z,w.y,s*x+c*z);at.position.set(Math.sin(a)*Math.cos(e)*d,Math.sin(e)*d,Math.cos(a)*Math.cos(e)*d).add(vt.target);vt.update();Ji=null;he("time").value=Math.min(20.9,o.time);he("motion").checked=o.play;kl();he("where").textContent="Installation";Js=!0}}})(),ri.get("view")==="study"&&await rc(1),requestAnimationFrame(s=>{Sf(s),he("load").hidden=!0,document.body.dataset.ready="yes"})}lx().catch(i=>{console.error(i),he("load").querySelector("span").textContent="Model unavailable. Open the complete website folder."});})();

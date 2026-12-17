(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var s0=0,Pl=1,o0=2;var Il=1,Ra=2,Yn=3,ai=0,tn=1,et=2,pi=0,Ji=1,Zr=2,Ll=3,Dl=4,a0=5,Ii=100,l0=101,c0=102,h0=103,u0=104,f0=200,d0=201,p0=202,m0=203,na=204,ia=205,g0=206,x0=207,v0=208,_0=209,y0=210,M0=211,b0=212,S0=213,w0=214,Pa=0,Jr=1,Ia=2,$i=3,La=4,Da=5,Ua=6,Na=7,Fa=0,T0=1,A0=2,mi=0,E0=1,C0=2,R0=3,Ba=4,P0=5,I0=6,L0=7;var Ul=300,nr=301,ir=302,$r=303,Oa=304,ro=306,li=1e3,Ri=1001,ra=1002,Gt=1003,D0=1004;var so=1005;var Lt=1006,za=1007;var gi=1008;var kn=1009,Nl=1010,Fl=1011,Kr=1012,ka=1013,Zn=1014,_n=1015,Wt=1016,Va=1017,Ga=1018,jr=1020,Bl=35902,Ol=35899,zl=1021,kl=1022,Vt=1023,Fr=1026,Qr=1027,Ha=1028,Wa=1029,Vl=1030,Xa=1031;var qa=1033,oo=33776,ao=33777,lo=33778,co=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,ja=37492,Qa=37496,e1=37808,t1=37809,n1=37810,i1=37811,r1=37812,s1=37813,o1=37814,a1=37815,l1=37816,c1=37817,h1=37818,u1=37819,f1=37820,d1=37821,p1=36492,m1=36494,g1=36495,x1=36283,v1=36284,_1=36285,y1=36286;var Ps=2300,sa=2301,ea=2302,vl=2400,_l=2401,yl=2402;var U0=3200,N0=3201;var M1=0,F0=1,xi="",mn="srgb",ci="srgb-linear",Is="linear",ft="srgb";var Zi=7680;var Ml=519,B0=512,O0=513,z0=514,Gl=515,k0=516,V0=517,G0=518,H0=519,bl=35044,es=35048;var Hl="300 es",Un=2e3,Ls=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pc=1234567,As=Math.PI/180,Br=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Wl(i,e){return(i%e+e)%e}function Ju(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function $u(i,e,t){return i!==e?(t-i)/(e-i):0}function Es(i,e,t){return(1-t)*i+t*e}function Ku(i,e,t,n){return Es(i,e,1-Math.exp(-t*n))}function ju(i,e=1){return e-Math.abs(Wl(i,e*2)-e)}function Qu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function e2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function t2(i,e){return i+Math.floor(Math.random()*(e-i+1))}function n2(i,e){return i+Math.random()*(e-i)}function i2(i){return i*(.5-Math.random())}function r2(i){i!==void 0&&(Pc=i);let e=Pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s2(i){return i*As}function o2(i){return i*Br}function a2(i){return(i&i-1)===0&&i!==0}function l2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function c2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function h2(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),p=o((e-n)/2),d=s((n-e)/2),f=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*f,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*f,a*c);break;case"ZYZ":i.set(l*f,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ur(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Jn={DEG2RAD:As,RAD2DEG:Br,generateUUID:rr,clamp:je,euclideanModulo:Wl,mapLinear:Ju,inverseLerp:$u,lerp:Es,damp:Ku,pingpong:ju,smoothstep:Qu,smootherstep:e2,randInt:t2,randFloat:n2,randFloatSpread:i2,seededRandom:r2,degToRad:s2,radToDeg:o2,isPowerOfTwo:a2,ceilPowerOfTwo:l2,floorPowerOfTwo:c2,setQuaternionFromProperEuler:h2,normalize:en,denormalize:Ur},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=s[o+0],d=s[o+1],f=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=f,e[t+3]=x;return}if(u!==x||l!==p||c!==d||h!==f){let g=1-a,m=l*p+c*d+h*f+u*x,w=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let R=Math.sqrt(S),C=Math.atan2(R,m*w);g=Math.sin(g*C)/R,a=Math.sin(a*C)/R}let _=a*w;if(l=l*g+p*_,c=c*g+d*_,h=h*g+f*_,u=u*g+x*_,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],p=s[o+1],d=s[o+2],f=s[o+3];return e[t]=a*f+h*u+l*d-c*p,e[t+1]=l*f+h*p+c*u-a*d,e[t+2]=c*f+h*d+a*p-l*u,e[t+3]=h*f-a*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),p=l(n/2),d=l(r/2),f=l(s/2);switch(o){case"XYZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"YZX":this._x=p*h*u+c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u-p*d*f;break;case"XZY":this._x=p*h*u-c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u+p*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ic.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Y1.copy(this).projectOnVector(e),this.sub(Y1)}reflect(e){return this.sub(Y1.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Y1=new B,Ic=new ui,Ye=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],f=n[8],x=r[0],g=r[3],m=r[6],w=r[1],S=r[4],_=r[7],R=r[2],C=r[5],I=r[8];return s[0]=o*x+a*w+l*R,s[3]=o*g+a*S+l*C,s[6]=o*m+a*_+l*I,s[1]=c*x+h*w+u*R,s[4]=c*g+h*S+u*C,s[7]=c*m+h*_+u*I,s[2]=p*x+d*w+f*R,s[5]=p*g+d*S+f*C,s[8]=p*m+d*_+f*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*s,d=c*s-o*l,f=t*u+n*p+r*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=p*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Z1.makeScale(e,t)),this}rotate(e){return this.premultiply(Z1.makeRotation(-e)),this}translate(e,t){return this.premultiply(Z1.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Z1=new Ye;function Xl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function W0(){let i=Or("canvas");return i.style.display="block",i}var Lc={};function zr(i){i in Lc||(Lc[i]=!0,console.warn(i))}function X0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Dc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u2(){let i={enabled:!0,workingColorSpace:ci,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=oi(r.r),r.g=oi(r.g),r.b=oi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?Is:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ci]:{primaries:e,whitePoint:n,transfer:Is,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var nt=u2();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=Or("canvas")),yr.width=e.width,yr.height=e.height;let r=yr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=oi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f2=0,kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(J1(r[o].image)):s.push(J1(r[o]))}else s=J1(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function J1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d2=0,$1=new B,$t=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,r=Ri,s=Lt,o=gi,a=Vt,l=kn,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=rr(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($1).x}get height(){return this.source.getSize($1).y}get depth(){return this.source.getSize($1).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Ul;$t.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],f=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(f+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(d+1)/2,R=(m+1)/2,C=(h+p)/4,I=(u+x)/4,E=(f+g)/4;return S>_&&S>R?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=C/n,s=I/n):_>R?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=C/r,s=E/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=I/s,r=E/s),this.set(n,r,s,t),this}let w=Math.sqrt((g-f)*(g-f)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(g-f)/w,this.y=(u-x)/w,this.z=(p-h)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new $t(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new kr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ds=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ki=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Us=class extends Ht{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ki(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Xn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),Io.subVectors(this.max,_s),Mr.subVectors(e.a,_s),br.subVectors(e.b,_s),Sr.subVectors(e.c,_s),bi.subVectors(br,Mr),Si.subVectors(Sr,br),Wi.subVectors(Mr,Sr);let t=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Wi.y,Wi.x,0];return!K1(t,Mr,br,Sr,Io)||(t=[1,0,0,0,1,0,0,0,1],!K1(t,Mr,br,Sr,Io))?!1:(Lo.crossVectors(bi,Si),t=[Lo.x,Lo.y,Lo.z],K1(t,Mr,br,Sr,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ei=[new B,new B,new B,new B,new B,new B,new B,new B],In=new B,Po=new Xn,Mr=new B,br=new B,Sr=new B,bi=new B,Si=new B,Wi=new B,_s=new B,Io=new B,Lo=new B,Xi=new B;function K1(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Xi.fromArray(i,s);let a=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var p2=new Xn,ys=new B,j1=new B,Nn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p2.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);let t=ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ys,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(j1.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(j1)),this.expandByPoint(ys.copy(e.center).sub(j1))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ti=new B,Q1=new B,Do=new B,wi=new B,el=new B,Uo=new B,tl=new B,Ns=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Q1.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(Q1);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Do),a=wi.dot(this.direction),l=-wi.dot(Do),c=wi.lengthSq(),h=Math.abs(1-o*o),u,p,d,f;if(h>0)if(u=o*l-a,p=o*a-l,f=s*h,u>=0)if(p>=-f)if(p<=f){let x=1/h;u*=x,p*=x,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-f?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=f?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Q1).addScaledVector(Do,p),d}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),r=ti.dot(ti)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,r,s){el.subVectors(t,e),Uo.subVectors(n,e),tl.crossVectors(el,Uo);let o=this.direction.dot(tl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,e);let l=a*this.direction.dot(Uo.crossVectors(wi,Uo));if(l<0)return null;let c=a*this.direction.dot(el.cross(wi));if(c<0||l+c>o)return null;let h=-a*wi.dot(tl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,p,d,f,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,p,d,f,x,g)}set(e,t,n,r,s,o,a,l,c,h,u,p,d,f,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/wr.setFromMatrixColumn(e,0).length(),s=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*h,d=o*u,f=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+f*c,t[5]=p-x*c,t[9]=-a*l,t[2]=x-p*c,t[6]=f+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,f=c*h,x=c*u;t[0]=p+x*a,t[4]=f*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-f,t[6]=x+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,f=c*h,x=c*u;t[0]=p-x*a,t[4]=-o*u,t[8]=f+d*a,t[1]=d+f*a,t[5]=o*h,t[9]=x-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,d=o*u,f=a*h,x=a*u;t[0]=l*h,t[4]=f*c-d,t[8]=p*c+x,t[1]=l*u,t[5]=x*c+p,t[9]=d*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,f=a*l,x=a*c;t[0]=l*h,t[4]=x-p*u,t[8]=f*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+f,t[10]=p-x*u}else if(e.order==="XZY"){let p=o*l,d=o*c,f=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+x,t[5]=o*h,t[9]=d*u-f,t[2]=f*u-d,t[6]=a*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m2,e,g2)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ti.crossVectors(n,dn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ti.crossVectors(n,dn)),Ti.normalize(),No.crossVectors(dn,Ti),r[0]=Ti.x,r[4]=No.x,r[8]=dn.x,r[1]=Ti.y,r[5]=No.y,r[9]=dn.y,r[2]=Ti.z,r[6]=No.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],f=n[2],x=n[6],g=n[10],m=n[14],w=n[3],S=n[7],_=n[11],R=n[15],C=r[0],I=r[4],E=r[8],y=r[12],v=r[1],M=r[5],T=r[9],P=r[13],F=r[2],D=r[6],U=r[10],k=r[14],O=r[3],Y=r[7],$=r[11],ne=r[15];return s[0]=o*C+a*v+l*F+c*O,s[4]=o*I+a*M+l*D+c*Y,s[8]=o*E+a*T+l*U+c*$,s[12]=o*y+a*P+l*k+c*ne,s[1]=h*C+u*v+p*F+d*O,s[5]=h*I+u*M+p*D+d*Y,s[9]=h*E+u*T+p*U+d*$,s[13]=h*y+u*P+p*k+d*ne,s[2]=f*C+x*v+g*F+m*O,s[6]=f*I+x*M+g*D+m*Y,s[10]=f*E+x*T+g*U+m*$,s[14]=f*y+x*P+g*k+m*ne,s[3]=w*C+S*v+_*F+R*O,s[7]=w*I+S*M+_*D+R*Y,s[11]=w*E+S*T+_*U+R*$,s[15]=w*y+S*P+_*k+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],f=e[3],x=e[7],g=e[11],m=e[15];return f*(+s*l*u-r*c*u-s*a*p+n*c*p+r*a*d-n*l*d)+x*(+t*l*d-t*c*p+s*o*p-r*o*d+r*c*h-s*l*h)+g*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+m*(-r*a*h-t*l*u+t*a*p+r*o*u-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],f=e[12],x=e[13],g=e[14],m=e[15],w=u*g*c-x*p*c+x*l*d-a*g*d-u*l*m+a*p*m,S=f*p*c-h*g*c-f*l*d+o*g*d+h*l*m-o*p*m,_=h*x*c-f*u*c+f*a*d-o*x*d-h*a*m+o*u*m,R=f*u*l-h*x*l-f*a*p+o*x*p+h*a*g-o*u*g,C=t*w+n*S+r*_+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=w*I,e[1]=(x*p*s-u*g*s-x*r*d+n*g*d+u*r*m-n*p*m)*I,e[2]=(a*g*s-x*l*s+x*r*c-n*g*c-a*r*m+n*l*m)*I,e[3]=(u*l*s-a*p*s-u*r*c+n*p*c+a*r*d-n*l*d)*I,e[4]=S*I,e[5]=(h*g*s-f*p*s+f*r*d-t*g*d-h*r*m+t*p*m)*I,e[6]=(f*l*s-o*g*s-f*r*c+t*g*c+o*r*m-t*l*m)*I,e[7]=(o*p*s-h*l*s+h*r*c-t*p*c-o*r*d+t*l*d)*I,e[8]=_*I,e[9]=(f*u*s-h*x*s-f*n*d+t*x*d+h*n*m-t*u*m)*I,e[10]=(o*x*s-f*a*s+f*n*c-t*x*c-o*n*m+t*a*m)*I,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*I,e[12]=R*I,e[13]=(h*x*r-f*u*r+f*n*p-t*x*p-h*n*g+t*u*g)*I,e[14]=(f*a*r-o*x*r-f*n*l+t*x*l+o*n*g-t*a*g)*I,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*p+t*a*p)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,p=s*c,d=s*h,f=s*u,x=o*h,g=o*u,m=a*u,w=l*c,S=l*h,_=l*u,R=n.x,C=n.y,I=n.z;return r[0]=(1-(x+m))*R,r[1]=(d+_)*R,r[2]=(f-S)*R,r[3]=0,r[4]=(d-_)*C,r[5]=(1-(p+m))*C,r[6]=(g+w)*C,r[7]=0,r[8]=(f+S)*I,r[9]=(g-w)*I,r[10]=(1-(p+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=wr.set(r[0],r[1],r[2]).length(),o=wr.set(r[4],r[5],r[6]).length(),a=wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);let c=1/s,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Un,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),f,x;if(l)f=s/(o-s),x=o*s/(o-s);else if(a===Un)f=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ls)f=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),f,x;if(l)f=1/(o-s),x=o/(o-s);else if(a===Un)f=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ls)f=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new B,Ln=new $e,m2=new B(0,0,0),g2=new B(1,1,1),Ti=new B,No=new B,dn=new B,Nc=new $e,Fc=new ui,an=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x2=0,Bc=new B,Tr=new ui,ni=new $e,Fo=new B,Ms=new B,v2=new B,_2=new ui,Oc=new B(1,0,0),zc=new B(0,1,0),kc=new B(0,0,1),Vc={type:"added"},y2={type:"removed"},Ar={type:"childadded",child:null},nl={type:"childremoved",child:null},Et=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new an,n=new ui,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ye}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Oc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fo.copy(e):Fo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ms,Fo,this.up):ni.lookAt(Fo,Ms,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(ni),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y2),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,v2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,_2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Et.DEFAULT_UP=new B(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new B,ii=new B,il=new B,ri=new B,Er=new B,Cr=new B,Gc=new B,rl=new B,sl=new B,ol=new B,al=new At,ll=new At,cl=new At,Ci=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Dn.subVectors(e,t),r.cross(Dn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Dn.subVectors(r,t),ii.subVectors(n,t),il.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(ii),l=Dn.dot(il),c=ii.dot(ii),h=ii.dot(il),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,f=(o*h-a*l)*p;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return al.setScalar(0),ll.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,n),cl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(al,s.x),o.addScaledVector(ll,s.y),o.addScaledVector(cl,s.z),o}static isFrontFacing(e,t,n,r){return Dn.subVectors(n,t),ii.subVectors(e,t),Dn.cross(ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Dn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Er.subVectors(r,n),Cr.subVectors(s,n),rl.subVectors(e,n);let l=Er.dot(rl),c=Cr.dot(rl);if(l<=0&&c<=0)return t.copy(n);sl.subVectors(e,r);let h=Er.dot(sl),u=Cr.dot(sl);if(h>=0&&u<=h)return t.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Er,o);ol.subVectors(e,s);let d=Er.dot(ol),f=Cr.dot(ol);if(f>=0&&d<=f)return t.copy(s);let x=d*c-l*f;if(x<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Cr,a);let g=h*f-d*u;if(g<=0&&u-h>=0&&d-f>=0)return Gc.subVectors(s,r),a=(u-h)/(u-h+(d-f)),t.copy(r).addScaledVector(Gc,a);let m=1/(g+x+p);return o=x*m,a=p*m,t.copy(n).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=Wl(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=hl(o,s,e+1/3),this.g=hl(o,s,e),this.b=hl(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return nt.workingToColorSpace(Zt.copy(this),e),Math.round(je(Zt.r*255,0,255))*65536+Math.round(je(Zt.g*255,0,255))*256+Math.round(je(Zt.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=mn){nt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,r=Zt.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Bo);let n=Es(Ai.h,Bo.h,t),r=Es(Ai.s,Bo.s,t),s=Es(Ai.l,Bo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new _e;_e.NAMES=q0;var M2=0,Fn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Ji,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bn=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},si=b2();function b2(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function S2(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=je(i,-65504,65504),si.floatView[0]=i;let e=si.uint32View[0],t=e>>23&511;return si.baseTable[t]+((e&8388607)>>si.shiftTable[t])}function w2(i){let e=i>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[e]+(i&1023)]+si.exponentTable[e],si.floatView[0]}var Bs=class{static toHalfFloat(e){return S2(e)}static fromHalfFloat(e){return w2(e)}},Nt=new B,Oo=new Ee,T2=0,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ur(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var Os=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zs=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},A2=0,Tn=new $e,ul=new Et,Rr=new B,pn=new Xn,bs=new Xn,kt=new B,Ke=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A2++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xl(e)?zs:Os)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(pn.min,bs.min),pn.expandByPoint(kt),kt.addVectors(pn.max,bs.max),pn.expandByPoint(kt)):(pn.expandByPoint(bs.min),pn.expandByPoint(bs.max))}pn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kt.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),kt.add(Rr)),r=Math.max(r,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new B,l[E]=new B;let c=new B,h=new B,u=new B,p=new Ee,d=new Ee,f=new Ee,x=new B,g=new B;function m(E,y,v){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),p.fromBufferAttribute(s,E),d.fromBufferAttribute(s,y),f.fromBufferAttribute(s,v),h.sub(c),u.sub(c),d.sub(p),f.sub(p);let M=1/(d.x*f.y-f.x*d.y);isFinite(M)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(u,-d.y).multiplyScalar(M),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-f.x).multiplyScalar(M),a[E].add(x),a[y].add(x),a[v].add(x),l[E].add(g),l[y].add(g),l[v].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,y=w.length;E<y;++E){let v=w[E],M=v.start,T=v.count;for(let P=M,F=M+T;P<F;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new B,_=new B,R=new B,C=new B;function I(E){R.fromBufferAttribute(r,E),C.copy(R);let y=a[E];S.copy(y),S.sub(R.multiplyScalar(R.dot(y))).normalize(),_.crossVectors(C,y);let M=_.dot(l[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,M)}for(let E=0,y=w.length;E<y;++E){let v=w[E],M=v.start,T=v.count;for(let P=M,F=M+T;P<F;P+=3)I(e.getX(P+0)),I(e.getX(P+1)),I(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let p=0,d=e.count;p<d;p+=3){let f=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,f=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)p[f++]=c[d++]}return new Qe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=new $e,qi=new Ns,zo=new Nn,Wc=new B,ko=new B,Vo=new B,Go=new B,fl=new B,Ho=new B,Xc=new B,Wo=new B,Xe=class extends Et{constructor(e=new Ke,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(fl.fromBufferAttribute(u,e),o?Ho.addScaledVector(fl,h):Ho.addScaledVector(fl.sub(t),h))}t.add(Ho)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(zo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(zo,Wc)===null||qi.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Hc.copy(s).invert(),qi.copy(e.ray).applyMatrix4(Hc),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=p.length;f<x;f++){let g=p[f],m=o[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,R=S;_<R;_+=3){let C=a.getX(_),I=a.getX(_+1),E=a.getX(_+2);r=Xo(this,m,e,n,c,h,u,C,I,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=f,m=x;g<m;g+=3){let w=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);r=Xo(this,o,e,n,c,h,u,w,S,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=p.length;f<x;f++){let g=p[f],m=o[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,R=S;_<R;_+=3){let C=_,I=_+1,E=_+2;r=Xo(this,m,e,n,c,h,u,C,I,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=f,m=x;g<m;g+=3){let w=g,S=g+1,_=g+2;r=Xo(this,o,e,n,c,h,u,w,S,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function E2(i,e,t,n,r,s,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ai,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:i}}function Xo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,ko),i.getVertexPosition(l,Vo),i.getVertexPosition(c,Go);let h=E2(i,e,t,n,ko,Vo,Go,Xc);if(h){let u=new B;Ci.getBarycoord(Xc,ko,Vo,Go,u),r&&(h.uv=Ci.getInterpolatedAttribute(r,a,l,c,u,new Ee)),s&&(h.uv1=Ci.getInterpolatedAttribute(s,a,l,c,u,new Ee)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new B,materialIndex:0};Ci.getNormal(ko,Vo,Go,p.normal),h.face=p,h.barycoord=u}return h}var ln=class i extends Ke{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;f("z","y","x",-1,-1,n,t,e,o,s,0),f("z","y","x",1,-1,n,t,-e,o,s,1),f("x","z","y",1,1,e,n,t,r,o,2),f("x","z","y",1,-1,e,n,-t,r,o,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function f(x,g,m,w,S,_,R,C,I,E,y){let v=_/I,M=R/E,T=_/2,P=R/2,F=C/2,D=I+1,U=E+1,k=0,O=0,Y=new B;for(let $=0;$<U;$++){let ne=$*M-P;for(let de=0;de<D;de++){let ye=de*v-T;Y[x]=ye*w,Y[g]=ne*S,Y[m]=F,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[m]=C>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(de/I),u.push(1-$/E),k+=1}}for(let $=0;$<E;$++)for(let ne=0;ne<I;ne++){let de=p+ne+D*$,ye=p+ne+D*($+1),Pe=p+(ne+1)+D*($+1),ee=p+(ne+1)+D*$;l.push(de,ye,ee),l.push(ye,Pe,ee),O+=6}a.addGroup(d,O,y),d+=O,p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let r in n)e[r]=n[r]}return e}function C2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ql(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Y0={clone:sr,merge:jt},R2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R2,this.fragmentShader=P2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=C2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ks=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new B,qc=new Ee,Yc=new Ee,Jt=class extends ks{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Yc),t.subVectors(Yc,qc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(As*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Ir=1,la=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let s=new Jt(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let o=new Jt(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let l=new Jt(Pr,Ir,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Pr,Ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Vs=class extends $t{constructor(e=[],t=nr,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),s=new ot({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:pi});s.uniforms.tEquirect.value=t;let o=new Xe(r,s),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Lt),new la(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Mt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},I2={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;c.inputState.pinching&&p>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var cn=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var qn=class extends $t{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Gt,h=Gt,u,p){super(null,o,a,l,c,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends Qe{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new $e,Zc=new $e,qo=[],Jc=new Xn,L2=new $e,Ss=new Xe,ws=new Nn,gn=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,L2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Jc.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Jc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),ws.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Lr),Zc.multiplyMatrices(n,Lr),Ss.matrixWorld=Zc,Ss.raycast(e,qo);for(let o=0,a=qo.length;o<a;o++){let l=qo[o];l.instanceId=s,l.object=this,t.push(l)}qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new qn(new Float32Array(r*this.count),r,this.count,Ha,_n));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dl=new B,D2=new B,U2=new Ye,on=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dl.subVectors(n,t).cross(D2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U2.getNormalMatrix(e),r=this.coplanarPoint(dl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Nn,N2=new Ee(.5,.5),Yo=new B,Li=class{constructor(e=new on,t=new on,n=new on,r=new on,s=new on,o=new on){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],d=s[7],f=s[8],x=s[9],g=s[10],m=s[11],w=s[12],S=s[13],_=s[14],R=s[15];if(r[0].setComponents(c-o,d-h,m-f,R-w).normalize(),r[1].setComponents(c+o,d+h,m+f,R+w).normalize(),r[2].setComponents(c+a,d+u,m+x,R+S).normalize(),r[3].setComponents(c-a,d-u,m-x,R-S).normalize(),n)r[4].setComponents(l,p,g,_).normalize(),r[5].setComponents(c-l,d-p,m-g,R-_).normalize();else if(r[4].setComponents(c-l,d-p,m-g,R-_).normalize(),t===Un)r[5].setComponents(c+l,d+p,m+g,R+_).normalize();else if(t===Ls)r[5].setComponents(l,p,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=N2.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ha=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$c=new $e,Sl=new Ns,Zo=new Nn,Jo=new B,Gs=class extends Et{constructor(e=new Ke,t=new ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=s,e.ray.intersectsSphere(Zo)===!1)return;$c.copy(r).invert(),Sl.copy(e.ray).applyMatrix4($c);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let f=p,x=d;f<x;f++){let g=c.getX(f);Jo.fromBufferAttribute(u,g),Kc(Jo,g,l,r,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let f=p,x=d;f<x;f++)Jo.fromBufferAttribute(u,f),Kc(Jo,f,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Kc(i,e,t,n,r,s,o){let a=Sl.distanceSqToPoint(i);if(a<t){let l=new B;Sl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var On=class extends $t{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ji=class extends $t{constructor(e,t,n=Zn,r,s,o,a=Gt,l=Gt,c,h=Fr,u=1){if(h!==Fr&&h!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hs=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var fi=class i extends Ke{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],d=[],f=0,x=[],g=n/2,m=0;w(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(d,2));function w(){let _=new B,R=new B,C=0,I=(t-e)/n;for(let E=0;E<=s;E++){let y=[],v=E/s,M=v*(t-e)+e;for(let T=0;T<=r;T++){let P=T/r,F=P*l+a,D=Math.sin(F),U=Math.cos(F);R.x=M*D,R.y=-v*n+g,R.z=M*U,u.push(R.x,R.y,R.z),_.set(D,I,U).normalize(),p.push(_.x,_.y,_.z),d.push(P,1-v),y.push(f++)}x.push(y)}for(let E=0;E<r;E++)for(let y=0;y<s;y++){let v=x[y][E],M=x[y+1][E],T=x[y+1][E+1],P=x[y][E+1];(e>0||y!==0)&&(h.push(v,M,P),C+=3),(t>0||y!==s-1)&&(h.push(M,T,P),C+=3)}c.addGroup(m,C,0),m+=C}function S(_){let R=f,C=new Ee,I=new B,E=0,y=_===!0?e:t,v=_===!0?1:-1;for(let T=1;T<=r;T++)u.push(0,g*v,0),p.push(0,v,0),d.push(.5,.5),f++;let M=f;for(let T=0;T<=r;T++){let F=T/r*l+a,D=Math.cos(F),U=Math.sin(F);I.x=y*U,I.y=g*v,I.z=y*D,u.push(I.x,I.y,I.z),p.push(0,v,0),C.x=D*.5+.5,C.y=U*.5*v+.5,d.push(C.x,C.y),f++}for(let T=0;T<r;T++){let P=R+T,F=M+T;_===!0?h.push(F,F+1,P):h.push(F+1,F,P),E+=3}c.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],p=n[r+1]-h,d=(o-h)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ee:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],s=[],o=[],a=new B,l=new $e;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(je(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,f))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(je(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],d*f)),o[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Hr=class extends xn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ua=class extends Hr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yl(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let p=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var $o=new B,pl=new Yl,ml=new Yl,gl=new Yl,fa=class extends xn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:($o.subVectors(r[0],r[1]).add(r[0]),c=$o);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:($o.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),f<1e-4&&(f=x),g<1e-4&&(g=x),pl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,f,x,g),ml.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,f,x,g),gl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,f,x,g)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),ml.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),gl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(pl.calc(l),ml.calc(l),gl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jc(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function F2(i,e){let t=1-i;return t*t*e}function B2(i,e){return 2*(1-i)*i*e}function O2(i,e){return i*i*e}function Cs(i,e,t,n){return F2(i,e)+B2(i,t)+O2(i,n)}function z2(i,e){let t=1-i;return t*t*t*e}function k2(i,e){let t=1-i;return 3*t*t*i*e}function V2(i,e){return 3*(1-i)*i*i*e}function G2(i,e){return i*i*i*e}function Rs(i,e,t,n,r){return z2(i,e)+k2(i,t)+V2(i,n)+G2(i,r)}var Ws=class extends xn{constructor(e=new Ee,t=new Ee,n=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends xn{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y),Rs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xs=class extends xn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends xn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends xn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends xn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y),Cs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(jc(a,l.x,c.x,h.x,u.x),jc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:fa,CubicBezierCurve:Ws,CubicBezierCurve3:da,EllipseCurve:Hr,LineCurve:Xs,LineCurve3:pa,QuadraticBezierCurve:qs,QuadraticBezierCurve3:ma,SplineCurve:Ys}),ga=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Qc[r.type]().fromJSON(r))}return this}},Zs=class extends ga{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xs(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new qs(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ws(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ys(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Hr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wr=class extends Zs{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Zs().fromJSON(r))}return this}};function H2(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Z0(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Z2(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=t;p<r;p+=t){let d=i[p],f=i[p+1];d<a&&(a=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Js(s,o,t,a,l,c,0),o}function Z0(i,e,t,n,r){let s;if(r===of(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=e0(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=e0(o/n|0,i[o],i[o+1],s);return s&&Xr(s,s.next)&&(Ks(s),s=s.next),s}function Qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Ks(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Js(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Q2(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?X2(i,n,r,s):W2(i)){e.push(l.i,i.i,c.i),Ks(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=q2(Qi(i),e),Js(i,e,t,n,r,s,2)):o===2&&Y2(i,e,t,n,r,s):Js(Qi(i),e,t,n,r,s,1);break}}}function W2(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),p=Math.max(r,s,o),d=Math.max(a,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=d&&Ts(r,a,s,l,o,c,f.x,f.y)&&Tt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function X2(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Tt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,p=o.y,d=Math.min(a,l,c),f=Math.min(h,u,p),x=Math.max(a,l,c),g=Math.max(h,u,p),m=wl(d,f,e,t,n),w=wl(x,g,e,t,n),S=i.prevZ,_=i.nextZ;for(;S&&S.z>=m&&_&&_.z<=w;){if(S.x>=d&&S.x<=x&&S.y>=f&&S.y<=g&&S!==r&&S!==o&&Ts(a,h,l,u,c,p,S.x,S.y)&&Tt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=x&&_.y>=f&&_.y<=g&&_!==r&&_!==o&&Ts(a,h,l,u,c,p,_.x,_.y)&&Tt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=f&&S.y<=g&&S!==r&&S!==o&&Ts(a,h,l,u,c,p,S.x,S.y)&&Tt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=x&&_.y>=f&&_.y<=g&&_!==r&&_!==o&&Ts(a,h,l,u,c,p,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function q2(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Xr(n,r)&&$0(n,t,t.next,r)&&$s(n,r)&&$s(r,n)&&(e.push(n.i,t.i,r.i),Ks(t),Ks(t.next),t=i=r),t=t.next}while(t!==i);return Qi(t)}function Y2(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nf(o,a)){let l=K0(o,a);o=Qi(o,o.next),l=Qi(l,l.next),Js(o,e,t,n,r,s,0),Js(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Z2(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Z0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(tf(c))}r.sort(J2);for(let s=0;s<r.length;s++)t=$2(r[s],t);return t}function J2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function $2(i,e){let t=K2(i,e);if(!t)return e;let n=K0(t,i);return Qi(n,n.next),Qi(t,t.next)}function K2(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Xr(i,t))return t;do{if(Xr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&J0(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);$s(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&j2(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function j2(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Q2(i,e,t,n){let r=i;do r.z===0&&(r.z=wl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ef(r)}function ef(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function wl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function J0(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Ts(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&J0(i,e,t,n,r,s,o,a)}function nf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rf(i,e)&&($s(i,e)&&$s(e,i)&&sf(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||Xr(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xr(i,e){return i.x===e.x&&i.y===e.y}function $0(i,e,t,n){let r=jo(Tt(i,e,t)),s=jo(Tt(i,e,n)),o=jo(Tt(t,n,i)),a=jo(Tt(t,n,e));return!!(r!==s&&o!==a||r===0&&Ko(i,t,e)||s===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||a===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jo(i){return i>0?1:i<0?-1:0}function rf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $s(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function sf(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function K0(i,e){let t=Tl(i.i,i.x,i.y),n=Tl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function e0(i,e,t,n){let r=Tl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Al=class{static triangulate(e,t,n=2){return H2(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];t0(e),n0(n,e);let o=e.length;t.forEach(t0);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,n0(n,t[l]);let a=Al.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function t0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function n0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Kt=class i extends Ke{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,p=t/l,d=[],f=[],x=[],g=[];for(let m=0;m<h;m++){let w=m*p-o;for(let S=0;S<c;S++){let _=S*u-s;f.push(_,-w,0),x.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let S=w+c*m,_=w+c*(m+1),R=w+1+c*(m+1),C=w+1+c*m;d.push(S,_,C),d.push(_,R,C)}this.setIndex(d),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var js=class i extends Ke{constructor(e=new Wr([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(s,3)),this.setAttribute("uv",new He(o,2));function c(h){let u=r.length/3,p=h.extractPoints(t),d=p.shape,f=p.holes;Pi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=f.length;g<m;g++){let w=f[g];Pi.isClockWise(w)===!0&&(f[g]=w.reverse())}let x=Pi.triangulateShape(d,f);for(let g=0,m=f.length;g<m;g++){let w=f[g];d=d.concat(w)}for(let g=0,m=d.length;g<m;g++){let w=d[g];r.push(w.x,w.y,0),s.push(0,0,1),o.push(w.x,w.y)}for(let g=0,m=x.length;g<m;g++){let w=x[g],S=w[0]+u,_=w[1]+u,R=w[2]+u;n.push(S,_,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return af(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function af(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var er=class i extends Ke{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,p=new B,d=[],f=[],x=[],g=[];for(let m=0;m<=n;m++){let w=[],S=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let C=R/t;u.x=-e*Math.cos(r+C*s)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(r+C*s)*Math.sin(o+S*a),f.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(C+_,1-S),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let S=h[m][w+1],_=h[m][w],R=h[m+1][w],C=h[m+1][w+1];(m!==0||o>0)&&d.push(S,_,C),(m!==n-1||l<Math.PI)&&d.push(_,R,C)}this.setIndex(d),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qs=class extends Fn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ft=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=M1,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var di=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=M1,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xa=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},va=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var tr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_a=class extends tr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case _l:s=e,a=2*t-n;break;case yl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _l:o=e,l=2*n-t;break;case yl:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(n-t)/(r-t),x=f*f,g=x*f,m=-p*g+2*p*x-p*f,w=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*f+1,S=(-1-d)*g+(1.5+d)*x+.5*f,_=d*g-d*x;for(let R=0;R!==a;++R)s[R]=m*o[h+R]+w*o[c+R]+S*o[l+R]+_*o[u+R];return s}},ya=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let p=0;p!==a;++p)s[p]=o[c+p]*u+o[l+p]*h;return s}},Ma=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _a(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&lf(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ea,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let f=0;f!==n;++f){let x=t[u+f];if(x!==t[p+f]||x!==t[d+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=sa;var Di=class extends vn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ps;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="color";var Sa=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};Sa.prototype.ValueTypeName="number";var wa=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)ui.slerpFlat(s,0,o,c-a,o,c,l);return s}},eo=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends vn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ps;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName="vector";var ta={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Aa=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],f=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},j0=new Aa,qr=class{constructor(e){this.manager=e!==void 0?e:j0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,Ea=class extends qr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ta.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Dr.get(o);u===void 0&&(u=[],Dr.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=Or("img");function l(){h(),t&&t(this);let u=Dr.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onLoad&&d.onLoad(this)}Dr.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),ta.remove(`image:${e}`);let p=Dr.get(this)||[];for(let d=0;d<p.length;d++){let f=p[d];f.onError&&f.onError(u)}Dr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ta.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var to=class extends qr{constructor(e){super(e)}load(e,t,n,r){let s=new $t,o=new Ea(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},no=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},io=class extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xl=new $e,i0=new B,r0=new B,El=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),r0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r0),t.updateMatrixWorld(),xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zn=class extends ks{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cl=class extends El{constructor(){super(new zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ca=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zl="\\[\\]\\.:\\/",cf=new RegExp("["+Zl+"]","g"),Jl="[^"+Zl+"]",hf="[^"+Zl.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",Jl),ff=/(WCOD+)?/.source.replace("WCOD",hf),df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),mf=new RegExp("^"+uf+ff+df+pf+"$"),gf=["material","materials","bones","map"],Rl=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(e){let t=mf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);gf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Rl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z5=new Float32Array(1);function $l(i,e,t,n){let r=xf(n);switch(t){case zl:return i*e;case Ha:return i*e/r.components*r.byteLength;case Wa:return i*e/r.components*r.byteLength;case Vl:return i*e*2/r.components*r.byteLength;case Xa:return i*e*2/r.components*r.byteLength;case kl:return i*e*3/r.components*r.byteLength;case Vt:return i*e*4/r.components*r.byteLength;case qa:return i*e*4/r.components*r.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case $a:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(e,8)/2;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case e1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case t1:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case n1:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case i1:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case r1:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case s1:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case o1:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case a1:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case l1:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case c1:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case h1:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case u1:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case f1:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case d1:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case p1:case m1:case g1:return Math.ceil(i/4)*Math.ceil(e/4)*16;case x1:case v1:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _1:case y1:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xf(i){switch(i){case kn:case Nl:return{byteLength:1,components:1};case Kr:case Fl:case Wt:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Zn:case ka:case _n:return{byteLength:4,components:1};case Bl:case Ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wf(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,f)=>d.start-f.start);let p=0;for(let d=1;d<u.length;d++){let f=u[p],x=u[d];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,f=u.length;d<f;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$f=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,td="gl_FragColor = linearToOutputTexel( gl_FragColor );",nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,id=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gd=`uniform bool receiveShadow;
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
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bd=`PhysicalMaterial material;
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
#endif`,Sd=`struct PhysicalMaterial {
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
}`,wd=`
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Id=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ud=`#if defined( USE_POINTS_UV )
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
#endif`,Nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Od=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kd=`#ifdef USE_MORPHTARGETS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,Zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c3=`float getShadowMask() {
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
}`,h3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u3=`#ifdef USE_SKINNING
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
#endif`,f3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d3=`#ifdef USE_SKINNING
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
#endif`,p3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v3=`#ifdef USE_TRANSMISSION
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
#endif`,_3=`#ifdef USE_TRANSMISSION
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
#endif`,y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T3=`uniform sampler2D t2D;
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
}`,A3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P3=`#include <common>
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
}`,I3=`#if DEPTH_PACKING == 3200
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
}`,L3=`#define DISTANCE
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
}`,D3=`#define DISTANCE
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
}`,U3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F3=`uniform float scale;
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
}`,B3=`uniform vec3 diffuse;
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
}`,O3=`#include <common>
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
}`,z3=`uniform vec3 diffuse;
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
}`,k3=`#define LAMBERT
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
}`,V3=`#define LAMBERT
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
}`,G3=`#define MATCAP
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
}`,H3=`#define MATCAP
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
}`,W3=`#define NORMAL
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
}`,X3=`#define NORMAL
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
}`,q3=`#define PHONG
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
}`,Y3=`#define PHONG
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
}`,Z3=`#define STANDARD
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
}`,J3=`#define STANDARD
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
}`,$3=`#define TOON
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
}`,K3=`#define TOON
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
}`,j3=`uniform float size;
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
}`,Q3=`uniform vec3 diffuse;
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
}`,ep=`#include <common>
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
}`,tp=`uniform vec3 color;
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
}`,np=`uniform float rotation;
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
}`,ip=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Tf,alphahash_pars_fragment:Af,alphamap_fragment:Ef,alphamap_pars_fragment:Cf,alphatest_fragment:Rf,alphatest_pars_fragment:Pf,aomap_fragment:If,aomap_pars_fragment:Lf,batching_pars_vertex:Df,batching_vertex:Uf,begin_vertex:Nf,beginnormal_vertex:Ff,bsdfs:Bf,iridescence_fragment:Of,bumpmap_pars_fragment:zf,clipping_planes_fragment:kf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Hf,color_fragment:Wf,color_pars_fragment:Xf,color_pars_vertex:qf,color_vertex:Yf,common:Zf,cube_uv_reflection_fragment:Jf,defaultnormal_vertex:$f,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:ed,colorspace_fragment:td,colorspace_pars_fragment:nd,envmap_fragment:id,envmap_common_pars_fragment:rd,envmap_pars_fragment:sd,envmap_pars_vertex:od,envmap_physical_pars_fragment:xd,envmap_vertex:ad,fog_vertex:ld,fog_pars_vertex:cd,fog_fragment:hd,fog_pars_fragment:ud,gradientmap_pars_fragment:fd,lightmap_pars_fragment:dd,lights_lambert_fragment:pd,lights_lambert_pars_fragment:md,lights_pars_begin:gd,lights_toon_fragment:vd,lights_toon_pars_fragment:_d,lights_phong_fragment:yd,lights_phong_pars_fragment:Md,lights_physical_fragment:bd,lights_physical_pars_fragment:Sd,lights_fragment_begin:wd,lights_fragment_maps:Td,lights_fragment_end:Ad,logdepthbuf_fragment:Ed,logdepthbuf_pars_fragment:Cd,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Pd,map_fragment:Id,map_pars_fragment:Ld,map_particle_fragment:Dd,map_particle_pars_fragment:Ud,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:Fd,morphinstance_vertex:Bd,morphcolor_vertex:Od,morphnormal_vertex:zd,morphtarget_pars_vertex:kd,morphtarget_vertex:Vd,normal_fragment_begin:Gd,normal_fragment_maps:Hd,normal_pars_fragment:Wd,normal_pars_vertex:Xd,normal_vertex:qd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:Zd,clearcoat_normal_fragment_maps:Jd,clearcoat_pars_fragment:$d,iridescence_pars_fragment:Kd,opaque_fragment:jd,packing:Qd,premultiplied_alpha_fragment:e3,project_vertex:t3,dithering_fragment:n3,dithering_pars_fragment:i3,roughnessmap_fragment:r3,roughnessmap_pars_fragment:s3,shadowmap_pars_fragment:o3,shadowmap_pars_vertex:a3,shadowmap_vertex:l3,shadowmask_pars_fragment:c3,skinbase_vertex:h3,skinning_pars_vertex:u3,skinning_vertex:f3,skinnormal_vertex:d3,specularmap_fragment:p3,specularmap_pars_fragment:m3,tonemapping_fragment:g3,tonemapping_pars_fragment:x3,transmission_fragment:v3,transmission_pars_fragment:_3,uv_pars_fragment:y3,uv_pars_vertex:M3,uv_vertex:b3,worldpos_vertex:S3,background_vert:w3,background_frag:T3,backgroundCube_vert:A3,backgroundCube_frag:E3,cube_vert:C3,cube_frag:R3,depth_vert:P3,depth_frag:I3,distanceRGBA_vert:L3,distanceRGBA_frag:D3,equirect_vert:U3,equirect_frag:N3,linedashed_vert:F3,linedashed_frag:B3,meshbasic_vert:O3,meshbasic_frag:z3,meshlambert_vert:k3,meshlambert_frag:V3,meshmatcap_vert:G3,meshmatcap_frag:H3,meshnormal_vert:W3,meshnormal_frag:X3,meshphong_vert:q3,meshphong_frag:Y3,meshphysical_vert:Z3,meshphysical_frag:J3,meshtoon_vert:$3,meshtoon_frag:K3,points_vert:j3,points_frag:Q3,shadow_vert:ep,shadow_frag:tp,sprite_vert:np,sprite_frag:ip},ge={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},$n={basic:{uniforms:jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new _e(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:jt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:jt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new _e(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:jt([ge.points,ge.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:jt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:jt([ge.common,ge.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:jt([ge.sprite,ge.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:jt([ge.common,ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:jt([ge.lights,ge.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};$n.physical={uniforms:jt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var b1={r:0,b:0,g:0},or=new an,rp=new $e;function sp(i,e,t,n,r,s,o){let a=new _e(0),l=s===!0?0:1,c,h,u=null,p=0,d=null;function f(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?t:e).get(_)),_}function x(S){let _=!1,R=f(S);R===null?m(a,l):R&&R.isColor&&(m(R,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,_){let R=f(_);R&&(R.isCubeTexture||R.mapping===ro)?(h===void 0&&(h=new Xe(new ln(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:sr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),or.copy(_.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rp.makeRotationFromEuler(or)),h.material.toneMapped=nt.getTransfer(R.colorSpace)!==ft,(u!==R||p!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,p=R.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Xe(new Kt(2,2),new ot({name:"BackgroundMaterial",uniforms:sr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=nt.getTransfer(R.colorSpace)!==ft,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||p!==R.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,p=R.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,_){S.getRGB(b1,ql(i)),n.buffers.color.setClear(b1.r,b1.g,b1.b,_,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:x,addToRenderList:g,dispose:w}}function op(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(v,M,T,P,F){let D=!1,U=u(P,T,M);s!==U&&(s=U,c(s.object)),D=d(v,P,T,F),D&&f(v,P,T,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(v,M,T,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,M,T){let P=T.wireframe===!0,F=n[v.id];F===void 0&&(F={},n[v.id]=F);let D=F[M.id];D===void 0&&(D={},F[M.id]=D);let U=D[P];return U===void 0&&(U=p(l()),D[P]=U),U}function p(v){let M=[],T=[],P=[];for(let F=0;F<t;F++)M[F]=0,T[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:T,attributeDivisors:P,object:v,attributes:{},index:null}}function d(v,M,T,P){let F=s.attributes,D=M.attributes,U=0,k=T.getAttributes();for(let O in k)if(k[O].location>=0){let $=F[O],ne=D[O];if(ne===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),$===void 0||$.attribute!==ne||ne&&$.data!==ne.data)return!0;U++}return s.attributesNum!==U||s.index!==P}function f(v,M,T,P){let F={},D=M.attributes,U=0,k=T.getAttributes();for(let O in k)if(k[O].location>=0){let $=D[O];$===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&($=v.instanceColor));let ne={};ne.attribute=$,$&&$.data&&(ne.data=$.data),F[O]=ne,U++}s.attributes=F,s.attributesNum=U,s.index=P}function x(){let v=s.newAttributes;for(let M=0,T=v.length;M<T;M++)v[M]=0}function g(v){m(v,0)}function m(v,M){let T=s.newAttributes,P=s.enabledAttributes,F=s.attributeDivisors;T[v]=1,P[v]===0&&(i.enableVertexAttribArray(v),P[v]=1),F[v]!==M&&(i.vertexAttribDivisor(v,M),F[v]=M)}function w(){let v=s.newAttributes,M=s.enabledAttributes;for(let T=0,P=M.length;T<P;T++)M[T]!==v[T]&&(i.disableVertexAttribArray(T),M[T]=0)}function S(v,M,T,P,F,D,U){U===!0?i.vertexAttribIPointer(v,M,T,F,D):i.vertexAttribPointer(v,M,T,P,F,D)}function _(v,M,T,P){x();let F=P.attributes,D=T.getAttributes(),U=M.defaultAttributeValues;for(let k in D){let O=D[k];if(O.location>=0){let Y=F[k];if(Y===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){let $=Y.normalized,ne=Y.itemSize,de=e.get(Y);if(de===void 0)continue;let ye=de.buffer,Pe=de.type,ee=de.bytesPerElement,X=Pe===i.INT||Pe===i.UNSIGNED_INT||Y.gpuType===ka;if(Y.isInterleavedBufferAttribute){let te=Y.data,le=te.stride,Se=Y.offset;if(te.isInstancedInterleavedBuffer){for(let fe=0;fe<O.locationSize;fe++)m(O.location+fe,te.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<O.locationSize;fe++)g(O.location+fe);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let fe=0;fe<O.locationSize;fe++)S(O.location+fe,ne/O.locationSize,Pe,$,le*ee,(Se+ne/O.locationSize*fe)*ee,X)}else{if(Y.isInstancedBufferAttribute){for(let te=0;te<O.locationSize;te++)m(O.location+te,Y.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let te=0;te<O.locationSize;te++)g(O.location+te);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let te=0;te<O.locationSize;te++)S(O.location+te,ne/O.locationSize,Pe,$,ne*ee,ne/O.locationSize*te*ee,X)}}else if(U!==void 0){let $=U[k];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(O.location,$);break;case 3:i.vertexAttrib3fv(O.location,$);break;case 4:i.vertexAttrib4fv(O.location,$);break;default:i.vertexAttrib1fv(O.location,$)}}}}w()}function R(){E();for(let v in n){let M=n[v];for(let T in M){let P=M[T];for(let F in P)h(P[F].object),delete P[F];delete M[T]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;let M=n[v.id];for(let T in M){let P=M[T];for(let F in P)h(P[F].object),delete P[F];delete M[T]}delete n[v.id]}function I(v){for(let M in n){let T=n[M];if(T[v.id]===void 0)continue;let P=T[v.id];for(let F in P)h(P[F].object),delete P[F];delete T[v.id]}}function E(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function ap(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let f=0;f<u;f++)d+=h[f];t.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<c.length;f++)o(c[f],h[f],p[f]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x]*p[x];t.update(f,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==Vt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let E=I===Wt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==kn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==_n&&!E)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=f>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:R,maxSamples:C}}function cp(i){let e=this,t=null,n=0,r=!1,s=!1,o=new on,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||r;return r=p,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let f=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!r||f===null||f.length===0||s&&!g)s?h(null):c();else{let w=s?0:n,S=w*4,_=m.clippingState||null;l.value=_,_=h(f,p,S,d);for(let R=0;R!==S;++R)_[R]=t[R];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,f){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,f!==!0||g===null){let m=d+x*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,_=d;S!==x;++S,_+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function hp(i){let e=new WeakMap;function t(o,a){return a===$r?o.mapping=nr:a===Oa&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$r||a===Oa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ca(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ns=4,Q0=[.125,.215,.35,.446,.526,.582],cr=20,Kl=new zn,eh=new _e,jl=null,Ql=0,ec=0,tc=!1,lr=(1+Math.sqrt(5))/2,ts=1/lr,th=[new B(-lr,ts,0),new B(lr,ts,0),new B(-ts,0,lr),new B(ts,0,lr),new B(0,lr,-ts),new B(0,lr,ts),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],up=new B,rs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=up}=s;jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jl,Ql,ec),this._renderer.xr.enabled=tc,e.scissorTest=!1,S1(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Wt,format:Vt,colorSpace:ci,depthBuffer:!1},r=nh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fp(s)),this._blurMaterial=dp(s,e,t)}return r}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,n,r,s){let l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(eh),u.toneMapping=mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Bn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Xe(new ln,x),m=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,m=!0):(x.color.copy(eh),m=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):_===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));let R=this._cubeSize;S1(r,_*R,S>2?R:0,R,R),u.setRenderTarget(r),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===nr||e.mapping===ir;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;S1(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Kl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=th[(r-s-1)%th.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*cr-1),x=s/f,g=isFinite(s)?1+Math.floor(h*x):cr;g>cr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cr}`);let m=[],w=0;for(let I=0;I<cr;++I){let E=I/x,y=Math.exp(-E*E/2);m.push(y),I===0?w+=y:I<g&&(w+=2*y)}for(let I=0;I<m.length;I++)m[I]=m[I]/w;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=f,p.mipInt.value=S-n;let _=this._sizeLods[r],R=3*_*(r>S-ns?r-S+ns:0),C=4*(this._cubeSize-_);S1(t,R,C,3*_,2*_),l.setRenderTarget(t),l.render(u,Kl)}};function fp(i){let e=[],t=[],n=[],r=i,s=i-ns+1+Q0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ns?l=Q0[o-i+ns-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,f=6,x=3,g=2,m=1,w=new Float32Array(x*f*d),S=new Float32Array(g*f*d),_=new Float32Array(m*f*d);for(let C=0;C<d;C++){let I=C%3*2/3-1,E=C>2?0:-1,y=[I,E,0,I+2/3,E,0,I+2/3,E+1,0,I,E,0,I+2/3,E+1,0,I,E+1,0];w.set(y,x*f*C),S.set(p,g*f*C);let v=[C,C,C,C,C,C];_.set(v,m*f*C)}let R=new Ke;R.setAttribute("position",new Qe(w,x)),R.setAttribute("uv",new Qe(S,g)),R.setAttribute("faceIndex",new Qe(_,m)),e.push(R),r>ns&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nh(i,e,t){let n=new Ht(i,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function S1(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function dp(i,e,t){let n=new Float32Array(cr),r=new B(0,1,0);return new ot({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function ih(){return new ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function rh(){return new ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function pp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===$r||l===Oa,h=l===nr||l===ir;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new rs(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new rs(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function gp(i,e,t,n){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(u){let p=[],d=u.index,f=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let S=0,_=w.length;S<_;S+=3){let R=w[S+0],C=w[S+1],I=w[S+2];p.push(R,C,C,I,I,R)}}else if(f!==void 0){let w=f.array;x=f.version;for(let S=0,_=w.length/3-1;S<_;S+=3){let R=S+0,C=S+1,I=S+2;p.push(R,C,C,I,I,R)}}else return;let g=new(Xl(p)?zs:Os)(p,1);g.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){let p=s.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xp(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,p*o,f),t.update(d,n,f))}function h(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,n,1)}function u(p,d,f,x){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)c(p[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,x,0,f);let m=0;for(let w=0;w<f;w++)m+=d[w]*x[w];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function _p(i,e,t){let n=new WeakMap,r=new At;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;d===!0&&(S=1),f===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*R*4*u),I=new Ds(C,_,R,u);I.type=_n,I.needsUpdate=!0;let E=S*4;for(let v=0;v<u;v++){let M=g[v],T=m[v],P=w[v],F=_*R*4*v;for(let D=0;D<M.count;D++){let U=D*E;d===!0&&(r.fromBufferAttribute(M,D),C[F+U+0]=r.x,C[F+U+1]=r.y,C[F+U+2]=r.z,C[F+U+3]=0),f===!0&&(r.fromBufferAttribute(T,D),C[F+U+4]=r.x,C[F+U+5]=r.y,C[F+U+6]=r.z,C[F+U+7]=0),x===!0&&(r.fromBufferAttribute(P,D),C[F+U+8]=r.x,C[F+U+9]=r.y,C[F+U+10]=r.z,C[F+U+11]=P.itemSize===4?r.w:1)}}p={count:u,texture:I,size:new Ee(_,R)},n.set(a,p),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let f=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function yp(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Sh=new $t,sh=new ji(1,1),wh=new Ds,Th=new Ki,Ah=new Vs,oh=[],ah=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=oh[r];if(s===void 0&&(s=new Float32Array(r),oh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function A1(i,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Tp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),zt(t,n)}}function Ap(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),zt(t,n)}}function Ep(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),zt(t,n)}}function Cp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Lp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Fp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(sh.compareFunction=Gl,s=sh):s=Sh,t.setTexture2D(e||s,r)}function Bp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Th,r)}function Op(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ah,r)}function zp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||wh,r)}function kp(i){switch(i){case 5126:return Mp;case 35664:return bp;case 35665:return Sp;case 35666:return wp;case 35674:return Tp;case 35675:return Ap;case 35676:return Ep;case 5124:case 35670:return Cp;case 35667:case 35671:return Rp;case 35668:case 35672:return Pp;case 35669:case 35673:return Ip;case 5125:return Lp;case 36294:return Dp;case 36295:return Up;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return zp}}function Vp(i,e){i.uniform1fv(this.addr,e)}function Gp(i,e){let t=ss(e,this.size,2);i.uniform2fv(this.addr,t)}function Hp(i,e){let t=ss(e,this.size,3);i.uniform3fv(this.addr,t)}function Wp(i,e){let t=ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Xp(i,e){let t=ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qp(i,e){let t=ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yp(i,e){let t=ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zp(i,e){i.uniform1iv(this.addr,e)}function Jp(i,e){i.uniform2iv(this.addr,e)}function $p(i,e){i.uniform3iv(this.addr,e)}function Kp(i,e){i.uniform4iv(this.addr,e)}function jp(i,e){i.uniform1uiv(this.addr,e)}function Qp(i,e){i.uniform2uiv(this.addr,e)}function e4(i,e){i.uniform3uiv(this.addr,e)}function t4(i,e){i.uniform4uiv(this.addr,e)}function n4(i,e,t){let n=this.cache,r=e.length,s=A1(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Sh,s[o])}function i4(i,e,t){let n=this.cache,r=e.length,s=A1(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Th,s[o])}function r4(i,e,t){let n=this.cache,r=e.length,s=A1(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ah,s[o])}function s4(i,e,t){let n=this.cache,r=e.length,s=A1(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||wh,s[o])}function o4(i){switch(i){case 5126:return Vp;case 35664:return Gp;case 35665:return Hp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return $p;case 35669:case 35673:return Kp;case 5125:return jp;case 36294:return Qp;case 36295:return e4;case 36296:return t4;case 35678:case 36198:case 36298:case 36306:case 35682:return n4;case 35679:case 36299:case 36307:return i4;case 35680:case 36300:case 36308:case 36293:return r4;case 36289:case 36303:case 36311:case 36292:return s4}}var ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kp(t.type)}},rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o4(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function uh(i,e){i.seq.push(e),i.map[e.id]=e}function a4(i,e,t){let n=i.name,r=n.length;for(nc.lastIndex=0;;){let s=nc.exec(n),o=nc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){uh(t,c===void 0?new ic(a,i,e):new rc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new sc(a),uh(t,u)),t=u}}}var is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);a4(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l4=37297,c4=0;function h4(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dh=new Ye;function u4(i){nt._getMatrix(dh,nt.workingColorSpace,i);let e=`mat3( ${dh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Is:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+h4(i.getShaderSource(e),a)}else return s}function f4(i,e){let t=u4(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d4(i,e){let t;switch(e){case E0:t="Linear";break;case C0:t="Reinhard";break;case R0:t="Cineon";break;case Ba:t="ACESFilmic";break;case I0:t="AgX";break;case L0:t="Neutral";break;case P0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var w1=new B;function p4(){nt.getLuminanceCoefficients(w1);let i=w1.x.toFixed(4),e=w1.y.toFixed(4),t=w1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function g4(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x4(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ho(i){return i!==""}function mh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v4=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(v4,y4)}var _4=new Map;function y4(i,e){let t=qe[e];if(t===void 0){let n=_4.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}var M4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(M4,b4)}function b4(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function S4(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Il?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ra?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function w4(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T4(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function A4(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fa:e="ENVMAP_BLENDING_MULTIPLY";break;case T0:e="ENVMAP_BLENDING_MIX";break;case A0:e="ENVMAP_BLENDING_ADD";break}return e}function E4(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function C4(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=S4(t),c=w4(t),h=T4(t),u=A4(t),p=E4(t),d=m4(t),f=g4(s),x=r.createProgram(),g,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ho).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(g=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?qe.tonemapping_pars_fragment:"",t.toneMapping!==mi?d4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,f4("linearToOutputTexel",t.outputColorSpace),p4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=oc(o),o=mh(o,t),o=gh(o,t),a=oc(a),a=mh(a,t),a=gh(a,t),o=xh(o),a=xh(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=w+g+o,_=w+m+a,R=fh(r,r.VERTEX_SHADER,S),C=fh(r,r.FRAGMENT_SHADER,_);r.attachShader(x,R),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(M){if(i.debug.checkShaderErrors){let T=r.getProgramInfoLog(x)||"",P=r.getShaderInfoLog(R)||"",F=r.getShaderInfoLog(C)||"",D=T.trim(),U=P.trim(),k=F.trim(),O=!0,Y=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,R,C);else{let $=ph(r,R,"vertex"),ne=ph(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+$+`
`+ne)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||k==="")&&(Y=!1);Y&&(M.diagnostics={runnable:O,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:k,prefix:m}})}r.deleteShader(R),r.deleteShader(C),E=new is(r,x),y=x4(r,x)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,l4)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c4++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}var R4=0,ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lc(e),t.set(e,n)),n}},lc=class{constructor(e){this.id=R4++,this.code=e,this.usedTimes=0}};function P4(i,e,t,n,r,s,o){let a=new Fs,l=new ac,c=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,v,M,T,P){let F=T.fog,D=P.geometry,U=y.isMeshStandardMaterial?T.environment:null,k=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),O=k&&k.mapping===ro?k.image.height:null,Y=f[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=$!==void 0?$.length:0,de=0;D.morphAttributes.position!==void 0&&(de=1),D.morphAttributes.normal!==void 0&&(de=2),D.morphAttributes.color!==void 0&&(de=3);let ye,Pe,ee,X;if(Y){let Je=$n[Y];ye=Je.vertexShader,Pe=Je.fragmentShader}else ye=y.vertexShader,Pe=y.fragmentShader,l.update(y),ee=l.getVertexShaderID(y),X=l.getFragmentShaderID(y);let te=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Se=P.isInstancedMesh===!0,fe=P.isBatchedMesh===!0,Ne=!!y.map,xt=!!y.matcap,N=!!k,Ue=!!y.aoMap,ae=!!y.lightMap,Ie=!!y.bumpMap,pe=!!y.normalMap,it=!!y.displacementMap,Te=!!y.emissiveMap,Ge=!!y.metalnessMap,vt=!!y.roughnessMap,gt=y.anisotropy>0,L=y.clearcoat>0,b=y.dispersion>0,W=y.iridescence>0,j=y.sheen>0,ie=y.transmission>0,q=gt&&!!y.anisotropyMap,xe=L&&!!y.clearcoatMap,he=L&&!!y.clearcoatNormalMap,be=L&&!!y.clearcoatRoughnessMap,Re=W&&!!y.iridescenceMap,re=W&&!!y.iridescenceThicknessMap,ce=j&&!!y.sheenColorMap,Fe=j&&!!y.sheenRoughnessMap,Ae=!!y.specularMap,me=!!y.specularColorMap,ke=!!y.specularIntensityMap,z=ie&&!!y.transmissionMap,se=ie&&!!y.thicknessMap,ue=!!y.gradientMap,we=!!y.alphaMap,K=y.alphaTest>0,Q=!!y.alphaHash,ve=!!y.extensions,De=mi;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(De=i.toneMapping);let ct={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:ye,fragmentShader:Pe,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:fe,batchingColor:fe&&P._colorsTexture!==null,instancing:Se,instancingColor:Se&&P.instanceColor!==null,instancingMorph:Se&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ci,alphaToCoverage:!!y.alphaToCoverage,map:Ne,matcap:xt,envMap:N,envMapMode:N&&k.mapping,envMapCubeUVHeight:O,aoMap:Ue,lightMap:ae,bumpMap:Ie,normalMap:pe,displacementMap:p&&it,emissiveMap:Te,normalMapObjectSpace:pe&&y.normalMapType===F0,normalMapTangentSpace:pe&&y.normalMapType===M1,metalnessMap:Ge,roughnessMap:vt,anisotropy:gt,anisotropyMap:q,clearcoat:L,clearcoatMap:xe,clearcoatNormalMap:he,clearcoatRoughnessMap:be,dispersion:b,iridescence:W,iridescenceMap:Re,iridescenceThicknessMap:re,sheen:j,sheenColorMap:ce,sheenRoughnessMap:Fe,specularMap:Ae,specularColorMap:me,specularIntensityMap:ke,transmission:ie,transmissionMap:z,thicknessMap:se,gradientMap:ue,opaque:y.transparent===!1&&y.blending===Ji&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:K,alphaHash:Q,combine:y.combine,mapUv:Ne&&x(y.map.channel),aoMapUv:Ue&&x(y.aoMap.channel),lightMapUv:ae&&x(y.lightMap.channel),bumpMapUv:Ie&&x(y.bumpMap.channel),normalMapUv:pe&&x(y.normalMap.channel),displacementMapUv:it&&x(y.displacementMap.channel),emissiveMapUv:Te&&x(y.emissiveMap.channel),metalnessMapUv:Ge&&x(y.metalnessMap.channel),roughnessMapUv:vt&&x(y.roughnessMap.channel),anisotropyMapUv:q&&x(y.anisotropyMap.channel),clearcoatMapUv:xe&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(y.sheenRoughnessMap.channel),specularMapUv:Ae&&x(y.specularMap.channel),specularColorMapUv:me&&x(y.specularColorMap.channel),specularIntensityMapUv:ke&&x(y.specularIntensityMap.channel),transmissionMapUv:z&&x(y.transmissionMap.channel),thicknessMapUv:se&&x(y.thicknessMap.channel),alphaMapUv:we&&x(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(pe||gt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Ne||we),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:de,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Ne&&y.map.isVideoTexture===!0&&nt.getTransfer(y.map.colorSpace)===ft,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&nt.getTransfer(y.emissiveMap.colorSpace)===ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===et,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ve&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&y.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function m(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let M in y.defines)v.push(M),v.push(y.defines[M]);return y.isRawShaderMaterial===!1&&(w(v,y),S(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function w(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function S(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let v=f[y.type],M;if(v){let T=$n[v];M=Y0.clone(T.uniforms)}else M=y.uniforms;return M}function R(y,v){let M;for(let T=0,P=h.length;T<P;T++){let F=h[T];if(F.cacheKey===v){M=F,++M.usedTimes;break}}return M===void 0&&(M=new C4(i,v,y,s),h.push(M)),M}function C(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function I(y){l.remove(y)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:E}}function I4(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function L4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,p,d,f,x,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:d,groupOrder:f,renderOrder:u.renderOrder,z:x,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=d,m.groupOrder=f,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,p,d,f,x,g){let m=o(u,p,d,f,x,g);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(u,p,d,f,x,g){let m=o(u,p,d,f,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,p){t.length>1&&t.sort(u||L4),n.length>1&&n.sort(p||_h),r.length>1&&r.sort(p||_h)}function h(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function D4(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new yh,i.set(n,[o])):r>=s.length?(o=new yh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function U4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new _e};break;case"SpotLight":t={position:new B,direction:new B,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function N4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F4=0;function B4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O4(i){let e=new U4,t=N4(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let r=new B,s=new $e,o=new $e;function a(c){let h=0,u=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,f=0,x=0,g=0,m=0,w=0,S=0,_=0,R=0,C=0,I=0;c.sort(B4);for(let y=0,v=c.length;y<v;y++){let M=c[y],T=M.color,P=M.intensity,F=M.distance,D=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=T.r*P,u+=T.g*P,p+=T.b*P;else if(M.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(M.sh.coefficients[U],P);I++}else if(M.isDirectionalLight){let U=e.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let k=M.shadow,O=t.get(M);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=M.shadow.matrix,w++}n.directional[d]=U,d++}else if(M.isSpotLight){let U=e.get(M);U.position.setFromMatrixPosition(M.matrixWorld),U.color.copy(T).multiplyScalar(P),U.distance=F,U.coneCos=Math.cos(M.angle),U.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),U.decay=M.decay,n.spot[x]=U;let k=M.shadow;if(M.map&&(n.spotLightMap[R]=M.map,R++,k.updateMatrices(M),M.castShadow&&C++),n.spotLightMatrix[x]=k.matrix,M.castShadow){let O=t.get(M);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=D,_++}x++}else if(M.isRectAreaLight){let U=e.get(M);U.color.copy(T).multiplyScalar(P),U.halfWidth.set(M.width*.5,0,0),U.halfHeight.set(0,M.height*.5,0),n.rectArea[g]=U,g++}else if(M.isPointLight){let U=e.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),U.distance=M.distance,U.decay=M.decay,M.castShadow){let k=M.shadow,O=t.get(M);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,n.pointShadow[f]=O,n.pointShadowMap[f]=D,n.pointShadowMatrix[f]=M.shadow.matrix,S++}n.point[f]=U,f++}else if(M.isHemisphereLight){let U=e.get(M);U.skyColor.copy(M.color).multiplyScalar(P),U.groundColor.copy(M.groundColor).multiplyScalar(P),n.hemi[m]=U,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let E=n.hash;(E.directionalLength!==d||E.pointLength!==f||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==R||E.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=f,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,E.directionalLength=d,E.pointLength=f,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=R,E.numLightProbes=I,n.version=F4++)}function l(c,h){let u=0,p=0,d=0,f=0,x=0,g=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let S=c[m];if(S.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(S.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let _=n.rectArea[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),f++}else if(S.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Mh(i){let e=new O4(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function z4(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Mh(i),e.set(r,[a])):s>=o.length?(a=new Mh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V4=`uniform sampler2D shadow_pass;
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
}`;function G4(i,e,t){let n=new Li,r=new Ee,s=new Ee,o=new At,a=new xa({depthPacking:N0}),l=new va,c={},h=t.maxTextureSize,u={[ai]:tn,[tn]:ai,[et]:et},p=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:k4,fragmentShader:V4}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new Ke;f.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let m=this.type;this.render=function(C,I,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),T=i.state;T.setBlending(pi),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let P=m!==Yn&&this.type===Yn,F=m===Yn&&this.type!==Yn;for(let D=0,U=C.length;D<U;D++){let k=C[D],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Y=O.getFrameExtents();if(r.multiply(Y),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Y.x),r.x=s.x*Y.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Y.y),r.y=s.y*Y.y,O.mapSize.y=s.y)),O.map===null||P===!0||F===!0){let ne=this.type!==Yn?{minFilter:Gt,magFilter:Gt}:{};O.map!==null&&O.map.dispose(),O.map=new Ht(r.x,r.y,ne),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let $=O.getViewportCount();for(let ne=0;ne<$;ne++){let de=O.getViewport(ne);o.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),T.viewport(o),O.updateMatrices(k,ne),n=O.getFrustum(),_(I,E,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===Yn&&w(O,E),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(y,v,M)};function w(C,I){let E=e.update(x);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ht(r.x,r.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,E,p,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,E,d,x,null)}function S(C,I,E,y){let v=null,M=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(M!==void 0)v=M;else if(v=E.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let T=v.uuid,P=I.uuid,F=c[T];F===void 0&&(F={},c[T]=F);let D=F[P];D===void 0&&(D=v.clone(),F[P]=D,I.addEventListener("dispose",R)),v=D}if(v.visible=I.visible,v.wireframe=I.wireframe,y===Yn?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let T=i.properties.get(v);T.light=E}return v}function _(C,I,E,y,v){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Yn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);let P=e.update(C),F=C.material;if(Array.isArray(F)){let D=P.groups;for(let U=0,k=D.length;U<k;U++){let O=D[U],Y=F[O.materialIndex];if(Y&&Y.visible){let $=S(C,Y,y,v);C.onBeforeShadow(i,C,I,E,P,$,O),i.renderBufferDirect(E,null,P,$,C,O),C.onAfterShadow(i,C,I,E,P,$,O)}}}else if(F.visible){let D=S(C,F,y,v);C.onBeforeShadow(i,C,I,E,P,D,null),i.renderBufferDirect(E,null,P,D,C,null),C.onAfterShadow(i,C,I,E,P,D,null)}}let T=C.children;for(let P=0,F=T.length;P<F;P++)_(T[P],I,E,y,v)}function R(C){C.target.removeEventListener("dispose",R);for(let E in c){let y=c[E],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var H4={[Pa]:Jr,[Ia]:Ua,[La]:Na,[$i]:Da,[Jr]:Pa,[Ua]:Ia,[Na]:La,[Da]:$i};function W4(i,e){function t(){let z=!1,se=new At,ue=null,we=new At(0,0,0,0);return{setMask:function(K){ue!==K&&!z&&(i.colorMask(K,K,K,K),ue=K)},setLocked:function(K){z=K},setClear:function(K,Q,ve,De,ct){ct===!0&&(K*=De,Q*=De,ve*=De),se.set(K,Q,ve,De),we.equals(se)===!1&&(i.clearColor(K,Q,ve,De),we.copy(se))},reset:function(){z=!1,ue=null,we.set(-1,0,0,0)}}}function n(){let z=!1,se=!1,ue=null,we=null,K=null;return{setReversed:function(Q){if(se!==Q){let ve=e.get("EXT_clip_control");Q?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),se=Q;let De=K;K=null,this.setClear(De)}},getReversed:function(){return se},setTest:function(Q){Q?te(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Q){ue!==Q&&!z&&(i.depthMask(Q),ue=Q)},setFunc:function(Q){if(se&&(Q=H4[Q]),we!==Q){switch(Q){case Pa:i.depthFunc(i.NEVER);break;case Jr:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Q}},setLocked:function(Q){z=Q},setClear:function(Q){K!==Q&&(se&&(Q=1-Q),i.clearDepth(Q),K=Q)},reset:function(){z=!1,ue=null,we=null,K=null,se=!1}}}function r(){let z=!1,se=null,ue=null,we=null,K=null,Q=null,ve=null,De=null,ct=null;return{setTest:function(Je){z||(Je?te(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(Je){se!==Je&&!z&&(i.stencilMask(Je),se=Je)},setFunc:function(Je,Ut,Bt){(ue!==Je||we!==Ut||K!==Bt)&&(i.stencilFunc(Je,Ut,Bt),ue=Je,we=Ut,K=Bt)},setOp:function(Je,Ut,Bt){(Q!==Je||ve!==Ut||De!==Bt)&&(i.stencilOp(Je,Ut,Bt),Q=Je,ve=Ut,De=Bt)},setLocked:function(Je){z=Je},setClear:function(Je){ct!==Je&&(i.clearStencil(Je),ct=Je)},reset:function(){z=!1,se=null,ue=null,we=null,K=null,Q=null,ve=null,De=null,ct=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],f=null,x=!1,g=null,m=null,w=null,S=null,_=null,R=null,C=null,I=new _e(0,0,0),E=0,y=!1,v=null,M=null,T=null,P=null,F=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=k>=2);let Y=null,$={},ne=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),ye=new At().fromArray(ne),Pe=new At().fromArray(de);function ee(z,se,ue,we){let K=new Uint8Array(4),Q=i.createTexture();i.bindTexture(z,Q),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<ue;ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(se+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return Q}let X={};X[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc($i),Ie(!1),pe(Pl),te(i.CULL_FACE),Ue(pi);function te(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function le(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Se(z,se){return u[z]!==se?(i.bindFramebuffer(z,se),u[z]=se,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function fe(z,se){let ue=d,we=!1;if(z){ue=p.get(se),ue===void 0&&(ue=[],p.set(se,ue));let K=z.textures;if(ue.length!==K.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,ve=K.length;Q<ve;Q++)ue[Q]=i.COLOR_ATTACHMENT0+Q;ue.length=K.length,we=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,we=!0);we&&i.drawBuffers(ue)}function Ne(z){return f!==z?(i.useProgram(z),f=z,!0):!1}let xt={[Ii]:i.FUNC_ADD,[l0]:i.FUNC_SUBTRACT,[c0]:i.FUNC_REVERSE_SUBTRACT};xt[h0]=i.MIN,xt[u0]=i.MAX;let N={[f0]:i.ZERO,[d0]:i.ONE,[p0]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[y0]:i.SRC_ALPHA_SATURATE,[v0]:i.DST_COLOR,[g0]:i.DST_ALPHA,[m0]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[_0]:i.ONE_MINUS_DST_COLOR,[x0]:i.ONE_MINUS_DST_ALPHA,[M0]:i.CONSTANT_COLOR,[b0]:i.ONE_MINUS_CONSTANT_COLOR,[S0]:i.CONSTANT_ALPHA,[w0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(z,se,ue,we,K,Q,ve,De,ct,Je){if(z===pi){x===!0&&(le(i.BLEND),x=!1);return}if(x===!1&&(te(i.BLEND),x=!0),z!==a0){if(z!==g||Je!==y){if((m!==Ii||_!==Ii)&&(i.blendEquation(i.FUNC_ADD),m=Ii,_=Ii),Je)switch(z){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,S=null,R=null,C=null,I.set(0,0,0),E=0,g=z,y=Je}return}K=K||se,Q=Q||ue,ve=ve||we,(se!==m||K!==_)&&(i.blendEquationSeparate(xt[se],xt[K]),m=se,_=K),(ue!==w||we!==S||Q!==R||ve!==C)&&(i.blendFuncSeparate(N[ue],N[we],N[Q],N[ve]),w=ue,S=we,R=Q,C=ve),(De.equals(I)===!1||ct!==E)&&(i.blendColor(De.r,De.g,De.b,ct),I.copy(De),E=ct),g=z,y=!1}function ae(z,se){z.side===et?le(i.CULL_FACE):te(i.CULL_FACE);let ue=z.side===tn;se&&(ue=!ue),Ie(ue),z.blending===Ji&&z.transparent===!1?Ue(pi):Ue(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let we=z.stencilWrite;a.setTest(we),we&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function pe(z){z!==s0?(te(i.CULL_FACE),z!==M&&(z===Pl?i.cullFace(i.BACK):z===o0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),M=z}function it(z){z!==T&&(U&&i.lineWidth(z),T=z)}function Te(z,se,ue){z?(te(i.POLYGON_OFFSET_FILL),(P!==se||F!==ue)&&(i.polygonOffset(se,ue),P=se,F=ue)):le(i.POLYGON_OFFSET_FILL)}function Ge(z){z?te(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function vt(z){z===void 0&&(z=i.TEXTURE0+D-1),Y!==z&&(i.activeTexture(z),Y=z)}function gt(z,se,ue){ue===void 0&&(Y===null?ue=i.TEXTURE0+D-1:ue=Y);let we=$[ue];we===void 0&&(we={type:void 0,texture:void 0},$[ue]=we),(we.type!==z||we.texture!==se)&&(Y!==ue&&(i.activeTexture(ue),Y=ue),i.bindTexture(z,se||X[z]),we.type=z,we.texture=se)}function L(){let z=$[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(z){ye.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ye.copy(z))}function Fe(z){Pe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Pe.copy(z))}function Ae(z,se){let ue=c.get(se);ue===void 0&&(ue=new WeakMap,c.set(se,ue));let we=ue.get(z);we===void 0&&(we=i.getUniformBlockIndex(se,z.name),ue.set(z,we))}function me(z,se){let we=c.get(se).get(z);l.get(se)!==we&&(i.uniformBlockBinding(se,we,z.__bindingPointIndex),l.set(se,we))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,$={},u={},p=new WeakMap,d=[],f=null,x=!1,g=null,m=null,w=null,S=null,_=null,R=null,C=null,I=new _e(0,0,0),E=0,y=!1,v=null,M=null,T=null,P=null,F=null,ye.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:le,bindFramebuffer:Se,drawBuffers:fe,useProgram:Ne,setBlending:Ue,setMaterial:ae,setFlipSided:Ie,setCullFace:pe,setLineWidth:it,setPolygonOffset:Te,setScissorTest:Ge,activeTexture:vt,bindTexture:gt,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:Re,texImage3D:re,updateUBOMapping:Ae,uniformBlockBinding:me,texStorage2D:he,texStorage3D:be,texSubImage2D:j,texSubImage3D:ie,compressedTexSubImage2D:q,compressedTexSubImage3D:xe,scissor:ce,viewport:Fe,reset:ke}}function X4(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,b){return d?new OffscreenCanvas(L,b):Or("canvas")}function x(L,b,W){let j=1,ie=gt(L);if((ie.width>W||ie.height>W)&&(j=W/Math.max(ie.width,ie.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let q=Math.floor(j*ie.width),xe=Math.floor(j*ie.height);u===void 0&&(u=f(q,xe));let he=b?f(q,xe):u;return he.width=q,he.height=xe,he.getContext("2d").drawImage(L,0,0,q,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+q+"x"+xe+")."),he}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,b,W,j,ie=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let q=b;if(b===i.RED&&(W===i.FLOAT&&(q=i.R32F),W===i.HALF_FLOAT&&(q=i.R16F),W===i.UNSIGNED_BYTE&&(q=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(q=i.R8UI),W===i.UNSIGNED_SHORT&&(q=i.R16UI),W===i.UNSIGNED_INT&&(q=i.R32UI),W===i.BYTE&&(q=i.R8I),W===i.SHORT&&(q=i.R16I),W===i.INT&&(q=i.R32I)),b===i.RG&&(W===i.FLOAT&&(q=i.RG32F),W===i.HALF_FLOAT&&(q=i.RG16F),W===i.UNSIGNED_BYTE&&(q=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(q=i.RG8UI),W===i.UNSIGNED_SHORT&&(q=i.RG16UI),W===i.UNSIGNED_INT&&(q=i.RG32UI),W===i.BYTE&&(q=i.RG8I),W===i.SHORT&&(q=i.RG16I),W===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(q=i.RGB16UI),W===i.UNSIGNED_INT&&(q=i.RGB32UI),W===i.BYTE&&(q=i.RGB8I),W===i.SHORT&&(q=i.RGB16I),W===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),W===i.UNSIGNED_INT&&(q=i.RGBA32UI),W===i.BYTE&&(q=i.RGBA8I),W===i.SHORT&&(q=i.RGBA16I),W===i.INT&&(q=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),b===i.RGBA){let xe=ie?Is:nt.getTransfer(j);W===i.FLOAT&&(q=i.RGBA32F),W===i.HALF_FLOAT&&(q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(q=xe===ft?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(L,b){let W;return L?b===null||b===Zn||b===jr?W=i.DEPTH24_STENCIL8:b===_n?W=i.DEPTH32F_STENCIL8:b===Kr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zn||b===jr?W=i.DEPTH_COMPONENT24:b===_n?W=i.DEPTH_COMPONENT32F:b===Kr&&(W=i.DEPTH_COMPONENT16),W}function R(L,b){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gt&&L.minFilter!==Lt?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function C(L){let b=L.target;b.removeEventListener("dispose",C),E(b),b.isVideoTexture&&h.delete(b)}function I(L){let b=L.target;b.removeEventListener("dispose",I),v(b)}function E(L){let b=n.get(L);if(b.__webglInit===void 0)return;let W=L.source,j=p.get(W);if(j){let ie=j[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(L),Object.keys(j).length===0&&p.delete(W)}n.remove(L)}function y(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let W=L.source,j=p.get(W);delete j[b.__cacheKey],o.memory.textures--}function v(L){let b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ie=0;ie<b.__webglFramebuffer[j].length;ie++)i.deleteFramebuffer(b.__webglFramebuffer[j][ie]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=L.textures;for(let j=0,ie=W.length;j<ie;j++){let q=n.get(W[j]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(W[j])}n.remove(L)}let M=0;function T(){M=0}function P(){let L=M;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),M+=1,L}function F(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function D(L,b){let W=n.get(L);if(L.isVideoTexture&&Ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,L,b);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function U(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){X(W,L,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function k(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){X(W,L,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function O(L,b){let W=n.get(L);if(L.version>0&&W.__version!==L.version){te(W,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let Y={[li]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},$={[Gt]:i.NEAREST,[D0]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},ne={[B0]:i.NEVER,[H0]:i.ALWAYS,[O0]:i.LESS,[Gl]:i.LEQUAL,[z0]:i.EQUAL,[G0]:i.GEQUAL,[k0]:i.GREATER,[V0]:i.NOTEQUAL};function de(L,b){if(b.type===_n&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Lt||b.magFilter===za||b.magFilter===so||b.magFilter===gi||b.minFilter===Lt||b.minFilter===za||b.minFilter===so||b.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Y[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Y[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Y[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,$[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,$[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ne[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Gt||b.minFilter!==so&&b.minFilter!==gi||b.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ye(L,b){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",C));let j=b.source,ie=p.get(j);ie===void 0&&(ie={},p.set(j,ie));let q=F(b);if(q!==L.__cacheKey){ie[q]===void 0&&(ie[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[q].usedTimes++;let xe=ie[L.__cacheKey];xe!==void 0&&(ie[L.__cacheKey].usedTimes--,xe.usedTimes===0&&y(b)),L.__cacheKey=q,L.__webglTexture=ie[q].texture}return W}function Pe(L,b,W){return Math.floor(Math.floor(L/W)/b)}function ee(L,b,W,j){let q=L.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,j,b.data);else{q.sort((re,ce)=>re.start-ce.start);let xe=0;for(let re=1;re<q.length;re++){let ce=q[xe],Fe=q[re],Ae=ce.start+ce.count,me=Pe(Fe.start,b.width,4),ke=Pe(ce.start,b.width,4);Fe.start<=Ae+1&&me===ke&&Pe(Fe.start+Fe.count-1,b.width,4)===me?ce.count=Math.max(ce.count,Fe.start+Fe.count-ce.start):(++xe,q[xe]=Fe)}q.length=xe+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let re=0,ce=q.length;re<ce;re++){let Fe=q[re],Ae=Math.floor(Fe.start/4),me=Math.ceil(Fe.count/4),ke=Ae%b.width,z=Math.floor(Ae/b.width),se=me,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,ke,z,se,ue,W,j,b.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function X(L,b,W){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let ie=ye(L,b),q=b.source;t.bindTexture(j,L.__webglTexture,i.TEXTURE0+W);let xe=n.get(q);if(q.version!==xe.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let he=nt.getPrimaries(nt.workingColorSpace),be=b.colorSpace===xi?null:nt.getPrimaries(b.colorSpace),Re=b.colorSpace===xi||he===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let re=x(b.image,!1,r.maxTextureSize);re=vt(b,re);let ce=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type),Ae=S(b.internalFormat,ce,Fe,b.colorSpace,b.isVideoTexture);de(j,b);let me,ke=b.mipmaps,z=b.isVideoTexture!==!0,se=xe.__version===void 0||ie===!0,ue=q.dataReady,we=R(b,re);if(b.isDepthTexture)Ae=_(b.format===Qr,b.type),se&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ae,re.width,re.height,0,ce,Fe,null));else if(b.isDataTexture)if(ke.length>0){z&&se&&t.texStorage2D(i.TEXTURE_2D,we,Ae,ke[0].width,ke[0].height);for(let K=0,Q=ke.length;K<Q;K++)me=ke[K],z?ue&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,me.width,me.height,ce,Fe,me.data):t.texImage2D(i.TEXTURE_2D,K,Ae,me.width,me.height,0,ce,Fe,me.data);b.generateMipmaps=!1}else z?(se&&t.texStorage2D(i.TEXTURE_2D,we,Ae,re.width,re.height),ue&&ee(b,re,ce,Fe)):t.texImage2D(i.TEXTURE_2D,0,Ae,re.width,re.height,0,ce,Fe,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ae,ke[0].width,ke[0].height,re.depth);for(let K=0,Q=ke.length;K<Q;K++)if(me=ke[K],b.format!==Vt)if(ce!==null)if(z){if(ue)if(b.layerUpdates.size>0){let ve=$l(me.width,me.height,b.format,b.type);for(let De of b.layerUpdates){let ct=me.data.subarray(De*ve/me.data.BYTES_PER_ELEMENT,(De+1)*ve/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,De,me.width,me.height,1,ce,ct)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,me.width,me.height,re.depth,ce,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ae,me.width,me.height,re.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,me.width,me.height,re.depth,ce,Fe,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,Ae,me.width,me.height,re.depth,0,ce,Fe,me.data)}else{z&&se&&t.texStorage2D(i.TEXTURE_2D,we,Ae,ke[0].width,ke[0].height);for(let K=0,Q=ke.length;K<Q;K++)me=ke[K],b.format!==Vt?ce!==null?z?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,me.width,me.height,ce,me.data):t.compressedTexImage2D(i.TEXTURE_2D,K,Ae,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ue&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,me.width,me.height,ce,Fe,me.data):t.texImage2D(i.TEXTURE_2D,K,Ae,me.width,me.height,0,ce,Fe,me.data)}else if(b.isDataArrayTexture)if(z){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ae,re.width,re.height,re.depth),ue)if(b.layerUpdates.size>0){let K=$l(re.width,re.height,b.format,b.type);for(let Q of b.layerUpdates){let ve=re.data.subarray(Q*K/re.data.BYTES_PER_ELEMENT,(Q+1)*K/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,ce,Fe,ve)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ce,Fe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,re.width,re.height,re.depth,0,ce,Fe,re.data);else if(b.isData3DTexture)z?(se&&t.texStorage3D(i.TEXTURE_3D,we,Ae,re.width,re.height,re.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ce,Fe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,re.width,re.height,re.depth,0,ce,Fe,re.data);else if(b.isFramebufferTexture){if(se)if(z)t.texStorage2D(i.TEXTURE_2D,we,Ae,re.width,re.height);else{let K=re.width,Q=re.height;for(let ve=0;ve<we;ve++)t.texImage2D(i.TEXTURE_2D,ve,Ae,K,Q,0,ce,Fe,null),K>>=1,Q>>=1}}else if(ke.length>0){if(z&&se){let K=gt(ke[0]);t.texStorage2D(i.TEXTURE_2D,we,Ae,K.width,K.height)}for(let K=0,Q=ke.length;K<Q;K++)me=ke[K],z?ue&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,ce,Fe,me):t.texImage2D(i.TEXTURE_2D,K,Ae,ce,Fe,me);b.generateMipmaps=!1}else if(z){if(se){let K=gt(re);t.texStorage2D(i.TEXTURE_2D,we,Ae,K.width,K.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Fe,re)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ce,Fe,re);g(b)&&m(j),xe.__version=q.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function te(L,b,W){if(b.image.length!==6)return;let j=ye(L,b),ie=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);let q=n.get(ie);if(ie.version!==q.__version||j===!0){t.activeTexture(i.TEXTURE0+W);let xe=nt.getPrimaries(nt.workingColorSpace),he=b.colorSpace===xi?null:nt.getPrimaries(b.colorSpace),be=b.colorSpace===xi||xe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,re=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let Q=0;Q<6;Q++)!Re&&!re?ce[Q]=x(b.image[Q],!0,r.maxCubemapSize):ce[Q]=re?b.image[Q].image:b.image[Q],ce[Q]=vt(b,ce[Q]);let Fe=ce[0],Ae=s.convert(b.format,b.colorSpace),me=s.convert(b.type),ke=S(b.internalFormat,Ae,me,b.colorSpace),z=b.isVideoTexture!==!0,se=q.__version===void 0||j===!0,ue=ie.dataReady,we=R(b,Fe);de(i.TEXTURE_CUBE_MAP,b);let K;if(Re){z&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ke,Fe.width,Fe.height);for(let Q=0;Q<6;Q++){K=ce[Q].mipmaps;for(let ve=0;ve<K.length;ve++){let De=K[ve];b.format!==Vt?Ae!==null?z?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,0,0,De.width,De.height,Ae,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,ke,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,0,0,De.width,De.height,Ae,me,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve,ke,De.width,De.height,0,Ae,me,De.data)}}}else{if(K=b.mipmaps,z&&se){K.length>0&&we++;let Q=gt(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ke,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){z?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ce[Q].width,ce[Q].height,Ae,me,ce[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ke,ce[Q].width,ce[Q].height,0,Ae,me,ce[Q].data);for(let ve=0;ve<K.length;ve++){let ct=K[ve].image[Q].image;z?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,0,0,ct.width,ct.height,Ae,me,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,ke,ct.width,ct.height,0,Ae,me,ct.data)}}else{z?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ae,me,ce[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ke,Ae,me,ce[Q]);for(let ve=0;ve<K.length;ve++){let De=K[ve];z?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,0,0,Ae,me,De.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ve+1,ke,Ae,me,De.image[Q])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),q.__version=ie.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function le(L,b,W,j,ie,q){let xe=s.convert(W.format,W.colorSpace),he=s.convert(W.type),be=S(W.internalFormat,xe,he,W.colorSpace),Re=n.get(b),re=n.get(W);if(re.__renderTarget=b,!Re.__hasExternalTextures){let ce=Math.max(1,b.width>>q),Fe=Math.max(1,b.height>>q);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,q,be,ce,Fe,b.depth,0,xe,he,null):t.texImage2D(ie,q,be,ce,Fe,0,xe,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ie,re.__webglTexture,0,it(b)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ie,re.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(L,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let j=b.depthTexture,ie=j&&j.isDepthTexture?j.type:null,q=_(b.stencilBuffer,ie),xe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=it(b);Te(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,q,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,L)}else{let j=b.textures;for(let ie=0;ie<j.length;ie++){let q=j[ie],xe=s.convert(q.format,q.colorSpace),he=s.convert(q.type),be=S(q.internalFormat,xe,he,q.colorSpace),Re=it(b);W&&Te(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,be,b.width,b.height):Te(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,be,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),D(b.depthTexture,0);let ie=j.__webglTexture,q=it(b);if(b.depthTexture.format===Fr)Te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(b.depthTexture.format===Qr)Te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ne(L){let b=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let j=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",ie)};j.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=j}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=L.texture.mipmaps;j&&j.length>0?fe(b.__webglFramebuffer[0],L):fe(b.__webglFramebuffer,L)}else if(W){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),Se(b.__webglDepthbuffer[j],L,!1);else{let ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,q)}}else{let j=L.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Se(b.__webglDepthbuffer,L,!1);else{let ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(L,b,W){let j=n.get(L);b!==void 0&&le(j.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ne(L)}function N(L){let b=L.texture,W=n.get(L),j=n.get(b);L.addEventListener("dispose",I);let ie=L.textures,q=L.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),q){W.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[he]=[];for(let be=0;be<b.mipmaps.length;be++)W.__webglFramebuffer[he][be]=i.createFramebuffer()}else W.__webglFramebuffer[he]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)W.__webglFramebuffer[he]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xe)for(let he=0,be=ie.length;he<be;he++){let Re=n.get(ie[he]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Te(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let he=0;he<ie.length;he++){let be=ie[he];W.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[he]);let Re=s.convert(be.format,be.colorSpace),re=s.convert(be.type),ce=S(be.internalFormat,Re,re,be.colorSpace,L.isXRRenderTarget===!0),Fe=it(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ce,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,W.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),de(i.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)le(W.__webglFramebuffer[he][be],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be);else le(W.__webglFramebuffer[he],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let he=0,be=ie.length;he<be;he++){let Re=ie[he],re=n.get(Re),ce=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,re.__webglTexture),de(ce,Re),le(W.__webglFramebuffer,L,Re,i.COLOR_ATTACHMENT0+he,ce,0),g(Re)&&m(ce)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,j.__webglTexture),de(he,b),b.mipmaps&&b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)le(W.__webglFramebuffer[be],L,b,i.COLOR_ATTACHMENT0,he,be);else le(W.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,he,0);g(b)&&m(he),t.unbindTexture()}L.depthBuffer&&Ne(L)}function Ue(L){let b=L.textures;for(let W=0,j=b.length;W<j;W++){let ie=b[W];if(g(ie)){let q=w(L),xe=n.get(ie).__webglTexture;t.bindTexture(q,xe),m(q),t.unbindTexture()}}}let ae=[],Ie=[];function pe(L){if(L.samples>0){if(Te(L)===!1){let b=L.textures,W=L.width,j=L.height,ie=i.COLOR_BUFFER_BIT,q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(L),he=b.length>1;if(he)for(let Re=0;Re<b.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let be=L.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Re]);let re=n.get(b[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,W,j,0,0,W,j,ie,i.NEAREST),l===!0&&(ae.length=0,Ie.length=0,ae.push(i.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ae.push(q),Ie.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Re=0;Re<b.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Re]);let re=n.get(b[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function it(L){return Math.min(r.maxSamples,L.samples)}function Te(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ge(L){let b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function vt(L,b){let W=L.colorSpace,j=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==ci&&W!==xi&&(nt.getTransfer(W)===ft?(j!==Vt||ie!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=T,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=xt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Te}function q4(i,e){function t(n,r=xi){let s,o=nt.getTransfer(r);if(n===kn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ol)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nl)return i.BYTE;if(n===Fl)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Wt)return i.HALF_FLOAT;if(n===zl)return i.ALPHA;if(n===kl)return i.RGB;if(n===Vt)return i.RGBA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Qr)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Vl)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===$a)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===ja||n===Qa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ka||n===ja)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===e1||n===t1||n===n1||n===i1||n===r1||n===s1||n===o1||n===a1||n===l1||n===c1||n===h1||n===u1||n===f1||n===d1)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===e1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===t1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===n1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===i1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===r1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===s1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===o1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===a1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===l1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===c1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===h1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===u1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===f1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===d1)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===p1||n===m1||n===g1)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===p1)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===m1)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===g1)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===x1||n===v1||n===_1||n===y1)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===x1)return s.COMPRESSED_RED_RGTC1_EXT;if(n===v1)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_1)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===y1)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z4=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ot({vertexShader:Y4,fragmentShader:Z4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hc=class extends hi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,f=null,x=typeof XRWebGLBinding<"u",g=new cc,m={},w=t.getContextAttributes(),S=null,_=null,R=[],C=[],I=new Ee,E=null,y=new Jt;y.viewport=new At;let v=new Jt;v.viewport=new At;let M=[y,v],T=new Ca,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=R[X];return te===void 0&&(te=new Vr,R[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=R[X];return te===void 0&&(te=new Vr,R[X]=te),te.getGripSpace()},this.getHand=function(X){let te=R[X];return te===void 0&&(te=new Vr,R[X]=te),te.getHandSpace()};function D(X){let te=C.indexOf(X.inputSource);if(te===-1)return;let le=R[te];le!==void 0&&(le.update(X.inputSource,X.frame,c||o),le.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let X=0;X<R.length;X++){let te=C[X];te!==null&&(C[X]=null,R[X].disconnect(te))}P=null,F=null,g.reset();for(let X in m)delete m[X];e.setRenderTarget(S),d=null,p=null,u=null,r=null,_=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),w.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Se=null,fe=null;w.depth&&(fe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=w.stencil?Qr:Fr,Se=w.stencil?jr:Zn);let Ne={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Ne),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Ht(p.textureWidth,p.textureHeight,{format:Vt,type:kn,depthTexture:new ji(p.textureWidth,p.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let le={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ht(d.framebufferWidth,d.framebufferHeight,{format:Vt,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(X){for(let te=0;te<X.removed.length;te++){let le=X.removed[te],Se=C.indexOf(le);Se>=0&&(C[Se]=null,R[Se].disconnect(le))}for(let te=0;te<X.added.length;te++){let le=X.added[te],Se=C.indexOf(le);if(Se===-1){for(let Ne=0;Ne<R.length;Ne++)if(Ne>=C.length){C.push(le),Se=Ne;break}else if(C[Ne]===null){C[Ne]=le,Se=Ne;break}if(Se===-1)break}let fe=R[Se];fe&&fe.connect(le)}}let O=new B,Y=new B;function $(X,te,le){O.setFromMatrixPosition(te.matrixWorld),Y.setFromMatrixPosition(le.matrixWorld);let Se=O.distanceTo(Y),fe=te.projectionMatrix.elements,Ne=le.projectionMatrix.elements,xt=fe[14]/(fe[10]-1),N=fe[14]/(fe[10]+1),Ue=(fe[9]+1)/fe[5],ae=(fe[9]-1)/fe[5],Ie=(fe[8]-1)/fe[0],pe=(Ne[8]+1)/Ne[0],it=xt*Ie,Te=xt*pe,Ge=Se/(-Ie+pe),vt=Ge*-Ie;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(vt),X.translateZ(Ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),fe[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let gt=xt+Ge,L=N+Ge,b=it-vt,W=Te+(Se-vt),j=Ue*N/L*gt,ie=ae*N/L*gt;X.projectionMatrix.makePerspective(b,W,j,ie,gt,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ne(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let te=X.near,le=X.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(le=g.depthFar)),T.near=v.near=y.near=te,T.far=v.far=y.far=le,(P!==T.near||F!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,F=T.far),T.layers.mask=X.layers.mask|6,y.layers.mask=T.layers.mask&3,v.layers.mask=T.layers.mask&5;let Se=X.parent,fe=T.cameras;ne(T,Se);for(let Ne=0;Ne<fe.length;Ne++)ne(fe[Ne],Se);fe.length===2?$(T,y,v):T.projectionMatrix.copy(y.projectionMatrix),de(X,T,Se)};function de(X,te,le){le===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(le.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Br*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)},this.getCameraTexture=function(X){return m[X]};let ye=null;function Pe(X,te){if(h=te.getViewerPose(c||o),f=te,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Se=!1;le.length!==T.cameras.length&&(T.cameras.length=0,Se=!0);for(let N=0;N<le.length;N++){let Ue=le[N],ae=null;if(d!==null)ae=d.getViewport(Ue);else{let pe=u.getViewSubImage(p,Ue);ae=pe.viewport,N===0&&(e.setRenderTargetTextures(_,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(_))}let Ie=M[N];Ie===void 0&&(Ie=new Jt,Ie.layers.enable(N),Ie.viewport=new At,M[N]=Ie),Ie.matrix.fromArray(Ue.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ue.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ae.x,ae.y,ae.width,ae.height),N===0&&(T.matrix.copy(Ie.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Se===!0&&T.cameras.push(Ie)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation(le[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<le.length;N++){let Ue=le[N].camera;if(Ue){let ae=m[Ue];ae||(ae=new Hs,m[Ue]=ae);let Ie=u.getCameraImage(Ue);ae.sourceTexture=Ie}}}}for(let le=0;le<R.length;le++){let Se=C[le],fe=R[le];Se!==null&&fe!==void 0&&fe.update(Se,te,c||o)}ye&&ye(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),f=null}let ee=new bh;ee.setAnimationLoop(Pe),this.setAnimationLoop=function(X){ye=X},this.dispose=function(){}}},ar=new an,J4=new $e;function $4(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ql(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,w,S,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),p(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),f(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,w,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let w=e.get(m),S=w.envMap,_=w.envMapRotation;S&&(g.envMap.value=S,ar.copy(_),ar.x*=-1,ar.y*=-1,ar.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),g.envMapRotation.value.setFromMatrix4(J4.makeRotationFromEuler(ar)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let w=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function K4(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let _=S.program;n.uniformBlockBinding(w,_)}function c(w,S){let _=r[w.id];_===void 0&&(f(w),_=h(w),r[w.id]=_,w.addEventListener("dispose",g));let R=S.program;n.updateUBOMapping(w,R);let C=e.render.frame;s[w.id]!==C&&(p(w),s[w.id]=C)}function h(w){let S=u();w.__bindingPointIndex=S;let _=i.createBuffer(),R=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let S=r[w.id],_=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,I=_.length;C<I;C++){let E=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,v=E.length;y<v;y++){let M=E[y];if(d(M,C,y,R)===!0){let T=M.__offset,P=Array.isArray(M.value)?M.value:[M.value],F=0;for(let D=0;D<P.length;D++){let U=P[D],k=x(U);typeof U=="number"||typeof U=="boolean"?(M.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,T+F,M.__data)):U.isMatrix3?(M.__data[0]=U.elements[0],M.__data[1]=U.elements[1],M.__data[2]=U.elements[2],M.__data[3]=0,M.__data[4]=U.elements[3],M.__data[5]=U.elements[4],M.__data[6]=U.elements[5],M.__data[7]=0,M.__data[8]=U.elements[6],M.__data[9]=U.elements[7],M.__data[10]=U.elements[8],M.__data[11]=0):(U.toArray(M.__data,F),F+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,S,_,R){let C=w.value,I=S+"_"+_;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{let E=R[I];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return R[I]=C,!0}else if(E.equals(C)===!1)return E.copy(C),!0}return!1}function f(w){let S=w.uniforms,_=0,R=16;for(let I=0,E=S.length;I<E;I++){let y=Array.isArray(S[I])?S[I]:[S[I]];for(let v=0,M=y.length;v<M;v++){let T=y[v],P=Array.isArray(T.value)?T.value:[T.value];for(let F=0,D=P.length;F<D;F++){let U=P[F],k=x(U),O=_%R,Y=O%k.boundary,$=O+Y;_+=Y,$!==0&&R-$<k.storage&&(_+=R-$),T.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=_,_+=k.storage}}}let C=_%R;return C>0&&(_+=R-C),w.__size=_,w.__cache={},this}function x(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function m(){for(let w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var T1=class{constructor(e={}){let{canvas:t=W0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=mn;let C=0,I=0,E=null,y=-1,v=null,M=new At,T=new At,P=null,F=new _e(0),D=0,U=t.width,k=t.height,O=1,Y=null,$=null,ne=new At(0,0,U,k),de=new At(0,0,U,k),ye=!1,Pe=new Li,ee=!1,X=!1,te=new $e,le=new B,Se=new At,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function xt(){return E===null?O:1}let N=n;function Ue(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",K,!1),N===null){let G="webgl2";if(N=Ue(G,A),N===null)throw Ue(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ae,Ie,pe,it,Te,Ge,vt,gt,L,b,W,j,ie,q,xe,he,be,Re,re,ce,Fe,Ae,me,ke;function z(){ae=new mp(N),ae.init(),Ae=new q4(N,ae),Ie=new lp(N,ae,e,Ae),pe=new W4(N,ae),Ie.reversedDepthBuffer&&p&&pe.buffers.depth.setReversed(!0),it=new vp(N),Te=new I4,Ge=new X4(N,ae,pe,Te,Ie,Ae,it),vt=new hp(_),gt=new pp(_),L=new wf(N),me=new op(N,L),b=new gp(N,L,it,me),W=new yp(N,b,L,it),re=new _p(N,Ie,Ge),he=new cp(Te),j=new P4(_,vt,gt,ae,Ie,me,he),ie=new $4(_,Te),q=new D4,xe=new z4(ae),Re=new sp(_,vt,gt,pe,W,d,l),be=new G4(_,W,Ie),ke=new K4(N,it,Ie,pe),ce=new ap(N,ae,it),Fe=new xp(N,ae,it),it.programs=j.programs,_.capabilities=Ie,_.extensions=ae,_.properties=Te,_.renderLists=q,_.shadowMap=be,_.state=pe,_.info=it}z();let se=new hc(_,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(U,k,!1))},this.getSize=function(A){return A.set(U,k)},this.setSize=function(A,G,Z=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,k=G,t.width=Math.floor(A*O),t.height=Math.floor(G*O),Z===!0&&(t.style.width=A+"px",t.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(U*O,k*O).floor()},this.setDrawingBufferSize=function(A,G,Z){U=A,k=G,O=Z,t.width=Math.floor(A*Z),t.height=Math.floor(G*Z),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(M)},this.getViewport=function(A){return A.copy(ne)},this.setViewport=function(A,G,Z,J){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,G,Z,J),pe.viewport(M.copy(ne).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,G,Z,J){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,G,Z,J),pe.scissor(T.copy(de).multiplyScalar(O).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){pe.setScissorTest(ye=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){$=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,Z=!0){let J=0;if(A){let H=!1;if(E!==null){let oe=E.texture.format;H=oe===qa||oe===Xa||oe===Wa}if(H){let oe=E.texture.type,Me=oe===kn||oe===Zn||oe===Kr||oe===jr||oe===Va||oe===Ga,Le=Re.getClearColor(),Ce=Re.getClearAlpha(),Ve=Le.r,We=Le.g,Be=Le.b;Me?(f[0]=Ve,f[1]=We,f[2]=Be,f[3]=Ce,N.clearBufferuiv(N.COLOR,0,f)):(x[0]=Ve,x[1]=We,x[2]=Be,x[3]=Ce,N.clearBufferiv(N.COLOR,0,x))}else J|=N.COLOR_BUFFER_BIT}G&&(J|=N.DEPTH_BUFFER_BIT),Z&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",K,!1),Re.dispose(),q.dispose(),xe.dispose(),Te.dispose(),vt.dispose(),gt.dispose(),W.dispose(),me.dispose(),ke.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",Bt),se.removeEventListener("sessionend",Pn),Qn.stop()};function ue(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let A=it.autoReset,G=be.enabled,Z=be.autoUpdate,J=be.needsUpdate,H=be.type;z(),it.autoReset=A,be.enabled=G,be.autoUpdate=Z,be.needsUpdate=J,be.type=H}function K(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Q(A){let G=A.target;G.removeEventListener("dispose",Q),ve(G)}function ve(A){De(A),Te.remove(A)}function De(A){let G=Te.get(A).programs;G!==void 0&&(G.forEach(function(Z){j.releaseProgram(Z)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Z,J,H,oe){G===null&&(G=fe);let Me=H.isMesh&&H.matrixWorld.determinant()<0,Le=vr(A,G,Z,J,H);pe.setMaterial(J,Me);let Ce=Z.index,Ve=1;if(J.wireframe===!0){if(Ce=b.getWireframeAttribute(Z),Ce===void 0)return;Ve=2}let We=Z.drawRange,Be=Z.attributes.position,tt=We.start*Ve,dt=(We.start+We.count)*Ve;oe!==null&&(tt=Math.max(tt,oe.start*Ve),dt=Math.min(dt,(oe.start+oe.count)*Ve)),Ce!==null?(tt=Math.max(tt,0),dt=Math.min(dt,Ce.count)):Be!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Be.count));let Pt=dt-tt;if(Pt<0||Pt===1/0)return;me.setup(H,J,Le,Z,Ce);let _t,pt=ce;if(Ce!==null&&(_t=L.get(Ce),pt=Fe,pt.setIndex(_t)),H.isMesh)J.wireframe===!0?(pe.setLineWidth(J.wireframeLinewidth*xt()),pt.setMode(N.LINES)):pt.setMode(N.TRIANGLES);else if(H.isLine){let Oe=J.linewidth;Oe===void 0&&(Oe=1),pe.setLineWidth(Oe*xt()),H.isLineSegments?pt.setMode(N.LINES):H.isLineLoop?pt.setMode(N.LINE_LOOP):pt.setMode(N.LINE_STRIP)}else H.isPoints?pt.setMode(N.POINTS):H.isSprite&&pt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))pt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Oe=H._multiDrawStarts,St=H._multiDrawCounts,rt=H._multiDrawCount,un=Ce?L.get(Ce).bytesPerElement:1,_r=Te.get(J).currentProgram.getUniforms();for(let fn=0;fn<rt;fn++)_r.setValue(N,"_gl_DrawID",fn),pt.render(Oe[fn]/un,St[fn])}else if(H.isInstancedMesh)pt.renderInstances(tt,Pt,H.count);else if(Z.isInstancedBufferGeometry){let Oe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,St=Math.min(Z.instanceCount,Oe);pt.renderInstances(tt,Pt,St)}else pt.render(tt,Pt)};function ct(A,G,Z){A.transparent===!0&&A.side===et&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,ut(A,G,Z),A.side=ai,A.needsUpdate=!0,ut(A,G,Z),A.side=et):ut(A,G,Z)}this.compile=function(A,G,Z=null){Z===null&&(Z=A),m=xe.get(Z),m.init(G),S.push(m),Z.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),A!==Z&&A.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let J=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let oe=H.material;if(oe)if(Array.isArray(oe))for(let Me=0;Me<oe.length;Me++){let Le=oe[Me];ct(Le,Z,H),J.add(Le)}else ct(oe,Z,H),J.add(oe)}),m=S.pop(),J},this.compileAsync=function(A,G,Z=null){let J=this.compile(A,G,Z);return new Promise(H=>{function oe(){if(J.forEach(function(Me){Te.get(Me).currentProgram.isReady()&&J.delete(Me)}),J.size===0){H(A);return}setTimeout(oe,10)}ae.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Je=null;function Ut(A){Je&&Je(A)}function Bt(){Qn.stop()}function Pn(){Qn.start()}let Qn=new bh;Qn.setAnimationLoop(Ut),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(A){Je=A,se.setAnimationLoop(A),A===null?Qn.stop():Qn.start()},se.addEventListener("sessionstart",Bt),se.addEventListener("sessionend",Pn),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(G),G=se.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,G,E),m=xe.get(A,S.length),m.init(G),S.push(m),te.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Pe.setFromProjectionMatrix(te,Un,G.reversedDepth),X=this.localClippingEnabled,ee=he.init(this.clippingPlanes,X),g=q.get(A,w.length),g.init(),w.push(g),se.enabled===!0&&se.isPresenting===!0){let oe=_.xr.getDepthSensingMesh();oe!==null&&Gi(oe,G,-1/0,_.sortObjects)}Gi(A,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,$),Ne=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ne&&Re.addToRenderList(g,A),this.info.render.frame++,ee===!0&&he.beginShadows();let Z=m.state.shadowsArray;be.render(Z,A,G),ee===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,H=g.transmissive;if(m.setupLights(),G.isArrayCamera){let oe=G.cameras;if(H.length>0)for(let Me=0,Le=oe.length;Me<Le;Me++){let Ce=oe[Me];hn(J,H,A,Ce)}Ne&&Re.render(A);for(let Me=0,Le=oe.length;Me<Le;Me++){let Ce=oe[Me];rn(g,A,Ce,Ce.viewport)}}else H.length>0&&hn(J,H,A,G),Ne&&Re.render(A),rn(g,A,G);E!==null&&I===0&&(Ge.updateMultisampleRenderTarget(E),Ge.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(_,A,G),me.resetDefaultState(),y=-1,v=null,S.pop(),S.length>0?(m=S[S.length-1],ee===!0&&he.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Gi(A,G,Z,J){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Pe.intersectsSprite(A)){J&&Se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(te);let Me=W.update(A),Le=A.material;Le.visible&&g.push(A,Me,Le,Z,Se.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Pe.intersectsObject(A))){let Me=W.update(A),Le=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Se.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Se.copy(Me.boundingSphere.center)),Se.applyMatrix4(A.matrixWorld).applyMatrix4(te)),Array.isArray(Le)){let Ce=Me.groups;for(let Ve=0,We=Ce.length;Ve<We;Ve++){let Be=Ce[Ve],tt=Le[Be.materialIndex];tt&&tt.visible&&g.push(A,Me,tt,Z,Se.z,Be)}}else Le.visible&&g.push(A,Me,Le,Z,Se.z,null)}}let oe=A.children;for(let Me=0,Le=oe.length;Me<Le;Me++)Gi(oe[Me],G,Z,J)}function rn(A,G,Z,J){let H=A.opaque,oe=A.transmissive,Me=A.transparent;m.setupLightsView(Z),ee===!0&&he.setGlobalState(_.clippingPlanes,Z),J&&pe.viewport(M.copy(J)),H.length>0&&st(H,G,Z),oe.length>0&&st(oe,G,Z),Me.length>0&&st(Me,G,Z),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function hn(A,G,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Ht(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Wt:kn,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let oe=m.state.transmissionRenderTarget[J.id],Me=J.viewport||M;oe.setSize(Me.z*_.transmissionResolutionScale,Me.w*_.transmissionResolutionScale);let Le=_.getRenderTarget(),Ce=_.getActiveCubeFace(),Ve=_.getActiveMipmapLevel();_.setRenderTarget(oe),_.getClearColor(F),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),Ne&&Re.render(Z);let We=_.toneMapping;_.toneMapping=mi;let Be=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),ee===!0&&he.setGlobalState(_.clippingPlanes,J),st(A,Z,J),Ge.updateMultisampleRenderTarget(oe),Ge.updateRenderTargetMipmap(oe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let dt=0,Pt=G.length;dt<Pt;dt++){let _t=G[dt],pt=_t.object,Oe=_t.geometry,St=_t.material,rt=_t.group;if(St.side===et&&pt.layers.test(J.layers)){let un=St.side;St.side=tn,St.needsUpdate=!0,ht(pt,Z,J,Oe,St,rt),St.side=un,St.needsUpdate=!0,tt=!0}}tt===!0&&(Ge.updateMultisampleRenderTarget(oe),Ge.updateRenderTargetMipmap(oe))}_.setRenderTarget(Le,Ce,Ve),_.setClearColor(F,D),Be!==void 0&&(J.viewport=Be),_.toneMapping=We}function st(A,G,Z){let J=G.isScene===!0?G.overrideMaterial:null;for(let H=0,oe=A.length;H<oe;H++){let Me=A[H],Le=Me.object,Ce=Me.geometry,Ve=Me.group,We=Me.material;We.allowOverride===!0&&J!==null&&(We=J),Le.layers.test(Z.layers)&&ht(Le,G,Z,Ce,We,Ve)}}function ht(A,G,Z,J,H,oe){A.onBeforeRender(_,G,Z,J,H,oe),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(_,G,Z,J,A,oe),H.transparent===!0&&H.side===et&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,_.renderBufferDirect(Z,G,J,H,A,oe),H.side=ai,H.needsUpdate=!0,_.renderBufferDirect(Z,G,J,H,A,oe),H.side=et):_.renderBufferDirect(Z,G,J,H,A,oe),A.onAfterRender(_,G,Z,J,H,oe)}function ut(A,G,Z){G.isScene!==!0&&(G=fe);let J=Te.get(A),H=m.state.lights,oe=m.state.shadowsArray,Me=H.state.version,Le=j.getParameters(A,H.state,oe,G,Z),Ce=j.getProgramCacheKey(Le),Ve=J.programs;J.environment=A.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(A.isMeshStandardMaterial?gt:vt).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",Q),Ve=new Map,J.programs=Ve);let We=Ve.get(Ce);if(We!==void 0){if(J.currentProgram===We&&J.lightsStateVersion===Me)return Wn(A,Le),We}else Le.uniforms=j.getUniforms(A),A.onBeforeCompile(Le,_),We=j.acquireProgram(Le,Ce),Ve.set(Ce,We),J.uniforms=Le.uniforms;let Be=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=he.uniform),Wn(A,Le),J.needsLights=Co(A),J.lightsStateVersion=Me,J.needsLights&&(Be.ambientLightColor.value=H.state.ambient,Be.lightProbe.value=H.state.probe,Be.directionalLights.value=H.state.directional,Be.directionalLightShadows.value=H.state.directionalShadow,Be.spotLights.value=H.state.spot,Be.spotLightShadows.value=H.state.spotShadow,Be.rectAreaLights.value=H.state.rectArea,Be.ltc_1.value=H.state.rectAreaLTC1,Be.ltc_2.value=H.state.rectAreaLTC2,Be.pointLights.value=H.state.point,Be.pointLightShadows.value=H.state.pointShadow,Be.hemisphereLights.value=H.state.hemi,Be.directionalShadowMap.value=H.state.directionalShadowMap,Be.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Be.spotShadowMap.value=H.state.spotShadowMap,Be.spotLightMatrix.value=H.state.spotLightMatrix,Be.spotLightMap.value=H.state.spotLightMap,Be.pointShadowMap.value=H.state.pointShadowMap,Be.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=We,J.uniformsList=null,We}function Rt(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=is.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Wn(A,G){let Z=Te.get(A);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function vr(A,G,Z,J,H){G.isScene!==!0&&(G=fe),Ge.resetTextureUnits();let oe=G.fog,Me=J.isMeshStandardMaterial?G.environment:null,Le=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ci,Ce=(J.isMeshStandardMaterial?gt:vt).get(J.envMap||Me),Ve=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,We=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!Z.morphAttributes.position,tt=!!Z.morphAttributes.normal,dt=!!Z.morphAttributes.color,Pt=mi;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Pt=_.toneMapping);let _t=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pt=_t!==void 0?_t.length:0,Oe=Te.get(J),St=m.state.lights;if(ee===!0&&(X===!0||A!==v)){let Qt=A===v&&J.id===y;he.setState(J,A,Qt)}let rt=!1;J.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==St.state.version||Oe.outputColorSpace!==Le||H.isBatchedMesh&&Oe.batching===!1||!H.isBatchedMesh&&Oe.batching===!0||H.isBatchedMesh&&Oe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Oe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Oe.instancing===!1||!H.isInstancedMesh&&Oe.instancing===!0||H.isSkinnedMesh&&Oe.skinning===!1||!H.isSkinnedMesh&&Oe.skinning===!0||H.isInstancedMesh&&Oe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Oe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Oe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Oe.instancingMorph===!1&&H.morphTexture!==null||Oe.envMap!==Ce||J.fog===!0&&Oe.fog!==oe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==he.numPlanes||Oe.numIntersection!==he.numIntersection)||Oe.vertexAlphas!==Ve||Oe.vertexTangents!==We||Oe.morphTargets!==Be||Oe.morphNormals!==tt||Oe.morphColors!==dt||Oe.toneMapping!==Pt||Oe.morphTargetsCount!==pt)&&(rt=!0):(rt=!0,Oe.__version=J.version);let un=Oe.currentProgram;rt===!0&&(un=ut(J,G,H));let _r=!1,fn=!1,vs=!1,wt=un.getUniforms(),Sn=Oe.uniforms;if(pe.useProgram(un.program)&&(_r=!0,fn=!0,vs=!0),J.id!==y&&(y=J.id,fn=!0),_r||v!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(N,"projectionMatrix",A.projectionMatrix),wt.setValue(N,"viewMatrix",A.matrixWorldInverse);let sn=wt.map.cameraPosition;sn!==void 0&&sn.setValue(N,le.setFromMatrixPosition(A.matrixWorld)),Ie.logarithmicDepthBuffer&&wt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,fn=!0,vs=!0)}if(H.isSkinnedMesh){wt.setOptional(N,H,"bindMatrix"),wt.setOptional(N,H,"bindMatrixInverse");let Qt=H.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),wt.setValue(N,"boneTexture",Qt.boneTexture,Ge))}H.isBatchedMesh&&(wt.setOptional(N,H,"batchingTexture"),wt.setValue(N,"batchingTexture",H._matricesTexture,Ge),wt.setOptional(N,H,"batchingIdTexture"),wt.setValue(N,"batchingIdTexture",H._indirectTexture,Ge),wt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&wt.setValue(N,"batchingColorTexture",H._colorsTexture,Ge));let wn=Z.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&re.update(H,Z,un),(fn||Oe.receiveShadow!==H.receiveShadow)&&(Oe.receiveShadow=H.receiveShadow,wt.setValue(N,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Sn.envMap.value=Ce,Sn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(Sn.envMapIntensity.value=G.environmentIntensity),fn&&(wt.setValue(N,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&xs(Sn,vs),oe&&J.fog===!0&&ie.refreshFogUniforms(Sn,oe),ie.refreshMaterialUniforms(Sn,J,O,k,m.state.transmissionRenderTarget[A.id]),is.upload(N,Rt(Oe),Sn,Ge)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(is.upload(N,Rt(Oe),Sn,Ge),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(N,"center",H.center),wt.setValue(N,"modelViewMatrix",H.modelViewMatrix),wt.setValue(N,"normalMatrix",H.normalMatrix),wt.setValue(N,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Qt=J.uniformsGroups;for(let sn=0,q1=Qt.length;sn<q1;sn++){let Hi=Qt[sn];ke.update(Hi,un),ke.bind(Hi,un)}}return un}function xs(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Co(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,G,Z){let J=Te.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=G,Te.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let Z=Te.get(A);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0};let Ro=N.createFramebuffer();this.setRenderTarget=function(A,G=0,Z=0){E=A,C=G,I=Z;let J=!0,H=null,oe=!1,Me=!1;if(A){let Ce=Te.get(A);if(Ce.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(Ce.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(Ce.__hasExternalTextures)Ge.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(Ce.__boundDepthTexture!==Be){if(Be!==null&&Te.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}let Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Me=!0);let We=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[G])?H=We[G][Z]:H=We[G],oe=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?H=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?H=We[Z]:H=We,M.copy(A.viewport),T.copy(A.scissor),P=A.scissorTest}else M.copy(ne).multiplyScalar(O).floor(),T.copy(de).multiplyScalar(O).floor(),P=ye;if(Z!==0&&(H=Ro),pe.bindFramebuffer(N.FRAMEBUFFER,H)&&J&&pe.drawBuffers(A,H),pe.viewport(M),pe.scissor(T),pe.setScissorTest(P),oe){let Ce=Te.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,Z)}else if(Me){let Ce=G;for(let Ve=0;Ve<A.textures.length;Ve++){let We=Te.get(A.textures[Ve]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ve,We.__webglTexture,Z,Ce)}}else if(A!==null&&Z!==0){let Ce=Te.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(A,G,Z,J,H,oe,Me,Le=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){pe.bindFramebuffer(N.FRAMEBUFFER,Ce);try{let Ve=A.textures[Le],We=Ve.format,Be=Ve.type;if(!Ie.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-J&&Z>=0&&Z<=A.height-H&&(A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Le),N.readPixels(G,Z,J,H,Ae.convert(We),Ae.convert(Be),oe))}finally{let Ve=E!==null?Te.get(E).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,G,Z,J,H,oe,Me,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce)if(G>=0&&G<=A.width-J&&Z>=0&&Z<=A.height-H){pe.bindFramebuffer(N.FRAMEBUFFER,Ce);let Ve=A.textures[Le],We=Ve.format,Be=Ve.type;if(!Ie.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,tt),N.bufferData(N.PIXEL_PACK_BUFFER,oe.byteLength,N.STREAM_READ),A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Le),N.readPixels(G,Z,J,H,Ae.convert(We),Ae.convert(Be),0);let dt=E!==null?Te.get(E).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,dt);let Pt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await X0(N,Pt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,oe),N.deleteBuffer(tt),N.deleteSync(Pt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,Z=0){let J=Math.pow(2,-Z),H=Math.floor(A.image.width*J),oe=Math.floor(A.image.height*J),Me=G!==null?G.x:0,Le=G!==null?G.y:0;Ge.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Me,Le,H,oe),pe.unbindTexture()};let X1=N.createFramebuffer(),Zu=N.createFramebuffer();this.copyTextureToTexture=function(A,G,Z=null,J=null,H=0,oe=null){oe===null&&(H!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=H,H=0):oe=0);let Me,Le,Ce,Ve,We,Be,tt,dt,Pt,_t=A.isCompressedTexture?A.mipmaps[oe]:A.image;if(Z!==null)Me=Z.max.x-Z.min.x,Le=Z.max.y-Z.min.y,Ce=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,We=Z.min.y,Be=Z.isBox3?Z.min.z:0;else{let wn=Math.pow(2,-H);Me=Math.floor(_t.width*wn),Le=Math.floor(_t.height*wn),A.isDataArrayTexture?Ce=_t.depth:A.isData3DTexture?Ce=Math.floor(_t.depth*wn):Ce=1,Ve=0,We=0,Be=0}J!==null?(tt=J.x,dt=J.y,Pt=J.z):(tt=0,dt=0,Pt=0);let pt=Ae.convert(G.format),Oe=Ae.convert(G.type),St;G.isData3DTexture?(Ge.setTexture3D(G,0),St=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ge.setTexture2DArray(G,0),St=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(G,0),St=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let rt=N.getParameter(N.UNPACK_ROW_LENGTH),un=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_r=N.getParameter(N.UNPACK_SKIP_PIXELS),fn=N.getParameter(N.UNPACK_SKIP_ROWS),vs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,We),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Be);let wt=A.isDataArrayTexture||A.isData3DTexture,Sn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let wn=Te.get(A),Qt=Te.get(G),sn=Te.get(wn.__renderTarget),q1=Te.get(Qt.__renderTarget);pe.bindFramebuffer(N.READ_FRAMEBUFFER,sn.__webglFramebuffer),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,q1.__webglFramebuffer);for(let Hi=0;Hi<Ce;Hi++)wt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,H,Be+Hi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(G).__webglTexture,oe,Pt+Hi)),N.blitFramebuffer(Ve,We,Me,Le,tt,dt,Me,Le,N.DEPTH_BUFFER_BIT,N.NEAREST);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Te.has(A)){let wn=Te.get(A),Qt=Te.get(G);pe.bindFramebuffer(N.READ_FRAMEBUFFER,X1),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zu);for(let sn=0;sn<Ce;sn++)wt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wn.__webglTexture,H,Be+sn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wn.__webglTexture,H),Sn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.__webglTexture,oe,Pt+sn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qt.__webglTexture,oe),H!==0?N.blitFramebuffer(Ve,We,Me,Le,tt,dt,Me,Le,N.COLOR_BUFFER_BIT,N.NEAREST):Sn?N.copyTexSubImage3D(St,oe,tt,dt,Pt+sn,Ve,We,Me,Le):N.copyTexSubImage2D(St,oe,tt,dt,Ve,We,Me,Le);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Sn?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(St,oe,tt,dt,Pt,Me,Le,Ce,pt,Oe,_t.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(St,oe,tt,dt,Pt,Me,Le,Ce,pt,_t.data):N.texSubImage3D(St,oe,tt,dt,Pt,Me,Le,Ce,pt,Oe,_t):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,oe,tt,dt,Me,Le,pt,Oe,_t.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,oe,tt,dt,_t.width,_t.height,pt,_t.data):N.texSubImage2D(N.TEXTURE_2D,oe,tt,dt,Me,Le,pt,Oe,_t);N.pixelStorei(N.UNPACK_ROW_LENGTH,rt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,un),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_r),N.pixelStorei(N.UNPACK_SKIP_ROWS,fn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,vs),oe===0&&G.generateMipmaps&&N.generateMipmap(St),pe.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){C=0,I=0,E=null,pe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var fc={roads:[[42.56,13.08,-59.73],[25.2,7.78,74.99],[-41.4,6.69,47.65],[60.27,7.91,50.04],[61.24,9.2,-33.99],[24.11,10.72,-77.51],[33.94,10.72,-79.6],[43.49,10.72,-82.32],[52.89,10.72,-85.62],[49.14,10.72,-95.28],[40.21,10.72,-92.18],[31.14,10.72,-89.66],[21.9,10.72,-87.7],[37.7,10.72,-109.31],[41.08,10.72,-99.52],[28.7,10.72,-106.64],[31.37,10.72,-96.63],[19.51,10.72,-104.62],[21.5,10.72,-94.45],[161.76,21.46,-157.5],[88.1,24.33,-100.14],[-1.03,24.34,-71.85],[-90.53,24.19,-56.53],[145.42,20.87,-187.19],[77.63,24.3,-130.66],[-5.51,24.34,-103.24],[-96.2,24.19,-87.72],[193.08,5.12,-24.52],[150.94,8.06,-41.55],[105.78,8.88,-32.02],[194.58,4.83,76.18],[149.84,5.57,61.75],[103.42,6.5,64.23],[-86.71,6.55,41.62],[20.52,10.76,168.42],[36.61,8.87,123.16],[26.71,13.27,-105.76],[42.31,11.67,-151.17],[28.53,11.28,-197.16]],soffit:[[15.12,6.87,15.6],[15.07,6.87,18.19],[15.02,6.87,20.78],[14.97,6.87,23.37],[14.91,6.87,25.96],[14.87,6.87,28.55],[1.3,6.87,15.63],[1.25,6.87,18.23],[1.2,6.87,20.82],[1.15,6.87,23.41],[1.1,6.87,26],[1.05,6.87,28.59],[1,6.87,31.18],[.95,6.87,33.77],[.9,6.87,36.36],[.85,6.87,38.95],[14.82,6.87,31.14],[14.77,6.87,33.73],[14.71,6.87,36.32]]};var uo=[[[30.66,2.494,-224],[30.66,2.492,-223],[30.66,2.488,-222],[30.66,2.485,-221],[30.66,2.481,-220],[30.647,2.478,-219],[30.634,2.474,-218],[30.621,2.47,-217],[30.608,2.466,-216],[30.595,2.462,-215],[30.582,2.458,-214],[30.569,2.454,-213],[30.556,2.45,-212],[30.543,2.447,-211],[30.53,2.443,-210],[30.515,2.439,-209],[30.5,2.436,-208],[30.485,2.433,-207],[30.47,2.43,-206],[30.455,2.428,-205],[30.44,2.425,-204],[30.425,2.423,-203],[30.41,2.42,-202],[30.395,2.418,-201],[30.38,2.416,-200],[30.363,2.414,-199],[30.346,2.412,-198],[30.329,2.41,-197],[30.312,2.408,-196],[30.295,2.406,-195],[30.278,2.405,-194],[30.261,2.404,-193],[30.244,2.402,-192],[30.227,2.401,-191],[30.21,2.4,-190],[30.192,2.4,-189],[30.174,2.399,-188],[30.156,2.398,-187],[30.138,2.398,-186],[30.12,2.398,-185],[30.102,2.398,-184],[30.084,2.399,-183],[30.066,2.399,-182],[30.048,2.4,-181],[30.03,2.402,-180],[30.011,2.404,-179],[29.992,2.406,-178],[29.973,2.408,-177],[29.954,2.411,-176],[29.935,2.416,-175],[29.916,2.42,-174],[29.897,2.424,-173],[29.878,2.429,-172],[29.859,2.434,-171],[29.84,2.44,-170],[29.819,2.446,-169],[29.798,2.452,-168],[29.777,2.459,-167],[29.756,2.468,-166],[29.735,2.477,-165],[29.714,2.486,-164],[29.693,2.495,-163],[29.672,2.507,-162],[29.651,2.52,-161],[29.63,2.534,-160],[29.609,2.547,-159],[29.588,2.56,-158],[29.567,2.579,-157],[29.546,2.597,-156],[29.525,2.616,-155],[29.504,2.634,-154],[29.483,2.656,-153],[29.462,2.682,-152],[29.441,2.709,-151],[29.42,2.736,-150],[29.399,2.763,-149],[29.378,2.798,-148],[29.357,2.836,-147],[29.336,2.875,-146],[29.315,2.913,-145],[29.294,2.952,-144],[29.273,3,-143],[29.252,3.047,-142],[29.231,3.095,-141],[29.21,3.142,-140],[29.189,3.189,-139],[29.168,3.236,-138],[29.147,3.283,-137],[29.126,3.329,-136],[29.105,3.375,-135],[29.084,3.415,-134],[29.063,3.454,-133],[29.042,3.494,-132],[29.021,3.533,-131],[29,3.573,-130],[28.98,3.611,-129],[28.96,3.65,-128],[28.94,3.688,-127],[28.92,3.727,-126],[28.9,3.766,-125],[28.88,3.804,-124],[28.86,3.843,-123],[28.84,3.882,-122],[28.82,3.921,-121],[28.8,3.959,-120],[28.779,3.997,-119],[28.758,4.035,-118],[28.737,4.072,-117],[28.716,4.11,-116],[28.695,4.147,-115],[28.674,4.185,-114],[28.653,4.222,-113],[28.632,4.259,-112],[28.611,4.295,-111],[28.59,4.329,-110],[28.572,4.364,-109],[28.554,4.399,-108],[28.536,4.433,-107],[28.518,4.461,-106],[28.5,4.489,-105],[28.482,4.516,-104],[28.464,4.544,-103],[28.446,4.568,-102],[28.428,4.588,-101],[28.41,4.606,-100],[28.39,4.621,-99],[28.37,4.636,-98],[28.35,4.648,-97],[28.33,4.659,-96],[28.31,4.669,-95],[28.29,4.677,-94],[28.27,4.684,-93],[28.25,4.689,-92],[28.23,4.692,-91],[28.21,4.693,-90],[28.218,4.692,-89],[28.226,4.69,-88],[28.234,4.686,-87],[28.242,4.68,-86],[28.25,4.672,-85],[28.258,4.663,-84],[28.266,4.652,-83],[28.274,4.64,-82],[28.282,4.628,-81],[28.29,4.614,-80],[28.361,4.599,-79],[28.432,4.584,-78],[28.503,4.568,-77],[28.574,4.55,-76],[28.645,4.532,-75],[28.716,4.511,-74],[28.787,4.49,-73],[28.858,4.466,-72],[28.929,4.44,-71],[29,4.413,-70],[29.068,4.379,-69],[29.136,4.346,-68],[29.204,4.312,-67],[29.272,4.279,-66],[29.34,4.244,-65],[29.408,4.206,-64],[29.476,4.168,-63],[29.544,4.13,-62],[29.612,4.092,-61],[29.68,4.038,-60],[29.673,3.978,-59],[29.666,3.918,-58],[29.659,3.859,-57],[29.652,3.798,-56],[29.645,3.727,-55],[29.638,3.654,-54],[29.631,3.58,-53],[29.624,3.505,-52],[29.617,3.43,-51],[29.61,3.356,-50],[29.591,3.282,-49],[29.573,3.209,-48],[29.554,3.139,-47],[29.535,3.07,-46],[29.517,3.004,-45],[29.498,2.941,-44],[29.479,2.88,-43],[29.461,2.821,-42],[29.442,2.765,-41],[29.423,2.712,-40],[29.405,2.661,-39],[29.386,2.612,-38],[29.367,2.565,-37],[29.349,2.519,-36],[29.33,2.473,-35],[29.311,2.427,-34],[29.291,2.379,-33],[29.272,2.329,-32],[29.252,2.28,-31],[29.233,2.234,-30],[29.213,2.195,-29],[29.194,2.165,-28],[29.175,2.145,-27],[29.155,2.13,-26],[29.136,2.118,-25],[29.116,2.103,-24],[29.097,2.084,-23],[29.077,2.059,-22],[29.058,2.029,-21],[29.039,1.996,-20],[29.019,1.962,-19],[29,1.927,-18],[28.98,1.892,-17],[28.961,1.857,-16],[28.941,1.821,-15],[28.922,1.786,-14],[28.903,1.751,-13],[28.883,1.717,-12],[28.864,1.682,-11],[28.844,1.648,-10],[28.825,1.614,-9],[28.805,1.58,-8],[28.786,1.546,-7],[28.767,1.512,-6],[28.747,1.479,-5],[28.728,1.446,-4],[28.708,1.413,-3],[28.689,1.38,-2],[28.669,1.348,-1],[28.65,1.316,0],[28.631,1.285,1],[28.612,1.254,2],[28.594,1.224,3],[28.575,1.196,4],[28.556,1.169,5],[28.538,1.143,6],[28.519,1.119,7],[28.5,1.094,8],[28.481,1.069,9],[28.462,1.044,10],[28.444,1.018,11],[28.425,.992,12],[28.406,.964,13],[28.387,.935,14],[28.369,.905,15],[28.35,.874,16],[28.331,.841,17],[28.312,.808,18],[28.294,.774,19],[28.275,.739,20],[28.256,.703,21],[28.237,.666,22],[28.219,.628,23],[28.2,.59,24],[28.181,.55,25],[28.163,.51,26],[28.144,.468,27],[28.125,.426,28],[28.106,.383,29],[28.087,.339,30],[28.069,.294,31],[28.05,.248,32],[28.031,.201,33],[28.012,.153,34],[27.994,.106,35],[27.975,.058,36],[27.956,.009,37],[27.938,-.039,38],[27.919,-.086,39],[27.9,-.134,40],[27.877,-.181,41],[27.855,-.227,42],[27.832,-.273,43],[27.81,-.332,44],[27.787,-.405,45],[27.764,-.481,46],[27.742,-.557,47],[27.719,-.623,48],[27.697,-.666,49],[27.674,-.697,50],[27.651,-.722,51],[27.629,-.744,52],[27.606,-.763,53],[27.583,-.782,54],[27.561,-.802,55],[27.538,-.822,56],[27.516,-.843,57],[27.493,-.867,58],[27.47,-.893,59],[27.448,-.92,60],[27.425,-.947,61],[27.403,-.972,62],[27.38,-.996,63],[27.357,-1.017,64],[27.334,-1.035,65],[27.311,-1.051,66],[27.289,-1.064,67],[27.266,-1.074,68],[27.243,-1.082,69],[27.22,-1.088,70],[27.149,-1.092,71],[27.078,-1.094,72],[27.007,-1.096,73],[26.936,-1.097,74],[26.865,-1.096,75],[26.794,-1.095,76],[26.723,-1.093,77],[26.652,-1.09,78],[26.581,-1.087,79],[26.51,-1.083,80],[26.395,-1.078,81],[26.28,-1.072,82],[26.165,-1.065,83],[26.05,-1.057,84],[25.935,-1.049,85],[25.82,-1.039,86],[25.705,-1.028,87],[25.59,-1.016,88],[25.475,-1.002,89],[25.36,-.989,90],[25.274,-.975,91],[25.188,-.958,92],[25.102,-.94,93],[25.016,-.922,94],[24.93,-.902,95],[24.844,-.881,96],[24.758,-.858,97],[24.672,-.835,98],[24.586,-.81,99],[24.5,-.784,100],[24.464,-.757,101],[24.428,-.729,102],[24.392,-.7,103],[24.356,-.671,104],[24.32,-.64,105],[24.284,-.61,106],[24.248,-.579,107],[24.212,-.549,108],[24.176,-.518,109],[24.14,-.488,110],[24.109,-.459,111],[24.077,-.429,112],[24.046,-.4,113],[24.014,-.37,114],[23.983,-.34,115],[23.952,-.309,116],[23.92,-.277,117],[23.889,-.242,118],[23.857,-.207,119],[23.826,-.169,120],[23.795,-.128,121],[23.763,-.087,122],[23.732,-.042,123],[23.7,.003,124],[23.669,.05,125],[23.638,.099,126],[23.606,.147,127],[23.575,.195,128],[23.543,.244,129],[23.512,.294,130],[23.481,.344,131],[23.449,.395,132],[23.418,.445,133],[23.386,.495,134],[23.355,.545,135],[23.324,.595,136],[23.292,.645,137],[23.261,.695,138],[23.229,.742,139],[23.198,.788,140],[23.167,.835,141],[23.135,.881,142],[23.104,.927,143],[23.072,.965,144],[23.041,1.004,145],[23.01,1.043,146],[22.978,1.081,147],[22.947,1.118,148],[22.915,1.152,149],[22.884,1.187,150],[22.853,1.221,151],[22.821,1.256,152],[22.79,1.292,153],[22.758,1.329,154],[22.727,1.365,155],[22.696,1.402,156],[22.664,1.439,157],[22.633,1.478,158],[22.601,1.517,159],[22.57,1.556,160],[22.57,1.595,161],[22.57,1.634,162],[22.57,1.674,163],[22.57,1.713,164],[22.57,1.752,165],[22.57,1.792,166],[22.57,1.832,167]],[[34.28,2.49,-224],[34.28,2.488,-223],[34.28,2.485,-222],[34.28,2.481,-221],[34.28,2.478,-220],[34.267,2.475,-219],[34.254,2.471,-218],[34.241,2.467,-217],[34.228,2.464,-216],[34.215,2.46,-215],[34.202,2.456,-214],[34.189,2.452,-213],[34.176,2.448,-212],[34.163,2.445,-211],[34.15,2.441,-210],[34.135,2.438,-209],[34.12,2.435,-208],[34.105,2.432,-207],[34.09,2.429,-206],[34.075,2.426,-205],[34.06,2.424,-204],[34.045,2.422,-203],[34.03,2.42,-202],[34.015,2.417,-201],[34,2.415,-200],[33.983,2.413,-199],[33.966,2.412,-198],[33.949,2.41,-197],[33.932,2.408,-196],[33.915,2.406,-195],[33.898,2.405,-194],[33.881,2.403,-193],[33.864,2.402,-192],[33.847,2.401,-191],[33.83,2.4,-190],[33.812,2.399,-189],[33.794,2.399,-188],[33.776,2.398,-187],[33.758,2.398,-186],[33.74,2.398,-185],[33.722,2.398,-184],[33.704,2.399,-183],[33.686,2.399,-182],[33.668,2.4,-181],[33.65,2.402,-180],[33.631,2.404,-179],[33.612,2.406,-178],[33.593,2.408,-177],[33.574,2.411,-176],[33.555,2.416,-175],[33.536,2.42,-174],[33.517,2.424,-173],[33.498,2.428,-172],[33.479,2.434,-171],[33.46,2.44,-170],[33.439,2.446,-169],[33.418,2.452,-168],[33.397,2.458,-167],[33.376,2.467,-166],[33.355,2.476,-165],[33.334,2.485,-164],[33.313,2.495,-163],[33.292,2.506,-162],[33.271,2.52,-161],[33.25,2.533,-160],[33.229,2.546,-159],[33.208,2.56,-158],[33.187,2.578,-157],[33.166,2.597,-156],[33.145,2.615,-155],[33.124,2.634,-154],[33.103,2.655,-153],[33.082,2.682,-152],[33.061,2.709,-151],[33.04,2.736,-150],[33.019,2.763,-149],[32.998,2.798,-148],[32.977,2.836,-147],[32.956,2.875,-146],[32.935,2.913,-145],[32.914,2.953,-144],[32.893,2.999,-143],[32.872,3.046,-142],[32.851,3.093,-141],[32.83,3.139,-140],[32.809,3.184,-139],[32.788,3.227,-138],[32.767,3.271,-137],[32.746,3.314,-136],[32.725,3.356,-135],[32.704,3.397,-134],[32.683,3.439,-133],[32.662,3.48,-132],[32.641,3.521,-131],[32.62,3.563,-130],[32.6,3.604,-129],[32.58,3.645,-128],[32.56,3.687,-127],[32.54,3.728,-126],[32.52,3.769,-125],[32.5,3.809,-124],[32.48,3.848,-123],[32.46,3.888,-122],[32.44,3.928,-121],[32.42,3.966,-120],[32.399,4.004,-119],[32.378,4.043,-118],[32.357,4.081,-117],[32.336,4.119,-116],[32.315,4.157,-115],[32.294,4.194,-114],[32.273,4.232,-113],[32.252,4.27,-112],[32.231,4.305,-111],[32.21,4.341,-110],[32.192,4.376,-109],[32.174,4.411,-108],[32.156,4.445,-107],[32.138,4.473,-106],[32.12,4.501,-105],[32.102,4.529,-104],[32.084,4.557,-103],[32.066,4.581,-102],[32.048,4.6,-101],[32.03,4.619,-100],[32.01,4.633,-99],[31.99,4.648,-98],[31.97,4.66,-97],[31.95,4.672,-96],[31.93,4.682,-95],[31.91,4.691,-94],[31.89,4.699,-93],[31.87,4.704,-92],[31.85,4.708,-91],[31.83,4.709,-90],[31.838,4.709,-89],[31.846,4.706,-88],[31.854,4.702,-87],[31.862,4.696,-86],[31.87,4.688,-85],[31.878,4.679,-84],[31.886,4.668,-83],[31.894,4.656,-82],[31.902,4.643,-81],[31.91,4.63,-80],[31.981,4.615,-79],[32.052,4.599,-78],[32.123,4.584,-77],[32.194,4.566,-76],[32.265,4.547,-75],[32.336,4.527,-74],[32.407,4.505,-73],[32.478,4.482,-72],[32.549,4.455,-71],[32.62,4.429,-70],[32.688,4.396,-69],[32.756,4.363,-68],[32.824,4.331,-67],[32.892,4.298,-66],[32.96,4.263,-65],[33.028,4.225,-64],[33.096,4.187,-63],[33.164,4.148,-62],[33.232,4.11,-61],[33.3,4.055,-60],[33.293,3.994,-59],[33.286,3.933,-58],[33.279,3.872,-57],[33.272,3.81,-56],[33.265,3.739,-55],[33.258,3.665,-54],[33.251,3.59,-53],[33.244,3.514,-52],[33.237,3.438,-51],[33.23,3.363,-50],[33.211,3.289,-49],[33.193,3.216,-48],[33.174,3.145,-47],[33.155,3.076,-46],[33.137,3.009,-45],[33.118,2.945,-44],[33.099,2.883,-43],[33.081,2.824,-42],[33.062,2.767,-41],[33.043,2.713,-40],[33.025,2.66,-39],[33.006,2.609,-38],[32.987,2.56,-37],[32.969,2.511,-36],[32.95,2.462,-35],[32.931,2.413,-34],[32.911,2.363,-33],[32.892,2.312,-32],[32.872,2.262,-31],[32.853,2.217,-30],[32.833,2.179,-29],[32.814,2.151,-28],[32.795,2.133,-27],[32.775,2.121,-26],[32.756,2.111,-25],[32.736,2.099,-24],[32.717,2.081,-23],[32.697,2.057,-22],[32.678,2.028,-21],[32.659,1.996,-20],[32.639,1.962,-19],[32.62,1.927,-18],[32.6,1.892,-17],[32.581,1.856,-16],[32.561,1.821,-15],[32.542,1.786,-14],[32.523,1.751,-13],[32.503,1.716,-12],[32.484,1.682,-11],[32.464,1.647,-10],[32.445,1.613,-9],[32.425,1.579,-8],[32.406,1.545,-7],[32.387,1.512,-6],[32.367,1.478,-5],[32.348,1.445,-4],[32.328,1.412,-3],[32.309,1.38,-2],[32.289,1.348,-1],[32.27,1.316,0],[32.251,1.285,1],[32.233,1.255,2],[32.214,1.227,3],[32.195,1.201,4],[32.176,1.176,5],[32.158,1.153,6],[32.139,1.13,7],[32.12,1.107,8],[32.101,1.082,9],[32.083,1.056,10],[32.064,1.028,11],[32.045,.999,12],[32.026,.97,13],[32.008,.939,14],[31.989,.908,15],[31.97,.876,16],[31.951,.843,17],[31.933,.809,18],[31.914,.775,19],[31.895,.74,20],[31.876,.704,21],[31.857,.668,22],[31.839,.63,23],[31.82,.591,24],[31.801,.552,25],[31.783,.511,26],[31.764,.47,27],[31.745,.428,28],[31.726,.384,29],[31.707,.34,30],[31.689,.295,31],[31.67,.249,32],[31.651,.202,33],[31.632,.155,34],[31.614,.108,35],[31.595,.061,36],[31.576,.014,37],[31.558,-.033,38],[31.539,-.078,39],[31.52,-.123,40],[31.497,-.165,41],[31.475,-.207,42],[31.452,-.247,43],[31.43,-.297,44],[31.407,-.363,45],[31.384,-.436,46],[31.362,-.512,47],[31.339,-.586,48],[31.317,-.642,49],[31.294,-.686,50],[31.271,-.724,51],[31.249,-.758,52],[31.226,-.788,53],[31.203,-.814,54],[31.181,-.838,55],[31.158,-.86,56],[31.136,-.882,57],[31.113,-.904,58],[31.09,-.928,59],[31.068,-.951,60],[31.045,-.974,61],[31.023,-.996,62],[31,-1.015,63],[30.977,-1.032,64],[30.954,-1.046,65],[30.931,-1.059,66],[30.909,-1.069,67],[30.886,-1.078,68],[30.863,-1.085,69],[30.84,-1.09,70],[30.769,-1.094,71],[30.698,-1.096,72],[30.627,-1.098,73],[30.556,-1.098,74],[30.485,-1.097,75],[30.414,-1.097,76],[30.343,-1.094,77],[30.272,-1.092,78],[30.201,-1.088,79],[30.13,-1.084,80],[30.015,-1.08,81],[29.9,-1.072,82],[29.785,-1.064,83],[29.67,-1.056,84],[29.555,-1.048,85],[29.44,-1.04,86],[29.325,-1.028,87],[29.21,-1.014,88],[29.095,-1.001,89],[28.98,-.988,90],[28.894,-.974,91],[28.808,-.958,92],[28.722,-.94,93],[28.636,-.922,94],[28.55,-.902,95],[28.464,-.88,96],[28.378,-.858,97],[28.292,-.834,98],[28.206,-.809,99],[28.12,-.783,100],[28.084,-.756,101],[28.048,-.728,102],[28.012,-.699,103],[27.976,-.67,104],[27.94,-.641,105],[27.904,-.611,106],[27.868,-.583,107],[27.832,-.554,108],[27.796,-.526,109],[27.76,-.497,110],[27.729,-.469,111],[27.697,-.441,112],[27.666,-.413,113],[27.634,-.383,114],[27.603,-.352,115],[27.572,-.319,116],[27.54,-.285,117],[27.509,-.248,118],[27.477,-.21,119],[27.446,-.17,120],[27.415,-.128,121],[27.383,-.085,122],[27.352,-.04,123],[27.32,.006,124],[27.289,.053,125],[27.258,.102,126],[27.226,.15,127],[27.195,.199,128],[27.163,.247,129],[27.132,.297,130],[27.101,.348,131],[27.069,.398,132],[27.038,.448,133],[27.006,.499,134],[26.975,.548,135],[26.944,.598,136],[26.912,.648,137],[26.881,.697,138],[26.849,.744,139],[26.818,.789,140],[26.787,.834,141],[26.755,.879,142],[26.724,.923,143],[26.692,.961,144],[26.661,.998,145],[26.63,1.035,146],[26.598,1.072,147],[26.567,1.107,148],[26.535,1.142,149],[26.504,1.178,150],[26.473,1.213,151],[26.441,1.248,152],[26.41,1.285,153],[26.378,1.323,154],[26.347,1.361,155],[26.316,1.4,156],[26.284,1.439,157],[26.253,1.478,158],[26.221,1.517,159],[26.19,1.556,160],[26.19,1.595,161],[26.19,1.635,162],[26.19,1.674,163],[26.19,1.713,164],[26.19,1.752,165],[26.19,1.792,166],[26.19,1.831,167]],[[38.1,2.489,-224],[38.1,2.487,-223],[38.1,2.484,-222],[38.1,2.481,-221],[38.1,2.478,-220],[38.087,2.474,-219],[38.074,2.471,-218],[38.061,2.467,-217],[38.048,2.463,-216],[38.035,2.46,-215],[38.022,2.456,-214],[38.009,2.452,-213],[37.996,2.448,-212],[37.983,2.445,-211],[37.97,2.441,-210],[37.955,2.438,-209],[37.94,2.435,-208],[37.925,2.432,-207],[37.91,2.429,-206],[37.895,2.427,-205],[37.88,2.424,-204],[37.865,2.422,-203],[37.85,2.42,-202],[37.835,2.418,-201],[37.82,2.416,-200],[37.803,2.414,-199],[37.786,2.412,-198],[37.769,2.41,-197],[37.752,2.408,-196],[37.735,2.406,-195],[37.718,2.405,-194],[37.701,2.404,-193],[37.684,2.403,-192],[37.667,2.401,-191],[37.65,2.401,-190],[37.632,2.4,-189],[37.614,2.399,-188],[37.596,2.399,-187],[37.578,2.398,-186],[37.56,2.399,-185],[37.542,2.399,-184],[37.524,2.399,-183],[37.506,2.4,-182],[37.488,2.401,-181],[37.47,2.403,-180],[37.451,2.405,-179],[37.432,2.407,-178],[37.413,2.409,-177],[37.394,2.412,-176],[37.375,2.416,-175],[37.356,2.42,-174],[37.337,2.424,-173],[37.318,2.428,-172],[37.299,2.434,-171],[37.28,2.439,-170],[37.259,2.445,-169],[37.238,2.451,-168],[37.217,2.458,-167],[37.196,2.467,-166],[37.175,2.476,-165],[37.154,2.486,-164],[37.133,2.495,-163],[37.112,2.507,-162],[37.091,2.52,-161],[37.07,2.534,-160],[37.049,2.547,-159],[37.028,2.561,-158],[37.007,2.579,-157],[36.986,2.598,-156],[36.965,2.616,-155],[36.944,2.634,-154],[36.923,2.656,-153],[36.902,2.683,-152],[36.881,2.71,-151],[36.86,2.737,-150],[36.839,2.764,-149],[36.818,2.799,-148],[36.797,2.837,-147],[36.776,2.876,-146],[36.755,2.915,-145],[36.734,2.954,-144],[36.713,3,-143],[36.692,3.046,-142],[36.671,3.092,-141],[36.65,3.138,-140],[36.629,3.182,-139],[36.608,3.223,-138],[36.587,3.264,-137],[36.566,3.305,-136],[36.545,3.346,-135],[36.524,3.388,-134],[36.503,3.431,-133],[36.482,3.473,-132],[36.461,3.515,-131],[36.44,3.557,-130],[36.42,3.6,-129],[36.4,3.643,-128],[36.38,3.686,-127],[36.36,3.729,-126],[36.34,3.771,-125],[36.32,3.811,-124],[36.3,3.851,-123],[36.28,3.891,-122],[36.26,3.931,-121],[36.24,3.969,-120],[36.219,4.007,-119],[36.198,4.046,-118],[36.177,4.084,-117],[36.156,4.122,-116],[36.135,4.16,-115],[36.114,4.198,-114],[36.093,4.235,-113],[36.072,4.273,-112],[36.051,4.309,-111],[36.03,4.344,-110],[36.012,4.379,-109],[35.994,4.414,-108],[35.976,4.449,-107],[35.958,4.477,-106],[35.94,4.505,-105],[35.922,4.533,-104],[35.904,4.561,-103],[35.886,4.585,-102],[35.868,4.604,-101],[35.85,4.622,-100],[35.83,4.637,-99],[35.81,4.651,-98],[35.79,4.664,-97],[35.77,4.676,-96],[35.75,4.686,-95],[35.73,4.695,-94],[35.71,4.703,-93],[35.69,4.709,-92],[35.67,4.712,-91],[35.65,4.714,-90],[35.658,4.713,-89],[35.666,4.711,-88],[35.674,4.707,-87],[35.682,4.701,-86],[35.69,4.693,-85],[35.698,4.684,-84],[35.706,4.673,-83],[35.714,4.661,-82],[35.722,4.648,-81],[35.73,4.634,-80],[35.801,4.62,-79],[35.872,4.604,-78],[35.943,4.588,-77],[36.014,4.57,-76],[36.085,4.552,-75],[36.156,4.532,-74],[36.227,4.51,-73],[36.298,4.488,-72],[36.369,4.463,-71],[36.44,4.439,-70],[36.508,4.409,-69],[36.576,4.379,-68],[36.644,4.349,-67],[36.712,4.32,-66],[36.78,4.287,-65],[36.848,4.247,-64],[36.916,4.206,-63],[36.984,4.165,-62],[37.052,4.122,-61],[37.12,4.065,-60],[37.113,4.003,-59],[37.106,3.94,-58],[37.099,3.878,-57],[37.092,3.813,-56],[37.085,3.741,-55],[37.078,3.667,-54],[37.071,3.592,-53],[37.064,3.516,-52],[37.057,3.44,-51],[37.05,3.364,-50],[37.031,3.29,-49],[37.013,3.217,-48],[36.994,3.145,-47],[36.975,3.076,-46],[36.957,3.009,-45],[36.938,2.943,-44],[36.919,2.88,-43],[36.901,2.818,-42],[36.882,2.758,-41],[36.863,2.698,-40],[36.845,2.639,-39],[36.826,2.579,-38],[36.807,2.517,-37],[36.789,2.455,-36],[36.77,2.394,-35],[36.751,2.336,-34],[36.731,2.283,-33],[36.712,2.236,-32],[36.692,2.195,-31],[36.673,2.162,-30],[36.653,2.136,-29],[36.634,2.12,-28],[36.615,2.11,-27],[36.595,2.105,-26],[36.576,2.1,-25],[36.556,2.091,-24],[36.537,2.075,-23],[36.517,2.053,-22],[36.498,2.025,-21],[36.479,1.994,-20],[36.459,1.96,-19],[36.44,1.926,-18],[36.42,1.891,-17],[36.401,1.856,-16],[36.381,1.821,-15],[36.362,1.786,-14],[36.343,1.751,-13],[36.323,1.716,-12],[36.304,1.681,-11],[36.284,1.647,-10],[36.265,1.613,-9],[36.245,1.579,-8],[36.226,1.545,-7],[36.207,1.512,-6],[36.187,1.478,-5],[36.168,1.445,-4],[36.148,1.412,-3],[36.129,1.38,-2],[36.109,1.348,-1],[36.09,1.317,0],[36.071,1.286,1],[36.052,1.257,2],[36.034,1.229,3],[36.015,1.203,4],[35.996,1.179,5],[35.977,1.157,6],[35.959,1.135,7],[35.94,1.112,8],[35.921,1.087,9],[35.902,1.06,10],[35.884,1.032,11],[35.865,1.002,12],[35.846,.972,13],[35.827,.94,14],[35.809,.908,15],[35.79,.876,16],[35.771,.843,17],[35.752,.81,18],[35.734,.775,19],[35.715,.74,20],[35.696,.705,21],[35.677,.668,22],[35.659,.63,23],[35.64,.592,24],[35.621,.552,25],[35.602,.512,26],[35.584,.47,27],[35.565,.428,28],[35.546,.385,29],[35.527,.341,30],[35.509,.296,31],[35.49,.251,32],[35.471,.205,33],[35.452,.159,34],[35.434,.113,35],[35.415,.067,36],[35.396,.022,37],[35.377,-.022,38],[35.359,-.066,39],[35.34,-.11,40],[35.317,-.154,41],[35.295,-.198,42],[35.272,-.243,43],[35.25,-.297,44],[35.227,-.372,45],[35.204,-.455,46],[35.182,-.541,47],[35.159,-.623,48],[35.137,-.684,49],[35.114,-.731,50],[35.091,-.77,51],[35.069,-.804,52],[35.046,-.832,53],[35.023,-.855,54],[35.001,-.874,55],[34.978,-.89,56],[34.956,-.907,57],[34.933,-.925,58],[34.91,-.944,59],[34.888,-.964,60],[34.865,-.983,61],[34.843,-1.002,62],[34.82,-1.019,63],[34.797,-1.035,64],[34.774,-1.049,65],[34.751,-1.06,66],[34.729,-1.07,67],[34.706,-1.079,68],[34.683,-1.085,69],[34.66,-1.091,70],[34.589,-1.094,71],[34.518,-1.097,72],[34.447,-1.098,73],[34.376,-1.099,74],[34.305,-1.098,75],[34.234,-1.097,76],[34.163,-1.095,77],[34.092,-1.092,78],[34.021,-1.089,79],[33.95,-1.084,80],[33.835,-1.08,81],[33.72,-1.072,82],[33.605,-1.064,83],[33.49,-1.056,84],[33.375,-1.048,85],[33.26,-1.04,86],[33.145,-1.028,87],[33.03,-1.014,88],[32.915,-1.001,89],[32.8,-.988,90],[32.714,-.974,91],[32.628,-.958,92],[32.542,-.94,93],[32.456,-.922,94],[32.37,-.902,95],[32.284,-.88,96],[32.198,-.858,97],[32.112,-.834,98],[32.026,-.809,99],[31.94,-.784,100],[31.904,-.757,101],[31.868,-.729,102],[31.832,-.701,103],[31.796,-.672,104],[31.76,-.644,105],[31.724,-.616,106],[31.688,-.589,107],[31.652,-.561,108],[31.616,-.534,109],[31.58,-.507,110],[31.549,-.48,111],[31.517,-.452,112],[31.486,-.423,113],[31.454,-.392,114],[31.423,-.361,115],[31.392,-.326,116],[31.36,-.29,117],[31.329,-.253,118],[31.297,-.213,119],[31.266,-.172,120],[31.235,-.129,121],[31.203,-.085,122],[31.172,-.04,123],[31.14,.006,124],[31.109,.054,125],[31.078,.102,126],[31.046,.151,127],[31.015,.199,128],[30.983,.248,129],[30.952,.298,130],[30.921,.349,131],[30.889,.399,132],[30.858,.449,133],[30.826,.499,134],[30.795,.549,135],[30.764,.598,136],[30.732,.646,137],[30.701,.695,138],[30.669,.741,139],[30.638,.785,140],[30.607,.826,141],[30.575,.868,142],[30.544,.908,143],[30.512,.945,144],[30.481,.982,145],[30.45,1.019,146],[30.418,1.056,147],[30.387,1.092,148],[30.355,1.127,149],[30.324,1.165,150],[30.293,1.203,151],[30.261,1.242,152],[30.23,1.281,153],[30.198,1.319,154],[30.167,1.359,155],[30.136,1.399,156],[30.104,1.439,157],[30.073,1.478,158],[30.041,1.517,159],[30.01,1.556,160],[30.01,1.596,161],[30.01,1.635,162],[30.01,1.674,163],[30.01,1.714,164],[30.01,1.753,165],[30.01,1.792,166],[30.01,1.831,167]],[[41.72,2.489,-224],[41.72,2.487,-223],[41.72,2.485,-222],[41.72,2.481,-221],[41.72,2.478,-220],[41.707,2.475,-219],[41.694,2.472,-218],[41.681,2.468,-217],[41.668,2.464,-216],[41.655,2.461,-215],[41.642,2.457,-214],[41.629,2.453,-213],[41.616,2.45,-212],[41.603,2.446,-211],[41.59,2.443,-210],[41.575,2.439,-209],[41.56,2.436,-208],[41.545,2.434,-207],[41.53,2.431,-206],[41.515,2.428,-205],[41.5,2.426,-204],[41.485,2.424,-203],[41.47,2.422,-202],[41.455,2.42,-201],[41.44,2.418,-200],[41.423,2.416,-199],[41.406,2.414,-198],[41.389,2.412,-197],[41.372,2.41,-196],[41.355,2.408,-195],[41.338,2.407,-194],[41.321,2.406,-193],[41.304,2.405,-192],[41.287,2.404,-191],[41.27,2.403,-190],[41.252,2.402,-189],[41.234,2.402,-188],[41.216,2.402,-187],[41.198,2.401,-186],[41.18,2.401,-185],[41.162,2.402,-184],[41.144,2.402,-183],[41.126,2.403,-182],[41.108,2.404,-181],[41.09,2.406,-180],[41.071,2.408,-179],[41.052,2.41,-178],[41.033,2.412,-177],[41.014,2.415,-176],[40.995,2.419,-175],[40.976,2.422,-174],[40.957,2.426,-173],[40.938,2.43,-172],[40.919,2.436,-171],[40.9,2.442,-170],[40.879,2.448,-169],[40.858,2.454,-168],[40.837,2.461,-167],[40.816,2.471,-166],[40.795,2.481,-165],[40.774,2.491,-164],[40.753,2.501,-163],[40.732,2.513,-162],[40.711,2.527,-161],[40.69,2.541,-160],[40.669,2.555,-159],[40.648,2.57,-158],[40.627,2.588,-157],[40.606,2.608,-156],[40.585,2.627,-155],[40.564,2.646,-154],[40.543,2.668,-153],[40.522,2.696,-152],[40.501,2.725,-151],[40.48,2.753,-150],[40.459,2.782,-149],[40.438,2.817,-148],[40.417,2.858,-147],[40.396,2.9,-146],[40.375,2.942,-145],[40.354,2.984,-144],[40.333,3.03,-143],[40.312,3.08,-142],[40.291,3.131,-141],[40.27,3.182,-140],[40.249,3.228,-139],[40.228,3.27,-138],[40.207,3.315,-137],[40.186,3.36,-136],[40.165,3.405,-135],[40.144,3.447,-134],[40.123,3.49,-133],[40.102,3.534,-132],[40.081,3.578,-131],[40.06,3.621,-130],[40.04,3.664,-129],[40.02,3.706,-128],[40,3.748,-127],[39.98,3.791,-126],[39.96,3.831,-125],[39.94,3.871,-124],[39.92,3.909,-123],[39.9,3.948,-122],[39.88,3.986,-121],[39.86,4.024,-120],[39.839,4.06,-119],[39.818,4.091,-118],[39.797,4.122,-117],[39.776,4.155,-116],[39.755,4.193,-115],[39.734,4.231,-114],[39.713,4.268,-113],[39.692,4.306,-112],[39.671,4.342,-111],[39.65,4.377,-110],[39.632,4.413,-109],[39.614,4.448,-108],[39.596,4.482,-107],[39.578,4.513,-106],[39.56,4.545,-105],[39.542,4.577,-104],[39.524,4.609,-103],[39.506,4.635,-102],[39.488,4.655,-101],[39.47,4.674,-100],[39.45,4.688,-99],[39.43,4.704,-98],[39.41,4.716,-97],[39.39,4.729,-96],[39.37,4.74,-95],[39.35,4.754,-94],[39.33,4.769,-93],[39.31,4.775,-92],[39.29,4.778,-91],[39.27,4.78,-90],[39.278,4.78,-89],[39.286,4.779,-88],[39.294,4.775,-87],[39.302,4.77,-86],[39.31,4.762,-85],[39.318,4.753,-84],[39.326,4.742,-83],[39.334,4.729,-82],[39.342,4.715,-81],[39.35,4.7,-80],[39.421,4.685,-79],[39.492,4.666,-78],[39.563,4.641,-77],[39.634,4.622,-76],[39.705,4.602,-75],[39.776,4.581,-74],[39.847,4.558,-73],[39.918,4.535,-72],[39.989,4.51,-71],[40.06,4.485,-70],[40.128,4.457,-69],[40.196,4.428,-68],[40.264,4.396,-67],[40.332,4.364,-66],[40.4,4.327,-65],[40.468,4.283,-64],[40.536,4.237,-63],[40.604,4.192,-62],[40.672,4.147,-61],[40.74,4.088,-60],[40.733,4.025,-59],[40.726,3.963,-58],[40.719,3.901,-57],[40.712,3.832,-56],[40.705,3.751,-55],[40.698,3.676,-54],[40.691,3.6,-53],[40.684,3.524,-52],[40.677,3.447,-51],[40.67,3.371,-50],[40.651,3.296,-49],[40.633,3.222,-48],[40.614,3.149,-47],[40.595,3.078,-46],[40.577,3.008,-45],[40.558,2.937,-44],[40.539,2.864,-43],[40.521,2.788,-42],[40.502,2.71,-41],[40.483,2.63,-40],[40.465,2.55,-39],[40.446,2.472,-38],[40.427,2.397,-37],[40.409,2.326,-36],[40.39,2.263,-35],[40.371,2.207,-34],[40.351,2.161,-33],[40.332,2.126,-32],[40.312,2.102,-31],[40.293,2.085,-30],[40.273,2.076,-29],[40.254,2.072,-28],[40.235,2.071,-27],[40.215,2.071,-26],[40.196,2.07,-25],[40.176,2.064,-24],[40.157,2.052,-23],[40.137,2.034,-22],[40.118,2.01,-21],[40.099,1.982,-20],[40.079,1.952,-19],[40.06,1.92,-18],[40.04,1.886,-17],[40.021,1.852,-16],[40.001,1.817,-15],[39.982,1.783,-14],[39.963,1.748,-13],[39.943,1.713,-12],[39.924,1.679,-11],[39.904,1.645,-10],[39.885,1.611,-9],[39.865,1.577,-8],[39.846,1.544,-7],[39.827,1.51,-6],[39.807,1.477,-5],[39.788,1.444,-4],[39.768,1.412,-3],[39.749,1.381,-2],[39.729,1.35,-1],[39.71,1.32,0],[39.691,1.291,1],[39.672,1.263,2],[39.654,1.236,3],[39.635,1.211,4],[39.616,1.187,5],[39.598,1.163,6],[39.579,1.14,7],[39.56,1.115,8],[39.541,1.09,9],[39.523,1.062,10],[39.504,1.033,11],[39.485,1.003,12],[39.466,.972,13],[39.447,.941,14],[39.429,.909,15],[39.41,.877,16],[39.391,.844,17],[39.373,.81,18],[39.354,.776,19],[39.335,.741,20],[39.316,.706,21],[39.297,.669,22],[39.279,.631,23],[39.26,.593,24],[39.241,.554,25],[39.223,.513,26],[39.204,.472,27],[39.185,.43,28],[39.166,.387,29],[39.148,.343,30],[39.129,.299,31],[39.11,.255,32],[39.091,.21,33],[39.072,.166,34],[39.054,.122,35],[39.035,.078,36],[39.016,.035,37],[38.998,-.008,38],[38.979,-.052,39],[38.96,-.098,40],[38.937,-.149,41],[38.915,-.204,42],[38.892,-.263,43],[38.87,-.335,44],[38.847,-.434,45],[38.824,-.536,46],[38.802,-.634,47],[38.779,-.718,48],[38.757,-.773,49],[38.734,-.809,50],[38.711,-.835,51],[38.689,-.855,52],[38.666,-.871,53],[38.643,-.884,54],[38.621,-.895,55],[38.598,-.906,56],[38.576,-.918,57],[38.553,-.932,58],[38.53,-.947,59],[38.508,-.964,60],[38.485,-.982,61],[38.463,-1,62],[38.44,-1.017,63],[38.417,-1.033,64],[38.394,-1.047,65],[38.371,-1.06,66],[38.349,-1.071,67],[38.326,-1.079,68],[38.303,-1.087,69],[38.28,-1.092,70],[38.209,-1.096,71],[38.138,-1.099,72],[38.067,-1.1,73],[37.996,-1.1,74],[37.925,-1.1,75],[37.854,-1.099,76],[37.783,-1.096,77],[37.712,-1.094,78],[37.641,-1.09,79],[37.57,-1.085,80],[37.455,-1.081,81],[37.34,-1.073,82],[37.225,-1.065,83],[37.11,-1.056,84],[36.995,-1.048,85],[36.88,-1.04,86],[36.765,-1.027,87],[36.65,-1.013,88],[36.535,-1,89],[36.42,-.986,90],[36.334,-.972,91],[36.248,-.956,92],[36.162,-.937,93],[36.076,-.919,94],[35.99,-.898,95],[35.904,-.877,96],[35.818,-.854,97],[35.732,-.83,98],[35.646,-.806,99],[35.56,-.78,100],[35.524,-.754,101],[35.488,-.728,102],[35.452,-.701,103],[35.416,-.674,104],[35.38,-.647,105],[35.344,-.621,106],[35.308,-.594,107],[35.272,-.568,108],[35.236,-.542,109],[35.2,-.515,110],[35.169,-.487,111],[35.137,-.457,112],[35.106,-.427,113],[35.074,-.395,114],[35.043,-.36,115],[35.012,-.323,116],[34.98,-.286,117],[34.949,-.248,118],[34.917,-.207,119],[34.886,-.166,120],[34.855,-.122,121],[34.823,-.079,122],[34.792,-.033,123],[34.76,.012,124],[34.729,.06,125],[34.698,.108,126],[34.666,.157,127],[34.635,.205,128],[34.603,.254,129],[34.572,.304,130],[34.541,.355,131],[34.509,.405,132],[34.478,.455,133],[34.446,.505,134],[34.415,.554,135],[34.384,.603,136],[34.352,.651,137],[34.321,.698,138],[34.289,.741,139],[34.258,.781,140],[34.227,.823,141],[34.195,.864,142],[34.164,.902,143],[34.132,.939,144],[34.101,.975,145],[34.07,1.012,146],[34.038,1.049,147],[34.007,1.088,148],[33.975,1.127,149],[33.944,1.166,150],[33.913,1.205,151],[33.881,1.245,152],[33.85,1.286,153],[33.818,1.326,154],[33.787,1.366,155],[33.756,1.405,156],[33.724,1.445,157],[33.693,1.484,158],[33.661,1.524,159],[33.63,1.563,160],[33.63,1.602,161],[33.63,1.641,162],[33.63,1.68,163],[33.63,1.719,164],[33.63,1.758,165],[33.63,1.797,166],[33.63,1.836,167]],[[-131.724,11.7,-59.989],[-130.69,11.708,-60.096],[-129.67,11.716,-60.205],[-128.657,11.724,-60.291],[-127.648,11.731,-60.468],[-126.611,11.738,-60.674],[-125.588,11.744,-60.879],[-124.566,11.751,-61.061],[-123.553,11.758,-61.241],[-122.551,11.764,-61.421],[-121.55,11.77,-61.624],[-120.549,11.777,-61.804],[-119.547,11.783,-61.985],[-118.543,11.79,-62.167],[-117.539,11.795,-62.374],[-116.537,11.801,-62.579],[-115.536,11.807,-62.763],[-114.534,11.814,-62.947],[-113.533,11.819,-63.155],[-112.534,11.825,-63.363],[-111.536,11.831,-63.548],[-110.534,11.836,-63.735],[-109.533,11.842,-63.923],[-108.534,11.848,-64.134],[-107.535,11.853,-64.321],[-106.534,11.859,-64.51],[-105.53,11.864,-64.699],[-104.526,11.87,-64.913],[-103.525,11.875,-65.111],[-102.524,11.88,-65.301],[-101.521,11.886,-65.492],[-100.518,11.89,-65.707],[-99.518,11.895,-65.922],[-98.519,11.9,-66.114],[-97.518,11.905,-66.305],[-96.518,11.91,-66.514],[-95.52,11.914,-66.729],[-94.522,11.919,-66.921],[-93.522,11.924,-67.114],[-92.52,11.929,-67.307],[-91.519,11.933,-67.523],[-90.519,11.938,-67.72],[-89.519,11.942,-67.912],[-88.517,11.947,-68.106],[-87.514,11.95,-68.323],[-86.515,11.954,-68.539],[-85.516,11.959,-68.731],[-84.516,11.963,-68.924],[-83.516,11.967,-69.136],[-82.517,11.97,-69.351],[-81.518,11.974,-69.543],[-80.519,11.978,-69.735],[-79.519,11.982,-69.926],[-78.519,11.985,-70.141],[-77.52,11.989,-70.353],[-76.521,11.992,-70.543],[-75.521,11.996,-70.732],[-74.522,11.999,-70.946],[-73.523,12.002,-71.158],[-72.524,12.005,-71.347],[-71.525,12.009,-71.534],[-70.526,12.012,-71.724],[-69.528,12.014,-71.934],[-68.529,12.017,-72.144],[-67.531,12.02,-72.329],[-66.532,12.023,-72.514],[-65.534,12.026,-72.722],[-64.536,12.028,-72.929],[-63.538,12.031,-73.111],[-62.54,12.033,-73.293],[-61.542,12.036,-73.474],[-60.544,12.038,-73.678],[-59.543,12.04,-73.881],[-58.542,12.043,-74.06],[-57.544,12.045,-74.237],[-56.546,12.047,-74.437],[-55.548,12.049,-74.636],[-54.549,12.051,-74.835],[-53.55,12.053,-75.008],[-52.556,12.055,-75.18],[-51.562,12.056,-75.374],[-50.564,12.058,-75.568],[-49.566,12.06,-75.748],[-48.569,12.061,-75.916],[-47.573,12.063,-76.082],[-46.577,12.064,-76.27],[-45.579,12.066,-76.458],[-44.579,12.067,-76.624],[-43.582,12.069,-76.786],[-42.585,12.07,-76.959],[-41.589,12.071,-77.141],[-40.59,12.072,-77.322],[-39.588,12.073,-77.484],[-38.591,12.075,-77.638],[-37.597,12.076,-77.811],[-36.601,12.076,-77.986],[-35.603,12.077,-78.16],[-34.601,12.078,-78.324],[-33.604,12.079,-78.471],[-32.613,12.08,-78.634],[-31.619,12.08,-78.8],[-30.622,12.081,-78.966],[-29.621,12.081,-79.13],[-28.625,12.082,-79.268],[-27.634,12.083,-79.412],[-26.642,12.083,-79.57],[-25.646,12.083,-79.727],[-24.647,12.084,-79.882],[-23.647,12.084,-80.012],[-22.652,12.085,-80.14],[-21.66,12.085,-80.288],[-20.664,12.085,-80.435],[-19.666,12.086,-80.581],[-18.664,12.086,-80.725],[-17.669,12.086,-80.843],[-16.679,12.086,-80.981],[-15.686,12.086,-81.118],[-14.691,12.086,-81.254],[-13.691,12.086,-81.388],[-12.693,12.087,-81.497],[-11.701,12.087,-81.605],[-10.708,12.087,-81.734],[-9.712,12.087,-81.862],[-8.712,12.087,-81.99],[-7.71,12.087,-82.106],[-6.711,12.087,-82.208],[-5.714,12.087,-82.329],[-4.714,12.087,-82.449],[-3.71,12.087,-82.568],[-2.705,12.087,-82.684],[-1.704,12.087,-82.798],[-.705,12.087,-82.922],[.295,12.087,-83.058],[1.296,12.087,-83.195],[2.298,12.087,-83.311],[3.299,12.087,-83.428],[4.301,12.087,-83.547],[5.303,12.087,-83.668],[6.305,12.087,-83.785],[7.31,12.087,-83.914],[8.317,12.087,-84.034],[9.324,12.087,-84.188],[10.332,12.087,-84.322],[11.34,12.087,-84.459],[12.35,12.087,-84.6],[13.358,12.087,-84.75],[14.365,12.087,-84.894],[15.375,12.087,-85.047],[16.385,12.087,-85.204],[17.396,12.087,-85.376],[18.408,12.087,-85.541],[19.418,12.087,-85.719],[20.429,12.087,-85.89],[21.439,12.087,-86.075],[22.45,12.087,-86.269],[23.462,12.087,-86.46],[24.475,12.087,-86.647],[25.487,12.087,-86.852],[26.498,12.087,-87.055],[27.514,12.087,-87.278],[28.532,12.087,-87.499],[29.549,12.087,-87.732],[30.566,12.087,-87.95],[31.582,12.087,-88.207],[32.598,12.087,-88.459],[33.615,12.087,-88.729],[34.635,12.087,-88.995],[35.655,12.086,-89.278],[36.67,12.087,-89.554],[37.682,12.086,-89.852],[38.696,12.086,-90.148],[39.714,12.086,-90.469],[40.733,12.086,-90.788],[41.75,12.086,-91.104],[42.763,12.087,-91.415],[43.777,12.087,-91.757],[44.793,12.086,-92.113],[45.809,12.086,-92.477],[46.825,12.086,-92.834],[47.838,12.087,-93.188],[48.85,12.086,-93.573],[49.864,12.086,-93.961],[50.877,12.086,-94.346],[51.892,12.087,-94.73],[52.906,12.087,-95.122],[53.918,12.087,-95.534],[54.932,12.087,-95.965],[55.944,12.087,-96.375],[56.957,12.087,-96.813],[57.972,12.087,-97.244],[58.983,12.087,-97.704],[59.995,12.087,-98.143],[61.006,12.087,-98.585],[62.017,12.087,-99.043],[63.029,12.087,-99.529],[64.038,12.087,-99.992],[65.049,12.087,-100.48],[66.06,12.087,-100.951],[67.068,12.087,-101.453],[68.076,12.087,-101.953],[69.086,12.087,-102.448],[70.095,12.087,-102.94],[71.104,12.087,-103.46],[72.112,12.087,-103.961],[73.121,12.087,-104.491],[74.133,12.087,-105.007],[75.143,12.086,-105.549],[76.152,12.086,-106.076],[77.162,12.085,-106.633],[78.17,12.084,-107.169],[79.177,12.082,-107.741],[80.183,12.08,-108.285],[81.188,12.077,-108.864],[82.193,12.074,-109.418],[83.198,12.07,-109.987],[84.202,12.067,-110.55],[85.207,12.061,-111.116],[86.212,12.056,-111.687],[87.218,12.05,-112.263],[88.224,12.043,-112.845],[89.231,12.034,-113.43],[90.237,12.026,-114.021],[91.243,12.016,-114.616],[92.249,12.006,-115.215],[93.256,11.994,-115.82],[94.264,11.981,-116.43],[95.269,11.968,-117.026],[96.275,11.953,-117.647],[97.283,11.937,-118.26],[98.288,11.92,-118.891],[99.296,11.902,-119.531],[100.305,11.884,-120.144],[101.31,11.864,-120.796],[102.318,11.842,-121.442],[103.325,11.82,-122.074],[104.332,11.796,-122.747],[105.34,11.771,-123.396],[106.347,11.746,-124.049],[107.356,11.718,-124.738],[108.364,11.69,-125.409],[109.371,11.66,-126.087],[110.38,11.629,-126.775],[111.389,11.596,-127.472],[112.399,11.562,-128.177],[113.409,11.528,-128.891],[114.416,11.493,-129.587],[115.424,11.455,-130.312],[116.436,11.416,-131.057],[117.447,11.375,-131.809],[118.458,11.334,-132.538],[119.469,11.293,-133.278],[120.478,11.25,-134.043],[121.488,11.203,-134.838],[122.499,11.157,-135.621],[123.51,11.109,-136.408],[124.519,11.06,-137.206],[125.527,11.009,-138.015],[126.534,10.958,-138.839],[127.545,10.906,-139.662],[128.556,10.853,-140.48],[129.567,10.799,-141.309],[130.578,10.742,-142.153],[131.59,10.685,-143.013],[132.604,10.627,-143.891],[133.62,10.569,-144.785],[134.635,10.507,-145.693],[135.648,10.444,-146.616],[136.659,10.379,-147.555],[137.67,10.313,-148.512],[138.681,10.247,-149.483],[139.692,10.181,-150.451],[140.699,10.116,-151.411],[141.707,10.047,-152.387],[142.716,9.978,-153.382],[143.726,9.907,-154.396],[144.736,9.838,-155.405],[145.746,9.769,-156.408],[146.756,9.697,-157.449],[147.765,9.622,-158.532],[148.776,9.549,-159.596],[149.786,9.475,-160.672],[150.797,9.4,-161.767],[151.806,9.328,-162.853],[152.814,9.253,-163.987],[153.823,9.177,-165.115],[154.833,9.102,-166.239],[155.843,9.026,-167.413],[156.851,8.952,-168.578],[157.859,8.878,-169.752],[158.869,8.801,-170.959],[159.877,8.726,-172.163],[160.886,8.651,-173.389],[161.895,8.577,-174.615],[162.902,8.504,-175.873],[163.91,8.431,-177.135],[164.918,8.359,-178.396],[165.927,8.286,-179.709],[166.935,8.216,-181.012],[167.942,8.148,-182.307],[168.949,8.079,-183.65],[169.956,8.011,-184.995],[170.963,7.944,-186.369],[171.97,7.88,-187.749],[172.976,7.818,-189.109],[173.983,7.756,-190.495],[174.989,7.695,-191.92],[175.996,7.637,-193.347],[177.004,7.582,-194.776],[178.014,7.528,-196.227],[179.022,7.475,-197.701],[180.03,7.426,-199.196],[181.038,7.38,-200.726],[182.047,7.336,-202.282],[183.055,7.294,-203.867],[184.062,7.254,-205.451],[185.068,7.216,-207.035],[186.074,7.18,-208.656],[187.08,7.146,-210.312],[188.086,7.113,-211.951],[189.093,7.081,-213.622],[190.099,7.052,-215.281],[191.105,7.025,-216.987],[192.111,7.004,-218.723],[193.117,6.986,-220.487],[194.106,6.971,-222.193],[195.065,6.958,-223.924],[196.022,6.948,-225.67],[196.926,6.939,-227.36],[197.9,6.932,-229.154],[198.864,6.937,-230.037],[199.812,6.943,-230.879],[200.734,6.949,-231.762]],[[-131.312,11.776,-56.363],[-130.227,11.783,-56.476],[-129.175,11.792,-56.589],[-128.145,11.801,-56.677],[-127.121,11.808,-56.857],[-126.029,11.815,-57.071],[-124.972,11.821,-57.281],[-123.916,11.828,-57.469],[-122.883,11.835,-57.653],[-121.88,11.842,-57.833],[-120.877,11.848,-58.037],[-119.874,11.854,-58.217],[-118.87,11.861,-58.399],[-117.859,11.867,-58.582],[-116.848,11.873,-58.79],[-115.845,11.879,-58.996],[-114.841,11.885,-59.179],[-113.838,11.891,-59.364],[-112.834,11.897,-59.572],[-111.838,11.902,-59.78],[-110.841,11.908,-59.965],[-109.838,11.914,-60.152],[-108.835,11.92,-60.34],[-107.837,11.925,-60.551],[-106.839,11.931,-60.738],[-105.836,11.936,-60.927],[-104.826,11.942,-61.118],[-103.816,11.947,-61.333],[-102.814,11.952,-61.531],[-101.811,11.958,-61.721],[-100.804,11.963,-61.913],[-99.797,11.968,-62.129],[-98.798,11.973,-62.344],[-97.799,11.978,-62.535],[-96.797,11.983,-62.727],[-95.796,11.987,-62.936],[-94.801,11.992,-63.151],[-93.807,11.997,-63.342],[-92.806,12.002,-63.535],[-91.803,12.006,-63.728],[-90.8,12.011,-63.945],[-89.8,12.015,-64.141],[-88.8,12.019,-64.334],[-87.794,12.024,-64.528],[-86.788,12.028,-64.746],[-85.789,12.032,-64.962],[-84.791,12.036,-65.154],[-83.792,12.04,-65.346],[-82.793,12.044,-65.558],[-81.795,12.048,-65.774],[-80.797,12.052,-65.965],[-79.799,12.056,-66.156],[-78.799,12.059,-66.348],[-77.8,12.063,-66.562],[-76.802,12.066,-66.774],[-75.804,12.07,-66.964],[-74.806,12.073,-67.153],[-73.807,12.076,-67.366],[-72.809,12.079,-67.579],[-71.812,12.083,-67.767],[-70.815,12.086,-67.954],[-69.818,12.089,-68.143],[-68.821,12.092,-68.353],[-67.825,12.095,-68.563],[-66.828,12.098,-68.747],[-65.833,12.101,-68.932],[-64.838,12.103,-69.139],[-63.842,12.105,-69.345],[-62.847,12.108,-69.527],[-61.851,12.111,-69.708],[-60.856,12.113,-69.889],[-59.861,12.116,-70.092],[-58.858,12.118,-70.296],[-57.856,12.12,-70.475],[-56.861,12.122,-70.652],[-55.867,12.125,-70.851],[-54.873,12.126,-71.05],[-53.875,12.128,-71.248],[-52.878,12.13,-71.421],[-51.892,12.132,-71.591],[-50.906,12.134,-71.784],[-49.912,12.135,-71.977],[-48.918,12.137,-72.156],[-47.924,12.139,-72.323],[-46.935,12.14,-72.488],[-45.945,12.142,-72.676],[-44.949,12.143,-72.863],[-43.95,12.145,-73.029],[-42.956,12.146,-73.19],[-41.965,12.147,-73.362],[-40.974,12.149,-73.543],[-39.976,12.15,-73.724],[-38.972,12.151,-73.886],[-37.98,12.152,-74.04],[-36.995,12.153,-74.211],[-36.005,12.154,-74.385],[-35.008,12.155,-74.558],[-34.004,12.155,-74.723],[-33.012,12.156,-74.869],[-32.034,12.157,-75.03],[-31.048,12.158,-75.195],[-30.055,12.158,-75.36],[-29.055,12.159,-75.524],[-28.064,12.16,-75.662],[-27.088,12.16,-75.804],[-26.106,12.161,-75.96],[-25.116,12.161,-76.115],[-24.12,12.161,-76.27],[-23.118,12.162,-76.4],[-22.132,12.162,-76.527],[-21.151,12.163,-76.674],[-20.162,12.163,-76.82],[-19.166,12.163,-76.965],[-18.162,12.163,-77.109],[-17.173,12.164,-77.227],[-16.199,12.164,-77.363],[-15.217,12.164,-77.499],[-14.228,12.164,-77.633],[-13.229,12.164,-77.767],[-12.234,12.164,-77.876],[-11.254,12.164,-77.982],[-10.271,12.164,-78.11],[-9.28,12.164,-78.238],[-8.282,12.164,-78.365],[-7.277,12.164,-78.482],[-6.28,12.164,-78.583],[-5.287,12.164,-78.705],[-4.286,12.165,-78.825],[-3.276,12.165,-78.944],[-2.265,12.164,-79.061],[-1.262,12.164,-79.175],[-.264,12.165,-79.299],[.737,12.164,-79.434],[1.738,12.164,-79.572],[2.744,12.164,-79.688],[3.747,12.164,-79.805],[4.751,12.164,-79.925],[5.755,12.164,-80.046],[6.761,12.165,-80.164],[7.775,12.165,-80.294],[8.792,12.164,-80.415],[9.809,12.164,-80.571],[10.828,12.164,-80.706],[11.848,12.165,-80.845],[12.874,12.165,-80.988],[13.893,12.165,-81.14],[14.911,12.165,-81.285],[15.936,12.165,-81.44],[16.961,12.165,-81.6],[17.99,12.164,-81.775],[19.018,12.165,-81.942],[20.044,12.164,-82.123],[21.07,12.164,-82.297],[22.095,12.164,-82.485],[23.123,12.164,-82.682],[24.154,12.164,-82.876],[25.186,12.164,-83.067],[26.215,12.164,-83.276],[27.244,12.164,-83.482],[28.282,12.164,-83.709],[29.327,12.164,-83.936],[30.37,12.164,-84.176],[31.412,12.165,-84.399],[32.452,12.164,-84.662],[33.492,12.164,-84.92],[34.535,12.164,-85.197],[35.586,12.164,-85.471],[36.635,12.164,-85.762],[37.672,12.164,-86.044],[38.703,12.164,-86.347],[39.738,12.164,-86.65],[40.783,12.164,-86.978],[41.829,12.164,-87.306],[42.871,12.164,-87.631],[43.905,12.164,-87.948],[44.94,12.164,-88.297],[45.979,12.164,-88.661],[47.018,12.164,-89.033],[48.058,12.164,-89.399],[49.092,12.164,-89.76],[50.121,12.164,-90.152],[51.156,12.164,-90.547],[52.189,12.164,-90.94],[53.227,12.164,-91.333],[54.261,12.164,-91.732],[55.292,12.164,-92.152],[56.326,12.164,-92.591],[57.356,12.164,-93.01],[58.39,12.164,-93.456],[59.427,12.164,-93.896],[60.454,12.164,-94.363],[61.483,12.164,-94.81],[62.511,12.164,-95.26],[63.539,12.165,-95.726],[64.567,12.164,-96.22],[65.592,12.164,-96.689],[66.619,12.164,-97.185],[67.647,12.165,-97.664],[68.666,12.164,-98.171],[69.686,12.164,-98.677],[70.709,12.164,-99.18],[71.733,12.165,-99.678],[72.756,12.164,-100.205],[73.775,12.164,-100.712],[74.798,12.164,-101.249],[75.827,12.164,-101.775],[76.852,12.164,-102.324],[77.876,12.163,-102.859],[78.9,12.162,-103.424],[79.919,12.161,-103.966],[80.937,12.159,-104.543],[81.952,12.158,-105.093],[82.966,12.155,-105.676],[83.978,12.152,-106.234],[84.99,12.148,-106.807],[86.001,12.144,-107.374],[87.013,12.139,-107.944],[88.024,12.134,-108.519],[89.039,12.127,-109.1],[90.054,12.12,-109.687],[91.073,12.112,-110.279],[92.087,12.103,-110.875],[93.102,12.094,-111.475],[94.118,12.083,-112.079],[95.135,12.071,-112.69],[96.154,12.059,-113.308],[97.168,12.045,-113.909],[98.183,12.03,-114.535],[99.202,12.015,-115.156],[100.215,11.998,-115.791],[101.235,11.98,-116.438],[102.256,11.962,-117.06],[103.27,11.941,-117.716],[104.289,11.92,-118.37],[105.306,11.898,-119.009],[106.325,11.873,-119.69],[107.345,11.849,-120.346],[108.361,11.824,-121.006],[109.385,11.796,-121.704],[110.406,11.768,-122.384],[111.422,11.738,-123.068],[112.445,11.707,-123.765],[113.468,11.674,-124.472],[114.493,11.64,-125.187],[115.516,11.606,-125.911],[116.534,11.571,-126.614],[117.555,11.534,-127.349],[118.583,11.494,-128.105],[119.611,11.453,-128.87],[120.638,11.412,-129.611],[121.666,11.371,-130.363],[122.689,11.328,-131.139],[123.713,11.282,-131.945],[124.741,11.235,-132.74],[125.769,11.187,-133.541],[126.793,11.138,-134.35],[127.81,11.088,-135.168],[128.83,11.037,-136.001],[129.855,10.985,-136.837],[130.882,10.932,-137.668],[131.91,10.878,-138.51],[132.938,10.821,-139.369],[133.968,10.764,-140.245],[135.005,10.705,-141.141],[136.044,10.647,-142.056],[137.081,10.584,-142.984],[138.113,10.521,-143.924],[139.141,10.457,-144.879],[140.169,10.392,-145.851],[141.197,10.325,-146.838],[142.222,10.259,-147.82],[143.241,10.194,-148.792],[144.26,10.126,-149.778],[145.283,10.056,-150.788],[146.308,9.986,-151.816],[147.332,9.916,-152.84],[148.359,9.848,-153.859],[149.382,9.776,-154.914],[150.406,9.701,-156.012],[151.432,9.627,-157.093],[152.459,9.553,-158.185],[153.486,9.478,-159.299],[154.507,9.406,-160.399],[155.527,9.331,-161.546],[156.551,9.256,-162.69],[157.575,9.181,-163.83],[158.599,9.105,-165.02],[159.621,9.031,-166.2],[160.641,8.956,-167.389],[161.666,8.88,-168.614],[162.686,8.805,-169.832],[163.706,8.729,-171.072],[164.73,8.655,-172.316],[165.748,8.582,-173.588],[166.767,8.51,-174.863],[167.788,8.437,-176.141],[168.809,8.364,-177.47],[169.83,8.294,-178.789],[170.847,8.226,-180.097],[171.864,8.157,-181.454],[172.882,8.089,-182.812],[173.898,8.022,-184.201],[174.917,7.958,-185.595],[175.933,7.896,-186.969],[176.948,7.835,-188.367],[177.964,7.774,-189.806],[178.981,7.715,-191.247],[180.003,7.66,-192.694],[181.026,7.605,-194.167],[182.047,7.552,-195.659],[183.066,7.501,-197.17],[184.086,7.453,-198.718],[185.108,7.407,-200.295],[186.129,7.362,-201.899],[187.147,7.32,-203.5],[188.163,7.282,-205.099],[189.177,7.245,-206.734],[190.192,7.211,-208.404],[191.208,7.18,-210.058],[192.223,7.151,-211.745],[193.239,7.126,-213.42],[194.254,7.103,-215.142],[195.269,7.082,-216.893],[196.284,7.063,-218.673],[197.256,7.049,-220.349],[198.153,7.037,-221.98],[199.046,7.026,-223.626],[199.808,7.017,-225.119],[200.742,7.01,-226.864],[201.652,7.007,-227.682],[202.522,6.999,-228.434]],[[-130.9,11.705,-52.736],[-129.764,11.712,-52.856],[-128.681,11.718,-52.972],[-127.632,11.723,-53.063],[-126.594,11.729,-53.245],[-125.447,11.737,-53.468],[-124.356,11.745,-53.684],[-123.267,11.751,-53.877],[-122.214,11.758,-54.065],[-121.209,11.764,-54.245],[-120.204,11.771,-54.449],[-119.199,11.777,-54.63],[-118.193,11.783,-54.812],[-117.176,11.789,-54.997],[-116.158,11.796,-55.206],[-115.153,11.802,-55.412],[-114.147,11.808,-55.596],[-113.141,11.814,-55.781],[-112.135,11.82,-55.99],[-111.141,11.826,-56.197],[-110.147,11.831,-56.382],[-109.142,11.837,-56.569],[-108.136,11.842,-56.758],[-107.14,11.848,-56.968],[-106.143,11.854,-57.155],[-105.138,11.859,-57.344],[-104.122,11.864,-57.536],[-103.107,11.87,-57.752],[-102.103,11.875,-57.95],[-101.099,11.88,-58.141],[-100.088,11.885,-58.334],[-99.076,11.891,-58.551],[-98.077,11.896,-58.766],[-97.078,11.901,-58.957],[-96.076,11.905,-59.149],[-95.074,11.91,-59.358],[-94.083,11.915,-59.572],[-93.092,11.92,-59.763],[-92.091,11.924,-59.955],[-91.086,11.929,-60.149],[-90.082,11.933,-60.366],[-89.081,11.938,-60.563],[-88.081,11.942,-60.755],[-87.071,11.946,-60.95],[-86.061,11.951,-61.169],[-85.064,11.955,-61.385],[-84.067,11.959,-61.576],[-83.068,11.963,-61.769],[-82.07,11.967,-61.981],[-81.073,11.971,-62.196],[-80.076,11.975,-62.387],[-79.078,11.978,-62.578],[-78.079,11.982,-62.769],[-77.08,11.985,-62.984],[-76.084,11.989,-63.195],[-75.087,11.992,-63.385],[-74.09,11.996,-63.574],[-73.093,11.999,-63.787],[-72.096,12.003,-63.999],[-71.099,12.006,-64.187],[-70.104,12.009,-64.374],[-69.109,12.011,-64.563],[-68.115,12.015,-64.772],[-67.12,12.018,-64.981],[-66.126,12.02,-65.166],[-65.134,12.023,-65.349],[-64.141,12.026,-65.556],[-63.148,12.029,-65.762],[-62.155,12.031,-65.943],[-61.162,12.033,-66.124],[-60.17,12.036,-66.304],[-59.178,12.038,-66.506],[-58.174,12.041,-66.71],[-57.17,12.043,-66.89],[-56.179,12.045,-67.066],[-55.188,12.047,-67.265],[-54.197,12.049,-67.463],[-53.201,12.051,-67.66],[-52.205,12.053,-67.833],[-51.227,12.055,-68.002],[-50.25,12.057,-68.193],[-49.26,12.059,-68.385],[-48.269,12.06,-68.564],[-47.279,12.062,-68.73],[-46.296,12.063,-68.894],[-45.313,12.065,-69.081],[-44.318,12.066,-69.268],[-43.321,12.067,-69.433],[-42.331,12.068,-69.594],[-41.345,12.07,-69.765],[-40.359,12.071,-69.945],[-39.362,12.072,-70.126],[-38.357,12.073,-70.288],[-37.369,12.074,-70.441],[-36.392,12.075,-70.612],[-35.409,12.076,-70.784],[-34.414,12.077,-70.957],[-33.407,12.078,-71.123],[-32.421,12.079,-71.268],[-31.454,12.08,-71.426],[-30.478,12.08,-71.59],[-29.489,12.081,-71.754],[-28.489,12.082,-71.918],[-27.503,12.082,-72.055],[-26.541,12.083,-72.195],[-25.57,12.083,-72.349],[-24.587,12.084,-72.504],[-23.592,12.084,-72.658],[-22.589,12.085,-72.789],[-21.611,12.085,-72.914],[-20.641,12.085,-73.059],[-19.659,12.085,-73.205],[-18.666,12.086,-73.35],[-17.659,12.086,-73.494],[-16.677,12.086,-73.611],[-15.719,12.086,-73.745],[-14.748,12.087,-73.879],[-13.765,12.087,-74.013],[-12.768,12.087,-74.146],[-11.776,12.087,-74.255],[-10.807,12.087,-74.359],[-9.834,12.087,-74.486],[-8.849,12.087,-74.613],[-7.852,12.087,-74.741],[-6.844,12.087,-74.858],[-5.848,12.087,-74.959],[-4.859,12.087,-75.08],[-3.858,12.087,-75.2],[-2.842,12.087,-75.319],[-1.824,12.087,-75.437],[-.819,12.087,-75.552],[.178,12.087,-75.675],[1.179,12.087,-75.811],[2.181,12.088,-75.948],[3.189,12.088,-76.065],[4.194,12.087,-76.183],[5.201,12.087,-76.303],[6.208,12.087,-76.424],[7.217,12.087,-76.542],[8.239,12.087,-76.674],[9.266,12.087,-76.796],[10.294,12.087,-76.953],[11.324,12.087,-77.09],[12.356,12.087,-77.23],[13.397,12.087,-77.376],[14.429,12.087,-77.529],[15.457,12.087,-77.676],[16.497,12.087,-77.833],[17.537,12.087,-77.995],[18.583,12.087,-78.173],[19.629,12.087,-78.343],[20.669,12.087,-78.527],[21.711,12.087,-78.703],[22.751,12.087,-78.894],[23.795,12.088,-79.094],[24.845,12.087,-79.292],[25.897,12.087,-79.487],[26.943,12.087,-79.699],[27.989,12.087,-79.909],[29.051,12.087,-80.141],[30.122,12.087,-80.374],[31.191,12.087,-80.619],[32.258,12.087,-80.849],[33.323,12.087,-81.118],[34.387,12.087,-81.382],[35.456,12.088,-81.665],[36.536,12.087,-81.946],[37.614,12.088,-82.245],[38.673,12.087,-82.534],[39.723,12.088,-82.843],[40.78,12.088,-83.152],[41.851,12.088,-83.488],[42.926,12.088,-83.825],[43.993,12.088,-84.157],[45.046,12.087,-84.481],[46.103,12.087,-84.838],[47.165,12.088,-85.209],[48.228,12.088,-85.589],[49.292,12.088,-85.964],[50.346,12.088,-86.332],[51.393,12.088,-86.73],[52.448,12.088,-87.134],[53.501,12.088,-87.534],[54.561,12.088,-87.936],[55.616,12.087,-88.343],[56.666,12.087,-88.771],[57.72,12.088,-89.218],[58.769,12.087,-89.644],[59.822,12.087,-90.099],[60.881,12.087,-90.549],[61.925,12.088,-91.023],[62.971,12.087,-91.477],[64.016,12.087,-91.935],[65.06,12.087,-92.408],[66.106,12.087,-92.91],[67.145,12.087,-93.387],[68.188,12.087,-93.89],[69.233,12.087,-94.377],[70.264,12.087,-94.89],[71.296,12.087,-95.401],[72.333,12.087,-95.911],[73.371,12.087,-96.416],[74.408,12.087,-96.95],[75.438,12.087,-97.462],[76.475,12.087,-98.007],[77.521,12.087,-98.542],[78.561,12.086,-99.099],[79.6,12.086,-99.641],[80.638,12.085,-100.214],[81.669,12.084,-100.763],[82.698,12.082,-101.346],[83.722,12.08,-101.901],[84.743,12.078,-102.488],[85.763,12.075,-103.05],[86.782,12.071,-103.628],[87.8,12.067,-104.198],[88.819,12.062,-104.772],[89.837,12.057,-105.351],[90.861,12.05,-105.937],[91.885,12.043,-106.529],[92.914,12.035,-107.127],[93.937,12.026,-107.729],[94.961,12.011,-108.334],[95.987,12,-108.944],[97.013,11.989,-109.561],[98.045,11.978,-110.186],[99.067,11.965,-110.791],[100.09,11.95,-111.423],[101.121,11.936,-112.051],[102.142,11.92,-112.691],[103.174,11.904,-113.346],[104.208,11.884,-113.975],[105.229,11.865,-114.637],[106.26,11.843,-115.298],[107.288,11.821,-115.943],[108.318,11.797,-116.632],[109.35,11.773,-117.296],[110.376,11.747,-117.962],[111.413,11.72,-118.67],[112.447,11.691,-119.358],[113.473,11.662,-120.048],[114.509,11.63,-120.755],[115.547,11.598,-121.471],[116.586,11.564,-122.197],[117.623,11.529,-122.931],[118.652,11.494,-123.642],[119.686,11.457,-124.385],[120.731,11.418,-125.154],[121.775,11.377,-125.931],[122.818,11.336,-126.684],[123.863,11.294,-127.448],[124.9,11.251,-128.235],[125.938,11.206,-129.052],[126.983,11.159,-129.86],[128.029,11.11,-130.674],[129.066,11.062,-131.494],[130.094,11.012,-132.32],[131.125,10.962,-133.163],[132.166,10.91,-134.011],[133.209,10.857,-134.856],[134.253,10.801,-135.712],[135.298,10.745,-136.584],[136.346,10.687,-137.476],[137.405,10.629,-138.391],[138.468,10.57,-139.327],[139.527,10.507,-140.275],[140.578,10.444,-141.232],[141.622,10.38,-142.202],[142.667,10.315,-143.19],[143.712,10.248,-144.193],[144.752,10.183,-145.19],[145.783,10.118,-146.172],[146.812,10.05,-147.17],[147.851,9.981,-148.193],[148.89,9.91,-149.236],[149.929,9.841,-150.275],[150.971,9.772,-151.31],[152.009,9.699,-152.38],[153.047,9.626,-153.493],[154.089,9.552,-154.59],[155.131,9.477,-155.699],[156.174,9.403,-156.83],[157.209,9.33,-157.944],[158.24,9.256,-159.104],[159.279,9.18,-160.265],[160.317,9.105,-161.421],[161.355,9.029,-162.628],[162.39,8.955,-163.823],[163.423,8.88,-165.025],[164.462,8.804,-166.268],[165.494,8.728,-167.5],[166.527,8.654,-168.756],[167.565,8.579,-170.017],[168.594,8.506,-171.302],[169.624,8.434,-172.592],[170.658,8.361,-173.885],[171.692,8.288,-175.231],[172.725,8.218,-176.566],[173.752,8.15,-177.887],[174.779,8.081,-179.257],[175.807,8.013,-180.63],[176.834,7.947,-182.032],[177.863,7.882,-183.441],[178.889,7.82,-184.828],[179.914,7.758,-186.24],[180.94,7.697,-187.692],[181.967,7.639,-189.147],[183.001,7.583,-190.613],[184.039,7.528,-192.106],[185.072,7.475,-193.617],[186.102,7.424,-195.144],[187.134,7.376,-196.71],[188.17,7.329,-198.308],[189.202,7.285,-199.93],[190.232,7.243,-201.549],[191.257,7.204,-203.163],[192.28,7.168,-204.812],[193.304,7.135,-206.496],[194.329,7.103,-208.166],[195.354,7.075,-209.868],[196.378,7.05,-211.558],[197.403,7.027,-213.296],[198.427,7.007,-215.063],[199.452,6.989,-216.859],[200.406,6.975,-218.505],[201.242,6.962,-220.035],[202.07,6.951,-221.583]],[[-132.271,11.716,-69.821],[-131.296,11.721,-69.903],[-130.318,11.727,-69.995],[-129.338,11.732,-70.091],[-128.351,11.738,-70.283],[-127.386,11.745,-70.452],[-126.41,11.751,-70.624],[-125.435,11.757,-70.818],[-124.449,11.764,-71.016],[-123.451,11.77,-71.192],[-122.452,11.776,-71.369],[-121.454,11.782,-71.551],[-120.455,11.789,-71.753],[-119.458,11.795,-71.955],[-118.46,11.801,-72.134],[-117.461,11.807,-72.314],[-116.462,11.813,-72.519],[-115.464,11.819,-72.724],[-114.465,11.825,-72.916],[-113.466,11.83,-73.099],[-112.466,11.836,-73.282],[-111.466,11.842,-73.49],[-110.469,11.848,-73.697],[-109.471,11.853,-73.882],[-108.473,11.858,-74.067],[-107.474,11.864,-74.266],[-106.475,11.869,-74.477],[-105.476,11.875,-74.683],[-104.478,11.88,-74.871],[-103.478,11.885,-75.059],[-102.478,11.89,-75.272],[-101.478,11.895,-75.485],[-100.478,11.9,-75.675],[-99.479,11.905,-75.865],[-98.479,11.91,-76.06],[-97.48,11.915,-76.274],[-96.481,11.919,-76.478],[-95.481,11.924,-76.669],[-94.483,11.928,-76.86],[-93.484,11.933,-77.076],[-92.483,11.938,-77.292],[-91.481,11.942,-77.484],[-90.482,11.946,-77.676],[-89.482,11.95,-77.88],[-88.482,11.955,-78.096],[-87.482,11.959,-78.289],[-86.482,11.962,-78.481],[-85.483,11.966,-78.673],[-84.484,11.97,-78.889],[-83.484,11.974,-79.104],[-82.484,11.978,-79.296],[-81.484,11.981,-79.488],[-80.483,11.985,-79.703],[-79.48,11.989,-79.919],[-78.476,11.992,-80.111],[-77.476,11.996,-80.302],[-76.475,11.999,-80.494],[-75.473,12.002,-80.708],[-74.472,12.005,-80.899],[-73.471,12.008,-81.088],[-72.473,12.011,-81.277],[-71.475,12.014,-81.489],[-70.474,12.017,-81.697],[-69.472,12.02,-81.885],[-68.472,12.023,-82.072],[-67.471,12.026,-82.282],[-66.467,12.028,-82.493],[-65.463,12.031,-82.679],[-64.462,12.033,-82.864],[-63.46,12.036,-83.053],[-62.456,12.038,-83.261],[-61.453,12.04,-83.444],[-60.451,12.042,-83.626],[-59.452,12.044,-83.807],[-58.452,12.047,-84.011],[-57.45,12.049,-84.199],[-56.448,12.051,-84.378],[-55.448,12.052,-84.556],[-54.447,12.054,-84.756],[-53.444,12.056,-84.956],[-52.44,12.058,-85.131],[-51.438,12.059,-85.305],[-50.435,12.061,-85.493],[-49.43,12.063,-85.689],[-48.424,12.064,-85.86],[-47.422,12.066,-86.03],[-46.42,12.067,-86.198],[-45.419,12.068,-86.389],[-44.416,12.069,-86.556],[-43.413,12.071,-86.721],[-42.413,12.071,-86.884],[-41.412,12.073,-87.069],[-40.409,12.074,-87.254],[-39.406,12.075,-87.414],[-38.403,12.076,-87.572],[-37.399,12.077,-87.751],[-36.393,12.078,-87.931],[-35.387,12.079,-88.085],[-34.383,12.079,-88.238],[-33.38,12.08,-88.389],[-32.376,12.081,-88.562],[-31.372,12.081,-88.711],[-30.369,12.082,-88.857],[-29.368,12.082,-89.002],[-28.367,12.083,-89.168],[-27.363,12.083,-89.333],[-26.359,12.084,-89.473],[-25.355,12.084,-89.611],[-24.35,12.085,-89.77],[-23.345,12.085,-89.928],[-22.34,12.085,-90.061],[-21.336,12.085,-90.192],[-20.332,12.085,-90.321],[-19.327,12.086,-90.472],[-18.323,12.086,-90.615],[-17.318,12.086,-90.738],[-16.314,12.086,-90.86],[-15.311,12.086,-91.002],[-14.307,12.087,-91.143],[-13.303,12.087,-91.258],[-12.298,12.087,-91.372],[-11.293,12.087,-91.49],[-10.288,12.087,-91.623],[-9.286,12.087,-91.755],[-8.286,12.087,-91.861],[-7.285,12.087,-91.963],[-6.285,12.087,-92.086],[-5.284,12.087,-92.205],[-4.287,12.087,-92.322],[-3.296,12.087,-92.435],[-2.299,12.087,-92.547],[-1.299,12.087,-92.681],[-.3,12.087,-92.806],[.699,12.087,-92.942],[1.696,12.087,-93.076],[2.695,12.087,-93.19],[3.697,12.087,-93.316],[4.695,12.087,-93.434],[5.691,12.087,-93.553],[6.684,12.087,-93.683],[7.674,12.087,-93.805],[8.663,12.087,-93.925],[9.654,12.087,-94.08],[10.647,12.087,-94.224],[11.64,12.087,-94.38],[12.632,12.088,-94.54],[13.626,12.088,-94.703],[14.623,12.088,-94.847],[15.618,12.088,-95.002],[16.61,12.087,-95.151],[17.6,12.087,-95.307],[18.587,12.087,-95.467],[19.571,12.087,-95.632],[20.553,12.087,-95.801],[21.533,12.087,-95.998],[22.517,12.087,-96.201],[23.503,12.087,-96.403],[24.488,12.087,-96.62],[25.474,12.088,-96.842],[26.463,12.088,-97.071],[27.451,12.088,-97.284],[28.439,12.087,-97.503],[29.425,12.087,-97.74],[30.407,12.087,-97.979],[31.389,12.087,-98.226],[32.367,12.087,-98.475],[33.346,12.087,-98.732],[34.329,12.087,-99.023],[35.311,12.087,-99.323],[36.292,12.087,-99.61],[37.274,12.088,-99.93],[38.258,12.088,-100.234],[39.245,12.087,-100.543],[40.229,12.087,-100.87],[41.212,12.087,-101.195],[42.198,12.087,-101.529],[43.183,12.087,-101.882],[44.167,12.087,-102.231],[45.152,12.087,-102.602],[46.136,12.088,-102.985],[47.122,12.087,-103.349],[48.109,12.087,-103.728],[49.095,12.087,-104.125],[50.083,12.087,-104.516],[51.07,12.087,-104.924],[52.053,12.087,-105.335],[53.039,12.087,-105.741],[54.029,12.087,-106.179],[55.018,12.087,-106.613],[56.007,12.087,-107.053],[56.994,12.087,-107.508],[57.983,12.087,-107.96],[58.974,12.087,-108.398],[59.965,12.087,-108.865],[60.955,12.087,-109.33],[61.944,12.087,-109.806],[62.931,12.087,-110.284],[63.919,12.087,-110.761],[64.91,12.087,-111.242],[65.9,12.087,-111.761],[66.89,12.087,-112.263],[67.88,12.087,-112.778],[68.869,12.087,-113.286],[69.861,12.087,-113.803],[70.854,12.086,-114.336],[71.846,12.086,-114.865],[72.839,12.085,-115.4],[73.832,12.083,-115.94],[74.827,12.082,-116.487],[75.822,12.079,-117.039],[76.816,12.077,-117.597],[77.81,12.073,-118.136],[78.805,12.07,-118.704],[79.8,12.065,-119.247],[80.795,12.06,-119.824],[81.789,12.053,-120.375],[82.782,12.047,-120.96],[83.775,12.039,-121.519],[84.768,12.031,-122.113],[85.761,12.021,-122.68],[86.754,12.011,-123.283],[87.746,12,-123.859],[88.739,11.988,-124.471],[89.731,11.974,-125.057],[90.723,11.96,-125.679],[91.716,11.945,-126.275],[92.709,11.929,-126.909],[93.703,11.912,-127.516],[94.697,11.892,-128.162],[95.69,11.873,-128.781],[96.684,11.851,-129.425],[97.677,11.829,-130.057],[98.671,11.806,-130.695],[99.664,11.782,-131.339],[100.656,11.755,-131.989],[101.647,11.727,-132.646],[102.637,11.699,-133.309],[103.629,11.669,-133.973],[104.621,11.638,-134.653],[105.611,11.605,-135.339],[106.603,11.571,-136.035],[107.593,11.536,-136.738],[108.583,11.5,-137.415],[109.576,11.462,-138.139],[110.566,11.423,-138.856],[111.556,11.382,-139.563],[112.546,11.34,-140.313],[113.535,11.297,-141.036],[114.525,11.253,-141.771],[115.513,11.208,-142.552],[116.502,11.161,-143.308],[117.492,11.111,-144.077],[118.481,11.061,-144.864],[119.47,11.01,-145.655],[120.458,10.957,-146.459],[121.446,10.902,-147.275],[122.436,10.847,-148.069],[123.425,10.791,-148.9],[124.414,10.734,-149.761],[125.404,10.676,-150.626],[126.393,10.615,-151.477],[127.382,10.552,-152.344],[128.372,10.49,-153.228],[129.363,10.427,-154.128],[130.352,10.361,-155.019],[131.339,10.295,-155.916],[132.328,10.228,-156.836],[133.317,10.162,-157.775],[134.305,10.093,-158.728],[135.292,10.023,-159.693],[136.279,9.951,-160.668],[137.266,9.88,-161.656],[138.254,9.809,-162.656],[139.243,9.735,-163.671],[140.233,9.66,-164.704],[141.221,9.586,-165.757],[142.211,9.512,-166.833],[143.202,9.437,-167.909],[144.194,9.36,-168.99],[145.185,9.283,-170.093],[146.177,9.206,-171.216],[147.168,9.131,-172.33],[148.16,9.055,-173.443],[149.152,8.977,-174.582],[150.144,8.9,-175.742],[151.136,8.824,-176.918],[152.126,8.747,-178.117],[153.116,8.671,-179.284],[154.108,8.596,-180.506],[155.1,8.521,-181.732],[156.092,8.447,-182.968],[157.084,8.373,-184.212],[158.074,8.299,-185.497],[159.066,8.229,-186.746],[160.059,8.158,-188.072],[161.051,8.088,-189.371],[162.043,8.018,-190.697],[163.035,7.951,-192.045],[164.026,7.885,-193.41],[165.02,7.822,-194.751],[166.014,7.758,-196.153],[167.007,7.697,-197.558],[168.001,7.637,-198.986],[168.994,7.579,-200.425],[169.988,7.524,-201.845],[170.982,7.472,-203.292],[171.975,7.421,-204.776],[172.968,7.372,-206.259],[173.959,7.325,-207.741],[174.95,7.282,-209.244],[175.942,7.24,-210.781],[176.935,7.201,-212.354],[177.926,7.164,-213.965],[178.918,7.13,-215.603],[179.91,7.099,-217.241],[180.904,7.071,-218.881],[181.898,7.045,-220.575],[182.892,7.022,-222.284],[183.886,7.001,-223.983],[184.88,6.984,-225.724],[185.873,6.968,-227.439],[186.868,6.956,-229.232],[187.862,6.945,-231.033],[188.855,6.937,-232.847],[189.865,6.931,-234.739],[190.902,6.926,-236.689],[191.944,6.923,-238.634],[193.04,6.922,-240.725],[194.066,6.921,-242.711],[195.102,6.912,-243.751],[196.152,6.903,-244.793],[197.227,6.893,-245.832]],[[-131.739,11.795,-73.527],[-130.793,11.802,-73.614],[-129.843,11.81,-73.706],[-128.875,11.817,-73.895],[-127.964,11.823,-74.056],[-127.022,11.829,-74.222],[-126.085,11.835,-74.41],[-125.121,11.841,-74.603],[-124.125,11.848,-74.779],[-123.129,11.854,-74.956],[-122.132,11.86,-75.137],[-121.136,11.866,-75.339],[-120.142,11.872,-75.54],[-119.149,11.878,-75.719],[-118.151,11.884,-75.899],[-117.153,11.89,-76.103],[-116.157,11.896,-76.307],[-115.16,11.902,-76.499],[-114.164,11.908,-76.681],[-113.164,11.913,-76.865],[-112.164,11.919,-77.072],[-111.17,11.925,-77.279],[-110.176,11.931,-77.463],[-109.179,11.936,-77.648],[-108.183,11.941,-77.847],[-107.186,11.947,-78.057],[-106.189,11.952,-78.263],[-105.192,11.957,-78.45],[-104.192,11.962,-78.638],[-103.192,11.968,-78.851],[-102.192,11.973,-79.064],[-101.193,11.978,-79.254],[-100.195,11.982,-79.444],[-99.197,11.987,-79.639],[-98.198,11.992,-79.853],[-97.2,11.997,-80.056],[-96.201,12.001,-80.247],[-95.205,12.006,-80.438],[-94.208,12.011,-80.653],[-93.205,12.015,-80.869],[-92.202,12.019,-81.062],[-91.202,12.023,-81.254],[-90.203,12.028,-81.458],[-89.203,12.032,-81.674],[-88.202,12.036,-81.867],[-87.202,12.04,-82.059],[-86.206,11.839,-82.251],[-85.209,11.848,-82.466],[-84.208,11.856,-82.681],[-83.208,11.863,-82.873],[-82.207,11.87,-83.065],[-81.206,11.878,-83.281],[-80.197,11.886,-83.498],[-79.189,11.892,-83.691],[-78.187,11.899,-83.882],[-77.185,11.905,-84.074],[-76.182,11.911,-84.289],[-75.178,11.917,-84.48],[-74.175,11.923,-84.67],[-73.18,11.928,-84.858],[-72.185,11.932,-85.069],[-71.182,11.935,-85.277],[-70.179,11.939,-85.465],[-69.177,11.942,-85.653],[-68.175,11.946,-85.864],[-67.166,11.949,-86.075],[-66.156,11.952,-86.262],[-65.152,11.955,-86.448],[-64.148,11.958,-86.637],[-63.139,11.961,-86.846],[-62.13,11.964,-87.03],[-61.126,11.967,-87.213],[-60.127,11.969,-87.394],[-59.128,11.972,-87.597],[-58.123,11.974,-87.787],[-57.118,11.977,-87.966],[-56.117,11.979,-88.144],[-55.116,11.981,-88.344],[-54.108,11.984,-88.545],[-53.099,11.986,-88.721],[-52.093,11.988,-88.896],[-51.087,11.99,-89.084],[-50.073,11.992,-89.282],[-49.059,11.994,-89.454],[-48.053,11.995,-89.625],[-47.049,11.997,-89.794],[-46.045,11.999,-89.985],[-45.037,12,-90.153],[-44.03,12.002,-90.318],[-43.03,12.003,-90.481],[-42.03,12.005,-90.667],[-41.021,12.006,-90.852],[-40.013,12.007,-91.013],[-39.005,12.008,-91.172],[-37.997,12.009,-91.352],[-36.981,12.009,-91.533],[-35.965,12.01,-91.689],[-34.956,12.01,-91.843],[-33.947,12.01,-91.995],[-32.939,12.011,-92.168],[-31.929,12.01,-92.318],[-30.92,12.01,-92.465],[-29.918,12.01,-92.61],[-28.915,12.01,-92.776],[-27.905,12.009,-92.942],[-26.895,12.007,-93.083],[-25.885,12.003,-93.222],[-24.875,11.999,-93.382],[-23.862,11.994,-93.541],[-22.85,11.989,-93.675],[-21.839,12.163,-93.807],[-20.828,12.163,-93.937],[-19.817,12.163,-94.089],[-18.806,12.164,-94.232],[-17.794,12.164,-94.357],[-16.785,12.164,-94.479],[-15.775,12.164,-94.623],[-14.766,12.164,-94.764],[-13.757,12.164,-94.88],[-12.745,12.164,-94.995],[-11.732,12.164,-95.113],[-10.719,12.164,-95.248],[-9.713,12.164,-95.38],[-8.714,12.164,-95.486],[-7.712,12.164,-95.588],[-6.711,12.164,-95.711],[-5.709,12.164,-95.83],[-4.718,12.164,-95.946],[-3.738,12.164,-96.058],[-2.746,12.164,-96.169],[-1.745,12.164,-96.303],[-.748,12.164,-96.428],[.25,12.164,-96.564],[1.242,12.164,-96.697],[2.239,12.164,-96.811],[3.244,12.164,-96.938],[4.239,12.164,-97.055],[5.229,12.165,-97.174],[6.211,12.165,-97.302],[7.185,12.164,-97.422],[8.159,12.164,-97.54],[9.135,12.164,-97.693],[10.119,12.165,-97.835],[11.102,12.164,-97.99],[12.081,12.164,-98.148],[13.067,12.164,-98.31],[14.058,12.164,-98.454],[15.046,12.164,-98.607],[16.028,12.164,-98.754],[17.001,12.165,-98.907],[17.968,12.164,-99.064],[18.929,12.164,-99.225],[19.883,12.164,-99.389],[20.835,12.164,-99.581],[21.795,12.165,-99.779],[22.761,12.165,-99.976],[23.722,12.164,-100.189],[24.687,12.164,-100.406],[25.659,12.164,-100.632],[26.629,12.164,-100.841],[27.6,12.164,-101.055],[28.565,12.164,-101.287],[29.521,12.164,-101.519],[30.475,12.164,-101.76],[31.419,12.165,-102],[32.367,12.164,-102.249],[33.325,12.165,-102.532],[34.28,12.164,-102.824],[35.233,12.164,-103.104],[36.188,12.164,-103.414],[37.148,12.164,-103.711],[38.115,12.164,-104.014],[39.076,12.164,-104.333],[40.034,12.164,-104.649],[40.999,12.164,-104.977],[41.961,12.164,-105.321],[42.921,12.164,-105.662],[43.883,12.164,-106.024],[44.845,12.164,-106.399],[45.808,12.164,-106.755],[46.775,12.164,-107.126],[47.742,12.164,-107.515],[48.711,12.164,-107.898],[49.678,12.164,-108.299],[50.637,12.164,-108.7],[51.602,12.165,-109.096],[52.576,12.164,-109.527],[53.549,12.164,-109.954],[54.52,12.164,-110.387],[55.489,12.164,-110.833],[56.461,12.164,-111.278],[57.439,12.165,-111.71],[58.417,12.165,-112.17],[59.392,12.165,-112.629],[60.364,12.165,-113.097],[61.332,12.165,-113.565],[62.302,12.164,-114.034],[63.28,12.164,-114.508],[64.254,12.165,-115.019],[65.229,12.165,-115.514],[66.204,12.165,-116.021],[67.177,12.164,-116.521],[68.157,12.164,-117.031],[69.14,12.164,-117.559],[70.12,12.163,-118.081],[71.103,12.162,-118.611],[72.085,12.161,-119.145],[73.072,12.159,-119.687],[74.059,12.157,-120.235],[75.045,12.154,-120.788],[76.031,12.151,-121.323],[77.018,12.147,-121.887],[78.006,12.142,-122.425],[78.994,12.137,-122.999],[79.977,12.131,-123.543],[80.961,12.124,-124.123],[81.943,12.116,-124.675],[82.925,12.108,-125.263],[83.907,12.098,-125.824],[84.889,12.089,-126.421],[85.87,12.077,-126.99],[86.852,12.065,-127.596],[87.832,12.052,-128.174],[88.813,12.038,-128.789],[89.795,12.023,-129.378],[90.777,12.006,-130.005],[91.762,11.989,-130.608],[92.747,11.969,-131.248],[93.731,11.95,-131.861],[94.715,11.928,-132.499],[95.699,11.906,-133.124],[96.683,11.883,-133.756],[97.667,11.859,-134.394],[98.646,11.832,-135.036],[99.624,11.805,-135.684],[100.598,11.776,-136.336],[101.578,11.747,-136.993],[102.558,11.715,-137.664],[103.532,11.682,-138.339],[104.512,11.648,-139.027],[105.488,11.613,-139.72],[106.463,11.577,-140.387],[107.446,11.539,-141.103],[108.421,11.5,-141.809],[109.396,11.459,-142.505],[110.37,11.417,-143.244],[111.342,11.374,-143.955],[112.318,11.33,-144.678],[113.288,11.284,-145.445],[114.26,11.237,-146.188],[115.237,11.188,-146.947],[116.209,11.137,-147.72],[117.181,11.087,-148.498],[118.151,11.034,-149.287],[119.121,10.979,-150.089],[120.095,10.924,-150.87],[121.069,10.868,-151.688],[122.041,10.81,-152.534],[123.016,10.751,-153.387],[123.989,10.69,-154.224],[124.961,10.628,-155.076],[125.937,10.566,-155.947],[126.914,10.502,-156.834],[127.886,10.437,-157.71],[128.855,10.371,-158.591],[129.826,10.305,-159.494],[130.799,10.238,-160.418],[131.77,10.169,-161.354],[132.738,10.1,-162.3],[133.705,10.028,-163.256],[134.672,9.957,-164.224],[135.642,9.886,-165.205],[136.615,9.812,-166.204],[137.589,9.738,-167.22],[138.561,9.664,-168.256],[139.534,9.589,-169.314],[140.512,9.514,-170.376],[141.491,9.437,-171.444],[142.47,9.359,-172.532],[143.45,9.282,-173.642],[144.428,9.207,-174.741],[145.407,9.131,-175.84],[146.388,9.054,-176.965],[147.367,8.976,-178.111],[148.346,8.9,-179.273],[149.323,8.823,-180.455],[150.299,8.747,-181.604],[151.278,8.672,-182.811],[152.258,8.598,-184.022],[153.238,8.524,-185.243],[154.217,8.45,-186.471],[155.194,8.376,-187.738],[156.173,8.306,-188.972],[157.155,8.234,-190.283],[158.135,8.165,-191.567],[159.115,8.095,-192.876],[160.094,8.028,-194.208],[161.074,7.962,-195.557],[162.058,7.899,-196.884],[163.042,7.835,-198.273],[164.026,7.773,-199.664],[165.01,7.713,-201.078],[165.993,7.655,-202.502],[166.977,7.601,-203.909],[167.963,7.548,-205.343],[168.946,7.497,-206.813],[169.928,7.449,-208.28],[170.906,7.402,-209.741],[171.883,7.359,-211.223],[172.864,7.318,-212.742],[173.845,7.278,-214.298],[174.823,7.242,-215.888],[175.803,7.208,-217.506],[176.784,7.177,-219.125],[177.768,7.148,-220.749],[178.753,7.122,-222.428],[179.739,7.098,-224.123],[180.725,7.078,-225.806],[181.708,7.06,-227.53],[182.692,7.046,-229.228],[183.679,7.033,-231.007],[184.663,7.022,-232.791],[185.647,7.014,-234.588],[186.671,7.007,-236.506],[187.764,7.003,-238.553],[188.869,7,-240.6],[190.108,6.998,-242.899],[191.173,6.997,-244.936],[192.263,6.986,-246.044],[193.387,6.975,-247.176],[194.575,6.962,-248.34]],[[-132.181,11.72,-77.15],[-131.269,11.727,-77.233],[-130.349,11.735,-77.321],[-129.399,11.74,-77.507],[-128.541,11.746,-77.66],[-127.635,11.752,-77.82],[-126.735,11.758,-78.002],[-125.793,11.764,-78.191],[-124.8,11.77,-78.366],[-123.805,11.777,-78.543],[-122.811,11.783,-78.724],[-121.816,11.789,-78.925],[-120.827,11.795,-79.126],[-119.838,11.801,-79.303],[-118.841,11.807,-79.483],[-117.845,11.813,-79.687],[-116.85,11.819,-79.891],[-115.856,11.825,-80.082],[-114.862,11.831,-80.264],[-113.862,11.837,-80.447],[-112.862,11.842,-80.655],[-111.871,11.847,-80.861],[-110.881,11.853,-81.045],[-109.886,11.859,-81.229],[-108.892,11.864,-81.428],[-107.897,11.869,-81.637],[-106.902,11.875,-81.842],[-105.906,11.88,-82.029],[-104.907,11.757,-82.218],[-103.907,11.769,-82.431],[-102.907,11.781,-82.644],[-101.907,11.792,-82.833],[-100.911,11.803,-83.023],[-99.914,11.814,-83.218],[-98.917,11.826,-83.432],[-97.919,11.835,-83.635],[-96.921,11.842,-83.825],[-95.927,11.848,-84.016],[-94.932,11.855,-84.231],[-93.927,11.862,-84.447],[-92.922,11.868,-84.64],[-91.923,11.874,-84.832],[-90.923,11.88,-85.036],[-89.923,11.884,-85.252],[-88.923,11.886,-85.445],[-87.923,11.889,-85.637],[-86.928,11.891,-85.828],[-85.934,11.893,-86.043],[-84.933,11.896,-86.259],[-83.931,11.898,-86.451],[-82.93,11.9,-86.643],[-81.929,11.903,-86.859],[-80.915,11.905,-87.077],[-79.901,11.907,-87.271],[-78.898,11.907,-87.462],[-77.895,11.907,-87.654],[-76.89,11.907,-87.87],[-75.884,11.908,-88.061],[-74.88,11.908,-88.251],[-73.888,11.909,-88.439],[-72.895,11.909,-88.65],[-71.891,11.909,-88.858],[-70.886,11.91,-89.046],[-69.883,11.911,-89.234],[-68.88,11.911,-89.445],[-67.865,11.912,-89.658],[-66.849,11.913,-89.846],[-65.843,11.914,-90.032],[-64.836,11.915,-90.222],[-63.822,11.915,-90.432],[-62.808,11.916,-90.617],[-61.8,11.918,-90.8],[-60.803,11.919,-90.981],[-59.804,11.919,-91.184],[-58.796,11.92,-91.374],[-57.788,12.051,-91.554],[-56.787,12.053,-91.732],[-55.786,12.055,-91.932],[-54.772,12.056,-92.134],[-53.758,12.058,-92.311],[-52.748,12.06,-92.487],[-51.738,12.061,-92.675],[-50.716,12.063,-92.874],[-49.694,12.064,-93.049],[-48.684,12.066,-93.22],[-47.677,12.068,-93.389],[-46.671,12.069,-93.581],[-45.659,12.07,-93.749],[-44.647,12.071,-93.916],[-43.647,12.073,-94.079],[-42.647,12.073,-94.264],[-41.634,12.074,-94.451],[-40.62,12.075,-94.612],[-39.607,12.076,-94.772],[-38.594,12.077,-94.953],[-37.569,12.078,-95.135],[-36.543,12.079,-95.293],[-35.529,12.08,-95.448],[-34.515,12.08,-95.6],[-33.501,12.081,-95.775],[-32.486,12.082,-95.925],[-31.471,12.082,-96.074],[-30.468,12.083,-96.218],[-29.464,12.083,-96.385],[-28.448,12.084,-96.551],[-27.431,12.084,-96.693],[-26.415,12.085,-96.833],[-25.399,12.085,-96.994],[-24.379,12.085,-97.154],[-23.359,12.085,-97.289],[-22.342,12.086,-97.422],[-21.324,11.992,-97.553],[-20.307,11.997,-97.706],[-19.289,12.002,-97.85],[-18.27,12.008,-97.976],[-17.255,12.014,-98.099],[-16.24,12.019,-98.243],[-15.225,12.021,-98.385],[-14.21,12.024,-98.502],[-13.191,12.023,-98.617],[-12.171,12.021,-98.737],[-11.15,12.013,-98.872],[-10.14,12.087,-99.005],[-9.141,12.087,-99.111],[-8.139,12.087,-99.213],[-7.137,12.087,-99.336],[-6.135,12.087,-99.456],[-5.148,12.087,-99.571],[-4.18,12.087,-99.681],[-3.193,12.088,-99.792],[-2.192,12.087,-99.926],[-1.196,12.087,-100.051],[-.2,12.087,-100.186],[.788,12.087,-100.319],[1.783,12.087,-100.433],[2.791,12.087,-100.56],[3.783,12.087,-100.676],[4.767,12.087,-100.794],[5.738,12.087,-100.921],[6.697,12.087,-101.039],[7.654,12.087,-101.155],[8.617,12.087,-101.306],[9.591,12.087,-101.447],[10.564,12.087,-101.6],[11.531,12.087,-101.756],[12.508,12.086,-101.917],[13.493,12.087,-102.06],[14.474,12.087,-102.212],[15.445,12.087,-102.357],[16.402,12.087,-102.508],[17.35,12.087,-102.662],[18.286,12.087,-102.818],[19.214,12.088,-102.977],[20.137,12.087,-103.164],[21.072,12.087,-103.357],[22.018,12.087,-103.55],[22.956,12.087,-103.757],[23.9,12.087,-103.97],[24.856,12.086,-104.192],[25.808,12.087,-104.397],[26.761,12.087,-104.607],[27.705,12.087,-104.834],[28.635,12.087,-105.06],[29.561,12.087,-105.293],[30.472,12.087,-105.524],[31.388,12.087,-105.765],[32.321,12.087,-106.041],[33.249,12.087,-106.326],[34.175,12.087,-106.597],[35.102,12.086,-106.899],[36.037,12.086,-107.189],[36.985,12.087,-107.484],[37.924,12.087,-107.796],[38.856,12.087,-108.104],[39.799,12.087,-108.424],[40.739,12.087,-108.76],[41.675,12.087,-109.093],[42.615,12.087,-109.447],[43.553,12.087,-109.813],[44.493,12.087,-110.16],[45.442,12.087,-110.524],[46.389,12.087,-110.905],[47.339,12.087,-111.281],[48.286,12.087,-111.673],[49.221,12.087,-112.064],[50.165,12.087,-112.452],[51.123,12.087,-112.876],[52.08,12.087,-113.295],[53.034,12.087,-113.72],[53.984,12.087,-114.159],[54.939,12.087,-114.596],[55.904,12.087,-115.021],[56.87,12.087,-115.476],[57.829,12.087,-115.927],[58.784,12.087,-116.387],[59.733,12.087,-116.846],[60.685,12.087,-117.306],[61.649,12.087,-117.773],[62.608,12.087,-118.277],[63.568,12.087,-118.764],[64.528,12.087,-119.263],[65.485,12.087,-119.755],[66.453,12.087,-120.258],[67.426,12.086,-120.781],[68.393,12.086,-121.297],[69.367,12.084,-121.821],[70.338,12.083,-122.349],[71.317,12.081,-122.888],[72.296,12.079,-123.431],[73.273,12.076,-123.98],[74.252,12.073,-124.51],[75.231,12.069,-125.069],[76.211,12.065,-125.603],[77.192,12.06,-126.173],[78.165,12.054,-126.712],[79.139,12.047,-127.286],[80.11,12.039,-127.832],[81.082,12.031,-128.414],[82.053,12.022,-128.968],[83.024,12.011,-129.559],[83.995,12.001,-130.121],[84.964,11.988,-130.72],[85.934,11.975,-131.291],[86.902,11.96,-131.899],[87.874,11.946,-132.482],[88.845,11.929,-133.102],[89.822,11.912,-133.699],[90.798,11.892,-134.333],[91.773,11.872,-134.94],[92.747,11.85,-135.572],[93.72,11.829,-136.191],[94.695,11.805,-136.817],[95.669,11.781,-137.449],[96.635,11.754,-138.082],[97.601,11.727,-138.722],[98.559,11.698,-139.364],[99.527,11.669,-140.012],[100.494,11.637,-140.675],[101.454,11.604,-141.34],[102.422,11.569,-142.02],[103.383,11.535,-142.702],[104.343,11.499,-143.358],[105.315,11.461,-144.066],[106.276,11.421,-144.763],[107.236,11.381,-145.447],[108.194,11.338,-146.174],[109.15,11.296,-146.873],[110.111,11.252,-147.585],[111.063,11.206,-148.339],[112.019,11.159,-149.069],[112.982,11.109,-149.816],[113.937,11.059,-150.577],[114.892,11.008,-151.341],[115.844,10.955,-152.116],[116.796,10.9,-152.902],[117.755,10.846,-153.671],[118.713,10.79,-154.475],[119.668,10.731,-155.308],[120.628,10.672,-156.147],[121.586,10.611,-156.971],[122.54,10.549,-157.807],[123.502,10.486,-158.666],[124.465,10.423,-159.541],[125.42,10.357,-160.401],[126.371,10.292,-161.265],[127.325,10.226,-162.152],[128.281,10.159,-163.06],[129.235,10.091,-163.98],[130.183,10.022,-164.907],[131.13,9.951,-165.843],[132.079,9.88,-166.792],[133.03,9.809,-167.755],[133.987,9.735,-168.737],[134.945,9.66,-169.737],[135.9,9.587,-170.755],[136.858,9.511,-171.796],[137.823,9.436,-172.844],[138.789,9.359,-173.898],[139.755,9.281,-174.972],[140.723,9.204,-176.068],[141.688,9.128,-177.153],[142.655,9.053,-178.237],[143.623,8.975,-179.349],[144.59,8.898,-180.48],[145.557,8.821,-181.627],[146.521,8.744,-182.793],[147.481,8.669,-183.924],[148.448,8.594,-185.116],[149.416,8.519,-186.312],[150.383,8.445,-187.518],[151.35,8.371,-188.73],[152.314,8.297,-189.98],[153.281,8.228,-191.198],[154.251,8.156,-192.494],[155.22,8.086,-193.763],[156.188,8.017,-195.056],[157.154,7.95,-196.371],[158.122,7.884,-197.703],[159.097,7.821,-199.017],[160.071,7.757,-200.393],[161.044,7.695,-201.77],[162.018,7.635,-203.17],[162.992,7.577,-204.58],[163.967,7.523,-205.973],[164.944,7.47,-207.394],[165.917,7.419,-208.849],[166.888,7.371,-210.3],[167.852,7.325,-211.741],[168.816,7.282,-213.202],[169.786,7.242,-214.704],[170.756,7.202,-216.242],[171.721,7.165,-217.811],[172.688,7.13,-219.408],[173.658,7.099,-221.009],[174.632,7.071,-222.617],[175.609,7.045,-224.282],[176.586,7.021,-225.961],[177.563,7,-227.63],[178.536,6.983,-229.336],[179.51,6.968,-231.018],[180.489,6.955,-232.782],[181.465,6.945,-234.55],[182.438,6.937,-236.328],[183.477,6.93,-238.273],[184.626,6.925,-240.417],[185.794,6.923,-242.566],[187.176,6.925,-245.072],[188.28,6.925,-247.162],[189.424,6.934,-248.338],[190.622,6.944,-249.559]],[[25.174,3.263,-47],[25.165,3.231,-46.5],[25.155,3.199,-46],[25.146,3.167,-45.5],[25.137,3.135,-45],[25.127,3.103,-44.5],[25.118,3.074,-44],[25.109,3.045,-43.5],[25.099,3.016,-43],[25.09,2.987,-42.5],[25.081,2.959,-42],[25.071,2.933,-41.5],[25.062,2.907,-41],[25.053,2.881,-40.5],[25.043,2.854,-40],[25.034,2.83,-39.5],[25.025,2.807,-39],[25.015,2.783,-38.5],[25.006,2.76,-38],[24.997,2.736,-37.5],[24.987,2.715,-37],[24.978,2.693,-36.5],[24.969,2.671,-36],[24.959,2.649,-35.5],[24.95,2.627,-35],[24.94,2.606,-34.5],[24.931,2.584,-34],[24.921,2.562,-33.5],[24.911,2.54,-33],[24.901,2.52,-32.5],[24.892,2.5,-32],[24.882,2.48,-31.5],[24.872,2.46,-31],[24.863,2.44,-30.5],[24.853,2.42,-30],[24.843,2.4,-29.5],[24.833,2.38,-29],[24.824,2.36,-28.5],[24.814,2.347,-28],[24.804,2.336,-27.5],[24.795,2.325,-27],[24.785,2.314,-26.5],[24.775,2.303,-26],[24.765,2.294,-25.5],[24.756,2.285,-25],[24.746,2.275,-24.5],[24.736,2.265,-24],[24.727,2.253,-23.5],[24.717,2.238,-23],[24.707,2.223,-22.5],[24.697,2.207,-22],[24.688,2.192,-21.5],[24.678,2.177,-21],[24.668,2.162,-20.5],[24.659,2.146,-20],[24.649,2.131,-19.5],[24.639,2.115,-19],[24.629,2.098,-18.5],[24.62,2.08,-18],[24.61,2.063,-17.5],[24.6,2.046,-17],[24.591,2.028,-16.5],[24.581,2.011,-16],[24.571,1.993,-15.5],[24.561,1.976,-15],[24.552,1.958,-14.5],[24.542,1.941,-14],[24.532,1.924,-13.5],[24.523,1.906,-13],[24.513,1.889,-12.5],[24.503,1.872,-12],[24.493,1.855,-11.5],[24.484,1.838,-11],[24.474,1.82,-10.5],[24.464,1.803,-10],[24.455,1.786,-9.5],[24.445,1.769,-9],[24.435,1.753,-8.5],[24.425,1.736,-8],[24.416,1.719,-7.5],[24.406,1.702,-7],[24.396,1.685,-6.5],[24.387,1.669,-6],[24.377,1.652,-5.5],[24.367,1.635,-5],[24.357,1.619,-4.5],[24.348,1.602,-4],[24.338,1.586,-3.5],[24.328,1.569,-3],[24.319,1.553,-2.5],[24.309,1.536,-2],[24.299,1.52,-1.5],[24.289,1.504,-1],[24.28,1.487,-.5],[24.27,1.471,0],[24.261,1.455,.5],[24.251,1.439,1],[24.242,1.423,1.5],[24.232,1.407,2],[24.223,1.392,2.5],[24.214,1.376,3],[24.204,1.361,3.5],[24.195,1.345,4],[24.186,1.33,4.5],[24.176,1.315,5],[24.167,1.301,5.5],[24.158,1.286,6],[24.148,1.272,6.5],[24.139,1.259,7],[24.129,1.245,7.5],[24.12,1.232,8],[24.111,1.218,8.5],[24.101,1.205,9],[24.092,1.193,9.5],[24.082,1.18,10],[24.073,1.168,10.5],[24.064,1.155,11],[24.054,1.143,11.5],[24.045,1.13,12],[24.036,1.118,12.5],[24.026,1.105,13],[24.017,1.092,13.5],[24.007,1.076,14],[23.998,1.06,14.5],[23.989,1.045,15],[23.979,1.029,15.5],[23.97,1.014,16],[23.961,.998,16.5],[23.951,.982,17],[23.942,.967,17.5],[23.933,.951,18],[23.923,.933,18.5],[23.914,.915,19],[23.904,.897,19.5],[23.895,.879,20],[23.886,.861,20.5],[23.876,.843,21],[23.867,.825,21.5],[23.857,.807,22],[23.848,.789,22.5],[23.839,.77,23],[23.829,.751,23.5],[23.82,.731,24],[23.811,.712,24.5],[23.801,.692,25],[23.792,.672,25.5],[23.783,.651,26],[23.773,.631,26.5],[23.764,.611,27],[23.754,.59,27.5],[23.745,.568,28],[23.736,.547,28.5],[23.726,.525,29],[23.717,.504,29.5],[23.707,.482,30],[23.698,.459,30.5],[23.689,.437,31],[23.679,.414,31.5],[23.67,.391,32],[23.661,.368,32.5],[23.651,.345,33],[23.642,.321,33.5],[23.632,.297,34],[23.623,.273,34.5],[23.614,.249,35],[23.604,.224,35.5],[23.595,.199,36],[23.586,.174,36.5],[23.576,.148,37],[23.567,.123,37.5],[23.558,.097,38],[23.548,.07,38.5],[23.539,.044,39],[23.529,.017,39.5],[23.52,-.01,40],[23.509,-.038,40.5],[23.497,-.066,41]],[[26.124,3.27,-47],[26.115,3.237,-46.5],[26.105,3.205,-46],[26.096,3.173,-45.5],[26.087,3.141,-45],[26.077,3.109,-44.5],[26.068,3.079,-44],[26.059,3.05,-43.5],[26.049,3.02,-43],[26.04,2.991,-42.5],[26.031,2.963,-42],[26.021,2.936,-41.5],[26.012,2.91,-41],[26.003,2.884,-40.5],[25.993,2.857,-40],[25.984,2.833,-39.5],[25.975,2.809,-39],[25.965,2.785,-38.5],[25.956,2.761,-38],[25.947,2.738,-37.5],[25.937,2.716,-37],[25.928,2.694,-36.5],[25.919,2.671,-36],[25.909,2.649,-35.5],[25.9,2.627,-35],[25.89,2.605,-34.5],[25.881,2.583,-34],[25.871,2.561,-33.5],[25.861,2.539,-33],[25.851,2.518,-32.5],[25.842,2.498,-32],[25.832,2.478,-31.5],[25.822,2.457,-31],[25.813,2.437,-30.5],[25.803,2.416,-30],[25.793,2.396,-29.5],[25.783,2.375,-29],[25.774,2.355,-28.5],[25.764,2.341,-28],[25.754,2.331,-27.5],[25.745,2.32,-27],[25.735,2.309,-26.5],[25.725,2.299,-26],[25.715,2.291,-25.5],[25.706,2.282,-25],[25.696,2.273,-24.5],[25.686,2.264,-24],[25.677,2.252,-23.5],[25.667,2.237,-23],[25.657,2.221,-22.5],[25.647,2.206,-22],[25.638,2.191,-21.5],[25.628,2.176,-21],[25.618,2.161,-20.5],[25.609,2.146,-20],[25.599,2.131,-19.5],[25.589,2.115,-19],[25.579,2.098,-18.5],[25.57,2.08,-18],[25.56,2.063,-17.5],[25.55,2.045,-17],[25.541,2.028,-16.5],[25.531,2.01,-16],[25.521,1.993,-15.5],[25.511,1.975,-15],[25.502,1.958,-14.5],[25.492,1.941,-14],[25.482,1.923,-13.5],[25.473,1.906,-13],[25.463,1.889,-12.5],[25.453,1.872,-12],[25.443,1.854,-11.5],[25.434,1.837,-11],[25.424,1.82,-10.5],[25.414,1.803,-10],[25.405,1.786,-9.5],[25.395,1.769,-9],[25.385,1.752,-8.5],[25.375,1.735,-8],[25.366,1.718,-7.5],[25.356,1.701,-7],[25.346,1.685,-6.5],[25.337,1.668,-6],[25.327,1.651,-5.5],[25.317,1.634,-5],[25.307,1.618,-4.5],[25.298,1.601,-4],[25.288,1.585,-3.5],[25.278,1.568,-3],[25.269,1.552,-2.5],[25.259,1.535,-2],[25.249,1.519,-1.5],[25.239,1.503,-1],[25.23,1.487,-.5],[25.22,1.471,0],[25.211,1.455,.5],[25.201,1.439,1],[25.192,1.423,1.5],[25.182,1.407,2],[25.173,1.391,2.5],[25.164,1.376,3],[25.154,1.361,3.5],[25.145,1.345,4],[25.136,1.33,4.5],[25.126,1.316,5],[25.117,1.301,5.5],[25.108,1.287,6],[25.098,1.273,6.5],[25.089,1.26,7],[25.079,1.247,7.5],[25.07,1.233,8],[25.061,1.22,8.5],[25.051,1.207,9],[25.042,1.195,9.5],[25.032,1.182,10],[25.023,1.17,10.5],[25.014,1.157,11],[25.004,1.145,11.5],[24.995,1.132,12],[24.986,1.12,12.5],[24.976,1.107,13],[24.967,1.094,13.5],[24.957,1.078,14],[24.948,1.063,14.5],[24.939,1.047,15],[24.929,1.032,15.5],[24.92,1.016,16],[24.911,1,16.5],[24.901,.985,17],[24.892,.969,17.5],[24.883,.953,18],[24.873,.936,18.5],[24.864,.918,19],[24.854,.9,19.5],[24.845,.882,20],[24.836,.864,20.5],[24.826,.846,21],[24.817,.828,21.5],[24.807,.81,22],[24.798,.792,22.5],[24.789,.773,23],[24.779,.754,23.5],[24.77,.734,24],[24.761,.715,24.5],[24.751,.695,25],[24.742,.675,25.5],[24.733,.654,26],[24.723,.634,26.5],[24.714,.613,27],[24.704,.592,27.5],[24.695,.571,28],[24.686,.549,28.5],[24.676,.528,29],[24.667,.506,29.5],[24.657,.484,30],[24.648,.462,30.5],[24.639,.439,31],[24.629,.417,31.5],[24.62,.394,32],[24.611,.37,32.5],[24.601,.347,33],[24.592,.323,33.5],[24.582,.3,34],[24.573,.275,34.5],[24.564,.251,35],[24.554,.227,35.5],[24.545,.202,36],[24.536,.177,36.5],[24.526,.152,37],[24.517,.126,37.5],[24.508,.101,38],[24.498,.075,38.5],[24.489,.049,39],[24.479,.023,39.5],[24.47,-.004,40],[24.459,-.031,40.5],[24.447,-.058,41]],[[24.554,3.258,-47],[24.545,3.226,-46.5],[24.535,3.194,-46],[24.526,3.162,-45.5],[24.517,3.131,-45],[24.507,3.099,-44.5],[24.498,3.07,-44],[24.489,3.042,-43.5],[24.479,3.013,-43],[24.47,2.984,-42.5],[24.461,2.956,-42],[24.451,2.93,-41.5],[24.442,2.904,-41],[24.433,2.879,-40.5],[24.423,2.853,-40],[24.414,2.829,-39.5],[24.405,2.805,-39],[24.395,2.782,-38.5],[24.386,2.758,-38],[24.377,2.735,-37.5],[24.367,2.714,-37],[24.358,2.692,-36.5],[24.349,2.671,-36],[24.339,2.649,-35.5],[24.33,2.628,-35],[24.32,2.606,-34.5],[24.311,2.584,-34],[24.301,2.563,-33.5],[24.291,2.541,-33],[24.281,2.522,-32.5],[24.272,2.502,-32],[24.262,2.482,-31.5],[24.252,2.462,-31],[24.243,2.443,-30.5],[24.233,2.423,-30],[24.223,2.403,-29.5],[24.213,2.383,-29],[24.204,2.363,-28.5],[24.194,2.35,-28],[24.184,2.339,-27.5],[24.175,2.327,-27],[24.165,2.316,-26.5],[24.155,2.305,-26],[24.145,2.296,-25.5],[24.136,2.287,-25],[24.126,2.277,-24.5],[24.116,2.266,-24],[24.107,2.254,-23.5],[24.097,2.239,-23],[24.087,2.223,-22.5],[24.077,2.208,-22],[24.068,2.193,-21.5],[24.058,2.178,-21],[24.048,2.162,-20.5],[24.039,2.147,-20],[24.029,2.131,-19.5],[24.019,2.114,-19],[24.009,2.097,-18.5],[24,2.08,-18],[23.99,2.063,-17.5],[23.98,2.046,-17],[23.971,2.028,-16.5],[23.961,2.011,-16],[23.951,1.993,-15.5],[23.941,1.976,-15],[23.932,1.958,-14.5],[23.922,1.941,-14],[23.912,1.924,-13.5],[23.903,1.907,-13],[23.893,1.889,-12.5],[23.883,1.872,-12],[23.873,1.855,-11.5],[23.864,1.838,-11],[23.854,1.821,-10.5],[23.844,1.803,-10],[23.835,1.787,-9.5],[23.825,1.77,-9],[23.815,1.753,-8.5],[23.805,1.736,-8],[23.796,1.719,-7.5],[23.786,1.703,-7],[23.776,1.686,-6.5],[23.767,1.669,-6],[23.757,1.652,-5.5],[23.747,1.636,-5],[23.737,1.619,-4.5],[23.728,1.603,-4],[23.718,1.586,-3.5],[23.708,1.57,-3],[23.699,1.553,-2.5],[23.689,1.537,-2],[23.679,1.521,-1.5],[23.669,1.504,-1],[23.66,1.488,-.5],[23.65,1.472,0],[23.641,1.456,.5],[23.631,1.44,1],[23.622,1.424,1.5],[23.612,1.408,2],[23.603,1.392,2.5],[23.594,1.376,3],[23.584,1.361,3.5],[23.575,1.345,4],[23.566,1.33,4.5],[23.556,1.315,5],[23.547,1.3,5.5],[23.538,1.286,6],[23.528,1.272,6.5],[23.519,1.258,7],[23.509,1.244,7.5],[23.5,1.231,8],[23.491,1.217,8.5],[23.481,1.204,9],[23.472,1.192,9.5],[23.462,1.179,10],[23.453,1.167,10.5],[23.444,1.154,11],[23.434,1.142,11.5],[23.425,1.129,12],[23.416,1.117,12.5],[23.406,1.104,13],[23.397,1.09,13.5],[23.387,1.075,14],[23.378,1.059,14.5],[23.369,1.043,15],[23.359,1.028,15.5],[23.35,1.012,16],[23.341,.996,16.5],[23.331,.981,17],[23.322,.965,17.5],[23.312,.949,18],[23.303,.931,18.5],[23.294,.913,19],[23.284,.895,19.5],[23.275,.877,20],[23.266,.859,20.5],[23.256,.841,21],[23.247,.823,21.5],[23.237,.805,22],[23.228,.788,22.5],[23.219,.768,23],[23.209,.749,23.5],[23.2,.729,24],[23.191,.71,24.5],[23.181,.69,25],[23.172,.67,25.5],[23.163,.649,26],[23.153,.629,26.5],[23.144,.609,27],[23.134,.588,27.5],[23.125,.566,28],[23.116,.545,28.5],[23.106,.523,29],[23.097,.502,29.5],[23.087,.48,30],[23.078,.458,30.5],[23.069,.435,31],[23.059,.412,31.5],[23.05,.389,32],[23.041,.366,32.5],[23.031,.343,33],[23.022,.319,33.5],[23.012,.296,34],[23.003,.271,34.5],[22.994,.247,35],[22.984,.222,35.5],[22.975,.197,36],[22.966,.172,36.5],[22.956,.146,37],[22.947,.121,37.5],[22.938,.094,38],[22.928,.068,38.5],[22.919,.041,39],[22.909,.014,39.5],[22.9,-.014,40],[22.889,-.042,40.5],[22.877,-.071,41]],[[43.287,2.142,-22],[43.278,2.132,-21.5],[43.268,2.121,-21],[43.258,2.108,-20.5],[43.249,2.095,-20],[43.239,2.083,-19.5],[43.229,2.069,-19],[43.219,2.054,-18.5],[43.21,2.038,-18],[43.2,2.022,-17.5],[43.19,2.007,-17],[43.181,1.991,-16.5],[43.171,1.976,-16],[43.161,1.96,-15.5],[43.151,1.944,-15],[43.142,1.928,-14.5],[43.132,1.911,-14],[43.122,1.894,-13.5],[43.113,1.878,-13],[43.103,1.861,-12.5],[43.093,1.845,-12],[43.083,1.828,-11.5],[43.074,1.812,-11],[43.064,1.795,-10.5],[43.054,1.778,-10],[43.045,1.762,-9.5],[43.035,1.746,-9],[43.025,1.73,-8.5],[43.015,1.714,-8],[43.006,1.698,-7.5],[42.996,1.682,-7],[42.986,1.666,-6.5],[42.977,1.649,-6],[42.967,1.633,-5.5],[42.957,1.617,-5],[42.947,1.602,-4.5],[42.938,1.587,-4],[42.928,1.571,-3.5],[42.918,1.555,-3],[42.909,1.541,-2.5],[42.899,1.527,-2],[42.889,1.513,-1.5],[42.879,1.498,-1],[42.87,1.484,-.5],[42.86,1.472,0],[42.851,1.46,.5],[42.841,1.448,1],[42.832,1.435,1.5],[42.822,1.422,2],[42.813,1.409,2.5],[42.804,1.397,3],[42.794,1.385,3.5],[42.785,1.373,4],[42.776,1.361,4.5],[42.766,1.348,5],[42.757,1.336,5.5],[42.748,1.323,6],[42.738,1.311,6.5],[42.729,1.298,7],[42.719,1.285,7.5],[42.71,1.271,8],[42.701,1.258,8.5],[42.691,1.244,9],[42.682,1.229,9.5],[42.672,1.215,10],[42.663,1.2,10.5],[42.654,1.186,11],[42.644,1.171,11.5],[42.635,1.156,12],[42.626,1.141,12.5],[42.616,1.127,13],[42.607,1.112,13.5],[42.597,1.096,14],[42.588,1.081,14.5],[42.579,1.065,15],[42.569,1.049,15.5],[42.56,1.034,16],[42.551,1.017,16.5],[42.541,1.001,17],[42.532,.985,17.5],[42.523,.969,18],[42.513,.952,18.5],[42.504,.935,19],[42.494,.918,19.5],[42.485,.901,20],[42.476,.884,20.5],[42.466,.866,21],[42.457,.848,21.5],[42.447,.83,22],[42.438,.812,22.5],[42.429,.793,23],[42.419,.774,23.5],[42.41,.754,24],[42.401,.735,24.5],[42.391,.716,25],[42.382,.696,25.5],[42.373,.675,26],[42.363,.655,26.5],[42.354,.635,27],[42.344,.614,27.5],[42.335,.593,28],[42.326,.571,28.5],[42.316,.55,29],[42.307,.529,29.5],[42.297,.507,30],[42.288,.485,30.5],[42.279,.463,31],[42.269,.441,31.5],[42.26,.419,32],[42.251,.397,32.5],[42.241,.375,33],[42.232,.353,33.5],[42.222,.331,34],[42.213,.308,34.5],[42.204,.286,35],[42.194,.264,35.5],[42.185,.241,36],[42.176,.218,36.5],[42.166,.195,37],[42.157,.172,37.5],[42.148,.148,38],[42.138,.123,38.5],[42.129,.098,39],[42.119,.072,39.5],[42.11,.043,40],[42.099,.013,40.5],[42.087,-.019,41],[42.076,-.054,41.5],[42.065,-.09,42]],[[43.977,2.128,-22],[43.968,2.118,-21.5],[43.958,2.106,-21],[43.948,2.093,-20.5],[43.939,2.081,-20],[43.929,2.068,-19.5],[43.919,2.054,-19],[43.909,2.04,-18.5],[43.9,2.024,-18],[43.89,2.009,-17.5],[43.88,1.993,-17],[43.871,1.978,-16.5],[43.861,1.962,-16],[43.851,1.947,-15.5],[43.841,1.931,-15],[43.832,1.916,-14.5],[43.822,1.9,-14],[43.812,1.884,-13.5],[43.803,1.867,-13],[43.793,1.851,-12.5],[43.783,1.835,-12],[43.773,1.818,-11.5],[43.764,1.802,-11],[43.754,1.786,-10.5],[43.744,1.769,-10],[43.735,1.754,-9.5],[43.725,1.738,-9],[43.715,1.722,-8.5],[43.705,1.706,-8],[43.696,1.69,-7.5],[43.686,1.674,-7],[43.676,1.658,-6.5],[43.667,1.642,-6],[43.657,1.626,-5.5],[43.647,1.611,-5],[43.637,1.596,-4.5],[43.628,1.581,-4],[43.618,1.566,-3.5],[43.608,1.551,-3],[43.599,1.537,-2.5],[43.589,1.523,-2],[43.579,1.509,-1.5],[43.569,1.495,-1],[43.56,1.481,-.5],[43.55,1.469,0],[43.541,1.457,.5],[43.531,1.445,1],[43.522,1.433,1.5],[43.512,1.421,2],[43.503,1.409,2.5],[43.494,1.397,3],[43.484,1.385,3.5],[43.475,1.373,4],[43.466,1.361,4.5],[43.456,1.349,5],[43.447,1.336,5.5],[43.438,1.324,6],[43.428,1.311,6.5],[43.419,1.298,7],[43.409,1.285,7.5],[43.4,1.272,8],[43.391,1.258,8.5],[43.381,1.244,9],[43.372,1.229,9.5],[43.362,1.215,10],[43.353,1.201,10.5],[43.344,1.186,11],[43.334,1.172,11.5],[43.325,1.157,12],[43.316,1.143,12.5],[43.306,1.128,13],[43.297,1.113,13.5],[43.287,1.098,14],[43.278,1.082,14.5],[43.269,1.067,15],[43.259,1.052,15.5],[43.25,1.036,16],[43.241,1.02,16.5],[43.231,1.004,17],[43.222,.988,17.5],[43.212,.972,18],[43.203,.955,18.5],[43.194,.939,19],[43.184,.922,19.5],[43.175,.905,20],[43.166,.888,20.5],[43.156,.87,21],[43.147,.853,21.5],[43.137,.835,22],[43.128,.817,22.5],[43.119,.798,23],[43.109,.779,23.5],[43.1,.76,24],[43.091,.741,24.5],[43.081,.722,25],[43.072,.702,25.5],[43.062,.682,26],[43.053,.662,26.5],[43.044,.641,27],[43.034,.621,27.5],[43.025,.6,28],[43.016,.578,28.5],[43.006,.557,29],[42.997,.536,29.5],[42.987,.514,30],[42.978,.492,30.5],[42.969,.47,31],[42.959,.448,31.5],[42.95,.426,32],[42.941,.404,32.5],[42.931,.382,33],[42.922,.359,33.5],[42.912,.337,34],[42.903,.314,34.5],[42.894,.292,35],[42.884,.269,35.5],[42.875,.246,36],[42.866,.223,36.5],[42.856,.199,37],[42.847,.176,37.5],[42.837,.151,38],[42.828,.126,38.5],[42.819,.098,39],[42.809,.071,39.5],[42.8,.041,40],[42.789,.01,40.5],[42.777,-.024,41],[42.766,-.06,41.5],[42.755,-.099,42]],[[-16,-.441,45.754],[-15.5,-.441,45.762],[-15,-.439,45.77],[-14.5,-.437,45.778],[-14,-.435,45.786],[-13.5,-.433,45.794],[-13,-.43,45.802],[-12.5,-.427,45.81],[-12,-.424,45.818],[-11.5,-.573,45.826],[-11,-.57,45.834],[-10.5,-.566,45.842],[-10,-.563,45.85],[-9.5,-.559,45.858],[-9,-.555,45.866],[-8.5,-.551,45.874],[-8,-.547,45.882],[-7.5,-.543,45.89],[-7,-.54,45.898],[-6.5,-.536,45.906],[-6,-.533,45.914],[-5.5,-.531,45.922],[-5,-.53,45.93],[-4.5,-.529,45.938],[-4,-.528,45.946],[-3.5,-.527,45.954],[-3,-.526,45.962],[-2.5,-.525,45.97],[-2,-.523,45.978],[-1.5,-.52,45.986],[-1,-.516,45.994],[-.5,-.516,46.002],[0,-.517,46.01],[.5,-.518,46.018],[1,-.519,46.026],[1.5,-.521,46.034],[2,-.522,46.042],[2.5,-.524,46.05],[3,-.526,46.058],[3.5,-.528,46.066],[4,-.53,46.074],[4.5,-.532,46.082],[5,-.535,46.09],[5.5,-.538,46.098],[6,-.54,46.106],[6.5,-.543,46.114],[7,-.545,46.122],[7.5,-.547,46.13],[8,-.55,46.138],[8.5,-.552,46.146],[9,-.554,46.154],[9.5,-.556,46.162],[10,-.558,46.17],[10.5,-.56,46.178],[11,-.562,46.186],[11.5,-.565,46.194],[12,-.567,46.202],[12.5,-.571,46.21],[13,-.576,46.218],[13.5,-.428,46.226],[14,-.432,46.234],[14.5,-.436,46.242],[15,-.44,46.25],[15.5,-.443,46.258],[16,-.447,46.266],[16.5,-.45,46.274],[17,-.454,46.282],[17.5,-.456,46.29],[18,-.459,46.298]],[[-16,-.463,46.374],[-15.5,-.464,46.382],[-15,-.465,46.39],[-14.5,-.465,46.398],[-14,-.465,46.406],[-13.5,-.464,46.414],[-13,-.463,46.422],[-12.5,-.462,46.43],[-12,-.461,46.438],[-11.5,-.459,46.446],[-11,-.457,46.454],[-10.5,-.455,46.462],[-10,-.452,46.47],[-9.5,-.45,46.478],[-9,-.447,46.486],[-8.5,-.444,46.494],[-8,-.442,46.502],[-7.5,-.439,46.51],[-7,-.436,46.518],[-6.5,-.446,46.526],[-6,-.458,46.534],[-5.5,-.459,46.542],[-5,-.458,46.55],[-4.5,-.457,46.558],[-4,-.456,46.566],[-3.5,-.456,46.574],[-3,-.455,46.582],[-2.5,-.454,46.59],[-2,-.45,46.598],[-1.5,-.435,46.606],[-1,-.422,46.614],[-.5,-.423,46.622],[0,-.425,46.63],[.5,-.427,46.638],[1,-.429,46.646],[1.5,-.432,46.654],[2,-.435,46.662],[2.5,-.438,46.67],[3,-.441,46.678],[3.5,-.445,46.686],[4,-.449,46.694],[4.5,-.453,46.702],[5,-.457,46.71],[5.5,-.461,46.718],[6,-.465,46.726],[6.5,-.469,46.734],[7,-.473,46.742],[7.5,-.476,46.75],[8,-.48,46.758],[8.5,-.483,46.766],[9,-.487,46.774],[9.5,-.49,46.782],[10,-.493,46.79],[10.5,-.496,46.798],[11,-.499,46.806],[11.5,-.502,46.814],[12,-.505,46.822],[12.5,-.508,46.83],[13,-.511,46.838],[13.5,-.514,46.846],[14,-.517,46.854],[14.5,-.52,46.862],[15,-.522,46.87],[15.5,-.524,46.878],[16,-.525,46.886],[16.5,-.527,46.894],[17,-.528,46.902],[17.5,-.528,46.91],[18,-.528,46.918]],[[-28,-.483,57.582],[-27.5,-.484,57.59],[-27,-.486,57.598],[-26.5,-.488,57.606],[-26,-.49,57.614],[-25.5,-.493,57.622],[-25,-.496,57.63],[-24.5,-.499,57.638],[-24,-.502,57.646],[-23.5,-.505,57.654],[-23,-.508,57.662],[-22.5,-.511,57.67],[-22,-.514,57.678],[-21.5,-.517,57.686],[-21,-.52,57.694],[-20.5,-.523,57.702],[-20,-.525,57.71],[-19.5,-.528,57.718],[-19,-.53,57.726],[-18.5,-.531,57.734],[-18,-.533,57.742],[-17.5,-.533,57.75],[-17,-.534,57.758],[-16.5,-.534,57.766],[-16,-.534,57.774],[-15.5,-.534,57.782],[-15,-.533,57.79],[-14.5,-.533,57.798],[-14,-.531,57.806],[-13.5,-.53,57.814],[-13,-.528,57.822],[-12.5,-.526,57.83],[-12,-.524,57.838],[-11.5,-.522,57.846],[-11,-.52,57.854],[-10.5,-.518,57.862],[-10,-.515,57.87],[-9.5,-.513,57.878],[-9,-.511,57.886],[-8.5,-.508,57.894],[-8,-.506,57.902],[-7.5,-.504,57.91],[-7,-.503,57.918],[-6.5,-.501,57.926],[-6,-.499,57.934],[-5.5,-.498,57.942],[-5,-.497,57.95],[-4.5,-.496,57.958],[-4,-.495,57.966],[-3.5,-.495,57.974],[-3,-.495,57.982],[-2.5,-.495,57.99],[-2,-.496,57.998],[-1.5,-.496,58.006],[-1,-.497,58.014],[-.5,-.499,58.022],[0,-.501,58.03],[.5,-.503,58.038],[1,-.505,58.046],[1.5,-.508,58.054],[2,-.511,58.062],[2.5,-.514,58.07],[3,-.517,58.078],[3.5,-.521,58.086],[4,-.525,58.094],[4.5,-.528,58.102],[5,-.532,58.11],[5.5,-.535,58.118],[6,-.539,58.126],[6.5,-.542,58.134],[7,-.545,58.142],[7.5,-.548,58.15],[8,-.551,58.158],[8.5,-.554,58.166],[9,-.557,58.174],[9.5,-.56,58.182],[10,-.563,58.19],[10.5,-.566,58.198],[11,-.569,58.206],[11.5,-.571,58.214],[12,-.574,58.222],[12.5,-.577,58.23],[13,-.58,58.238],[13.5,-.583,58.246],[14,-.586,58.254],[14.5,-.589,58.262],[15,-.592,58.27],[15.5,-.595,58.278],[16,-.598,58.286],[16.5,-.601,58.294],[17,-.604,58.302],[17.5,-.607,58.31],[18,-.61,58.318]]];var at={value:0},fo={value:0},C1={value:1},dc={value:0},yn={value:new B},os={value:new _e(16768951)},as={value:0},pc={value:null},R1={value:null},e5=new _e(16766616),E1=Jn.smoothstep,t5=Jn.clamp;function Eh(i,e,t,n,r){let s=t5((i-8)/11,0,1),o=Math.sin(s*Math.PI),a=E1(i,17.55,20.38),l=E1(i,15.1,18.45),c=E1(i,16.1,18.5)*(1-E1(i,18.5,20.2));at.value=a,dc.value=c;let h=(s-.5)*3.72+1.23;e.position.set(Math.sin(h)*100,26+o*82-13*l,Math.cos(h)*100).normalize().multiplyScalar(345),e.color.copy(e5).lerp(new _e(16773850),o).lerp(new _e(16756066),l*.77).lerp(new _e(10272511),a),e.intensity=(3.31+o*1.08)*(1-a)*(1-.64*c)+.281*a,t.color.set(14150143).lerp(new _e(9350891),c*.72).lerp(new _e(8760305),a),t.groundColor.set(15128253).lerp(new _e(6908813),a),t.intensity=(1.02+o*.11)*(1-a)*(1-.42*c)+.293*a,n.intensity=.235*(1-a)+.135*a,n.color.set(16119807).lerp(new _e(11258623),a),r.toneMappingExposure=1.1+.11*a+.055*c,yn.value.copy(e.position).normalize(),r.shadowMap.needsUpdate=!0}function Ch(i,e){let t=document.createElement("canvas");t.width=t.height=2048;let n=t.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,2048,2048),n.globalCompositeOperation="lighter";function r(x,g,m,w,S){let _=(x+134)*6,R=(g+255)*4.66;n.save(),n.translate(_,R),n.scale(m*6,m*4.66);let C=n.createRadialGradient(0,0,0,0,0,1);for(let[I,E]of[[0,1],[.18,.78],[.52,.24],[.84,.04],[1,0]])C.addColorStop(I,"rgba("+w+","+Math.min(1,E*S)+")");n.fillStyle=C,n.fillRect(-1,-1,2,2),n.restore()}let s="255,0,0",o="0,255,0",a="0,0,255",l=new Ft({color:4409927,metalness:.5,roughness:.4}),c=new Ft({color:16642252,emissive:16759658}),h=[],u=[];for(let[x,g,m]of fc.roads)r(x,m,g>16?21:14,g>16?a:s,.88),u.push([x,g-.035,m,.27]);for(let[x,g,m]of fc.soffit)r(x,m,6.5,o,.32);for(let[x,g]of[[15,-38],[14,-30],[13,-21],[9,-16],[6,-10],[5,-4],[6,2],[10,8],[12,13],[12,40],[8,36],[9,32],[-5,41],[-14,35],[-14,-24],[-16,18],[-14,-4]])r(x,g,8.65,o,.73);for(let x=0;x<5;x++){let g=40-x*20;for(let m of[0,1]){let w=g-(m?8:0),S=uo[m?3:0][224+w],_=S[0]+(m?2.92:-2.93),R=S[1]+.12;if(m&&w<-22&&w>-38)continue;h.push([_,R+2.86,w,.096,5.82,.096],[_+(m?-.58:.58),R+5.77,w,1.3,.118,.176]);let C=_+(m?-1.03:1.03);u.push([C,R+5.7,w,.198]),r(C,w,12,s,.89)}}for(let x of[-27,-9,9,22]){let g=uo[17][Math.min(92,Math.round((x+28)*2))][1];h.push([x,g+2.25,57.7,.096,4.65,.096]),u.push([x,g+4.55,57.7,.17]),r(x,57.7,9,s,.7)}let p=new $e;function d(x,g,m){let w=new gn(x,g,m.length);m.forEach(([S,_,R,C,I=C,E=C],y)=>w.setMatrixAt(y,p.makeScale(C,I,E).setPosition(S,_,R))),i.group.add(w)}d(new ln,l,h),d(new er(1,7,5),c,u);let f=new On(t);return f.flipY=!1,R1.value=f,()=>{c.emissiveIntensity=.05+9*at.value}}var n5=`uniform float evening;uniform vec3 lightNormal;
uniform sampler2D spillMap,pools;uniform vec3 tint;uniform float hueAmount;
varying vec3 xyzSN;
float randSN(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);
 return fract((a.x+a.y)*a.z);
}
float velour(vec2 p){
 vec2 ip=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(randSN(ip),randSN(ip+vec2(1.,0.)),f.x),mix(randSN(ip+vec2(0.,1.)),randSN(ip+vec2(1.)),f.x),f.y);
}
vec3 roadLux(vec3 p){
 vec3 a=texture2D(pools,(p.xz+vec2(134.,255.))*vec2(6.,4.66)/2048.).rgb;
 float ground=1.-smoothstep(4.,10.,p.y);
 return vec3(1.,.584,.28)*(.84*a.r*ground+a.g*ground*.63)+vec3(.94,.85,.74)*.72*a.b*smoothstep(4.,8.,p.y);
}
`;function ls(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey(),r=e>=1e3,s=r?e-1e3:e,o=r&&[48,148,149].includes(s),a="",l="";o?l="outgoingLight+=evening*wall*win*step(.57,lit)*(.13+.54*pow(lit,3.))*mix(vec3(.55,.67,.80),vec3(1.,.596,.28),step(.25,randSN(floor(cell)+31.)));":r&&s===56||!r&&s===116?l="outgoingLight+=evening*vec3(7.2,4.26,1.5);":!r&&(s===2||s===60||s===46)?s===46?l="outgoingLight=mix(outgoingLight,vec3(.018,.056,.091)+.068*outgoingLight,evening);":s===60?l=`
   // Transparent fallback for hardware without HDR framebuffers.
   vec3 led=mix(vec3(1.,.58,.28),tint,hueAmount);
   float rise=mod(xyzSN.y-8.64+2.13,4.267)-2.13;
   outgoingLight=mix(outgoingLight*.55,vec3(.043,.061,.083)+led*.8*exp(-2.*abs(rise)),evening);
   diffuseColor.a=.44;
  `:l=`
   vec3 Nw=inverseTransformDirection(normal,viewMatrix);
   float flatPane=smoothstep(.56,.87,abs(Nw.y));
   float greenhouse=smoothstep(26.9,27.7,xyzSN.z)*smoothstep(12.1,12.72,xyzSN.y);
   float roof=max(flatPane,greenhouse);
   float light=.5+.5*cos(.171*xyzSN.z+.09*xyzSN.x+.064*xyzSN.y);
   vec3 lum=mix(vec3(1.,.61,.332),vec3(1.,.72,.486),light*.45);
   vec3 glazing=lum*mix(.28+.078*light,.048+.017*light,roof)+.041*outgoingLight;
   outgoingLight=mix(outgoingLight*(1.-.28*roof),glazing,evening);
   diffuseColor.a=mix(mix(diffuseColor.a,.55,evening),mix(.175,.135,evening),roof);
  `:!r&&(s===62||s===64)?l="outgoingLight=mix(outgoingLight*.67,vec3(.028,.036,.052)+.03*outgoingLight,evening);":!r&&s===6?(a=`
   float brush=velour(vec2(xyzSN.x+xyzSN.z,xyzSN.y*77.));
   diffuseColor.rgb*=vec3(1.,.995,.987)*(.974+.042*brush);
  `,l=`
   outgoingLight+=evening*vec3(1.,.59,.295)*(.059+.006*sin(xyzSN.z*.26+xyzSN.x*.17));
   diffuseColor.a*=1.-.099*farMask*evening;
  `):!r&&(s===94||s===115)?l="outgoingLight+=evening*vec3(.206,.097,.031)*(.35+roadLux(xyzSN).r);":l=`if(evening>.001){
   vec3 pool=roadLux(xyzSN);
   outgoingLight+=evening*pool*(diffuseColor.rgb*.93+vec3(.032));
   ${!r&&[18,21,77,79,86,118,119,120,14,58].includes(s)?`
   float stepEdge=1.-smoothstep(.0,.30,abs(fract(xyzSN.y/4.29+.434)-.5));
   outgoingLight+=evening*vec3(.126,.067,.027)*stepEdge*diffuseColor.rgb;
   `:""}
  }`,(!r&&[71,73,74,77,78,79,85,86,87,88,90,118,119,120,23,21,18].includes(s)||r&&(s===17||s===19))&&(a=r?`
   vec2 st=xyzSN.xz+xyzSN.y*vec2(.21,.94);
   float pores=velour(st*72.)-.5;
   float cal=velour(st*1.3)-.5;
   diffuseColor.rgb*=vec3(1.,.994,.982)*(.996+.062*cal+.071*pores+.022*(velour(7.7*st)-.5));
  `:`
   vec2 castPlane=xyzSN.xz+xyzSN.y*vec2(.21,.94);
   float cement=velour(castPlane*1.15)-.5;
   float pore=(velour(castPlane*44.)-.5)*(1.-smoothstep(.008,.031,length(fwidth(castPlane))));
   diffuseColor.rgb*=1.+.021*cement+.012*pore;
  `),!r&&[122,120,118,320].includes(s)&&(a=`
   if(${s===320?"true":s===122?"xyzSN.y>8.35":"true"}){
    vec2 p=xyzSN.xz; p=vec2(p.y-.01935*p.x,p.x+.01935*p.y);
    float row=floor(p.y/.157);
    vec2 board=vec2(p.x/2.31+randSN(vec2(row,17.)),p.y/.157);
    vec2 f=fract(board);
    float key=randSN(floor(board));
    float grain=velour(vec2(p.x*1.12,p.y*34.+key*5.+.73*velour(p*1.23)));
    float fiber=velour(vec2(p.x*1.43,p.y*128.+grain));
    vec2 aa=max(fwidth(board),vec2(.0001));
    vec2 edge=min(f,1.-f)/aa;
    float joinery=(1.-smoothstep(.01,.7,min(edge.x,edge.y)))*(1.-smoothstep(.1,.85,aa.y));
    float clarity=1.-smoothstep(.46,1.33,aa.y);
    vec3 cherry=mix(vec3(.407,.181,.078),vec3(.673,.392,.209),mix(.58,.19+.81*key,clarity));
    diffuseColor.rgb=cherry*(1.+(.24*(grain-.5)+.12*(fiber-.5))*clarity-.19*joinery);
   }
  `,l+=" outgoingLight+=evening*vec3(.51,.347,.21)*diffuseColor.rgb;"),!r&&(s===25||s===166)&&(a="diffuseColor.rgb*=vec3(.958,.96,.959)*(.98+.054*velour(xyzSN.xz*.48));"),!r&&[70,75,76,81,83,84,89,91,168].includes(s)&&(a=`
   float moss=velour(xyzSN.xz*.74);
   diffuseColor.rgb=mix(vec3(.062,.136,.034),vec3(.212,.296,.074),moss*.69+.24*velour(xyzSN.xz*4.6))*(.83+.36*velour(xyzSN.xz*65.));
 `),!r&&[2,8,14,18,21,23,62,64,94,110,115,118,119,120,122].includes(s)&&(l+=`
   if(xyzSN.y>6.6){
    vec3 nearPane=texture2D(spillMap,xyzSN.xz*vec2(20.,10.)/1024.+.5).rgb;
    float floorD=mod(xyzSN.y-8.64+2.13,4.267)-2.13;
    float zone=max(nearPane.r*(1.-smoothstep(25.65,26.6,xyzSN.y)),max(nearPane.g*(1.-smoothstep(21.29,22.2,xyzSN.y)),nearPane.b)*smoothstep(10.95,12.37,xyzSN.y));
    vec3 bleeder=mix(vec3(1.,.578,.285),tint,hueAmount);
    float reflected=zone*(.133+.721*exp(-1.9*abs(floorD)));
    reflected*=1.-smoothstep(24.5,26.4,xyzSN.y)*.86;
    outgoingLight+=bleeder*reflected*(.027+evening*1.44)*(.35+.65*diffuseColor.rgb);
    float inside=smoothstep(7.8,8.42,xyzSN.y);
    outgoingLight+=inside*diffuseColor.rgb*vec3(.99,.681,.412)*(.075+.186*evening);
   }`),i.onBeforeCompile=(c,h)=>{t.call(i,c,h),c.uniforms.spillMap=pc,c.uniforms.tint=os,c.uniforms.hueAmount=as,c.uniforms.evening=at,c.uniforms.lightNormal=yn,c.uniforms.pools=R1,c.vertexShader=`varying vec3 xyzSN;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
xyzSN=position;`),c.fragmentShader=n5+c.fragmentShader.replace("#include <roughnessmap_fragment>",a+`
#include <roughnessmap_fragment>`).replace("#include <opaque_fragment>",l+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>n+"|sn"+a+l}function Rh(i,e){let t=new Float32Array(e*16*4),n=new qn(t,16,e,Vt,_n),r=new ot({transparent:!0,depthWrite:!1,side:et,uniforms:{bones:{value:n},night:at},vertexShader:`varying vec2 worldXZ;flat varying int actor;attribute float walker;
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
    }`});r.forceSinglePass=!0;let s=new Ke,o=new Qe(new Float32Array(e*12),3),a=[],l=[];for(let f=0;f<e;f++){let x=f*4;a.push(x,x+1,x+2,x,x+2,x+3),l.push(f,f,f,f)}s.setIndex(a),s.setAttribute("position",o),s.setAttribute("walker",new He(l,1));let c=new Xe(s,r);c.frustumCulled=!1,c.renderOrder=-1,i.add(c);let h,u,p,d;return{begin(f,x,g,m,w){f===0&&s.setDrawRange(0,0),s.setDrawRange(0,(f+1)*6);let S=yn.value;u=-S.x/Math.max(.32,S.y),p=-S.z/Math.max(.32,S.y),h=64*f,d=g;let _=1.8+2.05*Math.abs(u),R=1.8+2.05*Math.abs(p),C=w.x*w.y,I=w.z*w.y;for(let E=0;E<4;E++){let y=u+(E>=2?.5:-.5)*_,v=p+(E===1||E===2?.5:-.5)*R;o.setXYZ(f*4+E,x+y,g+.016+y*C+v*I,m+v)}},point(f,x,g,m,w,S){let _=x.elements,R=_[1]*g+_[5]*m+_[9]*w+_[13]-d,C=h+4*f;t[C]=_[0]*g+_[4]*m+_[8]*w+_[12]+R*u,t[C+1]=_[2]*g+_[6]*m+_[10]*w+_[14]+R*p,t[C+2]=S},end(){o.needsUpdate=!0,n.needsUpdate=!0}}}var{sin:Vn,cos:po,PI:mc,abs:P1,sqrt:i5,max:mo,min:G8}=Math,gc=[1265754,233883,2388331,11849576,1526356,2393748,6198382,4221272,1523523,8759634,7649994,3107182,224116,9681758],Ih=gc.map(i=>new _e(i)),r5=gc.map((i,e)=>Ih[e].clone().lerp(new _e(e%2?15135934:12380918),.145));function Ph(i){return i=i^61^i>>>16,i=Math.imul(i,9),i=i^i>>>4,i=Math.imul(i,668265261),(i^i>>>15)>>>0}function I1(i,e){let t=e*150,n=new Ke,r=Rh(i,e),s=(D,U)=>new Qe(D,U).setUsage(es),o=s(new Float32Array(t*3),3),a=s(new Float32Array(t*3),3),l=s(new Uint32Array(e*282),1);n.setAttribute("position",o),n.setAttribute("color",a),n.setIndex(l);let c=new Bn({vertexColors:!0,side:et,toneMapped:!1}),h=new Xe(n,c);h.frustumCulled=!1,h.name="Sana Nova / scale figures",i.add(h);let u=new $e,p=new _e,d=new B,f=0,x=0,g=0,m=1,w=0,S,_,R,C,I,E;function y(D,U){let k=D*C;o.setXYZ(x,S+m*k+w*C*U*f,_+C*U,R+w*k-m*C*U*f),a.setXYZ(x++,p.r,p.g,p.b)}function v(D,U,k){l.array[g++]=D,l.array[g++]=U,l.array[g++]=k}function M(D,U,k,O,Y,$,ne,de){let ye=x;y(D,U),y(k,O),y(Y,$),y(ne,de),v(ye,ye+1,ye+2),v(ye,ye+2,ye+3)}function T(D,U,k,O,Y,$=Y){let ne=k-D,de=O-U,ye=1/i5(1e-6+ne*ne+de*de),Pe=de*ye,ee=-ne*ye;D+=ee*Y*.48,U-=Pe*Y*.48,k-=ee*$*.48,O+=Pe*$*.48,M(D-Y*Pe,U-Y*ee,D+Y*Pe,U+Y*ee,k+$*Pe,O+$*ee,k-$*Pe,O-$*ee)}function P(D,U,k,O){r.point(D,u,U,k,0,O)}function F(D,U,k,O,Y,$,ne,de,ye,Pe,ee){let X=ee.identity,te=Ph(X*53+14),le=Ph(X+378),Se=ye===2,fe=ye===0,Ne=!!ee.job||ee.coat;C=ne,S=U,_=k,R=O;let xt=Ne?ee.job==="barista"?1:5:(te>>>7)%gc.length;p.copy(Ih[xt]).lerp(r5[xt],at.value),u.set(m*ne,0,-w*ne,U,0,ne,0,k,w*ne,0,m*ne,O,0,0,0,1),r.begin(D,U,k,O,fe?de:d);let N=m*Vn(Y)+w*po(Y),Ue=1-N*N,ae=N*(1.36-.36*N*N),Ie=Ne?7:le%9,pe=Ie===0||Ie===1||Ie===4,it=Ie===3||Ie===6,Te=Pe*(1.28+le%7*.104)+X*4.57,Ge=.5+.5*Vn(Te*.83),vt=2*mc*$,gt=Vn(vt),L=po(vt),b=ee.action==="coffee"||ee.action==="food",W=ee.action==="coffee",j=b?mo(0,Vn(.68*Te))**4:0,ie=!b&&!Ne&&!fe&&!Se&&le%7===2,q=Se?(ee.step??.44)/ne+.105:fe?.968-.023*po(2*vt):.987,xe=fe?.015*gt:Se?0:.008*Vn(Te*.77)+(le%2?.018:-.017),he=Ne?.071+.06*Ge:Se?le%3===0?-.122+.055*Ge:.044+.092*Ge:fe?.071:.017+.024*(Ge-.45),be=xe+ae*he+(fe?.014*L:.009*Vn(Te*.55)),Re=q+.562+(fe?0:.006*Vn(Te)),re=be+.022*ae,ce=(.898+te%12*.018)*(E?1.14:1),Fe=ce*(.101+.054*Ue+(it?.019:0)),Ae=(pe?.072:.092)*ce+.019*Ue,me=ce*(.102+.023*Ue),ke=Re-.105,z=re+ae*(.018+(Ne?.017:0)+.019*j),se=Re+.137-.031*j-.028*P1(he),ue=(Ie===0?.063:.059)*ce;T(re,Re-.044,z,se-.063,.024*ce,.024*ce);let we=x;for(let K=0;K<12;K++){let Q=mc*2*K/12,ve=po(Q);y(z+ue*(1+.23*ve)*Vn(Q)+.011*ve*ae,se+.099*ve),K>=2&&v(we,we+K-1,we+K)}if(P(0,z,se+.023,.063),P(1,re,Re,.039),P(2,be,ke,Fe),P(3,xe,q,.097),M(re-.026,Re+.03,re+.026,Re+.03,be+Fe,ke,be-Fe,ke),M(be-Fe,ke,be+Fe,ke,xe+Ae,q+.153,xe-Ae,q+.153),M(xe-Ae,q+.154,xe+Ae,q+.154,xe+me,q-.046,xe-me,q-.046),pe&&!Se){let K=Ie!==4,Q=q-(K?.63:.384),ve=(K?.286:.218)*(fe?1+.26*P1(ae*gt):1),De=xe-(fe?.077*ae:.015*ae);M(xe-Ae,q+.158,xe+Ae,q+.158,De+ve,Q+.046,De-ve,Q+.046),M(De-ve,Q+.046,De+ve,Q+.046,De+ve*.71,Q-.026,De-ve*.72,Q-.026)}else if(!Se&&(it||Ne)){let K=Ne?.146:.179;M(xe-Ae,q+.17,xe+Ae,q+.17,xe+K,q-.23,xe-K,q-.21)}for(let K=-1;K<=1;K+=2){let Q=K<0?4:10,ve=K*(.018+.054*Ue),De=xe+ve,ct=q+.015,Je,Ut,Bt,Pn;if(Se)Je=De+.435*ae+K*(.02+.052*Ue),Ut=q-.023+.021*K,Bt=Je+ae*(le%3===0?.164:.045)+K*(.086+.023*Ue),Pn=.045,pe&&(M(De-.063,q+.138,De+.052,q+.16,Je+.117*ae,Ut+.056,Je+.018*ae,Ut-.067),M(De-.055,q+.085,Je+.078*ae,Ut+.065,Je-.003*ae,Ut-.102,De-.086,q-.065));else if(fe){let ut=K*gt,Rt=mo(0,K*L),Wn=.674*Math.asin(ut)/mc-.093*Rt+.118*ut*Rt;Bt=K*(.04+.059*Ue)+ae*Wn,Pn=.043+.172*Rt*Rt+.008*ut*ut,Je=De*.55+Bt*.45+ae*(.207*Rt+.016),Ut=(q+Pn)*.496+.083*ut*Rt}else Je=De+K*.02+.022*ae,Bt=K*(.078+.038*Ue+te%7*.008)+ae*(le%2?-.028:.039),Ut=.49,Pn=.045;T(De,ct,Je,Ut,.053*ce,.032*ce),T(Je,Ut,Bt,Pn,.033*ce,.023*ce);let Qn=Bt+ae*.111+K*Ue*.082;T(Bt,.022+Pn-.045,Qn,Pn-.021,.021,.017),P(Q,De,ct,.052),P(Q+1,Je,Ut,.032),P(Q+2,Bt,Pn,.029);let Gi=be+K*Fe*.86,rn=Gi+K*(.05+.016*Ue),hn=ke-.296,st=rn+K*.032,ht=hn-.276;if(fe){let ut=-gt*K;rn+=ae*(ut*.168-.049),hn+=.042*ut*ut,st+=ae*(ut*.31+.044),ht+=.175*mo(0,ut)+.059*P1(ut)}else if(ee.dog&&K===1)rn+=ae*.064,st+=ae*.29,ht+=.071;else if(Ne)rn+=ae*.066,hn+=.012,st=rn+ae*(.217+.103*Ge)+.079*K,ht=hn+.101*Vn(Te+K*1.65)+.018;else if(K===1&&(b||ie))rn=be+ae*(.122+.119*j)+.144*Ue,hn+=.019+.121*j,st=be+ae*(.387-.234*j)+Ue*.135,ht=hn+(ie?.146:.018+.206*j),W?(M(st-.041,ht-.049,st+.041,ht-.049,st+.056,ht+.069,st-.056,ht+.069),T(st-.06,ht+.07,st+.06,ht+.07,.012)):ie?T(st,ht-.028,st-.044*ae,ht+.102,.015):T(st-.053,ht+.023,st+.065,ht+.027,.034,.026);else if(Se||K===(le%2?1:-1)&&te%5!==0){let ut=Se&&K===-1?.17*Ge:.37*Ge;rn+=ae*(Se?.098:.05),st=rn+ae*.24+K*.115*Ue,ht=hn-.142+ut}else K<0&&le%4===0&&(M(st-.082,ht-.063,st+.105,ht-.063,st+.116,ht-.318,st-.085,ht-.294),T(st-.056,ht-.09,st,ht,.011),T(st+.06,ht-.09,st,ht,.011));if(T(Gi,ke,rn,hn,.038*ce,.024*ce),T(rn,hn,st,ht,.024*ce,.019*ce),ee.dog&&K===1){let ut=1.24*ae+Ue*.53,Rt=.264+.022*Vn(4*vt),Wn=P1(ae)*.71+.29;T(st,ht,ut,Rt+.026,.006),M(ut-.205*Wn,Rt+.05,ut+.14*Wn,Rt+.081,ut+.138*Wn,Rt-.063,ut-.166*Wn,Rt-.053);let vr=ut+.167*ae;T(vr,Rt+.133,vr+.079*ae,Rt+.022,.068,.064),T(vr-.025*ae,Rt+.115,vr-.076*ae,Rt+.231,.035,.003),T(ut-.166*ae,Rt+.013,ut-.296*ae,Rt+.147,.025,.012);for(let xs of[-1,1])for(let Co of[-1,1]){let Ro=ut+xs*.131*Wn,X1=.033+.069*mo(0,Co*xs*po(vt*1.84));T(Ro,Rt,Ro+Co*.107*Vn(vt*1.84)*xs,X1,.026,.019)}}P(Q+3,Gi,ke,.038),P(Q+4,rn,hn,.025),P(Q+5,st,ht,.022)}}return{start(D){x=g=0,D&&(f=D.isPerspectiveCamera?0:.41*mo(0,1-D.matrixWorld.elements[5]/.57)**2,m=D.matrixWorld.elements[0],w=D.matrixWorld.elements[2],E=!D.isPerspectiveCamera&&D.top-D.bottom>55)},pose:F,end(){if(x>t||g>l.count)throw Error("Scale figure batch overflow");n.setDrawRange(0,g);for(let D of[o,a,l])D.clearUpdateRanges(),D.addUpdateRange(0,D===l?g:3*x),D.needsUpdate=!0;r.end()}}}var Lh=[[[4.588,.319,3.068],[4.437,.318,2.798],[4.287,.294,2.527],[4.136,.27,2.257],[3.986,.245,1.986],[3.836,.221,1.715],[3.685,.197,1.445],[3.535,.173,1.174],[3.384,.149,.904],[3.234,.126,.633],[3.114,.102,.323],[2.994,.077,.012],[2.874,.051,-.298],[2.754,.026,-.609],[2.634,.055,-.919],[2.514,.055,-1.229],[2.394,.055,-1.54],[2.274,.055,-1.85],[2.185,.055,-2.171],[2.096,.055,-2.492],[2.007,.055,-2.813],[1.918,.055,-3.134],[1.829,.055,-3.456],[1.74,.055,-3.777],[1.651,.055,-4.098],[1.562,.055,-4.419],[1.473,.055,-4.74],[1.384,.055,-5.061],[1.361,.055,-5.364],[1.339,.055,-5.667],[1.317,.055,-5.97],[1.295,.055,-6.273],[1.273,.055,-6.575],[1.251,.055,-6.878],[1.229,.055,-7.181],[1.206,.055,-7.484],[1.184,.055,-7.787],[1.162,.055,-8.09],[1.175,.055,-8.405],[1.188,.055,-8.72],[1.201,.055,-9.035],[1.214,.055,-9.35],[1.228,.055,-9.664],[1.241,.055,-9.979],[1.254,.055,-10.294],[1.267,.055,-10.609],[1.335,.055,-10.925],[1.404,.055,-11.241],[1.472,.055,-11.557],[1.54,.055,-11.874],[1.609,.055,-12.19],[1.677,.055,-12.506],[1.745,.055,-12.822],[1.814,.055,-13.138],[1.882,.055,-13.454],[1.986,.055,-13.739],[2.089,.055,-14.024],[2.193,.055,-14.31],[2.296,.055,-14.595],[2.4,.055,-14.88],[2.503,.055,-15.165],[2.607,.055,-15.45],[2.711,.055,-15.735],[2.865,.055,-16.006],[3.02,.055,-16.277],[3.174,.055,-16.548],[3.329,.055,-16.819],[3.484,.055,-17.09],[3.638,.055,-17.36],[3.793,.055,-17.631],[3.948,.055,-17.902],[4.102,.055,-18.173],[4.294,.055,-18.418],[4.485,.055,-18.664],[4.677,.055,-18.909],[4.868,.055,-19.154],[5.06,.055,-19.399],[5.251,.055,-19.645],[5.443,.055,-19.89],[5.634,.055,-20.135]],[[2.268,4.438,7.113],[2.097,4.438,6.862],[1.926,4.438,6.61],[1.755,4.438,6.359],[1.584,4.438,6.107],[1.412,4.438,5.856],[1.241,4.438,5.604],[1.07,4.438,5.353],[.902,4.438,5.088],[.735,4.438,4.824],[.567,4.438,4.559],[.4,4.438,4.294],[.232,4.438,4.03],[.064,4.438,3.765],[-.103,4.438,3.5],[-.271,4.438,3.236],[-.438,4.438,2.971],[-.606,4.438,2.706],[-.774,4.438,2.442],[-.941,4.438,2.177],[-1.066,4.438,1.888],[-1.192,4.438,1.599],[-1.317,4.438,1.311],[-1.442,4.438,1.022],[-1.567,4.438,.733],[-1.692,4.438,.444],[-1.817,4.438,.156],[-1.942,4.438,-.133],[-2.067,4.438,-.422],[-2.168,4.438,-.726],[-2.269,4.438,-1.031],[-2.369,4.438,-1.335],[-2.47,4.438,-1.64],[-2.57,4.438,-1.944],[-2.671,4.438,-2.249],[-2.771,4.438,-2.553],[-2.872,4.438,-2.857],[-2.972,4.438,-3.162],[-3.073,4.438,-3.466],[-3.124,4.438,-3.747],[-3.174,4.438,-4.029],[-3.225,4.438,-4.31],[-3.275,4.438,-4.591],[-3.326,4.438,-4.872],[-3.376,4.438,-5.153],[-3.629,4.438,-5.334],[-3.882,4.438,-5.515],[-4.134,4.438,-5.696],[-4.387,4.438,-5.877],[-4.639,4.438,-6.058],[-4.892,4.438,-6.239],[-5.145,4.438,-6.42],[-5.181,4.438,-6.748],[-5.218,4.54,-7.076],[-5.255,4.54,-7.404],[-5.292,4.54,-7.732],[-5.328,4.54,-8.061],[-5.365,4.54,-8.389],[-5.402,4.54,-8.717],[-5.439,4.692,-9.045],[-5.475,4.692,-9.373],[-5.512,4.692,-9.702],[-5.549,4.692,-10.03],[-5.586,4.692,-10.358],[-5.622,4.845,-10.686],[-5.573,4.845,-11.017],[-5.523,4.845,-11.348],[-5.474,4.845,-11.679],[-5.424,4.845,-12.01],[-5.375,4.997,-12.341],[-5.325,4.997,-12.672],[-5.276,4.997,-13.002],[-5.226,4.997,-13.333],[-5.177,5.149,-13.664],[-5.127,5.149,-13.995],[-5.078,5.149,-14.326],[-5.028,5.149,-14.657],[-4.979,5.149,-14.988],[-4.898,5.302,-15.289],[-4.818,5.302,-15.591],[-4.737,5.302,-15.893],[-4.657,5.302,-16.195],[-4.576,5.302,-16.497],[-4.496,5.454,-16.799],[-4.415,5.454,-17.101],[-4.335,5.454,-17.403],[-4.254,5.454,-17.705],[-4.173,5.454,-18.006],[-4.093,5.607,-18.308],[-4.012,5.607,-18.61],[-3.889,5.607,-18.916],[-3.765,5.607,-19.222],[-3.642,5.607,-19.527],[-3.518,5.759,-19.833],[-3.395,5.759,-20.139],[-3.271,5.759,-20.445],[-3.147,5.759,-20.75],[-3.024,5.759,-21.056],[-2.9,5.911,-21.362],[-2.777,5.911,-21.667],[-2.614,5.911,-21.898],[-2.45,5.911,-22.128],[-2.287,5.911,-22.358],[-2.124,6.064,-22.588],[-1.961,6.064,-22.819]],[[-8.283,4.438,10.998],[-8.619,4.438,10.992],[-8.955,4.438,10.985],[-9.291,4.438,10.979],[-9.627,4.438,10.972],[-9.963,4.438,10.966],[-10.299,4.387,10.959],[-10.635,4.388,10.953],[-10.971,4.388,10.946],[-11.298,4.388,10.916],[-11.626,4.388,10.886],[-11.953,4.388,10.855],[-12.281,4.388,10.825],[-12.608,4.388,10.795],[-12.936,4.388,10.764],[-13.263,4.388,10.734],[-13.581,4.388,10.742],[-13.899,4.388,10.75],[-14.216,4.388,10.757],[-14.534,4.388,10.765],[-14.851,4.388,10.773],[-15.169,4.388,10.781],[-15.487,4.388,10.789],[-15.804,4.388,10.797],[-16.122,4.388,10.805],[-16.439,4.388,10.812],[-16.757,4.388,10.82],[-17.075,4.388,10.828],[-17.381,4.388,10.724],[-17.687,4.388,10.62],[-17.993,4.388,10.516],[-18.299,4.388,10.412],[-18.287,4.388,10.114],[-18.275,4.388,9.815],[-18.263,4.388,9.517],[-18.251,4.388,9.218],[-18.239,4.388,8.92],[-18.227,4.388,8.621],[-18.215,4.388,8.323],[-18.203,4.388,8.024],[-18.191,4.388,7.725],[-18.157,4.388,7.395],[-18.122,4.388,7.064],[-18.088,4.388,6.733],[-18.053,4.388,6.402],[-18.019,4.388,6.071],[-17.985,4.388,5.741],[-17.95,4.388,5.41],[-17.916,4.388,5.079],[-17.881,4.388,4.748],[-17.847,4.388,4.417],[-17.813,4.388,4.087],[-17.778,4.388,3.756],[-17.772,4.388,3.43],[-17.766,4.388,3.104],[-17.759,4.388,2.778],[-17.753,4.388,2.451],[-17.747,4.388,2.125],[-17.74,4.388,1.799],[-17.734,4.388,1.473],[-17.728,4.388,1.147],[-17.721,4.388,.821],[-17.715,4.388,.495],[-17.709,4.388,.169],[-17.702,4.388,-.158],[-17.696,4.388,-.484],[-17.69,4.388,-.81],[-17.683,4.388,-1.136],[-17.677,4.388,-1.462],[-17.671,4.388,-1.788],[-17.642,4.388,-2.101],[-17.614,4.388,-2.414],[-17.585,4.388,-2.728],[-17.557,4.388,-3.041],[-17.529,4.388,-3.354],[-17.5,4.388,-3.667],[-17.472,4.388,-3.98],[-17.443,4.388,-4.293],[-17.415,4.388,-4.607],[-17.386,4.388,-4.92],[-17.358,4.388,-5.233],[-17.329,4.388,-5.546],[-17.301,4.388,-5.859],[-17.272,4.388,-6.172]],[[3.967,.319,3.28],[3.817,.303,3.01],[3.666,.28,2.739],[3.516,.256,2.469],[3.366,.233,2.198],[3.215,.209,1.928],[3.065,.186,1.657],[2.915,.163,1.386],[2.764,.14,1.116],[2.614,.118,.845],[2.494,.094,.535],[2.374,.07,.224],[2.254,.046,-.086],[2.134,.021,-.396],[2.014,.055,-.707],[1.894,.055,-1.017],[1.773,.055,-1.328],[1.653,.055,-1.638],[1.573,.055,-1.935],[1.492,.055,-2.232],[1.411,.055,-2.529],[1.33,.055,-2.826],[1.249,.055,-3.123],[1.168,.055,-3.42],[1.088,.055,-3.717],[1.007,.055,-4.014],[.926,.055,-4.311],[.845,.055,-4.608],[.764,.055,-4.905],[.742,.055,-5.224],[.721,.055,-5.544],[.699,.055,-5.864],[.677,.055,-6.184],[.655,.055,-6.503],[.633,.055,-6.823],[.612,.055,-7.143],[.59,.055,-7.463],[.568,.055,-7.782],[.546,.055,-8.102],[.559,.055,-8.424],[.573,.055,-8.746],[.586,.055,-9.068],[.599,.055,-9.39],[.612,.055,-9.711],[.625,.055,-10.033],[.639,.055,-10.355],[.652,.055,-10.677],[.72,.055,-10.999],[.789,.055,-11.322],[.857,.055,-11.644],[.926,.055,-11.966],[.994,.055,-12.289],[1.063,.055,-12.611],[1.131,.055,-12.933],[1.2,.055,-13.256],[1.268,.055,-13.578],[1.372,.055,-13.884],[1.476,.055,-14.19],[1.58,.055,-14.496],[1.684,.055,-14.803],[1.788,.055,-15.109],[1.892,.055,-15.415],[1.996,.055,-15.721],[2.1,.055,-16.027],[2.267,.055,-16.304],[2.434,.055,-16.581],[2.602,.055,-16.858],[2.769,.055,-17.134],[2.936,.055,-17.411],[3.103,.055,-17.688],[3.27,.055,-17.965],[3.438,.055,-18.242],[3.605,.055,-18.519],[3.796,.055,-18.77],[3.988,.055,-19.022],[4.18,.055,-19.273],[4.371,.055,-19.525],[4.563,.055,-19.776],[4.754,.055,-20.028],[4.946,.055,-20.279],[5.138,.055,-20.531]],[[1.702,4.438,7.438],[1.531,4.438,7.187],[1.36,4.438,6.935],[1.188,4.438,6.684],[1.017,4.438,6.432],[.846,4.438,6.181],[.675,4.438,5.93],[.504,4.438,5.678],[.336,4.438,5.414],[.168,4.438,5.149],[.001,4.438,4.884],[-.167,4.438,4.62],[-.335,4.438,4.355],[-.502,4.438,4.09],[-.67,4.438,3.826],[-.837,4.438,3.561],[-1.005,4.438,3.296],[-1.173,4.438,3.032],[-1.34,4.438,2.767],[-1.508,4.438,2.502],[-1.639,4.438,2.201],[-1.77,4.438,1.9],[-1.901,4.438,1.598],[-2.032,4.438,1.297],[-2.163,4.438,.996],[-2.294,4.438,.694],[-2.426,4.438,.393],[-2.557,4.438,.092],[-2.688,4.438,-.21],[-2.788,4.438,-.514],[-2.889,4.438,-.819],[-2.989,4.438,-1.123],[-3.09,4.438,-1.428],[-3.191,4.438,-1.732],[-3.291,4.438,-2.036],[-3.392,4.438,-2.341],[-3.492,4.438,-2.645],[-3.593,4.438,-2.95],[-3.693,4.438,-3.254],[-3.733,4.438,-3.524],[-3.772,4.438,-3.794],[-3.812,4.438,-4.063],[-3.852,4.438,-4.333],[-3.891,4.438,-4.603],[-4.126,4.438,-4.796],[-4.36,4.438,-4.99],[-4.594,4.438,-5.183],[-4.829,4.438,-5.377],[-5.063,4.438,-5.571],[-5.297,4.438,-5.764],[-5.532,4.438,-5.958],[-5.766,4.438,-6.151],[-5.804,4.438,-6.476],[-5.841,4.438,-6.801],[-5.879,4.438,-7.126],[-5.917,4.54,-7.451],[-5.955,4.54,-7.776],[-5.992,4.54,-8.101],[-6.03,4.54,-8.425],[-6.068,4.54,-8.75],[-6.106,4.692,-9.075],[-6.143,4.692,-9.4],[-6.181,4.692,-9.725],[-6.219,4.692,-10.05],[-6.257,4.692,-10.375],[-6.294,4.692,-10.699],[-6.248,4.845,-11.011],[-6.202,4.845,-11.322],[-6.156,4.845,-11.633],[-6.11,4.845,-11.944],[-6.064,4.845,-12.255],[-6.018,4.997,-12.567],[-5.972,4.997,-12.878],[-5.926,4.997,-13.189],[-5.88,4.997,-13.5],[-5.834,4.997,-13.812],[-5.788,5.149,-14.123],[-5.742,5.149,-14.434],[-5.696,5.149,-14.745],[-5.65,5.149,-15.057],[-5.564,5.149,-15.372],[-5.479,5.302,-15.688],[-5.393,5.302,-16.004],[-5.308,5.302,-16.32],[-5.222,5.302,-16.636],[-5.137,5.302,-16.951],[-5.051,5.454,-17.267],[-4.966,5.454,-17.583],[-4.88,5.454,-17.899],[-4.795,5.454,-18.215],[-4.71,5.607,-18.53],[-4.624,5.607,-18.846],[-4.5,5.607,-19.157],[-4.377,5.607,-19.469],[-4.253,5.607,-19.78],[-4.129,5.759,-20.091],[-4.006,5.759,-20.403],[-3.882,5.759,-20.714],[-3.758,5.759,-21.025],[-3.635,5.759,-21.337],[-3.511,5.911,-21.648],[-3.387,5.911,-21.959],[-3.214,5.911,-22.208],[-3.042,5.911,-22.457],[-2.869,5.911,-22.706],[-2.696,6.064,-22.954],[-2.523,6.064,-23.203]]];var xo=(i,e,t,n=2)=>{let r=n===2?.05656:.056,s=i-58,o=e-(n===2?775:n===1?784:778);return[17.73+r*(o+.01935*s),t,41.865+r*(-s+.01935*o)]};function hr(i,e,t){i.push({point:e,look:t},{point:t,look:e})}function go(i,e,t){let n=i.map(o=>new B(...o)),r=[0];for(let o=1;o<n.length;o++)r.push(r[o-1]+n[o].distanceTo(n[o-1]));let s=r.at(-1);return{speed:e,offset:t,move(o,a,l){let c=(t*s+o*e)%(2*s),h=Math.min(c,2*s-c),u=1;for(;u<r.length-1&&r[u]<h;)u++;a.lerpVectors(n[u-1],n[u],(h-r[u-1])/(r[u]-r[u-1])),l.subVectors(n[Math.min(u+1,n.length-1)],n[Math.max(u-2,0)]).normalize();let p=Math.min(1,Math.min(h,s-h)/.46);return Math.atan2(l.x,l.z)+(c>s?Math.PI:0)+(c>s?-1:1)*(1-p)*Math.PI*.5}}}function Dh(){let i=[],e=(t,n,r)=>xo(t,n,r,0);hr(i,e(701,438,4.438),e(715,430,4.438)),hr(i,e(846,414,4.438),e(830,423,4.438)),hr(i,e(872,565,.065),e(887,551,.065)),hr(i,e(414,421,2.559),e(406,441,2.559)),i.push({point:e(1132,684,1.234),look:e(1143,657,1.234),seat:!0,step:.31},{point:e(1147,679,1.234),look:e(1121,651,1.234),seat:!0,step:.31});for(let[t,n,r]of[[0,1.11,.18],[3,1.02,1.37],[1,.88,.27],[4,.83,1.19],[2,.91,.27]])i.push(go(Lh[t],n,r));return hr(i,[9.24,1.031,31.98],[10.18,1.042,31.73]),i.push(go([[5.91,1.084,40.91],[6.53,1.084,37.25],[7.96,1.084,34.53]],.93,.36)),i.push(go([[15.17,.473,41.91],[15.69,.473,38.32],[16.52,.473,33.34]],1.05,.48)),i}function L1(i,e,t,n){let r=new Mt;i.add(r);let s=I1(r,e),o=new B,a=new B,l=new Li,c=new $e,h=new Nn(new B,1.38),u=0;return(p,d,f)=>{if(f&&(f.updateMatrixWorld(),l.setFromProjectionMatrix(c.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse))),r.visible=d.length>0,!r.visible)return;s.start(f);let x=0;for(let g=0;g<d.length;g++){let m=d[g];m.identity===void 0&&(m.identity=g+7183);let w=m.identity,S;if(m.move?S=m.move(p,o,a):(o.fromArray(m.point),a.fromArray(m.look).sub(o),a.y=0,a.normalize(),S=Math.atan2(a.x,a.z)+.052*Math.sin(p*1.29+w*3)),n&&o.y>=n.constant||f&&(h.center.copy(o),h.center.y+=.87,!l.intersectsSphere(h)))continue;let _=.893+.126*(w*11%23/22);s.pose(x++,o.x,o.y+.009,o.z,S,p*(m.speed||1)/1.33+w*.557,_,a,m.move?0:m.seat?2:1,p,m)}if(x===0){r.visible=!1;return}s.end(),u!==r.children.length&&(r.traverse(g=>{t&&g.layers.set(1),g.isMesh&&n&&g.material.isMeshBasicMaterial&&(g.material.clippingPlanes=[n])}),u=r.children.length)}}function Uh(i,{part:e,table:t,stand:n,wall:r,talk:s,walk:o,chair:a,desk:l,meeting:c,round:h,pot:u,clinic:p}){let d=f=>f.forEach(x=>r(...x));if(i===0){d([[678,92,678,310],[678,192,805,192],[680,227,872,227,165],[678,398,678,537],[870,95,870,248],[870,341,870,437],[1433,350,1433,648],[1433,651,1575,651],[1387,348,1387,445,56],[1387,445,1430,445],[1389,399,1430,399],[910,93,910,162],[972,93,972,162],[874,161,1010,161,28],[942,93,942,161]]),n(774,352,92,14),n(733,341,11,18),n(815,341,11,18),n(774,269,94,84,12165505,1.16),a(766,340,766,390,!0),a(781,340,781,390),h(564,410,9,3),h(602,477,9,4,2),c(649,424,14,29,2,3),n(905,372,11,52);for(let f=0;f<4;f++)a(918,353+13*f,905,353+13*f,f%2===0);for(let f of[1069,1116])for(let x of[340,375])t(f,x,27,15);t(962,301,26,14),t(1012,345,14,27);for(let f=0;f<4;f++)e(949+f*9.1,275,1.4,20,0,1.36,9852726),e(1011,300+f*8,20,1.4,0,1.36,9852726);for(let f=0;f<7;f++)e(1060+f*8,281,1.44,23,0,1.36,9852726);n(1250,398,140,6),n(1252,355,76,5),n(1397,539,5,94),n(1350,473,6,144);for(let f=0;f<3;f++)a(1195+f*14,388,1195+f*14,403,f===1),a(1385,555+f*14,1400,555+f*14,f===2);t(1299,453,32,32),u(654,112),u(1156,329),u(1413,606),s(740,383,757,390),s(945,223,963,236),s(1233,373,1253,377),s(1341,551,1329,528),o([[948,422],[948,389],[961,337],[992,321]],.23),o([[602,362],[588,317],[581,239],[609,186]],.77)}else if(i===2){c(103,538,25,109,7,9),n(103,644,78,8),n(103,681,82,8),h(69,737,13,3),h(111,767,13,4,2),h(165,754,13,3,2),n(245,696,67,12),n(250,749,74,10),a(237,710,237,690,!0),a(255,710,255,690),c(394,427,27,44,3,2);for(let f of[512,566,641,695,766])for(let x of[366,394,422])l(x,f,0,f===566||f===695?-1:1,(x+f)%5===1);for(let f of[257,336,364,444,473,550])l(524,f,1,0,f===364||f===550),l(570,f,-1,0,f===257||f===473);c(528,633,21,66,5,0),h(429,217,13,4,1),h(406,284,12,4),u(451,173),u(618,163),u(332,473),u(127,710),s(181,584,196,580),s(463,348,475,369),o([[331,731],[333,584],[331,504],[334,452],[333,395]],.2),o([[469,740],[464,652],[478,494],[478,283],[477,225]],.45),o([[618,227],[617,380],[617,508],[617,539]],.9)}else if(i===3){d([[216,439,355,439,111],[355,312,355,451,117],[394,414,460,336],[460,336,466,156,58],[466,199,516,199],[516,199,516,294,35],[466,248,512,248],[466,293,516,293],[356,516,490,516],[356,516,356,756,42],[357,756,490,756],[448,519,448,754],[490,520,490,755,76],[448,579,490,579],[448,637,490,637],[448,697,490,697],[518,406,592,406],[519,406,519,459],[519,459,591,459,54],[592,406,592,459],[560,556,653,556],[559,556,559,619,49],[559,614,617,614],[559,614,524,759,46],[545,670,601,670],[537,725,590,725],[525,760,590,760],[945,94,945,182,40],[944,138,1e3,138],[944,182,1e3,182],[944,318,944,438],[944,318,1004,318,30],[1004,318,1004,442],[1057,318,1057,451],[1004,318,1057,318,12],[1122,360,1122,479,26],[1122,360,1211,404],[1211,404,1301,484],[1211,404,1211,541,68],[1211,517,1302,517,67],[1301,484,1301,588,45],[1247,589,1302,589],[1276,318,1276,392],[1276,392,1320,438],[1320,438,1533,438,15],[1356,344,1356,436],[1407,349,1407,438],[1471,356,1471,438],[1432,473,1541,473],[1431,474,1431,649,31],[1345,511,1429,511],[1345,511,1345,718,89],[1346,589,1422,589],[1346,623,1422,623],[1346,653,1422,653],[1421,511,1421,718,87],[1345,718,1423,718]]);for(let f of[129,175,224,271,318])l(436,f,1,0,f===175||f===271,!0);l(403,316,1,0,!0,!0),l(280,411,1,0,!1,!0),l(310,411,1,0,!0,!0);for(let f of[566,613,661,708])l(395,f,1,0,f===566||f===661,!0),l(422,f,1,0,f===708,!0),l(467,f,-1,0,f===613,!0);for(let[f,x]of[[576,579],[603,579],[573,637],[598,637],[552,695],[581,695],[549,748],[575,748]])l(f,x,0,-1,f%3===0,!0);c(674,126,13,24,2,1),h(733,111,9,3),h(608,196,11,3,2),h(574,322,9,3),c(541,380,24,12,2),h(547,430,12,3,2),c(563,502,14,29,2),n(781,398,46,10,13146995,.8),a(780,418,780,398,!0),a(799,417,799,398);for(let f=830;f<870;f+=13)a(f,108,f,130);l(981,109,-1,0,!0),l(981,166,1,0),c(976,265,46,16,3,3),h(1081,445,10,3),h(1152,249,10,3);for(let f=0;f<3;f++)h(1176+f*33,279+f*19,9,3,f===1?1:0);c(969,363,13,28,3,2),l(1031,343,0,-1),l(1041,374,-1,0),t(1166,456,22,31),n(1203,470,7,45),n(1238,503,26,10);for(let f of[1328,1390,1455,1484])l(f,378,f===1484?1:-1,0,f===1328);for(let[f,x]of[[1474,580],[1524,567],[1497,533]])h(f,x,12,4,f===1474?2:0);n(1494,638,106,11),n(1391,517,57,9),n(1411,547,9,55);for(let[f,x]of[[657,114],[513,476],[1080,275],[1255,370],[1320,470],[1510,732],[393,534]])u(f,x);s(158,631,181,631),s(549,548,531,540),s(566,262,586,255),s(1043,258,1051,280),o([[425,459],[444,437],[496,378],[516,318],[541,246]],.41),o([[625,361],[649,286],[653,216],[655,167]],.57),o([[1123,225],[1115,264],[1108,315],[1086,359],[1084,399]],.21)}else if(i===4){for(let f of[559,617,673,733])l(387,f,1,0,f===617,!0),l(425,f,-1,0,f===559,!0),l(470,f,-1,0,!1,!0);c(554,433,39,14,2,3),c(573,591,18,55,4);for(let f of[540,571])l(f,712,0,-1,f===540,!0);for(let f of[234,287,341])l(523,f,1,0,!0,!0);h(408,422,14,4,2),u(400,460);for(let f of[989,1026])l(f,363,0,1,f===989,!0);for(let f of[1320,1376,1440,1502])p(f,397),n(f,366,24,8),a(f+14,399,f,399,f===1440,!0);p(1190,457,!0),p(1244,550,!0);for(let f of[548,613,684])p(1382,f,!0),a(1363,f,1382,f,f===548,!0);for(let f of[922,942,962,982,1002])a(f,127,f,170,f===922||f===962);n(1082,284,67,13),n(1113,307,9,36),h(980,230,14,4,2),h(1171,307,10,3);for(let f of[539,612,945,1169])u(f,246);s(1073,259,1096,263),s(1316,503,1324,482),o([[944,243],[1020,248],[1119,253],[1155,273]],.46),o([[491,287],[492,354],[499,412],[498,478]],.54)}else if(i===5){for(let f=0;f<10;f++)for(let x=0;x<7;x++){let g=1237+f*21,m=368+x*28+(x>2?27:0);g<1300&&m>465||g<1340&&m>518||a(g,m,1490,m,(4*x+f)%12===0,!1,4416873)}n(1471,457,27,152,13080947,.24),n(1463,460,12,9,8999223,1.12);for(let[f,x]of[[945,155],[980,217],[1052,261]])h(f,x,12,4,f===945?2:0);n(1015,329,74,11),h(987,388,12,4,1);for(let f of[343,399])h(f,478,13,4,f===399?2:0);for(let f of[233,295,355])t(488,f,60,17);for(let f of[342,365,434,457])u(f,700,1.6);s(577,488,553,472),s(1193,397,1174,415),o([[1370,615],[1428,610],[1478,597]],.38)}}var ur=15788509,Nh=14602421,xc=8999223,o5=12158551,cs=3359561,Fh=5666121,Bh=3700344,a5=Math.PI*.5,fr=[["01","Public spaces",["Reception","Community tables","Exhibition"],.031],["G","Terrace",["Garden walk","Gathering stair","Water garden"],4.438],["02","Work and innovation",["Conference rooms","Offices","Breakout areas"],8.48],["03","Research and growing",["Greenhouse","Research labs","Gathering stair","Workspaces"],12.747],["04","Clinical care",["Research","Team spaces","Consultation rooms"],17.015],["05","Community and gardens",["Upper garden","Assembly hall"],21.282]],Oh=[new ln,new fi(.5,.5,1,14),new er(.5,7,5)],zh=new Ft({roughness:.66});zh.onBeforeCompile=i=>{i.uniforms.roomLight=at,i.fragmentShader=`uniform float roomLight;
`+i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(1.,.778,.548)*(.082+.41*roomLight);
#include <opaque_fragment>`)};function l5(i){let e=new Mt,t=[],n=fr[i][3],r=i===0?0:i===2?1:2,s=r===2?.05656:.056,o=(v,M)=>xo(v,M,n,r);e.position.set(...o(0,0)),e.rotation.y=a5-Math.atan(.01935),e.scale.set(s*1.000187,1,s*1.000187);let a=null,l=[[],[],[],[]];function c(v,M,T,P,F,D,U,k=0,O=0,Y=0){l[O].push([v,F+D/2,M,T,D,P,U,k,Y])}function h(v,M,T,P,F){let D=T-v,U=P-M,k=Math.hypot(D,U),O=-Math.atan2(U,D);if(F){let Y=(F-9)/k,$=(F+9)/k;h(v,M,v+D*Y,M+U*Y),h(v+D*$,M+U*$,T,P);return}c((v+T)/2,(M+P)/2,k+.36,3.27,0,1,ur,O,3)}function u(v,M,T,P){hr(t,o(v,M),o(T,P))}function p(v,M=.3,T=1.03){t.push(go(v.map(P=>o(...P)),T,M))}let d=0;function f(v,M,T,P,F=!1,D=!1,U=Bh){let k=Math.atan2(T-v,P-M),O=Math.sin(k),Y=Math.cos(k);c(v,M,8.64,8.16,.36,.098,U,k),c(v-O*3.85,M-Y*3.85,8.6,1.08,.43,.418,U,k),c(v,M,1.25,1.25,.05,.31,cs,0,1),c(v,M,6.4,6.4,0,.055,cs,0,1),F&&t.push({point:o(v,M),look:o(T,P),seat:!0,coat:D}),d++}function x(v,M,T,P,F=ur,D=.755){if(c(v,M,T,P,D-.072,.072,F),P>35||T>35)for(let U of[-1,1])c(v+(T>P?T*.36*U:0),M+(T>P?0:P*.36*U),T>P?1.3:T*.69,T>P?P*.69:1.3,0,D-.072,xc);else for(let U of[-1,1])for(let k of[-1,1])c(v+U*(T/2-1.17),M+k*(P/2-1.17),.89,.89,0,D-.062,xc)}function g(v,M,T,P,F=Nh,D=.94){c(v,M,T,P,0,D-.065,F),c(v,M,T+.94,P+.94,D-.065,.065,ur)}function m(v,M,T){c(v,M,4,3,.76,.036,cs,T),c(v,M,.79,.7,.76,.18,cs,T),c(v,M,9.5,.88,.9,.31,cs,T),c(v+.51*Math.sin(T),M+.51*Math.cos(T),8.9,.12,.924,.26,9549237,T),c(v+Math.sin(T)*4,M+Math.cos(T)*4,6.55,2.1,.764,.025,cs,T)}function w(v,M,T,P,F=!1,D=!1){x(v,M,T?12:20,T?20:12,D?ur:Nh),m(v-T*1.95,M-P*1.95,Math.atan2(T,P)),f(v+T*10.35,M+P*10.35,v,M,F,D,D?4286836:Bh),c(v+P*6.8,M-T*6.8,3.3,3.7,.76,.046,D?6925495:ur)}function S(v,M,T,P,F,D=0,U=!1){x(v,M,T,P,14201219);let k=0;for(let O of[-1,1])for(let Y=0;Y<F;Y++){let $=(Y+.5)/F-.5,ne=v+(T>P?T*$:(T/2+5.4)*O),de=M+(T>P?(P/2+5.4)*O:P*$);f(ne,de,T>P?ne:v,T>P?M:de,k++<D,U),c(v+(ne-v)*.62,M+(de-M)*.62,4.2,3.6,.757,.024,Y%2?16118758:9156286)}T>P?(f(v-T/2-5,M,v,M,D>1),f(v+T/2+5,M,v,M)):(f(v,M-P/2-5,v,M,D>1),f(v,M+P/2+5,v,M))}function _(v,M,T=13,P=4,F=0){c(v,M,T*2,T*2,.68,.077,ur,0,1),c(v,M,2.3,2.3,0,.7,o5,0,1),c(v,M,10,10,0,.049,xc,0,1),c(v,M,2.82,2.82,.76,.134,Fh,0,1);for(let D=0;D<P;D++){let U=(D/P+.09)*Math.PI*2;f(v+(T+5.1)*Math.cos(U),M+(T+5.1)*Math.sin(U),v,M,D<F,!1,11364936)}}function R(v,M,T=1){c(v,M,8*T,8*T,0,.44*T,12884338,0,1);for(let P=0;P<8;P++){let F=P*2.4;c(v+3.9*Math.sin(F)*T,M+3.9*Math.cos(F)*T,4.8*T,3.2*T,.32*T,(.6+P%3*.2)*T,P%2?7444057:Fh,F,2,.56)}}function C(v,M,T=!1){let P=T?32:13,F=T?13:32;c(v,M,P-2,F-2,0,.56,12172720),c(v,M,P,F,.56,.112,8761773),c(v-(T?11:0),M-(T?0:11),T?8:11,T?11:8,.678,.14,ur),c(v+(T?5:0),M+(T?0:5),T?2.5:13,T?13:2.5,.673,.017,5473680)}if(!i){let v=new Wr;v.moveTo(490,92),v.lineTo(1126,92),v.bezierCurveTo(1131,265,1303,345,1529,353),v.lineTo(1597,779),v.lineTo(1317,779),v.bezierCurveTo(1314,592,1150,439,953,436),v.bezierCurveTo(808,436,719,486,657,573),v.lineTo(619,553),v.bezierCurveTo(489,429,474,253,490,92);let M=new js(v,32),T=M.attributes.position;for(let U=0;U<T.count;U++)T.setXYZ(U,...o(T.getX(U),T.getY(U)));M.computeVertexNormals();let P=new Ft({side:et,roughness:.6});ls(P,320);let F=new Xe(M,P);F.position.y=0,F.receiveShadow=!0;let D=new Mt;D.add(e,F),a=D}Uh(i,{part:c,table:x,stand:g,wall:h,talk:u,walk:p,chair:f,desk:w,meeting:S,round:_,pot:R,clinic:C});let I=new Et,E=new _e,y;for(let v=0;v<4;v++){if(!l[v].length)continue;let M=v===3?Oh[0].clone():Oh[v];if(v===3){let F=[];for(let D=0;D<M.attributes.normal.count;D++){let U=M.attributes.normal.getY(D)>.9?.11:1;F.push(U,U,U)}M.setAttribute("color",new He(F,3))}let T=v===3?new Ft({roughness:.78,vertexColors:!0}):zh,P=new gn(M,T,l[v].length);v===3&&(y=P),l[v].forEach(([F,D,U,k,O,Y,$,ne,de],ye)=>{I.position.set(F,D,U),I.scale.set(k,O,Y),I.rotation.set(de,ne,0,"YXZ"),I.updateMatrix(),P.setMatrixAt(ye,I.matrix),P.setColorAt(ye,E.setHex($))}),P.name="Floor "+fr[i][0]+" / fittings",P.receiveShadow=P.castShadow=!0,e.add(P)}return{root:a||e,cast:t,seats:d,partitions:y,base:n}}function kh(i,e,t,n){let r=new Map,s=L1(i,56,e,n),o=null;for(let a of[0,2,3,4,5]){let l=l5(a);i.add(l.root),r.set(a,l),l.cast.forEach((c,h)=>{c.identity=8713+139*a+h,c.seat&&!c.coat&&a!==4&&h%4===0&&(c.action="coffee")}),l.root.traverse(c=>{c.isMesh&&(c.material.clippingPlanes=[n],c.material.clipShadows=!0)}),l.partitions&&(l.partitions.scale.y=2.87)}return t&&(t.visible=!1),{select(a,l){o=l<26.44?r.get(a):null;for(let c of r.values())c.root.visible=l>c.base,c.partitions&&(c.partitions.scale.y=Jn.clamp(l-c.base-.001,.001,2.87))},move(a,l,c){s(a,o&&l?o.cast:[],c)}}}async function Vh(i,e,t){if(!i.extensions.has("KHR_parallel_shader_compile"))return;let n=new Map,r=new Set,s=[];e.traverseVisible(p=>{if(!(p.isMesh||p.isPoints)||Array.isArray(p.material)||r.has(p.material))return;let d=p.layers.mask===2?1:0,f=p.material.clippingPlanes?.length||0;if(f>1)return;r.add(p.material);let x=d*2+f;n.has(x)||n.set(x,new Mt),n.get(x).children.push(p)});let o=i.getRenderTarget(),a=new Ht(1,1,{type:Wt}),l=i.autoClear,c=i.clippingPlanes,h=t.layers.mask,u=new cn;try{i.autoClear=!1;for(let[p,d]of n)i.setRenderTarget(p>=2?null:a),t.layers.set(p>>1),i.clippingPlanes=p&1?[new on]:[],i.render(u,t),s.push(i.compileAsync(d,t,e));await Promise.all(s)}finally{i.autoClear=l,i.setRenderTarget(o),a.dispose(),i.clippingPlanes=c,t.layers.mask=h}}var vi={bounceGrid:{value:null},bounceLo:{value:new B},bounceInv:{value:new B},bounceCell:{value:1},bounceGain:{value:1},bounceCut:{value:200},bounceLamp:{value:0}};function Gh(i){vi.bounceCut.value=i}async function Hh(i){let e=window.bounceField;delete window.bounceField;let t=document.getElementById("indirect");try{if(!e||e[0]!==i)throw Error("Light volume missing");let[,n,r,[s,o,a],l]=e,c=Uint8Array.fromBase64?Uint8Array.fromBase64(l):Uint8Array.from(atob(l),f=>f.charCodeAt(0)),h=new Uint8Array(await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),u=s*o*a;if(h.length!==4*u)throw Error("Light volume length mismatch");for(let f=0;f<h.length;f+=s)for(let x=f+1;x<f+s;x++)h[x]+=h[x-1];let p=new Uint8Array(4*u);for(let f=0;f<u;f++){h[u+f]+=h[f],h[2*u+f]+=h[u+f];for(let x=0;x<4;x++)p[4*f+x]=Math.round(h[x*u+f]*255/31)}let d=new Ki(p,s,o,a);if(d.format=Vt,d.minFilter=d.magFilter=Lt,d.needsUpdate=!0,vi.bounceGrid.value=d,vi.bounceCell.value=r,vi.bounceLo.value.fromArray(n),vi.bounceInv.value.set(1/(r*s),1/(r*o),1/(r*a)),vi.bounceLamp.value={s:.17,w:.39,v:.29}[i],t){let f=()=>vi.bounceGain.value=Number(t.checked);t.addEventListener("change",f),f()}document.body.dataset.bounce=i}catch(n){t&&(t.parentElement.hidden=!0),console.warn("Using environment lighting only",n)}}function Wh(i){vi.bounceGrid.value&&(Object.assign(i.uniforms,vi),i.fragmentShader=`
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
 `))}function vc(i,e){let t=e.texture,n=9,r=384,s=192,o=new Us(r,s,n,{type:Wt,depthBuffer:!1});Object.assign(o.texture,{type:Wt,magFilter:Lt,minFilter:Lt,wrapS:li,generateMipmaps:!1});let a=new cn,l=new zn(-1,1,1,-1,0,1),c=new ot({defines:{ENVMAP_TYPE_CUBE_UV:"",CUBEUV_MAX_MIP:Math.log2(t.image.height/4).toFixed(1),CUBEUV_TEXEL_WIDTH:1/t.image.width,CUBEUV_TEXEL_HEIGHT:1/t.image.height},uniforms:{photo:{value:t},r:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 st;
    uniform sampler2D photo;
    uniform float r;
    #include <cube_uv_reflection_fragment>
    void main(){
     vec2 th=(st-.5)*vec2(6.283185307,3.141592654);
     vec3 d=vec3(cos(th.x)*cos(th.y),sin(th.y),sin(th.x)*cos(th.y));
     gl_FragColor=textureCubeUV(photo,d,r);
    }`}),h=new Kt(2,2);a.add(new Xe(h,c));let u=i.getRenderTarget();for(let p=0;p<n;p++)c.uniforms.r.value=p/(n-1),i.setRenderTarget(o,p),i.render(a,l);return i.setRenderTarget(u),h.dispose(),c.dispose(),o.texture}var{smoothstep:Xh}=Jn,An={dayRadiance:{value:null},lateRadiance:{value:null},lateFiltered:{value:null},dayFiltered:{value:null},phaseLight:{value:0},nightLight:{value:0},skyYaw:{value:new Ye}},Zh={},Jh=new to,D1,_c=null;async function qh(i){let e=Uint8Array.fromBase64?Uint8Array.fromBase64(i):Uint8Array.from(atob(i),c=>c.charCodeAt(0)),t=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=1024,r=512,s=n*r,o=new Uint16Array(4*s);if(t.length!==s*4)throw Error("Incomplete lighting data");for(let c=0;c<t.length;c+=n)for(let h=c+1;h<c+n;h++)t[h]+=t[h-1];let a=new Uint16Array(256*256);for(let c=110;c<137;c++)for(let h=0;h<256;h++)a[c*256+h]=Bs.toHalfFloat(h*2**(c-128)/255);for(let c=0;c<s;c++){let h=t[3*s+c]<<8;o[c*4]=a[h+t[c]],o[c*4+1]=a[h+t[c+s]],o[c*4+2]=a[h+t[c+2*s]],o[c*4+3]=15360}let l=new qn(o,n,r,Vt,Wt);return l.mapping=$r,l.colorSpace=ci,l.wrapS=li,l.minFilter=l.magFilter=Lt,l.needsUpdate=!0,l}async function c5(){if(!window.sprigs)return;let[i,e]=await Promise.all(window.sprigs.map(h=>Jh.loadAsync(h))),t=document.createElement("canvas");t.width=64,t.height=128;let n=t.getContext("2d",{willReadFrequently:!0});n.translate(32,64),n.rotate(Math.PI/4),n.drawImage(i.image,-773,-231),n.resetTransform();let r=n.getImageData(0,0,64,128);for(let h=0;h<128;h++)for(let u=0;u<64;u++){let p=u/32-1,d=h/64-1,f=(h*64+u)*4,x=Math.min(255,92+r.data[f+1]*1.35+34*Math.exp(-90*Math.abs(p)));r.data[f]=x*.94,r.data[f+1]=x,r.data[f+2]=x*.78,r.data[f+3]=255*Math.min(1,Math.max(0,((1-d*d)*(.92-.23*d)-p*p)*15))}n.putImageData(r,0,0),D1=new On(t);let s=document.createElement("canvas");s.width=s.height=1024;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.image,0,0);let a=o.getImageData(0,0,1024,1024).data;o.drawImage(i.image,0,0);let l=o.getImageData(0,0,1024,1024),c=l.data;for(let h=0;h<c.length;h+=4){let u=75+1.36*c[h+1];c[h]=u*.98+(c[h]-c[h+1]*.79)*.51,c[h+1]=u,c[h+2]=u*.86+(c[h+2]-.52*c[h+1])*.31,c[h+3]=a[h]}o.putImageData(l,0,0),_c=s,delete window.sprigs}function $h(i,e,t,n){if(!_c)return!1;let r=[[48,46,154,105],[230,53,155,77],[48,434,148,115],[245,406,179,110],[552,434,166,85],[552,150,152,108],[245,780,188,98]],s=Math.floor(n*3.7)%r.length;return i.save(),i.rotate(-Math.PI/2),i.scale(1,n%2>1?-1:1),i.drawImage(_c,...r[s],-t,-e*.69,t,e*1.38),i.restore(),!0}async function h5(){let i=window.surfaces||{};await Promise.all(Object.entries(i).map(async([e,[t,n,r]])=>{let[s,o]=await Promise.all([t,n].map(a=>Jh.loadAsync(a)));for(let a of[s,o])a.wrapS=a.wrapT=li,a.anisotropy=4;Zh[e]={col:s,normal:o,mean:new B(...r)}})),delete window.surfaces}var u5=qe.envmap_physical_pars_fragment.replaceAll("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","vec4(probeLight(worldNormal,1.),1.)").replaceAll("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","vec4(probeLight(reflectVec,roughness),1.)"),f5=`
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
}`,Yh={stone:[3.9,.35,.108],brick:[3.65,.66,.38],grass:[2.6,.74,.24],wood:[3.8,.225,.071],road:[3.2,.85,.31],marble:[2.8,.23,.076]};function d5(i,e){let t=Zh[e==="marble"?"stone":e];if(!t||!Yh[e])return;let[n,r,s]=Yh[e];Object.assign(i.uniforms,{fieldAlbedo:{value:t.col},fieldDetail:{value:t.normal},fieldMean:{value:t.mean}}),i.fragmentShader=`uniform sampler2D fieldAlbedo,fieldDetail;uniform vec3 fieldMean;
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
 `)}function p5(i,e){if(!i?.isMeshStandardMaterial||i.userData.hasDaylight)return;i.userData.hasDaylight=!0;let t=i.onBeforeCompile,n=i.customProgramCacheKey(),r=i.userData.finish;i.customProgramCacheKey=()=>n+"-sky9-"+r+e,i.onBeforeCompile=(s,o)=>{t.call(i,s,o),Object.assign(s.uniforms,An),s.fragmentShader=s.fragmentShader.replace("#include <envmap_physical_pars_fragment>",f5+`
`+u5),d5(s,r),e&&Wh(s)}}var Kh=`
uniform sampler2D dayRadiance,lateRadiance;
uniform float phaseLight,nightLight;
uniform mat3 skyYaw;
vec3 visibleLight(vec3 d){
 vec3 q=skyYaw*normalize(d);
 vec2 coord=vec2(atan(q.z,q.x)*.159154943+.5,asin(clamp(q.y,-1.,1.))*.318309886+.5);
 return mix(texture2D(dayRadiance,coord).rgb,texture2D(lateRadiance,coord).rgb,phaseLight);
}`;function m5(i){let e=new Ke;e.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3));let t=new ot({depthWrite:!1,uniforms:An,vertexShader:`varying vec3 dir;
   void main(){
    vec3 viewRay=vec3(position.xy/projectionMatrix[0][0],-1.);
    viewRay.y=position.y/projectionMatrix[1][1];
    dir=viewRay*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:Kh+`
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
   }`}),n=new Xe(e,t);n.frustumCulled=!1,n.renderOrder=1e4,n.name="Atmosphere",i.add(n)}async function jh(i,e,t){let n=window.canopy||window.avenue,[r,s]=await Promise.all([qh(n[0]),qh(n[1]),h5(),c5(),Hh(t)]);delete window.canopy,delete window.avenue;let o=i.clippingPlanes;i.clippingPlanes=[];let a=new rs(i),l=a.fromEquirectangular(r),c=a.fromEquirectangular(s);e.environment=l.texture,An.dayFiltered.value=vc(i,l),An.lateFiltered.value=vc(i,c),c.dispose(),a.dispose(),i.clippingPlanes=o,An.dayRadiance.value=r,An.lateRadiance.value=s;let h={p:1.88,w:-.66,v:2.25,s:.14}[t];return An.skyYaw.value.setFromMatrix4(new $e().makeRotationY(h)),m5(e),document.body.dataset.light="hdr",{connect(u){let p=new Set;u.traverse(d=>{d.isMesh&&p.add(d.material)}),e.traverse(d=>{if(d.isMesh)for(let f of Array.isArray(d.material)?d.material:[d.material]){if(f?.isShaderMaterial&&f.uniforms.behind&&(Object.assign(f.uniforms,An),f.fragmentShader=Kh+`
`+f.fragmentShader.replace("float fresnel=.04+",`
       vec3 rFrost=reflect(-viewDir,n);
       vec3 skyFrost=visibleLight(rFrost)+visibleLight(rFrost+vec3(.06,.03,.01))+visibleLight(rFrost-vec3(.06,.03,.01));
       reflection=mix(reflection,skyFrost/(6.+skyFrost)*.63,.54*(1.-evening));
       float fresnel=.04+`)),d.userData.wind&&!f.userData.airOnTips){f.userData.airOnTips=!0;let x=f.onBeforeCompile,g=f.customProgramCacheKey();f.customProgramCacheKey=()=>g+"-tip-air",f.onBeforeCompile=(m,w)=>{x.call(f,m,w),Object.assign(m.uniforms,{lateAir:An.phaseLight,blueAir:An.nightLight}),m.fragmentShader=`uniform float lateAir,blueAir;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
        float trail=isOrthographic?max(0.,vViewPosition.z-561.):max(0.,vViewPosition.z-24.);
        float cover=(1.-exp(-trail*${{s:".00126",w:".00082",v:".00131"}[t]}))*(1.-.62*blueAir);
        vec3 veil=mix(mix(vec3(.67,.763,.85),vec3(.85,.56,.35),lateAir*(1.-blueAir)),vec3(.034,.062,.134),blueAir);
        outgoingLight=mix(outgoingLight,veil,min(.32,cover));
        #include <opaque_fragment>`)}}p5(f,p.has(f)&&!f.transparent)}})},set(u,p,d,f,x){let g=Math.max(Xh(u,15.7,18.4),1-Xh(u,7.6,10.45));An.phaseLight.value=g,An.nightLight.value=p,e.environmentIntensity={p:.131,s:.114,v:.122,w:.142}[t]*(1-.53*g)*(1-p)+.019*p,f.intensity*=1-(t==="p"?.7:.59)*(1-p),x.intensity*=1-.41*(1-p),d.intensity*=1+(t==="p"?.16:.018)*(1-p),d.color.lerp(new _e(16769983),.22*(1-g)*(1-p)),i.toneMappingExposure*=1-{p:.058,s:.069,v:.085,w:.063}[t]*(1-p)}}}var Qh=[[-19.898,21.2632,-20.497,21.2456,7.083,25.549],[-19.287,21.2895,-19.886,21.2632,7.083,25.549],[-19.716,-19.1263,-19.116,-19.1246,11.35,29.816],[-18.677,21.3281,-19.276,21.2912,7.083,25.549],[-19.107,-19.1246,-18.507,-19.1439,11.35,29.816],[-18.067,21.3772,-18.665,21.3281,7.083,25.549],[-18.498,-19.1439,-17.9,-19.1842,11.35,29.816],[-17.459,21.4404,-18.056,21.3789,7.083,25.549],[-17.891,-19.1842,-17.294,-19.2474,11.35,29.816],[-16.852,21.514,-17.448,21.4404,7.083,25.549],[-17.285,-19.2491,-16.691,-19.3368,11.35,29.816],[-16.247,21.6018,-16.841,21.5158,7.083,25.549],[-16.682,-19.3386,-16.093,-19.4509,11.35,29.816],[-15.644,21.7035,-16.236,21.6035,7.083,25.549],[-16.084,-19.4526,-15.501,-19.593,11.35,29.816],[-15.044,21.8193,-15.633,21.7053,7.083,25.549],[-15.492,-19.5947,-14.916,-19.7614,11.35,29.816],[-14.447,21.9491,-15.033,21.8211,7.083,25.549],[-14.907,-19.7632,-14.339,-19.9596,11.35,29.816],[-13.853,22.0965,-14.436,21.9526,7.083,25.549],[-14.331,-19.9632,-13.774,-20.186,11.35,29.816],[-13.264,22.2596,-13.842,22.1,7.083,25.549],[-13.766,-20.1895,-13.222,-20.4421,11.35,29.816],[-12.68,22.4404,-13.253,22.2632,7.083,25.549],[-13.213,-20.4474,-12.684,-20.7281,11.35,29.816],[-12.676,-20.7333,-12.162,-21.0421,11.35,29.816],[-12.102,22.6404,-12.669,22.4439,7.083,25.549],[-12.154,-21.0474,-11.658,-21.3842,11.35,29.816],[-11.531,22.8579,-12.091,22.6439,7.083,25.549],[-11.65,-21.3895,-11.173,-21.7526,11.35,29.816],[-10.967,23.093,-11.52,22.8614,7.083,25.549],[-11.166,-21.7596,-10.709,-22.1474,11.35,29.816],[-10.412,23.3491,-10.956,23.0982,7.083,25.549],[-10.702,-22.1526,-10.265,-22.5649,11.35,29.816],[-9.866,23.6263,-10.401,23.3544,7.083,25.549],[-10.259,-22.5719,-9.843,-23.0035,11.35,29.816],[-9.332,23.9228,-9.856,23.6316,7.083,25.549],[-9.837,-23.0105,-9.443,-23.4632,11.35,29.816],[-9.438,-23.4702,-9.065,-23.9404,11.35,29.816],[-8.809,24.2404,-9.322,23.9281,7.083,25.549],[-9.06,-23.9474,-8.708,-24.4351,11.35,29.816],[-8.3,24.5789,-8.8,24.2474,7.083,25.549],[-8.703,-24.4421,-8.372,-24.9421,11.35,29.816],[-8.368,-24.9509,-8.057,-25.4632,11.35,29.816],[-7.805,24.9386,-8.291,24.586,7.083,25.549],[-8.052,-25.4719,-7.761,-25.9965,11.35,29.816],[-7.326,25.3175,-7.796,24.9456,7.083,25.549],[-7.757,-26.0035,-7.484,-26.5386,11.35,29.816],[-7.48,-26.5474,-7.226,-27.0895,11.35,29.816],[-6.864,25.7175,-7.317,25.3246,7.083,25.549],[-7.222,-27.0982,-6.984,-27.6491,11.35,29.816],[-6.981,-27.6579,-6.759,-28.2158,11.35,29.816],[-6.419,26.1368,-6.855,25.7263,7.083,25.549],[-6.756,-28.2228,-6.55,-28.7877,11.35,29.816],[-6.547,-28.7947,-6.355,-29.3632,11.35,29.816],[-5.993,26.5754,-6.411,26.1456,7.083,25.549],[-6.352,-29.3719,-6.174,-29.9456,11.35,29.816],[-6.172,-29.9544,-6.007,-30.5316,11.35,29.816],[-6.005,-30.5404,-5.852,-31.1211,11.35,29.816],[-5.586,27.0333,-5.985,26.5842,7.083,25.549],[-5.85,-31.1281,-5.71,-31.7123,11.35,29.816],[-5.708,-31.7211,-5.578,-32.307,11.35,29.816],[-5.199,27.507,-5.579,27.0421,7.083,25.549],[-5.576,-32.3158,-5.458,-32.9035,11.35,29.816],[-5.456,-32.9123,-5.347,-33.5035,11.35,29.816],[-5.346,-33.5123,-5.246,-34.1035,11.35,29.816],[-5.245,-34.1123,-5.155,-34.7053,11.35,29.816],[-4.833,27.9965,-5.192,27.5158,7.083,25.549],[-5.154,-34.714,-5.072,-35.3088,11.35,29.816],[-5.071,-35.3175,-4.997,-35.9123,11.35,29.816],[-4.996,-35.9228,-4.931,-36.5193,11.35,29.816],[-4.93,-36.5281,-4.872,-37.1246,11.35,29.816],[-4.871,-37.1333,-4.82,-37.7316,11.35,29.816],[-4.488,28.5,-4.827,28.0053,7.083,25.549],[-4.819,-37.7404,-4.775,-38.3386,11.35,29.816],[-4.775,-38.3474,-4.737,-38.9456,11.35,29.816],[-4.736,-38.9561,-4.705,-39.5544,11.35,29.816],[-4.705,-39.5632,-4.679,-40.1632,11.35,29.816],[-4.679,-40.1719,-4.659,-40.7719,11.35,29.816],[-4.659,-40.7807,-4.644,-41.3807,11.35,29.816],[-4.163,29.0193,-4.481,28.5105,7.083,25.549],[-3.859,29.5491,-4.157,29.0281,7.083,25.549],[-3.575,30.0912,-3.853,29.5596,7.083,25.549],[-3.312,30.6421,-3.57,30.1018,7.083,25.549],[-3.069,31.2035,-3.308,30.6526,7.083,25.549],[-2.845,31.7719,-3.064,31.214,7.083,25.549],[-2.639,32.3474,-2.841,31.7825,7.083,25.549],[-2.452,32.9298,-2.636,32.3596,7.083,25.549],[-2.282,33.5175,-2.449,32.9404,7.083,25.549],[-2.129,34.1088,-2.279,33.5281,7.083,25.549],[-1.991,34.7053,-2.126,34.1211,7.083,25.549],[-1.87,35.3035,-1.989,34.7158,7.083,25.549],[-1.762,35.9053,-1.867,35.3158,7.083,25.549],[-1.669,36.5105,-1.761,35.9175,7.083,25.549],[-1.589,37.1158,-1.668,36.5211,7.083,25.549],[-1.522,37.7246,-1.588,37.1281,7.083,25.549],[-1.468,38.3333,-1.521,37.7351,7.083,25.549],[-1.424,38.9421,-1.467,38.3439,7.083,25.549],[-1.392,39.5526,-1.424,38.9544,7.083,25.549],[-1.371,40.1649,-1.392,39.5649,7.083,25.549],[-1.359,40.7754,-1.37,40.1754,7.083,25.549],[-1.364,41.9982,-1.357,41.3982,7.083,25.549],[-1.357,41.3877,-1.359,40.7877,7.083,25.549],[-.293,-9.1018,-.309,-8.5018,11.35,29.816],[-.309,-8.4912,-.309,-7.8912,11.35,29.816],[-.309,-7.8825,-.293,-7.2825,11.35,29.816],[-.293,-7.2719,-.262,-6.6719,11.35,29.816],[-.261,-9.7105,-.292,-9.1123,11.35,29.816],[-.213,-10.3193,-.26,-9.7211,11.35,29.816],[-.261,-6.6632,-.214,-6.0649,11.35,29.816],[-.149,-10.9263,-.212,-10.3298,11.35,29.816],[-.212,-6.0544,-.165,-5.5965,11.35,29.816],[-.164,-5.5825,-.101,-5.0789,11.35,21.277],[-.07,-11.5298,-.148,-10.9351,11.35,29.816],[-.1,-5.0684,-.012,-4.4754,11.35,21.277],[.026,-12.1333,-.068,-11.5404,11.35,29.816],[-.01,-4.4649,.094,-3.8754,11.35,21.277],[.138,-12.7333,.028,-12.1421,11.35,29.816],[.096,-3.8649,.217,-3.2772,11.35,21.277],[.265,-13.3298,.14,-12.7421,11.35,29.816],[.219,-3.2667,.355,-2.6825,11.35,21.277],[.409,-13.9228,.268,-13.3386,11.35,29.816],[.358,-2.6737,.51,-2.093,11.35,21.277],[.569,-14.5105,.412,-13.9316,11.35,29.816],[.513,-2.0842,.682,-1.507,11.35,21.277],[.746,-15.0947,.572,-14.5211,11.35,29.816],[.685,-1.4982,.87,-.9281,11.35,21.277],[.938,-15.6737,.749,-15.1035,11.35,29.816],[.873,-.9175,1.074,-.3526,11.35,21.277],[1.147,-16.2474,.941,-15.6825,11.35,29.816],[1.077,-.3439,1.295,.2158,11.35,21.277],[1.372,-16.814,1.15,-16.2561,11.35,29.816],[1.299,.2246,1.533,.7772,11.35,21.277],[1.613,-17.3737,1.376,-16.8228,11.35,29.816],[1.537,.7877,1.787,1.3316,11.35,21.277],[1.871,-17.9263,1.617,-17.3825,11.35,29.816],[1.792,1.3421,2.058,1.8789,11.35,21.277],[2.145,-18.4719,1.875,-17.9368,11.35,29.816],[2.063,1.8877,2.346,2.4175,11.35,21.277],[2.436,-19.0088,2.15,-18.4807,11.35,29.816],[2.351,2.4263,2.65,2.9456,11.35,21.277],[2.743,-19.5351,2.441,-19.0175,11.35,29.816],[2.656,2.9544,2.971,3.4649,11.35,21.277],[3.066,-20.0526,2.748,-19.5439,11.35,29.816],[2.977,3.4719,3.309,3.9719,11.35,21.277],[3.405,-20.5596,3.071,-20.0614,11.35,29.816],[3.315,3.9807,3.663,4.4684,11.35,21.277],[3.761,-21.0561,3.411,-20.5684,11.35,29.816],[3.669,4.4772,4.033,4.9544,11.35,21.277],[4.132,-21.5404,3.767,-21.0632,11.35,29.816],[4.039,4.9632,4.418,5.4281,11.35,21.277],[4.519,-22.0105,4.138,-21.5474,11.35,29.816],[4.425,5.4351,4.82,5.886,11.35,21.277],[4.922,-22.4702,4.525,-22.0193,11.35,29.816],[4.827,5.8947,5.239,6.3298,11.35,21.277],[5.339,-22.914,4.928,-22.4772,11.35,29.816],[5.246,6.3368,5.672,6.7596,11.35,21.277],[5.772,-23.3439,5.346,-22.9211,11.35,29.816],[5.68,6.7649,6.115,7.1789,11.35,21.277],[6.219,-23.7596,5.779,-23.3509,11.35,29.816],[6.122,7.186,6.567,7.5877,11.35,21.277],[6.681,-24.1579,6.227,-23.7667,11.35,29.816],[6.574,7.5965,7.039,7.9754,11.35,21.277],[7.155,-24.5421,6.688,-24.1649,11.35,29.816],[7.048,7.9807,7.534,8.3316,11.35,21.277],[7.644,-24.907,7.163,-24.5474,11.35,29.816],[7.543,8.3368,7.963,8.6211,11.35,21.277],[8.144,-25.2561,7.652,-24.914,11.35,29.816],[7.975,8.6298,8.433,8.9298,7.083,25.549],[8.657,-25.5877,8.152,-25.2614,11.35,29.816],[8.44,8.9351,8.952,9.2491,7.083,25.549],[9.18,-25.9,8.665,-25.593,11.35,29.816],[8.961,9.2526,9.484,9.5474,7.083,25.549],[9.715,-26.1947,9.189,-25.9053,11.35,29.816],[9.493,9.5509,10.026,9.8281,7.083,25.549],[10.259,-26.4702,9.723,-26.1982,11.35,29.816],[10.035,9.8316,10.577,10.0895,7.083,25.549],[10.812,-26.7263,10.268,-26.4737,11.35,29.816],[10.586,10.0947,11.136,10.3333,7.083,25.549],[11.374,-26.9649,10.821,-26.7316,11.35,29.816],[11.146,10.3368,11.703,10.5579,7.083,25.549],[11.943,-27.1842,11.383,-26.9684,11.35,29.816],[11.713,10.5614,12.278,10.7632,7.083,25.549],[12.52,-27.3842,11.953,-27.1877,11.35,29.816],[12.287,10.7667,12.858,10.9509,7.083,25.549],[13.102,-27.5649,12.529,-27.386,11.35,29.816],[12.868,10.9544,13.444,11.1211,7.083,25.549],[13.69,-27.7263,13.112,-27.5667,11.35,29.816],[13.454,11.1228,14.036,11.2719,7.083,25.549],[14.283,-27.8702,13.7,-27.7298,11.35,29.816],[14.045,11.2737,14.631,11.4035,7.083,25.549],[14.88,-27.9947,14.293,-27.8719,11.35,29.816],[14.641,11.4053,15.23,11.5193,7.083,25.549],[15.481,-28.1035,14.89,-27.9965,11.35,29.816],[15.24,11.5211,15.832,11.6175,7.083,25.549],[16.084,-28.193,15.491,-28.1035,11.35,29.816],[15.842,11.6193,16.437,11.6982,7.083,25.549],[16.69,-28.2649,16.094,-28.193,11.35,29.816],[16.447,11.7,17.043,11.7632,7.083,25.549],[17.298,-28.3193,16.7,-28.2649,11.35,29.816],[17.053,11.7649,17.651,11.8123,7.083,25.549],[17.906,-28.3596,17.308,-28.3211,11.35,29.816],[17.661,11.814,18.26,11.8456,7.083,25.549],[18.516,-28.3825,17.916,-28.3596,11.35,29.816],[18.27,11.8456,18.817,11.8632,7.083,25.549],[19.126,-28.3895,18.526,-28.3825,11.35,29.816],[19.596,-28.3842,19.136,-28.3895,11.35,29.816]];function eu(i,e){let t=i.getObjectByName("Rhino 60"),n=[],r=[],s=[],o=[],a=[],l=1024,c=new Uint8Array(l*l*4),h=(m,w)=>m*w+l*.5;function u(m,w,S){let _=m.length/3;m.push(...S),w.push(_,_+1,_+2,_,_+2,_+3)}for(let[m,w,S,_,R,C]of Qh){let I=S-m,E=_-w,y=Math.hypot(I,E),v=E/y,M=-I/y,T=m-I*.016,P=w-E*.016,F=S+I*.016,D=_+E*.016;u(n,s,[T,R,P,F,R,D,F,C,D,T,C,P]),r.push(0,R,1,R,1,C,0,C);let U=v*.16,k=M*.16;for(let ye of[8.48,12.747,17.015,21.282,25.549]){if(ye<R||ye+.18>C)continue;let Pe=ye+.14;u(o,a,[T-U,Pe,P-k,F-U,Pe,D-k,F-U,Pe+.048,D-k,T-U,Pe+.048,P-k]),u(o,a,[T-U,Pe+.048,P-k,F-U,Pe+.048,D-k,F-U*1.48,Pe+.048,D-k*1.48,T-U*1.48,Pe+.048,P-k*1.48])}let O=R<10?0:C<24?1:2,Y=Math.floor(h(Math.min(m,S)-3.6,20)),$=Math.ceil(h(Math.max(m,S)+3.6,20)),ne=Math.floor(h(Math.min(w,_)-3.6,10)),de=Math.ceil(h(Math.max(w,_)+3.6,10));for(let ye=ne;ye<=de;ye++)for(let Pe=Y;Pe<=$;Pe++){let ee=(Pe+.5-l/2)/20-m+U,X=(ye+.5-l/2)/10-w+k,te=Math.min(1,Math.max(0,(ee*I+X*E)/(y*y)));ee-=I*te,X-=E*te;let le=255/(1+3.9*(ee*ee+X*X)),Se=(ye*l+Pe)*4+O;le>c[Se]&&(c[Se]=Math.floor(le))}}let p=new qn(c,l,l);p.minFilter=p.magFilter=Lt,p.needsUpdate=!0,pc.value=p;let d=new Ke;d.setAttribute("position",new He(n,3)),d.setAttribute("uv",new He(r,2)),d.setIndex(s),d.computeVertexNormals(),t.geometry.dispose(),t.geometry=d;let f=new Ke;f.setAttribute("position",new He(o,3)),f.setIndex(a);let x=new Bn({side:et});x.onBeforeCompile=m=>{Object.assign(m.uniforms,{evening:at,ledTint:os,custom:as}),m.fragmentShader=`uniform float evening,custom;uniform vec3 ledTint;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 emitter=mix(vec3(1.,.58,.26),pow(ledTint,vec3(1.36)),custom);
    outgoingLight=vec3(.18,.155,.12)+emitter*(.18+4.63*evening);
    #include <opaque_fragment>`)};let g=new Xe(f,x);g.name="Recessed light rails",i.add(g),e&&(e.glass=t,t.layers.set(2),t.material.dispose(),t.material=new ot({side:et,clipping:!0,depthWrite:!0,uniforms:{behind:e.back,px:e.pixel,evening:at,tint:os,hueAmount:as,lightDir:yn,span:e.meters},vertexShader:`
   #include <clipping_planes_pars_vertex>
   varying vec2 profile;
   varying vec3 eye,N,world;
   void main(){
    profile=uv;world=position;N=normal;
    vec4 mvPosition=modelViewMatrix*vec4(position,1.);
    eye=cameraPosition-world;
    gl_Position=projectionMatrix*mvPosition;
    #include <clipping_planes_vertex>
   }`,fragmentShader:`
   #include <clipping_planes_pars_fragment>
   varying vec2 profile;
   varying vec3 eye,N,world;
   uniform sampler2D behind;
   uniform vec2 px;
   uniform float evening,span,hueAmount;
   uniform vec3 tint,lightDir;
   void main(){
    #include <clipping_planes_fragment>
    vec3 viewDir=normalize(eye),n=normalize(N);
    float graze=1.-abs(dot(n,viewDir));
    vec2 p=gl_FragCoord.xy*px;
    float u=profile.x,edge=min(u,1.-u),w=fwidth(u);
    float rib=(1.-smoothstep(.012,.054+w*.65,edge))*(1.-smoothstep(.12,.56,w));
    float bend=sin(6.283*u)*.011+.028*(1.-smoothstep(.0,.17,edge))*sign(u-.5);
    vec2 across=px*vec2(1.,0.)*clamp(1./max(.004,span),1.,65.);
    vec2 up=vec2(0.,px.y)*clamp(1./max(.004,span),1.,65.);
    p+=across*bend;
    // Broader scatter across the channels than along the height of the glass.
    vec2 h=across*(.148+.079*graze),v=up*.074;
    vec3 through=texture2D(behind,p).rgb*.22;
    through+=(texture2D(behind,p+h).rgb+texture2D(behind,p-h).rgb)*.14;
    through+=(texture2D(behind,p+h*1.82+v).rgb+texture2D(behind,p-h*1.82-v).rgb)*.09;
    through+=(texture2D(behind,p-h*1.39+v).rgb+texture2D(behind,p+h*1.39-v).rgb)*.08;
    through+=(texture2D(behind,p+v).rgb+texture2D(behind,p-v).rgb)*.08;
    // Keep transmission across the cavity diffuse, including the shaded reveal.
    vec3 spill=mix(vec3(1.,.576,.252),pow(tint,vec3(1.38)),hueAmount);
    through=through*mix(vec3(1.),vec3(.62,.65,.67)+.19*spill,evening);
    float phase=world.y-8.48;
    float rise=mod(phase-.16+2.13,4.267)-2.13;
    vec3 led=mix(vec3(1.,.565,.253),pow(tint,vec3(1.24)),hueAmount);
    // Light diffuses out from the sill. Let the actual rail shine through the frost.
    float rail=exp(-abs(rise)*3.45)*.62+(.066+.12*step(0.,rise))*exp(-abs(rise)*.92);
    rail*=1.-smoothstep(25.82,28.34,world.y);
    float sun=max(0.,dot(n,lightDir));
    vec3 bounce=mix(vec3(.085,.121,.134),vec3(.266,.331,.39),smoothstep(.05,.91,viewDir.y+.19));
    vec3 reflection=mix(.47*bounce+vec3(.048,.046,.038)*sun,vec3(.009,.017,.037),evening);
    float fresnel=.04+.29*graze*graze;
    vec3 glass=through*vec3(.83,.928,.91)*(.865-.23*graze)+reflection*(.55+1.56*fresnel);
    glass+=led*(.011+.65*evening)*rail;
    glass+=evening*(vec3(.015,.012,.01)+.083*spill)*(.79+.21*cos(rise*1.48));
    glass+=evening*spill*.13*exp(-abs(rise)*.81);
    glass+=vec3(.088,.082,.069)*(.56+sun)*(1.-evening);
    glass=mix(glass,glass*.61+mix(vec3(.082,.104,.1),vec3(.014,.016,.019),evening),rib*.73);
    gl_FragColor=vec4(glass,1.);
   }`}))}function tu(i,e){let t=[],n=new _e(4276803),r=new _e(4617335),s=new _e(6841694),o=new Ke;for(let d of i.children){if(!d.isMesh||!d.name.startsWith("Rhino "))continue;let f=+d.name.split(" ")[1],x=[2,6,60].includes(f);if(!x&&![4,8,14,18,21,23,62,64,221].includes(f))continue;let g=d.geometry.attributes.position.array,m=d.geometry.index.array,w=Array.from({length:32},()=>[]);for(let S=0;S<m.length;S+=3){let _=g[3*m[S]+1],R=g[3*m[S+1]+1],C=g[3*m[S+2]+1],I=Math.min(_,R,C),E=Math.max(_,R,C);if(!(E-I<.008))for(let y=Math.max(0,Math.floor(I));y<E&&y<32;y++)w[y].push(S)}t.push({o:d,a:g,ix:m,table:w.map(S=>new Uint32Array(S)),r:x?.043:f===8?.036:.084,color:x?r:f===8?s:n})}let a,l,c=0;function h(d){let f=new Float32Array(d*12),x=new Uint8Array(d*12),g=new Uint32Array(d*6);for(let m=0,w=0;m<d;m++,w+=4)g.set([w,w+1,w+2,w,w+2,w+3],6*m);c&&(f.set(a.array),x.set(l.array),o.dispose()),a=new Qe(f,3).setUsage(es),l=new Qe(x,3,!0).setUsage(es),o.setAttribute("position",a),o.setAttribute("color",l),o.setIndex(new Qe(g,1)),c=d}h(8192);let u=new Bn({vertexColors:!0,side:et});u.onBeforeCompile=d=>{d.uniforms.eve=at,d.fragmentShader=`uniform float eve;
`+d.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,vec3(.57,.42,.29),eve);
#include <opaque_fragment>`)};let p=new Xe(o,u);return p.frustumCulled=!1,p.visible=!1,e.add(p),d=>{if(p.visible=d<31,!p.visible)return;let f=0;for(let{o:x,a:g,ix:m,table:w,r:S,color:_}of t){if(!x.visible)continue;let R=w[Math.floor(d)];for(let C=0;C<R.length;C++){let I=R[C],E=m[I]*3,y=m[I+1]*3,v=m[I+2]*3,M=g[E+1]>d,T=g[y+1]>d,P=g[v+1]>d;if(M===T&&T===P)continue;if(M===T){let X=E;E=v,v=X}else if(M===P){let X=E;E=y,y=X}let F=(d-g[E+1])/(g[y+1]-g[E+1]),D=(d-g[E+1])/(g[v+1]-g[E+1]),U=g[E]+F*(g[y]-g[E]),k=g[E+2]+F*(g[y+2]-g[E+2]),O=g[E]+D*(g[v]-g[E]),Y=g[E+2]+D*(g[v+2]-g[E+2]),$=O-U,ne=Y-k,de=Math.sqrt($*$+ne*ne);if(de<1e-5)continue;f>=c&&h(c*2);let ye=S*$/de,Pe=S*ne/de,ee=f++*4;a.setXYZ(ee,U-ye-Pe,d+.003,k-Pe+ye),a.setXYZ(ee+1,U-ye+Pe,d+.003,k-Pe-ye),a.setXYZ(ee+2,O+ye+Pe,d+.003,Y+Pe-ye),a.setXYZ(ee+3,O+ye-Pe,d+.003,Y+Pe+ye);for(let X=ee;X<ee+4;X++)l.setXYZ(X,_.r,_.g,_.b)}}for(let x of[a,l])x.clearUpdateRanges(),f&&x.addUpdateRange(0,f*12),x.needsUpdate=!0;o.setDrawRange(0,f*6)}}function U1(i,e){let t=i.geometry,n=t.attributes.uv,r=t.attributes.position,s=[],o=[],a=r.array,l=new Float32Array(r.count);for(let x=0;x<t.index.count;x+=6){let g=t.index.array[x],m=g*3,w=a[m],S=a[m+1],_=a[m+2],R=w*w+_*_,C=n.getX(g)>.4,I=!e&&(S>10.6||w<1&&S>6.15),E=(g*1597334677>>>0)/4294967296,y=!I&&(e?E<(R<13e3?.43:.095):C||E<.43),v=y?s:o;for(let P=0;P<6;P++)v.push(t.index.array[x+P]);let M=Math.hypot(a[m+3]-w,a[m+5]-_),T=e?Math.min(.55,.032+M*.095):Math.min(.127,.019+M*.104);for(let P=0;P<4;P++)l[g+P]=y?T:0}let c=new Qe(l,1);t.setAttribute("sway",c),t.setIndex(o);let h=new Ke;for(let x of Object.keys(t.attributes))h.setAttribute(x,t.attributes[x]);h.setIndex(s);let u=new Xe(h,i.material);u.name=e?"Crown tips":"Flower heads and leaf tips",u.userData.wind=!0,u.receiveShadow=!0,i.parent.add(u);let p=i.material,d=p.onBeforeCompile,f=p.customProgramCacheKey();p.onBeforeCompile=(x,g)=>{d(x,g),x.uniforms.solarLeaf=yn,x.uniforms.snWind=fo,x.uniforms.leafSpill=R1,x.uniforms.duskLeaf=at,x.vertexShader=`uniform float snWind;attribute float sway;varying vec3 plantedAt;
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
    #include <opaque_fragment>`)},p.customProgramCacheKey=()=>f+(e?"windClump":"windPetal")}function nu(){let i=qe.shadowmap_pars_fragment,e=i.indexOf("float getShadow("),t=i.indexOf("shadowCoord.z += shadowBias;",e);if(t<0)throw Error("Unexpected Three shadow function");i=i.slice(0,t)+`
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
 `;qe.shadowmap_pars_fragment=i.slice(0,s)+r+a+i.slice(o)}function iu(i,e){let t=matchMedia("(pointer:coarse)").matches,n=t?e:e.clone(),r=t?695e3:124e4,s=r,o=0,a=0,l=0,c=0;return(h,u,p)=>{let d=performance.now();if(!h||d-l>110)a=d,o=0;else if(++o>=27){let f=(d-a)/o;f>17.7?(s=Math.max(r*.48,s*.74),c=0):f<13.1&&++c>=7?(s=Math.min(r,s*1.13),c=0):f>=13.1&&(c=0),a=d,o=0}return l=d,{target:h?n:e,scale:h?Math.min(.91,Math.sqrt(s/(u*p))):1}}}function ru(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let e=new Ht(1,1,{type:Wt,minFilter:Gt,magFilter:Gt,depthTexture:new ji(1,1,Zn),samples:Math.min(4,i.capabilities.maxSamples)}),t=iu(i,e),n=new Ht(1,1,{type:Wt,depthBuffer:!1}),r=new cn,s=new cn,o=new zn(-1,1,1,-1,0,1),a={raw:{value:e.texture},zmap:{value:e.depthTexture},pixel:{value:new Ee},meters:{value:1},lens:{value:new B}};Object.assign(a,{evening:at,twilight:dc,shafts:C1,lightDir:yn,sideSun:{value:0},shadowTex:{value:null},invVP:{value:new $e},lightVP:{value:new $e},eyeRay:{value:new B},speed:{value:0}});let l=new ot({uniforms:a,transparent:!1,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 uv0;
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
  float strength=.029+.077*golden;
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
  lit*=exp(-occlusion*.094);
  vec4 hit=invVP*vec4(uv0*2.-1.,texture2D(zmap,uv0).x*2.-1.,1.);
  // In the axon the camera follows the subject at 568 metres. Apply
  // aerial perspective behind the subject and keep the section crisp.
  vec3 w=hit.xyz/hit.w;
  float path=lens.z>.5?max(0.,z-24.):max(0.,z-561.);
  float veil=(1.-exp(-path*.00126))*(1.-.62*evening);
  vec3 mist=mix(mix(vec3(.67,.763,.85),vec3(.85,.56,.35),twilight),vec3(.034,.062,.134),evening);
  if(z<1140.)lit=mix(air(w,lit),mist,min(.32,veil)*(1.-smoothstep(.94,.99,eyeRay.y)*(1.-lens.z)));

  if(evening>.01)lit+=evening*texture2D(halo,uv0).rgb*.33;
  gl_FragColor=vec4(lit*c.a,c.a);
 }`}),c=new ot({uniforms:{plate:{value:n.texture},zmap:a.zmap},depthWrite:!0,depthFunc:Jr,vertexShader:l.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D plate,zmap;
 void main(){
  vec4 c=texture2D(plate,uv0);
  gl_FragDepth=texture2D(zmap,uv0).x;
  gl_FragColor=vec4(c.rgb/max(.001,c.a),c.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb*=gl_FragColor.a;
 }`}),h=new Kt(2,2),u=()=>new Ht(1,1,{type:Wt,depthBuffer:!1}),p=u(),d=u(),f=u();a.halo={value:f.texture};let x=new cn,g={value:e.texture},m={value:new Ee},w={value:!0};x.add(new Xe(h,new ot({uniforms:{src:g,stride:m,first:w},vertexShader:l.vertexShader,fragmentShader:`varying vec2 uv0;uniform sampler2D src;uniform vec2 stride;uniform bool first;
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
   }`,depthTest:!1,depthWrite:!1})));function S(){let M=Math.ceil(i.domElement.width/5),T=Math.ceil(i.domElement.height/5);for(let P of[p,d,f])P.setSize(M,T);w.value=!0,m.value.set(1/C,1/I),g.value=e.texture,i.setRenderTarget(p),i.render(x,o),w.value=!1,m.value.set(1/M,0),g.value=p.texture,i.setRenderTarget(d),i.render(x,o),m.value.set(0,1/T),g.value=d.texture,i.setRenderTarget(f),i.render(x,o)}s.add(new Xe(h,l)),r.add(new Xe(h,c));let _=u(),R=new cn;R.add(new Xe(h,new ot({uniforms:{raw:a.raw,px:a.pixel},vertexShader:l.vertexShader,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 uv0;uniform vec2 px;uniform sampler2D raw;
  void main(){
   vec2 d=px*.5;
   vec4 c=texture2D(raw,uv0+d)+texture2D(raw,uv0-d)+texture2D(raw,uv0+vec2(d.x,-d.y))+texture2D(raw,uv0+vec2(-d.x,d.y));
   gl_FragColor=vec4(c.rgb/max(c.a,.01),1.);
  }`})));let C=0,I=0,E=!0,y=(M,T,P,F,D)=>{let U=i.domElement,k=t(F,U.width,U.height),O=k.scale;k.target!==e&&(e=k.target,a.raw.value=e.texture,a.zmap.value=e.depthTexture,P=!0);let Y=Math.max(1,Math.floor(U.width*O)),$=Math.max(1,Math.floor(U.height*O));(Y!==C||$!==I)&&(P=!0,C=Y,I=$,e.setSize(C,I),n.setSize(C,I),a.pixel.value.set(1/C,1/I)),a.lens.value.set(T.near,T.far,T.isPerspectiveCamera?1:0),a.meters.value=(T.top-T.bottom)/I,P&&(T.layers.set(0),i.setRenderTarget(e),i.render(M,T),y.glass&&y.glass.visible&&y.glass.material.clippingPlanes[0].constant>7.08&&(_.setSize(Math.ceil(C/2),Math.ceil(I/2)),i.setRenderTarget(_),i.render(R,o),i.setRenderTarget(e),i.autoClear=!1,T.layers.set(2),i.render(M,T),i.autoClear=!0,T.layers.set(0)),a.sideSun.value=yn.value.dot(v.setFromMatrixColumn(T.matrixWorld,0)),a.invVP.value.multiplyMatrices(T.matrixWorld,T.projectionMatrixInverse),T.isPerspectiveCamera?a.eyeRay.value.copy(T.position):T.getWorldDirection(a.eyeRay.value).negate(),a.speed.value=F?1:0,a.shadowTex.value=D.shadow.map.texture,a.lightVP.value.copy(D.shadow.matrix),(E||at.value>.01)&&(S(),E=!1),i.setRenderTarget(n),i.render(s,o),i.setRenderTarget(null)),i.render(r,o),i.autoClear=!1,T.layers.set(1),i.render(M,T),T.layers.set(0),i.autoClear=!0},v=new B;return y.pixel=a.pixel,y.meters=a.meters,y.back={value:_.texture},y}function yc(){let i=new Ft({vertexColors:!0,roughness:.54,metalness:.06,side:et,flatShading:!0});return i.onBeforeCompile=e=>{e.uniforms.twilightSN=at,e.vertexShader=`attribute vec3 masonry;varying vec3 ft;varying vec3 worldP;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ft=masonry;worldP=position;`),e.fragmentShader=`varying vec3 ft;varying vec3 worldP;uniform float twilightSN;
  float hsh(vec2 a){vec3 p=fract(a.xyx*.1013);p+=dot(p,p.yzx+14.32);return fract((p.x+p.y)*p.z);}
  float panes(vec2 xy){vec2 f=fract(xy),q=min(f,1.-f);vec2 p=smoothstep(vec2(.009),vec2(.045)+fwidth(xy)*.1,q);return p.x*p.y;}
  `+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float emitRoom=0.,glass=0.,kind=ft.z;
   vec2 st=ft.xy;
   float room=hsh(vec2(floor(st.x*.46),floor(st.y)));
   if(kind>.5&&kind<3.5){
    float v=fract(st.y),u=fract(st.x);
    float open=panes(st);
    float fin=kind<1.5?0.:kind<2.5?1.-smoothstep(.08,.102,min(u,1.-u)):1.-smoothstep(.016,.037,min(u,1.-u));
    float strip=step(.731,v);
    vec3 spec=mix(vec3(.048,.104,.143),vec3(.224,.316,.354),smoothstep(.15,1.,room));
    spec=mix(spec,vec3(.152,.205,.241),strip*.56);
    if(kind<1.5)spec*=.52;
    glass=open*(1.-fin);
    diffuseColor.rgb=mix(vec3(.084,.096,.106),spec,open);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.724,.711,.662),fin);
    emitRoom=glass*step(.54,room)*(.11+room*.49)*(1.-strip*.91);
   }else if(kind>3.5&&kind<4.5){
    diffuseColor.rgb*=.62+.35*smoothstep(.09,.53,fract(st.y*12.));
   }else if(kind>4.5){emitRoom=.95;}
  `).replace("#include <opaque_fragment>",`
   if(glass>0.){
    vec3 R=inverseTransformDirection(reflect(isOrthographic?vec3(0.,0.,-1.):-normalize(vViewPosition),normal),viewMatrix);
    float roll=.5+.5*sin(worldP.x*.117+worldP.z*.083+sin(worldP.y*.12)+R.x*6.);
    vec3 env=mix(vec3(.046,.085,.075),vec3(.33,.492,.623),smoothstep(-.41,.29,R.y+.007*(worldP.y-15.)));
    outgoingLight=mix(outgoingLight,env*(.75+roll*.35)*mix(1.,.064,twilightSN),glass*.53);
   }
   outgoingLight+=twilightSN*emitRoom*mix(vec3(1.,.563,.268),vec3(.69,.8,.97),.56*step(.81,room));
   #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"Pearl facade",i}function su(){let i=[],e=[],t=[],n=[];function r(_,R,C,I,E,y,v){i.push(_,R,C),e.push(I.r,I.g,I.b),t.push(E,y,v)}function s(_,R,C,I,E=0,y=1,v=I){let M=new _e(I),T=new _e(v),P=0;for(let D=0;D<_.length;D++){let[U,k]=_[D],[O,Y]=_[(D+1)%_.length],$=i.length/3,ne=Math.hypot(U-O,k-Y),de=E===2?1.68:1.52;r(U,R,k,M,P/de,0,E),r(O,R,Y,M,(P+ne)/de,0,E),r(O,C,Y,M,(P+ne)/de,y,E),r(U,C,k,M,P/de,y,E),n.push($,$+1,$+2,$,$+2,$+3),P+=ne}let F=_.map(D=>new Ee(...D));for(let D of[C,R]){let U=i.length/3;for(let[k,O]of _)r(k,D,O,D===C?T:M,0,0,0);for(let k of Pi.triangulateShape(F,[]))n.push(U+k[0],U+k[1],U+k[2])}}let o=(_,R,C,I)=>[[_,R],[_+C,R],[_+C,R+I],[_,R+I]],a=(_,R,C,I,E,y,v,M=0,T=1)=>s(o(_,R,C,I),E,E+y,v,M,T),l=14276817,c=12959153,h=7831944,u=4541779,p=10711373;s([[67.9,-10.7],[162.2,-14.4],[163,-5.7],[202.6,-6.9],[202.6,53.5],[185.2,54.2],[182.9,28],[166.8,24.2],[161.4,24.4],[151,36.4],[144.7,52.8],[117.1,48.5],[92.3,45.7],[62.1,43.7],[63.6,26.7],[71.2,25.9],[71,21.6],[64.3,21.6]],-6.25,-.1,u,0,1,c);let f=[[68,-10.2],[132,-12.5],[133,3.1],[143.7,3.5],[143.7,44.2],[137.2,50.4],[109,46.1],[63,43],[64.1,27],[71.5,25.9],[71.5,19.6],[65.3,19.6]],x=[[68.1,-9.6],[123.6,-11.8],[124.1,-5.4],[134.6,-5.4],[134.6,10.2],[142,11.1],[142,40.1],[135.8,46.3],[108,42.7],[64.3,40.1],[65.1,27.7],[72.1,26.9],[72,19.1],[65.4,18.8]];s(f,-.1,6.4,u,1,1,c),s(f,6.4,7,l),s(x,7,42.9,h,2,8,c),s(x,42.9,47.6,h,3,1),s(x,47.6,48,l,0,1,11317168),a(70,-6,50,15,48,4.2,h,4),a(84,13,40,19,48,3.86,h,4);for(let _=0;_<5;_++)a(85+_*7.6,15,6.75,13,51.86,.55,9871524,4);for(let _=0;_<9;_++)a(69+_*7,12,1.2,3.4,48,1.35,h);for(let _=0;_<10;_++){let R=69+7.55*_;a(R,42.98+(R-63)*.103,.34,.4,-.34,6.98,6445905)}s([[125,48.4],[145,45.3],[146,51.2],[130,53.2]],4.78,5.08,p);let g=[[163,-5.3],[202.56,-6.8],[202.56,53.3],[185.6,53.7],[183.1,35],[179,29.8],[165,23.5]];s(g,-.1,6.4,u,1,1,c),s(g,6.4,7,l);let m=[[165,-5.6],[202.57,-6.85],[202.57,51.86],[192,51.86]];for(let _=1;_<=14;_++){let R=_/14*Math.PI/2;m.push([192-25.9*Math.sin(R),25.96+25.9*Math.cos(R)])}s(m,7,19.3,h,2,3),s(m,19.3,19.82,l),s(m,19.82,61.03,h,3,10),s(m,61.03,61.63,l,0,1,11908790),a(172,-2.2,27,30,61.63,4.02,8490644,4);for(let _=0;_<3;_++)a(173.3+_*8.36,.4,7,22,65.65,.38,h,4);for(let _=0;_<6;_++)a(188.1,33.1+_*2.35,9.2,1.55,61.63,.64,h);for(let _=0;_<5;_++)a(168+_*4.55,29.8+_*4.63,.6,.6,-2,9,l);a(133.4,3.8,33.1,8.1,6.3,.47,h),a(133.4,4,33.1,7.7,6.77,4.57,5730426,3),a(133.4,3.8,33.1,8.1,11.34,.51,l);for(let _=0;_<5;_++){let R=145+_*3.89;a(R,-11,3.37,11,.1,.67,7767121)}a(143,10,22,17,-3,3.06,c),a(145,25,20,17,-4,2.18,12630700);for(let _=0;_<14;_++)a(146,27+_*.67,17,.69,-2,2.1-_*.142,c);for(let _=0;_<4;_++)a(161+_*4,28+_*3,3.85,10.4,-4,3.35-_*.51,11511961),a(161.1+_*4,28.1+_*3,3.65,10.2,-.65-_*.51,.36,6453316);for(let _=0;_<6;_++)a(144+_*3.6,15,.2,.2,-.04,3.12,u),a(144+_*3.6,15,.2,.2,3.08,.3,l,5);let w=new Ke;for(let[_,R]of[["position",i],["color",e],["masonry",t]])w.setAttribute(_,new He(R,3));w.setIndex(n),w.computeVertexNormals();let S=new Xe(w,yc());return S.name="The Pearl | 905 and Levine Center",S.castShadow=S.receiveShadow=!0,S}var ou="eQHgFVxS1vZJXttF82cX9vQ7br6fLPLsQrtQxJrZAwCjy0EakspUFIzx0+G/Zu7nN7NSsKXgPhXb94nGlBoB7SdgumK82v7thfIREIUQAORMBGPUkSZjJ6QesR6euPf2kQE60rOp3PospkrZqq5lMbBXKi1RrM8OCiF4Bnjf0zmZC7ozYcT876FN6eC7ndIXqDu+8Zu4s/aKJOzeifPp+HoT7wuN0fPm30NkPGPRDu2RBjrfX7bs5mJNDddFoB4EpQKqFnns/unBQVaspAjkFx6RznQp6yMMJInzdyX6Ke3K1WmhT++3AMpGqPObtwD4mUUNvqjFGhApmTo7R1Qt7EC3T6Sr/CnoXEE2UabiSilXwr+otNIGH/KE9y/ycxDr5AZ6V6oZ/RQbEIeN2+Ee99KNE5QjzejoQsOpvpgX+/A7bgUF+H0B8+rai++LKZ1BVxJY6I8wUBW96ZkkbtD0HU5RymG2HML4sbtFMZjQJwGJHukmUqrW6eG2YLlcL/UqtmHkYTnJ9+nxOW7gasXs+ZrG1S+SJMoMg/4C/n331u3CY9PmwZcC861IxNqdvs5GrUfDDbib9+xgThC4SkcJ8vgTe9Nz6wPq";var au;function x5(){let i=Uint8Array.from(atob(ou),g=>g.charCodeAt(0)),e=new Int8Array(i.buffer),t=new B,n=new B,r=new B,s=new B,o=new B,a=[],l=[],c=[],h=[],u=[],p=1407,d=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,f=matchMedia("(pointer:coarse)").matches;for(let g=0;g<(f?24:57);g++){let m=g*8;n.fromArray(e,m).normalize(),r.fromArray(e,m+3).normalize(),t.crossVectors(n,r).normalize();let w=g*2.39996323,S=d()*1.9-.82,_=(.33+d()*.67)*Math.sqrt(Math.max(.01,1-S*S));s.set(_*Math.sin(w),S*.84,_*Math.cos(w));let R=.059+d()*.098;for(let C=0;C<2;C++){o.copy(n).multiplyScalar(C?.23:1).addScaledVector(t,C?1:-.2).normalize();let I=new B().crossVectors(r,o).normalize().applyAxisAngle(o,d()-.5),E=new B().crossVectors(o,I).normalize(),y=a.length/3,v=(.64+.5*d())*(.87+.3*S+.26*i[m+7]/255);for(let M=0;M<4;M++){let T=M>>1,P=M&1?1:-1;a.push(...s.clone().addScaledVector(o,T*R).addScaledVector(I,P*R*.34).toArray()),l.push(M&1,T),c.push(...E.toArray()),u.push(v,v,v*.84)}h.push(y,y+1,y+2,y+2,y+1,y+3)}}let x=new Ke;for(let[g,m,w]of[["position",a,3],["uv",l,2],["normal",c,3],["color",u,3]])x.setAttribute(g,new He(m,w));return x.setIndex(h),x}function lu(i,e,t,n,r){if(!e.length||!D1)return;au??=x5();let s=new di({side:et,vertexColors:!0,map:D1,alphaTest:.32});s.onBeforeCompile=c=>{Object.assign(c.uniforms,{airTime:t,sun:n,dark:r}),c.vertexShader=`uniform float airTime;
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
   #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"leaf-edge-2";let o=new gn(au,s,e.length),a=new Et,l=new _e;e.forEach(([c,h,u],p)=>{a.position.copy(c),a.rotation.y=p*2.39996,a.scale.setScalar(Math.max(.72,Math.min(2.1,h))),a.updateMatrix(),o.setMatrixAt(p,a.matrix),o.setColorAt(p,l.setHex(u).multiplyScalar(1.23))}),o.name="Crown / individual sunlit leaves",o.userData.wind=!0,o.receiveShadow=!0,i.add(o)}function cu(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=1757,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=l=>"rgb("+l+","+l+","+Math.round(l*.93)+")",s=(l,c)=>l+(c-l)*n();function o(l,c,h,u,p){e.save(),e.translate(l,c),e.rotate(u);let d=h,f=p*d,x=s(119,238);if($h(e,f,d,x)){e.restore();return}e.fillStyle=r(x),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-f,-d*.13,-f*.86,-d*.67,0,-d),e.bezierCurveTo(f*1.02,-d*.58,f*.89,-d*.13,0,0),e.fill(),e.fillStyle=r(Math.min(255,x*1.17)),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-d),e.bezierCurveTo(f*1.02,-d*.58,f*.89,-d*.13,0,0),e.fill(),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-d*.87),e.strokeStyle="#eae6af8a",e.lineWidth=.85,e.stroke(),e.restore()}for(let l=0;l<4;l++){let u=function(p,d,f,x,g){let m=p+f*Math.sin(x),w=d-f*Math.cos(x);e.beginPath(),e.moveTo(p,d),e.quadraticCurveTo(p+(m-p)*.43+4,d+(w-d)*.6,m,w),e.lineWidth=.94+g*1.13,e.strokeStyle="#8e8360",e.stroke();let S=g?6:9;for(let _=1;_<S;_++){let R=(_+n()*.58)/S,C=p+R*(m-p),I=d+R*(w-d),E=x+s(.39,1.23)*(_%2?1:-1);g?u(C,I,f*s(.32,.59),E,g-1):o(C,I,h*s(.6,1.34),E,c)}o(m,w,h,x,c)};e.save(),e.translate(l%2*512,l>1?512:0),e.beginPath(),e.rect(1,1,510,510),e.clip();let c=[.38,.245,.32,.49][l],h=[31,35,28,26][l];u(253,454,s(264,319),s(-.12,.12),2),u(255,394,s(145,197),s(-1.07,-.7),2),u(254,385,s(157,205),s(.61,1.05),2),l!==1&&u(271,340,136,.11,2),e.restore()}let a=new On(i);return a.anisotropy=2,a}var hu=[[49.7,-.48,42.06,2.7,1.1,1],[50.25,.1,33.99,2.55,1.13,1],[50.2,.7,17.28,3.13,.93,1],[50.43,.86,9.15,2.79,.96,1],[50.92,.97,1.15,3.12,.92,1],[50.6,1.11,-6.87,2.67,1.04,1],[50.87,1.31,-15.28,2.78,1.04,1],[50.71,3.98,-51.76,2.98,1.11,1],[49.94,5.07,-61.85,3.05,1,1],[-31.67,-.45,39.8,3.51,1.07,1],[-31.85,1.47,-16.37,3.08,.94,1],[-31.82,5.62,-44.06,2.99,1.13,1],[-17.51,9.53,-54.17,2.91,1.05,1],[-21.02,-.98,63.41,2.74,.93,1],[-11.36,-.96,62.98,2.82,1.08,1],[-2.51,-.94,62.63,2.54,1.1,1],[17.75,-1.25,71.17,3.35,1.03,1],[17.08,-1.21,88.27,2.75,1.05,1],[16.61,-.6,114.47,2.19,1.1,1],[45.78,-.86,99.22,3.62,1,1],[43.53,1.62,161.13,3.73,.98,1],[110.92,-2.86,71.69,2.84,.92,1],[160.39,-3.43,54.95,2.95,.94,1],[77.27,1.27,-21.51,3.11,1.08,1],[86.49,1.17,-21.98,3.56,1.07,1],[96.14,1.09,-22.56,3.75,1.08,1],[114.85,.95,-25.19,3.76,.99,1],[133.62,.67,-26.37,3.65,.99,1],[152.39,.21,-27.37,3.39,.97,1],[65.32,2.07,-40.47,2.38,1.11,1],[84.37,2.23,-43.46,3.01,1.03,1],[105.02,1.93,-44.64,3.12,.99,1],[115.69,1.88,-46.1,2.65,1.04,1],[125.44,1.57,-46.54,2.94,.95,1],[155.48,.78,-49.47,3.42,1.07,1],[50.27,6.51,-128.18,3.71,.95,1],[50.87,5.91,-137.27,3.69,1.04,1],[50.18,2.41,-182.96,3.61,1,1],[-75.11,-1.13,52.19,2.24,1.09,1],[-90.68,-1.13,47.52,2.82,.97,1],[-99.17,-1.18,46.23,2.63,1.03,1],[-69.6,-.42,30.5,4,.89,1],[-48.05,.36,26.69,2.75,1,1],[-39.67,.12,31.95,3.92,.97,1],[-59.03,.22,26.71,4.18,.96,1],[-41.27,-.59,39.17,2.86,1.1,1],[-39.62,.91,12.11,3.43,1.02,1],[-43,1.16,.79,4.6,.92,1],[-54.14,1.38,-12.77,3.65,1.11,1],[-58.69,1.6,-21.37,4.91,.9,1],[-39.76,2.06,-30.56,3.17,.92,1],[-47.79,2.67,-33.47,2.48,.99,1],[-63.35,3.2,-35.06,3.73,1.08,1],[-54.87,5.58,-41.12,3.84,.9,1],[-70.36,10.71,-49.31,4.68,1.1,1],[-74.54,3.49,-33.73,3.68,.98,1],[-87.49,2,-27.01,4.06,.91,1],[-89.8,1.36,-18.72,3.53,1.06,1],[-80.67,1.39,-20.9,3.36,.95,1],[-114.1,7.37,-34.08,4.09,.94,1],[-111.88,-.17,17.49,3.91,.9,1],[-92.42,.16,15.22,4.41,.99,1],[-100.68,1.36,121.41,4.57,.95,1],[-110.08,3.49,138.54,3.29,1.06,1],[-6.34,-.41,116.15,2.61,.91,1],[7.75,-.44,121.3,2.88,1.08,1],[49.95,-.51,107.05,4.19,.91,1],[77.62,-1.66,88.24,2.88,1.02,1],[71.85,-1.87,78.2,3.43,.94,1],[97.18,-1.23,115.87,3.93,1.09,1],[134.18,-2.85,108.59,3.73,.94,1],[95.79,-.01,142.58,4.24,.89,1],[136.84,-3.16,93.5,3.61,.89,1],[129.74,-3.02,96.53,4.66,1.05,1],[170.45,-3.32,105.04,2.61,.94,1],[55.44,.32,30.18,3.07,.95,1],[55.8,.63,21.86,3.66,.95,1],[66.24,1.06,-16.54,2.92,.99,1],[64.17,.9,-9.85,2.64,1.08,1],[90.9,3.14,-47.34,4.86,1.03,1],[72.69,8.07,-65.26,4,.98,1],[73.73,5.31,-54.66,3.61,1.03,1],[89.51,8.31,-68.5,4.06,.94,1],[149.66,1.21,-50.36,2.82,.98,1],[142.68,5.1,-66.29,2.95,1.05,1],[159.9,2.91,-63.57,3.25,1.08,1],[184.5,1.26,-67.25,3.85,1.1,1],[177.78,5.87,-83.96,4.07,.91,1],[190.32,8.56,-108.81,3.37,1,1],[195.21,8.1,-107.94,2.7,.93,1],[-26.32,11.42,-59.86,4.56,1.06,1],[-103.37,11.32,-47.44,4.31,1.12,1],[-50.96,8.16,-119.85,5.01,.9,1],[-6.62,8.88,-121.32,5.07,1.01,1],[-27.81,8.15,-123.55,2.52,1.04,1],[-92.27,7.06,-117.54,4.45,.96,1],[-122.19,6.17,-124.93,2.83,1.11,1],[-101.14,6.2,-132.11,3.13,1.07,1],[-109.75,6.06,-132.57,3.45,1.01,1],[-33.48,4.83,-168.38,3.1,1.02,1],[-79.46,6.37,-183.85,3.03,1.11,1],[-77.18,6.3,-195.07,4.78,1.09,1],[-61.24,5.72,-175.4,4.98,1.08,1],[-72.42,6.13,-185.78,4.44,1.06,1],[-86.4,6.53,-202.13,5.11,.91,1],[-91.5,6.65,-196.5,2.44,.95,1],[12.43,2.51,-171.76,3.02,1.05,1],[1.36,7.57,-120.78,4.3,1.05,1],[9.71,4.06,-128.34,4.17,1,1],[-1.43,3.29,-189.66,2.65,.91,1],[182.9,8.56,-148.66,3.74,1.08,1],[167.66,8.75,-153.09,3.12,1.01,1],[172.25,8.74,-149.82,2.87,.98,1],[175.74,8.26,-160.69,4.26,1.06,1],[186.73,8.18,-157.48,2.98,1.03,1],[181.92,7.88,-167.3,4.39,1.07,1],[137.48,10.53,-126.99,2.81,1.03,1],[142.23,10.76,-104.6,2.92,1.08,1],[136.95,10.91,-104.04,3.55,1.06,1],[129.56,9.91,-86.85,5.15,1.09,1],[125.31,11.15,-101.69,3.06,1.06,1],[50.08,.44,25.79,2.71,1.11,3],[50.66,2.52,-41.66,3.12,1.01,3],[-7.97,9.17,-54.63,2.75,.94,3],[.78,7.76,-55.12,2.95,1.03,3],[10.51,4.52,-55.76,2.88,1.1,3],[18.55,3.41,-56.04,2.76,1.01,3],[17.78,-1.27,79.67,3.34,.96,3],[17.1,-1.06,97.49,2.13,1.09,3],[74.48,2.13,-41.68,3.14,.91,3],[95.48,1.89,-43.12,2.81,1.09,3],[144.37,1.17,-48.56,2.92,1.09,3],[50.98,2.41,-191.68,3.3,1.07,3],[-83.47,-1.14,49.62,3.18,1.05,3],[-55.09,2.79,-33.81,3.89,.94,3],[-45.6,3.74,-38.24,3.08,1.01,3],[-101.28,2.05,-25.62,3.5,.95,3],[-79.79,2.78,-30.84,2.42,.91,3],[-98.03,-.14,19.13,2.64,.9,3],[-47.99,-.65,98.97,3.29,1.13,3],[-36.19,-.61,95.25,4.91,1.13,3],[-114.52,1.85,118.94,3.11,1.11,3],[-96.76,2.88,135.54,3.1,.97,3],[-39.48,-.44,105.18,3.31,1.1,3],[-6.27,-.22,122.82,2.93,.98,3],[92.23,-1.61,100.48,3.57,.89,3],[117.57,-1.99,126.5,3.97,1.03,3],[116.58,-2.7,99.35,4.84,1.13,3],[106.12,-2.21,102.27,3.62,1.11,3],[119.41,-2.4,116.66,4.2,1.07,3],[103.91,-.4,144.81,3.11,.97,3],[106.15,-.79,139.14,3.06,.91,3],[139.47,-3.1,99.39,3.93,1.09,3],[167.34,-3.49,96.93,4.22,.95,3],[185.96,.33,154.83,3.29,1.03,3],[188.25,-.84,143.13,3.69,.91,3],[149.47,-2.04,152.49,4.32,.96,3],[146.5,-1.91,159.62,2.9,.9,3],[64.28,.86,-5.41,2.74,1.05,3],[58.58,.98,-12.18,3.72,1.01,3],[185.95,2.88,-75.16,5.03,1.12,3],[168.23,7.3,-87.11,4.91,1,3],[159.47,7.4,-82.76,4.97,.89,3],[-14.23,10.95,-58.95,3.13,.9,3],[.29,10.4,-65.19,4.04,.96,3],[-14.07,9.45,-120.5,3.34,.99,3],[-27.25,6.17,-134.59,4.81,1.08,3],[-33.44,6.63,-130.24,4.31,1.07,3],[2.68,4.41,-138.83,2.64,.99,3],[19.74,2.31,-199.04,3.81,.92,3],[58.45,2.73,-183.37,5.03,.89,3],[170.25,9.31,-139.53,4.13,1.04,3],[155,10.43,-131.38,4.3,1.06,3],[128.5,8.8,-79.38,2.88,1.1,3],[116.13,11.01,-93.18,2.75,.96,3],[-31.74,.27,30.86,3.08,1.07,0],[-31.54,.66,20.92,3.23,1.05,0],[-31.39,.92,11.39,3.38,.99,0],[-32.16,1.12,2.4,3.34,1.04,0],[-32.23,1.7,-24.76,3.49,.89,0],[-31.54,2.47,-34.04,3.49,.98,0],[-38.62,-1.04,63.29,2.67,.99,0],[-29.82,-.98,63.2,2.54,.98,0],[6.9,-1,63.39,2.73,1.06,0],[15.77,-1.05,63.26,2.55,1.08,0],[102.77,-2.6,70.52,2.77,.95,0],[121.1,-3.08,73.05,2.62,1.08,0],[129.73,-3.21,73.81,2.28,.9,0],[56.62,-.63,43.35,2.6,.97,0],[59.48,1.31,-19.91,3.23,.98,0],[105.73,1.08,-24.07,3.53,1.13,0],[142.69,.49,-26.93,3.47,1.06,0],[161.14,-.17,-28.8,3.45,.94,0],[170.4,-.84,-28.91,2.59,.98,0],[-42.42,.59,22.7,2.69,.95,0],[-36.4,-.28,37.11,2.89,.98,0],[-48.38,.6,20.79,4.05,1.09,0],[-61.36,.49,20.54,2.71,.98,0],[-47.27,-.19,34.25,5.1,1.07,0],[-58.13,.92,7.67,3.99,1.13,0],[-50.73,1.01,5.84,4.56,1.06,0],[-30.9,1.36,-9.82,3.8,.92,0],[-63.08,6.69,-41.97,4.63,1.01,0],[-78.24,6.13,-38.18,3.59,.95,0],[-50.29,8.12,-46.51,4.16,1.01,0],[-72.07,1.74,-26.43,4.68,.97,0],[-55.65,2.03,-28.01,2.7,.91,0],[-92.07,10.69,-45.57,2.73,.96,0],[-83.06,9.51,-43.8,4.64,.94,0],[-68.85,4.95,-37.91,2.97,1.13,0],[-109.13,1.8,-23.49,4.32,1.03,0],[-67.21,-1.22,84.28,2.47,.97,0],[-65.07,-1.3,59.71,2.46,1.05,0],[-42.86,-.74,91.9,3.59,1.11,0],[-61.7,-1.21,82.58,4.15,.91,0],[-47.55,-.95,85.68,2.97,1.07,0],[-41.03,-.91,84.65,4.33,1.03,0],[-57.62,-.7,99.99,3.41,1,0],[-111.57,2.87,131.79,2.45,.95,0],[-115.85,3.31,134.43,2.81,.97,0],[-13.29,.04,126.08,2.9,1.06,0],[10.21,-.22,126.59,3.73,1.1,0],[54.59,-.64,104.11,2.74,1.05,0],[70.58,-.94,100.4,2.57,1.01,0],[64.06,-1,99.09,5.02,.97,0],[78.61,-1.98,81.14,4.84,.94,0],[86.35,-1.83,89.63,2.92,1.12,0],[69.27,-1.56,87.53,4.58,1.11,0],[86.46,-2.17,75.09,2.62,.96,0],[106.83,-1.3,129.29,5.04,1.06,0],[98.32,-1.56,109.36,3.64,1.12,0],[111.63,-2.17,113.08,4.38,1.02,0],[131.31,-2.58,118.47,4.63,.91,0],[103.01,-1.29,123.64,3.06,.91,0],[93.03,.55,151.7,3.47,1.11,0],[146.88,-3.29,95.1,5.12,1.06,0],[141.15,-3.29,89.6,3.11,.94,0],[176.2,-3.53,98.27,2.89,1.09,0],[190.05,.07,150.94,3.08,1.09,0],[154.78,-2.09,145.21,2.66,1.06,0],[145.25,-2.3,143.85,3.99,.94,0],[163.26,-1.09,153.63,3.08,1.01,0],[153.14,-1.58,160.96,3.23,.93,0],[63.54,3.04,-44.49,2.52,.91,0],[72.57,3.74,-47.96,3.55,.96,0],[85.73,5.51,-56.65,2.46,1.03,0],[148.07,3.52,-62.05,4.29,1.11,0],[161.34,1.17,-53.76,3.67,.94,0],[134.72,3.44,-56.71,5.11,.92,0],[176.61,1.75,-65.21,2.78,1.09,0],[187.09,7.97,-102.08,3.09,1.07,0],[195.79,7.29,-100.04,2.91,1.09,0],[3.13,8.4,-59.81,3.12,.96,0],[-119.24,11.04,-43.46,2.94,.97,0],[-120.93,8.26,-33.99,3.51,.89,0],[-113.28,10.97,-43.36,2.47,1.08,0],[-17.63,7.49,-127.09,4.78,.97,0],[-15.34,11.5,-108.66,2.97,.99,0],[-27.4,9.99,-117.24,4.49,.94,0],[-92.05,11.07,-99.92,3.65,.93,0],[-88.39,9.01,-109.51,4.74,1.1,0],[-106.3,7.43,-112.33,2.61,1.11,0],[-112.34,6.1,-126.71,4.14,1.02,0],[-116.66,6.1,-143.57,4.78,.94,0],[-99.82,6.19,-144.01,2.75,1.12,0],[-29.39,4.77,-162.29,4.41,1.04,0],[-23.18,4.66,-157.29,3.95,1.08,0],[-44.05,5.24,-159.85,3.48,.89,0],[-38.85,5.05,-162.49,2.47,1.08,0],[-79.18,6.35,-178.48,3.18,1.02,0],[-87.41,6.57,-190.17,2.88,1.02,0],[-93.32,6.67,-191.69,2.87,1.08,0],[15.45,2.36,-179.42,4.88,.97,0],[8.54,2.8,-165.23,3.79,1.05,0],[-.93,3.42,-162.67,4.78,.95,0],[1.81,3.1,-170.04,3.89,1.02,0],[9.69,5.2,-118.63,4.02,.99,0],[-5.75,3.73,-210.69,5.13,1.09,0],[5.02,3.03,-201.61,3.45,1.08,0],[71.74,10.96,-139.66,3.79,.98,0],[59.68,10.82,-132.08,2.63,.92,0],[178.31,8.89,-143.07,3.78,1.06,0],[176.84,8.58,-151.43,2.83,1.05,0],[166.75,9.02,-146.19,4.36,1.01,0],[195.36,8.04,-159.64,3.46,1.09,0],[152.16,10.74,-109.14,5.11,.91,0],[128.84,10.67,-95.57,2.51,1.12,0],[118.93,10.52,-87.63,4.15,1.03,0],[46.64,-1.39,72.23,3.12,1.05,2],[46.19,-1.33,80.38,3.2,1.06,2],[46.42,-1.15,89.39,3.94,1.03,2],[44.48,-.31,116.96,3.61,1,2],[44.74,.06,125.68,3.95,1.13,2],[43.81,.45,134.19,3.86,1.12,2],[43.59,.88,143.17,3.89,.92,2],[43.24,1.24,151.64,3.18,.98,2],[-54.62,.71,15.61,4.64,.96,2],[-65.22,.69,14.05,5.06,.96,2],[-45.26,.95,9.88,2.68,1.1,2],[-49.08,1.9,-25.87,4.9,.91,2],[-51.39,1.55,-19.03,3.97,.99,2],[-40.89,1.33,-8.02,3.51,.93,2],[-92.52,4.33,-32.91,3.59,1.04,2],[-96.09,-.56,24.22,4.25,.9,2],[-104.62,-.17,18.36,5.05,1.03,2],[-56.19,-.91,91.88,2.87,1.09,2],[-30.82,-.96,81.32,4.37,1.11,2],[-123.83,3.44,129.27,4.38,1.12,2],[-109.98,1.93,122.86,3.9,.89,2],[-117.83,2.59,124.8,3.97,.99,2],[-24.81,.13,124.16,3.79,1.04,2],[75.21,-1.3,94.11,4.86,1.07,2],[82.66,-1.4,95.67,2.66,.94,2],[109.43,-.46,149.68,3.47,1.12,2],[100.54,-.49,138.62,3.17,.99,2],[129.3,-3.12,89.77,2.67,1.12,2],[163.63,-3.29,104.29,3.48,1,2],[161.16,-3.5,93.58,3.62,1.11,2],[177.66,-1.14,142.6,3.28,.98,2],[176.13,-.58,149.05,4.08,1.05,2],[160.94,-1.6,148.07,4.45,1.09,2],[57.57,.88,-2.26,4.83,1.09,2],[80.64,5.31,-55.69,2.66,1.01,2],[93.04,6.46,-60.99,4.02,1.13,2],[108.48,6.49,-63.59,3.7,1.13,2],[102.15,8.57,-71.09,3.81,.96,2],[156.73,2.24,-58.59,3.62,1.12,2],[152.5,4.43,-67.58,3.8,1.11,2],[145.43,2.37,-55.42,3.86,1.09,2],[189.95,.2,-64.66,3.39,.99,2],[184.47,6.1,-87.91,4.99,1.07,2],[186.32,7.28,-95.73,2.6,.89,2],[191.82,2.61,-77.27,2.83,1.1,2],[197.08,4.14,-85.75,2.9,.93,2],[183.54,8.75,-106.52,3.39,1.05,2],[-9.96,11.48,-63.11,2.42,1.09,2],[10.05,5.6,-62.1,3.71,1.01,2],[-47.08,10.42,-112.34,2.52,.89,2],[-9.26,5.96,-134.34,2.48,.93,2],[-100.2,7.66,-112.64,4.93,1.1,2],[-124.99,6.07,-130.3,4.14,1.06,2],[-40.73,5.26,-154.97,2.84,1.03,2],[-46.63,5.44,-153,4.94,.93,2],[-32.6,5.04,-154.83,3.88,.91,2],[-99.5,6.77,-199.23,3.86,1.03,2],[-97.96,6.75,-206.21,2.93,1.03,2],[-3.81,3.44,-169.41,2.42,1.08,2],[-2.87,3.34,-174.57,2.56,1.1,2],[19.45,2.38,-161.67,3.69,1.08,2],[19.62,2.29,-169.49,3.85,1.03,2],[-2.25,10.37,-115.85,2.48,.93,2],[5.58,4.32,-134.19,3.23,.92,2],[-7.19,6.55,-129.27,4.37,1.04,2],[-.83,3.32,-196.91,5.15,1.06,2],[4.54,3.26,-216.77,4.59,.92,2],[-13.33,3.98,-199.66,3.61,1.12,2],[60.32,9.2,-139.67,3.35,.93,2],[182.64,8.15,-159.81,2.41,1.11,2],[123.19,10.88,-94.78,3.55,1.01,2],[-37.44,2.89,-36.41,3.42,1.07,4],[-106.66,6.38,-33.88,3.99,1.06,4],[-118.12,3.43,-26.51,4.93,1.01,4],[-102.09,.82,115.33,3.11,.94,4],[69.85,-.66,106.23,2.93,.97,4],[84.54,-1.18,101.36,3.41,1.11,4],[116.68,-2.46,110.5,2.63,1.09,4],[175.66,.23,158.22,2.62,.99,4],[160.35,-1.05,159.65,3.99,1.06,4],[69.09,1.28,-20.88,2.46,1.05,4],[171.28,5.64,-80.65,3.77,1.06,4],[-40.36,8.34,-121.11,5.01,.91,4],[-59.17,8.49,-117.2,5.02,.94,4],[-104.76,9.57,-104.47,3.2,1.05,4],[-99.85,6.38,-126.66,3.67,1.09,4],[-89.65,6.59,-183.29,5,.91,4],[13.24,2.47,-187.49,4.76,.91,4],[12.14,2.72,-206.92,5.01,.95,4],[139.67,9.7,-90.25,3.03,1.1,4],[144.68,10.12,-97.05,4.34,1.06,4],[-45.32,.55,23.1,.69,1.1,5],[-43.39,.7,19.27,1.44,1.08,5],[-49.94,.45,24.39,.89,1.03,5],[-51.96,.3,26.91,1.33,1.07,5],[-42.78,-.3,36,1.52,.93,5],[-36,.24,30.77,1.51,1.04,5],[-33.76,-.05,35.21,.8,1.04,5],[-35.75,.11,32.83,1.36,.95,5],[-46.47,.76,16.62,.82,1.01,5],[-47.96,.89,11.52,.99,.91,5],[-43.23,1,7.75,.94,1.1,5],[-41.96,1,8.28,1.18,1.04,5],[-49.27,.93,9.36,.94,.94,5],[-62.66,.81,10.53,.83,1.1,5],[-54.32,.9,9.25,1.07,1.13,5],[-60.3,.79,11.72,.9,.89,5],[-58.45,1.02,3.32,.69,1.12,5],[-62.24,.95,5.6,1.5,.99,5],[-47.52,1.1,2.42,1.1,1.04,5],[-45.84,1.25,-4.5,.87,.94,5],[-41.86,1.03,6.73,1.09,1.1,5],[-50.99,1.31,-8.75,.89,1.09,5],[-50.32,1.4,-13.36,.7,1.01,5],[-53.9,1.48,-16.69,.73,.9,5],[-52.87,2.25,-30,1.32,.9,5],[-45.04,1.63,-22.27,.68,.93,5],[-62.73,1.47,-18.5,.87,1.06,5],[-57.38,1.44,-15.64,1.47,.97,5],[-48.76,1.45,-15.71,1.24,1.07,5],[-51.91,1.72,-22.88,.86,.94,5],[-34.58,3.41,-38.49,1.39,.92,5],[-40.18,3.56,-38.49,.75,1.12,5],[-35.96,4.07,-40.26,1.37,1.07,5],[-57.51,2.28,-31.07,1.13,.98,5],[-59.62,2.32,-31.73,.98,1.13,5],[-59.2,2.9,-34.33,.72,1.11,5],[-35.37,2.17,-31.82,1.49,1.06,5],[-41.54,2.48,-33.67,1.07,1.07,5],[-37.09,1.84,-28.25,.75,.89,5],[-43.05,2.36,-32.43,1.4,1.11,5],[-75.68,7.66,-41.35,1.05,.99,5],[-77,8.47,-42.62,1.41,.89,5],[-79.67,8.15,-41.56,.84,1.11,5],[-46.01,8.61,-48.07,.98,1.02,5],[-46.41,5.63,-42.35,1.05,.94,5],[-48.21,4.51,-39.78,1.28,1.08,5],[-49.74,3.73,-37.6,.95,.89,5],[-52.08,2.14,-28.8,.76,.91,5],[-54.32,1.87,-25.58,.96,1.03,5],[-59.15,2.11,-29.97,1.32,.94,5],[-76.04,11.27,-51.03,1.43,1.03,5],[-74.55,9.99,-46.4,1.48,.89,5],[-70.35,11.46,-53.87,1,.95,5],[-69.3,8.37,-43.88,.69,.92,5],[-96.01,4.61,-32.84,.85,.99,5],[-90.47,2.47,-28.74,.77,.93,5],[-93.97,2.68,-28.93,1.1,1.03,5],[-95.94,4,-31.7,.79,1.04,5],[-104.43,2.88,-27.8,1.26,.96,5],[-99.83,1.45,-21.21,.75,.97,5],[-104.31,1.85,-24.4,1.31,.91,5],[-102.16,3.21,-28.97,1.11,1.11,5],[-89.23,1.54,-22.29,.86,.96,5],[-86.85,1.47,-21.48,1.2,.98,5],[-83.96,1.68,-24.73,1.21,.98,5],[-91.84,9.07,-41.46,1.23,1.1,5],[-94.71,10.54,-44.58,.97,.95,5],[-78.28,1.63,-24.57,.86,.93,5],[-81.77,1.26,-17.92,1.19,1.13,5],[-80.72,1.23,-17.05,.83,1.02,5],[-84.69,1.47,-21.85,1.25,1.08,5],[-82.12,3.14,-31.59,.87,.9,5],[-78.82,1.95,-27.31,1.17,1.1,5],[-79.67,3.86,-33.66,.72,1.11,5],[-82.6,3.91,-33.36,1.4,1.07,5],[-80.43,11.05,-49.07,.9,1.01,5],[-81.58,6.55,-38.37,.92,.89,5],[-113.78,2.03,-23.54,.91,1.11,5],[-116.73,1.81,-21.72,.9,.93,5],[-110.78,3.33,-27.72,1.19,1.08,5],[-109.04,1.24,-18,1.38,1.07,5],[-104.96,1.37,-20.53,1.46,1.01,5],[-117.43,6.02,-31.25,1.44,.93,5],[-113.59,4.55,-29.55,1.14,.98,5],[-113.8,10.03,-39.32,1.12,1.11,5],[-101.51,-.77,25.32,.74,1.02,5],[-91.47,-.51,24.44,1.16,1.11,5],[-88.12,.15,16.54,1.37,.98,5],[-89.94,.37,11.53,1.27,.96,5],[-94.74,.32,11.64,1.5,1.1,5],[-46.54,-.78,92.4,.76,1.1,5],[-42.99,-.84,87.94,1.44,.92,5],[-45.42,-.85,88.53,1.41,.98,5],[-54.35,-.96,88.83,1.09,.92,5],[-52.92,-.86,92.36,.67,1.07,5],[-60.25,-.97,91.2,.98,1.07,5],[-57.74,-1.02,88.25,1.04,1.04,5],[-49.25,-.92,87.83,.77,1,5],[-49.1,-.87,89.61,1.08,1.01,5],[-47.72,-.86,89.4,1.09,1.02,5],[-31.84,-.83,85.76,1.43,1.12,5],[-32.79,-1.06,77.52,1.39,1.07,5],[-32.44,-1.09,75.89,.73,.96,5],[-34.98,-1.07,77.23,1.37,1.02,5],[-31.34,-1.09,76.08,.69,1,5],[-109.12,2.88,132.83,1.39,.97,5],[-110.49,2.52,128.63,1.2,1.02,5],[-114.62,2.24,123.25,1.24,1.03,5],[-118.03,2.24,120.63,1.39,1.12,5],[-128.85,4.09,131.34,.65,.93,5],[-124.45,3.87,134.3,1.34,1.1,5],[-125.22,3.2,124.41,1.35,1.13,5],[-97.12,.94,118.41,1.24,.97,5],[-95.15,1.03,119.76,1.02,.91,5],[-104.55,1.1,117.13,1.36,1,5],[-113.82,3.06,132.71,1.25,.95,5],[-112.88,3.22,134.91,1.2,1.13,5],[-20.65,-.02,121.41,1.28,1.02,5],[-20.9,.13,125.08,1.37,.91,5],[-24.72,-.05,119.72,1.18,.98,5],[-23.12,.32,128.47,.71,.93,5],[-9.51,-.1,124.6,.8,1.06,5],[-7.47,-.08,125.82,1.36,.98,5],[-3.06,-.26,122.99,.73,1.07,5],[-9.63,-.24,120.54,.98,.96,5],[-9.32,-.37,115.63,1.28,.96,5],[-2.52,-.49,115.67,1.09,1.07,5],[13.82,-.13,127.69,1.08,1.09,5],[11.62,-.35,123.15,1.39,1.03,5],[6.56,-.31,124.45,1.42,1.02,5],[5.05,-.35,123.01,.92,1.05,5],[3.8,-.4,121.37,.83,1.1,5],[57.79,-.76,102.51,.95,.91,5],[52.09,-.75,100.66,1.27,1.04,5],[56.74,-.59,106.09,1.03,.93,5],[96.08,-1.8,100.67,1.3,1.04,5],[87.88,-1.39,100.44,1.02,1.12,5],[92.67,-1.82,96,.91,.94,5],[94.4,-1.88,96.62,.72,.91,5],[76.33,-1.05,98.92,1.11,1.02,5],[70.47,-1.07,97.93,1.14,.89,5],[73.57,-1.04,98.68,1.36,.9,5],[69.84,-1.3,93.49,.95,1.08,5],[80.1,-1.41,93.81,.71,.93,5],[81.4,-.93,103.99,1.18,.9,5],[86.65,-1.12,104.96,1.06,.97,5],[76.16,-1.74,85.9,1.14,.91,5],[81.81,-1.71,89.24,1.27,.97,5],[74.97,-1.51,90.27,.77,.89,5],[83.62,-2.08,73.33,.84,.94,5],[82.71,-2.12,76.56,1.38,.9,5],[85.59,-2.07,71.85,.98,1.02,5],[116.41,-2.59,104.21,1.04,1.07,5],[117.86,-2.84,93.91,1.33,.9,5],[111.48,-1.68,126.67,1.12,1.11,5],[104.73,-.9,135.26,1.51,1,5],[105.74,-1.5,122.7,1.11,.97,5],[100.69,-1,127.23,1.03,1.13,5],[99.26,-1.07,123.3,1.4,.97,5],[106.45,-1.47,124.68,1.04,1.01,5],[108.41,-.23,154.39,.98,.94,5],[113.25,-.67,149.6,1.42,.9,5],[112.11,-.51,152.23,1.49,.93,5],[105.37,-.31,148.37,.67,.96,5],[107.2,-.43,147.62,1.01,1.1,5],[107.71,-.66,143.35,1.24,.9,5],[100.73,-.08,147.75,.91,1.1,5],[100.38,-.3,142.51,1.4,1.06,5],[98.15,-.45,136.2,.77,.92,5],[94.24,.31,147.66,1.14,1.04,5],[89.89,.8,153.65,1.47,.92,5],[94.7,.57,154.7,.9,.97,5],[92.37,.43,147.83,1.39,1.1,5],[109.63,-.86,141.34,1.1,1.05,5],[108.12,-1.02,136.7,.71,1.08,5],[148.85,-3.21,100.61,1.32,1.01,5],[140.37,-3.2,94.22,.67,.98,5],[152.94,-3.36,95.74,1.34,.99,5],[151.45,-3.43,90.77,1.15,.97,5],[131.95,-3.13,90.96,1.22,.97,5],[131.95,-3.11,92.45,1.13,1.01,5],[132.94,-3,100.42,1.34,1.07,5],[128.32,-3.13,87.38,1.12,1.04,5],[126.48,-3.08,89.74,1.1,1.07,5],[131.61,-3.17,87.95,1.03,1.07,5],[144.19,-3.19,98.56,1.29,.9,5],[144.64,-3.15,100.79,1.3,1.04,5],[137.25,-3.02,102.48,.92,1.12,5],[169.95,-3.62,92.53,1.46,1.1,5],[172.12,-3.58,94.93,1.53,.96,5],[172.55,-3.39,102.76,.79,.92,5],[171.62,-3.41,101.93,.91,1.1,5],[159.11,-3.53,90.88,.67,1,5],[157.66,-3.47,92.93,1.47,.97,5],[162.59,-3.45,96.77,.87,.89,5],[182.46,.16,154.38,1.47,1.07,5],[190.07,.75,157.3,.95,1.07,5],[184.65,-.16,150.49,1.04,1.08,5],[183.99,-.04,151.89,.73,1.07,5],[178.2,-1.49,138.77,1.32,1.07,5],[180.06,-.67,146.74,1.32,.91,5],[179.86,-1.45,138.65,1.01,1.06,5],[177.91,-.8,146.13,.75,.98,5],[186.07,-.44,147.38,.81,.99,5],[191.55,-1.03,140.87,.74,1.03,5],[189.81,-1.28,138.69,.94,1.05,5],[184.22,-.74,144.93,1.5,1.09,5],[177.73,-.11,153.41,.88,1.09,5],[180.02,-.07,152.96,1.48,1.12,5],[190.25,-.38,146.88,1.09,.98,5],[160.31,-1.88,143.84,1.01,.97,5],[163.53,-1.74,143.14,1.52,1.06,5],[155.66,-1.27,163.92,.83,1.08,5],[153.42,-1.36,165.65,.95,1.1,5],[151.05,-1.54,164.94,1.21,1.03,5],[154.79,-1.58,158.27,1.13,.93,5],[52.67,.14,33.64,.83,1.08,5],[53.13,.42,27.39,.93,1.01,5],[71.55,1.33,-21.74,1.17,1.03,5],[70.18,1.1,-17.9,.75,.97,5],[66.7,1.26,-20.26,1.42,.93,5],[79.01,4.88,-53.77,.82,1.12,5],[79.45,4.56,-52.44,.72,1.06,5],[64.38,3.88,-47.48,1.36,1.04,5],[60.94,2.41,-41.84,1.32,1.03,5],[75.28,4.5,-51.61,1.36,.97,5],[69.16,3.43,-46.29,1,1.07,5],[75.73,4.11,-50.05,1.03,1.04,5],[71.35,9.18,-70.11,1.53,.97,5],[68.15,8.17,-65.41,.67,.92,5],[68.32,7.56,-62.66,.65,.91,5],[70.98,6.44,-58.5,1.53,1.02,5],[75.65,6.32,-59,1.29,.94,5],[78.2,5.13,-54.71,.88,1.11,5],[84.76,6.03,-58.83,.85,.97,5],[86.07,4.76,-53.46,1.4,1.06,5],[83.57,5.79,-57.8,.67,1.05,5],[87.39,6.29,-59.95,1.37,.94,5],[98.67,8.9,-72.61,.82,1.05,5],[106.21,9.06,-73.73,.94,1.1,5],[97.71,8.13,-68.83,1.25,.96,5],[103.64,9.47,-75.72,1.24,1,5],[157.21,4.29,-68.93,1.16,.98,5],[152.21,3.4,-63.14,1.52,1.02,5],[154.76,3.39,-64.04,.81,1,5],[148.08,2.6,-57.63,1.23,1.08,5],[147.53,4.59,-66.22,1.15,.95,5],[160.43,3.47,-66.6,1.07,.94,5],[163.57,2.6,-63.37,.72,1.13,5],[130.66,4.66,-61.16,.79,1.06,5],[139.75,3.25,-57.43,.88,.96,5],[139.15,4.04,-60.62,1.42,.96,5],[137.41,2.1,-51.62,.69,1.1,5],[175.56,2.37,-67.66,.69,.95,5],[179.82,1.5,-65.64,1.19,.98,5],[181.28,5.19,-82.27,.89,1.09,5],[179.58,6.68,-88.85,1.3,.91,5],[185.26,7.63,-98.16,1.22,1.02,5],[187.75,9.22,-112.13,1.2,.97,5],[192.91,8.77,-111.89,1.16,.92,5],[186.49,8.9,-109.08,1.02,1.01,5],[186.56,8.59,-107.01,.95,.95,5],[196.2,8.41,-111.2,.99,.93,5],[194.58,7.85,-104.95,.83,.93,5],[194.65,8.46,-110.67,1.12,.9,5],[198.73,7.03,-99.93,1.5,1.07,5],[192.91,7.16,-97.47,1.36,.99,5],[12.03,4.45,-58.89,.83,.92,5],[6.37,7.7,-64.02,.66,1.12,5],[14.74,3.89,-60.28,.86,1,5],[-122.23,11.05,-43.33,1.11,.93,5],[-115.99,11.05,-43.84,.76,.97,5],[-121.71,10.96,-41.67,1.1,1.06,5],[-97.98,10.93,-45.5,.87,.99,5],[-120.73,6.03,-30.61,.82,1.13,5],[-124.43,7.16,-31.66,1.1,1.08,5],[-41.01,7,-127.03,.99,1,5],[-33.93,8.76,-120.62,.69,.91,5],[-46.57,7.95,-121.49,.98,1.06,5],[-58.51,10.15,-111.33,.98,.96,5],[-47.01,9.37,-116.31,1.2,1.11,5],[-45.57,9.86,-114.81,1.39,.98,5],[-50.32,10.83,-109.91,.66,.94,5],[-12.31,10.47,-117.18,.75,1.05,5],[-16.71,8.81,-122.41,1.24,.96,5],[-10.78,9.62,-119.94,.69,.9,5],[-10.84,10.25,-117.98,1.05,1.02,5],[-26.75,5.73,-139.41,1.41,.96,5],[-26.03,6.88,-129.27,1.09,1.11,5],[-25.2,5.77,-138.79,.88,1.02,5],[-24.69,7.68,-125.71,.85,1.11,5],[-30.1,8.28,-122.81,.74,1.05,5],[-31.19,7.6,-125.23,.74,.93,5],[-19.38,11.5,-108.26,1.37,1.02,5],[-25.14,11.15,-112.27,1.18,1.05,5],[-31.41,10.83,-113.16,1.49,1.04,5],[-28.71,11.03,-112.48,1.06,1.04,5],[-104.41,7.89,-110.63,.96,1.13,5],[-109.17,7.04,-113.85,.91,1.12,5],[-108.28,7.65,-110.77,1.36,1.1,5],[-100.31,9.64,-105.04,.67,1.04,5],[-107.37,8.61,-107.2,.83,1.07,5],[-102.32,10.68,-100.47,1.49,.93,5],[-101.58,10.28,-102.41,.88,.93,5],[-87.21,7.06,-118.18,.88,1.08,5],[-94.43,8.04,-112.06,1.1,1.08,5],[-97.76,6.18,-141.27,1.31,1.02,5],[-100.83,6.16,-140.69,.75,.95,5],[-97.16,6.23,-146.11,1.05,.98,5],[-125.38,6.02,-135.54,.66,1.07,5],[-120.69,6.05,-129.8,1.44,1.07,5],[-121.59,6.02,-134.1,.66,1.1,5],[-125.57,6.03,-134.17,1.32,1.11,5],[-98.57,6.24,-131.61,.75,1.09,5],[-103.98,6.41,-123.62,1.25,.97,5],[-97.06,6.58,-123.12,.66,.93,5],[-96.26,6.4,-127.4,1.35,.91,5],[-41.3,5.39,-151.2,.68,1.07,5],[-40.17,5.16,-158.12,1.48,.9,5],[-47.58,5.37,-157.95,1.51,.94,5],[-52.88,5.55,-154.15,.68,.97,5],[-18.9,4.44,-158.66,1.45,1.02,5],[-25.2,4.66,-160.88,1.27,1.02,5],[-19.2,4.62,-154.13,1.14,1.08,5],[-25.3,4.86,-153.39,1.26,.92,5],[-34.7,4.9,-164.45,1.22,1.02,5],[-36.76,4.94,-168.25,1.03,.93,5],[-40.42,5.14,-159.51,.67,1.01,5],[-42.1,5.13,-164.35,.77,1.13,5],[-36.29,4.94,-165.39,.91,.9,5],[-36.89,5.03,-160.37,1.48,1.02,5],[-76.06,6.24,-175.18,.7,1.12,5],[-90.64,6.62,-188.05,.77,1.08,5],[-89.82,6.62,-192.47,1.14,.98,5],[-94.47,6.61,-180.24,1.15,.9,5],[-87.32,6.53,-178.58,1.51,.94,5],[-92.48,6.59,-178.97,.81,1.06,5],[-5.68,3.6,-166.04,.71,1.06,5],[-1.58,3.29,-170.83,1.36,1.05,5],[-1.62,3.33,-168.31,1.39,1.06,5],[-5.17,3.5,-172.03,1.16,.91,5],[16.71,2.33,-173.82,1.29,.91,5],[11.1,2.54,-176.7,1.08,1.09,5],[10.55,2.57,-182.03,1.51,.91,5],[18.08,2.29,-174.61,.89,1.08,5],[-.58,3.2,-174.18,.88,.9,5],[-5.41,3.57,-167.05,.94,.93,5],[-5.7,3.63,-164.82,.73,.95,5],[5.73,2.85,-172.01,1.18,1,5],[1.52,3.07,-174.35,1.31,.95,5],[16.56,2.51,-159.63,1.15,.96,5],[23.1,2.29,-163.89,.75,1.05,5],[23.45,2.26,-166.95,1.19,1.07,5],[-.09,6.37,-125.62,1.37,1.02,5],[1.99,9.59,-115.53,1.03,1.06,5],[3.58,5.76,-124.58,1,1.06,5],[4.48,4.11,-140.67,.67,1.03,5],[5.76,5.18,-124.65,.7,1.1,5],[5.71,4.69,-128.86,1.19,.93,5],[8.81,4.56,-123.68,1.05,1.12,5],[14.68,3.52,-126.89,.89,.93,5],[7.47,7.26,-115.54,.87,1.02,5],[5.56,6.61,-119.32,1.44,.92,5],[5.31,5.98,-121.48,1.08,1.01,5],[8.68,3.92,-133.91,.66,.9,5],[1.87,4.87,-133.69,.77,.97,5],[-3.56,5.56,-133.41,1.23,1.06,5],[-2.44,6.57,-126.46,1.04,.9,5],[-9.28,3.9,-214.5,1.01,1.01,5],[-.28,3.44,-209.21,.93,.93,5],[11.71,2.57,-192.18,.9,1.12,5],[17.48,2.3,-185.54,.9,.98,5],[17.97,2.31,-191.62,.82,1.08,5],[9.73,3.01,-217.57,1.01,.9,5],[6.05,3.13,-212.25,1.38,.9,5],[22.62,2.27,-203.02,1.47,1.02,5],[23.62,2.24,-200.88,1.33,1.05,5],[21.48,2.25,-195.64,.9,.99,5],[19.24,2.36,-203.57,.92,.92,5],[8.1,2.84,-200.17,.91,.97,5],[.98,3.29,-203.72,1.44,.96,5],[3.92,3.14,-205.19,.76,1.04,5],[57.9,9.69,-135.88,.85,1.07,5],[56.37,8.14,-139.34,1.2,1.13,5],[61.34,8.02,-143.61,1.06,1.06,5],[179.35,8.7,-146.34,1.26,.94,5],[180.56,8.45,-152.87,.85,.96,5],[179.37,9.33,-138.01,.85,1.02,5],[177.06,9.22,-139.39,1.06,.95,5],[182.54,8.81,-143.76,1.22,.95,5],[169.42,9.87,-134.57,.72,.9,5],[166.17,9.54,-138.27,1.47,.96,5],[166.32,9.71,-136.67,.68,.97,5],[169.42,9.05,-143.42,.93,1.04,5],[170,8.86,-148.19,1.08,1.09,5],[163.69,9,-149.08,1.1,.98,5],[162.71,8.98,-150.23,1.19,1.06,5],[176.5,7.97,-168.47,1.36,.98,5],[185.58,7.93,-164.29,.97,.92,5],[186.74,7.85,-166.03,1.16,.94,5],[195.01,8.17,-156.4,1.3,1.03,5],[191.06,8.11,-158.5,1.48,.93,5],[193.36,7.91,-162.88,1.39,1,5],[181.93,8.29,-156.46,.89,.98,5],[179.47,8.22,-159.67,1.4,1.08,5],[181.16,8.11,-161.7,.88,1.1,5],[134.41,10.63,-125.45,1.14,1.04,5],[140.03,10.39,-129.53,.94,1.05,5],[136.8,10.66,-124.4,1.26,1.04,5],[143.75,10.49,-102.02,1.43,1.01,5],[139.5,10.63,-101.82,.94,1.12,5],[140.38,11.01,-107.14,1.3,.96,5],[146.21,10.76,-106.41,1.03,1.04,5],[126.59,10.68,-93.8,.84,.91,5],[127.85,10.92,-99.1,1.04,1.04,5],[137.47,10.01,-92.8,1.18,.92,5],[141.41,9.24,-86.3,1.28,.95,5],[127.59,8.08,-75.63,.7,.95,5],[131.58,8.53,-78.68,.92,1.03,5],[128.81,10.95,-100.23,.72,.97,5],[129.5,11.12,-103.33,1.5,1.04,5],[121.14,11.29,-102.1,1,1.09,5],[122.54,11.2,-100.86,1.3,1.11,5],[125.99,10.6,-92.08,1.38,1.02,5],[120.32,10.87,-92.94,1.35,1.11,5],[119.52,10.99,-94.73,.99,.99,5],[122.28,11.06,-98,.93,1.07,5]];var vo=[[202.64,6.4,-253.38],[202.05,6.39,-253.2],[201.47,6.38,-253.02],[200.88,6.36,-252.85],[200.29,6.34,-252.67],[199.71,6.31,-252.5],[199.12,6.28,-252.32],[198.54,6.23,-252.14],[197.95,6.19,-251.97],[197.37,6.13,-251.79],[196.78,6.07,-251.62],[196.2,6.01,-251.44],[195.61,5.96,-251.27],[195.03,5.9,-251.09],[194.44,5.86,-250.92],[193.86,5.82,-250.74],[193.27,5.79,-250.56],[192.68,5.77,-250.39],[192.1,5.75,-250.21],[191.51,5.75,-250.04],[190.92,5.75,-249.86],[190.34,5.76,-249.68],[189.75,5.78,-249.51],[189.16,5.81,-249.33],[188.58,5.84,-249.16],[187.99,5.87,-248.98],[187.41,5.91,-248.8],[186.82,5.95,-248.63],[186.23,5.99,-248.45],[185.65,6.03,-248.28],[185.06,6.07,-248.1],[184.48,6.11,-247.93],[183.89,6.15,-247.75],[183.31,6.19,-247.58],[182.72,6.23,-247.4],[182.13,6.26,-247.22],[181.55,6.29,-247.05],[180.96,6.32,-246.87],[180.37,6.34,-246.7],[179.79,6.36,-246.52],[179.2,6.37,-246.34],[178.61,6.38,-246.17],[178.03,6.39,-245.99],[177.44,6.38,-245.82],[176.85,6.37,-245.64],[176.27,6.36,-245.46],[175.68,6.34,-245.29],[175.09,6.3,-245.11],[174.51,6.27,-244.94],[173.92,6.22,-244.76],[173.34,6.16,-244.58],[172.75,6.1,-244.41],[172.17,6.02,-244.23],[171.59,5.94,-244.06],[171.01,5.86,-243.89],[170.43,5.76,-243.71],[169.85,5.65,-243.54],[169.28,5.54,-243.37],[168.7,5.41,-243.19],[168.13,5.28,-243.02],[167.56,5.14,-242.85],[166.99,5,-242.68],[166.42,4.85,-242.51],[165.85,4.69,-242.34],[165.28,4.53,-242.17],[164.72,4.37,-242],[164.15,4.21,-241.83],[163.59,4.04,-241.66],[163.02,3.87,-241.49],[162.46,3.69,-241.32],[161.9,3.52,-241.15],[161.33,3.35,-240.98],[160.77,3.17,-240.81],[160.21,3,-240.65],[159.64,2.83,-240.48],[159.08,2.65,-240.31],[158.52,2.48,-240.14],[157.95,2.32,-239.97],[157.39,2.15,-239.8],[156.82,1.99,-239.63],[156.25,1.83,-239.46],[155.69,1.68,-239.29],[155.12,1.53,-239.12],[154.55,1.39,-238.95],[153.97,1.25,-238.78],[153.4,1.11,-238.6],[152.83,.99,-238.43],[152.25,.86,-238.26],[151.68,.75,-238.09],[151.1,.64,-237.91],[150.52,.54,-237.74],[149.94,.45,-237.56],[149.36,.36,-237.39],[148.78,.29,-237.22],[148.19,.21,-237.04],[147.61,.15,-236.87],[147.02,.1,-236.69],[146.44,.05,-236.51],[145.85,.01,-236.34],[145.27,-.03,-236.16],[144.68,-.05,-235.99],[144.09,-.08,-235.81],[143.51,-.09,-235.64],[142.92,-.11,-235.46],[142.33,-.12,-235.28],[141.75,-.12,-235.11],[141.16,-.12,-234.93],[140.57,-.12,-234.76],[139.99,-.11,-234.58],[139.4,-.1,-234.4],[138.81,-.09,-234.23],[138.23,-.08,-234.05],[137.64,-.06,-233.87],[137.05,-.05,-233.7],[136.47,-.03,-233.52],[135.88,-.01,-233.35],[135.29,.01,-233.17],[134.71,.03,-232.99],[134.12,.05,-232.82],[133.53,.08,-232.64],[132.95,.1,-232.47],[132.36,.12,-232.29],[131.77,.15,-232.12],[131.19,.17,-231.94],[130.6,.2,-231.76],[130.01,.22,-231.59],[129.43,.25,-231.41],[128.84,.28,-231.24],[128.25,.3,-231.06],[127.54,.33,-231.06],[126.83,.35,-231.06],[126.11,.38,-231.06],[125.4,.4,-231.06],[124.68,.43,-231.06],[123.97,.45,-231.06],[123.26,.47,-231.06],[122.54,.49,-231.06],[121.83,.51,-231.06],[121.11,.53,-231.06],[120.4,.55,-231.06],[119.68,.57,-231.06],[118.97,.59,-231.06],[118.25,.61,-231.06],[117.54,.63,-231.06],[116.83,.65,-231.06],[116.11,.67,-231.06],[115.4,.68,-231.06],[114.68,.7,-231.06],[113.97,.72,-231.06],[113.25,.74,-231.06],[112.54,.76,-231.06],[111.83,.77,-231.06],[111.11,.79,-231.06],[110.4,.81,-231.06],[109.68,.83,-231.06],[108.97,.85,-231.06],[108.25,.87,-231.06],[107.54,.89,-231.06],[106.83,.91,-231.06],[106.11,.93,-231.06],[105.4,.95,-231.06],[104.68,.97,-231.06],[103.97,1,-231.06],[103.25,1.02,-231.06],[102.54,1.04,-231.06],[101.83,1.06,-231.06],[101.11,1.08,-231.06],[100.4,1.1,-231.06],[99.68,1.13,-231.06],[98.97,1.15,-231.06],[98.25,1.17,-231.06],[97.54,1.19,-231.06],[96.83,1.21,-231.06],[96.11,1.23,-231.06],[95.4,1.25,-231.06],[94.68,1.27,-231.06],[93.97,1.29,-231.06],[93.25,1.31,-231.06],[92.54,1.32,-231.06],[91.83,1.34,-231.06],[91.11,1.36,-231.06],[90.4,1.38,-231.06],[89.68,1.39,-231.06],[88.97,1.41,-231.06],[88.25,1.42,-231.06],[87.54,1.44,-231.06],[86.82,1.45,-231.06],[86.11,1.47,-231.06],[85.4,1.48,-231.06],[84.68,1.5,-231.06],[83.97,1.51,-231.06],[83.25,1.53,-231.06],[82.54,1.54,-231.06],[81.82,1.56,-231.06],[81.11,1.58,-231.06],[80.4,1.59,-231.06],[79.68,1.61,-231.06],[78.97,1.62,-231.06],[78.25,1.64,-231.06],[77.54,1.66,-231.06],[76.82,1.67,-231.06],[76.11,1.69,-231.06],[75.39,1.7,-231.06],[74.68,1.72,-231.06],[73.97,1.74,-231.06],[73.25,1.75,-231.06],[72.54,1.77,-231.06],[71.82,1.79,-231.06],[71.11,1.8,-231.06],[70.39,1.82,-231.06],[69.68,1.83,-231.06],[68.96,1.85,-231.06],[68.25,1.86,-231.06],[67.54,1.88,-231.06],[66.82,1.89,-231.06],[66.11,1.91,-231.06],[65.39,1.92,-231.06],[64.68,1.94,-231.06],[63.96,1.95,-231.06],[63.25,1.96,-231.06],[62.53,1.98,-231.06],[61.82,1.99,-231.06],[61.11,2,-231.06],[60.39,2.02,-231.06],[59.68,2.03,-231.06],[58.96,2.04,-231.06],[58.25,2.06,-231.06],[57.53,2.07,-231.06],[56.82,2.08,-231.06],[56.1,2.1,-231.06],[55.39,2.11,-231.06],[54.68,2.13,-231.06],[53.96,2.14,-231.06],[53.25,2.16,-231.06],[52.53,2.18,-231.06],[51.82,2.19,-231.06],[51.1,2.21,-231.06],[50.39,2.23,-231.06],[49.68,2.25,-231.06],[48.96,2.27,-231.06],[48.25,2.28,-231.06],[47.53,2.3,-231.06],[46.82,2.32,-231.06],[46.1,2.33,-231.06],[45.39,2.34,-231.06],[44.67,2.35,-231.06],[43.96,2.35,-231.06],[43.25,2.36,-231.06],[42.53,2.36,-231.06],[41.82,2.36,-231.06],[41.1,2.36,-231.06],[40.39,2.37,-231.06],[39.67,2.37,-231.06],[38.96,2.37,-231.06],[38.24,2.37,-231.06],[37.53,2.37,-231.06],[36.81,2.37,-231.06],[35.5,2.37,-230.95],[34.19,2.37,-230.85],[32.88,2.38,-230.74],[31.57,2.38,-230.63],[30.26,2.39,-230.52],[28.95,2.41,-230.42],[27.64,2.43,-230.31],[26.33,2.46,-230.2],[25.02,2.5,-230.09],[23.71,2.54,-229.99],[22.4,2.59,-229.88],[21.09,2.65,-229.77],[19.79,2.72,-229.67],[18.48,2.78,-229.56],[17.17,2.84,-229.45],[15.86,2.89,-229.35],[14.55,2.94,-229.24],[13.24,3,-229.13],[11.93,3.05,-229.02],[10.62,3.1,-228.92],[9.31,3.15,-228.81],[8,3.2,-228.7],[6.69,3.26,-228.6],[5.38,3.31,-228.49],[4.07,3.37,-228.38],[2.77,3.42,-228.27],[1.46,3.48,-228.17],[.15,3.53,-228.06],[-1.16,3.59,-227.95],[-2.47,3.64,-227.85],[-3.78,3.7,-227.74],[-5.09,3.75,-227.63],[-6.4,3.8,-227.52],[-7.71,3.85,-227.42],[-9.02,3.91,-227.31],[-10.33,3.96,-227.2],[-11.64,4.01,-227.1],[-12.95,4.06,-226.99],[-14.26,4.11,-226.88],[-15.56,4.16,-226.77],[-16.87,4.21,-226.67],[-18.18,4.26,-226.56],[-19.49,4.31,-226.45],[-20.8,4.35,-226.35],[-22.11,4.39,-226.24],[-23.42,4.44,-226.13],[-24.73,4.48,-226.02],[-26.04,4.52,-225.92],[-27.35,4.56,-225.81],[-28.66,4.61,-225.7],[-29.97,4.65,-225.6],[-31.28,4.7,-225.49],[-32.59,4.74,-225.38],[-33.9,4.79,-225.27],[-35.21,4.84,-225.17],[-36.52,4.88,-225.06],[-37.83,4.92,-224.95],[-39.14,4.96,-224.85],[-40.45,5.01,-224.74],[-41.76,5.05,-224.63],[-43.07,5.09,-224.52],[-44.38,5.13,-224.42],[-45.69,5.17,-224.31],[-47,5.22,-224.2],[-48.31,5.26,-224.1],[-49.62,5.31,-223.99],[-50.92,5.35,-223.88],[-52.23,5.39,-223.77],[-53.54,5.44,-223.67],[-54.85,5.48,-223.56],[-56.16,5.53,-223.45],[-57.47,5.57,-223.35],[-58.78,5.61,-223.24],[-60.09,5.65,-223.13],[-61.4,5.7,-223.02],[-62.71,5.74,-222.92],[-64.02,5.78,-222.81],[-65.33,5.82,-222.7],[-66.64,5.86,-222.6],[-67.95,5.9,-222.49],[-69.26,5.94,-222.38],[-70.57,5.98,-222.27],[-71.88,6.02,-222.17],[-73.19,6.06,-222.06],[-74.5,6.1,-221.95],[-75.81,6.13,-221.84],[-77.12,6.17,-221.74],[-78.43,6.21,-221.63],[-79.74,6.25,-221.52],[-81.05,6.28,-221.42],[-82.36,6.32,-221.31],[-83.67,6.36,-221.2],[-84.98,6.4,-221.09],[-86.29,6.44,-220.99],[-87.6,6.47,-220.88],[-88.91,6.51,-220.77],[-90.22,6.54,-220.67],[-91.53,6.58,-220.56],[-92.84,6.61,-220.45],[-94.15,6.64,-220.34],[-95.46,6.68,-220.24],[-96.77,6.71,-220.13],[-98.08,6.74,-220.02],[-99.39,6.77,-219.92],[-100.7,6.81,-219.81],[-102.01,6.84,-219.7],[-103.32,6.87,-219.59],[-104.63,6.91,-219.49],[-105.94,6.94,-219.38],[-107.25,6.97,-219.27],[-108.56,7.01,-219.17],[-109.87,7.04,-219.06],[-111.18,7.07,-218.95],[-112.49,7.1,-218.84],[-113.8,7.13,-218.74],[-115.11,7.16,-218.63],[-116.42,7.19,-218.52],[-117.73,7.22,-218.42],[-119.04,7.25,-218.31],[-120.35,7.28,-218.2],[-121.66,7.31,-218.09],[-122.97,7.35,-217.99],[-124.28,7.38,-217.88],[-125.59,7.42,-217.77],[-126.9,7.45,-217.67],[-128.21,7.49,-217.56],[-129.52,7.52,-217.45],[-130.83,7.56,-217.34],[-130.84,7.56,-217.34],[-130.85,7.56,-217.34],[-130.87,7.56,-217.34],[-130.88,7.56,-217.33],[-130.9,7.56,-217.33],[-130.91,7.56,-217.33],[-130.93,7.56,-217.32],[-130.94,7.56,-217.32],[-130.95,7.56,-217.32],[-130.97,7.56,-217.32],[-130.98,7.56,-217.31],[-131,7.56,-217.31],[-131.01,7.56,-217.31],[-131.02,7.56,-217.31],[-131.04,7.56,-217.3],[-131.05,7.56,-217.3],[-131.07,7.56,-217.3],[-131.08,7.57,-217.3],[-131.1,7.57,-217.29],[-131.11,7.57,-217.29],[-131.12,7.57,-217.29],[-131.14,7.57,-217.28],[-131.15,7.57,-217.28],[-131.17,7.57,-217.28],[-131.18,7.57,-217.28],[-131.19,7.57,-217.27],[-131.21,7.57,-217.27],[-131.22,7.57,-217.27],[-131.24,7.57,-217.27],[-131.25,7.57,-217.26],[-131.27,7.57,-217.26],[-131.28,7.57,-217.26],[-131.29,7.57,-217.25],[-131.31,7.57,-217.25],[-131.32,7.57,-217.25],[-131.34,7.57,-217.25],[-131.35,7.57,-217.24],[-131.36,7.57,-217.24],[-131.38,7.57,-217.24],[-131.39,7.57,-217.24],[-131.41,7.57,-217.23],[-131.42,7.57,-217.23],[-131.44,7.57,-217.23],[-131.45,7.57,-217.23],[-131.46,7.57,-217.22],[-131.48,7.58,-217.22],[-131.49,7.58,-217.22],[-131.51,7.58,-217.21],[-131.52,7.58,-217.21],[-131.53,7.58,-217.21],[-131.55,7.58,-217.21],[-131.56,7.58,-217.2],[-131.58,7.58,-217.2],[-131.59,7.58,-217.2],[-131.61,7.58,-217.2],[-131.62,7.58,-217.19],[-131.63,7.58,-217.19],[-131.65,7.58,-217.19],[-131.66,7.58,-217.19],[-131.68,7.58,-217.18],[-131.69,7.58,-217.18],[-131.7,7.58,-217.18],[-131.72,7.58,-217.17],[-131.73,7.58,-217.17],[-131.75,7.58,-217.17],[-131.76,7.58,-217.17],[-131.78,7.58,-217.16],[-131.79,7.58,-217.16],[-131.8,7.58,-217.16],[-131.82,7.58,-217.16],[-131.83,7.58,-217.15],[-131.85,7.58,-217.15],[-131.86,7.59,-217.15],[-131.87,7.59,-217.14],[-131.89,7.59,-217.14],[-131.9,7.59,-217.14],[-131.92,7.59,-217.14],[-131.93,7.59,-217.13],[-131.95,7.59,-217.13],[-131.96,7.59,-217.13],[-131.97,7.59,-217.13],[-131.99,7.59,-217.12],[-132,7.59,-217.12],[-132.02,7.59,-217.12],[-132.03,7.59,-217.12],[-132.04,7.59,-217.11],[-132.06,7.59,-217.11],[-132.07,7.59,-217.11],[-132.09,7.59,-217.1],[-132.1,7.59,-217.1],[-132.12,7.59,-217.1],[-132.13,7.59,-217.1],[-132.14,7.59,-217.09],[-132.16,7.59,-217.09],[-132.17,7.59,-217.09],[-132.19,7.59,-217.09],[-132.2,7.59,-217.08],[-132.21,7.59,-217.08],[-132.23,7.59,-217.08],[-132.24,7.59,-217.07],[-132.26,7.6,-217.07],[-132.27,7.6,-217.07],[-132.29,7.6,-217.07],[-132.3,7.6,-217.06],[-132.31,7.6,-217.06],[-132.33,7.6,-217.06],[-132.34,7.6,-217.06],[-132.36,7.6,-217.05],[-132.37,7.6,-217.05],[-132.38,7.6,-217.05],[-132.4,7.6,-217.05],[-132.41,7.6,-217.04],[-132.43,7.6,-217.04],[-132.44,7.6,-217.04],[-132.46,7.6,-217.03],[-132.47,7.6,-217.03],[-132.48,7.6,-217.03],[-132.5,7.6,-217.03],[-132.51,7.6,-217.02],[-132.53,7.6,-217.02],[-132.54,7.6,-217.02],[-132.55,7.6,-217.02],[-132.57,7.6,-217.01],[-132.58,7.6,-217.01],[-132.6,7.6,-217.01],[-132.61,7.6,-217],[-132.63,7.6,-217],[-132.64,7.6,-217],[-132.64,7.56,-213.87],[-132.64,7.52,-210.74],[-132.64,7.48,-207.6],[-132.64,7.44,-204.47],[-132.64,7.4,-201.34],[-132.64,7.35,-198.21],[-132.64,7.31,-195.07],[-132.64,7.25,-191.94],[-132.64,7.2,-188.81],[-132.64,7.15,-185.68],[-132.64,7.09,-182.55],[-132.64,7.03,-179.41],[-132.64,6.96,-176.28],[-132.64,6.9,-173.15],[-132.64,6.83,-170.02],[-132.64,6.76,-166.89],[-132.64,6.68,-163.76],[-132.64,6.61,-160.63],[-132.64,6.53,-157.49],[-132.64,6.46,-154.36],[-132.64,6.38,-151.23],[-132.64,6.31,-148.1],[-132.64,6.24,-144.97],[-132.64,6.18,-141.84],[-132.64,6.13,-138.7],[-132.64,6.11,-135.57],[-132.64,6.11,-132.44],[-132.64,6.14,-129.31],[-132.64,6.2,-126.17],[-132.64,6.29,-123.04],[-132.64,6.4,-119.91],[-132.64,6.53,-116.78],[-132.64,6.7,-113.66],[-132.64,6.96,-110.53],[-132.64,7.45,-107.44],[-132.64,8.28,-104.42],[-132.64,9.31,-101.46],[-132.64,10.27,-98.48],[-132.64,10.85,-95.41],[-132.64,11.06,-92.28],[-132.64,11.11,-89.15],[-132.64,11.11,-86.02],[-132.64,11.11,-82.89],[-132.64,11.12,-79.75],[-132.64,11.15,-76.62],[-132.64,11.22,-73.49],[-132.64,11.3,-70.36],[-132.64,11.31,-67.23],[-132.64,11.25,-64.09],[-132.64,11.19,-60.96],[-132.64,11.16,-57.83],[-132.64,11.15,-54.7],[-132.64,11.15,-51.57],[-132.64,11.15,-48.43],[-132.64,11.15,-45.3],[-132.64,11.14,-42.17],[-132.64,10.96,-39.04],[-132.64,10.16,-36.02],[-132.64,8.77,-33.22],[-132.64,7.12,-30.56],[-132.64,5.42,-27.93],[-132.64,3.85,-25.22],[-132.64,2.58,-22.36],[-132.64,1.74,-19.34],[-132.64,1.37,-16.24],[-132.64,1.24,-13.11],[-132.64,1.16,-9.98],[-132.64,1.09,-6.84],[-132.64,1,-3.71],[-132.64,.9,-.58],[-132.64,.78,2.55],[-132.64,.65,5.68],[-132.64,.5,8.81],[-132.64,.34,11.94],[-132.64,.18,15.06],[-132.64,.02,18.19],[-132.64,-.15,21.32],[-132.64,-.31,24.45],[-132.64,-.46,27.58],[-132.64,-.6,30.71],[-132.64,-.73,33.84],[-132.64,-.83,36.97],[-132.64,-.91,40.1],[-132.64,-.95,43.23],[-132.64,-.97,46.36],[-132.64,-.96,49.5],[-132.64,-.91,52.63],[-132.64,-.83,55.76],[-132.64,-.73,58.89],[-132.64,-.62,62.02],[-132.64,-.49,65.15],[-132.64,-.34,68.28],[-132.64,-.17,71.41],[-132.64,.02,74.53],[-132.64,.23,77.66],[-132.64,.45,80.78],[-132.64,.69,83.91],[-132.64,.94,87.03],[-132.64,1.2,90.15],[-132.64,1.46,93.27],[-132.64,1.73,96.39],[-132.64,2,99.51],[-132.64,2.27,102.63],[-132.64,2.54,105.75],[-132.64,2.82,108.87],[-132.64,3.09,112],[-132.64,3.36,115.12],[-132.64,3.62,118.24],[-132.64,3.88,121.36],[-132.64,4.12,124.48],[-132.64,4.35,127.61],[-132.64,4.55,130.73],[-132.64,4.74,133.86],[-132.64,4.9,136.99],[-132.64,5.05,140.12],[-132.64,5.18,143.25],[-132.64,5.33,146.38],[-132.64,5.48,149.5],[-132.64,5.65,152.63],[-132.64,5.83,155.76],[-132.64,6.03,158.89],[-132.64,6.24,162.01],[-132.64,6.45,165.14],[-132.64,6.65,168.26],[-132.64,6.85,171.39],[-132.64,7.03,174.52],[-132.64,7.2,177.64],[-132.64,7.36,180.77],[-132.1,7.33,180.69],[-131.56,7.3,180.6],[-131.03,7.27,180.51],[-130.49,7.24,180.43],[-129.95,7.22,180.34],[-129.41,7.19,180.26],[-128.88,7.17,180.17],[-128.34,7.15,180.08],[-127.8,7.12,180],[-127.26,7.1,179.91],[-126.72,7.08,179.82],[-126.19,7.06,179.74],[-125.65,7.04,179.65],[-125.11,7.03,179.57],[-124.57,7.01,179.48],[-124.03,6.99,179.39],[-123.49,6.97,179.31],[-122.96,6.96,179.22],[-122.42,6.94,179.14],[-121.88,6.93,179.05],[-121.34,6.91,178.96],[-120.8,6.9,178.88],[-120.27,6.88,178.79],[-119.73,6.87,178.71],[-119.19,6.85,178.62],[-118.65,6.84,178.53],[-118.11,6.82,178.45],[-117.57,6.81,178.36],[-117.04,6.79,178.27],[-116.5,6.78,178.19],[-115.96,6.76,178.1],[-115.42,6.75,178.02],[-114.88,6.74,177.93],[-114.34,6.72,177.84],[-113.81,6.71,177.76],[-113.27,6.69,177.67],[-112.73,6.68,177.59],[-112.19,6.66,177.5],[-111.65,6.65,177.41],[-111.11,6.63,177.33],[-110.58,6.62,177.24],[-110.04,6.6,177.16],[-109.5,6.59,177.07],[-108.96,6.57,176.98],[-108.42,6.56,176.9],[-107.89,6.54,176.81],[-107.35,6.53,176.72],[-106.81,6.51,176.64],[-106.27,6.5,176.55],[-105.73,6.48,176.47],[-105.19,6.46,176.38],[-104.66,6.45,176.29],[-104.12,6.43,176.21],[-103.58,6.41,176.12],[-103.04,6.4,176.04],[-102.5,6.38,175.95],[-101.96,6.37,175.86],[-101.43,6.35,175.78],[-100.89,6.33,175.69],[-100.35,6.31,175.61],[-99.81,6.3,175.52],[-99.27,6.28,175.43],[-98.74,6.26,175.35],[-98.2,6.24,175.26],[-97.66,6.23,175.17],[-97.12,6.21,175.09],[-96.58,6.19,175],[-96.05,6.17,174.92],[-95.51,6.15,174.83],[-94.97,6.14,174.74],[-94.43,6.12,174.66],[-93.89,6.1,174.57],[-93.35,6.08,174.49],[-92.82,6.06,174.4],[-92.28,6.04,174.31],[-91.74,6.02,174.23],[-91.2,6,174.14],[-90.66,5.98,174.06],[-90.13,5.97,173.97],[-89.59,5.95,173.88],[-89.05,5.93,173.8],[-88.51,5.91,173.71],[-87.97,5.89,173.62],[-87.44,5.87,173.54],[-86.9,5.85,173.45],[-86.36,5.83,173.37],[-85.82,5.81,173.28],[-85.28,5.8,173.19],[-84.74,5.78,173.11],[-84.21,5.76,173.02],[-83.67,5.74,172.94],[-83.13,5.72,172.85],[-82.59,5.7,172.76],[-82.05,5.68,172.68],[-81.52,5.66,172.59],[-80.98,5.64,172.51],[-80.44,5.63,172.42],[-79.9,5.61,172.33],[-79.36,5.59,172.25],[-78.83,5.56,172.16],[-78.29,5.54,172.08],[-77.75,5.52,171.99],[-77.21,5.5,171.9],[-76.67,5.48,171.82],[-76.14,5.46,171.73],[-75.6,5.43,171.64],[-75.06,5.41,171.56],[-74.52,5.38,171.47],[-73.98,5.36,171.39],[-73.45,5.33,171.3],[-72.91,5.31,171.21],[-72.37,5.28,171.13],[-71.83,5.25,171.04],[-71.29,5.22,170.96],[-70.76,5.19,170.87],[-70.22,5.16,170.78],[-69.68,5.13,170.7],[-69.14,5.1,170.61],[-68.61,5.07,170.53],[-68.07,5.04,170.44],[-67.53,5.01,170.35],[-66.99,4.97,170.27],[-66.46,4.94,170.18],[-65.92,4.91,170.1],[-65.38,4.87,170.01],[-64.84,4.84,169.92],[-64.31,4.8,169.84],[-63.77,4.77,169.75],[-61.69,4.65,169.75],[-59.61,4.53,169.75],[-57.53,4.42,169.75],[-55.45,4.3,169.75],[-53.37,4.2,169.75],[-51.28,4.1,169.75],[-49.2,4,169.75],[-47.12,3.92,169.75],[-45.04,3.85,169.75],[-42.95,3.79,169.75],[-40.87,3.74,169.75],[-38.79,3.71,169.75],[-36.7,3.68,169.75],[-34.62,3.66,169.75],[-32.54,3.64,169.75],[-30.45,3.61,169.75],[-28.37,3.57,169.75],[-26.28,3.53,169.75],[-24.2,3.47,169.75],[-22.12,3.4,169.75],[-20.04,3.32,169.75],[-17.95,3.23,169.75],[-15.87,3.14,169.75],[-13.79,3.04,169.75],[-11.71,2.93,169.75],[-9.63,2.82,169.75],[-7.55,2.7,169.75],[-5.47,2.59,169.75],[-3.39,2.48,169.75],[-1.3,2.38,169.75],[.78,2.28,169.75],[2.86,2.19,169.75],[4.94,2.11,169.75],[7.02,2.04,169.75],[9.11,1.97,169.75],[11.19,1.91,169.75],[13.27,1.87,169.75],[15.36,1.84,169.75],[17.44,1.83,169.75],[19.53,1.82,169.75],[21.61,1.81,169.75],[23.69,1.81,169.75],[25.78,1.81,169.75],[27.86,1.81,169.75],[29.94,1.81,169.75],[32.03,1.81,169.75],[34.11,1.82,169.75],[36.2,1.83,169.75],[38.28,1.85,169.75],[40.36,1.89,169.75],[42.45,1.94,169.75],[44.53,2,169.75],[46.61,2.05,169.75],[48.7,2.08,169.75],[50.78,2.09,169.75],[52.87,2.09,169.75],[54.95,2.08,169.75],[57.03,2.06,169.75],[59.12,2.04,169.75],[61.2,2.01,169.75],[63.28,1.97,169.75],[65.37,1.94,169.75],[67.45,1.91,169.75],[69.54,1.88,169.75],[71.62,1.85,169.75],[73.7,1.82,169.75],[75.79,1.8,169.75],[77.87,1.77,169.75],[79.95,1.73,169.75],[82.04,1.69,169.75],[84.12,1.63,169.75],[86.2,1.56,169.75],[88.29,1.48,169.75],[90.37,1.39,169.75],[92.45,1.29,169.75],[94.53,1.17,169.75],[96.61,1.05,169.75],[98.69,.92,169.75],[100.77,.78,169.75],[102.85,.63,169.75],[104.93,.48,169.75],[107.01,.33,169.75],[109.08,.17,169.75],[111.16,.01,169.75],[113.24,-.16,169.75],[115.32,-.32,169.75],[117.39,-.49,169.75],[119.47,-.66,169.75],[121.55,-.82,169.75],[123.63,-.98,169.75],[125.7,-1.12,169.75],[127.78,-1.25,169.75],[129.87,-1.36,169.75],[131.95,-1.45,169.75],[134.03,-1.52,169.75],[136.11,-1.58,169.75],[138.2,-1.61,169.75],[140.28,-1.63,169.75],[142.36,-1.61,169.75],[144.45,-1.57,169.75],[146.53,-1.5,169.75],[148.61,-1.41,169.75],[150.69,-1.29,169.75],[152.77,-1.15,169.75],[154.85,-.98,169.75],[156.92,-.78,169.75],[159,-.57,169.75],[161.07,-.33,169.75],[163.14,-.08,169.75],[165.21,.16,169.75],[167.28,.4,169.75],[169.35,.63,169.75],[171.42,.84,169.75],[173.5,1.02,169.75],[175.58,1.18,169.75],[177.65,1.33,169.75],[179.73,1.46,169.75],[181.81,1.58,169.75],[183.9,1.69,169.75],[185.98,1.78,169.75],[188.06,1.87,169.75],[190.14,1.95,169.75],[192.22,2.03,169.75],[194.31,2.09,169.75],[196.39,2.16,169.75],[198.47,2.21,169.75],[200.56,2.27,169.75],[202.64,2.32,169.75],[202.64,2.05,166.45],[202.64,1.77,163.14],[202.64,1.46,159.84],[202.64,1.13,156.54],[202.64,.76,153.25],[202.64,.37,149.95],[202.64,-.05,146.66],[202.64,-.47,143.37],[202.64,-.88,140.08],[202.64,-1.27,136.79],[202.64,-1.62,133.49],[202.64,-1.92,130.19],[202.64,-2.16,126.88],[202.64,-2.34,123.57],[202.64,-2.47,120.26],[202.64,-2.56,116.94],[202.64,-2.63,113.63],[202.64,-2.7,110.31],[202.64,-2.77,107],[202.64,-2.85,103.68],[202.64,-2.94,100.37],[202.64,-3.06,97.05],[202.64,-3.19,93.74],[202.64,-3.36,90.43],[202.64,-3.57,87.12],[202.64,-3.82,83.81],[202.64,-4.05,80.5],[202.64,-4.19,77.19],[202.64,-4.26,73.88],[202.64,-4.29,70.56],[202.64,-4.32,67.24],[202.64,-4.35,63.93],[202.64,-4.41,60.61],[202.64,-4.48,57.3],[202.64,-4.56,53.98],[202.64,-4.6,50.67],[202.64,-4.61,47.35],[202.64,-4.59,44.03],[202.64,-4.55,40.72],[202.64,-4.5,37.4],[202.64,-4.44,34.09],[202.64,-4.38,30.77],[202.64,-4.31,27.46],[202.64,-4.25,24.14],[202.64,-4.19,20.83],[202.64,-4.13,17.51],[202.64,-4.06,14.19],[202.64,-3.98,10.88],[202.64,-3.9,7.56],[202.64,-3.81,4.25],[202.64,-3.71,.94],[202.64,-3.59,-2.38],[202.64,-3.45,-5.69],[202.64,-3.28,-9],[202.64,-3.09,-12.31],[202.64,-2.93,-15.63],[202.64,-2.84,-18.94],[202.64,-2.78,-22.26],[202.64,-2.73,-25.57],[202.64,-2.65,-28.89],[202.64,-2.54,-32.2],[202.64,-2.38,-35.51],[202.64,-2.21,-38.83],[202.64,-2.05,-42.14],[202.64,-1.91,-45.45],[202.64,-1.75,-48.76],[202.64,-1.57,-52.07],[202.64,-1.35,-55.38],[202.64,-1.08,-58.69],[202.64,-.78,-61.99],[202.64,-.42,-65.29],[202.64,-.02,-68.58],[202.64,.45,-71.86],[202.64,1.01,-75.13],[202.64,1.66,-78.38],[202.64,2.39,-81.62],[202.64,3.19,-84.84],[202.64,4.01,-88.05],[202.64,4.82,-91.26],[202.64,5.6,-94.49],[202.64,6.3,-97.73],[202.64,6.88,-100.99],[202.64,7.32,-104.28],[202.64,7.67,-107.58],[202.64,7.98,-110.88],[202.64,8.36,-114.17],[202.64,8.74,-117.47],[202.64,8.98,-120.77],[202.64,9.02,-124.09],[202.64,8.97,-127.4],[202.64,8.92,-130.72],[202.64,8.86,-134.04],[202.64,8.79,-137.35],[202.64,8.67,-140.66],[202.64,8.52,-143.98],[202.64,8.34,-147.29],[202.64,8.21,-150.6],[202.64,8.15,-153.92],[202.64,8.1,-157.23],[202.64,8.03,-160.55],[202.64,7.93,-163.86],[202.64,7.8,-167.18],[202.64,7.66,-170.49],[202.64,7.51,-173.8],[202.64,7.38,-177.12],[202.64,7.25,-180.43],[202.64,7.14,-183.74],[202.64,7.05,-187.06],[202.64,6.97,-190.37],[202.64,6.91,-193.69],[202.64,6.85,-197],[202.64,6.81,-200.32],[202.64,6.76,-203.64],[202.64,6.71,-206.95],[202.64,6.67,-210.27],[202.64,6.62,-213.58],[202.64,6.58,-216.9],[202.64,6.55,-220.22],[202.64,6.52,-223.53],[202.64,6.49,-226.85],[202.64,6.47,-230.16],[202.64,6.46,-233.48],[202.64,6.45,-236.8],[202.64,6.44,-240.11],[202.64,6.44,-243.43],[202.64,6.44,-246.74],[202.64,6.43,-250.06]];function uu(i,e){let t=[],n=[],r=[],s=new Kt(1,1).rotateX(-Math.PI/2),o=new ot({transparent:!0,blending:Zr,depthWrite:!1,side:et,uniforms:{night:at},vertexShader:`
  varying vec2 tx;void main(){ tx=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 tx;uniform float night;
  void main(){
   float d=1.-tx.y;
   float width=.27+.48*d;
   float falloff=exp(-2.84*d)*(1.-smoothstep(.81,1.,d))*smoothstep(.0,.075,d);
   float profile=exp(-6.*pow(abs(tx.x-.5)/width,2.));
   gl_FragColor=vec4(vec3(1.,.92,.765),night*profile*falloff*.522);
  }`}),a=new gn(s,o,2*e.length);a.frustumCulled=!1,a.renderOrder=7;for(let f=0;f<e.length;f++)for(let x of[1,-1])for(let g of[-1,1])r.push(new B(.627*g,.72,x*2.245)),t.push(0,0,0),n.push(...x>0?[1,.91,.77]:[1,.063,.022]);let l=new Ke,c=new He(t,3);l.setAttribute("position",c),l.setAttribute("color",new He(n,3));let h=new Gs(l,new ot({transparent:!0,depthWrite:!1,vertexColors:!0,blending:Zr,uniforms:{night:at},vertexShader:`varying vec3 tint;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);tint=color;
  float s=abs(projectionMatrix[1][1]);gl_PointSize=clamp(2.8+355.*s/(projectionMatrix[2][3]<0.?max(.1,-p.z):1.),4.,27.);
  gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec3 tint;uniform float night;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tint,night*(exp(-d*4.5)*.67+.87*(1.-smoothstep(.04,.32,d))));}"}));h.renderOrder=9,h.frustumCulled=!1,i.add(h,a);let u=new B,p=new $e,d=new $e;return(f,x)=>{if(a.visible=h.visible=at.value>.002,!!h.visible){f.updateMatrix();for(let g=0;g<4;g++)u.copy(r[x*4+g]).applyMatrix4(f.matrix),c.setXYZ(x*4+g,u.x,f.visible?u.y:-2e3,u.z);for(let g=0;g<2;g++)d.makeScale(3.38,1,7.7).setPosition(g?.69:-.69,f.visible?.087:-2e3,5.99),a.setMatrixAt(2*x+g,p.multiplyMatrices(f.matrix,d));c.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0}}}function du(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Ke,c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let f=0;f<d.count;++f)u.push(d.getX(f)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in s){let u=fu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][p]);let f=fu(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function fu(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Qe(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,d=h.count;p<d;p++)for(let f=0;f<t;f++){let x=h.getComponent(p,f);a.setComponent(p+u,f,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var hs=B,Fi=Math.PI,F7=Fi*2;function y5(i,e){let t=[];function n(l,c,h=0,u=0,p=0){l.index&&(l=l.toNonIndexed()),l.translate(h,u,p);let d=new Float32Array(l.attributes.position.count*3),f=new _e(c);for(let x=0;x<d.length;x+=3)f.toArray(d,x);l.setAttribute("color",new Qe(d,3)),l.deleteAttribute("uv"),t.push(l)}let r=(l,c,h,u,p,d,f)=>n(new ln(u,p,d),f,l,c,h);function s(l,c){let h=[];for(let p=1;p<l.length;p++){let d=([g,m,w,S])=>[[-m+.08,w,g],[-m,w+.1,g],[-m*.985,S-.09,g],[-m+.115,S,g],[0,S+.028,g],[m-.115,S,g],[m*.985,S-.09,g],[m,w+.1,g],[m-.08,w,g]],f=d(l[p-1]),x=d(l[p]);for(let g=0;g<f.length;g++){let m=(g+1)%f.length;h.push(...f[g],...f[m],...x[g],...f[m],...x[m],...x[g]),!(g<1||g>7)&&(p===1&&h.push(...f[0],...f[g+1],...f[g]),p===l.length-1&&h.push(...x[0],...x[g],...x[g+1]))}}let u=new Ke;u.setAttribute("position",new He(h,3)),u.computeVertexNormals(),n(u,c)}let o=e?1.61:1.37;s([[-2.22,.79,.245,.82],[-1.92,.91,.19,.99],[-.95,.916,.18,1.03],[.89,.91,.18,.966],[1.83,.905,.2,.847],[2.23,.799,.238,.735]],i),s([[-1.75,.79,.87,1.025],[e?-1.47:-.98,.761,.902,o-.02],[-.3,.776,.92,o],[.47,.78,.91,o-.051],[1.24,.84,.84,.958]],2439489),s([[e?-1.54:-1.04,.743,o-.115,o-.014],[-.29,.77,o-.097,o+.031],[.52,.76,o-.125,o-.03]],i),r(0,.53,2.235,1.05,.214,.02,2435370),r(0,.308,2.232,1.29,.087,.03,3684924),r(0,.52,-2.232,.43,.137,.026,15262930);for(let l of[-1,1]){r(.63*l,.689,2.22,.326,.078,.041,16775641),r(.606*l,.724,-2.22,.37,.091,.052,11156007),r(.773*l,(o+.86)/2,-.18,.073,o-.9,.088,3158837),r(.945*l,.984,.77,.18,.104,.15,i);for(let c of[-1.412,1.396])n(new fi(.33,.33,.19,18).rotateZ(Fi/2),2237476,.857*l,.328,c),n(new fi(.197,.197,.04,16).rotateZ(Fi/2),12895161,.952*l,.328,c),n(new fi(.134,.134,.03,10).rotateZ(Fi/2),6778480,.971*l,.328,c);r(.91*l,.8,-.57,.01,.028,.166,9212304),r(.91*l,.79,.08,.01,.028,.166,9212304)}let a=du(t);return new Xe(a,new Ft({vertexColors:!0,side:et,roughness:.35,metalness:.32}))}function M5(i,e,t){let n=new ot({transparent:!0,depthWrite:!1,uniforms:{strength:{value:t}},vertexShader:"varying vec2 st; varying vec3 coord;void main(){st=uv;vec4 p=instanceMatrix*vec4(position,1.);coord=p.xyz;gl_Position=projectionMatrix*modelViewMatrix*p;}",fragmentShader:"varying vec2 st;varying vec3 coord;uniform float strength;void main(){float a=length(2.*st-1.);gl_FragColor=vec4(.11,.12,.09,strength*(1.-smoothstep(.40,1.,a)));}"}),r=new gn(new Kt(1,1).rotateX(-Fi/2),n,e);return r.frustumCulled=!1,r.renderOrder=-1,i.add(r),r}var pu=-.6,mu=.12,_o=new Et,B7=new hs(0,1,0);function b5(i,e,t,n,r,s,o,a=0,l=0){_o.position.set(t,n,r),_o.rotation.set(l,a,0,"YXZ"),_o.scale.set(s,1,o),_o.updateMatrix(),i.setMatrixAt(e,_o.matrix),i.instanceMatrix.needsUpdate=!0}var xu=uo.map(i=>{let e=[0],t=i.map(s=>new hs(...s));for(let s=1;s<t.length;s++)e.push(e[s-1]+t[s].distanceTo(t[s-1]));let n=e[e.length-1];function r(s,o){s=Math.max(0,Math.min(n,s));let a=0,l=e.length-1;for(;l-a>1;){let c=a+l>>1;e[c]<s?a=c:l=c}return o.lerpVectors(t[a],t[l],(s-e[a])/(e[l]-e[a]))}return{L:n,sample:r}}),Ni=new hs,Bi=new hs,gu=new hs,vu=(i,e)=>(i%e+e)%e;function _u(i,e){i.sample(e,Ni),i.sample(e+1.45,Bi),i.sample(e-1.45,gu),Bi.sub(gu).normalize()}function S5(i){let e=[[25.33,-27,1,1.16,1.78,2253944,2503993,11633504],[25.31,8,-1,1.09,1.68,15853780,4342852,9790529],[24.94,37,-1,1.31,1.81,1407363,3686476,13080436],[25.51,37.38,-1,1.31,1.62,13146209,5586740,9395520],[40.62,-20,1,1.04,1.74,12380918,4802635,8803378],[41.1,24,1,1.12,1.69,10839879,4276031,13015417],[-25.24,-17,1,1.22,1.72,15064250,4740186,9921867],[-25.3,21,-1,1.12,1.79,3559256,11510410,13081721],[45.35,0,1,1.17,1.7,7904107,3881784,10448200,!0],[45.72,-1,1,1.17,1.75,14007445,2898501,11893845,!0],[56.04,-19,1,1.06,1.67,10379851,2966087,12421482,!0]],t=I1(i,e.length),n=e.map((r,s)=>({identity:2903+s,dog:s===6}));return(r,s)=>{t.start(s),e.forEach(([o,a,l,c,h,u,p,d,f],x)=>{let g=xu[[11,10,12,11,13,14,10,11,15,16,17][x]],m=g.L-1,w=vu([18,56,78,81,7,44,24,69,16,15,10][x]+c*l*r,2*m);_u(g,.5+Math.min(w,2*m-w));let S=l*(w>m?-1:1),_=Ni.x,R=Ni.y,C=Ni.z,I=Math.min(1,Math.min(w,2*m-w,Math.abs(w-m))/.49),E=Math.atan2(Bi.x,Bi.z)+(S===-1?Fi:0)+S*(1-I)*Fi*.5,y=r*c/1.33+x*.43,v=h/1.764;t.pose(x,_,R+.009,C,E,y,v,Bi,0,r,n[x])}),t.end()}}function w5(i){let e=new Ft({color:3752510,side:et,roughness:.86}),t=6,n=new Ke,r=[],s=new Float32Array(t*15*3);for(let c=0;c<t;c++){let h=15*c;r.push(h,h+1,h+2,h,h+2,h+3,h+1,h+4,h+3,h+1,h+3,h+2);for(let u of[h+5,h+10])r.push(u,u+1,u+3,u,u+3,u+4,u+1,u+2,u+3)}n.setIndex(r),n.setAttribute("position",new Qe(s,3));let o=new Xe(n,e);o.frustumCulled=!1,o.name="Circling swifts",i.add(o);let a=new $e,l=new hs;return c=>{let h=0;function u(p,d,f){l.set(p,d,f).applyMatrix4(a).toArray(s,h),h+=3}for(let p=0;p<t;p++){let d=.134*c+1.92-p*.083-.02*Math.sin(c*.31+p),f=37+(p%3-1)*3.1,x=Math.cos(d)*f-2,g=Math.sin(d)*(f+5)-5,m=37+2.8*Math.sin(d*2+p*.68)+Math.sin(p*7.5),w=Math.atan2(-Math.sin(d)*f,Math.cos(d)*(f+5));a.makeRotationFromEuler(new an(.07*Math.sin(d*3),w,.18+.24*Math.cos(d+p*.32),"YXZ")).setPosition(x,m,g),u(0,.02,.39),u(-.073,0,.05),u(0,.082,-.057),u(.073,0,.05),u(0,-.03,-.38);let S=Math.sin(c*13.5+2.2*p)*Math.pow(Math.max(0,Math.cos(c*.95+p*.7)),2);for(let _ of[-1,1])u(0,.05,.14),u(_*.4,.16+.17*S,.19),u(_*.89,.09+.46*S,-.14),u(_*.45,.127+.25*S,-.058),u(0,.04,-.16)}n.attributes.position.needsUpdate=!0,n.computeVertexNormals()}}function yu(i){let e=new Mt,t=new Mt,n=new Mt;i.add(e,t,n);let r=w5(e),s=S5(t),o=[],a=[12830394,1203817,15656919,4675686,12434098,233883,2568501,9747143,15526618];for(let p=0;p<10;p++){let d=xu[p],f=[7.6,8.93,-8.38,-7.21,24.8,22.3,20.65,-24.34,-22.71,-20.21][p],x=p<4?5:4;for(let g=0;g<x;g++){let m=(g+[.41,.82,.06,.62,.45,.07,.71,.12,.88,.32][p])/x*d.L;o.push([d,m,f,a[(g*5+p*7)%9],(g+p)%3===0])}}let l=o.map(p=>{let d=y5(p[3],p[4]);return d.receiveShadow=!0,n.add(d),d}),c=M5(n,l.length,.71),h=uu(n,o);function u(p,d,f){if(d){let x=Math.max(d.y,115);pu=-d.x/x,mu=-d.z/x}e.visible&&r(p),t.visible&&s(p,f),n.visible&&o.forEach(([x,g,m],w)=>{let S=vu(g+m*p,x.L),_=l[w];_u(x,S);let R=Math.atan2(Bi.x,Bi.z)+(m<0?Fi:0),C=-Math.asin(Bi.y)*Math.sign(m);_.rotation.set(C,R,0,"YXZ"),_.position.copy(Ni),_.position.y+=.006,_.visible=S>2.4&&S<x.L-2.4,h(_,w),b5(c,w,Ni.x+pu*.29,_.visible?Ni.y+.059:-100,Ni.z+mu*.29,3.58,6.59,R,C)})}return u(0),{move:u,flock:e,people:t,traffic:n}}var Oi=B,N1=2*Math.PI,Mu=62840,Su=()=>(Mu=1664525*Mu+1013904223>>>0)/4294967296,Dt=(i,e)=>i+Su()*(e-i),Mc=new Map,T5=i=>(Mc.has(i)||Mc.set(i,new _e(i)),Mc.get(i)),yo=class{constructor(){this.p=[],this.c=[],this.f=[],this.uv=[]}vertex(e,t,n,r,s=1){let o=T5(r);this.p.push(e,t,n),this.c.push(o.r*s,o.g*s,o.b*s)}quad(e,t,n,r,s,o=1){let a=this.p.length/3;for(let l of[e,t,n,r])this.vertex(...l,s,o);this.f.push(a,a+1,a+2,a,a+2,a+3)}box(e,t,n,r,s,o,a){let l=e+r/2,c=n+o/2;e-=r/2,n-=o/2;let h=[e,t,n],u=[e,t,c],p=[l,t,c],d=[l,t,n],f=[e,t-s,n],x=[e,t-s,c],g=[l,t-s,c],m=[l,t-s,n];this.quad(h,u,p,d,a),s&&(this.quad(f,h,d,m,a,.84),this.quad(x,u,h,f,a,.84),this.quad(g,p,u,x,a,.8),this.quad(m,d,p,g,a,.83),this.quad(f,m,g,x,a,.78))}line(e,t,n,r,s,o,a){let l=Math.hypot(e-n,t-r),c=(r-t)/l*s*.5,h=-(n-e)/l*s*.5;this.quad([e-c,o,t-h],[n-c,o,r-h],[n+c,o,r+h],[e+c,o,t+h],a)}branch(e,t,n,r){let s=new Oi().subVectors(t,e).normalize(),o=new Oi().crossVectors(s,new Oi(.92,0,.24)).normalize(),a=new Oi().crossVectors(s,o),l=this.p.length/3;for(let c=0;c<5;c++){let h=o.clone().multiplyScalar(Math.cos(c*N1/5)).addScaledVector(a,Math.sin(c*N1/5)),u=e.clone().addScaledVector(h,n),p=t.clone().addScaledVector(h,r);this.vertex(u.x,u.y,u.z,7889737),this.vertex(p.x,p.y,p.z,6903361);let d=l+c*2,f=l+(c+1)%5*2;this.f.push(d,f,d+1,d+1,f,f+1)}}finish(e,t,n){let r=new Ke;r.setAttribute("position",new He(this.p,3)),r.setAttribute("color",new He(this.c,3)),r.setIndex(this.f),this.norm?r.setAttribute("normal",new He(this.norm,3)):r.computeVertexNormals(),r.computeBoundingSphere();let s=new di({vertexColors:!0,side:et});t==="leaves"&&(r.setAttribute("uv",new He(this.uv,2)),s.map=cu(),s.alphaTest=.18,s.shadowSide=et),t==="leaves"&&(s.onBeforeCompile=a=>{a.uniforms.phase=n,a.uniforms.night=at,a.vertexShader=`uniform float phase; varying vec3 local;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    local=position;
    `),a.fragmentShader=`uniform float night; varying vec3 local;
    float n2(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    float field(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(n2(u),n2(u+vec2(1.,0.)),f.x),mix(n2(u+vec2(0.,1.)),n2(u+vec2(1.,1.)),f.x),f.y);}
    `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb*=.76+.4*field(local.xz*1.2+local.y*.47)+.16*field(local.xz*6.+local.y*.5);
    `),t==="leaves"&&(a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*(.112+.091*max(0.,(normal*mat3(viewMatrix)).y))*mix(vec3(1.),vec3(.125,.207,.345),night);
    #include <opaque_fragment>`))},s.customProgramCacheKey=()=>t);let o=new Xe(r,s);return o.name=t,o.receiveShadow=!0,o.castShadow=t==="leaves"||t==="bark",e.add(o),o}},A5={11:4278599,12:4936272,15:9869979,17:14275785,19:12434353,29:5593691,30:5725276,32:16118493,33:15724254,35:16760658,36:16760145,38:13800002,44:9669239,48:15196628,148:15065300,149:14605002,50:2192714,52:11215140,54:2444928,56:15527137,167:9215830},E5=`varying vec3 sitePos;
float n2(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float N(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n2(u),n2(u+vec2(1.,0.)),f.x),mix(n2(u+vec2(0.,1.)),n2(u+1.),f.x),f.y);}
float landNoise(vec2 p){return .54*N(p)+.27*N(p*2.08)+.14*N(p*4.29)+.05*N(p*8.73);}
`;function bu(i){let e=[48,148,149].includes(i),t=i===29||i===30,n=new Ft({color:A5[i],side:et,roughness:t?.83:.92,flatShading:i!==167});n.userData.finish=i===167?"grass":t?"road":i===17||i===19?"stone":null;let r="";return i===167&&(r=`
  vec2 p=sitePos.xz;
  float field=landNoise(.24*p+3.4*landNoise(p*.05))-.5;
  float blades=N(p*6.1)-.5;
  float dry=landNoise(p*.083)+.42*field;
  diffuseColor.rgb=mix(vec3( .110,.183,.062),vec3(.209,.291,.102),smoothstep(.14,.81,dry));
  diffuseColor.rgb*=1.+.28*field+.18*blades+.22*(n2(floor(p*48.))-.5)+.025*sin(.73*p.x+.27*p.y+.33*field);
 `),t&&(r=`
  vec2 p=sitePos.xz;
  float aggregate=N(25.*p)-.5;
  float rut=sin((p.x+3.65+.019*p.y)*1.685);
  float wear=(1.-smoothstep(5.,8.,abs(p.x-34.+.019*p.y)))*(1.-smoothstep(46.,49.,p.y));
  diffuseColor.rgb*=.78+.32*landNoise(.4*p)+.24*aggregate+.135*N(p*2.7)+.085*wear*rut*rut;
  diffuseColor.rgb+=.006*(N(p*.1)-.5);
 `),(i===17||i===19)&&(r=`
  vec2 p=sitePos.xz+sitePos.y*.2;
  diffuseColor.rgb*=.89+.135*landNoise(p*.82)+.083*N(27.*p);
 `),e&&(r=`
  vec3 n=normalize(cross(dFdx(sitePos),dFdy(sitePos)));
  vec2 axis=normalize(vec2(n.z,-n.x)+vec2(.0001));
  vec2 cell=vec2(dot(sitePos.xz,axis)/1.65,(sitePos.y+.55)/3.74);
  vec2 uv=fract(cell);
  float win=smoothstep(.04,.09,uv.x)*(1.-smoothstep(.91,.96,uv.x))*smoothstep(.21,.27,uv.y)*(1.-smoothstep(.8,.84,uv.y));
  float lit=n2(floor(cell));
  float wall=1.-smoothstep(.15,.84,abs(n.y));
  vec3 gray=mix(vec3(.187,.242,.255),vec3(.416,.51,.54),.22+.44*lit+.29*N(cell*.18));
  diffuseColor.rgb*=.97+.04*N(sitePos.xz);
  diffuseColor.rgb=mix(diffuseColor.rgb,gray,wall*win*.86);
  diffuseColor.rgb*=1.-.13*wall*smoothstep(.90,.98,uv.y);
 `),(i===44||i===32||i===35||i===33||i===36)&&(n.polygonOffset=!0,n.polygonOffsetFactor=-1,n.polygonOffsetUnits=-1),r&&(n.onBeforeCompile=s=>{s.vertexShader=`varying vec3 sitePos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sitePos=position;`),s.fragmentShader=E5+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r)},n.customProgramCacheKey=()=>r),ls(n,1e3+i),n}function C5(i,e){let t=new yo,n=new yo;n.norm=[];let r=0,s=[],o=[[7439436,5860661,6715976],[6453582,8492122,6453840],[4810313,5732180,5534023],[7965010,8032595,9149776],[9467461,10050614,9731399],[7835961,4811062,7505466,6651697]];function a(l,c,h,u,p,d,f){let x=Dt(0,N1);for(let g=0;g<f;g++){let m=g*2.39996+x,w=Dt(-.92,1),S=Math.sqrt(1-w*w)*Dt(.27,1.08)*u,_=l+S*Math.cos(m),R=c+w*p,C=h+S*Math.sin(m),I=Dt(.47,.76)*u,E=m+Dt(-1.85,1.85),y=I*Math.cos(E),v=I*Math.sin(E),M=Dt(-.6,.66)*I,T=Dt(-1.12,1.12),P=n.p.length/3,F=Dt(.78,1.28)*(.97+w*.28),D=r%2*.5+.003,U=(r>>1)*.5+.003;n.uv.push(D,U,D+.494,U,D+.494,U+.494,D,U+.494),n.vertex(_-y-v*T,R-I-M,C-v+y*T,d,F*.55),n.vertex(_+y-v*T,R-I+M,C+v+y*T,d,F*.64),n.vertex(_+y+v*T,R+I+M,C+v-y*T,d,F*1.22),n.vertex(_-y+v*T,R+I-M,C-v-y*T,d,F*1.35);for(let k=P*3;k<P*3+12;k+=3){let O=(n.p[k]-l)/u,Y=(n.p[k+1]-c)/p+.43,$=(n.p[k+2]-h)/u,ne=Math.hypot(O,Y,$)||1;n.norm.push(O/ne,Y/ne,$/ne)}n.f.push(P,P+1,P+2,P+2,P+3,P)}}for(let[l,c,h,u,p,d]of hu){r=d%4;let f=o[d][Math.floor(Su()*o[d].length)];if(d===5){a(l,c+u*.69,h,u*.81,u*.47,f,25);continue}let x=l*l+h*h<11200,g=u*[2.63,2.37,2.98,2.24,2.42][d]*p,m=[1,1.14,.78,1.08,.94][d],w=[.61,.55,.77,.47,.55][d],S=Dt(0,N1),_=new Oi(l,c-.15,h),R=new Oi(l+u*Dt(-.081,.081),c+g*Dt(.26,.36),h+u*Dt(-.08,.08)),C=R.clone().add(new Oi(u*Dt(-.17,.17),g*.46,u*Dt(-.17,.17)));t.branch(_,R,u*.062,u*.042),t.branch(R,C,u*.043,u*.008);let I=x?10:8;for(let E=0;E<I;E++){let y=2.39996*E+S+Dt(-.32,.32),v=(E+Dt(.12,.85))/I,M=(1-v*.63)*Dt(.64,1.03)*u*m,T=R.clone().lerp(C,v*.74),P=new Oi(R.x+M*Math.cos(y),c+g*(.425+v*.418+Dt(-.054,.049)),R.z+M*Math.sin(y)),F=T.clone().lerp(P,.54);if(F.y+=g*Dt(.006,.048),x){t.branch(T,F,.025*u,.014*u),t.branch(F,P,.014*u,.006*u);let D=F.clone().lerp(P,.8);D.x+=u*.29*Math.sin(y),D.z-=u*.29*Math.cos(y),D.y+=g*.047,l*l+h*h<6800&&s.push([P,u*.71,f]),t.branch(F,D,.011*u,.003*u)}else t.branch(T,P,.022*u,.005*u);a(P.x,P.y,P.z,Dt(.54,.73)*u*m,u*w*Dt(.74,1.19),f,x?43:24)}}lu(i,s,e,yn,at),t.finish(i,"bark",e),U1(n.finish(i,"leaves",e),!0)}function wu(i,e,t){let n=new Mt;n.name="Rhino | The Pearl and I-277",i.add(n);let r=new Uint32Array(t,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,r))),o={};for(let[d,f,x,g]of s){if(d===148){o[148]=su(),n.add(o[148]);continue}let m=g+4+r,w=new Uint16Array(t,m,f*3),S=new Float32Array(f*3);for(let C=0;C<S.length;C+=3)S[C]=w[C]/195-133,S[C+1]=w[C+1]/800-12,S[C+2]=w[C+2]/150-254;let _=new Ke;_.setAttribute("position",new Qe(S,3)),_.setIndex(new Qe(new(f<65536?Uint16Array:Uint32Array)(t,m+f*6+3&-4,x),1)),_.computeVertexNormals();let R=new Xe(_,bu(d));R.name="Rhino district "+d,R.receiveShadow=!0,R.castShadow=[11,12,15,17,19,30,48,148,149,50].includes(d),n.add(R),(d===148||d===149||d===48)&&(o[d]=R)}let a=new yo;for(let d=0;d<vo.length;d++){let f=vo[d],x=vo[(d+1)%vo.length];a.quad(f,x,[x[0],-10.5,x[2]],[f[0],-10.5,f[2]],12629664)}a.finish(n,"edges",e),C5(n,e);let l=yu(n),c={};for(let d of[148,149]){let f=o[d],x=f.material,g=d===148?yc():bu(d);g.transparent=!0,g.depthWrite=!1,g.forceSinglePass=!0,c[d]={obj:f,wall:x,m:g}}let h=!0,u=!0;function p(d){let f=!1,x=Math.sin(d.az),g=Math.cos(d.az),m=Jn.smoothstep,w=1-m(d.span,207,340),S=1-m(d.el,.85,1.27),_=u?S*w*(1-m(Math.hypot(d.target.x,d.target.z),45,94)):0,R=Math.hypot(d.target.x,d.target.z),C=u&&R<22&&g>-.66?m(x,.06,.15)*(1-m(d.el,1,1.34)):0,I=Math.max(C,_*m(x,.3,.545)*(1-m(-g,.76,.91))),E=_*m(-x,.21,.46)*m(g,.07,.32);for(let[y,v]of[[148,I],[149,E]]){let{obj:M,wall:T,m:P}=c[y];M.visible=h&&v<.999,M.castShadow!==v<.5&&(M.castShadow=v<.5,f=!0),P.opacity=1-v,M.material=v>.001?P:T,M.renderOrder=v>.001?6:0}return o[48].visible=h,f}return{group:n,update:l,visibility:p,fade(d){u=d},masses(d){h=d}}}function Tu(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=3015,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=s=>"rgb("+[s,s,s].join(",")+")";e.lineWidth=2;for(let s=0;s<8;s++){let o=(s-3.5)*.28,a=172+n()*67;e.save(),e.translate(128,249),e.rotate(o),e.scale(1,a/245),e.strokeStyle="#898989",e.beginPath(),e.moveTo(0,0),e.lineTo(0,-217),e.stroke();for(let l=0;l<18;l++){let c=l%2?1:-1,h=l/18,u=-h*168-40,p=17+19*Math.sin(Math.PI*h)+n()*11;e.save(),e.translate(0,u),e.rotate(c*(.8+n()*.4-h*.53)),e.fillStyle=r(Math.floor(152+n()*102)),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(-p*.34,-p*.56,0,-p),e.quadraticCurveTo(p*.27,-p*.45,0,0),e.fill(),e.restore()}e.restore()}for(let s=0;s<147;s++){let o=s*2.39998,a=Math.sqrt(n()),l=Math.sin(o)*a,c=Math.cos(o)*a;e.save(),e.translate(384+l*97,126+c*95),e.rotate(o),e.fillStyle=r(Math.floor(162-c*52+n()*43));for(let h=0;h<4;h++)e.rotate(Math.PI/2),e.beginPath(),e.ellipse(0,-8,7,10,0,0,Math.PI*2),e.fill();e.fillStyle="#fff",e.beginPath(),e.arc(0,0,2.7,0,Math.PI*2),e.fill(),e.restore()}return new On(i)}var Au=[[[13.95,12.76,28.59],[16.37,13.3,32.38]],[[13.88,12.76,34.66],[16.25,13.3,35.93]],[[13.83,12.76,37.1],[16.2,13.3,38.36]],[[10.72,12.76,28.52],[13.14,13.3,32.32]],[[10.65,12.76,34.6],[13.02,13.3,35.86]],[[10.6,12.76,37.04],[12.97,13.3,38.3]],[[7.42,12.76,34.54],[9.79,13.3,35.8]],[[7.37,12.76,36.97],[9.74,13.3,38.24]],[[4.19,12.76,34.47],[6.56,13.3,35.74]],[[4.14,12.76,36.91],[6.51,13.3,38.18]],[[4.48,17.05,40.58],[6.31,17.46,40.93]],[[10.24,17.05,40.69],[12.07,17.46,41.04]],[[16.8,17.05,34.8],[17.16,17.46,36.64]],[[7.13,21.31,40.63],[8.96,21.72,40.98]],[[13.56,21.31,40.75],[15.39,21.72,41.11]],[[16.75,21.31,37.49],[17.11,21.72,39.32]],[[16.86,21.31,31.79],[17.22,21.72,33.62]],[[16.95,21.31,28.56],[17.3,21.72,30.39]],[[16.83,21.31,34.65],[17.19,21.72,36.49]],[[10.42,21.31,40.72],[12.25,21.72,41.07]],[[4.32,21.31,40.6],[6.16,21.72,40.95]],[[16.95,17.05,28.56],[17.3,17.46,30.39]],[[16.89,17.05,31.61],[17.24,17.46,33.44]],[[16.77,17.05,37.7],[17.13,17.46,39.53]],[[13.47,17.05,40.78],[15.3,17.46,41.13]],[[7.37,17.05,40.66],[9.2,17.46,41.01]]];nu();var lt=B,Mo=Math.PI,bc=8639;function Ze(){return bc=Math.imul(bc,1664525)+1013904223>>>0,bc/4294967296}var P5={2:6257802,4:15921639,6:16381676,8:14605781,10:5133136,14:15986921,18:15394524,21:15328988,23:14405568,25:12829627,27:14935520,46:4821648,58:15789283,60:13096152,62:13687e3,64:7833475,71:14340805,73:15461343,74:14144968,77:15920351,78:14537928,79:15393491,80:14605776,82:13747890,85:15327955,86:15261650,87:15787477,88:15525332,90:12103068,94:12093016,110:15132635,115:9526832,116:16777162,118:14669254,119:15986657,120:15986658,122:14144713,166:14737363},Sc=new Set([70,75,76,81,83,84,89,91,168]),Pu={value:0};function dr(i,e,t,n,r=""){return i.onBeforeCompile=s=>{s.uniforms.life=Pu,s.vertexShader=`uniform float life; varying vec3 vPos;
`+e+`
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPos=position;
`+t+`
`),s.fragmentShader=`uniform float life; varying vec3 vPos;
`+e.replace(/attribute [^;]+;/g,"")+`
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+n+`
`).replace("#include <opaque_fragment>",r+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>e+t+n+r,i}var F1="float hash21(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}",Eu=new Set([18,21,23,71,73,74,77,78,79,82,85,86,87,88,90,119]);function I5(i){let e=new Ft({color:P5[i]||8624985,roughness:.78,metalness:.025,side:et,flatShading:!0});return e.userData.finish=Sc.has(i)?"grass":[94,115].includes(i)?"wood":null,Eu.has(i)&&(e.color.setHex([71,78,82,85,86].includes(i)?15856109:16316660),e.roughness=.47,e.metalness=0),i==6?(e.roughness=.365,e.metalness=.183,e.transparent=!0,e.forceSinglePass=!0,dr(e,"attribute vec3 sheet; varying vec2 panel; varying vec3 dims;","panel=uv;dims=sheet;",`
   vec2 mm=panel*dims.xy;
   vec2 endDist=min(panel,1.-panel)*dims.xy;
   float edge=min(endDist.x,endDist.y);
   vec2 grid=panel*max(vec2(1.),floor(dims.xy/vec2(.09,.092)+.5));
   float fw=max(length(dFdx(grid)),length(dFdy(grid)));
   float d=length(fract(grid)-.5);
   float hole=(1.-smoothstep(.305-min(.18,.45*fw),.305+min(.18,.45*fw),d))*(1.-smoothstep(.28,.93,fw))*smoothstep(.018,.04,edge);
   if(hole>.985) discard;
   float seam=1.-smoothstep(0.,.014+min(.036,.22*fwidth(edge)),edge);
   float farMask=smoothstep(.24,.86,fw);
   diffuseColor.rgb*=1.-.049*dims.z-.12*seam-.035*farMask;
   diffuseColor.a=(1.-.126*farMask)*(1.-hole);
  `)):i==2||i==60||i==46?(e.transparent=!0,e.depthWrite=!1,e.forceSinglePass=!0,e.roughness=i===60?.34:.17,e.metalness=.15,e.opacity=i===2?.52:i===60?.72:.88,dr(e,"","",i===60?`
  float u=(vPos.x+vPos.z*.91)*10.;
  float rib=(.5+.5*sin(u*6.283))*(1.-smoothstep(.1,.7,fwidth(u)));
  diffuseColor.a+=rib*.16;
  diffuseColor.rgb+=rib*.12;`:i===46?`
  float s=sin(vPos.x*4.+life*1.9+sin(vPos.z*6.2+life))*sin(vPos.z*9.3+life*2.1);diffuseColor.rgb+=.07*s;`:"",`
   vec3 R=inverseTransformDirection(reflect(isOrthographic?vec3(0.,0.,-1.):-normalize(vViewPosition),normal),viewMatrix);
   float f=pow(1.-abs(dot(normal,vec3(0.,0.,1.))),2.);
   vec2 reflects=vec2(atan(R.x,R.z)*32.,R.y*29.)+vPos.xy*.22+vPos.zy*.35;
   float leafline=velour(reflects*.91)*.54+velour(reflects*.263)*.46;
   float skyEdge=R.y+vPos.y*.014-.085-(leafline-.45)*.35;
   float cloud=velour(reflects*.095+.44*velour(reflects*.54));
   vec3 skyRGB=mix(vec3(.42,.60,.795),vec3(.91,.897,.845),smoothstep(.32,.84,cloud));
   vec3 garden=mix(vec3(.025,.048,.041),vec3(.131,.162,.097),leafline);
   vec3 refl=mix(garden,skyRGB,smoothstep(-.104,.12,skyEdge));
   refl=mix(refl,photoGlass(R,${i===60?".36":".125"}),.81)*(1.-.90*evening);
   refl+=vec3(1.,.84,.54)*(1.-evening)*.45*pow(max(0.,dot(R,lightNormal)),27.);
   float streaks=.5+.5*sin(vPos.x*.71+vPos.z*.93+sin(vPos.y*.28+R.x*4.));
   outgoingLight=mix(outgoingLight,refl,${i===60?".17+.27*f+.12*streaks":".205+.39*f+.09*streaks"});
   diffuseColor.a+=.19*f;
   ${i===60?"outgoingLight+=vec3(.085,.085,.082)+vec3(.042,.041,.04)*streaks;":""}
  `)):i===21?dr(e,F1,"",`
  float plaster=.5-hash21(floor(vec2(vPos.x+vPos.z,vPos.y)*70.));
  diffuseColor.rgb*=1.+plaster*.011;
 `,"outgoingLight+=diffuseColor.rgb*.105;"):i===94||i===115?dr(e,F1,"",`
   float stripe=sin(68.*vPos.x+1.1*sin(vPos.z*.73)+.46*sin(vPos.z*2.2));
   float fine=hash21(floor(vec2(vPos.x*170.,vPos.z*3.)));
   float longGrain=velour(vec2(vPos.z*10.3,vPos.x*.34));diffuseColor.rgb*=.89+.066*stripe+.12*fine+.17*longGrain;
  `,"outgoingLight+=diffuseColor.rgb*.17;"):(i==116&&e.emissive.setHex(16771769),(i===8||i===64||i===14)&&(e.metalness=.26,e.roughness=.46),Sc.has(i)?dr(e,F1,"",`
  float v=hash21(floor(vPos.xz*26.))*0.16+sin(vPos.x*1.5)*sin(vPos.z*1.8)*.08+sin(vPos.z*3.)*.035;
  diffuseColor.rgb*=.91+v;`):[25,166,86,71,23,77,94,78,18,79,85,82].includes(i)?dr(e,F1,"",`
   vec2 loc=(vPos.xz+vPos.y*.77);
   vec2 cell=loc/${i===25||i==166?"vec2(1.6,4.5)":"vec2(1.35,1.35)"};
   vec2 line=abs(fract(cell-.5)-.5)/max(fwidth(cell),vec2(.0001));
   float grout=(1.-smoothstep(.03,.76,min(line.x,line.y)))*(1.-smoothstep(.035,.24,fwidth(cell.x)));
   float grain=(hash21(floor(loc*56.))-.5)*${Eu.has(i)?".008":".048"};
   diffuseColor.rgb*=.982+grain${[86,25,166,71,78,85].includes(i)?"+hash21(floor(cell))*.015-.055*grout":""};
  `):e)}function bo(i,e,t,n=!0){let r=new Xe(i,e);return r.castShadow=n,r.receiveShadow=!0,t.add(r),r}function Cu(i,e,t,n,r,s,o,a,l=!0){let c=bo(new ln(r,s,o),new Ft({color:a,roughness:.9}),i,l);return c.position.set(e,t,n),c}function B1(i,e,t,n,r,s,o){let a=new Kt(r,s),l=new ot({transparent:!0,depthWrite:!1,uniforms:{amount:{value:o}},vertexShader:"varying vec2 tx; void main(){tx=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 tx;uniform float amount; void main(){
  vec2 b=abs(tx-.5)*2.;float v=smoothstep(.0,.35,1.-b.x)*smoothstep(.0,.22,1.-b.y);
  gl_FragColor=vec4(.16,.18,.085,v*amount);
 }`}),c=bo(a,l,i,!1);c.rotation.x=-Math.PI/2,c.position.set(e,t,n),c.renderOrder=-3}function L5(i,e){let t=[],n=[],r=[],s=[],o=[],a=[],l=[];function c(E,y,v,M,T,P,F,D,U=!1){let k=t.length/3,O=Math.cos(F)*M,Y=Math.sin(F)*M,$=U?.42:.86,ne=U?.5:0;t.push(E-O+Y*$,y,v-Y-O*$,E+O+Y*$,y,v+Y-O*$,E+O-Y*$,y+T,v+Y+O*$,E-O-Y*$,y+T,v-Y+O*$),r.push(k,k+1,k+2,k,k+2,k+3),s.push(ne,0,ne+.5,0,ne+.5,1,ne,1);for(let de of[.63,.71,1.46,1.37])n.push(P.r*de*D,P.g*de*D,P.b*de*D)}let h=[4350003,6782530,8557906,5206603,7636821,5075015,5270579,8755537].map(E=>new _e(E)),u=[9926345,11241694,14723017,16247512].map(E=>new _e(E));function p(E,y,v,M,T=!1){let P=h[Math.floor(Ze()*h.length)],F=T?310:Math.round(M*49+11),D=!T&&Ze()<.29?u[Math.floor(Ze()*4)]:null;for(let U=0;U<F;U++){let k=Ze()*Mo*2,O=Ze()*1.8-.83,Y=Math.sqrt(1-O*O)*(.53+.51*Ze()),$=(1+O)*.47,ne=E+M*Math.cos(k)*Y,de=v+M*Math.sin(k)*Y,ye=y+M*(.079+1.06*$),Pe=M*(.19+Ze()*.155),ee=M*(Ze()*.48+.39),X=D&&O>.22&&Ze()<.7,te=Ze()*Mo;if(c(ne,ye,de,Pe,ee,P,te,(.55+$*.83)*(.83+.32*Ze())),X){let le=Math.min(.126,Pe*.585);for(let Se of[te,te+Mo*.5])c(ne,ye+ee*.72,de,le,le*1.86,D,Se,1.65,!0)}}}function d(E,y,v){let M=o.length/3,T=new lt().subVectors(y,E).normalize(),P=new lt().crossVectors(T,new lt(1,0,0)).normalize(),F=new lt().crossVectors(T,P);for(let D=0;D<2;D++)for(let U=0;U<5;U++){let k=U*Mo*.4,O=v*(1-D*.43),Y=(D?y:E).clone().addScaledVector(P,Math.cos(k)*O).addScaledVector(F,Math.sin(k)*O);if(o.push(Y.x,Y.y,Y.z),a.push(.115,.074,.041),!D){let $=M+U,ne=M+(U+1)%5;l.push($,ne,$+5,ne,ne+5,$+5)}}}function f(E,y,v,M){let T=new lt(E+.08,y+.49*M,v);d(new lt(E,y-.12,v),T,M*.019);for(let P=0;P<9;P++){let F=P*2.4,D=Ze()*.16+.05,U=new lt(E+Math.cos(F)*M*D,y+M*(.47+.32*Ze()),v+Math.sin(F)*M*D);d(T,U,M*.009),p(U.x,U.y-.12*M,U.z,M*(.161+Ze()*.092),!0)}}let x=new lt,g=new lt,m=new lt,w=new lt,S=new lt,_=new lt;for(let[E,y]of e){if([76,168,75].includes(E))continue;let v=y.attributes.position,M=y.index.array;for(let T=0;T<M.length;T+=3){x.fromBufferAttribute(v,M[T]),g.fromBufferAttribute(v,M[T+1]),m.fromBufferAttribute(v,M[T+2]),w.subVectors(g,x),S.subVectors(m,x);let P=new lt().crossVectors(w,S);if(Math.abs(P.y)<P.length()*.68)continue;let F=Math.floor(.5*Math.abs(P.y)*(E===84?4:2.45)+Ze());for(let D=0;D<F;D++){let U=Ze(),k=Ze();U+k>1&&(U=1-U,k=1-k),_.copy(x).addScaledVector(w,U).addScaledVector(S,k),Ze()<.6+.28*Math.sin(_.x*1.5+_.z*.8)&&p(_.x,_.y-.02,_.z,(.2+Ze()*.47)*(E===89?.69:1))}}}f(-11.8,.33,37,5.35),f(-16.3,.33,39.7,3.7),f(15,1.69,21.7,3.54),f(-.47,12.76,-1.52,2.34),f(16,.93,4.1,4.6),f(3,6.52,-34,3.45),f(-7,4.7,21,3.76);for(let[E,y]of Au){if(y[1]>16){let v=y[0]-E[0]>y[2]-E[2];for(let M=0;M<6;M++){let T=(M+.5)/6,P=E[0]+(y[0]-E[0])*(v?T:.5),F=E[2]+(y[2]-E[2])*(v?.5:T),D=.238+Ze()*.172;p(P,y[1]-.04,F,D),p(P,y[1]+.19,F,D*.91),(M===1||M===4)&&p(P,y[1]+.48,F,D*.74)}continue}for(let v=E[0]+.33;v<y[0]-.15;v+=.62)for(let M=E[2]+.33;M<y[2]-.1;M+=.62)p(v,y[1]-.12,M,.4+.34*Ze()),p(v+.06,y[1]+.18,M,.28+.38*Ze())}let R=(E,y,v)=>xo(E,y,v,0);for(let E=825;E<1131;E+=3.6+Ze()*4.8){let y=493+(E-948)**2/662+Ze()*9+7,v=R(E,y,.061);p(...v,.24+.23*Ze()),Ze()>.36&&p(...R(E,y+6,.053),.26+Ze()*.34)}for(let[E,y,v]of[[841,540,3.16],[936,514,3.74],[1071,537,2.59]]){f(...R(E,y,.056),v);for(let M=0;M<13;M++)p(...R(E+Ze()*18-9,y+Ze()*13-6,.06),.28+Ze()*.31)}let C=[[908,396,4.94],[935,394,5.06],[970,394,5.26],[1005,397,5.4],[1040,402,5.52],[1075,410,5.74],[1110,422,5.93],[1145,438,6.12],[1180,457,6.32],[1215,480,6.54],[1234,495,6.65]];for(let E=910;E<=1232;E+=2.6+Ze()*3.8){let y=1;for(;C[y][0]<E;)y++;let v=C[y-1],M=C[y],T=(E-v[0])/(M[0]-v[0]),P=v[1]+T*(M[1]-v[1]),F=v[2]+T*(M[2]-v[2]),D=.65+.27*Math.sin(.14*E)+.1*Math.sin(.47*E);if(p(...R(E,P-6,F-.13),.29+Ze()*.31),p(...R(E,P-.9,F-.06),.22+Ze()*.33),!(Ze()>.83))for(let U=0;U<3;U++){let k=Math.min(.23+(E-905)*.0065,(.35+Ze()*1.61)*D),O=E+Ze()*4.4-2.2,Y=new lt(...R(O,P-2,F+.13));for(let $=0;$<k;$+=.093){let ne=$/k,de=.101*(1-.45*ne),ye=new lt(...R(O+1.32*Math.sin($*3.1+E)-$*1.6,P+3.1+Math.cos(E+$*3.5)*.7,F+.075-$));d(Y,ye,.008);let Pe=Ze()*Mo;for(let ee=0;ee<3;ee++)c(ye.x+Ze()*.1,ye.y-.068,ye.z+Ze()*.15-.075,de,de*1.73,h[Math.floor(Ze()*8)],Pe+ee*1.12,1.19);Y=ye}}}for(let[E,y]of[[668,458],[685,447],[749,405],[771,397],[793,387]]){let[v,M,T]=R(E,y,4.44);for(let P=0;P<8;P++)p(v+Ze()*.5-.23,M,T+Ze()*.6-.3,.24+.2*Ze())}function I(E,y,v,M){let T=[-.14,-.09,.18,.47,.76,1.03,1.37,2.02,2.53,2.98,4,4.78,5.45,7,7.89];for(let U=0;U<E.length;U+=3){let k=E[U],O=E[U+1],Y=E[U+2];if(O<12.66||O>16.3||Y<-5||Y>=9||k<-3||k>8)continue;let $=Y+5,ne=Math.floor($),de=T[ne]+($-ne)*(T[ne+1]-T[ne])-.136;k>de&&(E[U]=de-.34*(k-de))}let P=new Ke;P.setAttribute("position",new He(E,3)),P.setAttribute("color",new He(y,3)),P.setIndex(v),P.computeVertexNormals();let F=new di({vertexColors:!0,side:et});if(M&&(P.setAttribute("uv",new He(s,2)),F.map=Tu(),F.alphaTest=.235),M&&dr(F,"uniform float snDark;","","","outgoingLight+=diffuseColor.rgb*(.292*(1.-snDark*.71)+smoothstep(8.,12.,vPos.y)*(.29+.52*snDark));"),M){let U=F.onBeforeCompile;F.onBeforeCompile=(k,O)=>{U(k,O),k.uniforms.snDark=at}}let D=bo(P,F,i);M&&U1(D,!1)}I(t,n,r,!0),I(o,a,l,!1)}async function Ru(i,e){let t=i?Uint8Array.from(atob(i),n=>n.charCodeAt(0)):new Uint8Array(await(await fetch("assets/"+e+".mesh")).arrayBuffer());return t[0]!==31?t.buffer:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Iu(i,e,t){let n=new T1({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.shadowMap.enabled=!0,n.shadowMap.type=Ra,n.shadowMap.autoUpdate=!1,n.toneMapping=Ba,n.toneMappingExposure=1.135;let r=ru(n),s=new on(new lt(0,-1,0),35);n.localClippingEnabled=!0;let o=new cn,a=new Jt(44,1,.14,1150),l=new zn(-70,70,45,-45,.5,1150),c=l,h=await jh(n,o,"s"),u=new Yr(16772567,2.34);u.target.position.set(0,7,0),o.add(u,u.target),u.castShadow=!0;let p=u.shadow.camera;Object.assign(p,{left:-172,right:172,top:155,bottom:-155,near:.5,far:710}),p.updateProjectionMatrix();let d=matchMedia("(pointer:coarse)").matches,f=Math.min(n.capabilities.maxTextureSize,d?2048:4096);u.shadow.mapSize.set(f,f),u.shadow.normalBias=.012,u.shadow.bias=-39e-6*4096/f,u.shadow.radius=3.8;let x=new io(14215679,14929072,1.38),g=new Yr(15595519,.23);g.position.set(-30,45,-40),o.add(x,g);let m=new Mt;o.add(m);let[w,S]=await Promise.all([Ru(e,"sana"),Ru(t,"district")]),_=new Uint32Array(w,0,1)[0],R=JSON.parse(new TextDecoder().decode(new Uint8Array(w,4,_))),C=[];for(let[ee,X,te,le]of R){le+=4+_;let Se=new Uint16Array(w,le,X*3);le+=6*X;let fe=new Float32Array(X*3);for(let Ue=0;Ue<fe.length;Ue+=3)fe[Ue]=Se[Ue]*.001-32,fe[Ue+1]=Math.max(-1.8,Se[Ue+1]*.001-13),fe[Ue+2]=Se[Ue+2]/570-56;let Ne=new Ke;if(Ne.setAttribute("position",new Qe(fe,3)),ee===6){let Ue=new Int16Array(w,le,X*5);le+=10*X;let ae=new Float32Array(X*2),Ie=new Float32Array(X*3);for(let pe=0;pe<X;pe++)ae[pe*2]=Ue[pe*5]/32760,ae[pe*2+1]=Ue[pe*5+1]/32760,Ie[pe*3]=Ue[pe*5+2]*.001,Ie[pe*3+1]=Ue[pe*5+3]*.001,Ie[pe*3+2]=Ue[pe*5+4]/255;Ne.setAttribute("uv",new Qe(ae,2)),Ne.setAttribute("sheet",new Qe(Ie,3))}Ne.setIndex(new Qe(new(X<65536?Uint16Array:Uint32Array)(w,le+3&-4,te),1)),Ne.computeVertexNormals();let xt=I5(ee===221?21:ee);ls(xt,ee===221?21:ee);let N=bo(Ne,xt,m,![2,60,46,62].includes(ee));N.name="Rhino "+ee,ee===6&&(N.renderOrder=3),ee===60&&(N.renderOrder=2),ee===2&&(N.renderOrder=1),Sc.has(ee)&&C.push([ee,Ne])}eu(m,r),L5(m,C);let I=new Mt;m.add(I),Cu(I,1,-1.14,-1,54.45,2.09,99.6,14736595),Cu(I,1,-2.36,-1,53.6,.4,98.75,11118233);let E=wu(o,fo,S),y=Ch(E,m),v=Dh(),M=L1(E.update.people,v.length,!!r,s);if(r){for(let ee of["flock","traffic","people"])E.update[ee].traverse(X=>X.layers.set(1));for(let ee of[u,x,g])ee.layers.enable(1);o.traverse(ee=>{ee.userData.wind&&ee.layers.set(1)})}let T=new Mt;o.add(T),B1(T,1,-2.585,-1,76,119,.265),B1(T,1,-2.584,-1,66,110,.315);let P=bo(new Kt(1100,1100),new Qs({opacity:.075}),o,!1),F=new Mt;o.add(F),B1(F,35,-10.8,-32,372,469,.26),B1(F,35,-10.81,-32,349,452,.33);function D(ee){E.group.visible=ee,F.visible=ee,I.visible=!ee,T.visible=!ee,P.position.y=ee?-10.9:-2.59,P.visible=!ee,n.shadowMap.needsUpdate=!0}D(!0),P.rotation.x=-Math.PI/2,m.traverse(ee=>{ee.isMesh&&(ee.material.clippingPlanes=[s],ee.material.clipShadows=!0)});let U=kh(o,!!r,m.getObjectByName("Rhino 221"),s),k;function O(ee,X){s.constant=ee,Gh(ee),U.select(X,ee),!k&&ee<31&&(k=tu(m,o)),k?.(ee),n.shadowMap.needsUpdate=!0}function Y(ee){Eh(ee,u,x,g,n),h.set(ee,at.value,u,x,g),y()}let $,ne,de;function ye(){$=i.clientWidth,ne=i.clientHeight,de=Math.min(d?1.75:2,Math.max(1.26,devicePixelRatio),Math.sqrt((d?166e4:28e5)/($*ne))),n.setPixelRatio(de),n.setSize($,ne,!1)}function Pe(ee,X,te=!0,le=!1,Se=0){fo.value=Se,Pu.value=X;let fe=ee.span/2,Ne=$/ne,xt=ee.az,N=ee.el,Ue=ee.lens>.01,ae=Ue?1/((1-ee.lens)/568+ee.lens/15.5):568;c=Ue?a:l,c.position.set(Math.sin(xt)*Math.cos(N),Math.sin(N),Math.cos(xt)*Math.cos(N)).multiplyScalar(ae).add(ee.target),c.lookAt(ee.target),c.near=Ue?Math.max(.14,ae-18-Math.max(0,ee.span-28)*12):ee.limit&&ee.span<68?568-Math.min(567.5,Math.max(17,ee.span*1.14)+Math.max(0,ee.span-38)*17):.5;let Ie=ee.ox*2*fe*Ne,pe=ee.oy*2*fe;if(Object.assign(c,{left:-fe*Ne-Ie,right:fe*Ne-Ie,top:fe+pe,bottom:-fe+pe}),Ue){let it=c.near/ae;c.projectionMatrix.makePerspective(c.left*it,c.right*it,c.top*it,c.bottom*it,c.near,c.far),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}else c.updateProjectionMatrix();c.updateMatrixWorld(),E.group.visible&&(E.visibility(ee)&&(n.shadowMap.needsUpdate=!0),E.update.move(X,u.position,c),M(X,E.update.people.visible?v:[],c)),U.move(X,E.update.people.visible,c),r?r(o,c,te||n.shadowMap.needsUpdate,le,u):n.render(o,c)}return h.connect(m),ye(),Y(15.5),r&&await Vh(n,o,l),{gl:n,get camera(){return c},resize:ye,light:Y,draw:Pe,scene:o,cut:O,context:D,site:E}}var V=i=>document.getElementById(i),us=JSON.parse(V("assets").textContent);V("assets").remove();var D5={moon:'<path d="M20.7 13.6A9.2 9.2 0 0 1 10.4 3.3 9 9 0 1 0 20.7 13.6Z"/><path d="M17 3v6m-3-3h6"/>',trees:'<path d="M9 21V12M5 16a4 4 0 0 1-1-7 5 5 0 1 1 10 0 4 4 0 0 1-1 7M17 20v-4m.6-10c2.3.7 2.5 2.9 2.4 4.1 3.7 2.7 2 6-1.1 6.5M3 21h18"/>',layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',shrink:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',minus:'<path d="M4 12h16"/>',plus:'<path d="M4 12h16M12 4v16"/>',play:'<path d="M7 4.5 19 12 7 19.5Z" fill="currentColor"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',pan:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3.4 7l8.6 5 8.6-5M12 12v10"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',pin:'<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',light:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.6 1.6m12.4 12.4 1.6 1.6m0-15.6-1.6 1.6M5.8 18.2l-1.6 1.6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.83c-1 .3-1 1.17-1 2.17m0 3h.01"/>'},gs=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+D5[i]+"</svg>";document.querySelectorAll("[data-icon]").forEach(i=>i.insertAdjacentHTML("afterbegin",gs(i.dataset.icon)));document.querySelectorAll("button[aria-label]").forEach(i=>i.title=i.ariaLabel);var zi=[{title:"Perforated screen",photo:3,p:[19.76,16.2,15.6],target:[19.6,16,23],az:70,el:10,span:10.3,desc:"A second skin of perforated aluminum wraps the corner, filtering light across the glass behind it."},{title:"Entry garden",photo:4,p:[10,2.65,38.7],target:[10.9,4.42,37.9],az:36,el:-9.3,span:12.3,desc:"A recessed entrance brings the planting under the building. Timber slats lead from the steps into the shade."},{title:"The courtyard",photo:2,p:[13,1.65,-7.4],target:[6.5,6.6,-4],az:91,el:26,span:29,desc:"The stepped landscape draws the two wings together around an open court. Follow the path up to the planted terraces."},{title:"Greenhouse",photo:5,p:[7.2,25.65,30.7],target:[9.5,22,34.6],az:49,el:19,span:25,desc:"Behind the corner glazing, the greenhouse brings the garden up into the building. Open the render to step inside."}],nn=Math.PI/180,gr=(i,e,t)=>Math.max(e,Math.min(t,i)),U5=new lt,ki=matchMedia("(prefers-reduced-motion:reduce)").matches,Vi=()=>innerWidth<771||innerHeight<561,xr=i=>us.external?"assets/render-"+i+".jpg":"data:image/jpeg;base64,"+us.pics[i],Cn=V("stage"),O1=V("pins"),Bu=[],Tc=[],Ou=[],G1=!1,Gn=!0,z1=!ki,qt=!1,En=34,Mn=34,bt=null,Ct=-1,k1=!1,fs=!1,ds=!0,_i=null,bn=null,mt=!0,Lu=0,Du=0;function Xt(){let i=innerWidth/innerHeight;return Gn?{target:new lt(0,5.4,-5),az:(i<.8?21:49)*nn,el:(i<.8?53:32)*nn,span:Math.max(128,(i<.8?111:185)/i),ox:0,oy:Vi()?-.005:-.008}:{target:new lt(.4,11.25,0),az:(i<.8?30:58)*nn,el:(i<.8?51:29)*nn,span:Math.max(105,(i<.8?113:132)/i),ox:0,oy:Vi()?-.014:-.005}}function yi(i){return{...i,target:i.target.clone()}}var ze=Xt();function H1(i){k1=i,V("spin").ariaPressed=String(i),V("spin").innerHTML=gs(i?"pause":"play"),V("spin").title=V("spin").ariaLabel=i?"Pause orbit":"Start orbit"}function ps(){bn=null,H1(!1),mt=!0}function To(){let i=ds&&Ct<0&&!qt;O1.classList.toggle("fade",!i),O1.inert=!i,V("toggle").ariaPressed=String(i),V("toggle").title=V("toggle").ariaLabel=i?"Hide moments":"Show moments"}function Hn(i,e=980){if(ps(),ki){ze=yi(i);return}let t=yi(ze);i.az=t.az+Math.atan2(Math.sin(i.az-t.az),Math.cos(i.az-t.az)),bn={from:t,to:i,start:performance.now(),duration:e}}function N5(i,e,t){ze.limit=e.limit,ze.lens=(i.lens||0)*(1-t)+(e.lens||0)*t;for(let n of["az","el","ox","oy"])ze[n]=i[n]+t*(e[n]-i[n]);ze.target.lerpVectors(i.target,e.target,t),ze.span=Math.exp(Math.log(i.span)*(1-t)+Math.log(e.span)*t)}function Rn(){V("menu").hidden=!0,V("moments").ariaExpanded="false",V("sceneMenu").hidden=!0,V("sceneButton").ariaExpanded="false",V("tip").hidden=!0}function F5(){H1(!1),V("lfCaption").textContent=zi[Ct].title,V("enlarged").src=V("thumb").src,V("enlarged").alt=V("thumb").alt,V("lightbox").hidden=!1,V("app").inert=!0,V("closePhoto").focus()}function Ac(){V("lightbox").hidden=!0,V("app").inert=!1,V(qt?"drawing":"openPhoto").focus(),mt=!0}function zu(i){let e=zi[i],t=innerWidth/innerHeight,n=t<.8?[.64,.86,1.01,1.17][i]:1.29,r=new lt(...e.target);return i===0&&t<.8&&(r.z=26.4),{target:r,limit:!0,lens:i===1?1:0,az:e.az*nn,el:e.el*nn,span:e.span*Math.max(1,n/t),ox:Vi()?0:.085,oy:Vi()?-.035:.02}}var So=null,Kn=!1;function Ec(){let i=innerWidth/innerHeight,e=i>1,t=Kn?89.94:e?54:63,n=Kn?88.89:e?70:14,r=Kn?Math.max(71,100/i):e?Math.max(88,113/i):Math.max(168,68/i);return{target:new lt(0,12.8,-1.2),az:n*nn,el:t*nn,span:r,ox:0,oy:Vi()?-.079:-.072}}function Cc(){V("planView").ariaPressed=String(Kn),V("planView").textContent=Kn?"Axon":"Plan"}function jn(i,e=!1){qt!==i&&(qt=i,V("cut").ariaPressed=String(i),V("slice").hidden=!i,document.body.classList.toggle("slicing",i),i?(So=yi(ze),Kn=!1,Cc(),Eo(),Hn(Ec(),840)):(Mn=En=34,bt?.cut(34,-1),e&&So&&Hn(So,760),So=null),To(),mt=!0)}function Rc(i){let e=0;for(;e<fr.length-1&&i>=fr[e+1][3];)e++;return e}function Eo(){Mn=+V("level").value;let i=Rc(Mn),[e,t,n]=fr[i],r=Mn>=26.44;V("levelName").textContent=r?"Roof and skylights":(i===1?"Garden level":"Floor "+e)+"  \xB7  "+t,V("use").textContent=r?"Greenhouse / Atrium / Parapets":(i>3?"Interpretation \xB7 ":"")+n.join(" / "),V("height").textContent=Mn.toFixed(1)+" m",V("level").setAttribute("aria-valuetext",Mn.toFixed(2)+" metres above grade, "+V("levelName").textContent),V("drawing").textContent=i===1||i>3?"Section":"Drawing",V("downLevel").disabled=Mn<=0,V("upLevel").disabled=Mn>=31,qt&&((En===34||ki||!bt)&&(En=Mn,bt?.cut(En,i)),mt=!0)}function ku(i){let e=+V("level").value,t=[0,...fr.map(r=>r[3]+2.26),28.15,31],n=i>0?t.find(r=>r>e+.012):t.reverse().find(r=>r<e-.012);V("level").value=n??(i===1?31:0),Eo()}V("drawing").onclick=()=>{let i=Rc(+V("level").value),e=[6,23,7,8,23,23][i];V("lfCaption").textContent=e===23?"Longitudinal section":"Floor 0"+(e-5)+" \xB7 Final plan",V("enlarged").src=xr(e),V("enlarged").alt=V("lfCaption").textContent,H1(!1),V("lightbox").hidden=!1,V("app").inert=!0,V("closePhoto").focus()};V("planView").onclick=()=>{Kn=!Kn,Cc(),Hn(Ec(),680)};V("level").oninput=Eo;Eo();V("downLevel").onclick=()=>ku(-1);V("upLevel").onclick=()=>ku(1);V("cut").onclick=()=>{if(Ct>=0){let i=_i;Mi(!0),i&&(ze=yi(i))}Rn(),jn(!qt,!0)};V("endCut").onclick=()=>jn(!1,!0);function Ao(i){if(qt){let t=So;jn(!1),t&&(ze=yi(t))}Rn(),Ct<0&&(_i=yi(ze)),Ct=(i+zi.length)%zi.length;let e=zi[Ct];V("detail").hidden=!1,document.body.classList.add("focused"),V("project").innerHTML=gs("back")+"Overview",V("count").textContent="0"+(Ct+1)+"   /   04",V("momentTitle").textContent=e.title,V("momentText").textContent=e.desc,G1&&(V("poster").style.backgroundImage="url("+xr(e.photo)+")"),V("thumb").src=xr(e.photo),V("thumb").alt=e.title+", original architectural render";for(let[t,n]of Tc.entries())n.classList.toggle("active",t===Ct);To(),Hn(zu(Ct),1150)}function Mi(i=!0){Ct=-1,G1&&(V("poster").style.backgroundImage="url("+xr(0)+")"),V("detail").hidden=!0,document.body.classList.remove("focused"),V("project").innerHTML=gs("back")+"Projects",Tc.forEach(e=>e.classList.remove("active")),To(),Rn(),Hn(i&&_i?yi(_i):Xt()),_i=null}for(let[i,e]of zi.entries()){let t=document.createElement("button"),n="0"+(i+1);t.className="pin",t.ariaLabel="Explore "+e.title,t.innerHTML=n+"<span>"+e.title+"</span>";let r=document.createElement("i");r.className="leader",O1.appendChild(r),Ou.push(r),t.onclick=()=>Ao(i),Bu.push(t),O1.appendChild(t);let s=document.createElement("button");s.innerHTML='<img loading="lazy" src="'+xr(e.photo)+'" alt=""><span><small>'+n+"</small>"+e.title+"</span>",s.onclick=()=>Ao(i),V("menu").appendChild(s),Tc.push(s)}var Vu=15.5,Gu=21.25,Uu=0,pr=15.5,wo=15.5,Nu=null;function Hu(i){let e=gr((i-16)/2.45,0,1),t=gr((i-18.15)/1.96,0,1);function n(r,s,o,a){let l=s.map((c,h)=>Math.round((c*(1-e)+o[h]*e)*(1-t)+a[h]*t));V("app").style.setProperty("--"+r,"rgb("+l.join(",")+")")}n("sky1",[250,250,245],[249,203,158],[48,66,97]),n("sky2",[238,238,234],[216,168,153],[19,31,51]),n("sky3",[224,226,221],[175,149,162],[15,25,41]),n("mist",[248,248,241],[251,234,206],[14,26,45]),bt?.light(i),mt=!0}function W1(){let i=+V("sun").value,e=i<12;wo=i,V("time").textContent=(Math.floor(i)+11)%12+1+":"+String(Math.round(i%1*60)).padStart(2,"0")+(e?" AM":" PM");let t=i>=19;t!==Nu&&(Nu=t,document.body.classList.toggle("bluehour",t),V("night").ariaPressed=String(t),V("night").title=V("night").ariaLabel=t?"Switch to day":"Switch to night",V("night").innerHTML=gs(t?"light":"moon")+"<span>"+(t?"Day":"Night")+"</span>"),V("sun").setAttribute("aria-valuetext",V("time").textContent),(!bt||ki||!document.body.classList.contains("ready"))&&Hu(pr=i),mt=!0}V("night").onclick=()=>{V("sun").value=+V("sun").value>=19?Vu:Gu,W1()};var V1=[...document.querySelectorAll("[data-led]")];function Wu(i,e){os.value.set(i),as.value=e===V1[0]?0:1;for(let t of V1)t.ariaPressed=String(e===t);V("mixColor").classList.toggle("chosen",!e),mt=!0}for(let i of V1)i.title=i.ariaLabel,i.style.backgroundColor=i.dataset.led,i.onclick=()=>Wu(i.dataset.led,i);V("mixColor").oninput=()=>Wu(V("mixColor").value);V("resetColor").onclick=()=>V1[0].click();V("rays").onchange=()=>{C1.value=+V("rays").checked,mt=!0};V("indirect")?.addEventListener("change",()=>{mt=!0});V("wind").onchange=()=>{mt=!0};location.hash==="#night"&&(V("sun").value=21.25);V("sun").oninput=W1;V("sun").onchange=()=>{let i=+V("sun").value;i>=20.4?Gu=i:i<=17.55&&(Vu=i)};W1();V("life").checked=z1;V("life").onchange=()=>{z1=V("life").checked,mt=!0};V("ctx").onchange=()=>{let i=Xt().span;Gn=V("ctx").checked,V("sceneOptions").hidden=!Gn,bt?.context(Gn);let e=Xt().span/i;if(_i&&(_i.span*=e,Gn||(_i.span=Xt().span,_i.target=Xt().target)),Ct<0&&ze.span>=i*.7){let t=yi(ze);t.span*=e,Gn||(t.target=Xt().target,t.span=Xt().span),Hn(t,580)}mt=!0};for(let i of["people","traffic","flock"])V(i).onchange=()=>{bt&&(bt.site.update[i].visible=V(i).checked),mt=!0};V("fadeBlocks").onchange=()=>{bt?.site.fade(V("fadeBlocks").checked),mt=!0};V("masses").onchange=()=>{bt&&(bt.site.masses(V("masses").checked),bt.gl.shadowMap.needsUpdate=!0),mt=!0};V("pearl").onclick=()=>{Ct>=0&&Mi(!1),qt&&jn(!1),V("masses").checked=!0,V("masses").onchange(),Rn();let i=innerWidth/innerHeight;Hn({target:new lt(119,17,20),az:-28*nn,el:26*nn,span:Math.max(155,217/i),ox:0,oy:0},1250)};V("district").onclick=()=>{Ct>=0&&Mi(!1),qt&&jn(!1),Rn();let i=innerWidth/innerHeight;Hn({target:new lt(27,8,-33),az:9*nn,el:58*nn,span:Math.max(495,425/i),ox:0,oy:0},1200)};V("sceneButton").onclick=()=>{let i=V("sceneMenu").hidden;Rn(),V("sceneMenu").hidden=!i,V("sceneButton").ariaExpanded=String(i)};V("moments").onclick=()=>{let i=V("menu").hidden;Rn(),V("menu").hidden=!i,V("moments").ariaExpanded=String(!V("menu").hidden),V("tip").hidden=!0};V("help").onclick=()=>{qt&&jn(!1,!0);let i=V("tip").hidden;Rn(),V("tip").hidden=!i};V("hintClose").onclick=Rn;V("prev").onclick=()=>Ao(Ct-1);V("next").onclick=()=>Ao(Ct+1);V("openPhoto").onclick=F5;V("closePhoto").onclick=Ac;V("lightbox").onclick=i=>{i.target===V("lightbox")&&Ac()};V("closeFocus").onclick=V("return").onclick=()=>Mi(!0);V("reset").onclick=()=>{ds=!0,jn(!1),Mi(!1),fs=!1,V("pan").ariaPressed="false"};V("spin").onclick=()=>{bn=null,H1(!k1),mt=!0};V("pan").onclick=()=>{fs=!fs,V("pan").ariaPressed=String(fs),Cn.style.cursor=fs?"move":""};V("toggle").onclick=()=>{qt?(jn(!1,!0),ds=!0,To()):Ct>=0?(ds=!0,Mi(!0)):(ds=!ds,To())};V("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{V("full").hidden=!0}};document.fullscreenEnabled||(V("full").hidden=!0);document.onfullscreenchange=()=>{V("full").innerHTML=gs(document.fullscreenElement?"shrink":"expand"),V("full").title=V("full").ariaLabel=document.fullscreenElement?"Exit full screen":"Full screen"};function Xu(){let i=[];for(let e=0;e<zi.length;e++){let t=Bu[e],n=U5.set(...zi[e].p).project(bt.camera),r=(n.x*.5+.5)*innerWidth,s=(.5-n.y*.5)*innerHeight,a=(e===0||e===2)&&Math.sin(ze.az)<-.2||e===1&&Math.cos(ze.az)<-.25||r<18||r>innerWidth-18||s<55||s>innerHeight-(Vi()?122:85)||r<198&&s<121||r>innerWidth-217&&s<88;t.hidden=a||ze.target.x>80||ze.span>Math.max(355,Xt().span*1.38);let l=r,c=s,h=Ou[e];if(h.hidden=!0,!t.hidden){let u=Vi()?42:50;for(let d=0;d<140;d+=u*.72){let f=!1;for(let x=0;x<10;x++){let g=(e===2?-Math.PI*.5:e===3?Math.PI:0)+x*.628;if(r=l+d*Math.cos(g),s=c+d*Math.sin(g),!(r<18||r>innerWidth-18||s<76||s>innerHeight-(Vi()?121:85))&&!i.some(m=>Math.hypot(m[0]-r,m[1]-s)<u)){f=!0;break}}if(f)break}let p=Math.hypot(s-c,r-l);p>1&&(h.hidden=!1,h.style.width=p+"px",h.style.transform="translate("+l+"px,"+c+"px) rotate("+Math.atan2(s-c,r-l)+"rad)"),i.push([r,s]),t.style.transform="translate3d("+r.toFixed(1)+"px,"+s.toFixed(1)+"px,0)",t.classList.toggle("reverse",r>innerWidth-198)}}document.body.classList.toggle("near",ze.span<Xt().span*.78),V("rotation").style.transformOrigin="32px 32px",V("rotation").style.transform="rotate("+ze.az/nn+"deg)"}function ms(i,e=220){let t=yi(bn&&bn.isZoom?bn.to:ze);t.span=gr(t.span*i,2.5,Math.max(Xt().span*2.2,Gn?610:175)),Hn(t,e),bn&&(bn.isZoom=!0)}V("plus").onclick=()=>ms(.72);V("minus").onclick=()=>ms(1/.72);function wc(i,e){let t=Math.cos(ze.az),n=Math.sin(ze.az),r=ze.span/innerHeight;ze.target.addScaledVector(new lt(t,0,-n),-i*r),ze.target.addScaledVector(new lt(-n*Math.sin(ze.el),Math.cos(ze.el),-t*Math.sin(ze.el)),e*r),ze.target.clamp(Gn?new lt(-130,-5,-251):new lt(-34,-4,-51),Gn?new lt(200,68,178):new lt(34,36,51))}var mr=new Map;function Fu(){let[i,e]=Array.from(mr.values());return{x:(i.x+e.x)/2,y:(i.y+e.y)/2,d:Math.max(1,Math.hypot(i.x-e.x,i.y-e.y))}}function qu(i,e){Kn&&(Kn=!1,Cc()),ze.limit=!1,ze.az-=i,ze.el=gr(ze.el+e,(Ct===1?-10:5)*nn,84*nn),mt=!0}Cn.oncontextmenu=i=>i.preventDefault();Cn.onpointerdown=i=>{ps(),Rn(),Cn.setPointerCapture(i.pointerId),mr.set(i.pointerId,{x:i.clientX,y:i.clientY,pan:fs||i.shiftKey||i.button!==0})};Cn.onpointermove=i=>{if(!mr.has(i.pointerId))return;let e=mr.get(i.pointerId),t=mr.size===2?Fu():null,n=i.clientX-e.x,r=i.clientY-e.y;if(e.x=i.clientX,e.y=i.clientY,t){let s=Fu();ze.span=gr(ze.span*t.d/s.d,2.5,Math.max(Xt().span*2,Gn?610:175)),wc(s.x-t.x,s.y-t.y)}else e.pan||i.shiftKey?wc(n,r):qu(n*4.3/Math.min(innerWidth,980),r*2.1/innerHeight);mt=!0};Cn.onpointerup=Cn.onpointercancel=Cn.onlostpointercapture=i=>{mr.delete(i.pointerId),mt=!0};Cn.onwheel=i=>{i.preventDefault(),ms(Math.exp(gr(i.deltaY*(i.deltaMode?18:1)*.0018,-.55,.55)),135)};Cn.ondblclick=i=>{ps(),wc(innerWidth*(.5+ze.ox)-i.clientX,innerHeight*(.5+ze.oy)-i.clientY),ms(.56,400)};window.onresize=()=>{if(!bt)return;bt.resize(),ze.span>65&&ze.target.x<70&&Ct<0&&ze.span<Xt().span*1.45&&(ze.span=Xt().span),qt&&(ze=Ec()),Ct>=0&&(ze=zu(Ct)),bn=null,mt=!0};function B5(i){Rn(),ps(),qt&&jn(!1),V("intro").hidden=!i,V("app").inert=i,i?(V("intro").querySelector("img").src=xr(0),V("intro").focus()):(Mi(!1),ze=Xt(),!ki&&document.body.classList.contains("ready")&&V("stage").animate([{opacity:.18},{opacity:1}],{duration:620,easing:"ease-out"}),ze.az-=ki?0:.21,ze.span*=ki?1:1.095,Hn(Xt(),1150),Cn.focus())}V("project").onclick=()=>Ct>=0?Mi(!0):location.assign("../index.html#sana-nova");V("intro").onclick=()=>B5(!1);window.onkeydown=i=>{if(V("intro").hidden){if(!V("lightbox").hidden){i.key==="Escape"&&Ac();return}if(i.key==="Escape"){!V("menu").hidden||!V("tip").hidden||!V("sceneMenu").hidden?Rn():qt?jn(!1,!0):Ct>=0?Mi():ps();return}if(!i.ctrlKey&&!i.metaKey&&!i.altKey&&i.key.toLowerCase()==="n"&&!G1){V("night").click();return}i.target===V("mixColor")||i.target===V("sun")||i.target===V("level")||(["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(i.key)&&(ps(),qu(({ArrowRight:1,ArrowLeft:-1}[i.key]||0)*.12,({ArrowUp:1,ArrowDown:-1}[i.key]||0)*.08),i.preventDefault()),i.key==="Home"&&V("reset").click(),(i.key==="+"||i.key==="=")&&ms(.8),i.key==="-"&&ms(1.25),/^[1-4]$/.test(i.key)&&Ao(+i.key-1))}};function Yu(i){requestAnimationFrame(Yu);let e=Math.min(.09,(i-Lu)*.001);if(Lu=i,document.hidden||!V("intro").hidden||!V("lightbox").hidden)return;if(bn){let{from:n,to:r,start:s,duration:o}=bn,a=gr((i-s)/o,0,1);N5(n,r,a*a*(3-2*a)),a>=1&&(bn=null),mt=!0}else k1&&(ze.az+=e*.13,mt=!0);let t=qt&&En!==Mn;if(t){let n=Mn-En;En=Math.abs(n)<.006?Mn:En+n*(1-Math.exp(-17*Math.min(e,.055))),bt.cut(En,Rc(En)),mt=!0}if(pr!==wo){let n=wo-pr;pr=Math.abs(n)<.007?wo:pr+Math.sign(n)*Math.min(Math.abs(n)*(1-Math.exp(-10*e)),e*10),Hu(pr)}z1&&(Du+=e,V("wind").checked&&(Uu+=e)),!(!mt&&!z1)&&(bt.draw(ze,Du,mt,pr!==wo||!!bn||k1||mr.size>0||t&&En!==Mn,Uu),mt&&Xu(),mt=!1)}async function O5(){try{bt=await Iu(Cn,us.mesh,us.district),delete us.mesh,delete us.district,bt.context(Gn);for(let i of["people","traffic","flock"])bt.site.update[i].visible=V(i).checked;bt.site.masses(V("masses").checked),bt.site.fade(V("fadeBlocks").checked),W1(),qt&&(En=34,Eo()),bt.draw(ze,0),Xu(),document.body.classList.add("ready"),V("intro").hidden&&!ki&&Ct===-1&&!qt&&(ze.az-=.09,ze.span*=1.045,Hn(Xt(),1050)),requestAnimationFrame(Yu)}catch(i){console.error(i),G1=!0,bt=null,document.body.classList.add("gallery"),V("poster").style.backgroundImage="url("+xr(0)+")",V("poster").innerHTML='<p class="glass">3D unavailable \xB7 Explore the renders in Moments</p>';for(let e of["sceneButton","base","lighting","tray","pins"])V(e).hidden=!0}}O5();})();

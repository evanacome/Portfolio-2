// Opens the packed files (made by slim.py). Every number comes back exactly as it was in the full-size ones.
window.unpack=(()=>{
const raw=t=>{const s=atob(t),n=s.length,b=new Uint8Array(n);for(let i=0;i<n;i++)b[i]=s.charCodeAt(i);return b};
const gunzip=async t=>new Uint8Array(await new Response(new Blob([raw(t)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
const split=(all,size)=>{let o=0;return size.map(n=>all.subarray(o,o+=n))};
// numbers kept as w byte rows of n, small ones first, positive and negative taking turns
const row=(b,o,n,w,i)=>{let v=b[o+i];if(w>1)v|=b[o+n+i]<<8;if(w>2)v|=b[o+2*n+i]<<16;return v};
const sign=v=>v>>>1^-(v&1);
// running sums of steps, x then y then z, back to x y z side by side
function points(b,o,count,w,total,at,out,to){for(let a=0;a<3;a++){let s=0;for(let i=0;i<count;i++){s+=sign(row(b,o,total,w,at+a*count+i));out[to+i*3+a]=s}}}
async function life(L,pause=()=>{}){const[P,I,C,U,M,K]=split(await gunzip(L.packed),L.size);let p=0,i=0,c=0,u=0,m=0,k=0;const ni=I.length/3,parts=[];for(const h of L.parts){await pause();const r={n:h.n,q:h.q||L.Q,t:h.t,col:h.col},n=h.v;
 if(h.as!==undefined){r.P=parts[h.as].P;r.I=parts[h.as].I}else{r.P=new Int16Array(n*3);points(P,p,n,h.w,n*3,0,r.P,0);p+=n*3*h.w;r.I=new Uint32Array(h.i);let top=0;for(let j=0;j<h.i;j++){const v=top-row(I,0,ni,3,i+j);r.I[j]=v;if(v===top)top++}i+=h.i}
 if(h.c){r.C=new Uint8Array(n*3);let g=0,a=0,b=0;for(let j=0;j<n;j++){g+=C[c+j];a+=C[c+n+j];b+=C[c+2*n+j];r.C[j*3]=g+a;r.C[j*3+1]=g;r.C[j*3+2]=g+b}c+=n*3}
 if(h.u){r.U=new Uint8Array(n*2);for(let j=0;j<n;j++){r.U[j*2]=U[u+j];r.U[j*2+1]=U[u+n+j]}u+=n*2}
 if(h.m){r.M=new Float32Array(M.slice(m,m+=h.m*64).buffer)}
 if(h.ic)r.K=K.subarray(k,k+=h.m*3);parts.push(r)}return parts}
async function folk(F,pause=()=>{}){const[A,B,S,C]=split(await gunzip(F.packed),F.size),na=A.length/3,nb=B.length/3,ns=S.length/3,sum=f=>F.head.reduce((t,h)=>t+f(h),0),poses=new Int16Array(sum(h=>h.n*h.f)*3),index=new Uint16Array(sum(h=>h.i)),colors=new Uint8Array(sum(h=>h.n)*3),shape=[];let a=0,b=0,c=0,s=0,o=0,x=0;
 for(const h of F.head){await pause();const n=h.n;points(A,0,n,3,na,a,poses,o);a+=n*3;for(let q=1;q<h.f;q++){const t=o+n*3;points(B,0,n,3,nb,b,poses,t);for(let j=0;j<n*3;j++)poses[t+j]+=poses[o+j];b+=n*3;o=t}o+=n*3;
  for(let z=0;z<3;z++){let v=0;for(let j=0;j<n;j++){v+=C[c*3+z*n+j];colors[(c+j)*3+z]=v}}c+=n;
  if(!shape[h.s]){const t=shape[h.s]=new Uint16Array(h.i);let v=0;for(let j=0;j<h.i;j++)t[j]=v+=sign(row(S,0,ns,3,s+j));s+=h.i}index.set(shape[h.s],x);x+=h.i}return{poses,index,colors}}
async function building(M){const[P,I]=split(await gunzip(M.packed),M.size),np=P.length/3,ni=I.length/3;let p=0,i=0;return M.parts.map(([n,hex,c,f])=>{const d=new Int32Array(c*3),u=new Int32Array(f);points(P,0,c,3,np,p,d,0);p+=c*3;let v=0;for(let j=0;j<f;j++)u[j]=v+=sign(row(I,0,ni,3,i+j));i+=f;return{n,hex,d,u}})}
return{life,folk,building}})();

// Talks to the drawing around this page: takes over its view, and gives the view back.
(()=>{let moment=new URLSearchParams(location.search).get('moment');const up=m=>parent.postMessage({catasta:m},'*'),frames=(n,f)=>n?requestAnimationFrame(()=>frames(n-1,f)):f();
addEventListener('message',e=>{if(e.source!==parent||!e.data||!window.realistic)return;const m=e.data.catasta;if(!m)return;
 if(m.show){window.hold=false;if(moment)moment=null;else realistic.set(m.show);frames(3,()=>up({shown:true}))}
 if(m.hide){window.hold=true;up({state:realistic.get()})}});
up({hello:true});const wait=()=>{if(document.body.dataset.ready==='yes')up({ready:true});else if(/could not start/.test(document.getElementById('status').textContent))up({failed:true});else setTimeout(wait,120)};wait()})();

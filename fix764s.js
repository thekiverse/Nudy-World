/* fix764s (Ki 8:46 PM Oct 19 2026): the NUDY WORLD social tag card = the cleaned Nudy's Nightmare flyer with "NUDY WORLD / COME TO MY WORLD"
   lettered like the flyer's own title. The home Social Pack (kit2.js #kit) now hands out exactly these two files: square post + story/reel. */
(()=>{
const SQ='img/come-to-my-world-square.jpg?v=1',RL='img/come-to-my-world-reel.jpg?v=1';
const get=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()});
const pic=u=>new Promise((res,rej)=>{const i=new Image();i.decoding='async';i.onload=()=>res(i);i.onerror=rej;i.src=u});
function own(root){if(root.dataset.k764)return;root.dataset.k764='1';
 root._kit=(async()=>{const [bs,bt,is,it]=await Promise.all([get(SQ),get(RL),pic(SQ),pic(RL)]);
  const sq=root.querySelector('canvas.sq'),st=root.querySelector('canvas.st');
  if(sq)sq.getContext('2d').drawImage(is,0,0,sq.width,sq.height);if(st)st.getContext('2d').drawImage(it,0,0,st.width,st.height);
  root.classList.add('ready');
  return {sq:new File([bs],'nudy-world-come-to-my-world-post.jpg',{type:'image/jpeg'}),st:new File([bt],'nudy-world-come-to-my-world-story.jpg',{type:'image/jpeg'})}})();
 let mine=null;const pr=root._kit;
 try{Object.defineProperty(root,'_k',{configurable:true,get:()=>mine,set:v=>{if(v&&v.c764)mine=v}})}catch(_){}
 pr.then(k=>{k.c764=1;mine=k}).catch(()=>{root.dataset.k764='';root._kit=null})}
function scan(){document.querySelectorAll('#kit .nkit').forEach(own)}
const app=document.getElementById('app');if(app)new MutationObserver(scan).observe(app,{childList:true,subtree:true});scan();
})();

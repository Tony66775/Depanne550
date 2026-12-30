(()=>{
const key='dep550-yt-v1', box=document.createElement('aside')
box.id='cookies550';box.lang='fr';box.dir='ltr';box.setAttribute('aria-label','Cookies YouTube')
box.innerHTML=`<style>
#cookies550{position:fixed;inset:auto auto 12px 50%;transform:translateX(-50%);z-index:2147483647;width:min(490px,94vw);max-height:80dvh;overflow:auto;background:#111214;color:#eee;border:1px solid #716458;border-radius:16px;box-shadow:0 10px 40px #000b;padding:18px;box-sizing:border-box;font:15px/1.45 system-ui;text-align:left}
#cookies550[hidden],.ytGate[hidden]{display:none!important}
#cookies550 strong{font-size:18px;color:white}#cookies550 a{color:#ffb573;text-decoration:underline}
#cookies550 div{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
#cookies550 button,.ytGate{padding:12px;border:0;background:#ff912f;color:#151515;font:bold 16px system-ui;border-radius:9px;cursor:pointer}
#cookies550 button:focus-visible,.ytGate:focus-visible{outline:3px solid white;outline-offset:2px}
.ytGate{width:100%;min-height:145px;background:#202124;color:#ffad65}
</style><strong>Cookies et vidéos YouTube</strong><br>Dépann’550 utilise un stockage nécessaire à vos choix. Avec votre accord, Google charge les aperçus et lecteurs YouTube et peut utiliser des traceurs pour mesurer les vues et personnaliser contenus et publicités. Vous pouvez refuser sans perdre l’accès au dépannage. Choix modifiable en pied de page pendant six mois. <a href="/politique-de-confidentialite.html" target="_blank" rel="noopener">En savoir plus ↗</a><div><button type="button">Accepter</button><button type="button">Refuser</button></div>`
document.body.append(box)
let choice, timer, origin
const gate=document.querySelector('.ytGate'), template=document.querySelector('#ytFrame')
function read(){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
function show(){box.hidden=false}
function apply(value){
 clearTimeout(timer)
 choice=value && typeof value.ok==='boolean' && value.until>Date.now() && Number.isFinite(value.until)?value:null
 box.hidden=!!choice
 if(choice)timer=setTimeout(()=>apply(choice),Math.min(2000000000,choice.until-Date.now()))
 const enabled=!!choice?.ok
 document.querySelectorAll('[data-thumb]').forEach(img=>{img.src=enabled?img.dataset.thumb:'/depann-metal.webp'})
 if(gate){gate.hidden=enabled; if(enabled&&!document.querySelector('#watch550 iframe'))gate.after(template.content.cloneNode(true))}
 if(!enabled)document.querySelectorAll('.shorts iframe,#watch550 iframe').forEach(frame=>{frame.previousElementSibling.hidden=false;frame.remove()})
}
window.allowVideo550=()=>{if(choice?.ok&&choice.until>Date.now())return true;show();box.querySelector('button').focus();return false}
document.querySelectorAll('[data-choices]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();origin=el;show();box.querySelector('button').focus()}))
box.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
 const date=new Date();date.setMonth(date.getMonth()+6)
 const value={ok:i===0,until:+date}
 try{localStorage.setItem(key,JSON.stringify(value))}catch{}
 apply(value);origin?.focus();origin=null
})
window.addEventListener('storage',e=>{if(!e.key||e.key===key)apply(read())})
window.addEventListener('pageshow',e=>{if(e.persisted)apply(read())})
apply(read())
})()

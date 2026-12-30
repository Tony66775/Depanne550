(()=>{
const $=s=>document.querySelector(s),form=$('#quote'),api=document.querySelector('meta[name=dep550-api]')?.content
function errorAfter(el,id){const msg=document.createElement('span');msg.className='err550';msg.id=id;msg.setAttribute('role','alert');el.after(msg);return msg}
function limit(key,max,ms){
 const now=Date.now(),name='dep550-'+key
 let times=limit[key]||[]
 try{const item=document.cookie.split('; ').find(x=>x.startsWith(name+'='));if(item)times=item.split('=')[1].split('.').map(Number)}catch{}
 times=times.filter(n=>n>now-ms)
 if(times.length>=max)return false
 times.push(now);limit[key]=times
 try{document.cookie=name+'='+times.join('.')+'; Max-Age='+ms/1000+'; Path=/; SameSite=Strict; Secure'}catch{}
 return true
}
if(form){
const trap=form.elements.website550,fields=[...form.querySelectorAll('label input,label select')],summary=$('#summary'),general=errorAfter(form.querySelector('button.btn'),'quote-alert')
const messages=fields.map((el,i)=>{const a=errorAfter(el,'error550-'+i);el.setAttribute('aria-describedby',a.id);el.addEventListener('blur',()=>validate(i));el.addEventListener('input',()=>{general.textContent='';if(a.textContent)validate(i);summary.hidden=true;$('#transfer').removeAttribute('href')});return a})
function validate(i){
 const el=fields[i],v=el.value.trim()
 let msg=''
 if(!v&&el.required)msg=['Choisissez un service.','Indiquez la commune ou votre position.','Précisez le véhicule, par exemple Renault Clio.'][i]||'Ce champ est obligatoire.'
 else if(el.type==='email'&&v&&el.validity.typeMismatch)msg='Saisissez une adresse comme nom@exemple.fr.'
 else if(el.tagName==='SELECT'&&(el.selectedIndex<0||el.selectedIndex>6))msg='Sélectionnez un service proposé.'
 else if(v&&(v.length>80||!/[\p{L}\p{N}]/u.test(v)||/https?:\/\/|www\.|[<>]/i.test(v)))msg='Utilisez 80 caractères maximum, sans lien ni balise.'
 messages[i].textContent=msg;el.setAttribute('aria-invalid',String(!!msg));return !msg
}
let approved='',busy=false
const signature=()=>JSON.stringify(fields.map((e,i)=>i?e.value.trim():e.selectedIndex))
form.noValidate=true
form.addEventListener('submit',async e=>{
 e.preventDefault();e.stopImmediatePropagation();summary.hidden=true;general.textContent=''
 if(trap.value||busy)return
 const first=fields.map((_,i)=>validate(i)).indexOf(false)
 if(first>=0){fields[first].focus();return}
 if(!limit('devis',5,600000)){general.textContent='Limite de 5 préparations en 10 minutes atteinte. Réessayez plus tard ou appelez-nous.';return}
 const snapshot=signature()
 if(api){
 busy=true
 try{let res=await fetch(api+'/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:JSON.parse(snapshot),website:trap.value}),signal:AbortSignal.timeout(8000)})
 if(!res.ok){general.textContent=res.status===429?'Trop de demandes. Réessayez dans dix minutes.':'Vérifiez les informations du devis.';return}}
 catch{general.textContent='Validation indisponible. Réessayez ou appelez le 07 66 20 53 15.';return}finally{busy=false}
 }
 if(snapshot!==signature())return
 approved=snapshot
 const text=['Dépann’550',...fields.filter(el=>el.value.trim()).map(el=>el.name+' : '+el.value.trim())].join('\n')
 $('#preview').textContent=text;$('#transfer').href='https://wa.me/33766205315?text='+encodeURIComponent(text);summary.hidden=false;$('#transfer').focus()
},true)
$('#transfer').addEventListener('click',e=>{if(!approved||signature()!==approved||trap.value||!limit('transfert',5,600000)){e.preventDefault();general.textContent='Vérifiez votre devis ou réessayez dans dix minutes.'}})
}
const chat=$('#chat-in')
if(chat){
 const msg=errorAfter(chat.parentElement,'chat-alert');chat.setAttribute('aria-describedby',msg.id)
 function check(e){if(e.type==='keydown'&&e.key!=='Enter')return
 const v=chat.value.trim();msg.textContent=!v?'Écrivez votre question.':v.length>240?'Maximum 240 caractères.':!limit('chat',15,60000)?'Patientez une minute avant de continuer.':''
 if(msg.textContent){e.preventDefault();e.stopImmediatePropagation();chat.focus()}}
 chat.oninput=()=>msg.textContent='';chat.addEventListener('keydown',check,true);$('#chat-send')?.addEventListener('click',check,true)
 $('#forward')?.addEventListener('click',e=>{if(!limit('transfert',5,600000)){e.preventDefault();msg.textContent='Réessayez dans dix minutes.'}})
}
if(api){
 const notice=$('#cookies550'),buttons=notice.querySelectorAll('button'),key='dep550-stats-v1'
 let sent=false
 function record(){if(sent)return;sent=true;fetch(api+'/visit',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:document.querySelector('link[rel=canonical]')?.pathname||'/404.html'})}).catch(()=>{})}
 const options=document.createElement('label')
 options.innerHTML='<input type="checkbox"> Autoriser le comptage des pages vues par Dépann’550 (totaux journaliers, sans identifiant, 90 jours).'
 const input=options.firstChild,bar=buttons[0].parentElement;bar.before(options)
 const yt=document.createElement('label');yt.innerHTML='<input type="checkbox"> Autoriser YouTube';bar.before(yt);try{const y=JSON.parse(localStorage.getItem('dep550-yt-v1'));yt.firstChild.checked=y?.ok&&y.until>Date.now()}catch{}
 const save=document.createElement('button');save.textContent='Enregistrer ma sélection';save.style.cssText='width:100%;margin-top:8px';bar.after(save)
 let selection=false
 save.onclick=()=>{selection=true;buttons[yt.firstChild.checked?0:1].click();selection=false}
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{const yes=selection?input.checked:i===0;input.checked=yes;yt.firstChild.checked=i===0;try{localStorage.setItem(key,JSON.stringify({yes,until:Date.now()+15552000000}))}catch{}if(yes)record()},true))
 try{const choice=JSON.parse(localStorage.getItem(key));if(choice?.until>Date.now()){input.checked=choice.yes;if(choice.yes)record()}else notice.hidden=false}catch{}
}
})()

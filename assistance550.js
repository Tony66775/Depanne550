(()=>{
const $=s=>document.querySelector(s), form=$('#quote'), panel=$('#chat-box'), toggle=$('#chat-bubble'), log=$('#chat-msgs'), input=$('#chat-in');
const wa=t=>'https://wa.me/33766205315?text='+encodeURIComponent(t);
if(form){
const update=()=>{const f=new FormData(form);const msg=['Bonjour Dépann’550, je souhaite un devis.',...Array.from(f,([k,v])=>v.trim()?k+' : '+v.trim():'').filter(Boolean)].join('\n');$('#preview').textContent=msg;$('#transfer').href=wa(msg)};
form.oninput=()=>{$('#summary').hidden=true};
form.onsubmit=e=>{e.preventDefault();update();$('#summary').hidden=false;$('#transfer').focus()};
document.querySelectorAll('#services .c6 .card').forEach((c,i)=>{const a=document.createElement('a');a.href='#devis';a.textContent='Demander un devis →';a.setAttribute('aria-label','Demander un devis : '+c.querySelector('h3').textContent);a.onclick=()=>{form.elements[0].selectedIndex=i;$('#summary').hidden=true};c.append(a)});
}
const show=open=>{panel.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));if(open)input.focus();else {dismiss();toggle.focus()}};
toggle.onclick=()=>show(!panel.classList.contains('open'));$('#chat-close').onclick=()=>show(false);
document.onkeydown=e=>{if(e.key==='Escape'&&panel.classList.contains('open'))show(false)};
let history=[];
function msg(t,who){const d=document.createElement('div');d.className='msg '+who;d.textContent=t;log.append(d);log.scrollTop=log.scrollHeight}
function answer(t){
t=t.trim();if(!t)return;input.value='';msg(t,'user');
const v=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
if(/autoroute|\ba\s*\d{1,3}\b|blesse|danger|incendie|112/.test(v)){
$('#forward').hidden=true;
msg('En cas de danger ou de blessure, appelez le 112. Sur autoroute, contactez en priorité les secours autoroutiers. Ce chat ne déclenche aucune intervention.','bot');history=[];return}
history.push(t);history=history.slice(-5);
const pairs=[
[/batterie|demarr/,'Un démarrage sur place peut suffire. Quels voyants s’allument ?'],
[/crev|pneu|roue/,'Avez-vous une roue de secours et la douille antivol ? Sinon, précisez le garage souhaité.'],
[/carburant|essence|diesel|seche/,'Précisez le carburant nécessaire : essence ou gazole ?'],
[/cle|ouverture/,'Indiquez le modèle et si les clés sont restées dans le véhicule. Prévoyez un justificatif de propriété.'],
[/accident/,'En cas de blessure ou de danger, appelez le 112. Une fois en sécurité, indiquez si le véhicule peut rouler.'],
[/europe|transport|remorqu/,'Indiquez le départ, la destination et si les roues du véhicule tournent librement.'],
[/prix|tarif|devis/,'Le devis est gratuit. Le montant dépend du véhicule, de la distance et de l’horaire.'],
[/horaire|ouvert|nuit/,'Vous pouvez appeler 24h/24, même le dimanche.'],
[/avis|etoile/,'Retrouvez les avis Google dans la rubrique Avis du site.']];
msg((pairs.find(([r])=>r.test(v))?.[1]||'Pour préparer le devis, précisez la panne, la commune et le modèle.')+' '+(history.length===1?'Ajoutez les précisions ici ou continuez sur WhatsApp.':'Votre demande est prête à être relue sur WhatsApp.'),'bot');
$('#forward').href=wa('Bonjour Dépann’550, voici ma demande :\n'+history.join('\n'));$('#forward').hidden=false}
$('#chat-send').onclick=()=>answer(input.value);input.onkeydown=e=>{if(e.key==='Enter')answer(input.value)};
$('#chat-quick').onclick=e=>{if(e.target.dataset.q)answer(e.target.dataset.q)};
$('#clear').onclick=()=>{history=[];log.replaceChildren();$('#forward').hidden=true;input.value='';msg('Quelle est votre panne ?','bot')};
if(!$('.wa-float'))toggle.insertAdjacentHTML('beforebegin',"\u003ca class=\"wa-float\" href=\"https://wa.me/33766205315?text=Bonjour%20D%C3%A9pann550%2C%20j%27ai%20besoin%20d%27un%20d%C3%A9pannage%20!\" target=\"_blank\" aria-label=\"WhatsApp\"\u003e\n\u003csvg viewBox=\"0 0 24 24\"\u003e\u003cpath d=\"M19.05 4.91A9.82 9.82 0 0 0 12.03 2C6.49 2 2.02 6.5 2.02 12.05c0 1.77.46 3.5 1.34 5.02L2 22l5.08-1.33a9.87 9.87 0 0 0 4.71 1.2h.02c5.54 0 10.02-4.5 10.02-10.05a9.77 9.77 0 0 0-2.88-6.91zm-7.02 15.2h-.02a8.06 8.06 0 0 1-4.11-1.13l-.29-.18-3.02.79.81-2.94-.19-.3A8.19 8.19 0 0 1 3.96 12c0-4.54 3.69-8.23 8.23-8.23a8.16 8.16 0 0 1 5.82 2.42 8.17 8.17 0 0 1 2.4 5.82c0 4.54-3.69 8.22-8.23 8.22zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.22-.08-.39-.12-.55.13-.16.25-.63.81-.77.97-.14.17-.28.19-.52.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.37-1.69-.14-.25-.02-.38.11-.5.11-.11.25-.28.37-.42.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.75-1.82-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.57.18 1.1.16 1.51.1.46-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.16-.48-.28z\"/\u003e\u003c/svg\u003e\n\u003c/a\u003e");
$('.wa-float').rel='noopener noreferrer';
const dismissKey='depann550-chat-dismissed';
let timer;
function dismiss(){clearTimeout(timer);try{sessionStorage.setItem(dismissKey,'1')}catch{}}
if(location.hash==='#assistance')show(true);
else {
 let closed=false;
 try{closed=sessionStorage.getItem(dismissKey)==='1'}catch{}
 if(!closed)timer=setTimeout(()=>{
   if(!panel.classList.contains('open')&&!document.activeElement.closest('form,input,textarea,select')){
     panel.classList.add('open');toggle.setAttribute('aria-expanded','true');
   }
 },6000);
}
})();

// One tap-to-call action per assistant response, including translated replies.
(() => {
  const log = document.getElementById('chat-msgs');
  if (!log) return;
  function invite(message) {
    if (!message.matches?.('.msg.bot') || message.querySelector('.call550')) return;
    const emergency = /112/.test(message.textContent) && document.getElementById('forward').hidden;
    const french = document.documentElement.lang.startsWith('fr');
    const label = french ? 'Appeler maintenant' : document.querySelector('#chat-box .links a').textContent;
    const call = document.createElement('a');
    call.className = 'call550';
    call.href = emergency ? 'tel:112' : 'tel:+33766205315';
    call.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:44px;margin-top:8px;padding:5px 8px;border-radius:10px;background:#ff902e;color:#0e0e10;font:bold 15px/1.3 system-ui;text-decoration:none;text-align:center';
    const number = document.createElement('bdi');
    number.dir = 'ltr';
    number.textContent = emergency ? '112' : french ? '07 66 20 53 15' : '+33 7 66 20 53 15';
    call.append(emergency && french ? 'Urgence uniquement' : '☎ ' + label, number);
    message.append(call);
  }
  log.querySelectorAll('.msg.bot').forEach(invite);
  new MutationObserver(records => {
    for (const record of records) record.addedNodes.forEach(invite);
    log.scrollTop = log.scrollHeight;
  }).observe(log, {childList:true});
})();

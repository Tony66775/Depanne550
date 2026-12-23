(()=>{
const $=s=>document.querySelector(s), form=$('#quote'), panel=$('#chat-box'), toggle=$('#chat-bubble'), log=$('#chat-msgs'), input=$('#chat-in');
const wa=t=>'https://wa.me/33766205315?text='+encodeURIComponent(t);
if(form){
const update=()=>{const f=new FormData(form);const msg=['Bonjour Dépann’550, je souhaite un devis.',...Array.from(f,([k,v])=>v.trim()?k+' : '+v.trim():'').filter(Boolean)].join('\n');$('#preview').textContent=msg;$('#transfer').href=wa(msg)};
form.oninput=()=>{$('#summary').hidden=true};
form.onsubmit=e=>{e.preventDefault();update();$('#summary').hidden=false;$('#transfer').focus()};
document.querySelectorAll('#services .c6 .card').forEach((c,i)=>{const a=document.createElement('a');a.href='#devis';a.textContent='Demander un devis →';a.setAttribute('aria-label','Devis : '+c.querySelector('h3').textContent);a.onclick=()=>{form.elements[0].selectedIndex=i;$('#summary').hidden=true};c.append(a)});
}
const show=open=>{panel.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));if(open)input.focus();else toggle.focus()};
toggle.onclick=()=>show(!panel.classList.contains('open'));$('#chat-close').onclick=()=>show(false);
document.onkeydown=e=>{if(e.key==='Escape'&&panel.classList.contains('open'))show(false)};
let history=[];
function msg(t,who){const d=document.createElement('div');d.className='msg '+who;d.textContent=t;log.append(d);log.scrollTop=log.scrollHeight}
function answer(t){
t=t.trim();if(!t)return;input.value='';msg(t,'user');
const v=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
if(/autoroute|\ba\s*\d{1,3}\b|blesse|danger|incendie/.test(v)){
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
if(location.hash==='#assistance')show(true)
})();
(()=>{
const btn=document.getElementById('position550'),status=document.getElementById('geo550');
if(btn)btn.onclick=()=>{
 const field=document.querySelector('#quote input'),initial=field.value;
 const fail=()=>{btn.disabled=false;status.textContent='Position indisponible. Indiquez la commune ou un repère manuellement.'};
 if(!navigator.geolocation)return fail();
 btn.disabled=true;status.textContent='Recherche de la position…';
 navigator.geolocation.getCurrentPosition(({coords})=>{
 btn.disabled=false;
 if(field.value!==initial){status.textContent='Votre saisie a été conservée.';return}
 field.value=(initial.slice(0,40)+' '+coords.latitude.toFixed(5)+', '+coords.longitude.toFixed(5)).trim();
 field.dispatchEvent(new Event('input',{bubbles:true}));status.textContent='Vérifiez la position avant de partager. Pour la retirer, modifiez le départ.';
 },fail,{timeout:8500,maximumAge:0});
};
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 const type=a.protocol==='tel:'?'clic_telephone':a.hostname==='wa.me'?'clic_whatsapp':null;
 if(type)document.dispatchEvent(new CustomEvent('depann550',{detail:{type}}))
});
document.querySelector('#quote')?.addEventListener('submit',()=>document.dispatchEvent(new CustomEvent('depann550',{detail:{type:'devis_prepare'}})))
})();

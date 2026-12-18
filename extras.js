// Améliorations ajoutées par-dessus index.html : séance suivante auto, barre de progression,
// animations seulement à l'arrivée sur une vue, partage/sauvegarde de profil.
(function(){
const st=document.createElement("style");
st.textContent=".card,.muscle-panel{animation:none!important}.anim .card,.anim .muscle-panel{animation:rise-in .38s both!important}"+
".bar{height:8px;border-radius:99px;background:var(--ln);overflow:hidden;margin:6px 0 4px}.bar i{display:block;height:100%;background:var(--ac);transition:width .3s}"+
".pg{font-size:12px;color:var(--mu);display:flex;justify-content:space-between}"+
"textarea.in{min-height:84px;font:12px/1.3 ui-monospace,monospace;resize:vertical}.sec{margin-top:8px}";
document.head.appendChild(st);

const rRender=render,rS=renderS,rP=renderP,rFin=fin,rUse=use;
const nextDay=()=>S.lastDay!=null?(S.lastDay+1)%P.length:0;
let k0="";

// Animation d'entrée seulement quand on change de vue (plus de clignotement à chaque série cochée)
render=function(){const k=[tab,day,DB.cur,pick].join("|");rRender();$("#app").className=k!==k0?"anim":"";k0=k};

// Barre de progression de la séance
renderS=function(){const h=rS(),d=P[day],D=dr();
const tot=d.ex.reduce((a,e)=>a+e.s,0),dn=d.ex.reduce((a,e)=>a+(D.c[e.id]||[]).filter(Boolean).length,0);
return h.replace("</p>",'</p><div class="pg"><span>Progression de la séance</span><b>'+dn+"/"+tot+' séries</b></div><div class="bar"><i style="width:'+Math.round(dn/tot*100)+'%"></i></div>')};

// Après « Terminer la séance », on passe automatiquement à la séance suivante
fin=function(){const D=dr(),d0=day,n=P[d0].ex.some(e=>(D.c[e.id]||[]).some(Boolean));rFin();
if(n){S.lastDay=d0;day=(d0+1)%P.length;save();render();toast("Séance enregistrée 💪 Prochaine : J"+(day+1))}};
use=function(nm){const c=DB.cur;rUse(nm);if(S.lastDay!=null)day=nextDay();else if(DB.cur!==c)day=0;render()};

// Partage / sauvegarde de profil : la courbe de ton ami apparaît sur ton téléphone
renderP=function(){return rP()+'<h2>Partager mon profil</h2><p class="sub">Copie ton profil et envoie-le à ton ami : il le colle ici et ta courbe apparaît sur son téléphone (et inversement). Sert aussi de sauvegarde.</p><div class="row"><button onclick="shareProfile()">Copier mon profil</button></div><textarea id="imp" class="in sec" placeholder="Colle ici le profil d’un ami"></textarea><div class="row sec"><button onclick="importProfile()">Importer</button></div>'};
window.shareProfile=function(){const t=JSON.stringify({fp:1,name:DB.cur,data:S});
(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Profil copié 📋"),()=>{const a=$("#imp");a.value=t;a.select();toast("Sélectionne et copie le texte")})};
window.importProfile=function(){try{const o=JSON.parse($("#imp").value);if(o.fp!=1||!o.name||!o.data)throw 0;
let n=String(o.name).trim().slice(0,20);if(!n||/^(__proto__|constructor|prototype)$/.test(n))throw 0;if(n==DB.cur)n+=" 2";
const ok=d=>/^\d{4}-\d\d-\d\d$/.test(d)?d:today(),lg={},L=o.data.log||{};
for(const k in L){if(find(k)&&Array.isArray(L[k]))lg[k]=L[k].slice(-200).map(x=>({d:ok(x.d),w:+x.w||0,done:+x.done||0,total:+x.total||0}))}
const bw=(Array.isArray(o.data.bw)?o.data.bw:[]).slice(-200).map(x=>({d:ok(x.d),v:+x.v||0}));
DB.users[n]={log:lg,bw,draft:{}};save();toast("Profil de "+n+" importé ✅");render()}catch(e){toast("Profil invalide")}};

if(DB.cur&&S.lastDay!=null)day=nextDay();
render();
})();

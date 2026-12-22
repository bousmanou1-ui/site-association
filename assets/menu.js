
{
/* Menu, chapitres et sections vides masquées aux visiteurs */
const G=[["mng1", [["mission", "n1"], ["publics", "n2"], ["programmes", "n3"], ["centre", "n4"], ["equipe", "n8"]]], ["mng2", [["actualites", "n10"], ["blog", "n21"], ["evenements", "n13"], ["lettre", "n16"]]], ["mng3", [["galerie", "n5"], ["videos", "n14"], ["realisations", "n19"], ["temoignages", "n11"]]], ["mng4", [["soutenir", "n6"], ["adhesion", "n17"], ["dons", "d_btn"], ["entreprises", "n18"], ["partenaires", "n9"], ["boutique", "n20"]]], ["mng5", [["faq", "n12"], ["reseaux", "n15"], ["contact", "n7"]]]];
const PRIM=[["nv1", "L'association", "About us", "g:mng1"], ["nv2", "Ateliers", "Workshops", "centre"], ["nv3", "Actualit\u00e9s", "News", "g:mng2"], ["nv4", "En images", "Gallery", "g:mng3"], ["nv5", "S'engager", "Get involved", "g:mng4"], ["nv6", "Contact", "Contact", "contact"]];
const OPT={actualites:'newsEmpty',blog:'blEmpty',evenements:'evEmpty',galerie:'empty',videos:'vidEmpty',realisations:'rzEmpty',boutique:'btEmpty',temoignages:'temEmpty',equipe:'teamEmpty',partenaires:'partEmpty',faq:'faqEmpty',reseaux:'socEmpty'};
const menu=document.getElementById('menu'),mOpen=document.getElementById('mOpen');
mOpen.addEventListener('click',()=>{menu.showModal();mOpen.setAttribute('aria-expanded','true')});
document.getElementById('mClose').addEventListener('click',()=>menu.close());
menu.addEventListener('close',()=>{mOpen.setAttribute('aria-expanded','false');mOpen.focus()});
menu.addEventListener('click',e=>{if(e.target===menu)menu.close();const a=e.target.closest('a[href^="#"]');if(a)menu.close()});
const setH=(el,h)=>{if(el&&el.hidden!==h)el.hidden=h};
let busy=false;
function sync(){busy=false;
 const ed=!!document.querySelector('.admin2:not([hidden]),#admin:not([hidden])');
 const vis={};
 for(const [sid,eid] of Object.entries(OPT)){const sec=document.getElementById(sid),em=document.getElementById(eid);if(!sec||!em)continue;
  const hide=!ed&&!em.hidden;setH(sec,hide);vis[sid]=!hide;
  document.querySelectorAll(`.mnu a[href="#${sid}"],.fcols a[href="#${sid}"]`).forEach(a=>setH(a,hide));}
 const first={};for(const [k,links] of G){const f=links.find(([sid])=>vis[sid]!==false);first[k]=f?f[0]:'';}
 document.querySelectorAll('nav.prim a[data-g]').forEach(a=>{const g=a.dataset.g;if(!g)return;if(first[g]){const h='#'+first[g];if(a.getAttribute('href')!==h)a.setAttribute('href',h);setH(a,false)}else setH(a,true)});
 document.querySelectorAll('.mnu section,.fcols>div').forEach(x=>setH(x,![...x.querySelectorAll('a')].some(a=>!a.hidden)));
}
new MutationObserver(()=>{if(!busy){busy=true;requestAnimationFrame(sync)}}).observe(document.body,{attributes:true,attributeFilter:['hidden'],subtree:true});
sync();
}

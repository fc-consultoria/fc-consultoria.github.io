/* Plataforma FC 3D Clientes · tela Apresentação
   Miniaturas geradas pelo próprio 3D (mostruario/mini/*.webp). Ao clicar, a esquadria "sai da tela"
   e o 3D real abre em modo miniatura (mostruario/?lite=1). No "+", o 3D aproxima no ponto e aparece a prévia;
   "Mais detalhes" abre o 3D completo direto naquele corte (mostruario/?t=..&corte=..).
   © FC Consultoria em Esquadria · uso exclusivo de empresas licenciadas. */
(function(){
const MO='mostruario/';
const C=()=>window.PFCaprCtx,TIPS_=()=>C().TIPS,h=x=>C().h(x),papel=()=>C().papel(),render=()=>C().render();
let filtro='todas',atual=null,fly=null,fr=null,hot=null;
const css=`
.ap-fl{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 6px}
.ap-fl button{font:500 14px var(--f-b);padding:7px 14px;border-radius:20px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer}
.ap-fl button[aria-pressed=true]{background:var(--teal);border-color:var(--teal);color:#fff}
.ap-h{font:600 15px var(--f-h);margin:22px 0 10px}
.ap-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.ap-c{all:unset;box-sizing:border-box;cursor:pointer;background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:4px;transition:border-color .2s,transform .25s}
.ap-c:hover,.ap-c:focus-visible{border-color:var(--teal);transform:translateY(-3px)}
.ap-c:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.ap-th{height:170px;border-radius:12px;background:var(--soft);display:grid;place-items:center;perspective:800px;overflow:hidden;margin-bottom:6px}
.ap-th img{max-width:88%;max-height:150px;transition:transform .45s cubic-bezier(.2,.9,.3,1.1)}
.ap-c:hover .ap-th img{transform:rotateY(10deg) scale(1.07)}
.ap-c b{font:600 15px/1.3 var(--f-h);color:var(--ink)}
.ap-c span{font-size:13px;color:var(--mute)}
.ap-c i{font-style:normal;font-size:12px;font-weight:600;color:var(--teal);margin-top:4px}
.ap-ov{position:fixed;inset:0;z-index:900;background:rgba(9,22,28,.66);opacity:0;transition:opacity .35s}
.ap-ov.on{opacity:1}
.ap-fly{position:fixed;z-index:901;will-change:transform;pointer-events:none}
.ap-fly img{width:100%;height:100%;object-fit:contain;display:block}
.ap-fr{position:fixed;z-index:902;border:0;background:transparent;opacity:0;transition:opacity .35s}
.ap-fr.vis{opacity:1}
.ap-fr.zoom{background:var(--panel);border-radius:18px;outline:2px solid var(--teal);outline-offset:-2px}
.ap-fr.full{background:var(--bg)}
.ap-hd{position:fixed;z-index:903;left:max(16px,env(safe-area-inset-left,0px));right:max(16px,env(safe-area-inset-right,0px));top:calc(14px + env(safe-area-inset-top,0px));display:flex;align-items:center;gap:10px;color:#fff;pointer-events:none}
.ap-hd div{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.ap-hd button{flex-shrink:0}
.ap-hd b{font:600 18px var(--f-h)}.ap-hd small{font-size:12px;color:#b9d3d8;margin-left:6px}
.ap-hd button{pointer-events:auto;font:600 14px var(--f-b);border:0;border-radius:8px;padding:8px 14px;cursor:pointer;background:#fff;color:#14212a}
.ap-hd .ap-g3{margin-left:auto}
.ap-hd .ap-o3{background:var(--teal);color:#fff;font-size:15px;padding:9px 16px}
.ap-hd .ap-o3:hover{filter:brightness(1.1)}
.ap-ld,.ap-dc{position:fixed;z-index:903;left:50%;transform:translateX(-50%);color:#fff;font-size:12px;pointer-events:none;white-space:nowrap}
.ap-ld{bottom:46px;background:rgba(0,0,0,.4);padding:4px 10px;border-radius:20px}
.ap-dc{bottom:calc(16px + env(safe-area-inset-bottom,0px));color:#d6e6ea;font-size:13px}
.ap-pv{position:fixed;z-index:910;width:280px;background:var(--panel);color:var(--ink);border-radius:14px;border:1px solid var(--line);padding:14px;opacity:0;transform:translateY(8px) scale(.97);transition:opacity .22s,transform .22s;pointer-events:none}
.ap-pv.on{opacity:1;transform:none;pointer-events:auto}
.ap-cw{position:relative;width:100%;aspect-ratio:13/10;background:var(--soft);border-radius:10px;margin-bottom:10px;overflow:hidden}
.ap-ci{display:block;width:100%;height:100%;object-fit:contain}
.ap-pv small{font-size:11px;font-weight:600;letter-spacing:.05em;color:var(--teal)}
.ap-pv b{display:block;font:600 17px var(--f-h);margin:2px 0 4px}
.ap-pv p{margin:0 0 12px;font-size:14px;color:var(--mute)}
.ap-pv div{display:flex;flex-direction:column;gap:8px}

.ap-pv button{font:600 14px var(--f-b);border-radius:8px;padding:9px 12px;cursor:pointer;border:1px solid var(--line);background:transparent;color:var(--ink)}
.ap-pv .ap-m{border:0;background:var(--teal);color:#fff;font-size:15px;padding:12px;box-shadow:0 0 0 0 rgba(2,113,125,.5);animation:apPulse 1.8s infinite}
.ap-pv .ap-m:hover{filter:brightness(1.1)}
@keyframes apPulse{0%{box-shadow:0 0 0 0 rgba(2,113,125,.45)}70%{box-shadow:0 0 0 10px rgba(2,113,125,0)}100%{box-shadow:0 0 0 0 rgba(2,113,125,0)}}
.ap-pv .ap-f{border:0;color:var(--mute);padding:4px}
img.mini3d{max-width:88%;max-height:150px;object-fit:contain;cursor:zoom-in;transition:transform .45s cubic-bezier(.2,.9,.3,1.1)}
.card:hover img.mini3d{transform:rotateY(10deg) scale(1.06)}
.des:has(img.mini3d){perspective:800px;display:grid;place-items:center}
[class^="ap-"][hidden]{display:none!important}
.ap-hd.baixo{top:auto;bottom:calc(16px + env(safe-area-inset-bottom,0px))}.ap-hd.baixo div{display:none}.ap-hd.baixo .ap-v{margin-left:auto}.ap-hd.baixo .ap-g3,.ap-hd.baixo .ap-o3{display:none}
.ap-hd.baixo button{box-shadow:0 2px 10px rgba(0,0,0,.25)}
@media (max-width:600px){.ap-hd b{font-size:15px}.ap-hd{gap:5px;justify-content:space-between}.ap-hd div{display:none}.ap-hd button,.ap-hd .ap-o3{padding:8px 7px;font-size:12px;white-space:nowrap}.ap-hd .ap-g3{margin-left:0}.ap-dc{display:none}.ap-pv::before{display:none}.ap-pv{left:16px!important;right:16px;width:auto;top:auto!important;bottom:16px}}
@media (prefers-reduced-motion:reduce){.ap-th img,.ap-c{transition:none}.ap-pv .ap-m{animation:none}}`;
function estilo(){if(document.getElementById('apCss'))return;const s=document.createElement('style');s.id='apCss';s.textContent=css;document.head.appendChild(s);}
const lista=()=>TIPS_().filter(t=>t.mo&&(!t.aj||(C().sessao()||{}).matriz)&&!(window.GOLD_MANUT&&t.l==='gld'&&!(C().sessao()||{}).matriz)&&(filtro==='todas'||t.g===filtro));
/* 15/12/2026 · o demonstrativo também tem o botão Ir para o Orientativo 3D (e Ver este ponto no Orientativo 3D) */
const podeCompleto=()=>papel()!=='arquiteto';
function tela(){estilo();
  const L=lista(),bt=(f,n)=>`<button type="button" data-apf="${f}" aria-pressed="${filtro===f}">${n}</button>`;
  const bloco=l=>{const it=L.filter(t=>t.l===l);if(!it.length)return'';
    return `<h3 class="ap-h">${h(C().LINHAS[l].n)}</h3><div class="ap-g">${it.map(t=>`<button type="button" class="ap-c" data-apt="${t.mo}"><div class="ap-th"><img loading="lazy" alt="" src="${MO}mini/${t.mo}.webp?v=1"></div><b>${h(t.n)}</b><span>${t.cd?h(t.cd)+' · ':''}${h(t.uso||'')}</span><i>Abrir em 3D</i></button>`).join('')}</div>`;};
  return `<div class="cab"><div><h2>Apresentação</h2><p class="mute">Toque na esquadria para ela sair da tela e girar em 3D. Nos <b>+</b> aparece a prévia de cada ponto${podeCompleto()?'; em “Ver este corte no Orientativo” abre o 3D completo':''}.</p></div></div>
  <div class="ap-fl">${bt('todas','Todas')}${bt('jan','Janelas')}${bt('por','Portas')}</div>${bloco('res')}${bloco('gld')}
  <p class="mute" style="font-size:13px;margin-top:18px">A fachada continua em <a href="#" data-ir="tip">Tipologias → Fachadas</a>, com as medidas da obra.</p>`;}
function ligar(){estilo();
  /* Tipologias: a miniatura 3D do card abre a esquadria saindo da tela; o resto do card continua abrindo o detalhe */
  /* selo "Clique para ver em 3D" em cima da miniatura: abre igual a clicar na imagem */
  document.querySelectorAll('[data-ap3db]').forEach(b=>{const img=b.parentElement.querySelector('img[data-ap3d]');const vai=e=>{e.preventDefault();e.stopPropagation();abrir(b.dataset.ap3db,img);};b.onclick=vai;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')vai(e);};b.onpointerenter=()=>{if(img&&img.onpointerenter)img.onpointerenter();};});
  document.querySelectorAll('[data-ap3d]').forEach(i=>{i.onclick=e=>{e.preventDefault();e.stopPropagation();abrir(i.dataset.ap3d,i);};i.onpointerenter=()=>{clearTimeout(i._pt);i._pt=setTimeout(()=>precarrega(i.dataset.ap3d),250);};i.onpointerleave=()=>clearTimeout(i._pt);});
  document.querySelectorAll('[data-apf]').forEach(b=>b.onclick=()=>{filtro=b.dataset.apf;render();});
  document.querySelectorAll('[data-apt]').forEach(c=>c.onclick=()=>abrir(c.dataset.apt,c.querySelector('img')));
}
/* passar o mouse na miniatura já carrega o 3D por trás; no clique ele está pronto e girando */
let pre=null;
function precarrega(t){if(fr||(pre&&pre.dataset.t===t))return;if(pre)pre.remove();pre=document.createElement('iframe');pre.dataset.t=t;pre.className='ap-fr';pre.title='Esquadria em 3D';pre.tabIndex=-1;pre.setAttribute('aria-hidden','true');poe(pre,area());pre.style.visibility='hidden';pre.src=MO+'?t='+t+'&lite=1&v=11';document.body.appendChild(pre);}
const area=()=>{const W=innerWidth,H=innerHeight,m=W<600?12:60;return{x:m,y:70,w:W-2*m,h:H-140};};
const poe=(el,A)=>Object.assign(el.style,{left:A.x+'px',top:A.y+'px',width:A.w+'px',height:A.h+'px'});
let ov,hd,ld,dc,pv;
function monta(){
  ov=document.createElement('div');ov.className='ap-ov';ov.onclick=fechar;
  hd=document.createElement('div');hd.className='ap-hd';hd.innerHTML='<button type="button" class="ap-v" hidden>← Voltar à prévia</button><div><b></b><small></small></div><button type="button" class="ap-g3" aria-pressed="false">⟳ Girar 360°</button><button type="button" class="ap-o3">🧊 Ir para o Orientativo 3D</button><button type="button" class="ap-x">Fechar ✕</button>';
  ld=document.createElement('div');ld.className='ap-ld';ld.textContent='carregando o 3D…';
  dc=document.createElement('div');dc.className='ap-dc';dc.textContent='Os pontos aparecem sozinhos · toque num + para ver aquele ponto';
  pv=document.createElement('div');pv.className='ap-pv';pv.setAttribute('role','dialog');pv.setAttribute('aria-live','polite');
  pv.innerHTML='<div class="ap-cw"><img class="ap-ci" alt="" hidden></div><small></small><b></b><p></p><div><button type="button" class="ap-m">🧊 Ver este ponto no Orientativo 3D →</button><button type="button" class="ap-f">Fechar detalhes</button></div>';
  document.body.append(ov,hd,ld,dc,pv);
  hd.querySelector('.ap-x').onclick=fechar;hd.querySelector('.ap-o3').onclick=()=>{hot=null;completo();};hd.querySelector('.ap-g3').onclick=()=>{const b=hd.querySelector('.ap-g3'),on=b.getAttribute('aria-pressed')!=='true';if(on)fechaPv();if(fr)fr.contentWindow.postMessage({fc3d:'giro',on},'*');};hd.querySelector('.ap-v').onclick=voltar;
  pv.querySelector('.ap-f').onclick=()=>{paraTour();fechaPv();};pv.querySelector('.ap-m').onclick=completo;
}
/* passeio automático pelos pontos: a cada 6 s mostra os detalhes do próximo + ao lado da janela.
   Tocar num + pausa o passeio por 15 s; "Fechar detalhes" encerra até a pessoa tocar num + de novo. */
let tour=null,pausa=0,lado=false;
function iniciaTour(){paraTour();pausa=Date.now()+2500;tour=setInterval(()=>{if(!fr||!fr.dataset.ok||!fr.src.includes('lite=1')||document.hidden||Date.now()<pausa)return;fr.contentWindow.postMessage({fc3d:'proximo'},'*');},6000);
  setTimeout(()=>{if(tour&&fr&&fr.dataset.ok&&fr.src.includes('lite=1')&&!pv.classList.contains('on'))fr.contentWindow.postMessage({fc3d:'proximo'},'*');},3000);}
function paraTour(){if(tour){clearInterval(tour);tour=null;}}
function abrir(t,img){
  atual=TIPS_().find(x=>x.mo===t);if(!atual)return;if(window.GOLD_MANUT&&atual.l==='gld'&&!(C().sessao()||{}).matriz){atual=null;return;}/* 14/11/2026 · Gold em manutenção */if(!ov)monta();iniciaTour();
  hd.querySelector('b').textContent=atual.n;hd.querySelector('small').textContent=atual.cd||'';hd.querySelector('.ap-v').hidden=true;hd.classList.remove('baixo');
  pv.querySelector('.ap-m').hidden=!podeCompleto();hd.querySelector('.ap-o3').hidden=!podeCompleto();
  [ov,hd,ld,dc].forEach(e=>e.hidden=false);void ov.offsetWidth;ov.classList.add('on');document.body.style.overflow='hidden';
  /* 1) a miniatura voa do card para o centro, girando como se saísse da tela */
  const r=img.getBoundingClientRect(),A=area(),ar=img.naturalWidth/img.naturalHeight||1.4;
  const w=Math.min(A.w*.78,A.h*.82*ar),hh=w/ar,fx=A.x+(A.w-w)/2,fy=A.y+(A.h-hh)/2;
  fly=document.createElement('div');fly.className='ap-fly';fly.innerHTML='<img alt="" src="'+img.src+'">';poe(fly,{x:fx,y:fy,w,h:hh});document.body.appendChild(fly);
  const tx=r.left+r.width/2-(fx+w/2),ty=r.top+r.height/2-(fy+hh/2),sx=r.width/w;
  fly.animate([{transform:`perspective(1400px) translate(${tx}px,${ty}px) scale(${sx})`},
    {offset:.55,transform:'perspective(1400px) scale(1.06) translateZ(80px) rotateY(-16deg) rotateX(5deg)'},
    {transform:'perspective(1400px) scale(1) rotateY(-6deg) rotateX(2deg)'}],
    {duration:matchMedia('(prefers-reduced-motion: reduce)').matches?1:850,easing:'cubic-bezier(.2,.8,.25,1)',fill:'forwards'});
  /* 2) o 3D real, em modo miniatura, carrega por trás e entra quando fica pronto */
  if(pre&&pre.dataset.t===t){fr=pre;pre=null;fr.style.visibility='';fr.removeAttribute('aria-hidden');fr.tabIndex=0;poe(fr,A);if(fr.dataset.ok){fr.classList.add('vis');ld.hidden=true;if(fly){const f=fly;fly=null;setTimeout(()=>{f.style.transition='opacity .35s';f.style.opacity=0;setTimeout(()=>f.remove(),400);},700);}fr.contentWindow.postMessage({fc3d:'giro',on:true},'*');}}
  else{if(pre){pre.remove();pre=null;}fr=document.createElement('iframe');fr.className='ap-fr';fr.title='Esquadria em 3D';poe(fr,A);fr.src=MO+'?t='+t+'&lite=1&v=11';document.body.appendChild(fr);}
}
addEventListener('message',e=>{const m=e.data;if(!m||!m.fc3d)return;if(pre&&e.source===pre.contentWindow){if(m.ev==='pronto')pre.dataset.ok=1;return;}if(!fr||e.source!==fr.contentWindow)return;if(m.ev==='pronto')fr.dataset.ok=1;
  if(m.ev==='pronto'){fr.classList.add('vis');ld.hidden=true;if(fly){const f=fly;fly=null;setTimeout(()=>{f.style.transition='opacity .35s';f.style.opacity=0;setTimeout(()=>f.remove(),400);},150);}}
  if(m.ev==='pronto')fr.contentWindow.postMessage({fc3d:'giro',on:true},'*');
  if(m.ev==='giro'){const b=hd.querySelector('.ap-g3');b.setAttribute('aria-pressed',m.on);b.textContent=m.on?'⏸ Parar giro':'⟳ Girar 360°';}
  if(m.ev==='hot'){if(!m.auto){if(!tour)iniciaTour();pausa=Date.now()+15000;}mostraPv(m);}
});
function mostraPv(m){
  hot=m;const fb=fr.getBoundingClientRect(),x=fb.left+m.x,W=Math.min(340,innerWidth-24),G=24;
  pv.querySelector('small').textContent=(atual.cd?atual.cd+' · ':'')+'DETALHE DO PONTO';pv.querySelector('b').textContent=m.n;pv.querySelector('p').textContent=m.d;
  const im=pv.querySelector('.ap-ci');im.hidden=false;im.alt='Corte '+m.n;im.onerror=()=>{im.hidden=true;};im.src=MO+'cortes/'+atual.mo+'_'+m.k+'.webp?v=1';
  /* cada ponto no seu lado da tela: + da metade esquerda → cartão na borda esquerda; direita → borda direita.
     Pontos do meio (encontro, superior, inferior) alternam os lados para os cartões não ficarem sempre no mesmo lugar */
  const e0=fb.left+(m.x0!=null?m.x0:m.x),e1=fb.left+(m.x1!=null?m.x1:m.x),c=(e0+e1)/2,meio=Math.abs(x-c)<(e1-e0)*.12;
  const dir=meio?(lado=!lado):x>c;let L=dir?innerWidth-W-16:16;
  pv.style.width=W+'px';pv.style.left=L+'px';pv.classList.remove('on');void pv.offsetWidth;
  const H=pv.offsetHeight;pv.style.top=Math.max(70,fb.top+(fb.height-H)/2)+'px';pv.classList.add('on');
}
function fechaPv(){if(!pv)return;const on=pv.classList.contains('on');pv.classList.remove('on');
  if(fr){fr.classList.remove('zoom');if(on&&fr.src.includes('lite=1'))fr.contentWindow.postMessage({fc3d:'sair'},'*');}}
/* 3) Mais detalhes: o 3D completo já configurado, direto no corte do ponto */
function completo(){if(!fr||!podeCompleto())return;paraTour();fechaPv();fr.classList.remove('vis','zoom');fr.classList.add('full');
  ld.hidden=false;dc.hidden=true;poe(fr,{x:0,y:0,w:innerWidth,h:innerHeight});
  fr.onload=()=>{fr.classList.add('vis');ld.hidden=true;};fr.src=MO+'?t='+atual.mo+(hot?'&corte='+encodeURIComponent(hot.k):'')+'&v=11';
  hd.querySelector('.ap-v').hidden=false;hd.classList.add('baixo');ov.classList.remove('on');}
function voltar(){iniciaTour();hd.classList.remove('baixo');ov.classList.add('on');fr.classList.remove('vis','full');fr.onload=null;poe(fr,area());ld.hidden=false;dc.hidden=false;hd.querySelector('.ap-v').hidden=true;fr.src=MO+'?t='+atual.mo+'&lite=1&v=11';}
function fechar(){paraTour();fechaPv();if(fr){fr.remove();fr=null;}if(fly){fly.remove();fly=null;}if(ov){ov.classList.remove('on');[ov,hd,ld,dc].forEach(e=>e.hidden=true);}document.body.style.overflow='';}
addEventListener('keydown',e=>{if(e.key!=='Escape'||!fr)return;if(pv.classList.contains('on')){paraTour();fechaPv();}else fechar();});
window.PFCapr={tela:()=>C()?tela():'',ligar:()=>{if(C())ligar();}};
})();

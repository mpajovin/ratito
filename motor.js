// Motor de "El ratito": la fecha decide los cuatro juegos, iguales en todos los dispositivos.
const Motor=((D,E)=>{
function azar(t){
  let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);
  return n=>{h=(h+0x6D2B79F5)|0;let x=Math.imul(h^h>>>15,1|h);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)%n};
}
const mezcla=(R,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const num=d=>Math.round(Date.parse(d+'T00:00Z')/864e5);
const llana=w=>w.toLowerCase().replace(/ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0001/g,'ñ');
// Recorre la lista entera, barajada, antes de repetir nada.
const turno=(l,n,s)=>mezcla(azar(s+Math.floor(n/l.length)),l)[n%l.length];
const P5=D.palabras.map(llana).filter(w=>w.length===5);
// Desde G0 se usa el contenido ampliado; los días anteriores se quedan como estaban.
const G0=num('2026-12-31'),nuevo=d=>num(d)>=G0;
const P5B=[...new Set([...P5,...E.palabras.map(llana).filter(w=>w.length===5)])];
const P5B2=mezcla(azar('palabra2'),P5B);
const TEMAS=[...D.grupos.map(g=>({...g,w:[...new Set([...g.w,...(E.mas[g.t]||'').split(' ').filter(Boolean)])]})),...E.grupos];
const palabra=d=>nuevo(d)?P5B2[(num(d)-G0)%P5B2.length]:turno(P5,num(d),'palabra');
const VUELTA=Math.floor(TEMAS.length/3),vueltas={};
const juntos=g=>new Set(g.map(x=>x.k)).size===3&&g.every(x=>x.w.filter(w=>g.every(y=>y===x||!y.w.includes(w))).length>=4);
function vuelta(c){ // reparte todos los temas en tríos: ninguno se repite dentro de la misma vuelta
  if(vueltas[c])return vueltas[c];
  for(let q=0;;q++){
    const R=azar(`vuelta:${c}:${q}`),l=mezcla(R,TEMAS),t=[];
    while(t.length<VUELTA){
      const a=l.pop();let ok=false;
      for(let i=0;i<l.length&&!ok;i++)for(let j=0;j<i&&!ok;j++)if(juntos([a,l[i],l[j]])){t.push([a,l[i],l[j]]);l.splice(i,1);l.splice(j,1);ok=true}
      if(!ok)break;
    }
    if(t.length<VUELTA)continue;
    if(c){ // lo más reciente de la vuelta anterior sale lo más tarde posible
      const p=vuelta(c-1),m=g=>Math.max(...g.map(x=>p.findIndex(h=>h.includes(x)))),o=t.map(g=>[m(g),g]);
      o.sort((x,y)=>x[0]-y[0]);if(o.some(([k],i)=>i+VUELTA-k<VUELTA*.4))continue;
      return vueltas[c]=o.map(x=>x[1]);
    }
    return vueltas[c]=t;
  }
}
function grupos(d){
  const R=azar('grupos:'+d),n=num(d)-G0;let g;
  if(n<0)do g=mezcla(R,D.grupos).slice(0,3);while(!juntos(g));
  else g=vuelta(Math.floor(n/VUELTA))[n%VUELTA];
  const r=g.map(x=>({t:x.t,w:mezcla(R,x.w.filter(w=>g.every(y=>y===x||!y.w.includes(w)))).slice(0,4)}));
  return{g:r,orden:mezcla(R,r.flatMap(x=>x.w))};
}
function suma(d){ // 16 números hechos de 4 tríos y 2 parejas que suman lo mismo: siempre se puede vaciar
  const R=azar('suma2:'+d),t=12+R(6),l=[];
  for(const k of[3,3,3,3,2,2])for(;;){const a=Array.from({length:k-1},()=>1+R(9)),u=t-a.reduce((x,y)=>x+y,0);if(u>0&&u<10){l.push(...a,u);break}}
  return{t,n:mezcla(R,l)};
}
function reparte(n,t,l){ // reparte las fichas l en grupos que sumen t; null si es imposible
  if(!l.length)return[];
  const o=[...l].sort((a,b)=>n[b]-n[a]),a=o[0],r=o.slice(1),mal=new Set();
  const busca=(i,falta,g)=>{
    if(!falta){const z=reparte(n,t,l.filter(x=>!g.includes(x)));return z&&[g,...z]}
    let ult=0;for(let k=i;k<r.length;k++){const v=n[r[k]];if(v>falta||v===ult)continue;ult=v;const z=busca(k+1,falta-v,[...g,r[k]]);if(z)return z}
    return null;
  };
  return busca(0,t-n[a],[a]);
}
const queda=(n,t,l)=>{const s=new Set([0]);for(const i of l)for(const x of[...s])if(x+n[i]<=t)s.add(x+n[i]);return s.has(t)};
const N=8;
// Seis bolsas de palabras que se turnan: una definición tarda al menos seis días en volver.
const CR=[0,1,2,3,4,5].map(k=>mezcla(azar('bolsas'),[...D.cruci,...E.cruci].map(([w,t])=>[llana(w),t]).filter(([w])=>w.length>2&&w.length<=7)).filter((_,i)=>i%6===k));
function cruci(d){
  const R=azar('cruci:'+d),L=nuevo(d)?CR[(num(d)-G0)%6]:D.cruci.map(([w,t])=>[llana(w),t]).filter(([w])=>w.length>2&&w.length<=7);
  for(;;){
    const g={},ws=[],k=(r,c)=>r*20+c;let r0=9,r1=9,c0=9,c1=9;
    const poner=(w,r,c,v)=>{[...w[0]].forEach((l,i)=>g[k(r+(v?i:0),c+(v?0:i))]=l);ws.push({w:w[0],t:w[1],r,c,v});
      const e=w[0].length-1;r0=Math.min(r0,r);c0=Math.min(c0,c);r1=Math.max(r1,r+(v?e:0));c1=Math.max(c1,c+(v?0:e))};
    const cabe=(w,r,c,v)=>{let x=0;const n=w.length,e=n-1;
      if(Math.max(r1,r+(v?e:0))-Math.min(r0,r)>=N||Math.max(c1,c+(v?0:e))-Math.min(c0,c)>=N)return 0;
      const G=(i,s=0)=>g[k(r+(v?i:s),c+(v?s:i))];if(G(-1)||G(n))return 0;
      for(let i=0;i<n;i++){const a=G(i);if(a){if(a!==w[i]||(i&&G(i-1)))return 0;x++}else if(G(i,1)||G(i,-1))return 0}
      return x<n?x:0};
    const bolsa=mezcla(R,L).slice(0,50),i0=bolsa.findIndex(w=>w[0].length>=5);poner(bolsa.splice(i0,1)[0],9,9,0);
    for(const w of bolsa){
      if(ws.length===7)break;
      const o=[];for(const h of ws)[...h.w].forEach((l,i)=>[...w[0]].forEach((m,j)=>{if(l===m){const v=h.v?0:1,r=h.r+(h.v?i:0)-(v?j:0),c=h.c+(h.v?0:i)-(v?0:j),x=cabe(w[0],r,c,v);if(x)for(let q=0;q<x;q++)o.push([r,c,v])}}));
      if(o.length)poner(w,...o[R(o.length)]);
    }
    if(ws.length<7)continue;
    ws.forEach(w=>{w.r-=r0;w.c-=c0});const al=r1-r0+1,an=c1-c0+1;
    ws.sort((a,b)=>a.r*N+a.c-b.r*N-b.c||a.v-b.v);let u=0,pr='';
    ws.forEach(w=>{const p=w.r+','+w.c;if(p!==pr)u++;pr=p;w.n=u;w.cel=[...w.w].map((_,i)=>(w.r+(w.v?i:0))*an+w.c+(w.v?0:i))});
    ws.sort((a,b)=>a.v-b.v||a.n-b.n);
    const sol=Array(al*an).fill('');ws.forEach(w=>w.cel.forEach((x,i)=>sol[x]=w.w[i]));
    return{al,an,ws,sol};
  }
}
return{palabra,grupos,suma,reparte,queda,cruci,llana,num,P5:P5B,TEMAS};
})(typeof DATOS==='undefined'?require('./datos.js'):DATOS,typeof DATOS2==='undefined'?require('./datos2.js'):DATOS2);
if(typeof module!=='undefined')module.exports=Motor;

const v=(f,n)=>{const s=f.elements[n].value.trim().replace(',','.');return s===''?NaN:+s};
const n=(x,u='')=>isFinite(x)?x.toLocaleString('pt-BR',{maximumFractionDigits:3})+u:'—';
const T={
ohm:f=>{let V=v(f,'v'),I=v(f,'i'),R=v(f,'r');if([V,I,R].filter(isFinite).length<2)return 'Preencha dois campos.';
 if(!isFinite(V))V=I*R;else if(!isFinite(I))I=V/R;else if(!isFinite(R))R=V/I;
 return `V = ${n(V,' V')}\nI = ${n(I,' A')}\nR = ${n(R,' Ω')}\nP = ${n(V*I,' W')}`},
custo:f=>{const k=v(f,'p')/1000*v(f,'h')*v(f,'d');return `Energia: ${n(k,' kWh')}\nCusto: R$ ${n(k*v(f,'t'))}`},
div:f=>`Vout = ${n(v(f,'vin')*v(f,'r2')/(v(f,'r1')+v(f,'r2')),' V')}`,
rs:f=>{const a=f.elements.r.value.split(/[;\s]+/).map(x=>+x.replace(',','.')).filter(x=>x>0);
 if(!a.length)return '—';return `Série: ${n(a.reduce((s,x)=>s+x,0),' Ω')}\nParalelo: ${n(1/a.reduce((s,x)=>s+1/x,0),' Ω')}`},
queda:f=>{const d=2*0.0172*v(f,'l')*v(f,'i')/v(f,'s');return `ΔV = ${n(d,' V')}\nQueda = ${n(d/v(f,'v')*100,' %')}`},
tri:f=>{const S=Math.sqrt(3)*v(f,'v')*v(f,'i')/1000;return `P = ${n(S*v(f,'fp'),' kW')}\nS = ${n(S,' kVA')}`}
};
document.querySelectorAll('form[data-t]').forEach(f=>{const o=f.querySelector('output');
 const run=()=>{try{o.textContent=T[f.dataset.t](f)}catch(e){o.textContent='—'}};
 f.addEventListener('input',run);f.addEventListener('submit',e=>e.preventDefault());run()});
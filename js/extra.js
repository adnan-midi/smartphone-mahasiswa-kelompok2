// ===== Analisis lanjutan: tabulasi silang, skor ketergantungan, jawaban terbuka =====
// Tema jawaban terbuka berbasis kata kunci (EN). Ubah/ tambah sesuai jawaban asli.
const THEMES={8:{'Produktif / membantu':/product|help|useful|quick|produktif|membantu|berguna|cepat/i,'Distraksi / mengganggu':/distract|notification|waste|scroll|social|distraksi|ganggu|notifikasi|buang|medsos|sosmed/i,'Mode Fokus':/focus|fokus/i},
9:{'Screen Time / timer aplikasi':/screen time|timer|limit|batas|pembatas/i,'Jangan Ganggu':/do not disturb|dnd|jangan ganggu/i,'Mode Fokus / simpan HP':/focus|fokus|bag|tas/i,'Belum pernah':/not really|never|no\b|belum|tidak pernah|tidak/i}};
const STOP=new Set('yang dan di ke dari untuk saya aku ini itu juga the a an and or but to of in on for with is it my i me so at as be are was this that when yes not really'.split(' '));
// Kembalikan label dan fungsi pencocok untuk satu pertanyaan (pilihan ganda atau tema)
function dim(qi){const q=QS[qi];
 if(!q.open)return{labels:q.optionsEn.map((_,i)=>(q.optionsId[i]).slice(0,26)),idx:r=>q.optionsEn.map((o,i)=>(r[qi]||'').includes(o)?i:-1).filter(i=>i>=0)};
 const t=Object.entries(THEMES[qi]);return{labels:t.map(x=>x[0]),idx:r=>t.map((x,i)=>x[1].test(r[qi]||'')?i:-1).filter(i=>i>=0)}}
function crosstab(a,b){const A=dim(a),B=dim(b),m=A.labels.map(()=>B.labels.map(()=>0));
 ROWS.forEach(r=>A.idx(r).forEach(i=>B.idx(r).forEach(j=>m[i][j]++)));const mx=Math.max(1,...m.flat());
 $('#xtab').className='heat';$('#xtab').innerHTML='<thead><tr><th></th>'+B.labels.map(l=>`<th>${esc(l)}</th>`).join('')+'</tr></thead><tbody>'+m.map((row,i)=>`<tr><th>${esc(A.labels[i])}</th>`+row.map(n=>`<td style="background:rgba(13,148,136,${(n/mx*.75).toFixed(2)});color:${n/mx>.5?'#fff':'inherit'}">${n}</td>`).join('')+'</tr>').join('')+'</tbody>'}
function scores(){return ROWS.map(r=>[1,2,5,6,7].reduce((s,qi)=>{const i=dim(qi).idx(r)[0];return s+(i===undefined?0:3-i)},0))}
function drawScore(){const s=scores(),avg=s.reduce((a,b)=>a+b,0)/Math.max(1,s.length),ang=Math.PI*(1-avg/15),x=100+70*Math.cos(ang),y=100-70*Math.sin(ang);
 $('#gauge').innerHTML=`<path d="M20 100A80 80 0 0 1 100 20" stroke="#0d9488" stroke-width="14" fill="none"/><path d="M100 20A80 80 0 0 1 164 52" stroke="#f59e0b" stroke-width="14" fill="none"/><path d="M164 52A80 80 0 0 1 180 100" stroke="#e8630a" stroke-width="14" fill="none"/><line x1="100" y1="100" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="currentColor"/>`;
 $('#gtxt').textContent=`Rata-rata ${avg.toFixed(1)} dari 15`;
 const g=[['Rendah',s.filter(v=>v<=5).length],['Sedang',s.filter(v=>v>5&&v<=10).length],['Tinggi',s.filter(v=>v>10).length]];
 $('#dist').innerHTML=g.map(([l,n])=>`<div class="drow"><span>${l}</span><div class="bar" style="width:${pct(n,s.length)}%"></div><b>${pct(n,s.length)}%</b></div>`).join('')}
let OT=null;
function drawOpen(){const qi=+$('#oSel').value,t=Object.keys(THEMES[qi]),d=dim(qi);
 $('#chips').innerHTML=['Semua',...t].map((l,i)=>`<button class="chip ${(OT===null&&i===0)||OT===i-1?'on':''}" data-i="${i-1}">${esc(l)} ${i?'('+ROWS.filter(r=>d.idx(r).includes(i-1)).length+')':''}</button>`).join('');
 document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{OT=+c.dataset.i<0?null:+c.dataset.i;drawOpen()});
 const sel=ROWS.filter(r=>r[qi]&&(OT===null||d.idx(r).includes(OT)));
 const w={};ROWS.forEach(r=>(r[qi]||'').toLowerCase().match(/[a-z]{3,}/g)?.forEach(x=>{if(!STOP.has(x))w[x]=(w[x]||0)+1}));
 const top=Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,18),mx=top[0]?.[1]||1;
 $('#cloud').innerHTML=top.map(([k,n])=>`<span style="font-size:${(.9+n/mx*1.5).toFixed(2)}rem">${esc(k)}</span>`).join('');
 $('#quotes').innerHTML=sel.slice(0,12).map(r=>`<li>“${esc(r[qi])}”</li>`).join('')||'<li class="muted">Belum ada jawaban untuk tema ini.</li>'}
function drawExtra(){const [a,b]=$('#xSel').value.split(',').map(Number);crosstab(a,b);drawScore();drawOpen()}
$('#xSel').onchange=drawExtra;$('#oSel').onchange=()=>{OT=null;drawOpen()};

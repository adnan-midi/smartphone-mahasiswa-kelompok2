// ===== Analisis survei: CSV -> hitungan, tabel, grafik, kesimpulan =====
let ROWS=[],CH=null,CTYPE='bar',SORT={k:'n',d:-1};
const pct=(n,t)=>t?Math.round(n/t*1000)/10:0;

function parseRows(csv){const p=Papa.parse(csv,{header:false,skipEmptyLines:true}).data;
 const off=/timestamp|waktu|cap/i.test(p[0][0])?1:0;return p.slice(1).map(r=>r.slice(off))}
// Hitung opsi dengan mencocokkan teks opsi di dalam sel (aman untuk jawaban pilih-2 yang mengandung koma)
function count(qi){const q=QS[qi],out=q.optionsEn.map((o,i)=>({o:(LANG==='id'?q.optionsId:q.optionsEn)[i],n:ROWS.filter(r=>(r[qi]||'').includes(o)).length}));return out}
function share(qi,key){const c=count(qi),t=c.reduce((a,b)=>a+b.n,0);return c.map(x=>({...x,p:pct(x.n,key==='resp'?ROWS.length:t)}))}

function drawTable(qi){const q=QS[qi],c=share(qi,'resp');if(q.multi)c.forEach(x=>x.p=pct(x.n,ROWS.length));
 c.sort((a,b)=>SORT.k==='o'?SORT.d*a.o.localeCompare(b.o):SORT.d*(a[SORT.k]-b[SORT.k]));
 $('#tbl tbody').innerHTML=c.map(x=>`<tr><td>${esc(x.o)}</td><td>${x.n}</td><td>${x.p}%</td><td><div class="bar" style="width:${Math.min(x.p,100)}%"></div></td></tr>`).join('');
 $('#tbl tfoot').innerHTML=`<tr><td>Total</td><td>${c.reduce((a,b)=>a+b.n,0)}</td><td>${q.multi?'(bisa >100%)':'100%'}</td><td></td></tr>`;
 $('#tnote').textContent=q.multi?'Pertanyaan ini boleh memilih 2 jawaban, jadi total jawaban lebih banyak dari jumlah responden. Persen dihitung terhadap jumlah responden.':'';
 if(CH)CH.destroy();
 CH=new Chart($('#chart'),{type:CTYPE,data:{labels:c.map(x=>x.o.length>28?x.o.slice(0,26)+'…':x.o),datasets:[{data:c.map(x=>x.n),backgroundColor:['#0d9488','#e8630a','#6366f1','#f59e0b','#e1306c']}]},
  options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:CTYPE==='doughnut',position:'bottom'},title:{display:true,text:`${q.id}. ${(LANG==='id'?q.idn:q.en).slice(0,70)}…`}}}})}

function topOpt(qi){const c=share(qi,'resp').sort((a,b)=>b.n-a.n);return c[0]}
function sumPct(qi,idx){return pct(idx.reduce((a,i)=>a+count(qi)[i].n,0),ROWS.length)}
function drawStats(){const t=topOpt(0);
 const st=[[ROWS.length,'','Total responden'],[t.o,'','Screen time terbanyak ('+t.p+'%)'],[sumPct(5,[0,1]),'%','Pakai HP di tempat tidur setiap malam'],[sumPct(6,[0,1]),'%','Pernah begadang karena HP']];
 $('#stats').innerHTML=st.map((x,i)=>`<div class="stat"><b data-i="${i}">${typeof x[0]==='number'?0:esc(x[0])}${typeof x[0]==='number'?x[1]:''}</b>${esc(x[2])}</div>`).join('');
 st.forEach((x,i)=>{if(typeof x[0]!=='number')return;const b=document.querySelector(`.stat b[data-i="${i}"]`),t0=performance.now();
  (function f(now){const k=Math.min((now-t0)/900,1);b.textContent=(Math.round(x[0]*k*10)/10)+x[1];if(k<1)requestAnimationFrame(f)})(t0)})}
function drawConcl(){const a=share(0,'t').sort((x,y)=>y.n-x.n)[0],ap=share(3,'resp').sort((x,y)=>y.n-x.n)[0],ds=sumPct(2,[0]);
 $('#concl').innerHTML=[`Dari ${ROWS.length} responden, kategori screen time terbanyak adalah "${a.o}" (${a.p}%).`,`Kategori aplikasi yang paling banyak dipilih: "${ap.o}" (${ap.p}% responden).`,`${sumPct(5,[0,1])}% responden memakai HP di tempat tidur setiap malam dan ${sumPct(6,[0,1])}% pernah begadang karena HP.`,`${ds}% responden sangat sering mengecek HP saat belajar atau kuliah.`].map(x=>`<li>${esc(x)}</li>`).join('')}

function onLang(){if(!ROWS.length)return;renderAll();if(typeof drawQuiz==='function')drawQuiz()}
function renderAll(){const keepQ=$('#qSel').value;$('#qSel').innerHTML=QS.filter(q=>!q.open).map(q=>`<option value="${q.id-1}">${q.id}. ${esc((LANG==='id'?q.idn:q.en).slice(0,60))}</option>`).join('');
 if(keepQ)$('#qSel').value=keepQ;drawStats();drawConcl();drawTable(+$('#qSel').value||0);if(window.drawExtra)drawExtra()}
function initAnalysis(cfg){
 $('#dummy').hidden=!cfg.isDummyData;
 fetch('data/survey-responses.csv').then(r=>r.text()).then(t=>{ROWS=parseRows(t);renderAll()});
 $('#qSel').onchange=e=>drawTable(+e.target.value);
 $('#chType').onclick=()=>{CTYPE=CTYPE==='bar'?'doughnut':'bar';drawTable(+$('#qSel').value)};
 document.querySelectorAll('th[data-k]').forEach(th=>th.onclick=()=>{SORT={k:th.dataset.k,d:SORT.k===th.dataset.k?-SORT.d:-1};drawTable(+$('#qSel').value)});
 $('#csvIn').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(t=>{ROWS=parseRows(t);$('#dummy').hidden=false;$('#dummy').textContent='Pratinjau lokal dari file Anda (belum tersimpan di repositori).';renderAll()})};
 $('#dl').onclick=()=>{const r=[['Opsi','Jumlah','Persen']].concat([...document.querySelectorAll('#tbl tbody tr')].map(tr=>[...tr.children].slice(0,3).map(td=>td.textContent)));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([Papa.unparse(r)],{type:'text/csv'}));a.download='tabel-analisis.csv';a.click()}}

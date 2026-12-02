// ===== Kuis mini: memakai pertanyaan 1, 2, 3, 6, 7, 8 dari survei =====
const QZ=[0,1,2,5,6,7];let qn=0,qsc=0;
const RES=[[6,'Rendah','Kamu cukup terkendali. Pertahankan kebiasaan ini dan tetap sadari waktu layarmu.'],[12,'Sedang','Ada beberapa kebiasaan yang bisa dirapikan. Coba Mode Fokus saat belajar dan jauhkan HP dari kasur.'],[18,'Tinggi','HP cukup menguasai rutinitasmu. Mulai dari hal kecil: batas waktu aplikasi dan 30 menit tanpa HP sebelum tidur.']];
function drawQuiz(){const b=$('#quiz');if(!QS.length)return;
 if(qn>=QZ.length){const r=RES.find(x=>qsc<=x[0]);b.innerHTML=`<h3>Hasil: ${r[1]} (${qsc}/18)</h3><p>${r[2]}</p><button class="btn small" id="qzCopy">Salin hasil</button> <button class="btn small" id="qzRe">Ulangi</button>`;
  $('#qzCopy').onclick=()=>navigator.clipboard.writeText(`Hasil kuis ketergantungan HP-ku: ${r[1]} (${qsc}/18) | ${location.href}`).then(()=>$('#qzCopy').textContent='Tersalin');$('#qzRe').onclick=()=>{qn=0;qsc=0;drawQuiz()};return}
 const q=QS[QZ[qn]],o=LANG==='id'?q.optionsId:q.optionsEn;
 b.style.animation='none';b.offsetHeight;b.style.animation='';
 b.innerHTML=`<div class="qbar"><i style="width:${qn/QZ.length*100}%"></i></div><p class="muted">${qn+1} / ${QZ.length}</p><h3>${esc(LANG==='id'?q.idn:q.en)}</h3>`+o.map((t,i)=>`<button class="opt" data-i="${i}">${esc(t)}</button>`).join('');
 b.querySelectorAll('.opt').forEach(x=>x.onclick=()=>{qsc+=3-x.dataset.i;qn++;drawQuiz()})}
const qt=setInterval(()=>{if(QS.length){clearInterval(qt);drawQuiz()}},300);

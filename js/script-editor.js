// ===== Editor naskah video: adegan, pembicara, dialog, durasi =====
let SC=loadLocal('k2_script')||[{scene:'Pembukaan',who:'Adnan',text:'Perkenalan kelompok dan topik.',sec:20}];
const keep=()=>saveLocal('k2_script',SC);
function drawSc(){$('#sc tbody').innerHTML=SC.map((s,i)=>`<tr data-i="${i}"><td>${i+1}</td><td><input data-f="scene" value="${esc(s.scene)}" aria-label="Adegan"></td><td><input data-f="who" value="${esc(s.who)}" aria-label="Pembicara"></td><td><textarea data-f="text" rows="2" aria-label="Dialog">${esc(s.text)}</textarea></td><td><input data-f="sec" type="number" min="0" value="${s.sec}" style="width:70px" aria-label="Durasi detik"></td><td><button data-a="up" aria-label="Naik">↑</button><button data-a="dn" aria-label="Turun">↓</button><button data-a="rm" aria-label="Hapus">🗑</button></td></tr>`).join('');
 const t=SC.reduce((a,s)=>a+(+s.sec||0),0);$('#scTot').textContent=`Total: ${Math.floor(t/60)} menit ${t%60} detik`}
$('#sc').onchange=e=>{const i=e.target.closest('tr').dataset.i,f=e.target.dataset.f;SC[i][f]=f==='sec'?+e.target.value:e.target.value;keep();drawSc()};
$('#sc').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.closest('tr').dataset.i,a=b.dataset.a;
 if(a==='rm')SC.splice(i,1);else{const j=a==='up'?i-1:i+1;if(j<0||j>=SC.length)return;[SC[i],SC[j]]=[SC[j],SC[i]]}keep();drawSc()};
$('#scAdd').onclick=()=>{SC.push({scene:'',who:'',text:'',sec:15});keep();drawSc()};
const scText=md=>SC.map((s,i)=>md?`## Adegan ${i+1}: ${s.scene} (${s.sec} detik)\n**${s.who}:** ${s.text}\n`:`ADEGAN ${i+1}: ${s.scene} (${s.sec} detik)\n${s.who}: ${s.text}\n`).join('\n');
$('#scTxt').onclick=()=>dl('naskah-video.txt',scText(false),'text/plain');$('#scMd').onclick=()=>dl('naskah-video.md',scText(true),'text/markdown');
drawSc();

// ===== Profil tim + mode edit lokal (simpan di localStorage, ekspor ke data/team.json) =====
let EDIT=false;
const saveLocal=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const loadLocal=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
function makeQR(url){if(typeof qrcode==='undefined')return;const q=qrcode(0,'M');q.addData(url);q.make();$('#qr').innerHTML=q.createSvgTag(4)}
function editCards(){$('#team').innerHTML=TEAM.map((m,i)=>`<article class="card member" data-i="${i}"><b>Anggota ${i+1}</b>
<input data-f="name" value="${esc(m.name)}" aria-label="Nama"><input data-f="nim" value="${esc(m.nim)}" aria-label="NIM"><input data-f="role" value="${esc(m.role)}" aria-label="Peran"><input data-f="photo" value="${esc(m.photo)}" aria-label="Path foto"><textarea data-f="tasks" rows="4" aria-label="Tugas (satu per baris)">${esc(m.tasks.join('\n'))}</textarea></article>`).join('');
 document.querySelectorAll('#team [data-f]').forEach(el=>el.onchange=()=>{const m=TEAM[el.closest('[data-i]').dataset.i],f=el.dataset.f;m[f]=f==='tasks'?el.value.split('\n').filter(Boolean):el.value;saveLocal('k2_team',TEAM)})}
function initTeamEdit(){const s=loadLocal('k2_team');if(Array.isArray(s)&&s.length===TEAM.length)window.TEAM=s;renderTeam(TEAM);
 $('#tEdit').onclick=()=>{EDIT=!EDIT;$('#tEdit').textContent=EDIT?'✔ Selesai edit':'✏️ Mode edit';$('#tExp').hidden=$('#tHelp').hidden=!EDIT;EDIT?editCards():renderTeam(TEAM)};
 $('#tExp').onclick=()=>dl('team.json',JSON.stringify(TEAM,null,1),'application/json')}
function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click()}

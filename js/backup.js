// ===== Cadangan: ekspor/impor semua hasil edit lokal (tim + naskah) =====
$('#bkExp').onclick=()=>dl('cadangan-kelompok2.json',JSON.stringify({team:loadLocal('k2_team'),script:loadLocal('k2_script')},null,1),'application/json');
$('#bkImp').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(d.team)saveLocal('k2_team',d.team);if(d.script)saveLocal('k2_script',d.script);location.reload()}catch(x){alert('File cadangan tidak valid.')}})};

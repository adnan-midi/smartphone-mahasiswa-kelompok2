// ===== Glosarium dua bahasa: tambah baris baru di array G =====
const G=[['screen time','waktu layar','I check my screen time every night.','Saya mengecek waktu layar setiap malam.'],
['Do Not Disturb','Jangan Ganggu','Turn on Do Not Disturb in class.','Nyalakan Jangan Ganggu saat kuliah.'],
['sleep deprivation','kurang tidur','Sleep deprivation hurts concentration.','Kurang tidur mengganggu konsentrasi.'],
['productivity','produktivitas','Phones can raise or lower productivity.','Ponsel bisa menaikkan atau menurunkan produktivitas.'],
['notification','notifikasi','A notification pulled my attention away.','Sebuah notifikasi mengalihkan perhatian saya.'],
['digital wellbeing','kesejahteraan digital','Digital wellbeing means healthy phone habits.','Kesejahteraan digital berarti kebiasaan ponsel yang sehat.'],
['focus mode','mode fokus','Focus mode blocks distracting apps.','Mode fokus memblokir aplikasi pengganggu.'],
['respondent','responden','Forty respondents filled in the survey.','Empat puluh responden mengisi survei.'],
['questionnaire','kuesioner','The questionnaire has ten questions.','Kuesioner ini punya sepuluh pertanyaan.'],
['stay up late','begadang','I stayed up late scrolling.','Saya begadang sambil menggulir layar.'],
['distraction','distraksi / gangguan','Social media is a common distraction.','Media sosial adalah distraksi yang umum.'],
['self-reflection','refleksi diri','Self-reflection helps us change habits.','Refleksi diri membantu kita mengubah kebiasaan.']];
function drawGl(){const q=($('#glq').value||'').toLowerCase();
 $('#gl').innerHTML=G.filter(r=>r.join(' ').toLowerCase().includes(q)).map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}<br><span class="muted">${esc(r[3])}</span></td></tr>`).join('')||'<tr><td colspan="3" class="muted">Istilah tidak ditemukan.</td></tr>'}
$('#glq').oninput=drawGl;drawGl();

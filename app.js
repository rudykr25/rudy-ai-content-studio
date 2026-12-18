(() => {
'use strict';
const cats=[["🎬","Drama AI"],["🌍","Fakta Dunia"],["🧩","Petualangan Teka-Teki"],["📖","Cerita Nusantara"],["🌱","Motivasi"],["🛍️","Promosi Affiliate"]];
const pages=[["create","✦","Buat Konten"],["affiliate","＋","Input Produk Affiliate"],["verify","⌕","Verifikasi Produk"],["concept","▣","Konsep Promosi"],["result","▤","Paket Produksi"],["approval","✓","Persetujuan Hasil"],["archive","▦","Arsip Konten"],["repair","⚒","Prompt Repair"],["downloads","⇩","Unduhan & Ekspor"],["settings","⚙","Pengaturan Studio"]];
const $=s=>document.querySelector(s), modal=$('#screen'), title=$('#screen-title'), body=$('#screen-body');
let chosen='Drama AI';
function closeModal(){modal.hidden=true;modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}
function openPage(id,cat){
 if(cat) chosen=cat;
 const page=pages.find(x=>x[0]===id); title.textContent=page?page[2]:'Buat Konten';
 const forms={
 create:`<p class="muted">Pilih kategori. Kosongkan judul agar ide baru dapat disiapkan pada tahap integrasi AI.</p><label for="cat">Kategori</label><select id="cat">${cats.map(x=>`<option ${x[1]===chosen?'selected':''}>${x[1]}</option>`).join('')}</select><label for="content-title">Judul konten (opsional)</label><input id="content-title" placeholder="Tulis judul atau biarkan kosong"><p class="muted">Ketentuan: hook pada detik 1–3 dan prompt maksimal 900 karakter per adegan.</p><button class="action" type="button" id="generate">GENERATE</button>`,
 affiliate:`<p class="muted">Halaman rancangan input produk. Unggah dan pembacaan foto belum aktif.</p><p class="pill">Presenter AI generik</p><p class="pill">Bukan Rudy</p><p class="pill">Tanpa wajah asli pengguna</p>`,
 verify:`<p class="muted">Periksa nama, merek, harga, ukuran, isi, dan informasi kemasan.</p><label>Catatan koreksi</label><textarea placeholder="Tulis koreksi di sini"></textarea>`,
 concept:`<label>Gaya promosi</label><select><option>Presenter AI generik</option><option>Demo produk</option><option>Iklan sinematik</option><option>Tanpa presenter</option></select><label>Durasi</label><select><option>15 detik</option><option>30 detik</option><option>60 detik</option></select>`,
 result:`<p class="muted">Paket produksi dirancang berisi gambar, prompt per adegan, dialog/narasi, caption, hashtag, dan CTA.</p><p class="pill">ADEGAN 1 — HOOK 1–3 DETIK</p><p class="pill">Prompt maksimal 900 karakter</p>`,
 approval:`<p class="muted">Periksa konsistensi karakter, hook, prompt, gambar, dialog, caption, dan hashtag sebelum persetujuan.</p>`,
 archive:`<p class="muted">Arsip belum tersambung ke penyimpanan.</p><input placeholder="Cari judul atau produk">`,
 repair:`<p class="muted">Kirim screenshot error YouTube Create atau tempel prompt yang bermasalah.</p><label>Prompt bermasalah</label><textarea placeholder="Tempel prompt di sini"></textarea>`,
 downloads:`<p class="muted">Unduhan satu per satu dan ekspor ZIP belum aktif.</p>`,
 settings:`${['Bahasa: Indonesia','Zona waktu: WITA (UTC+8)','Format video: 9:16','Visual: rajutan realistis sinematik','Prompt: maksimal 900 karakter per adegan','Hook: wajib detik 1–3','Caption: ringkas, sekitar lima hashtag'].map(x=>`<p>✓ ${x}</p>`).join('')}`
 };
 body.innerHTML=forms[id]||'<p class="muted">Halaman rancangan.</p>';
 modal.hidden=false; modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
}
cats.forEach(([ico,name])=>{const b=document.createElement('button');b.type='button';b.className='category';b.innerHTML=`<span class="ico">${ico}</span><b>${name}</b><small>Pilih kategori</small>`;b.addEventListener('click',()=>openPage(name==='Promosi Affiliate'?'affiliate':'create',name));$('#categories').append(b);});
pages.forEach(([id,ico,name])=>{const b=document.createElement('button');b.type='button';b.className='menu-item';b.innerHTML=`<span>${ico}</span><small>${name}</small>`;b.addEventListener('click',()=>openPage(id));$('#menu').append(b);});
document.addEventListener('click',e=>{
 if(e.target.closest('#close')){e.preventDefault();closeModal();return;}
 const opener=e.target.closest('[data-open]');if(opener){openPage(opener.dataset.open);return;}
 if(e.target.closest('[data-home]')){closeModal();return;}
 if(e.target===modal) closeModal();
 if(e.target.closest('#generate')) alert('Ini masih kerangka tampilan. Fitur AI belum dihubungkan.');
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeModal();});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
})();
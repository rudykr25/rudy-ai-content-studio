const cats=[
["🎬","Drama AI"],["🌍","Fakta Dunia"],["🧩","Petualangan Teka-Teki"],["📖","Cerita Nusantara"],["🌱","Motivasi"],["🛍️","Promosi Affiliate"]
];
const pages=[
["create","✦","Buat Konten"],["affiliate","＋","Input Produk Affiliate"],["verify","⌕","Verifikasi Produk"],["concept","▣","Konsep Promosi"],["result","▤","Paket Produksi"],["approval","✓","Persetujuan Hasil"],["archive","▦","Arsip Konten"],["repair","⚒","Prompt Repair"],["downloads","⇩","Unduhan & Ekspor"],["settings","⚙","Pengaturan Studio"]
];
const catBox=document.querySelector("#categories");
cats.forEach(([ico,name])=>{let b=document.createElement("button");b.className="category";b.innerHTML=`<span class="ico">${ico}</span><b>${name}</b><small>Pilih kategori</small>`;b.onclick=()=>openPage(name==="Promosi Affiliate"?"affiliate":"create",name);catBox.append(b)});
const menu=document.querySelector("#menu");
pages.forEach(([id,ico,name])=>{let b=document.createElement("button");b.className="menu-item";b.innerHTML=`<span>${ico}</span><small>${name}</small>`;b.onclick=()=>openPage(id);menu.append(b)});
const modal=document.querySelector("#screen"), title=document.querySelector("#screen-title"), body=document.querySelector("#screen-body");
let chosen="Drama AI";
function openPage(id,cat){if(cat)chosen=cat;title.textContent=pages.find(x=>x[0]===id)?.[2]||id;modal.hidden=false;
let forms={
create:`<p class="muted">Pilih kategori. Kosongkan judul agar AI mengusulkan ide baru.</p><label>Kategori</label><select id="cat">${cats.map(x=>`<option ${x[1]===chosen?"selected":""}>${x[1]}</option>`).join("")}</select><label>Judul konten (opsional)</label><input id="title" placeholder="Tulis judul atau biarkan kosong"><p class="muted">Hook wajib pada detik 1–3. Prompt maksimal 900 karakter per adegan.</p><button class="action" onclick="alert('Kerangka siap. Fitur AI akan dihubungkan pada tahap berikutnya.')">GENERATE</button>`,
affiliate:`<p class="muted">Unggah foto atau screenshot produk pada versi aplikasi yang sudah terhubung.</p><div class="pill">Presenter AI generik</div><div class="pill">Bukan Rudy</div><div class="pill">Tidak memakai wajah asli pengguna</div><label>Nama produk (opsional)</label><input placeholder="Informasi dibaca dari foto produk"><p class="muted">Informasi yang tidak terlihat harus ditandai tidak diketahui.</p>`,
verify:`<p class="muted">Periksa nama, merek, harga, ukuran, isi, dan informasi kemasan sebelum membuat promosi.</p><label>Catatan koreksi</label><textarea placeholder="Koreksi informasi produk di sini"></textarea>`,
concept:`<label>Gaya promosi</label><select><option>Presenter AI generik</option><option>Demo produk</option><option>Iklan sinematik</option><option>Tanpa presenter</option></select><label>Durasi</label><select><option>15 detik</option><option>30 detik</option><option>60 detik</option></select><p class="muted">Video dibuat oleh pengguna di YouTube Create menggunakan materi dan prompt Studio.</p>`,
result:`<p class="muted">Paket produksi akan berisi gambar utama, gambar referensi setiap adegan, prompt lengkap per adegan, caption, hashtag, dan CTA jika diperlukan.</p><div class="pill">ADEGAN 1 — HOOK 1–3 DETIK</div><div class="pill">Prompt maks. 900 karakter</div>`,
approval:`<p class="muted">Periksa konsistensi karakter, hook, prompt, gambar, dialog, caption, dan hashtag.</p><button class="action" onclick="alert('Persetujuan akan tersimpan setelah sistem arsip diaktifkan.')">SETUJUI HASIL</button>`,
archive:`<p class="muted">Arsip konten dan riwayat revisi akan tersimpan setelah sistem penyimpanan diaktifkan.</p><input placeholder="Cari judul atau produk">`,
repair:`<p class="muted">Kirim screenshot error YouTube Create sebagai cara utama. Prompt awal juga dapat ditempel manual.</p><label>Prompt bermasalah</label><textarea placeholder="Tempel prompt di sini"></textarea>`,
downloads:`<p class="muted">Unduh gambar satu per satu, salin prompt, atau ekspor seluruh paket dalam ZIP setelah penyimpanan diaktifkan.</p>`,
settings:`${["Bahasa: Indonesia","Zona waktu: WITA (UTC+8)","Format video: 9:16","Visual: rajutan realistis sinematik","Prompt: maksimal 900 karakter per adegan","Hook: wajib detik 1–3","Caption: ringkas, sekitar lima hashtag"].map(x=>`<p>✓ ${x}</p>`).join("")}`
};
body.innerHTML=forms[id]||"<p class='muted'>Halaman rancangan.</p>";
}
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{let id=b.dataset.go;if(id==="home"){modal.hidden=true;return}openPage(id)});
document.querySelector("#close").onclick=()=>modal.hidden=true;
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));

const $ = (id) => document.getElementById(id);
const storeKey = "rudyStudioArchiveV1"; // Keep the existing key so saved archives remain available.
const cats = [
  ["🎬", "Drama AI"],
  ["🌍", "Fakta Dunia"],
  ["🧩", "Petualangan Teka-Teki"],
  ["📖", "Cerita Nusantara"],
  ["🌱", "Motivasi"],
  ["🛍️", "Promosi Affiliate"]
];
let selectedCategory = "Drama AI";
let pendingDeleteId = null;

function read() {
  try { return JSON.parse(localStorage.getItem(storeKey) || "[]"); }
  catch (error) { return []; }
}
function write(items) { localStorage.setItem(storeKey, JSON.stringify(items)); }
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function showModal(title, html) {
  $("modalTitle").textContent = title;
  $("modalBody").innerHTML = html;
  $("modal").classList.remove("hidden");
}
function closeModal() {
  $("modal").classList.add("hidden");
  pendingDeleteId = null;
}
function page(name) {
  $("homePage").classList.toggle("hidden", name !== "home");
  $("archivePage").classList.toggle("hidden", name !== "archive");
  $("simplePage").classList.toggle("hidden", !["affiliate", "verify", "promo", "package", "approval", "repair", "export", "settings"].includes(name));
  if (name === "archive") renderArchive();
  if (name === "settings") {
    $("simpleTitle").textContent = "Pengaturan Studio";
    $("simpleText").textContent = "Bahasa Indonesia • WITA (UTC+8) • Video 9:16 • Visual rajutan realistis sinematik • Prompt maksimal 900 karakter per adegan • Hook wajib detik 1–3 • Caption ringkas, sekitar lima hashtag.";
  } else if (name !== "home" && name !== "archive") {
    const names = { affiliate: "Input Produk Affiliate", verify: "Verifikasi Produk", promo: "Konsep Promosi", package: "Paket Produksi", approval: "Persetujuan Hasil", repair: "Prompt Repair", export: "Unduhan & Ekspor" };
    $("simpleTitle").textContent = names[name] || "Studio";
    $("simpleText").textContent = "Bagian ini masih dalam tahap pengembangan. Fitur akan diaktifkan bertahap.";
  }
}
function renderArchive() {
  const query = ($("searchArchive").value || "").toLowerCase();
  const items = read().filter((item) => (item.title + " " + item.category + " " + (item.notes || "")).toLowerCase().includes(query));
  $("archiveList").innerHTML = items.length ? items.map((item) => `
    <div class="record">
      <strong>${escapeHtml(item.title)}</strong>
      <small>${escapeHtml(item.category)} • ${new Date(item.date).toLocaleString("id-ID")}</small>
      <p>${escapeHtml(item.notes || "")}</p>
      <button data-view="${escapeHtml(item.id)}">Lihat</button>
      <button class="danger" data-delete="${escapeHtml(item.id)}">Hapus</button>
    </div>`).join("") : '<div class="note">Belum ada arsip. Tekan “Tambah Arsip” untuk menguji penyimpanan di perangkat ini.</div>';
}
function askDelete(id) {
  const item = read().find((entry) => entry.id === id);
  if (!item) return;
  pendingDeleteId = id;
  showModal("Konfirmasi Hapus", `
    <p>Apakah kk yakin ingin menghapus arsip ini?</p>
    <div class="note"><strong>${escapeHtml(item.title)}</strong><br>${escapeHtml(item.category)}</div>
    <p class="muted">Arsip yang dihapus tidak dapat dipulihkan dari sini.</p>
    <div class="confirm-actions">
      <button type="button" class="secondary" id="cancelDelete">Batal</button>
      <button type="button" class="danger" id="confirmDelete">Ya, Hapus</button>
    </div>`);
  $("cancelDelete").addEventListener("click", closeModal);
  $("confirmDelete").addEventListener("click", () => {
    if (pendingDeleteId === null) return;
    const idToDelete = pendingDeleteId;
    write(read().filter((entry) => entry.id !== idToDelete));
    closeModal();
    renderArchive();
    alert("Arsip berhasil dihapus.");
  });
}
function openCreate() {
  showModal("Buat Konten", `<p class="muted">Pilih kategori. Kosongkan judul agar ide baru dapat disiapkan saat integrasi AI tersedia.</p>
    <label>Kategori</label><select id="newCat">${cats.map((cat) => `<option>${cat[1]}</option>`).join("")}</select>
    <label>Judul konten (opsional)</label><input id="newTitle" placeholder="Tulis judul atau biarkan kosong">
    <div class="note">Hook wajib pada detik 1–3. Prompt maksimal 900 karakter per adegan.</div>
    <button class="primary" id="generateDemo">GENERATE</button>`);
  $("newCat").value = selectedCategory;
  $("generateDemo").onclick = () => alert("Ini masih kerangka tampilan. Fitur AI belum dihubungkan.");
}
function addArchive() {
  showModal("Tambah Arsip", `<p class="muted">Masukkan catatan konten untuk menguji penyimpanan lokal.</p>
    <label>Kategori</label><select id="arcCat">${cats.map((cat) => `<option>${cat[1]}</option>`).join("")}</select>
    <label>Judul konten atau produk</label><input id="arcTitle" placeholder="Contoh: Ide cerita Rudy">
    <label>Catatan (opsional)</label><textarea id="arcNotes" rows="3" placeholder="Catatan singkat..."></textarea>
    <button class="primary" id="saveArc">SIMPAN KE ARSIP</button>`);
  $("saveArc").onclick = () => {
    const title = $("arcTitle").value.trim();
    if (!title) { alert("Judul perlu diisi."); return; }
    const items = read();
    items.unshift({ id: Date.now().toString(), category: $("arcCat").value, title, notes: $("arcNotes").value.trim(), date: new Date().toISOString() });
    write(items);
    closeModal();
    renderArchive();
    alert("Arsip tersimpan di browser perangkat ini.");
  };
}

$("categories").innerHTML = cats.map((cat) => `<button class="cat" data-cat="${cat[1]}">${cat[0]}<div>${cat[1]}</div><small>Pilih kategori</small></button>`).join("");
$("startBtn").onclick = openCreate;
$("closeModal").onclick = closeModal;
$("addArchiveBtn").onclick = addArchive;
$("searchArchive").addEventListener("input", renderArchive);

document.addEventListener("click", (event) => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) page(pageButton.dataset.page);

  const categoryButton = event.target.closest("[data-cat]");
  if (categoryButton) {
    selectedCategory = categoryButton.dataset.cat;
    openCreate();
  }

  const deleteButton = event.target.closest("[data-delete]");
  if (deleteButton) askDelete(deleteButton.dataset.delete);

  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    const item = read().find((entry) => entry.id === viewButton.dataset.view);
    if (item) showModal("Detail Arsip", `<p><b>${escapeHtml(item.title)}</b></p><p>${escapeHtml(item.category)}</p><p>${escapeHtml(item.notes || "Tidak ada catatan.")}</p><small>${new Date(item.date).toLocaleString("id-ID")}</small>`);
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

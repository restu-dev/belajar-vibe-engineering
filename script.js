// Kunci penyimpanan di localStorage
const KUNCI_PENYIMPANAN = "todos";

// Ambil elemen-elemen yang dibutuhkan dari HTML
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const daftar = document.getElementById("todo-list");
const penghitung = document.getElementById("todo-counter");
const pesanKosong = document.getElementById("empty-state");

// Data tugas dimuat dari localStorage saat halaman dibuka
let todos = muatTodos();

// Membaca data dari localStorage dengan aman
function muatTodos() {
  try {
    const data = localStorage.getItem(KUNCI_PENYIMPANAN);
    const hasil = data ? JSON.parse(data) : [];

    // Pastikan data berupa array dan setiap tugas punya teks
    if (!Array.isArray(hasil)) {
      return [];
    }

    return hasil.filter((todo) => todo && typeof todo.text === "string");
  } catch (error) {
    console.warn("Data tugas tidak bisa dibaca. Memulai daftar kosong.", error);
    return [];
  }
}

// Menyimpan seluruh data tugas ke localStorage
function simpanTodos() {
  try {
    localStorage.setItem(KUNCI_PENYIMPANAN, JSON.stringify(todos));
  } catch (error) {
    console.warn("Tugas tidak bisa disimpan ke localStorage.", error);
  }
}

// Membuat id unik untuk setiap tugas
function buatId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

// Menampilkan semua tugas ke halaman
function renderTodos() {
  // Kosongkan daftar lama. Teks tugas tetap dimasukkan lewat textContent.
  daftar.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = "todo-item";
    item.dataset.id = todo.id;

    if (todo.done) {
      item.classList.add("done");
    }

    const label = document.createElement("label");
    label.className = "todo-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.done;
    checkbox.setAttribute(
      "aria-label",
      `Tandai "${todo.text}" sebagai ${todo.done ? "belum selesai" : "selesai"}`
    );
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const teks = document.createElement("span");
    teks.className = "todo-text";
    // Gunakan textContent agar teks dari pengguna tidak dijalankan sebagai HTML
    teks.textContent = todo.text;

    label.append(checkbox, teks);

    const tombolHapus = document.createElement("button");
    tombolHapus.type = "button";
    tombolHapus.className = "todo-delete";
    tombolHapus.textContent = "Hapus";
    tombolHapus.setAttribute("aria-label", `Hapus tugas "${todo.text}"`);
    tombolHapus.addEventListener("click", () => hapusTodo(todo.id));

    item.append(label, tombolHapus);
    daftar.appendChild(item);
  });

  perbaruiPenghitung();
}

// Memperbarui jumlah tugas dan pesan saat daftar kosong
function perbaruiPenghitung() {
  const total = todos.length;
  const selesai = todos.filter((todo) => todo.done).length;

  if (total === 0) {
    penghitung.textContent = "";
    pesanKosong.hidden = false;
    return;
  }

  penghitung.textContent = `${total} tugas, ${selesai} selesai`;
  pesanKosong.hidden = true;
}

// Menambah tugas baru
function tambahTodo(teks) {
  todos.push({
    id: buatId(),
    text: teks,
    done: false,
  });

  simpanTodos();
  renderTodos();
}

// Mengubah status selesai/belum selesai
function toggleTodo(id) {
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return;
  }

  todo.done = !todo.done;
  simpanTodos();
  renderTodos();
}

// Menghapus tugas berdasarkan id
function hapusTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  simpanTodos();
  renderTodos();
}

// Tangani form saat tombol Tambah diklik atau Enter ditekan
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const teks = input.value.trim();

  // Tolak tugas kosong atau hanya berisi spasi
  if (!teks) {
    input.focus();
    return;
  }

  tambahTodo(teks);
  form.reset();
  input.focus();
});

// Tampilkan data saat halaman pertama kali dibuka
renderTodos();

// Membuat tombol "Ke atas"
const tombol = document.createElement("button");
tombol.textContent = "↑ Ke atas";
tombol.className = "ke-atas";
tombol.style.display = "none";
document.body.appendChild(tombol);

// Tombol muncul kalau halaman digulir ke bawah
window.addEventListener("scroll", function () {
  tombol.style.display = window.scrollY > 200 ? "block" : "none";
});

// Kalau diklik, kembali ke atas
tombol.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
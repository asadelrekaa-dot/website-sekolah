const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector(".subscribe-form").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Terima kasih! Email kamu sudah kami simpan.");
  event.target.reset();
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Pesan berhasil dikirim. Kami akan segera menghubungi Anda.");
  event.target.reset();
});

const year = document.querySelector("#year");
const copyButton = document.querySelector("[data-copy]");
const copyMessage = document.querySelector(".copy-message");
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

year.textContent = new Date().getFullYear();

copyButton?.addEventListener("click", async () => {
  const email = copyButton.dataset.copy;

  try {
    await navigator.clipboard.writeText(email);
    copyMessage.textContent = "이메일 주소를 복사했습니다.";
  } catch {
    copyMessage.textContent = email;
  }
});

const setActiveNav = () => {
  const current = sections
    .slice()
    .reverse()
    .find((section) => section.getBoundingClientRect().top <= 140);

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      current && link.getAttribute("href") === `#${current.id}`,
    );
  });
};

setActiveNav();
window.addEventListener("scroll", setActiveNav, { passive: true });

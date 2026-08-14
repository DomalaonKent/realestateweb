/* ============================================================
   CONTACT PAGE SCRIPT
============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactPageForm");
  const formMsg = document.getElementById("contactFormMsg");

  if (form && formMsg) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      formMsg.classList.add("show");
      formMsg.style.color = "#1e8e3e";
      form.reset();
      setTimeout(() => formMsg.classList.remove("show"), 5000);
    });
  }

  const chatBtn = document.getElementById("chatBtn");
  if (chatBtn) {
    chatBtn.addEventListener("click", () => {
      alert("Our chat support will be with you shortly! (This is a demo button — connect it to your live chat provider.)");
    });
  }
});
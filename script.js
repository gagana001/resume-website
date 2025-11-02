document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields!");
      return;
    }
    if (!email.includes("@")) {
      alert("Please enter a valid email!");
      return;
    }

    alert("Message sent successfully!");
    form.reset();
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

  if (!form || !note) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      note.textContent = "Please fill in every field before sending.";
      note.style.color = "var(--alert-orange, #dc2626)";
      form.reportValidity();
      return;
    }

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const recipient = "rudraprasadacharya09@gmail.com";
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\nFrom: ${name}\nEmail: ${email}`
    );

    note.textContent = "Opening your email app...";
    note.style.color = "var(--volt-lime, #147d78)";
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    form.reset();
  });
});

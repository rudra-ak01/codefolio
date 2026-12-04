const WEB3FORMS_ACCESS_KEY = "0b1814d1-1b2e-4c16-aafa-de177c2a2350";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  const submitButton = form?.querySelector('button[type="submit"]');

  if (!form || !note || !submitButton) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      note.textContent = "Please fill in every field before sending.";
      note.style.color = "var(--amber, #D5851F)";
      form.reportValidity();
      return;
    }

    if (WEB3FORMS_ACCESS_KEY.startsWith("YOUR_")) {
      note.textContent = "Contact form setup is incomplete. Please try again later.";
      note.style.color = "var(--amber, #D5851F)";
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    formData.set("name", name);
    formData.set("email", email);
    formData.set("message", message);
    formData.set("access_key", WEB3FORMS_ACCESS_KEY);
    formData.set("subject", `Portfolio enquiry from ${name}`);
    formData.set("from_name", "Portfolio contact form");
    formData.set("replyto", email);

    submitButton.disabled = true;
    note.textContent = "Sending your message...";
    note.style.color = "var(--sage, #87A96B)";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Web3Forms submission failed.");
      }

      note.textContent = "Thanks! Your message has been sent.";
      form.reset();
    } catch (error) {
      console.error("Web3Forms could not send the contact form.", error);
      note.textContent = "Sorry, your message could not be sent. Please try again.";
      note.style.color = "var(--amber, #D5851F)";
    } finally {
      submitButton.disabled = false;
    }
  });
});

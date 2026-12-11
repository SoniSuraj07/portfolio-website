const orderForm = document.getElementById("orderForm");
const emailSubmitBtn = document.getElementById("emailSubmitBtn");

function getFormattedInquiry() {
  const name = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const type = document.getElementById("projectType").value;
  const details = document.getElementById("projectDetails").value.trim();

  if (!name || !email || !details) {
    return null;
  }

  return (
    `Hi Suraj, I would like to request a project quote:\n\n` +
    `*Name / Business:* ${name}\n` +
    `*Email:* ${email}\n` +
    `*Project Type:* ${type}\n` +
    `*Details:* ${details}`
  );
}

// Submit via WhatsApp
orderForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const message = getFormattedInquiry();
  if (!message) return;

  const whatsappNumber = "919560911729";
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// Submit via Email
emailSubmitBtn.addEventListener("click", function () {
  if (!orderForm.reportValidity()) return;

  const message = getFormattedInquiry();
  const type = document.getElementById("projectType").value;
  const subject = `New Freelance Inquiry: ${type}`;
  const mailtoURL = `mailto:surajsoni.0704@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  window.location.href = mailtoURL;
});
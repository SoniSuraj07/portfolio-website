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

// Subtle looping code typing animation in hero background
const codeTarget = document.getElementById("codeTypingBg");

if (codeTarget) {
  const snippet = [
    "// Initializing portfolio build...",
    "const developer = {",
    '  name: "Suraj Soni",',
    '  roles: ["Freelancer", "Devigner", "CySecEngineer"],',
    '  stack: ["HTML", "CSS", "JS", "Flutter", "Node.js", "MongoDB"],',
    '  security: ["HTTPS/SSL", "Auth Guard", "Firewall", "Backups"],',
    "};",
    "",
    "async function launchProduct(clientIdea) {",
    "  const ui = await designCleanInterface(clientIdea);",
    "  const app = await buildResponsiveApp(ui, developer.stack);",
    "  return hardenSecurity(app, { seo: true, maintenance: '1-year' });",
    "}",
    "",
    "launchProduct('your-next-big-project'); // Ready to deploy ✓",
  ].join("\n");

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced) {
    codeTarget.textContent = snippet;
  } else {
    let idx = 0;

    function typeNext() {
      codeTarget.textContent = snippet.slice(0, idx);
      idx++;

      if (idx <= snippet.length) {
        const ch = snippet[idx - 1];
        const delay = ch === "\n" ? 260 : ch === " " ? 18 : 28 + Math.random() * 35;
        setTimeout(typeNext, delay);
      } else {
        setTimeout(() => {
          idx = 0;
          typeNext();
        }, 3200);
      }
    }

    typeNext();
  }
}

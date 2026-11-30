import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "./style.css";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  navigation.classList.remove("is-open");
}
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navigation.classList.toggle("is-open", open);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-inner")) closeMenu();
});
matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#service").value = link.dataset.service;
  });
});

const form = document.querySelector("#growth-form");
const status = document.querySelector("#form-status");
const submit = document.querySelector("#submit-button");
const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;
if (endpoint) {
  submit.firstChild.textContent = "Request my growth plan ";
  document.querySelector("#form-explanation").textContent =
    "Tell us about your business so we can understand your priorities and follow up about your growth plan.";
  document.querySelector("#form-note").textContent =
    "By sending this form, you agree to be contacted about your enquiry.";
}
function validate(field) {
  const error = document.getElementById(`${field.id}-error`);
  if (!error) return true;
  let message = "";
  if (field.required && !field.value.trim())
    message = "Please fill in this field.";
  else if (field.validity.typeMismatch)
    message =
      field.type === "email"
        ? "Enter a valid email address."
        : "Enter a full website address, starting with https://.";
  error.textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
  field.setAttribute("aria-describedby", error.id);
  return !message;
}
form.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("blur", () => validate(field));
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") validate(field);
    status.textContent = "";
  });
});
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  status.textContent = "";
  const invalid = [...form.querySelectorAll("input, textarea")].filter(
    (field) => !validate(field),
  );
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  if (!endpoint) {
    const labels = {
      name: "Name",
      business: "Business",
      email: "Email",
      area: "Service area",
      service: "Interested in",
      website: "Website",
      goals: "Goals",
    };
    const brief =
      "OXECTO — GROWTH PLAN BRIEF\n\n" +
      Object.entries(data)
        .map(([key, value]) => `${labels[key]}\n${value || "Not provided"}\n`)
        .join("\n");
    const url = URL.createObjectURL(
      new Blob([brief], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "oxecto-growth-brief.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent =
      "Your growth brief is ready. Your download has started. Keep it for your next planning conversation.";
    return;
  }
  submit.disabled = true;
  submit.textContent = "Sending…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error("Submission failed");
    status.textContent =
      "Your enquiry has been received. Thank you for sharing your goals.";
    form.reset();
  } catch {
    status.textContent =
      "Your enquiry could not be sent. Your details are still here. Please try again.";
  } finally {
    submit.disabled = false;
    submit.textContent = "Request my growth plan";
  }
});

import emailjs from "@emailjs/browser";

export function sendMessage(form) {
  return emailjs.sendForm(
    "service_n9bio47",       // Service ID
    "template_v35wg1b",      // Template ID
    form,
    "chQTtwLKOOMCQP0AO"      // Public Key
  );
}

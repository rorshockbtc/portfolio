export function openContactModal(subject: string = "Full-time role") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-contact-modal", {
        detail: { subject },
      })
    );
  }
}

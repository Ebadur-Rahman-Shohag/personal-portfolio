import emailjs from "@emailjs/browser"

export type ContactMessage = {
  name: string
  email: string
  subject: string
  message: string
}

function getEmailJsConfig() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      "EmailJS is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.",
    )
  }

  return { serviceId, templateId, publicKey }
}

export async function sendContactMessage(fields: ContactMessage) {
  const { serviceId, templateId, publicKey } = getEmailJsConfig()

  await emailjs.send(
    serviceId,
    templateId,
    {
      name: fields.name,
      email: fields.email,
      subject: fields.subject || "Portfolio contact",
      message: fields.message,
    },
    { publicKey },
  )
}

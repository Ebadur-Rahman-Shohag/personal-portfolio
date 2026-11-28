export function getDemoReply(userQuery: string): string {
  const lower = userQuery.toLowerCase()

  if (
    lower.includes("technolog") ||
    lower.includes("stack") ||
    lower.includes("skill")
  ) {
    return "Ebadur primarily engineers with TypeScript, Next.js, Node.js, and PostgreSQL, augmented by Docker, AWS, and modern Python-based AI frameworks like LangChain and FastAPI."
  }

  if (
    lower.includes("experience") ||
    lower.includes("background") ||
    lower.includes("work")
  ) {
    return "Ebadur possesses hands-on experience designing distributed backend systems, microservices, and reactive user interfaces, emphasizing query performance and resilience."
  }

  if (lower.includes("project")) {
    return "Key projects include an Enterprise Workflow Platform, NeuralDoc (a high-performance RAG knowledge retrieval tool), DevPulse (telemetry collector), and CommerceEngine."
  }

  if (
    lower.includes("contact") ||
    lower.includes("hire") ||
    lower.includes("email")
  ) {
    return "You can reach Ebadur directly at contact@ebadurrahman.dev or by filling out the message form right below in the contact section!"
  }

  return "Ebadur is a dedicated Software Engineer specialized in full-stack architecture, clean codebases, and modern generative AI tools. Feel free to connect directly via the contact form!"
}

export const suggestedPrompts = [
  "What technologies does Ebadur work with?",
  "Tell me about his professional experience.",
  "What projects has he built?",
  "How can I contact him?",
] as const

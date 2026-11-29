import { useEffect, useId, useRef, useState } from "react"
import { LoaderCircle, X } from "lucide-react"

type CredentialLightboxProps = {
  src: string
  title: string
  onClose: () => void
}

export function CredentialLightbox({
  src,
  title,
  onClose,
}: CredentialLightboxProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const [imageStatus, setImageStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  )
  const [retryToken, setRetryToken] = useState(0)
  const imageSrcWithRetry =
    retryToken === 0
      ? src
      : `${src}${src.includes("?") ? "&" : "?"}retry=${retryToken}`

  useEffect(() => {
    setImageStatus("loading")
    setRetryToken(0)
  }, [src])

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/80 p-space-md"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col gap-space-sm"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-space-sm">
          <h2
            id={titleId}
            className="truncate text-body-sm font-medium text-inverse-on-surface"
          >
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-inverse-on-surface transition-colors hover:bg-inverse-on-surface/10"
            aria-label="Close credential"
          >
            <X className="size-5" />
          </button>
        </div>
        <img
          src={imageSrcWithRetry}
          alt={title}
          onLoad={() => setImageStatus("loaded")}
          onError={() => setImageStatus("error")}
          className={`max-h-[min(80vh,720px)] w-full object-contain shadow-lg ${
            imageStatus === "loaded" ? "block" : "hidden"
          }`}
        />
        {imageStatus === "loading" ? (
          <div
            className="relative flex aspect-[16/10] max-h-[min(80vh,720px)] w-full overflow-hidden rounded-xl border border-inverse-on-surface/20 bg-inverse-on-surface/5"
            role="status"
            aria-live="polite"
          >
            <div className="absolute inset-0 animate-pulse bg-inverse-on-surface/5" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-inverse-on-surface/10 to-transparent opacity-70" />
            <div className="relative z-10 m-auto flex flex-col items-center gap-space-sm text-inverse-on-surface">
              <LoaderCircle className="size-6 animate-spin" aria-hidden="true" />
              <p className="text-body-sm font-medium">Loading credential...</p>
            </div>
          </div>
        ) : null}
        {imageStatus === "error" ? (
          <div className="flex aspect-[16/10] max-h-[min(80vh,720px)] w-full flex-col items-center justify-center gap-space-sm rounded-xl border border-inverse-on-surface/20 bg-inverse-on-surface/5 p-space-md text-center text-inverse-on-surface">
            <p className="text-body-sm">
              Credential image could not be loaded. Check your connection and try
              again.
            </p>
            <button
              type="button"
              onClick={() => {
                setImageStatus("loading")
                setRetryToken((currentToken) => currentToken + 1)
              }}
              className="rounded-md border border-inverse-on-surface/40 px-space-sm py-1 text-label-mono-sm font-semibold transition-colors hover:bg-inverse-on-surface/10"
            >
              Retry
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}

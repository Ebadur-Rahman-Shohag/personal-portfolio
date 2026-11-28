import { useEffect, useId, useRef } from "react"
import { X } from "lucide-react"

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
          src={src}
          alt={title}
          className="max-h-[min(80vh,720px)] w-full rounded-xl object-contain bg-surface-container-lowest"
        />
      </div>
    </div>
  )
}

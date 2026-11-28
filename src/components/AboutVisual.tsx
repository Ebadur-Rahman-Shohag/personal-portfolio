import aboutIllustration from "@/assets/about.svg"

export function AboutVisual() {
  return (
    <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
      <img
        src={aboutIllustration}
        alt=""
        aria-hidden="true"
        className="h-auto w-full select-none"
        draggable={false}
      />
    </div>
  )
}

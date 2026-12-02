// The saffron, white and green waves from the flask in the logo, drawn full width.
export default function Wave() {
  return (
    <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path className="wave__saffron" d="M0 30 C 240 0 480 0 720 30 S 1200 60 1440 30 V120 H0 Z" />
      <path className="wave__white" d="M0 58 C 240 28 480 28 720 58 S 1200 88 1440 58 V120 H0 Z" />
      <path className="wave__green" d="M0 76 C 240 104 480 104 720 76 S 1200 48 1440 76 V120 H0 Z" />
    </svg>
  )
}

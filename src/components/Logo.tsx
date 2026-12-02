export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`logo${inverse ? ' logo--inverse' : ''}`}>
      <img src="/logo-mark.svg" alt="" width="40" height="40" />
      <span className="logo__text">
        <span className="logo__name">
          India <span className="logo__first">First</span>
        </span>
        <span className="logo__labs">Labs</span>
      </span>
    </span>
  )
}

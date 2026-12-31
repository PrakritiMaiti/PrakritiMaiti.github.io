export default function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  )
}

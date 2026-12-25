function Card({ children, className = '' }) {
  return (
    <section
      className={`mb-5 rounded-[10px] border border-line bg-surface p-5 ${className}`}
    >
      {children}
    </section>
  )
}

export default Card
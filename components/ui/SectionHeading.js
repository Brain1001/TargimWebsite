export default function SectionHeading({ children, className = '' }) {
  return (
    <h2 className={`text-4xl md:text-5xl font-bold text-white flex items-center gap-3 ${className}`}>
      <span className="text-accent-orange text-2xl">●</span>
      {children}
    </h2>
  )
}

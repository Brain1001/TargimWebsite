export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-primary-gray p-8 rounded-lg transition-all duration-300 hover:border-2 hover:border-accent-orange ${className}`}>
      {children}
    </div>
  )
}

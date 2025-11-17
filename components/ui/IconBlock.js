export default function IconBlock({ icon: Icon, title, description, className = '' }) {
  return (
    <div className={`flex items-start gap-4 ${className}`}>
      <div className="text-accent-orange flex-shrink-0">
        <Icon size={32} strokeWidth={1.5} />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        {description && <p className="text-text-gray text-sm">{description}</p>}
      </div>
    </div>
  )
}

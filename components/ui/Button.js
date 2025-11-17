export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = ''
}) {
  const baseStyles = 'px-8 py-3.5 rounded-md font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2'

  const variants = {
    primary: 'bg-accent-orange text-white hover:bg-accent-orange-dark hover:-translate-y-0.5 hover:shadow-lg',
    secondary: 'border-2 border-accent-orange text-accent-orange hover:bg-accent-orange hover:text-white',
    link: 'text-accent-orange hover:text-accent-orange-light underline-offset-4 hover:underline'
  }

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={combinedStyles}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  )
}

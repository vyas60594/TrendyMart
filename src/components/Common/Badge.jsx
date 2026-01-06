const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-black text-white',
    secondary: 'bg-gray-200 text-black',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
  }

  return (
    <span
      className={`inline-flex items-center justify-center px-2.5 py-0.5 text-xs font-medium rounded-full ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge

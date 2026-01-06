const Card = ({ children, className = '', hover = false, ...props }) => {
  const baseStyles = 'bg-white'
  const hoverStyles = hover ? 'transition-shadow hover:shadow-lg' : ''

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`} {...props}>
      {children}
    </div>
  )
}

export default Card

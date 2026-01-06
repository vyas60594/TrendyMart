const Hero = ({ title, subtitle, className = '' }) => {
  return (
    <section className={`relative bg-white py-16 md:py-24 lg:py-32 ${className}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4 md:mb-6">
            {title || 'Welcome to TrendyMart store'}
          </h1>
          {subtitle && (
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default Hero

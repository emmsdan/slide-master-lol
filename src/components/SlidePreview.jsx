export default function SlidePreview({ slide }) {
  const renderContent = () => {
    if (slide.layout === 'title') {
      return (
        <div className="flex flex-col justify-center h-full">
          <div>
            <span className="inline-block bg-primary-light text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20">
              {slide.pageNumber || 'Master Curriculum'}
            </span>
            <h1 className="text-5xl xl:text-6xl font-black text-gray-900 mb-4 leading-tight tracking-tight">
              {slide.title}
              {slide.subtitle && <span className="text-primary block"> {slide.subtitle}</span>}
            </h1>
            {slide.description && (
              <p className="text-lg text-gray-600 max-w-2xl mb-8 leading-relaxed">{slide.description}</p>
            )}
          </div>
        </div>
      )
    }

    if (slide.layout === 'two-column') {
      return (
        <div className="flex flex-col h-full">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-primary mb-2">
              {slide.title}
            </h2>
            {slide.subtitle && (
              <p className="text-lg text-gray-600">{slide.subtitle}</p>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-8 flex-grow">
            {/* Left Column */}
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {slide.leftColumn?.heading}
              </h3>
              {slide.leftColumn?.description && (
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{slide.leftColumn.description}</p>
              )}
              {slide.leftColumn?.items && slide.leftColumn.items.length > 0 && (
                <ul className="space-y-2">
                  {slide.leftColumn.items.map((item, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-600">
                      <span className="font-bold text-primary min-w-fit">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            
            {/* Right Column */}
            <div className="bg-gradient-to-br from-primary-light to-purple-50 rounded-xl p-6 border border-primary/10">
              <h4 className="text-lg font-bold text-gray-900 mb-4">{slide.rightColumn?.heading}</h4>
              <p className="text-gray-700 text-sm leading-relaxed">{slide.rightColumn?.description}</p>
            </div>
          </div>
        </div>
      )
    }

    // Single column / default
    return (
      <div className="flex flex-col h-full">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-primary mb-2">{slide.title}</h2>
          {slide.subtitle && (
            <p className="text-xl text-gray-700 font-semibold">{slide.subtitle}</p>
          )}
        </div>

        {slide.contentText && (
          <div className="text-gray-700 space-y-3 flex-grow text-base leading-relaxed">
            {slide.contentText.split('\n').map((line, idx) => {
              const trimmed = line.trim()
              if (!trimmed) return null
              const isHeading = trimmed.length < 50 && !trimmed.startsWith('•')
              return (
                <div key={idx} className={isHeading ? 'font-semibold text-gray-900 mt-4 first:mt-0' : ''}>
                  {trimmed.startsWith('•') ? (
                    <p className="flex gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span>{trimmed.substring(1).trim()}</span>
                    </p>
                  ) : (
                    <p>{trimmed}</p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  return (
    <div 
      className="relative bg-white border-l-4 border-primary w-full rounded-lg overflow-hidden shadow-xl aspect-video flex flex-col p-12 transition-all duration-300"
      style={{ backgroundColor: slide.backgroundColor || '#ffffff' }}
    >
      {/* Decorative background */}
      <div className="absolute top-0 right-0 opacity-5 text-9xl font-black pointer-events-none -mr-4 -mt-4 tracking-tight text-gray-400">
        ◆
      </div>

      {/* Watermark */}
      {slide.watermark && (
        <div className="absolute bottom-3 right-4 text-xs font-semibold text-gray-400/70 pointer-events-none uppercase tracking-wider z-20">
          {slide.watermark}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex-grow flex flex-col">
        {renderContent()}
      </div>

      {/* Footer */}
      {slide.pageNumber && (
        <div className="flex justify-between items-center text-xs text-gray-400 border-t border-gray-200 pt-4 mt-8 relative z-10">
          <span className="text-gray-500">© 2026 Presentation</span>
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">{slide.pageNumber}</span>
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import { Plus, Trash2, Copy, ChevronUp, ChevronDown, Search, Eye, FileJson, Download } from 'lucide-react'

export default function SlidesList({
  slides,
  currentIndex,
  onSelectSlide,
  onAddSlide,
  onDeleteSlide,
  onDuplicateSlide,
  onMoveSlide,
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [viewMode, setViewMode] = useState('grid') // grid or list

  // Filter slides based on search term and type
  const filteredSlides = slides.filter((slide, index) => {
    const matchesSearch = slide.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          slide.subtitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          slide.pageNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = filterType === 'all' || slide.type === filterType
    return matchesSearch && matchesType
  })

  // Get original index of filtered slide
  const getOriginalIndex = (filteredSlide) => {
    return slides.findIndex(s => s.id === filteredSlide.id)
  }

  const exportSlides = () => {
    const dataStr = JSON.stringify(slides, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `slides-${new Date().getTime()}.json`
    link.click()
  }

  const slideTypeColor = (type) => {
    switch(type) {
      case 'title': return 'bg-blue-100 text-blue-800'
      case 'section': return 'bg-green-100 text-green-800'
      case 'qa': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getThumbnailPreview = (slide) => {
    const preview = {
      title: slide.title || 'Untitled',
      subtitle: slide.subtitle,
      type: slide.type,
      layout: slide.layout
    }
    return preview
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 h-full flex flex-col">
      {/* Header with controls */}
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">Slides ({slides.length})</h3>
          <p className="text-xs text-gray-500 mt-1">Manage your presentation</p>
        </div>
        <button
          onClick={onAddSlide}
          className="inline-flex items-center gap-2 px-3 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium text-sm"
          title="Add new slide (Shift+N)"
        >
          <Plus size={16} /> New
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search slides..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Filter and View Mode */}
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Types</option>
            <option value="title">Title</option>
            <option value="content">Content</option>
            <option value="section">Section</option>
            <option value="qa">Q&A</option>
          </select>
          
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded transition-colors text-xs"
            title="Toggle view"
          >
            {viewMode === 'grid' ? 'List' : 'Grid'}
          </button>

          <button
            onClick={exportSlides}
            className="p-1 text-gray-600 hover:bg-gray-100 rounded transition-colors"
            title="Export slides as JSON"
          >
            <Download size={16} />
          </button>
        </div>
      </div>

      {/* Slides List/Grid */}
      <div className={`flex-grow overflow-y-auto max-h-[50vh] ${viewMode === 'grid' ? 'space-y-2' : 'space-y-2'}`}>
        {filteredSlides.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">No slides found</p>
            <p className="text-xs mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredSlides.map((slide, displayIndex) => {
            const originalIndex = getOriginalIndex(slide)
            const isSelected = currentIndex === originalIndex
            const preview = getThumbnailPreview(slide)

            return (
              <div
                key={slide.id}
                onClick={() => onSelectSlide(originalIndex)}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-primary bg-primary-light shadow-md'
                    : 'border-gray-200 bg-gray-50 hover:border-primary hover:bg-white'
                }`}
              >
                {/* Slide Preview Content */}
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-grow">
                      <div className="font-semibold text-sm text-gray-900 truncate">
                        {originalIndex + 1}. {preview.title}
                      </div>
                      {preview.subtitle && (
                        <div className="text-xs text-gray-600 truncate">{preview.subtitle}</div>
                      )}
                    </div>
                    {isSelected && (
                      <span className="text-xl font-bold text-primary">✓</span>
                    )}
                  </div>

                  {/* Type and Layout Badges */}
                  <div className="flex gap-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${slideTypeColor(preview.type)}`}>
                      {preview.type || 'content'}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {preview.layout}
                    </span>
                  </div>

                  {/* Preview text */}
                  {slide.contentText && (
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {slide.contentText.split('\n')[0].substring(0, 60)}...
                    </p>
                  )}
                </div>

                {/* Action Buttons (shown when selected) */}
                {isSelected && (
                  <div className="flex gap-1 mt-3 pt-3 border-t border-primary/30 flex-wrap">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onMoveSlide(originalIndex, Math.max(0, originalIndex - 1))
                      }}
                      className="flex-1 min-w-[35px] inline-flex items-center justify-center px-2 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded text-xs transition-colors disabled:opacity-50"
                      disabled={originalIndex === 0}
                      title="Move slide up"
                    >
                      <ChevronUp size={14} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onMoveSlide(originalIndex, Math.min(slides.length - 1, originalIndex + 1))
                      }}
                      className="flex-1 min-w-[35px] inline-flex items-center justify-center px-2 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded text-xs transition-colors disabled:opacity-50"
                      disabled={originalIndex === slides.length - 1}
                      title="Move slide down"
                    >
                      <ChevronDown size={14} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDuplicateSlide(originalIndex)
                      }}
                      className="flex-1 min-w-[35px] inline-flex items-center justify-center px-2 py-1 bg-green-100 hover:bg-green-200 text-green-700 rounded text-xs transition-colors"
                      title="Duplicate slide"
                    >
                      <Copy size={14} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteSlide(originalIndex)
                      }}
                      className="flex-1 min-w-[35px] inline-flex items-center justify-center px-2 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded text-xs transition-colors disabled:opacity-50"
                      disabled={slides.length <= 1}
                      title="Delete slide"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>

      {/* Footer - Quick Stats */}
      <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-xs text-gray-600">
        <div className="flex justify-between items-center">
          <span className="font-medium">Total Slides:</span>
          <span className="bg-primary text-white px-2 py-1 rounded font-semibold">{slides.length}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium">Current:</span>
          <span className="text-primary font-semibold">{currentIndex + 1}</span>
        </div>
        {searchTerm && (
          <div className="font-medium text-primary">
            {filteredSlides.length} matches found
          </div>
        )}
      </div>

      {/* Keyboard Shortcuts Tip */}
      <div className="mt-3 p-2 bg-gray-50 rounded text-xs text-gray-500 text-center">
        <p>Tip: Shift+N to add new slide</p>
      </div>
    </div>
  )
}

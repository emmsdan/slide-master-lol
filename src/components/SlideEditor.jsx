import { useState } from 'react'
import { Bold, Italic, List, Type, Palette, Image as ImageIcon, Copy, RotateCcw, File, Grid3x3, Settings, X, Layout } from 'lucide-react'

export default function SlideEditor({ slide, slideNumber, totalSlides, onChange }) {
  const [editingField, setEditingField] = useState(null)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [bgColor, setBgColor] = useState('#ffffff')

  const handleChange = (e) => {
    const updatedSlide = {
      ...slide,
      [e.target.name]: e.target.value
    }
    onChange(updatedSlide)
  }

  const handleLayoutChange = (layout) => {
    const updatedSlide = { ...slide, layout }
    onChange(updatedSlide)
  }

  const handleContentChange = (index, value) => {
    const updatedContent = [...(slide.content || [])]
    updatedContent[index] = { ...updatedContent[index], value }
    onChange({ ...slide, content: updatedContent })
  }

  const insertTextFormat = (format) => {
    const textarea = document.querySelector('textarea[name="contentText"]')
    if (!textarea) return
    
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const text = slide.contentText || ''
    const selected = text.substring(start, end)
    
    let formatted = ''
    if (format === 'bold') formatted = `**${selected || 'bold text'}**`
    else if (format === 'italic') formatted = `*${selected || 'italic text'}*`
    else if (format === 'bullet') formatted = `• ${selected || 'bullet point'}`
    
    const newText = text.substring(0, start) + formatted + text.substring(end)
    onChange({ ...slide, contentText: newText })
  }

  const addLeftColumnItem = () => {
    const updatedSlide = {
      ...slide,
      leftColumn: {
        ...slide.leftColumn,
        items: [...(slide.leftColumn?.items || []), '']
      }
    }
    onChange(updatedSlide)
  }

  const updateLeftColumnItem = (index, value) => {
    const items = [...(slide.leftColumn?.items || [])]
    items[index] = value
    const updatedSlide = {
      ...slide,
      leftColumn: { ...slide.leftColumn, items }
    }
    onChange(updatedSlide)
  }

  const removeLeftColumnItem = (index) => {
    const items = (slide.leftColumn?.items || []).filter((_, i) => i !== index)
    const updatedSlide = {
      ...slide,
      leftColumn: { ...slide.leftColumn, items }
    }
    onChange(updatedSlide)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-h-[calc(100vh-120px)] overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Edit Slide</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">{slideNumber}/{totalSlides}</span>
      </div>

      {/* Layout Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">Layout</label>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => handleLayoutChange('title')}
            className={`p-3 rounded border-2 text-sm font-medium transition-all flex flex-col items-center gap-2 ${
              slide.layout === 'title'
                ? 'border-primary bg-primary-light text-primary'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-primary'
            }`}
            title="Title slide layout"
          >
            <Type size={20} />
            Title
          </button>
          
          <button
            onClick={() => handleLayoutChange('single')}
            className={`p-3 rounded border-2 text-sm font-medium transition-all flex flex-col items-center gap-2 ${
              slide.layout === 'single'
                ? 'border-primary bg-primary-light text-primary'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-primary'
            }`}
            title="Single column layout"
          >
            <File size={20} />
            Single
          </button>
          
          <button
            onClick={() => handleLayoutChange('two-column')}
            className={`p-3 rounded border-2 text-sm font-medium transition-all flex flex-col items-center gap-2 ${
              slide.layout === 'two-column'
                ? 'border-primary bg-primary-light text-primary'
                : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-primary'
            }`}
            title="Two column layout"
          >
            <Layout size={20} />
            2-Column
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Slide Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={slide.title || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Enter slide title"
        />
      </div>

      {/* Subtitle */}
      <div className="mb-4">
        <label htmlFor="subtitle" className="block text-sm font-medium text-gray-700 mb-1">
          Subtitle / Heading
        </label>
        <input
          type="text"
          id="subtitle"
          name="subtitle"
          value={slide.subtitle || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Enter slide subtitle"
        />
      </div>

      {/* Watermark */}
      <div className="mb-4">
        <label htmlFor="watermark" className="block text-sm font-medium text-gray-700 mb-1">
          Watermark
        </label>
        <input
          type="text"
          id="watermark"
          name="watermark"
          value={slide.watermark || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Enter watermark text"
        />
      </div>

      {/* Description (for title slides) */}
      {slide.layout === 'title' && (
        <>
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={slide.description || ''}
              onChange={handleChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Enter slide description"
            />
          </div>
        </>
      )}

      {/* Content with formatting toolbar */}
      {(slide.layout === 'single' || slide.layout === 'two-column') && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
          <div className="bg-gray-50 border border-gray-300 rounded-md p-2 mb-2 flex gap-1 flex-wrap">
            <button
              onClick={() => insertTextFormat('bold')}
              title="Bold text"
              className="p-2 hover:bg-gray-200 rounded text-gray-700 transition-colors"
            >
              <Bold size={16} />
            </button>
            <button
              onClick={() => insertTextFormat('italic')}
              title="Italic text"
              className="p-2 hover:bg-gray-200 rounded text-gray-700 transition-colors"
            >
              <Italic size={16} />
            </button>
            <button
              onClick={() => insertTextFormat('bullet')}
              title="Add bullet point"
              className="p-2 hover:bg-gray-200 rounded text-gray-700 transition-colors"
            >
              <List size={16} />
            </button>
            <div className="border-l border-gray-300"></div>
            <span className="text-xs text-gray-500 px-2 py-2">Tip: Use • for bullet points</span>
          </div>
          <textarea
            name="contentText"
            value={slide.contentText || ''}
            onChange={(e) => onChange({ ...slide, contentText: e.target.value })}
            rows="5"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm resize-none font-mono"
            placeholder="Enter content (use • for bullet points)&#10;&#10;Example:&#10;• First point&#10;• Second point"
          />
        </div>
      )}

      {/* Left Column (for two-column) */}
      {slide.layout === 'two-column' && (
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Left Column</h4>
          
          <div className="mb-3">
            <label className="block text-xs font-medium text-gray-700 mb-1">Heading</label>
            <input
              type="text"
              value={slide.leftColumn?.heading || ''}
              onChange={(e) => onChange({
                ...slide,
                leftColumn: { ...slide.leftColumn, heading: e.target.value }
              })}
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Column heading"
            />
          </div>

          <div className="mb-3">
            <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={slide.leftColumn?.description || ''}
              onChange={(e) => onChange({
                ...slide,
                leftColumn: { ...slide.leftColumn, description: e.target.value }
              })}
              rows="2"
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Column description"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium text-gray-700">Items</label>
              <button
                onClick={addLeftColumnItem}
                className="text-xs px-2 py-1 bg-primary text-white rounded hover:bg-primary-dark transition-colors"
              >
                + Add Item
              </button>
            </div>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {(slide.leftColumn?.items || []).map((item, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={item || ''}
                    onChange={(e) => updateLeftColumnItem(idx, e.target.value)}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder={`Item ${idx + 1}`}
                  />
                  <button
                    onClick={() => removeLeftColumnItem(idx)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Remove item"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Right Column (for two-column) */}
      {slide.layout === 'two-column' && (
        <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-md">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Right Column</h4>
          
          <div className="mb-3">
            <label className="block text-xs font-medium text-gray-700 mb-1">Heading</label>
            <input
              type="text"
              value={slide.rightColumn?.heading || ''}
              onChange={(e) => onChange({
                ...slide,
                rightColumn: { ...slide.rightColumn, heading: e.target.value }
              })}
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Column heading"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={slide.rightColumn?.description || ''}
              onChange={(e) => onChange({
                ...slide,
                rightColumn: { ...slide.rightColumn, description: e.target.value }
              })}
              rows="3"
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Column content"
            />
          </div>
        </div>
      )}

      {/* Page Number / Tag */}
      <div className="mb-6">
        <label htmlFor="pageNumber" className="block text-sm font-medium text-gray-700 mb-1">
          Page Tag / Footer
        </label>
        <input
          type="text"
          id="pageNumber"
          name="pageNumber"
          value={slide.pageNumber || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="e.g., Slide 1, Chapter 2, Module Overview"
        />
      </div>

      {/* Advanced Options */}
      <div className="mb-4">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm font-medium text-primary hover:text-primary-dark flex items-center gap-2 transition-colors"
        >
          <Settings size={16} />
          {showAdvanced ? 'Hide' : 'Show'} Advanced Options
        </button>
      </div>

      {showAdvanced && (
        <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded-md space-y-4">
          {/* Slide Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Slide Type</label>
            <select
              value={slide.type || 'content'}
              onChange={(e) => onChange({ ...slide, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="title">Title Slide</option>
              <option value="content">Content Slide</option>
              <option value="section">Section Header</option>
              <option value="qa">Q&A Slide</option>
            </select>
          </div>

          {/* Background Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
            <div className="flex gap-2">
              <input
                type="color"
                value={slide.backgroundColor || '#ffffff'}
                onChange={(e) => onChange({ ...slide, backgroundColor: e.target.value })}
                className="h-10 w-16 rounded cursor-pointer border border-gray-300"
              />
              <input
                type="text"
                value={slide.backgroundColor || '#ffffff'}
                onChange={(e) => onChange({ ...slide, backgroundColor: e.target.value })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="#ffffff"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
            <input
              type="text"
              value={slide.tags?.join(', ') || ''}
              onChange={(e) => onChange({ 
                ...slide, 
                tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) 
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Separate multiple tags with commas"
            />
          </div>

          {/* Custom CSS Class */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Custom Class</label>
            <input
              type="text"
              value={slide.customClass || ''}
              onChange={(e) => onChange({ ...slide, customClass: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary font-mono"
              placeholder="e.g., highlight, dark-theme"
            />
          </div>
        </div>
      )}

      {/* Metadata */}
      <div className="pt-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 space-y-1">
          <p><span className="font-medium">Slide ID:</span> {slide.id}</p>
          <p><span className="font-medium">Type:</span> {slide.type || 'content'}</p>
          <p><span className="font-medium">Layout:</span> {slide.layout || 'single'}</p>
        </div>
      </div>
    </div>
  )
}

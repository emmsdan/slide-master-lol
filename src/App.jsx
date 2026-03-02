import { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { Download, Palette, Save } from 'lucide-react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import SlideEditor from './components/SlideEditor'
import SlidePreview from './components/SlidePreview'
import SlidesList from './components/SlidesList'
import { defaultSlides } from './data/defaultSlides'

export default function App() {
  const [slides, setSlides] = useState(defaultSlides)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [themeColor, setThemeColor] = useState('#9e13c0')
  const [showThemeMenu, setShowThemeMenu] = useState(false)

  const currentSlide = slides[currentSlideIndex]

  // Apply theme color to CSS variables
  useEffect(() => {
    document.documentElement.style.setProperty('--primary', themeColor)
    // Calculate light variant
    const rgbToHex = (hex) => {
      const r = parseInt(hex.slice(1, 3), 16)
      const g = parseInt(hex.slice(3, 5), 16)
      const b = parseInt(hex.slice(5, 7), 16)
      return [r, g, b]
    }
    const [r, g, b] = rgbToHex(themeColor)
    document.documentElement.style.setProperty('--primary-light', `rgba(${r}, ${g}, ${b}, 0.1)`)
  }, [themeColor])

  const presetColors = [
    { name: 'Purple', color: '#9e13c0' },
    { name: 'Blue', color: '#2563eb' },
    { name: 'Green', color: '#059669' },
    { name: 'Red', color: '#dc2626' },
    { name: 'Orange', color: '#ea580c' },
    { name: 'Teal', color: '#0d9488' }
  ]

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Shift+N: New slide
      if (e.shiftKey && e.code === 'KeyN') {
        e.preventDefault()
        addSlide()
      }
      // Arrow Left/Right: Navigate slides
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1))
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        setCurrentSlideIndex(Math.min(slides.length - 1, currentSlideIndex + 1))
      }
      // Shift+Delete: Delete slide
      if (e.shiftKey && e.code === 'Delete') {
        e.preventDefault()
        if (slides.length > 1) {
          deleteSlide(currentSlideIndex)
        }
      }
      // Ctrl/Cmd+D: Duplicate slide
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyD') {
        e.preventDefault()
        duplicateSlide(currentSlideIndex)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [currentSlideIndex, slides.length])

  const updateSlide = (index, updatedSlide) => {
    const newSlides = [...slides]
    newSlides[index] = updatedSlide
    setSlides(newSlides)
  }

  const addSlide = () => {
    const newSlide = {
      id: Date.now(),
      title: 'New Slide',
      subtitle: '',
      type: 'content',
      content: [],
      layout: 'single',
      backgroundColor: '#ffffff',
      watermark: '',
      tags: [],
    }
    setSlides([...slides, newSlide])
    setCurrentSlideIndex(slides.length)
  }

  const deleteSlide = (index) => {
    if (slides.length <= 1) return
    const newSlides = slides.filter((_, i) => i !== index)
    setSlides(newSlides)
    if (currentSlideIndex >= newSlides.length) {
      setCurrentSlideIndex(Math.max(0, newSlides.length - 1))
    }
  }

  const duplicateSlide = (index) => {
    const newSlide = { ...slides[index], id: Date.now() }
    const newSlides = [...slides.slice(0, index + 1), newSlide, ...slides.slice(index + 1)]
    setSlides(newSlides)
    setCurrentSlideIndex(index + 1)
  }

  const moveSlide = (fromIndex, toIndex) => {
    const newSlides = [...slides]
    const [movedSlide] = newSlides.splice(fromIndex, 1)
    newSlides.splice(toIndex, 0, movedSlide)
    setSlides(newSlides)
    setCurrentSlideIndex(toIndex)
  }

  const downloadPDF = async () => {
    try {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      })

      if (document.fonts?.ready) {
        await document.fonts.ready
      }

      for (let i = 0; i < slides.length; i++) {
        const slideContainer = document.createElement('div')
        slideContainer.style.position = 'fixed'
        slideContainer.style.left = '0'
        slideContainer.style.top = '0'
        slideContainer.style.width = '1280px'
        slideContainer.style.height = '720px'
        slideContainer.style.zIndex = '-9999'
        slideContainer.style.overflow = 'hidden'
        
        document.body.appendChild(slideContainer)

        const root = ReactDOM.createRoot(slideContainer)
        root.render(<SlidePreview slide={slides[i]} />)

        // Wait for React to render
        await new Promise(resolve => setTimeout(resolve, 500))

        const canvas = await html2canvas(slideContainer, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff'
        })

        root.unmount()
        document.body.removeChild(slideContainer)

        if (i > 0) {
          pdf.addPage()
        }

        const imgData = canvas.toDataURL('image/png')
        const pageWidth = pdf.internal.pageSize.getWidth()
        const pageHeight = pdf.internal.pageSize.getHeight()
        const imageAspectRatio = canvas.width / canvas.height

        let renderWidth = pageWidth
        let renderHeight = renderWidth / imageAspectRatio

        if (renderHeight > pageHeight) {
          renderHeight = pageHeight
          renderWidth = renderHeight * imageAspectRatio
        }

        const x = (pageWidth - renderWidth) / 2
        const y = (pageHeight - renderHeight) / 2

        pdf.addImage(imgData, 'PNG', x, y, renderWidth, renderHeight)
      }

      pdf.save(`presentation-${new Date().getTime()}.pdf`)
    } catch (error) {
      console.error('PDF export failed:', error)
      alert('Failed to export PDF. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-primary to-primary-light shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white">Slide Builder</h1>
              <p className="text-white/80 mt-1">Create professional presentations with real-time preview</p>
            </div>
            
            <div className="flex flex-col gap-3 items-end">
              {/* Quick Keys */}
              <div className="text-right text-white text-sm">
                <p className="font-semibold">Quick Keys:</p>
                <p className="text-white/70 text-xs">Shift+N: New | Arrow Keys: Navigate | Cmd+D: Duplicate</p>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2">
                {/* Theme Color Button */}
                <div className="relative">
                  <button
                    onClick={() => setShowThemeMenu(!showThemeMenu)}
                    className="flex items-center gap-2 px-3 py-2 bg-white/20 hover:bg-white/30 text-white rounded-md transition-colors"
                    title="Change theme color"
                  >
                    <Palette size={16} />
                    Theme
                  </button>
                  
                  {showThemeMenu && (
                    <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg p-3 z-50 min-w-max">
                      <p className="text-xs font-semibold text-gray-900 mb-2">Preset Colors:</p>
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        {presetColors.map(preset => (
                          <button
                            key={preset.color}
                            onClick={() => {
                              setThemeColor(preset.color)
                              setShowThemeMenu(false)
                            }}
                            className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 rounded text-sm transition-colors"
                          >
                            <div
                              className="w-4 h-4 rounded border border-gray-300"
                              style={{ backgroundColor: preset.color }}
                            />
                            {preset.name}
                          </button>
                        ))}
                      </div>
                      
                      <div className="border-t pt-2">
                        <p className="text-xs font-semibold text-gray-900 mb-1">Custom Color:</p>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            value={themeColor}
                            onChange={(e) => setThemeColor(e.target.value)}
                            className="w-10 h-8 rounded cursor-pointer border border-gray-300"
                          />
                          <input
                            type="text"
                            value={themeColor}
                            onChange={(e) => setThemeColor(e.target.value)}
                            className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm font-mono"
                            placeholder="#000000"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Download PDF Button */}
                <button
                  onClick={downloadPDF}
                  className="flex items-center gap-2 px-3 py-2 bg-white text-primary hover:bg-gray-100 rounded-md transition-colors font-medium text-sm"
                  title="Download presentation as PDF"
                >
                  <Download size={16} />
                  PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Slides List */}
          <div className="lg:col-span-1">
            <SlidesList
              slides={slides}
              currentIndex={currentSlideIndex}
              onSelectSlide={setCurrentSlideIndex}
              onAddSlide={addSlide}
              onDeleteSlide={deleteSlide}
              onDuplicateSlide={duplicateSlide}
              onMoveSlide={moveSlide}
            />
          </div>

          {/* Main Content - Editor and Preview */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Editor */}
              {currentSlide && (
                <div>
                  <SlideEditor
                    slide={currentSlide}
                    slideNumber={currentSlideIndex + 1}
                    totalSlides={slides.length}
                    onChange={(updatedSlide) => updateSlide(currentSlideIndex, updatedSlide)}
                  />
                </div>
              )}

              {/* Preview */}
              {currentSlide && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
                  <SlidePreview slide={currentSlide} />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

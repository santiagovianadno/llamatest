'use client'

import { ImageData } from './InfiniteGallery'

interface ImageModalProps {
  image: ImageData | null
  isOpen: boolean
  onClose: () => void
}

export default function ImageModal({ image, isOpen, onClose }: ImageModalProps) {
  if (!isOpen || !image) return null

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const handleProjectClick = () => {
    window.open(image.projectUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        className="relative bg-white rounded-lg shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold z-10 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md"
          aria-label="Cerrar"
        >
          ×
        </button>

        {/* Image */}
        <div className="w-full h-64 md:h-96 bg-gray-200 overflow-hidden rounded-t-lg">
          <img
            src={image.src}
            alt={image.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{image.title}</h2>
          
          <div className="space-y-3 mb-6">
            <div>
              <span className="text-sm font-semibold text-gray-600">Autor:</span>
              <p className="text-lg text-gray-900">{image.author}</p>
            </div>
            
            <div>
              <span className="text-sm font-semibold text-gray-600">Año:</span>
              <p className="text-lg text-gray-900">{image.year}</p>
            </div>
            
            <div>
              <span className="text-sm font-semibold text-gray-600">Área de Diseño:</span>
              <p className="text-lg text-gray-900">{image.designArea}</p>
            </div>
            
            <div>
              <span className="text-sm font-semibold text-gray-600">Palabras Clave:</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {image.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleProjectClick}
            className="w-full bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Abrir proyecto
          </button>
        </div>
      </div>
    </div>
  )
}


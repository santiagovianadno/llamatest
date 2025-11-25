'use client'

import { useState } from 'react'
import InfiniteGallery from './components/InfiniteGallery'
import Header from './components/Header'
import ImageModal from './components/ImageModal'
import { images, ImageData } from './components/InfiniteGallery'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleImageClick = (image: ImageData) => {
    setSelectedImage(image)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedImage(null)
  }

  return (
    <>
      <Header 
        images={images} 
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />
      <InfiniteGallery 
        searchQuery={searchQuery}
        onImageClick={handleImageClick}
      />
      <ImageModal
        image={selectedImage}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  )
}

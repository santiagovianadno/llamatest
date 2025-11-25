'use client'

import { useState, useRef, useEffect } from 'react'

interface ImageData {
  src: string
  keywords: string[]
}

interface HeaderProps {
  images: ImageData[]
  onSearch: (query: string) => void
  searchQuery: string
}

export default function Header({ images, onSearch, searchQuery }: HeaderProps) {
  const [inputValue, setInputValue] = useState(searchQuery)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  // Get all unique keywords from images
  const allKeywords = Array.from(
    new Set(images.flatMap(img => img.keywords))
  ).sort()

  useEffect(() => {
    setInputValue(searchQuery)
  }, [searchQuery])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    onSearch(value)

    if (value.trim()) {
      // Filter suggestions based on input
      const filtered = allKeywords.filter(keyword =>
        keyword.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filtered.slice(0, 8)) // Show max 8 suggestions
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (keyword: string) => {
    setInputValue(keyword)
    onSearch(keyword)
    setShowSuggestions(false)
  }

  const handleFocus = () => {
    if (inputValue.trim()) {
      const filtered = allKeywords.filter(keyword =>
        keyword.toLowerCase().includes(inputValue.toLowerCase())
      )
      setSuggestions(filtered.slice(0, 8))
      setShowSuggestions(true)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-black/80 backdrop-blur-sm pointer-events-auto">
      <h1 className="text-2xl font-bold text-white pointer-events-none">Referencioteca</h1>
      
      <div ref={searchRef} className="relative w-full max-w-md pointer-events-auto">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder="Buscar imágenes por palabras clave..."
          className="w-full px-4 py-2 pr-10 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-colors cursor-text"
        />
        
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-black/95 backdrop-blur-sm border border-white/20 rounded-lg overflow-hidden shadow-lg max-h-64 overflow-y-auto z-50">
            {suggestions.map((keyword, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(keyword)}
                className="w-full px-4 py-2 text-left text-white hover:bg-white/10 transition-colors text-sm cursor-pointer"
              >
                {keyword}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}


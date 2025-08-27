'use client'

import { useState } from 'react'
import DetailedJapanMap from './components/DetailedJapanMap'
import PrefectureInfo from './components/PrefectureInfo'
import { prefecturesData } from './prefectures-data'

export default function Home() {
  const [selectedPrefecture, setSelectedPrefecture] = useState<number | null>(null)
  const [hoveredPrefecture, setHoveredPrefecture] = useState<number | null>(null)
  const [showExploded, setShowExploded] = useState(false)

  const handlePrefectureClick = (id: number) => {
    setSelectedPrefecture(id)
  }

  const selectedPrefectureData = selectedPrefecture 
    ? prefecturesData.find(p => p.id === selectedPrefecture) || null
    : null

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="text-center mb-6 md:mb-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold hand-drawn mb-2 md:mb-4">
          にっぽんぺでぃあ
        </h1>
        <p className="text-base md:text-lg text-gray-600 hand-drawn px-4">
          日本の都道府県を手描き風に紹介します
        </p>
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-4 md:gap-8">
          <div className="order-2 lg:order-1">
            <div className="paper-texture p-4 md:p-6 lg:p-8 rounded-lg hand-drawn-border">
              <PrefectureInfo prefecture={selectedPrefectureData} />
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="paper-texture p-3 md:p-4 rounded-lg hand-drawn-border">
              <div className="mb-3 md:mb-4 text-center">
                <button 
                  className="hand-drawn-button text-sm md:text-base"
                  onClick={() => setShowExploded(!showExploded)}
                >
                  {showExploded ? '地図を戻す' : '地図を分解'}
                </button>
              </div>
              <div className="aspect-square max-h-[500px] md:max-h-[600px] mx-auto">
                <DetailedJapanMap 
                  selectedPrefecture={selectedPrefecture}
                  onPrefectureClick={handlePrefectureClick}
                  hoveredPrefecture={hoveredPrefecture}
                  onPrefectureHover={setHoveredPrefecture}
                  exploded={showExploded}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center mt-16 text-sm text-gray-600">
        <p className="hand-drawn">
          Inspired by Bicyclopedia • Made with ♥ in Japan
        </p>
      </footer>
    </div>
  )
}

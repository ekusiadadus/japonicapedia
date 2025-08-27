'use client'

import React from 'react'

interface JapanMapProps {
  selectedPrefecture: number | null
  onPrefectureClick: (id: number) => void
  hoveredPrefecture: number | null
  onPrefectureHover: (id: number | null) => void
}

export default function JapanMap({ 
  selectedPrefecture, 
  onPrefectureClick,
  hoveredPrefecture,
  onPrefectureHover 
}: JapanMapProps) {
  const handleClick = (id: number) => {
    onPrefectureClick(id)
  }

  const getPrefectureStyle = (id: number) => {
    const baseStyle = {
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      stroke: '#333',
      strokeWidth: 1,
      fill: '#f0f0f0'
    }

    if (selectedPrefecture === id) {
      return { ...baseStyle, fill: '#ff6b6b', strokeWidth: 2 }
    }
    
    if (hoveredPrefecture === id) {
      return { ...baseStyle, fill: '#ffd93d', strokeWidth: 1.5 }
    }

    return baseStyle
  }

  return (
    <svg 
      viewBox="0 0 800 800" 
      className="w-full h-full"
      style={{ filter: 'url(#roughPaper)' }}
    >
      <defs>
        <filter id="roughPaper">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" result="noise" seed="1" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
        </filter>
      </defs>

      {/* 北海道 */}
      <path
        d="M 400 50 Q 500 30 550 70 Q 580 120 550 180 Q 500 220 450 200 Q 380 190 350 150 Q 340 100 380 60 Z"
        style={getPrefectureStyle(1)}
        onClick={() => handleClick(1)}
        onMouseEnter={() => onPrefectureHover(1)}
        onMouseLeave={() => onPrefectureHover(null)}
      />

      {/* 本州（簡略化） */}
      <g>
        {/* 東北地方 */}
        <path
          d="M 450 220 L 460 280 L 440 320 L 420 300 L 430 260 Z"
          style={getPrefectureStyle(2)}
          onClick={() => handleClick(2)}
          onMouseEnter={() => onPrefectureHover(2)}
          onMouseLeave={() => onPrefectureHover(null)}
        />
        
        {/* 関東地方 */}
        <path
          d="M 440 320 L 450 380 L 420 420 L 400 400 L 410 350 Z"
          style={getPrefectureStyle(13)}
          onClick={() => handleClick(13)}
          onMouseEnter={() => onPrefectureHover(13)}
          onMouseLeave={() => onPrefectureHover(null)}
        />
        
        {/* 中部地方 */}
        <path
          d="M 380 350 L 390 410 L 360 450 L 340 430 L 350 380 Z"
          style={getPrefectureStyle(20)}
          onClick={() => handleClick(20)}
          onMouseEnter={() => onPrefectureHover(20)}
          onMouseLeave={() => onPrefectureHover(null)}
        />
        
        {/* 近畿地方 */}
        <path
          d="M 340 430 L 350 490 L 320 530 L 300 510 L 310 460 Z"
          style={getPrefectureStyle(26)}
          onClick={() => handleClick(26)}
          onMouseEnter={() => onPrefectureHover(26)}
          onMouseLeave={() => onPrefectureHover(null)}
        />
        
        {/* 中国地方 */}
        <path
          d="M 280 470 L 290 530 L 260 570 L 240 550 L 250 500 Z"
          style={getPrefectureStyle(34)}
          onClick={() => handleClick(34)}
          onMouseEnter={() => onPrefectureHover(34)}
          onMouseLeave={() => onPrefectureHover(null)}
        />
      </g>

      {/* 四国 */}
      <path
        d="M 320 570 Q 360 560 380 590 Q 370 620 340 630 Q 310 620 300 590 Q 310 570 320 570 Z"
        style={getPrefectureStyle(37)}
        onClick={() => handleClick(37)}
        onMouseEnter={() => onPrefectureHover(37)}
        onMouseLeave={() => onPrefectureHover(null)}
      />

      {/* 九州 */}
      <path
        d="M 240 600 Q 280 590 300 620 Q 290 680 260 700 Q 220 690 200 650 Q 210 610 240 600 Z"
        style={getPrefectureStyle(40)}
        onClick={() => handleClick(40)}
        onMouseEnter={() => onPrefectureHover(40)}
        onMouseLeave={() => onPrefectureHover(null)}
      />

      {/* 沖縄 */}
      <circle
        cx="150"
        cy="730"
        r="20"
        style={getPrefectureStyle(47)}
        onClick={() => handleClick(47)}
        onMouseEnter={() => onPrefectureHover(47)}
        onMouseLeave={() => onPrefectureHover(null)}
      />
    </svg>
  )
}
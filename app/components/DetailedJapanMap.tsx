'use client'

import React from 'react'
import { prefecturesData } from '../prefectures-data'

interface DetailedJapanMapProps {
  selectedPrefecture: number | null
  onPrefectureClick: (id: number) => void
  hoveredPrefecture: number | null
  onPrefectureHover: (id: number | null) => void
  exploded: boolean
}

interface PrefecturePathData {
  id: number
  d: string
  transform?: string
  explodedTransform?: string
}

export default function DetailedJapanMap({ 
  selectedPrefecture, 
  onPrefectureClick,
  hoveredPrefecture,
  onPrefectureHover,
  exploded
}: DetailedJapanMapProps) {

  const getPrefectureStyle = (id: number) => {
    const prefecture = prefecturesData.find(p => p.id === id)
    const baseStyle = {
      cursor: 'pointer',
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      stroke: '#333',
      strokeWidth: 1.5,
      strokeLinejoin: 'round' as const,
      strokeLinecap: 'round' as const,
      fill: prefecture?.color || '#f5f5f5',
      opacity: 0.8
    }

    if (selectedPrefecture === id) {
      return { 
        ...baseStyle, 
        fill: '#ff6b6b', 
        strokeWidth: 3,
        opacity: 1,
        filter: 'drop-shadow(4px 4px 8px rgba(0,0,0,0.2))'
      }
    }
    
    if (hoveredPrefecture === id) {
      return { 
        ...baseStyle, 
        strokeWidth: 2.5,
        opacity: 1,
        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.15))'
      }
    }

    return baseStyle
  }

  const prefecturePaths: PrefecturePathData[] = [
    // 北海道
    { 
      id: 1, 
      d: "M 400 30 Q 480 20 530 50 Q 560 90 550 140 Q 530 180 480 190 Q 420 185 380 160 Q 350 120 360 70 Q 380 40 400 30 Z",
      explodedTransform: "translate(-50, -50)"
    },
    // 青森
    { 
      id: 2, 
      d: "M 450 200 L 460 230 L 455 260 L 430 265 L 420 240 L 435 210 Z",
      explodedTransform: "translate(-30, -20)"
    },
    // 岩手
    { 
      id: 3, 
      d: "M 460 230 L 475 260 L 470 290 L 445 295 L 435 270 L 450 240 Z",
      explodedTransform: "translate(-20, -15)"
    },
    // 宮城
    { 
      id: 4, 
      d: "M 445 270 L 460 300 L 455 330 L 430 335 L 420 310 L 435 280 Z",
      explodedTransform: "translate(-25, -10)"
    },
    // 秋田
    { 
      id: 5, 
      d: "M 420 240 L 430 270 L 425 300 L 400 305 L 390 280 L 405 250 Z",
      explodedTransform: "translate(-40, -15)"
    },
    // 山形
    { 
      id: 6, 
      d: "M 420 280 L 435 310 L 430 340 L 405 345 L 395 320 L 410 290 Z",
      explodedTransform: "translate(-35, -5)"
    },
    // 福島
    { 
      id: 7, 
      d: "M 430 310 L 445 340 L 440 370 L 415 375 L 405 350 L 420 320 Z",
      explodedTransform: "translate(-20, 0)"
    },
    // 茨城
    { 
      id: 8, 
      d: "M 445 360 L 455 385 L 450 410 L 430 415 L 420 390 L 435 365 Z",
      explodedTransform: "translate(-10, 5)"
    },
    // 栃木
    { 
      id: 9, 
      d: "M 420 350 L 430 375 L 425 400 L 405 405 L 395 380 L 410 355 Z",
      explodedTransform: "translate(-25, 5)"
    },
    // 群馬
    { 
      id: 10, 
      d: "M 395 340 L 405 365 L 400 390 L 380 395 L 370 370 L 385 345 Z",
      explodedTransform: "translate(-40, 0)"
    },
    // 埼玉
    { 
      id: 11, 
      d: "M 410 380 L 420 405 L 415 430 L 395 435 L 385 410 L 400 385 Z",
      explodedTransform: "translate(-20, 10)"
    },
    // 千葉
    { 
      id: 12, 
      d: "M 450 390 L 465 420 L 460 450 L 440 455 L 430 425 L 445 395 Z",
      explodedTransform: "translate(0, 10)"
    },
    // 東京
    { 
      id: 13, 
      d: "M 420 410 L 430 425 L 425 440 L 410 443 L 400 428 L 415 413 Z",
      explodedTransform: "translate(-10, 15)"
    },
    // 神奈川
    { 
      id: 14, 
      d: "M 415 430 L 425 445 L 420 460 L 405 463 L 395 448 L 410 433 Z",
      explodedTransform: "translate(-15, 20)"
    },
    // 新潟
    { 
      id: 15, 
      d: "M 385 320 L 395 350 L 390 380 L 370 385 L 360 360 L 375 330 Z",
      explodedTransform: "translate(-50, -5)"
    },
    // 長野
    { 
      id: 20, 
      d: "M 370 360 L 380 390 L 375 420 L 355 425 L 345 400 L 360 370 Z",
      explodedTransform: "translate(-45, 5)"
    },
    // 静岡
    { 
      id: 22, 
      d: "M 395 440 L 410 465 L 405 490 L 385 495 L 375 470 L 390 445 Z",
      explodedTransform: "translate(-20, 25)"
    },
    // 愛知
    { 
      id: 23, 
      d: "M 365 440 L 375 465 L 370 490 L 350 495 L 340 470 L 355 445 Z",
      explodedTransform: "translate(-35, 25)"
    },
    // 京都
    { 
      id: 26, 
      d: "M 340 430 L 350 455 L 345 480 L 325 485 L 315 460 L 330 435 Z",
      explodedTransform: "translate(-50, 20)"
    },
    // 大阪
    { 
      id: 27, 
      d: "M 325 460 L 335 485 L 330 510 L 310 515 L 300 490 L 315 465 Z",
      explodedTransform: "translate(-55, 30)"
    },
    // 兵庫
    { 
      id: 28, 
      d: "M 300 450 L 310 475 L 305 500 L 285 505 L 275 480 L 290 455 Z",
      explodedTransform: "translate(-65, 25)"
    },
    // 広島
    { 
      id: 34, 
      d: "M 250 480 L 260 505 L 255 530 L 235 535 L 225 510 L 240 485 Z",
      explodedTransform: "translate(-80, 35)"
    },
    // 香川
    { 
      id: 37, 
      d: "M 320 530 L 340 525 L 345 545 L 330 550 L 315 545 L 318 533 Z",
      explodedTransform: "translate(-40, 50)"
    },
    // 愛媛
    { 
      id: 38, 
      d: "M 295 540 L 310 535 L 315 555 L 300 560 L 285 555 L 290 543 Z",
      explodedTransform: "translate(-55, 55)"
    },
    // 高知
    { 
      id: 39, 
      d: "M 305 555 L 325 550 L 330 570 L 315 575 L 295 570 L 300 558 Z",
      explodedTransform: "translate(-45, 60)"
    },
    // 福岡
    { 
      id: 40, 
      d: "M 220 550 L 235 545 L 240 570 L 225 575 L 210 570 L 215 553 Z",
      explodedTransform: "translate(-85, 55)"
    },
    // 熊本
    { 
      id: 43, 
      d: "M 215 580 L 230 575 L 235 600 L 220 605 L 205 600 L 210 583 Z",
      explodedTransform: "translate(-85, 65)"
    },
    // 鹿児島
    { 
      id: 46, 
      d: "M 205 610 L 220 605 L 225 630 L 210 635 L 195 630 L 200 613 Z",
      explodedTransform: "translate(-90, 75)"
    },
    // 沖縄
    { 
      id: 47, 
      d: "M 140 690 Q 160 688 165 705 Q 162 720 145 722 Q 128 720 125 705 Q 128 692 140 690 Z",
      explodedTransform: "translate(-100, 100)"
    }
  ]

  return (
    <svg 
      viewBox="0 0 600 800" 
      className="w-full h-full"
      style={{ filter: 'url(#handDrawnEffect)' }}
    >
      <defs>
        <filter id="handDrawnEffect">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" result="noise" seed="5" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" />
          <feGaussianBlur stdDeviation="0.3" />
        </filter>
        <pattern id="paperTexture" patternUnits="userSpaceOnUse" width="100" height="100">
          <rect width="100" height="100" fill="#faf8f5" />
          <circle cx="20" cy="20" r="1" fill="#eee8e0" opacity="0.5" />
          <circle cx="80" cy="60" r="1.5" fill="#eee8e0" opacity="0.3" />
          <circle cx="50" cy="90" r="1" fill="#eee8e0" opacity="0.4" />
        </pattern>
      </defs>

      <rect width="600" height="800" fill="url(#paperTexture)" />

      <g>
        {prefecturePaths.map((prefecture) => (
          <g
            key={prefecture.id}
            transform={exploded ? prefecture.explodedTransform : prefecture.transform}
          >
            <path
              d={prefecture.d}
              style={getPrefectureStyle(prefecture.id)}
              onClick={() => onPrefectureClick(prefecture.id)}
              onMouseEnter={() => onPrefectureHover(prefecture.id)}
              onMouseLeave={() => onPrefectureHover(null)}
            />
          </g>
        ))}
      </g>

      {/* 地方ラベル（分解時は非表示） */}
      {!exploded && (
        <g className="pointer-events-none">
          <text x="450" y="110" className="text-xs fill-gray-600 hand-drawn">北海道</text>
          <text x="430" y="280" className="text-xs fill-gray-600 hand-drawn">東北</text>
          <text x="420" y="410" className="text-xs fill-gray-600 hand-drawn">関東</text>
          <text x="360" y="410" className="text-xs fill-gray-600 hand-drawn">中部</text>
          <text x="310" y="480" className="text-xs fill-gray-600 hand-drawn">近畿</text>
          <text x="240" y="510" className="text-xs fill-gray-600 hand-drawn">中国</text>
          <text x="310" y="560" className="text-xs fill-gray-600 hand-drawn">四国</text>
          <text x="210" y="590" className="text-xs fill-gray-600 hand-drawn">九州</text>
          <text x="130" y="720" className="text-xs fill-gray-600 hand-drawn">沖縄</text>
        </g>
      )}
    </svg>
  )
}
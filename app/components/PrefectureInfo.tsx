'use client'

import React from 'react'
import { Prefecture } from '../prefectures-data'

interface PrefectureInfoProps {
  prefecture: Prefecture | null
}

export default function PrefectureInfo({ prefecture }: PrefectureInfoProps) {
  if (!prefecture) {
    return (
      <div className="text-center">
        <h2 className="text-xl md:text-2xl font-bold mb-2 md:mb-4 hand-drawn">日本の都道府県を選んでください</h2>
        <p className="text-sm md:text-base text-gray-600">地図上の都道府県をクリックすると詳細が表示されます</p>
      </div>
    )
  }

  return (
    <div className="space-y-3 md:space-y-4">
      <div className="border-b-2 border-gray-300 pb-3 md:pb-4">
        <h2 className="text-2xl md:text-3xl font-bold hand-drawn" style={{ color: prefecture.color }}>
          {prefecture.name}
        </h2>
        <p className="text-xs md:text-sm text-gray-600 mt-1">{prefecture.nameEn}</p>
      </div>
      
      <div className="space-y-2 md:space-y-3 text-sm md:text-base">
        <div>
          <span className="font-bold">地方:</span> {prefecture.region}
        </div>
        <div>
          <span className="font-bold">県庁所在地:</span> {prefecture.capital}
        </div>
        <div>
          <span className="font-bold">特徴:</span> {prefecture.feature}
        </div>
        <div className="mt-3 md:mt-4 p-3 md:p-4 bg-gray-50 rounded-lg hand-drawn-border">
          <p className="text-xs md:text-sm leading-relaxed">{prefecture.description}</p>
        </div>
      </div>
    </div>
  )
}
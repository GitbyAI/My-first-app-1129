'use client'

import { useState } from 'react'
import db from '../lib/instantdb'
import MemeCard from './MemeCard'

function MemeGallery() {
  const [sortBy, setSortBy] = useState('newest') // 'newest' | 'popular'
  
  // 查询所有表情包
  const { isLoading, error, data } = db.useQuery({
    memes: {}
  })

  if (isLoading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⚠️</div>
        <p className="empty-state-text">加载失败</p>
        <p className="empty-state-hint">{error.message}</p>
      </div>
    )
  }

  const memes = data?.memes || []
  
  // 排序
  const sortedMemes = [...memes].sort((a, b) => {
    if (sortBy === 'newest') {
      return (b.createdAt || 0) - (a.createdAt || 0)
    } else {
      return (b.upvotes || 0) - (a.upvotes || 0)
    }
  })

  if (sortedMemes.length === 0) {
    return (
      <div className="gallery-container">
        <div className="empty-state">
          <div className="empty-state-icon">🎨</div>
          <p className="empty-state-text">还没有表情包</p>
          <p className="empty-state-hint">成为第一个发布表情包的人吧！</p>
        </div>
      </div>
    )
  }

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h2 className="gallery-title">表情包画廊</h2>
        <div className="sort-buttons">
          <button
            className={`sort-btn ${sortBy === 'newest' ? 'active' : ''}`}
            onClick={() => setSortBy('newest')}
          >
            🕐 最新
          </button>
          <button
            className={`sort-btn ${sortBy === 'popular' ? 'active' : ''}`}
            onClick={() => setSortBy('popular')}
          >
            🔥 最热
          </button>
        </div>
      </div>
      
      <div className="gallery-grid">
        {sortedMemes.map((meme) => (
          <MemeCard key={meme.id} meme={meme} />
        ))}
      </div>
    </div>
  )
}

export default MemeGallery


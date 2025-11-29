'use client'

import { useState } from 'react'
import { id } from '@instantdb/react'
import db from '../lib/instantdb'

function PublishDialog({ imageDataUrl, onClose, onPublished }) {
  const [title, setTitle] = useState('')
  const [isPublishing, setIsPublishing] = useState(false)

  const handlePublish = async () => {
    if (!imageDataUrl) return
    
    setIsPublishing(true)
    
    try {
      // 创建新的 meme 记录
      const memeId = id()
      
      await db.transact([
        db.tx.memes[memeId].update({
          imageData: imageDataUrl,
          title: title || '无标题表情包',
          createdAt: Date.now(),
          upvotes: 0,
        })
      ])
      
      onPublished()
      onClose()
    } catch (error) {
      console.error('发布失败:', error)
      alert('发布失败，请重试')
    } finally {
      setIsPublishing(false)
    }
  }

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h2 className="dialog-title">发布表情包</h2>
        
        {imageDataUrl && (
          <img 
            src={imageDataUrl} 
            alt="预览" 
            className="dialog-preview"
          />
        )}
        
        <input
          type="text"
          className="dialog-input"
          placeholder="给你的表情包起个名字（可选）"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={50}
        />
        
        <div className="dialog-buttons">
          <button 
            className="dialog-btn dialog-btn-cancel"
            onClick={onClose}
            disabled={isPublishing}
          >
            取消
          </button>
          <button 
            className="dialog-btn dialog-btn-publish"
            onClick={handlePublish}
            disabled={isPublishing || !imageDataUrl}
          >
            {isPublishing ? '发布中...' : '🚀 发布'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default PublishDialog


'use client'

import { useState, useEffect } from 'react'
import db from '../lib/instantdb'

function UpvoteButton({ memeId, currentUpvotes }) {
  const [hasUpvoted, setHasUpvoted] = useState(false)

  // 检查本地存储中是否已点赞
  useEffect(() => {
    const upvotedMemes = JSON.parse(localStorage.getItem('upvotedMemes') || '[]')
    setHasUpvoted(upvotedMemes.includes(memeId))
  }, [memeId])

  const handleUpvote = async () => {
    if (hasUpvoted) return

    try {
      // 更新点赞数
      await db.transact([
        db.tx.memes[memeId].update({
          upvotes: currentUpvotes + 1,
        })
      ])

      // 保存到本地存储
      const upvotedMemes = JSON.parse(localStorage.getItem('upvotedMemes') || '[]')
      upvotedMemes.push(memeId)
      localStorage.setItem('upvotedMemes', JSON.stringify(upvotedMemes))
      setHasUpvoted(true)
    } catch (error) {
      console.error('点赞失败:', error)
    }
  }

  return (
    <button
      className={`upvote-btn ${hasUpvoted ? 'upvoted' : ''}`}
      onClick={handleUpvote}
      disabled={hasUpvoted}
    >
      <span className="upvote-icon">{hasUpvoted ? '❤️' : '🤍'}</span>
      <span>{currentUpvotes}</span>
    </button>
  )
}

export default UpvoteButton


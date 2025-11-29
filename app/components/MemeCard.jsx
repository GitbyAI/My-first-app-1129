'use client'

import UpvoteButton from './UpvoteButton'

function MemeCard({ meme }) {
  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="meme-card">
      <img 
        src={meme.imageData} 
        alt={meme.title || '表情包'} 
        className="meme-card-image"
      />
      <div className="meme-card-content">
        <h3 className="meme-card-title">{meme.title || '无标题'}</h3>
        <div className="meme-card-meta">
          <span>{formatDate(meme.createdAt)}</span>
          <UpvoteButton memeId={meme.id} currentUpvotes={meme.upvotes || 0} />
        </div>
      </div>
    </div>
  )
}

export default MemeCard


'use client'

function Navigation({ currentView, onViewChange }) {
  return (
    <nav className="nav-bar">
      <button
        className={`nav-btn ${currentView === 'create' ? 'active' : ''}`}
        onClick={() => onViewChange('create')}
      >
        🎨 创建表情包
      </button>
      <button
        className={`nav-btn ${currentView === 'gallery' ? 'active' : ''}`}
        onClick={() => onViewChange('gallery')}
      >
        🖼️ 表情包画廊
      </button>
    </nav>
  )
}

export default Navigation


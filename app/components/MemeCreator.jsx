'use client'

import { useState, useRef, useCallback } from 'react'
import ImageUpload from './ImageUpload'
import TemplateSelector from './TemplateSelector'
import TextEditor from './TextEditor'
import MemeCanvas from './MemeCanvas'
import PublishDialog from './PublishDialog'

function MemeCreator() {
  const [image, setImage] = useState(null)
  const [texts, setTexts] = useState([
    { id: 1, content: '上方文字', fontSize: 48, x: 250, y: 30 },
    { id: 2, content: '下方文字', fontSize: 48, x: 250, y: 350 }
  ])
  const [showPublishDialog, setShowPublishDialog] = useState(false)
  const [imageDataUrl, setImageDataUrl] = useState(null)
  const canvasRef = useRef(null)
  const nextIdRef = useRef(3)

  const handleImageSelect = useCallback((img) => {
    setImage(img)
    // 重置文字位置到新图片的合适位置
    const scale = Math.min(800 / img.width, 1)
    const canvasWidth = img.width * scale
    const canvasHeight = img.height * scale
    
    setTexts(prev => prev.map((text, index) => ({
      ...text,
      x: canvasWidth / 2,
      y: index === 0 ? 30 : canvasHeight - 80
    })))
  }, [])

  const handleTextChange = useCallback((id, changes) => {
    setTexts(prev => prev.map(text => 
      text.id === id ? { ...text, ...changes } : text
    ))
  }, [])

  const handleTextPositionChange = useCallback((id, position) => {
    setTexts(prev => prev.map(text => 
      text.id === id ? { ...text, ...position } : text
    ))
  }, [])

  const handleAddText = useCallback(() => {
    const canvas = canvasRef.current
    const centerX = canvas ? canvas.width / 2 : 250
    const centerY = canvas ? canvas.height / 2 : 200
    
    setTexts(prev => [...prev, {
      id: nextIdRef.current++,
      content: '新文字',
      fontSize: 48,
      x: centerX,
      y: centerY
    }])
  }, [])

  const handleRemoveText = useCallback((id) => {
    setTexts(prev => prev.filter(text => text.id !== id))
  }, [])

  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // 创建下载链接
    const link = document.createElement('a')
    link.download = `meme-${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }, [])

  const handlePublish = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // 获取图片数据
    const dataUrl = canvas.toDataURL('image/png')
    setImageDataUrl(dataUrl)
    setShowPublishDialog(true)
  }, [])

  const handleReset = useCallback(() => {
    setImage(null)
    setTexts([
      { id: 1, content: '上方文字', fontSize: 48, x: 250, y: 30 },
      { id: 2, content: '下方文字', fontSize: 48, x: 250, y: 350 }
    ])
    nextIdRef.current = 3
  }, [])

  return (
    <>
      <header className="app-header">
        <h1>🎨 表情包生成器</h1>
        <p className="subtitle">上传图片，添加文字，创建你的专属表情包！</p>
      </header>

      <main className="app-main">
        <div className="workspace">
          <div className="canvas-section">
            <MemeCanvas
              image={image}
              texts={texts}
              onTextPositionChange={handleTextPositionChange}
              canvasRef={canvasRef}
            />
            
            <div className="action-buttons">
              <button 
                className="publish-btn"
                onClick={handlePublish}
                disabled={!image}
              >
                🚀 发布到画廊
              </button>
              <button 
                className="download-btn"
                onClick={handleDownload}
                disabled={!image}
              >
                📥 下载
              </button>
              <button 
                className="reset-btn"
                onClick={handleReset}
              >
                🔄 重新开始
              </button>
            </div>
          </div>

          <div className="controls-section">
            {!image ? (
              <>
                <TemplateSelector onTemplateSelect={handleImageSelect} />
                <div className="divider">
                  <span>或者</span>
                </div>
                <ImageUpload onImageSelect={handleImageSelect} />
              </>
            ) : (
              <div className="image-controls">
                <button className="change-image-btn" onClick={() => setImage(null)}>
                  🖼️ 更换图片
                </button>
              </div>
            )}
            
            <TextEditor
              texts={texts}
              onTextChange={handleTextChange}
              onAddText={handleAddText}
              onRemoveText={handleRemoveText}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>拖拽画布上的文字可调整位置 | 使用滑块调整文字大小</p>
      </footer>

      {showPublishDialog && (
        <PublishDialog
          imageDataUrl={imageDataUrl}
          onClose={() => setShowPublishDialog(false)}
          onPublished={() => {
            alert('发布成功！🎉')
          }}
        />
      )}
    </>
  )
}

export default MemeCreator


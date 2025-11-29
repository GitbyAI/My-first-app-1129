'use client'

import { useRef, useEffect, useState, useCallback } from 'react'

function MemeCanvas({ image, texts, onTextPositionChange, canvasRef }) {
  const containerRef = useRef(null)
  const [canvasSize, setCanvasSize] = useState({ width: 500, height: 400 })
  const [dragging, setDragging] = useState(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })

  // 计算画布尺寸
  useEffect(() => {
    if (image && containerRef.current) {
      const containerWidth = containerRef.current.clientWidth
      const maxWidth = Math.min(containerWidth, 800)
      const scale = maxWidth / image.width
      const scaledHeight = image.height * scale
      
      setCanvasSize({
        width: Math.min(image.width, maxWidth),
        height: Math.min(image.height, scaledHeight)
      })
    }
  }, [image])

  // 绘制画布
  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // 绘制图片
    if (image) {
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    } else {
      // 无图片时显示占位背景
      ctx.fillStyle = '#2a2a2a'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#666'
      ctx.font = '24px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('请先上传图片', canvas.width / 2, canvas.height / 2)
    }

    // 绘制所有文字
    texts.forEach((text) => {
      if (!text.content) return
      
      const lines = text.content.split('\n')
      const lineHeight = text.fontSize * 1.2
      
      ctx.font = `bold ${text.fontSize}px Impact, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      
      lines.forEach((line, lineIndex) => {
        const y = text.y + lineIndex * lineHeight
        
        // 黑色描边
        ctx.strokeStyle = 'black'
        ctx.lineWidth = text.fontSize / 8
        ctx.lineJoin = 'round'
        ctx.strokeText(line, text.x, y)
        
        // 白色填充
        ctx.fillStyle = 'white'
        ctx.fillText(line, text.x, y)
      })
    })
  }, [image, texts, canvasRef])

  useEffect(() => {
    draw()
  }, [draw])

  // 获取鼠标在画布上的位置
  const getMousePos = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    }
  }

  // 检测点击是否在文字区域内
  const getTextAtPosition = (pos) => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    for (let i = texts.length - 1; i >= 0; i--) {
      const text = texts[i]
      if (!text.content) continue
      
      ctx.font = `bold ${text.fontSize}px Impact, sans-serif`
      const lines = text.content.split('\n')
      const lineHeight = text.fontSize * 1.2
      const maxWidth = Math.max(...lines.map(line => ctx.measureText(line).width))
      const totalHeight = lines.length * lineHeight
      
      const hitBox = {
        left: text.x - maxWidth / 2 - 10,
        right: text.x + maxWidth / 2 + 10,
        top: text.y - 10,
        bottom: text.y + totalHeight + 10
      }
      
      if (pos.x >= hitBox.left && pos.x <= hitBox.right &&
          pos.y >= hitBox.top && pos.y <= hitBox.bottom) {
        return text
      }
    }
    return null
  }

  const handleMouseDown = (e) => {
    const pos = getMousePos(e)
    const text = getTextAtPosition(pos)
    
    if (text) {
      setDragging(text.id)
      setDragOffset({
        x: pos.x - text.x,
        y: pos.y - text.y
      })
      e.preventDefault()
    }
  }

  const handleMouseMove = (e) => {
    if (!dragging) return
    
    const pos = getMousePos(e)
    const newX = pos.x - dragOffset.x
    const newY = pos.y - dragOffset.y
    
    onTextPositionChange(dragging, { x: newX, y: newY })
  }

  const handleMouseUp = () => {
    setDragging(null)
  }

  const handleMouseLeave = () => {
    setDragging(null)
  }

  // 触摸事件支持
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0]
      const mouseEvent = { clientX: touch.clientX, clientY: touch.clientY, preventDefault: () => {} }
      handleMouseDown(mouseEvent)
    }
  }

  const handleTouchMove = (e) => {
    if (e.touches.length === 1 && dragging) {
      const touch = e.touches[0]
      const mouseEvent = { clientX: touch.clientX, clientY: touch.clientY }
      handleMouseMove(mouseEvent)
      e.preventDefault()
    }
  }

  const handleTouchEnd = () => {
    handleMouseUp()
  }

  return (
    <div className="meme-canvas-container" ref={containerRef}>
      <canvas
        ref={canvasRef}
        width={canvasSize.width}
        height={canvasSize.height}
        className={`meme-canvas ${dragging ? 'dragging' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      />
    </div>
  )
}

export default MemeCanvas


import React from 'react'

function TextEditor({ texts, onTextChange, onAddText, onRemoveText }) {
  const handleTextContentChange = (id, content) => {
    onTextChange(id, { content })
  }

  const handleFontSizeChange = (id, fontSize) => {
    onTextChange(id, { fontSize: parseInt(fontSize) })
  }

  return (
    <div className="text-editor">
      <h3>文字编辑</h3>
      
      {texts.map((text, index) => (
        <div key={text.id} className="text-item">
          <div className="text-item-header">
            <span className="text-label">文字 {index + 1}</span>
            {texts.length > 1 && (
              <button 
                className="remove-text-btn"
                onClick={() => onRemoveText(text.id)}
                title="删除此文字"
              >
                ✕
              </button>
            )}
          </div>
          
          <textarea
            className="text-input"
            value={text.content}
            onChange={(e) => handleTextContentChange(text.id, e.target.value)}
            placeholder="输入文字内容..."
            rows={2}
          />
          
          <div className="font-size-control">
            <label>
              字体大小: <span className="font-size-value">{text.fontSize}px</span>
            </label>
            <input
              type="range"
              min="16"
              max="120"
              value={text.fontSize}
              onChange={(e) => handleFontSizeChange(text.id, e.target.value)}
              className="font-size-slider"
            />
          </div>
        </div>
      ))}
      
      <button className="add-text-btn" onClick={onAddText}>
        + 添加新文字
      </button>
      
      <div className="text-tips">
        <p>💡 提示：拖拽画布上的文字可调整位置</p>
      </div>
    </div>
  )
}

export default TextEditor


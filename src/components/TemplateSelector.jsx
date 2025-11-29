import React from 'react'

// 模板图片列表 - 添加新模板时只需在此数组中添加
const TEMPLATES = [
  { id: 'drake', name: 'Drake', src: '/templates/drake.jpg' },
  { id: 'distracted', name: 'Distracted Boyfriend', src: '/templates/distracted.jpg' },
  { id: 'button', name: 'Two Buttons', src: '/templates/button.jpg' },
  { id: 'change-my-mind', name: 'Change My Mind', src: '/templates/change-my-mind.jpg' },
  { id: 'expanding-brain', name: 'Expanding Brain', src: '/templates/expanding-brain.jpg' },
  { id: 'success-kid', name: 'Success Kid', src: '/templates/success-kid.jpg' },
]

function TemplateSelector({ onTemplateSelect, templates = TEMPLATES }) {
  const handleTemplateClick = (template) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      onTemplateSelect(img, template.src)
    }
    img.onerror = () => {
      console.error(`Failed to load template: ${template.name}`)
    }
    img.src = template.src
  }

  return (
    <div className="template-selector">
      <h3>选择模板</h3>
      <div className="template-grid">
        {templates.map((template) => (
          <div
            key={template.id}
            className="template-item"
            onClick={() => handleTemplateClick(template)}
            title={template.name}
          >
            <img
              src={template.src}
              alt={template.name}
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.parentElement.classList.add('template-missing')
              }}
            />
            <span className="template-name">{template.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export { TEMPLATES }
export default TemplateSelector


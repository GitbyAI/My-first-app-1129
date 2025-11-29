import './globals.css'

export const metadata = {
  title: '表情包生成器 - Meme Generator',
  description: '创建和分享你的专属表情包',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}


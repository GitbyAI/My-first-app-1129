import { init } from '@instantdb/react'

// InstantDB 应用 ID
const APP_ID = 'bffb8a3a-7971-47f3-81a1-a0a7c77a5886'

// 初始化 InstantDB
const db = init({
  appId: APP_ID,
})

export default db


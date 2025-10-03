import { useEffect, useState } from 'react'

interface ViewCounterProps {
  videoId: string
  initialViews: number
  onViewUpdate: (videoId: string) => void
}

const ViewCounter: React.FC<ViewCounterProps> = ({ videoId, initialViews, onViewUpdate }) => {
  const [views, setViews] = useState(initialViews)
  const [hasCounted, setHasCounted] = useState(false)

  useEffect(() => {
    // 只在组件首次挂载时增加观看次数
    if (!hasCounted) {
      console.log(`增加视频 ${videoId} 的观看次数`)
      onViewUpdate(videoId)
      setHasCounted(true)
    }
  }, [videoId, onViewUpdate, hasCounted])

  // 监听初始观看次数的变化
  useEffect(() => {
    setViews(initialViews)
  }, [initialViews])

  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-600">观看次数: {views}</span>
      {hasCounted && (
        <span className="text-xs text-green-600">✓ 已计数</span>
      )}
    </div>
  )
}

export default ViewCounter

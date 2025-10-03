import { useVideo } from '../contexts/VideoContext'
import { useNavigate } from 'react-router-dom'
import { Play, Eye, Heart, Clock } from 'lucide-react'

const Home: React.FC = () => {
  const { videos } = useVideo()
  const navigate = useNavigate()

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN')
  }

  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">发现精彩视频</h1>
        <p className="text-gray-600">浏览和观看最新的视频内容</p>
      </div>

      {/* 视频网格 */}
      {videos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="card overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
              onClick={() => navigate(`/video/${video.id}`)}
            >
              {/* 视频缩略图 */}
              <div className="relative aspect-video bg-gray-200">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-white bg-opacity-90 rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                    <Play className="h-6 w-6 text-primary-600" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                  {formatDuration(video.duration)}
                </div>
              </div>

              {/* 视频信息 */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                  {video.description}
                </p>

                {/* 上传者信息 */}
                <div className="flex items-center space-x-2 mb-3">
                  <img
                    src={video.uploader.avatar}
                    alt={video.uploader.name}
                    className="h-6 w-6 rounded-full"
                  />
                  <span className="text-xs text-gray-600">{video.uploader.name}</span>
                </div>

                {/* 统计信息 */}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-3 w-3" />
                      <span>{video.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-3 w-3" />
                      <span>{video.likes}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{formatDate(video.uploadDate)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Play className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无视频</h3>
          <p className="text-gray-600 mb-6">还没有上传任何视频，点击上方"上传"按钮开始上传第一个视频吧！</p>
        </div>
      )}
    </div>
  )
}

export default Home

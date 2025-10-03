import { useParams, useNavigate } from 'react-router-dom'
import { useVideo } from '../contexts/VideoContext'
import { useEffect, useState } from 'react'
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, Heart, Eye, Clock, Share2 } from 'lucide-react'
import ViewCounter from '../components/ViewCounter'

const VideoPlayer: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { getVideo, updateVideoViews, likeVideo } = useVideo()
  const navigate = useNavigate()
  const [video, setVideo] = useState(getVideo(id || ''))
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [, setIsFullscreen] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [liked, setLiked] = useState(false)
  const [videoError, setVideoError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      const videoData = getVideo(id)
      if (videoData) {
        setVideo(videoData)
        setDuration(videoData.duration)
      } else {
        navigate('/')
      }
    }
  }, [id, getVideo, navigate])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN')
  }

  const handlePlayPause = () => {
    const videoElement = document.getElementById('video-player') as HTMLVideoElement
    if (videoElement) {
      if (isPlaying) {
        videoElement.pause()
      } else {
        videoElement.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleMuteToggle = () => {
    const videoElement = document.getElementById('video-player') as HTMLVideoElement
    if (videoElement) {
      videoElement.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    const videoElement = document.getElementById('video-player') as HTMLVideoElement
    if (videoElement) {
      videoElement.volume = newVolume
    }
  }

  const handleTimeUpdate = () => {
    const videoElement = document.getElementById('video-player') as HTMLVideoElement
    if (videoElement) {
      setCurrentTime(videoElement.currentTime)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value)
    setCurrentTime(newTime)
    const videoElement = document.getElementById('video-player') as HTMLVideoElement
    if (videoElement) {
      videoElement.currentTime = newTime
    }
  }

  const handleFullscreen = () => {
    const videoElement = document.getElementById('video-player') as HTMLVideoElement
    if (videoElement) {
      if (!document.fullscreenElement) {
        videoElement.requestFullscreen()
        setIsFullscreen(true)
      } else {
        document.exitFullscreen()
        setIsFullscreen(false)
      }
    }
  }

  const handleLike = () => {
    if (id && !liked) {
      likeVideo(id)
      setLiked(true)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: video?.title,
          text: video?.description,
          url: window.location.href,
        })
      } catch (err) {
        console.log('分享取消')
      }
    } else {
      // 复制链接到剪贴板
      navigator.clipboard.writeText(window.location.href)
      alert('链接已复制到剪贴板')
    }
  }

  if (!video) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">视频不存在</h2>
          <p className="text-gray-600 mb-4">您访问的视频可能已被删除或不存在</p>
          <button
            onClick={() => navigate('/')}
            className="btn btn-primary"
          >
            返回首页
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* 返回按钮 */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        返回首页
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 视频播放器 */}
        <div className="lg:col-span-2">
          <div className="relative bg-black rounded-lg overflow-hidden">
            <video
              id="video-player"
              src={video.url}
              poster={video.thumbnail}
              className="w-full aspect-video"
              controls
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={() => {
                const videoElement = document.getElementById('video-player') as HTMLVideoElement
                if (videoElement) {
                  setDuration(videoElement.duration)
                }
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={(e) => {
                console.error('视频加载错误:', e)
                console.error('视频URL:', video.url)
                setVideoError('视频加载失败，请检查文件格式或重新上传')
              }}
              onLoadStart={() => {
                console.log('开始加载视频:', video.url)
              }}
              onCanPlay={() => {
                console.log('视频可以播放')
              }}
            />
            
            {/* 错误提示 */}
            {videoError && (
              <div className="absolute inset-0 bg-red-900 bg-opacity-75 flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <p className="text-lg font-semibold mb-2">视频播放错误</p>
                  <p className="text-sm mb-4">{videoError}</p>
                  <button
                    onClick={() => {
                      setVideoError(null)
                      const videoElement = document.getElementById('video-player') as HTMLVideoElement
                      if (videoElement) {
                        videoElement.load()
                      }
                    }}
                    className="btn btn-primary"
                  >
                    重试
                  </button>
                </div>
              </div>
            )}
            
            {/* 播放控制覆盖层 */}
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <button
                onClick={handlePlayPause}
                className="bg-white bg-opacity-90 rounded-full p-4 transform scale-0 hover:scale-100 transition-transform duration-300"
              >
                {isPlaying ? (
                  <Pause className="h-8 w-8 text-gray-900" />
                ) : (
                  <Play className="h-8 w-8 text-gray-900" />
                )}
              </button>
            </div>
          </div>

          {/* 视频信息 */}
          <div className="mt-6 space-y-4">
            <h1 className="text-2xl font-bold text-gray-900">{video.title}</h1>
            
            {/* 调试信息 */}
            <div className="bg-gray-100 p-3 rounded-md text-sm">
              <p><strong>视频URL:</strong> {video.url}</p>
              <p><strong>URL类型:</strong> {video.url.startsWith('blob:') ? 'Blob URL' : 'HTTP URL'}</p>
              <p><strong>文件大小:</strong> 未知</p>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <ViewCounter 
                  videoId={video.id} 
                  initialViews={video.views} 
                  onViewUpdate={updateVideoViews}
                />
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{formatDate(video.uploadDate)}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleLike}
                  disabled={liked}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    liked
                      ? 'bg-red-100 text-red-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
                  <span>{video.likes + (liked ? 1 : 0)}</span>
                </button>
                
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                  <span>分享</span>
                </button>
              </div>
            </div>

            {/* 进度条 */}
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max={duration}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* 控制按钮 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handlePlayPause}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  <span>{isPlaying ? '暂停' : '播放'}</span>
                </button>
                
                <button
                  onClick={handleMuteToggle}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                
                <div className="flex items-center space-x-2">
                  <Volume2 className="h-4 w-4 text-gray-500" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-20 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
              </div>
              
              <button
                onClick={handleFullscreen}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
              >
                <Maximize className="h-4 w-4" />
                <span>全屏</span>
              </button>
            </div>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-6">
          {/* 上传者信息 */}
          <div className="card p-4">
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={video.uploader.avatar}
                alt={video.uploader.name}
                className="h-12 w-12 rounded-full"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{video.uploader.name}</h3>
                <p className="text-sm text-gray-600">视频上传者</p>
              </div>
            </div>
            <button className="btn btn-primary w-full">
              关注
            </button>
          </div>

          {/* 视频描述 */}
          <div className="card p-4">
            <h3 className="font-semibold text-gray-900 mb-3">视频描述</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {video.description || '暂无描述'}
            </p>
          </div>

          {/* 相关视频 */}
          <div className="card p-4">
            <h3 className="font-semibold text-gray-900 mb-4">相关视频</h3>
            <div className="space-y-3">
              <div className="flex space-x-3">
                <div className="w-20 h-14 bg-gray-200 rounded flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                    相关视频标题
                  </h4>
                  <p className="text-xs text-gray-600 mt-1">上传者名称</p>
                  <p className="text-xs text-gray-500">1.2万次观看</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default VideoPlayer

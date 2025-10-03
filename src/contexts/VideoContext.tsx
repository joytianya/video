import React, { createContext, useContext, useState, ReactNode } from 'react'

interface Video {
  id: string
  title: string
  description: string
  url: string
  thumbnail: string
  duration: number
  uploadDate: string
  uploader: {
    id: string
    name: string
    avatar: string
  }
  views: number
  likes: number
}

interface VideoContextType {
  videos: Video[]
  addVideo: (video: Omit<Video, 'id' | 'uploadDate' | 'views' | 'likes'>) => void
  getVideo: (id: string) => Video | undefined
  updateVideoViews: (id: string) => void
  likeVideo: (id: string) => void
}

const VideoContext = createContext<VideoContextType | undefined>(undefined)

export const useVideo = () => {
  const context = useContext(VideoContext)
  if (context === undefined) {
    throw new Error('useVideo must be used within a VideoProvider')
  }
  return context
}

interface VideoProviderProps {
  children: ReactNode
}

export const VideoProvider: React.FC<VideoProviderProps> = ({ children }) => {
  const [videos, setVideos] = useState<Video[]>([
    {
      id: '1',
      title: '示例视频 1',
      description: '这是一个示例视频的描述',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=225&fit=crop',
      duration: 596,
      uploadDate: '2024-01-01',
      uploader: {
        id: '1',
        name: '管理员',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
      },
      views: 1234,
      likes: 56
    },
    {
      id: '2',
      title: '示例视频 2',
      description: '另一个示例视频',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=225&fit=crop',
      duration: 653,
      uploadDate: '2024-01-02',
      uploader: {
        id: '1',
        name: '管理员',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
      },
      views: 856,
      likes: 23
    }
  ])

  const addVideo = (videoData: Omit<Video, 'id' | 'uploadDate' | 'views' | 'likes'>) => {
    const newVideo: Video = {
      ...videoData,
      id: Date.now().toString(),
      uploadDate: new Date().toISOString().split('T')[0],
      views: 0,
      likes: 0
    }
    setVideos(prev => [newVideo, ...prev])
  }

  const getVideo = (id: string) => {
    return videos.find(video => video.id === id)
  }

  const updateVideoViews = (id: string) => {
    setVideos(prev => 
      prev.map(video => 
        video.id === id 
          ? { ...video, views: video.views + 1 }
          : video
      )
    )
  }

  const likeVideo = (id: string) => {
    setVideos(prev => 
      prev.map(video => 
        video.id === id 
          ? { ...video, likes: video.likes + 1 }
          : video
      )
    )
  }

  const value = {
    videos,
    addVideo,
    getVideo,
    updateVideoViews,
    likeVideo
  }

  return (
    <VideoContext.Provider value={value}>
      {children}
    </VideoContext.Provider>
  )
}

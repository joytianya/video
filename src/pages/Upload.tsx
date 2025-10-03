import { useState, useRef } from 'react'
import { useVideo } from '../contexts/VideoContext'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Upload as UploadIcon, X, Video } from 'lucide-react'

const Upload: React.FC = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>('')
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState('')
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { addVideo } = useVideo()
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('video/')) {
      setError('请选择视频文件')
      return
    }

    if (file.size > 100 * 1024 * 1024) { // 100MB limit
      setError('文件大小不能超过100MB')
      return
    }

    setSelectedFile(file)
    setError('')
    
    // 创建预览URL
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    
    // 如果没有标题，使用文件名
    if (!title) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''))
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0])
    }
  }

  const removeFile = () => {
    setSelectedFile(null)
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
      setPreviewUrl('')
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedFile) {
      setError('请选择要上传的视频文件')
      return
    }

    if (!title.trim()) {
      setError('请输入视频标题')
      return
    }

    setUploading(true)
    setError('')

    try {
      // 模拟上传过程
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // 创建视频对象
      const videoUrl = URL.createObjectURL(selectedFile)
      console.log('创建的视频URL:', videoUrl)
      
      const videoData = {
        title: title.trim(),
        description: description.trim(),
        url: videoUrl,
        thumbnail: previewUrl,
        duration: 120, // 在实际应用中，这里应该从视频文件中获取
        uploader: {
          id: user?.id || '1',
          name: user?.name || '用户',
          avatar: user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
        }
      }

      addVideo(videoData)
      
      // 重置表单
      setTitle('')
      setDescription('')
      removeFile()
      
      // 跳转到首页
      navigate('/')
    } catch (err) {
      setError('上传失败，请重试')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">上传视频</h1>
        <p className="text-gray-600">分享您的精彩视频内容</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 文件上传区域 */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">选择视频文件</h2>
          
          {!selectedFile ? (
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <UploadIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-2">
                拖拽视频文件到此处，或
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-primary-600 hover:text-primary-500 font-medium"
                >
                  点击选择文件
                </button>
              </p>
              <p className="text-sm text-gray-500">
                支持 MP4, AVI, MOV 等格式，最大100MB
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Video className="h-8 w-8 text-primary-600" />
                  <div>
                    <p className="font-medium text-gray-900">{selectedFile.name}</p>
                    <p className="text-sm text-gray-500">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              {previewUrl && (
                <div className="relative">
                  <video
                    src={previewUrl}
                    className="w-full h-64 object-cover rounded-lg"
                    controls
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* 视频信息 */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">视频信息</h2>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                标题 *
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input w-full"
                placeholder="请输入视频标题"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                描述
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="input w-full resize-none"
                placeholder="请输入视频描述（可选）"
              />
            </div>
          </div>
        </div>

        {/* 错误信息 */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
            {error}
          </div>
        )}

        {/* 提交按钮 */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn btn-outline px-6"
          >
            取消
          </button>
          <button
            type="submit"
            disabled={!selectedFile || !title.trim() || uploading}
            className="btn btn-primary px-6"
          >
            {uploading ? '上传中...' : '上传视频'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Upload

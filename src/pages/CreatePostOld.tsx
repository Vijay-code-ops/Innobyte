import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { PenTool, Image, Tag, Eye, Send } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useBlog } from '../context/BlogContext';
import { useAuth } from '../context/AuthContext';

interface PostForm {
  title: string;
  content: string;
  excerpt: string;
  tags: string;
  image: string;
}

const CreatePost: React.FC = () => {
  const [isPreview, setIsPreview] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { addPost } = useBlog();
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<PostForm>();

  const watchedValues = watch();

  const onSubmit = async (data: PostForm) => {
    setIsLoading(true);
    try {
      // Create new post
      const newPost = {
        title: data.title,
        excerpt: data.excerpt,
        content: data.content.replace(/\n/g, '<br>'),
        author: {
          name: user?.name || 'Anonymous',
          avatar: user?.avatar || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
        },
        readTime: `${Math.ceil(data.content.split(' ').length / 200)} min read`,
        image: data.image || undefined,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
        isUserPost: true
      };

      addPost(newPost);
      showToast('Post created successfully!', 'success');
      navigate('/');
    } catch (error) {
      showToast('Failed to create post. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Enhanced Futuristic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-15">
          <div className="matrix-rain"></div>
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="cyber-grid"></div>
        </div>
        
        {/* Floating particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400/60 rounded-full animate-particle-float"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-purple-400/60 rounded-full animate-particle-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-1/3 w-1.5 h-1.5 bg-pink-400/60 rounded-full animate-particle-float" style={{animationDelay: '3s'}}></div>
        
        {/* Animated orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/30 to-cyan-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-cyan-500/30 to-pink-500/30 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
        {/* Enhanced form container */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-indigo-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
          
          <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-500 cyber-glow overflow-hidden">
            {/* Animated scan line */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-scan-line"></div>
            
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <PenTool className="h-8 w-8 text-purple-400 animate-pulse" />
                    <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-lg animate-pulse"></div>
                  </div>
                  <h1 className="text-3xl font-black bg-gradient-to-r from-purple-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent animate-text-glow">
                    CREATE DATA STREAM
                  </h1>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsPreview(!isPreview)}
                    className={`group relative flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
                      isPreview
                        ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white cyber-glow'
                        : 'bg-slate-700/50 text-cyan-400 hover:text-cyan-300 border border-cyan-500/30 hover:border-cyan-400/50 cyber-glow-subtle'
                    }`}
                  >
                    <Eye className="h-4 w-4" />
                    <span>{isPreview ? 'EDIT MODE' : 'PREVIEW MODE'}</span>
                    {!isPreview && (
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    )}
                  </button>
                </div>
              </div>

          {isPreview ? (
            /* Preview Mode */
            <div className="space-y-6">
              <div>
                {watchedValues.image && (
                  <img
                    src={watchedValues.image}
                    alt="Post preview"
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                )}
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {watchedValues.title || 'Your Post Title'}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {watchedValues.excerpt || 'Your post excerpt will appear here...'}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {watchedValues.tags?.split(',').map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full"
                    >
                      {tag.trim()}
                    </span>
                  ))}
                </div>
                <div className="prose prose-lg max-w-none">
                  <div dangerouslySetInnerHTML={{ 
                    __html: watchedValues.content?.replace(/\n/g, '<br>') || 'Your post content will appear here...' 
                  }} />
                </div>
              </div>
            </div>
          ) : (
            /* Edit Mode */
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Post Title
                </label>
                <input
                  {...register('title', {
                    required: 'Title is required',
                    minLength: {
                      value: 5,
                      message: 'Title must be at least 5 characters'
                    }
                  })}
                  type="text"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-lg ${
                    errors.title ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter your post title..."
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Post Excerpt
                </label>
                <textarea
                  {...register('excerpt', {
                    required: 'Excerpt is required',
                    maxLength: {
                      value: 200,
                      message: 'Excerpt must be less than 200 characters'
                    }
                  })}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none ${
                    errors.excerpt ? 'border-red-300' : 'border-gray-300'
                  }`}
                  rows={3}
                  placeholder="Write a brief excerpt for your post..."
                />
                {errors.excerpt && (
                  <p className="mt-1 text-sm text-red-600">{errors.excerpt.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Featured Image URL
                </label>
                <div className="relative">
                  <Image className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    {...register('image')}
                    type="url"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    {...register('tags')}
                    type="text"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    placeholder="technology, web development, trends (comma separated)"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content
                </label>
                <textarea
                  {...register('content', {
                    required: 'Content is required',
                    minLength: {
                      value: 100,
                      message: 'Content must be at least 100 characters'
                    }
                  })}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none ${
                    errors.content ? 'border-red-300' : 'border-gray-300'
                  }`}
                  rows={15}
                  placeholder="Write your post content here..."
                />
                {errors.content && (
                  <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
                )}
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Publish Post</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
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
                /* Enhanced Preview Mode */
                <div className="space-y-6">
                  <div className="relative">
                    {watchedValues.image && (
                      <div className="relative overflow-hidden rounded-xl mb-6">
                        <img
                          src={watchedValues.image}
                          alt="Post preview"
                          className="w-full h-64 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent"></div>
                      </div>
                    )}
                    <h2 className="text-3xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4 animate-text-glow">
                      {watchedValues.title || 'Your Data Stream Title'}
                    </h2>
                    <p className="text-purple-200/80 text-lg mb-6">
                      {watchedValues.excerpt || 'Your stream description will appear here...'}
                    </p>
                    
                    {/* Enhanced tags preview */}
                    {watchedValues.tags && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {watchedValues.tags.split(',').map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 text-purple-300 text-sm font-medium rounded-full border border-purple-500/30 cyber-glow-subtle"
                          >
                            #{tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <div 
                      className="prose prose-lg max-w-none text-slate-200 prose-headings:text-purple-300 prose-links:text-cyan-400 prose-strong:text-purple-200"
                      dangerouslySetInnerHTML={{ 
                        __html: watchedValues.content?.replace(/\n/g, '<br>') || 'Your content will appear here...' 
                      }}
                    />
                  </div>
                </div>
              ) : (
                /* Enhanced Form Mode */
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Title Field */}
                  <div className="group">
                    <label className="flex items-center space-x-2 text-sm font-medium text-purple-200 mb-2">
                      <span>📝</span>
                      <span>STREAM TITLE</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                      
                      <input
                        {...register('title', { required: 'Title is required' })}
                        type="text"
                        className={`relative w-full px-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all duration-300 text-white placeholder-purple-300/50 hover:bg-slate-800/50 ${
                          errors.title ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-purple-500/30 hover:border-purple-400/50'
                        }`}
                        placeholder="Enter your data stream title..."
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                    {errors.title && (
                      <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                        <span>⚠️</span>
                        <span>{errors.title.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Excerpt Field */}
                  <div className="group">
                    <label className="flex items-center space-x-2 text-sm font-medium text-purple-200 mb-2">
                      <span>📄</span>
                      <span>STREAM DESCRIPTION</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                      
                      <textarea
                        {...register('excerpt', { required: 'Excerpt is required' })}
                        rows={3}
                        className={`relative w-full px-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all duration-300 text-white placeholder-purple-300/50 hover:bg-slate-800/50 resize-none ${
                          errors.excerpt ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-purple-500/30 hover:border-purple-400/50'
                        }`}
                        placeholder="Brief description of your data stream..."
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                    {errors.excerpt && (
                      <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                        <span>⚠️</span>
                        <span>{errors.excerpt.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Content Field */}
                  <div className="group">
                    <label className="flex items-center space-x-2 text-sm font-medium text-purple-200 mb-2">
                      <span>💾</span>
                      <span>STREAM DATA</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                      
                      <textarea
                        {...register('content', { required: 'Content is required' })}
                        rows={12}
                        className={`relative w-full px-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all duration-300 text-white placeholder-purple-300/50 hover:bg-slate-800/50 resize-none ${
                          errors.content ? 'border-red-400/50 animate-shake cyber-glow-error' : 'border-purple-500/30 hover:border-purple-400/50'
                        }`}
                        placeholder="Write your content here..."
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                    {errors.content && (
                      <p className="mt-2 text-sm text-red-400 animate-bounce-in flex items-center space-x-1">
                        <span>⚠️</span>
                        <span>{errors.content.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Image Field */}
                  <div className="group">
                    <label className="flex items-center space-x-2 text-sm font-medium text-purple-200 mb-2">
                      <Image className="h-4 w-4" />
                      <span>VISUAL DATA (Optional)</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                      
                      <input
                        {...register('image')}
                        type="url"
                        className="relative w-full px-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all duration-300 text-white placeholder-purple-300/50 hover:bg-slate-800/50 border-purple-500/30 hover:border-purple-400/50"
                        placeholder="https://example.com/image.jpg"
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                  </div>

                  {/* Tags Field */}
                  <div className="group">
                    <label className="flex items-center space-x-2 text-sm font-medium text-purple-200 mb-2">
                      <Tag className="h-4 w-4" />
                      <span>DATA TAGS (Optional)</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-xl opacity-0 group-focus-within:opacity-100 blur-sm transition-all duration-300"></div>
                      
                      <input
                        {...register('tags')}
                        type="text"
                        className="relative w-full px-4 py-3 border bg-slate-900/50 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all duration-300 text-white placeholder-purple-300/50 hover:bg-slate-800/50 border-purple-500/30 hover:border-purple-400/50"
                        placeholder="technology, ai, future (comma separated)"
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                    <p className="mt-1 text-xs text-purple-300/60">Separate tags with commas</p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="group relative w-full overflow-hidden py-3 px-4 bg-gradient-to-r from-purple-600 via-cyan-600 to-indigo-600 hover:from-cyan-600 hover:via-purple-600 hover:to-indigo-600 rounded-xl shadow-2xl text-white font-medium transition-all duration-500 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed cyber-glow animate-gradient"
                  >
                    <span className="relative z-10 flex items-center justify-center space-x-2">
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>TRANSMITTING...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                          <span>TRANSMIT DATA STREAM</span>
                        </>
                      )}
                    </span>
                    
                    {/* Button shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                    
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300"></div>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { PenTool, Image, Tag, Eye, Save } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useBlog } from '../context/BlogContext';

interface PostForm {
  title: string;
  content: string;
  excerpt: string;
  tags: string;
  image: string;
}

const EditPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isPreview, setIsPreview] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { getPostById, updatePost } = useBlog();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<PostForm>();

  const watchedValues = watch();

  useEffect(() => {
    const post = getPostById(id || '');
    if (post) {
      setValue('title', post.title);
      setValue('content', post.content.replace(/<br>/g, '\n').replace(/<[^>]*>/g, ''));
      setValue('excerpt', post.excerpt);
      setValue('tags', post.tags.join(', '));
      setValue('image', post.image || '');
    } else {
      showToast('Post not found', 'error');
      navigate('/');
    }
  }, [id, setValue]);

  const onSubmit = async (data: PostForm) => {
    setIsLoading(true);
    try {
      const updates = {
        title: data.title,
        excerpt: data.excerpt,
        content: data.content.replace(/\n/g, '<br>'),
        image: data.image || undefined,
        tags: data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
        readTime: `${Math.ceil(data.content.split(' ').length / 200)} min read`
      };

      updatePost(id || '', updates);
      showToast('Post updated successfully!', 'success');
      navigate('/my-posts');
    } catch (error) {
      showToast('Failed to update post. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <PenTool className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Edit Post</h1>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => setIsPreview(!isPreview)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isPreview
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Eye className="h-4 w-4" />
                <span>{isPreview ? 'Edit' : 'Preview'}</span>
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
                  onClick={() => navigate(`/post/${id}`)}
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
                      <Save className="h-4 w-4" />
                      <span>Update Post</span>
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

export default EditPost;
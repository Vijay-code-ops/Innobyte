import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, MessageCircle, Clock, ExternalLink } from 'lucide-react';
import { BlogPost } from '../services/newsApi';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <article className={`group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border card-hover ${
      post.isUserPost ? 'border-blue-200 bg-gradient-to-br from-blue-50/50 to-purple-50/50' : 'border-gray-100/50'
    }`}>
      {/* Animated border gradient */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
      <div className="relative z-10 bg-white/90 backdrop-blur-sm rounded-2xl border border-white/20">
        
        {post.image && (
          <div className="aspect-video overflow-hidden rounded-t-2xl relative">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Floating particles effect */}
            <div className="absolute top-4 right-4 w-2 h-2 bg-white/60 rounded-full animate-particle-float"></div>
            <div className="absolute top-8 right-8 w-1 h-1 bg-white/40 rounded-full animate-particle-float" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-6 right-12 w-1.5 h-1.5 bg-white/50 rounded-full animate-particle-float" style={{animationDelay: '2s'}}></div>
          </div>
        )}
        
        <div className="p-6 space-y-4">
          {post.isUserPost && (
            <div className="flex items-center space-x-2 animate-slide-in-left">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border border-blue-200/50 shadow-sm">
                <span className="mr-1">✨</span> Your Post
              </span>
            </div>
          )}
          
          {post.source && !post.isUserPost && (
            <div className="flex items-center space-x-2 animate-slide-in-left">
              <div className="flex items-center space-x-1 px-2 py-1 bg-gray-100/80 rounded-full">
                <ExternalLink className="h-3 w-3 text-gray-500" />
                <span className="text-xs text-gray-600 font-medium">{post.source}</span>
              </div>
            </div>
          )}
          
          <div className="flex items-center space-x-4 animate-fade-in-up">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-md group-hover:border-blue-200 transition-colors duration-300"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div>
                <span className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">{post.author.name}</span>
                <div className="flex items-center space-x-1 text-gray-500">
                  <Calendar className="h-3 w-3" />
                  <span className="text-xs">{post.createdAt}</span>
                </div>
              </div>
            </div>
          </div>

          <Link to={`/post/${post.id}`} className="group/title block animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover/title:text-transparent group-hover/title:bg-gradient-to-r group-hover/title:from-blue-600 group-hover/title:to-purple-600 group-hover/title:bg-clip-text transition-all duration-300 line-clamp-2 leading-tight">
              {post.title}
            </h2>
          </Link>

          <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>{post.excerpt}</p>

          <div className="flex flex-wrap gap-2 mb-4 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            {post.tags.slice(0, 3).map((tag, index) => (
              <span
                key={tag}
                className="px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 text-xs font-medium rounded-full hover:from-blue-100 hover:to-purple-100 hover:text-blue-700 transition-all duration-300 transform hover:scale-105 shadow-sm border border-gray-200/50"
                style={{animationDelay: `${0.4 + index * 0.1}s`}}
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100/80 animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1 group/time hover:text-blue-600 transition-colors duration-200">
                <Clock className="h-4 w-4 group-hover/time:animate-pulse" />
                <span>{post.readTime}</span>
              </div>
              {post.commentsCount > 0 && (
                <div className="flex items-center space-x-1 group/comments hover:text-purple-600 transition-colors duration-200">
                  <MessageCircle className="h-4 w-4 group-hover/comments:animate-bounce" />
                  <span>{post.commentsCount} comments</span>
                </div>
              )}
            </div>
            
            <Link
              to={`/post/${post.id}`}
              className="group/link relative overflow-hidden px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium text-sm rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
            >
              <span className="relative z-10">Read more</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover/link:translate-x-[100%] transition-transform duration-500"></div>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
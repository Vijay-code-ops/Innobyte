import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PenTool, Plus, Edit2, Trash2, Eye, Calendar, MessageCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useBlog } from '../context/BlogContext';
import { useAuth } from '../context/AuthContext';

const MyPosts: React.FC = () => {
  const { showToast } = useToast();
  const { posts, deletePost } = useBlog();
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 relative overflow-hidden">
        {/* Enhanced Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 opacity-20">
            <div className="matrix-rain"></div>
          </div>
          <div className="absolute inset-0 opacity-10">
            <div className="cyber-grid"></div>
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
          <div className="text-center">
            {/* Access denied container */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
              
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-red-500/30 cyber-glow-error">
                <div className="mb-6">
                  <span className="text-6xl animate-bounce">🔒</span>
                </div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent mb-4 animate-text-glow">
                  ACCESS DENIED
                </h1>
                <p className="text-red-200/80 mb-8">Authentication required to access personal data streams.</p>
                <Link
                  to="/login"
                  className="group relative inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 cyber-glow"
                >
                  <span>AUTHENTICATE</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const userPosts = posts.filter(post => post.isUserPost);

  const handleDeletePost = (id: string) => {
    if (window.confirm('Are you sure you want to delete this data stream?')) {
      deletePost(id);
      showToast('Data stream deleted successfully!', 'success');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 relative overflow-hidden">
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
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-500/30 to-cyan-500/30 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <PenTool className="h-8 w-8 text-indigo-400 animate-pulse" />
              <div className="absolute inset-0 bg-indigo-400/20 rounded-full blur-lg animate-pulse"></div>
            </div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-text-glow">
              MY DATA STREAMS
            </h1>
          </div>
          
          <Link
            to="/create"
            className="group relative flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white rounded-xl hover:from-cyan-600 hover:via-indigo-600 hover:to-purple-600 transition-all duration-500 font-medium shadow-2xl transform hover:scale-105 cyber-glow animate-gradient overflow-hidden"
          >
            <Plus className="h-4 w-4 relative z-10" />
            <span className="relative z-10">CREATE NEW STREAM</span>
            
            {/* Button shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </Link>
        </div>

        {userPosts.length === 0 ? (
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
            
            <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-12 border border-purple-500/30 cyber-glow text-center">
              <div className="mb-6">
                <span className="text-6xl">📡</span>
              </div>
              <h2 className="text-2xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4 animate-text-glow">
                NO DATA STREAMS FOUND
              </h2>
              <p className="text-purple-200/80 mb-8">You haven't created any data streams yet. Start by creating your first one!</p>
              <Link
                to="/create"
                className="group relative inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 cyber-glow"
              >
                <Plus className="h-4 w-4" />
                <span>CREATE FIRST STREAM</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userPosts.map((post, index) => (
              <div 
                key={post.id} 
                className="relative group animate-fade-in-up"
                style={{animationDelay: `${index * 100}ms`}}
              >
                {/* Cyber glow border */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
                
                <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-500 cyber-glow overflow-hidden">
                  {/* Animated scan line */}
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent animate-scan-line"></div>
                  
                  {post.image && (
                    <div className="relative overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent"></div>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mb-2 animate-text-glow line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-indigo-200/80 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    {/* Enhanced meta info */}
                    <div className="flex items-center justify-between text-xs text-indigo-300/60 mb-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-3 w-3" />
                        <span>{post.createdAt}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MessageCircle className="h-3 w-3" />
                        <span>{Math.floor(Math.random() * 20)} responses</span>
                      </div>
                    </div>
                    
                    {/* Enhanced tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-gradient-to-r from-indigo-600/20 to-cyan-600/20 text-indigo-300 text-xs rounded-full border border-indigo-500/30 cyber-glow-subtle"
                        >
                          #{tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="px-2 py-1 bg-slate-700/50 text-indigo-300/60 text-xs rounded-full">
                          +{post.tags.length - 3}
                        </span>
                      )}
                    </div>
                    
                    {/* Enhanced action buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Link
                          to={`/post/${post.id}`}
                          className="group relative p-2 bg-slate-700/50 text-cyan-400 hover:text-cyan-300 rounded-lg border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 cyber-glow-subtle"
                        >
                          <Eye className="h-4 w-4" />
                          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                        <Link
                          to={`/edit/${post.id}`}
                          className="group relative p-2 bg-slate-700/50 text-indigo-400 hover:text-indigo-300 rounded-lg border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-300 transform hover:scale-105 cyber-glow-subtle"
                        >
                          <Edit2 className="h-4 w-4" />
                          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                      </div>
                      
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="group relative p-2 bg-slate-700/50 text-red-400 hover:text-red-300 rounded-lg border border-red-500/30 hover:border-red-400/50 transition-all duration-300 transform hover:scale-105 cyber-glow-subtle"
                      >
                        <Trash2 className="h-4 w-4" />
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPosts;

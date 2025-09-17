import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark, Heart, ExternalLink } from 'lucide-react';
import CommentSection from '../components/CommentSection';
import { useBlog } from '../context/BlogContext';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getPostById } = useBlog();

  const post = getPostById(id || '');

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
        {/* Enhanced Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 opacity-20">
            <div className="matrix-rain"></div>
          </div>
          <div className="absolute inset-0 opacity-10">
            <div className="cyber-grid"></div>
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
          <div className="text-center">
            {/* Error container with cyber aesthetics */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
              
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-red-500/30 cyber-glow-error">
                <div className="mb-6">
                  <span className="text-6xl animate-bounce">🚫</span>
                </div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent mb-4 animate-text-glow">
                  DATA NOT FOUND
                </h1>
                <p className="text-red-200/80 mb-8">The requested data stream doesn't exist in the matrix.</p>
                <Link
                  to="/"
                  className="group relative inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:from-pink-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 cyber-glow"
                >
                  <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200" />
                  <span>RETURN TO MATRIX</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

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

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 z-10">
        {/* Enhanced Back Button */}
        <Link
          to="/"
          className="group relative inline-flex items-center space-x-2 mb-8 px-4 py-2 bg-slate-800/50 backdrop-blur-sm text-cyan-400 hover:text-cyan-300 rounded-xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 cyber-glow"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform duration-200" />
          <span>RETURN TO MATRIX</span>
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </Link>

        {/* Enhanced Article Container */}
        <article className="relative group mb-8">
          {/* Cyber glow border */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
          
          <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-500 cyber-glow overflow-hidden">
            {/* Animated scan line */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent animate-scan-line"></div>

            {post.image && (
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                {/* Image overlay effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent"></div>
              </div>
            )}
            
            <div className="p-8">
              {/* Enhanced tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag, index) => (
                  <span
                    key={tag}
                    className="group relative px-3 py-1 bg-gradient-to-r from-indigo-600/20 to-cyan-600/20 text-indigo-300 text-sm font-medium rounded-full border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-300 cyber-glow-subtle animate-fade-in-up"
                    style={{animationDelay: `${index * 100}ms`}}
                  >
                    <span className="relative z-10">#{tag}</span>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </span>
                ))}
              </div>

              {/* Enhanced source info */}
              {post.source && !post.isUserPost && (
                <div className="flex items-center space-x-2 mb-6 p-3 bg-slate-700/50 backdrop-blur-sm rounded-xl border border-cyan-500/20">
                  <ExternalLink className="h-4 w-4 text-cyan-400 animate-pulse" />
                  <span className="text-sm text-cyan-200">Source: </span>
                  <span className="text-sm text-cyan-300 font-medium">{post.source}</span>
                </div>
              )}

              {/* Enhanced title */}
              <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-6 leading-tight animate-text-glow">
                {post.title}
              </h1>

              {/* Enhanced Author Info and Meta */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-indigo-500/20">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="h-12 w-12 rounded-full object-cover border-2 border-indigo-500/50 shadow-lg"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400/20 to-transparent"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-indigo-200">{post.author.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-indigo-300/80">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4 text-indigo-400" />
                        <span>{post.createdAt}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-cyan-400" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Enhanced Action Buttons */}
                <div className="flex items-center space-x-3">
                  <button className="group relative flex items-center space-x-1 px-3 py-2 bg-slate-700/50 text-pink-400 hover:text-pink-300 rounded-xl border border-pink-500/30 hover:border-pink-400/50 transition-all duration-300 transform hover:scale-105 cyber-glow-subtle">
                    <Heart className="h-5 w-5 group-hover:animate-pulse" />
                    <span className="text-sm">{Math.floor(Math.random() * 200)}</span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                  <button className="group relative p-2 bg-slate-700/50 text-cyan-400 hover:text-cyan-300 rounded-xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 cyber-glow-subtle">
                    <Bookmark className="h-5 w-5 group-hover:animate-pulse" />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                  <button className="group relative p-2 bg-slate-700/50 text-indigo-400 hover:text-indigo-300 rounded-xl border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-300 transform hover:scale-105 cyber-glow-subtle">
                    <Share2 className="h-5 w-5 group-hover:animate-pulse" />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
              </div>

              {/* Enhanced Article Content */}
              <div className="relative">
                <div 
                  className="prose prose-lg max-w-none mb-8 text-slate-200 prose-headings:text-indigo-300 prose-links:text-cyan-400 prose-strong:text-indigo-200 prose-em:text-purple-300"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                  style={{
                    lineHeight: '1.8',
                    fontSize: '1.1rem'
                  }}
                />
                {/* Content overlay particles */}
                <div className="absolute top-4 right-4 w-1 h-1 bg-cyan-400/30 rounded-full animate-particle-float"></div>
                <div className="absolute bottom-8 left-8 w-0.5 h-0.5 bg-purple-400/40 rounded-full animate-particle-float" style={{animationDelay: '2s'}}></div>
              </div>
            </div>
          </div>
        </article>

        {/* Enhanced Author Bio */}
        {!post.isUserPost && (
          <div className="relative group mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
            
            <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30 cyber-glow">
              <div className="flex items-start space-x-4">
                <div className="relative">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="h-16 w-16 rounded-full object-cover border-2 border-purple-500/50"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400/20 to-transparent"></div>
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-purple-200 mb-2">{post.author.name}</h4>
                  <p className="text-purple-300/80 mb-3">
                    {post.source ? `News reporter from ${post.source}` : 'Professional journalist and content creator'}
                  </p>
                  <div className="flex items-center space-x-6 text-sm text-purple-400/80">
                    <span>🏆 {Math.floor(Math.random() * 50)} articles</span>
                    <span>👥 {Math.floor(Math.random() * 1000)} followers</span>
                    <button className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-200">
                      Follow
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Comments Section */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500 animate-pulse"></div>
          
          <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-indigo-500/30 cyber-glow">
            <CommentSection postId={post.id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;

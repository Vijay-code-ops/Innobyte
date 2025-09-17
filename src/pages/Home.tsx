import React, { useState } from 'react';
import { Search, Filter, TrendingUp, RefreshCw, AlertCircle } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import { useBlog } from '../context/BlogContext';

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { posts, loading, error, refreshPosts, searchPosts } = useBlog();

  const categories = ['all', 'technology', 'business', 'entertainment', 'health', 'science', 'sports'];

  const handleSearch = async (term: string) => {
    setSearchTerm(term);
    if (term.trim()) {
      await searchPosts(term);
    } else {
      await refreshPosts(selectedCategory);
    }
  };

  const handleCategoryChange = async (category: string) => {
    setSelectedCategory(category);
    setSearchTerm('');
    await refreshPosts(category);
  };

  const handleRefresh = async () => {
    await refreshPosts(selectedCategory);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-gradient-to-br from-blue-300/20 to-indigo-300/20 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Floating particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400/60 rounded-full animate-particle-float"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-purple-400/60 rounded-full animate-particle-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-1/3 w-1.5 h-1.5 bg-pink-400/60 rounded-full animate-particle-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-60 right-1/4 w-1 h-1 bg-indigo-400/60 rounded-full animate-particle-float" style={{animationDelay: '2s'}}></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-32 left-1/4 w-8 h-8 border border-blue-300/30 rotate-45 animate-rotate"></div>
        <div className="absolute bottom-32 right-1/3 w-6 h-6 border border-purple-300/30 rounded-full animate-scale-pulse"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Enhanced Hero Section */}
        <div className="text-center mb-20 relative">
          <div className="flex items-center justify-center space-x-6 mb-8">
            <div className="relative group">
              {/* Main title with enhanced effects */}
              <h1 className="text-5xl md:text-7xl font-black text-gray-900 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-text-glow">
                Real-Time News Blog
              </h1>
              {/* Glowing background text */}
              <div className="absolute inset-0 text-5xl md:text-7xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent opacity-20 blur-sm animate-pulse">
                Real-Time News Blog
              </div>
              {/* Animated underline */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-shimmer"></div>
            </div>
            
            {/* Enhanced refresh button */}
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="group relative p-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white rounded-2xl hover:from-purple-600 hover:via-indigo-600 hover:to-blue-600 transition-all duration-500 disabled:opacity-50 shadow-2xl hover:shadow-blue-500/25 transform hover:scale-110 animate-gradient overflow-hidden"
              title="Refresh news"
            >
              <RefreshCw className={`h-7 w-7 relative z-10 ${loading ? 'animate-spin' : 'group-hover:rotate-180'} transition-transform duration-500`} />
              {/* Button shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300"></div>
            </button>
          </div>
        
        {/* Enhanced subtitle */}
        <div className="relative mb-12">
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up">
            ✨ Stay updated with the latest news from around the world and share your own stories. 
            <span className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Real-time updates powered by News API.
            </span>
          </p>
          {/* Decorative elements */}
          <div className="absolute -top-4 left-1/4 w-8 h-8 text-blue-400/40 animate-float">🚀</div>
          <div className="absolute -bottom-4 right-1/4 w-8 h-8 text-purple-400/40 animate-float" style={{animationDelay: '1s'}}>⚡</div>
        </div>
        
        {/* Enhanced Search and Filter */}
        <div className="max-w-3xl mx-auto animate-fade-in-up delay-200">
          <div className="relative mb-8 group">
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/30 to-purple-500/30 opacity-0 group-focus-within:opacity-100 blur-sm transition-opacity duration-500"></div>
            
            <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 shadow-xl">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6 group-focus-within:text-blue-500 transition-colors duration-300" />
              <input
                type="text"
                placeholder="🔍 Search articles, topics, or authors..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-16 pr-6 py-4 border-0 rounded-2xl focus:ring-0 focus:outline-none text-lg bg-transparent placeholder-gray-500"
              />
              {/* Search input glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          </div>
          
          {/* Enhanced category buttons */}
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up delay-300">
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                disabled={loading}
                style={{ animationDelay: `${400 + index * 50}ms` }}
                className={`group relative overflow-hidden px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-lg ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white shadow-xl scale-105 animate-gradient'
                    : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 border border-gray-200/50 hover:border-blue-300/50 shadow-md'
                } disabled:opacity-50 disabled:cursor-not-allowed animate-fade-in-up`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <span>{category === 'all' ? '📰' : category === 'technology' ? '💻' : category === 'business' ? '💼' : category === 'entertainment' ? '🎬' : category === 'health' ? '🏥' : category === 'science' ? '🔬' : '⚽'}</span>
                  <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                </span>
                
                {/* Button shine effect */}
                {selectedCategory !== category && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                )}
                
                {/* Selected category glow */}
                {selectedCategory === category && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-30 blur-md animate-pulse"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Error Message */}
      {error && (
        <div className="mb-8 relative group animate-bounce-in">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-2xl blur-sm"></div>
          <div className="relative p-6 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200/50 rounded-2xl flex items-center space-x-4 text-red-700 shadow-lg backdrop-blur-sm">
            <div className="relative">
              <AlertCircle className="h-6 w-6 animate-pulse" />
              <div className="absolute inset-0 bg-red-500/20 rounded-full blur-md animate-pulse"></div>
            </div>
            <span className="flex-1 font-medium">{error}</span>
            <button
              onClick={handleRefresh}
              className="group/retry relative overflow-hidden px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl text-sm hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105 shadow-md font-medium"
            >
              <span className="relative z-10">Retry</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform translate-x-[-100%] group-hover/retry:translate-x-[100%] transition-transform duration-500"></div>
            </button>
          </div>
        </div>
      )}

      {/* Enhanced Featured Section */}
      {!loading && posts.length > 0 && (
        <div className="mb-16 animate-fade-in-up">
        <div className="flex items-center space-x-4 mb-8">
          <div className="relative group">
            <div className="p-3 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-2xl shadow-xl animate-gradient">
              <TrendingUp className="h-7 w-7 text-white animate-bounce" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-300"></div>
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-black text-gray-900 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Featured Story</h2>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-shimmer"></div>
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <div className="w-6 h-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-shimmer" style={{animationDelay: '0.5s'}}></div>
            </div>
          </div>
        </div>
        
        <div className="relative group bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-3xl p-8 text-white shadow-2xl overflow-hidden transform hover:scale-[1.01] transition-all duration-500 animate-gradient">
          {/* Enhanced animated background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-48 h-48 bg-white rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-full blur-xl animate-pulse delay-1000"></div>
          </div>
          
          {/* Floating particles */}
          <div className="absolute top-8 right-8 w-2 h-2 bg-white/40 rounded-full animate-particle-float"></div>
          <div className="absolute top-16 right-16 w-1 h-1 bg-white/30 rounded-full animate-particle-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-8 left-8 w-1.5 h-1.5 bg-white/35 rounded-full animate-particle-float" style={{animationDelay: '2s'}}></div>
          
          <div className="relative flex flex-col lg:flex-row items-center space-y-8 lg:space-y-0 lg:space-x-8">
            <div className="lg:w-1/2 space-y-6">
              <div className="relative">
                <span className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-2xl border border-white/30 shadow-lg">
                  <span className="mr-2">{posts[0].isUserPost ? '👤' : '📰'}</span>
                  {posts[0].isUserPost ? 'User Post' : 'Breaking News'}
                  <div className="ml-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </span>
              </div>
              
              <h3 className="text-3xl lg:text-4xl font-black leading-tight animate-text-glow">{posts[0].title}</h3>
              <p className="text-blue-100 text-lg leading-relaxed opacity-90">{posts[0].excerpt}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-blue-100">
                <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-2 border border-white/20">
                  <div className="relative">
                    <img
                      src={posts[0].author.avatar}
                      alt={posts[0].author.name}
                      className="h-12 w-12 rounded-full object-cover border-2 border-white/50 shadow-lg"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent"></div>
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-white">{posts[0].author.name}</span>
                    <div className="text-xs text-blue-200">Author</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2">
                  <span className="text-sm">⏱️</span>
                  <span className="text-sm font-medium">{posts[0].readTime}</span>
                </div>
                
                {posts[0].source && (
                  <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2">
                    <span className="text-sm">🔗</span>
                    <span className="text-sm font-medium">{posts[0].source}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="lg:w-1/2">
              {posts[0].image && (
                <div className="relative group/image">
                  <img
                    src={posts[0].image}
                    alt={posts[0].title}
                    className="w-full h-72 object-cover rounded-2xl shadow-2xl transform group-hover/image:scale-105 transition-transform duration-500 border-4 border-white/20"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-50"></div>
                </div>
              )}
            </div>
          </div>
        </div>
        </div>
      )}

      {/* Blog Posts Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="h-1 w-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-900">
              {searchTerm ? `🔍 Search Results for "${searchTerm}"` : '📚 Latest Articles'}
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">
              {posts.length} {posts.length === 1 ? 'article' : 'articles'}
            </span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="relative">
              <RefreshCw className="h-16 w-16 mx-auto mb-4 text-blue-600 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              </div>
            </div>
            <p className="text-xl text-gray-600 mb-2 animate-pulse">Loading latest news...</p>
            <p className="text-gray-500 animate-bounce">Fetching real-time updates</p>
            <div className="flex justify-center space-x-1 mt-4">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <div className="relative mb-6">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto mb-4 animate-pulse" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <div className="w-32 h-32 border-4 border-dashed border-gray-300 rounded-full"></div>
              </div>
            </div>
            <p className="text-xl text-gray-600 mb-2">
              {searchTerm ? '🔍 No articles found' : '📰 No news available'}
            </p>
            <p className="text-gray-500">
              {searchTerm ? 'Try adjusting your search criteria' : 'Please try refreshing or check your connection'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <div 
                key={post.id} 
                className="animate-fade-in-up transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Newsletter Signup */}
      <div className="relative bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 rounded-2xl p-8 text-center text-white overflow-hidden shadow-2xl">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
        
        <div className="relative">
          <div className="inline-flex items-center space-x-2 mb-4">
            <span className="text-2xl">🚀</span>
            <h3 className="text-2xl font-bold">Real-Time News Updates</h3>
            <span className="text-2xl">⚡</span>
          </div>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto leading-relaxed">
            Experience live news updates and create your own posts. 
            Join our community of news enthusiasts and content creators.
          </p>
          <div className="max-w-md mx-auto flex space-x-3">
            <div className="relative flex-1">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-white/95 backdrop-blur-sm border border-white/20 transition-all duration-200"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 focus-within:opacity-100 transition-opacity duration-200 pointer-events-none"></div>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-blue-600 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              Get Updates ✨
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Home;
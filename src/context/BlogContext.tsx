import React, { createContext, useContext, useState, useEffect } from 'react';
import { newsApiService, BlogPost } from '../services/newsApi';

interface BlogContextType {
  posts: BlogPost[];
  loading: boolean;
  error: string | null;
  refreshPosts: (category?: string) => Promise<void>;
  searchPosts: (query: string) => Promise<void>;
  addPost: (post: Omit<BlogPost, 'id' | 'createdAt' | 'commentsCount'>) => void;
  getPostById: (id: string) => BlogPost | undefined;
  updatePost: (id: string, updates: Partial<BlogPost>) => void;
  deletePost: (id: string) => void;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (context === undefined) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};

export const BlogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    refreshPosts();
  }, []);

  const refreshPosts = async (category?: string) => {
    setLoading(true);
    setError(null);
    try {
      const newsPosts = await newsApiService.getTopHeadlines(category);
      const userPosts = getUserPosts();
      setPosts([...userPosts, ...newsPosts]);
    } catch (err) {
      setError('Failed to fetch news. Please try again later.');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const searchPosts = async (query: string) => {
    if (!query.trim()) {
      refreshPosts();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const searchResults = await newsApiService.searchNews(query);
      const userPosts = getUserPosts().filter(post => 
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase())
      );
      setPosts([...userPosts, ...searchResults]);
    } catch (err) {
      setError('Failed to search posts. Please try again.');
      console.error('Error searching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const addPost = (postData: Omit<BlogPost, 'id' | 'createdAt' | 'commentsCount'>) => {
    const newPost: BlogPost = {
      ...postData,
      id: `user-${Date.now()}`,
      createdAt: 'Just now',
      commentsCount: 0,
      isUserPost: true
    };

    setPosts(prevPosts => [newPost, ...prevPosts]);
    saveUserPost(newPost);
  };

  const updatePost = (id: string, updates: Partial<BlogPost>) => {
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === id ? { ...post, ...updates } : post
      )
    );

    // Update in localStorage if it's a user post
    const post = posts.find(p => p.id === id);
    if (post?.isUserPost) {
      const updatedPost = { ...post, ...updates };
      updateUserPost(updatedPost);
    }
  };

  const deletePost = (id: string) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== id));
    
    // Remove from localStorage if it's a user post
    const post = posts.find(p => p.id === id);
    if (post?.isUserPost) {
      removeUserPost(id);
    }
  };

  const getPostById = (id: string) => {
    return posts.find(post => post.id === id);
  };

  // Local storage helpers for user posts
  const getUserPosts = (): BlogPost[] => {
    try {
      const stored = localStorage.getItem('userPosts');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const saveUserPost = (post: BlogPost) => {
    const userPosts = getUserPosts();
    const updatedPosts = [post, ...userPosts];
    localStorage.setItem('userPosts', JSON.stringify(updatedPosts));
  };

  const updateUserPost = (updatedPost: BlogPost) => {
    const userPosts = getUserPosts();
    const updatedPosts = userPosts.map(post => 
      post.id === updatedPost.id ? updatedPost : post
    );
    localStorage.setItem('userPosts', JSON.stringify(updatedPosts));
  };

  const removeUserPost = (id: string) => {
    const userPosts = getUserPosts();
    const filteredPosts = userPosts.filter(post => post.id !== id);
    localStorage.setItem('userPosts', JSON.stringify(filteredPosts));
  };

  const value = {
    posts,
    loading,
    error,
    refreshPosts,
    searchPosts,
    addPost,
    getPostById,
    updatePost,
    deletePost
  };

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
};
const NEWS_API_KEY = 'b924122858c442658e44571c0f98c198';
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';

export interface NewsArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  createdAt: string;
  readTime: string;
  commentsCount: number;
  image?: string;
  tags: string[];
  source?: string;
  isUserPost?: boolean;
}

class NewsApiService {
  private async fetchWithProxy(url: string): Promise<Response> {
    // Using a CORS proxy to bypass CORS restrictions
    const proxyUrl = 'https://api.allorigins.win/raw?url=';
    return fetch(proxyUrl + encodeURIComponent(url));
  }

  async getTopHeadlines(category?: string, country: string = 'us'): Promise<BlogPost[]> {
    try {
      const categoryParam = category && category !== 'all' ? `&category=${category.toLowerCase()}` : '';
      const url = `${NEWS_API_BASE_URL}/top-headlines?country=${country}${categoryParam}&apiKey=${NEWS_API_KEY}`;
      
      const response = await this.fetchWithProxy(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: NewsResponse = await response.json();
      
      return this.transformArticlesToBlogPosts(data.articles);
    } catch (error) {
      console.error('Error fetching news:', error);
      // Return fallback data if API fails
      return this.getFallbackPosts();
    }
  }

  async searchNews(query: string): Promise<BlogPost[]> {
    try {
      const url = `${NEWS_API_BASE_URL}/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&apiKey=${NEWS_API_KEY}`;
      
      const response = await this.fetchWithProxy(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: NewsResponse = await response.json();
      
      return this.transformArticlesToBlogPosts(data.articles);
    } catch (error) {
      console.error('Error searching news:', error);
      return [];
    }
  }

  private transformArticlesToBlogPosts(articles: NewsArticle[]): BlogPost[] {
    return articles
      .filter(article => article.title && article.description && article.title !== '[Removed]')
      .map((article, index) => ({
        id: `news-${Date.now()}-${index}`,
        title: article.title,
        excerpt: article.description || 'No description available',
        content: this.generateFullContent(article),
        author: {
          name: article.author || article.source.name || 'News Reporter',
          avatar: this.getRandomAvatar()
        },
        createdAt: this.formatDate(article.publishedAt),
        readTime: this.calculateReadTime(article.content || article.description || ''),
        commentsCount: Math.floor(Math.random() * 50),
        image: article.urlToImage || undefined,
        tags: this.generateTags(article.title, article.description),
        source: article.source.name,
        isUserPost: false
      }));
  }

  private generateFullContent(article: NewsArticle): string {
    const content = article.content || article.description || '';
    const paragraphs = content.split('. ').filter(p => p.length > 20);
    
    let fullContent = `<p>${article.description || ''}</p>`;
    
    if (paragraphs.length > 1) {
      fullContent += paragraphs.map(p => `<p>${p.endsWith('.') ? p : p + '.'}</p>`).join('');
    }
    
    if (article.url) {
      fullContent += `<p><a href="${article.url}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline">Read full article on ${article.source.name}</a></p>`;
    }
    
    return fullContent;
  }

  private generateTags(title: string, description: string | null): string[] {
    const text = `${title} ${description || ''}`.toLowerCase();
    const possibleTags = [
      'technology', 'business', 'politics', 'sports', 'entertainment', 
      'health', 'science', 'world', 'breaking news', 'finance',
      'startup', 'innovation', 'ai', 'crypto', 'climate'
    ];
    
    return possibleTags.filter(tag => text.includes(tag)).slice(0, 3);
  }

  private calculateReadTime(content: string): string {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min read`;
  }

  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    if (diffInHours < 48) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  }

  private getRandomAvatar(): string {
    const avatars = [
      'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=400'
    ];
    return avatars[Math.floor(Math.random() * avatars.length)];
  }

  private getFallbackPosts(): BlogPost[] {
    return [
      {
        id: 'fallback-1',
        title: 'Welcome to Real-Time News Blog',
        excerpt: 'Stay updated with the latest news and create your own posts in this modern blog application.',
        content: '<p>Welcome to our real-time news blog application! Here you can read the latest news from around the world and share your own thoughts and stories.</p><p>This application fetches real-time news data and allows you to create your own posts that will be visible to all users.</p>',
        author: {
          name: 'Blog Admin',
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
        },
        createdAt: 'Today',
        readTime: '2 min read',
        commentsCount: 0,
        image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800',
        tags: ['Welcome', 'News', 'Blog'],
        isUserPost: false
      }
    ];
  }
}

export const newsApiService = new NewsApiService();
import React, { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import Comment from './Comment';
import { useToast } from '../context/ToastContext';

interface CommentType {
  id: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  createdAt: string;
  likes: number;
  isLiked: boolean;
  replies?: CommentType[];
}

interface CommentSectionProps {
  postId: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({ postId }) => {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<CommentType[]>([
    {
      id: '1',
      content: 'This is a fantastic article! Really enjoyed reading about the latest trends in web development.',
      author: {
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      createdAt: '2 hours ago',
      likes: 12,
      isLiked: false,
      replies: [
        {
          id: '2',
          content: 'Totally agree! The section about React 18 features was particularly insightful.',
          author: {
            name: 'Mike Johnson',
            avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400'
          },
          createdAt: '1 hour ago',
          likes: 5,
          isLiked: true
        }
      ]
    },
    {
      id: '3',
      content: 'Great post! Could you write a follow-up about TypeScript best practices?',
      author: {
        name: 'Emily Davis',
        avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      createdAt: '5 hours ago',
      likes: 8,
      isLiked: false
    }
  ]);

  const { showToast } = useToast();

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: CommentType = {
        id: Date.now().toString(),
        content: newComment,
        author: {
          name: 'You',
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
        },
        createdAt: 'Just now',
        likes: 0,
        isLiked: false
      };
      
      setComments([comment, ...comments]);
      setNewComment('');
      showToast('Comment added successfully!', 'success');
    }
  };

  const handleEditComment = (id: string, content: string) => {
    setComments(comments.map(comment => 
      comment.id === id ? { ...comment, content } : comment
    ));
    showToast('Comment updated!', 'success');
  };

  const handleDeleteComment = (id: string) => {
    setComments(comments.filter(comment => comment.id !== id));
    showToast('Comment deleted!', 'info');
  };

  const handleLikeComment = (id: string) => {
    setComments(comments.map(comment => 
      comment.id === id 
        ? { 
            ...comment, 
            isLiked: !comment.isLiked,
            likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1
          } 
        : comment
    ));
  };

  const handleReplyComment = (parentId: string, content: string) => {
    const reply: CommentType = {
      id: Date.now().toString(),
      content,
      author: {
        name: 'You',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      createdAt: 'Just now',
      likes: 0,
      isLiked: false
    };

    setComments(comments.map(comment => 
      comment.id === parentId 
        ? { 
            ...comment, 
            replies: comment.replies ? [...comment.replies, reply] : [reply]
          } 
        : comment
    ));
    showToast('Reply added!', 'success');
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center space-x-2 mb-6">
        <MessageSquare className="h-6 w-6 text-blue-600" />
        <h3 className="text-xl font-bold text-gray-900">
          Comments ({comments.length})
        </h3>
      </div>

      {/* Add Comment Form */}
      <div className="mb-8">
        <div className="bg-gray-50 rounded-lg p-4">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts..."
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none bg-white"
            rows={4}
          />
          <div className="flex justify-end mt-3">
            <button
              onClick={handleAddComment}
              disabled={!newComment.trim()}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
            >
              <Send className="h-4 w-4" />
              <span>Post Comment</span>
            </button>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <Comment
            key={comment.id}
            comment={comment}
            onEdit={handleEditComment}
            onDelete={handleDeleteComment}
            onLike={handleLikeComment}
            onReply={handleReplyComment}
          />
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
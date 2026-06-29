import React, { useState, useEffect } from 'react';
import { getCommentsByPostId, createComment, deleteComment } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { Send, Trash2, MessageSquare, User } from 'lucide-react';
import Spinner from './Spinner';

function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function CommentSection({ postId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchComments = () => {
    getCommentsByPostId(postId)
      .then(res => setComments(res.data))
      .catch(() => setError('Failed to load comments'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchComments(); }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      await createComment(postId, user.id, { content: text });
      setText('');
      fetchComments();
    } catch {
      setError('Failed to post comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await deleteComment(commentId);
      setComments(prev => prev.filter(c => c.id !== commentId));
    } catch {
      setError('Failed to delete comment');
    }
  };

  return (
    <section className="comment-section">
      <h3 className="comment-section-title">
        <MessageSquare size={20} />
        Comments ({comments.length})
      </h3>

      {error && <div className="alert alert-error">{error}</div>}

      {/* New Comment Form */}
      {user && (
        <form className="comment-form" onSubmit={handleSubmit}>
          <div className="comment-form-row">
            <span className="avatar-sm">{user.username[0].toUpperCase()}</span>
            <textarea
              className="comment-input"
              placeholder="Share your thoughts..."
              value={text}
              onChange={e => setText(e.target.value)}
              rows={3}
              disabled={submitting}
              required
            />
          </div>
          <div className="comment-form-actions">
            <button className="btn btn-primary btn-sm" type="submit" disabled={submitting || !text.trim()}>
              {submitting ? 'Posting…' : <><Send size={14} /> Post Comment</>}
            </button>
          </div>
        </form>
      )}

      {/* Comment List */}
      {loading ? (
        <Spinner />
      ) : comments.length === 0 ? (
        <p className="comment-empty">No comments yet. Be the first to comment!</p>
      ) : (
        <div className="comment-list">
          {comments.map(c => (
            <div key={c.id} className="comment-item">
              <div className="comment-item-header">
                <span className="avatar-sm">{c.authorUsername?.[0]?.toUpperCase()}</span>
                <div>
                  <span className="comment-author">{c.authorUsername}</span>
                  <span className="comment-date">{formatDate(c.createdAt)}</span>
                </div>
                {user && user.username === c.authorUsername && (
                  <button className="btn btn-danger btn-xs" onClick={() => handleDelete(c.id)} title="Delete">
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
              <p className="comment-content">{c.content}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

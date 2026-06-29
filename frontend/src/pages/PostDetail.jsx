import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPostById, deletePost } from '../api/api';
import CommentSection from '../components/CommentSection';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Clock, User, Edit, Trash2 } from 'lucide-react';

function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getPostById(id)
      .then(res => setPost(res.data))
      .catch(() => setError('Post not found or you do not have access.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Permanently delete this post?')) return;
    try {
      await deletePost(id);
      navigate('/feed');
    } catch {
      setError('Failed to delete post.');
    }
  };

  if (loading) return <div className="page-center"><Spinner /></div>;

  if (error) return (
    <div className="container" style={{ paddingTop: '4rem' }}>
      <div className="alert alert-error">{error}</div>
      <Link to="/feed" className="btn btn-ghost" style={{ marginTop: '1rem' }}>
        <ArrowLeft size={16} /> Back to Feed
      </Link>
    </div>
  );

  const isAuthor = user && user.username === post.authorUsername;

  return (
    <div className="post-detail-page container">
      {/* Back */}
      <button className="btn btn-ghost btn-sm back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <article className="post-detail">
        {/* Header */}
        <header className="post-detail-header">
          <h1 className="post-detail-title">{post.title}</h1>
          <div className="post-detail-meta">
            <Link to={`/profile/${post.authorUsername}`} className="post-author-link">
              <span className="avatar-md">{post.authorUsername?.[0]?.toUpperCase()}</span>
              <div>
                <span className="post-author-name">{post.authorUsername}</span>
                <span className="post-author-date">
                  <Clock size={12} /> {formatDate(post.createdAt)}
                </span>
              </div>
            </Link>

            {isAuthor && (
              <div className="post-detail-actions">
                <Link to={`/posts/${id}/edit`} className="btn btn-outline btn-sm">
                  <Edit size={14} /> Edit
                </Link>
                <button className="btn btn-danger btn-sm" onClick={handleDelete}>
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Divider */}
        <hr className="post-divider" />

        {/* Content */}
        <div className="post-body">
          {post.content.split('\n').map((paragraph, i) =>
            paragraph ? <p key={i}>{paragraph}</p> : <br key={i} />
          )}
        </div>

        {/* Updated indicator */}
        {post.updatedAt && post.updatedAt !== post.createdAt && (
          <p className="post-updated">
            <Clock size={12} /> Last edited {formatDate(post.updatedAt)}
          </p>
        )}
      </article>

      {/* Comments */}
      <CommentSection postId={parseInt(id)} />
    </div>
  );
}

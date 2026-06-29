import React from 'react';
import { Link } from 'react-router-dom';
import { User, Clock, ArrowRight, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function formatDate(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });
}

function excerpt(text, maxLen = 160) {
  if (!text) return '';
  return text.length > maxLen ? text.slice(0, maxLen) + '…' : text;
}

export default function PostCard({ post, onDelete }) {
  const { user } = useAuth();
  const isAuthor = user && user.username === post.authorUsername;

  return (
    <article className="post-card">
      <div className="post-card-meta">
        <Link to={`/profile/${post.authorUsername}`} className="post-card-author">
          <span className="avatar-sm">{post.authorUsername?.[0]?.toUpperCase()}</span>
          <span>{post.authorUsername}</span>
        </Link>
        <span className="post-card-date">
          <Clock size={13} />
          {formatDate(post.createdAt)}
        </span>
      </div>

      <h2 className="post-card-title">
        <Link to={`/posts/${post.id}`}>{post.title}</Link>
      </h2>
      <p className="post-card-excerpt">{excerpt(post.content)}</p>

      <div className="post-card-footer">
        <Link to={`/posts/${post.id}`} className="btn btn-ghost btn-sm">
          Read More <ArrowRight size={14} />
        </Link>
        {isAuthor && onDelete && (
          <button
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(post.id)}
            title="Delete post"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </article>
  );
}

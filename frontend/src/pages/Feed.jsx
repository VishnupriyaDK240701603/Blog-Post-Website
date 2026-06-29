import React, { useState, useEffect } from 'react';
import { getAllPosts, deletePost } from '../api/api';
import PostCard from '../components/PostCard';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';
import { PenSquare, Search, RefreshCw } from 'lucide-react';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const fetchPosts = () => {
    setLoading(true);
    getAllPosts()
      .then(res => {
        // Sort newest first
        const sorted = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setPosts(sorted);
        setFiltered(sorted);
      })
      .catch(() => setError('Failed to load posts. Make sure the backend is running.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPosts(); }, []);

  // Client-side search filter
  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(posts.filter(p =>
      p.title?.toLowerCase().includes(q) ||
      p.authorUsername?.toLowerCase().includes(q) ||
      p.content?.toLowerCase().includes(q)
    ));
  }, [search, posts]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await deletePost(id);
      setPosts(prev => prev.filter(p => p.id !== id));
    } catch {
      setError('Failed to delete post.');
    }
  };

  return (
    <div className="feed-page container">
      {/* Header */}
      <div className="feed-header">
        <div>
          <h1 className="feed-title">Your Feed</h1>
          <p className="feed-sub">Discover the latest stories from the community</p>
        </div>
        <Link to="/posts/create" className="btn btn-primary">
          <PenSquare size={16} /> Write Post
        </Link>
      </div>

      {/* Search */}
      <div className="search-wrap">
        <Search size={16} className="search-icon" />
        <input
          id="feed-search"
          type="text"
          className="search-input"
          placeholder="Search posts, authors…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search && (
          <button className="search-clear" onClick={() => setSearch('')}>✕</button>
        )}
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
          <button className="btn btn-ghost btn-sm" style={{ marginLeft: '1rem' }} onClick={fetchPosts}>
            <RefreshCw size={14} /> Retry
          </button>
        </div>
      )}

      {loading ? (
        <Spinner />
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <PenSquare size={48} />
          {search ? (
            <p>No posts matching "<strong>{search}</strong>"</p>
          ) : (
            <>
              <p>No posts yet. Be the first to share something!</p>
              <Link to="/posts/create" className="btn btn-primary">Create First Post</Link>
            </>
          )}
        </div>
      ) : (
        <div className="posts-grid">
          {filtered.map(post => (
            <PostCard key={post.id} post={post} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserByUsername, getPostsByUsername, deletePost } from '../api/api';
import PostCard from '../components/PostCard';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { User, Mail, CalendarDays, PenSquare } from 'lucide-react';

function formatJoinDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
}

export default function Profile() {
  const { username } = useParams();
  const { user: currentUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isOwnProfile = currentUser?.username === username;

  useEffect(() => {
    setLoading(true);
    Promise.all([
      getUserByUsername(username),
      getPostsByUsername(username),
    ])
      .then(([userRes, postsRes]) => {
        setProfile(userRes.data);
        const sorted = postsRes.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setPosts(sorted);
      })
      .catch(() => setError('User not found or access denied.'))
      .finally(() => setLoading(false));
  }, [username]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await deletePost(id);
      setPosts(prev => prev.filter(p => p.id !== id));
    } catch {
      setError('Failed to delete post.');
    }
  };

  if (loading) return <div className="page-center"><Spinner /></div>;
  if (error) return <div className="container" style={{ paddingTop: '4rem' }}><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="profile-page container">
      {/* Profile Card */}
      <div className="profile-card glass-card">
        <div className="profile-avatar-lg">
          {profile.username[0].toUpperCase()}
        </div>
        <div className="profile-info">
          <h1 className="profile-username">@{profile.username}</h1>
          <div className="profile-meta">
            <span><Mail size={14} /> {profile.email}</span>
            <span><CalendarDays size={14} /> Joined {formatJoinDate(profile.createdAt)}</span>
            <span><PenSquare size={14} /> {posts.length} post{posts.length !== 1 ? 's' : ''}</span>
          </div>
          {isOwnProfile && (
            <Link to="/posts/create" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
              <PenSquare size={14} /> Write New Post
            </Link>
          )}
        </div>
      </div>

      {/* Posts */}
      <div className="profile-posts">
        <h2 className="profile-posts-title">
          {isOwnProfile ? 'My Posts' : `Posts by ${profile.username}`}
        </h2>
        {posts.length === 0 ? (
          <div className="empty-state">
            <PenSquare size={40} />
            <p>{isOwnProfile ? "You haven't written anything yet." : 'No posts yet.'}</p>
            {isOwnProfile && <Link to="/posts/create" className="btn btn-primary">Write your first post</Link>}
          </div>
        ) : (
          <div className="posts-grid">
            {posts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onDelete={isOwnProfile ? handleDelete : undefined}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

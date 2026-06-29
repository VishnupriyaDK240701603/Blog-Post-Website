import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPostById, updatePost } from '../api/api';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';
import { Save, ArrowLeft, Edit } from 'lucide-react';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [form, setForm] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getPostById(id)
      .then(res => {
        const post = res.data;
        // Only the author can edit
        if (user && user.username !== post.authorUsername) {
          navigate('/feed');
          return;
        }
        setForm({ title: post.title, content: post.content });
      })
      .catch(() => setError('Post not found.'))
      .finally(() => setLoading(false));
  }, [id, user]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError('Both fields are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await updatePost(id, { title: form.title, content: form.content });
      navigate(`/posts/${id}`);
    } catch {
      setError('Failed to save changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page-center"><Spinner /></div>;

  return (
    <div className="editor-page container">
      <button className="btn btn-ghost btn-sm back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <div className="editor-header">
        <Edit size={28} />
        <h1>Edit Post</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form className="editor-form" onSubmit={handleSubmit} id="edit-post-form">
        <div className="form-group">
          <label htmlFor="edit-title" className="form-label">Title</label>
          <input
            id="edit-title"
            name="title"
            type="text"
            className="form-input form-input-lg"
            value={form.title}
            onChange={handleChange}
            required
            maxLength={200}
          />
        </div>

        <div className="form-group">
          <label htmlFor="edit-content" className="form-label">Content</label>
          <textarea
            id="edit-content"
            name="content"
            className="form-input form-textarea"
            value={form.content}
            onChange={handleChange}
            required
            rows={16}
          />
        </div>

        <div className="editor-actions">
          <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>Cancel</button>
          <button id="edit-post-submit" type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : <><Save size={16} /> Save Changes</>}
          </button>
        </div>
      </form>
    </div>
  );
}

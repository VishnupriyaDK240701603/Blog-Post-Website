import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { Send, ArrowLeft, PenSquare } from 'lucide-react';

export default function CreatePost() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError('Both title and content are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await createPost(user.id, { title: form.title, content: form.content });
      navigate(`/posts/${res.data.id}`);
    } catch {
      setError('Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="editor-page container">
      <button className="btn btn-ghost btn-sm back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <div className="editor-header">
        <PenSquare size={28} />
        <h1>Write a New Post</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form className="editor-form" onSubmit={handleSubmit} id="create-post-form">
        <div className="form-group">
          <label htmlFor="post-title" className="form-label">Title</label>
          <input
            id="post-title"
            name="title"
            type="text"
            className="form-input form-input-lg"
            placeholder="Give your post a compelling title…"
            value={form.title}
            onChange={handleChange}
            required
            maxLength={200}
          />
          <span className="char-count">{form.title.length}/200</span>
        </div>

        <div className="form-group">
          <label htmlFor="post-content" className="form-label">Content</label>
          <textarea
            id="post-content"
            name="content"
            className="form-input form-textarea"
            placeholder="Tell your story… (Markdown-like line breaks supported)"
            value={form.content}
            onChange={handleChange}
            required
            rows={16}
          />
          <span className="char-count">{form.content.length} characters</span>
        </div>

        <div className="editor-actions">
          <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
            Cancel
          </button>
          <button id="create-post-submit" type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Publishing…' : <><Send size={16} /> Publish Post</>}
          </button>
        </div>
      </form>
    </div>
  );
}

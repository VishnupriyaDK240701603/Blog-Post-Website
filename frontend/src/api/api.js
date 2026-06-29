import axios from 'axios';

// Axios instance — all requests go through /api (proxied to localhost:8080 in dev)
// withCredentials ensures the HttpOnly jwt_token cookie is sent on every request
const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Auth ──────────────────────────────────────────────────────────────────
export const login = (username, password) =>
  api.post('/auth/login', { username, password });

export const logout = () => api.post('/auth/logout');

// ─── Users ─────────────────────────────────────────────────────────────────
export const register = (userData) => api.post('/users', userData);
export const getUserById = (id) => api.get(`/users/${id}`);
export const getUserByUsername = (username) => api.get(`/users/username/${username}`);
export const getAllUsers = () => api.get('/users');

// ─── Posts ─────────────────────────────────────────────────────────────────
export const getAllPosts = () => api.get('/posts');
export const getPostById = (id) => api.get(`/posts/${id}`);
export const getPostsByUsername = (username) => api.get(`/posts/user/${username}`);
export const createPost = (userId, postData) => api.post(`/posts/user/${userId}`, postData);
export const updatePost = (id, postData) => api.put(`/posts/${id}`, postData);
export const deletePost = (id) => api.delete(`/posts/${id}`);

// ─── Comments ──────────────────────────────────────────────────────────────
export const getCommentsByPostId = (postId) => api.get(`/posts/${postId}/comments`);
export const createComment = (postId, userId, commentData) =>
  api.post(`/posts/${postId}/comments/user/${userId}`, commentData);
export const deleteComment = (commentId) => api.delete(`/comments/${commentId}`);

export default api;

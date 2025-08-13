// src/api/jsonPlaceholder.ts
import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

/* ===== USERS ===== */
export const getUsers = async () => {
  const res = await api.get('/users')
  return res.data
}

/* ===== POSTS ===== */
export const getPosts = async () => {
  const res = await api.get('/posts')
  return res.data
}

export const getPostsByUser = async (userId: number) => {
  const res = await api.get(`/users/${userId}/posts`)
  return res.data
}

export const getPostDetail = async (postId: number) => {
  const res = await api.get(`/posts/${postId}`)
  return res.data
}

export const createPost = async (post: {
  title: string
  body: string
  userId: number
}) => {
  const res = await api.post('/posts', post)
  return res.data
}

export const updatePost = async (
  postId: number,
  post: { title: string; body: string; userId: number }
) => {
  const res = await api.put(`/posts/${postId}`, post)
  return res.data
}

export const deletePost = async (postId: number) => {
  const res = await api.delete(`/posts/${postId}`)
  return res.data
}

/* ===== COMMENTS ===== */
export const getCommentsByPost = async (postId: number) => {
  const res = await api.get(`/posts/${postId}/comments`)
  return res.data
}

export const createComment = async (comment: {
  postId: number
  name: string
  email: string
  body: string
}) => {
  const res = await api.post('/comments', comment)
  return res.data
}

export const deleteComment = async (commentId: number) => {
  const res = await api.delete(`/comments/${commentId}`)
  return res.data
}

/* ===== ALBUMS ===== */
export const getAlbumsByUser = async (userId: number) => {
  const res = await api.get(`/users/${userId}/albums`)
  return res.data
}

/* ===== PHOTOS ===== */
export const getPhotosByAlbum = async (albumId: number) => {
  const res = await api.get(`/albums/${albumId}/photos`)
  return res.data
}

export const getPhotoDetail = async (photoId: number) => {
  const res = await api.get(`/photos/${photoId}`)
  return res.data
}

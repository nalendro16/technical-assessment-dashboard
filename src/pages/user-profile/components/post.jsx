import { Button, message } from 'antd'
import { Pencil, Trash } from 'lucide-react'
import React from 'react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { deletePost, getPostsByUser } from '~/api/jsonPlaceholder'
import PostComponent from '~/components/post-component'

export default function UserProfilePost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [userPosts, setUserPosts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPosts(id)
  }, [id])

  const fetchPosts = async (userId) => {
    setLoading(true)
    try {
      const data = await getPostsByUser(userId)
      setUserPosts(data)
    } catch (err) {
      message.error('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deletePost(id)
      setUserPosts((prev) => prev.filter((post) => post.id !== id))
      message.success('Post berhasil dihapus')
    } catch {
      message.error('Gagal menghapus post')
    }
  }

  return (
    <div className='w-full px-4 h-3/4 mt-4 overflow-y-auto'>
      <Button onClick={() => navigate(`/create-post/${id}`)}>
        Create Post
      </Button>
      {loading
        ? 'loading....'
        : userPosts?.map((item) => (
            <PostComponent
              item={item}
              key={item.id}
              onDelete={() => handleDelete(item.id)}
              onEdit={() => navigate(`/edit-post/${item.id}`)}
              onDetail={() => navigate(`/posts/${item.id}`)}
            />
          ))}
    </div>
  )
}

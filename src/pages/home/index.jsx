import { message } from 'antd'
import { Pencil, Trash } from 'lucide-react'
import React from 'react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deletePost, getPosts } from '~/api/jsonPlaceholder'
import PostComponent from '~/components/post-component'

export default function Home() {
  const navigate = useNavigate()
  const [allPosts, setAllPost] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async (userId) => {
    setLoading(true)
    try {
      const data = await getPosts()
      setAllPost(data)
    } catch (err) {
      message.error('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deletePost(id)
      setAllPost((prev) => prev.filter((post) => post.id !== id))
      message.success('Post berhasil dihapus')
    } catch {
      message.error('Gagal menghapus post')
    }
  }

  return (
    <div>
      <h1 className='mx-4 mt-4'>Profile</h1>

      <div className='max-h-screen overflow-y-auto px-8'>
        {loading
          ? 'Loading...'
          : allPosts?.map((item) => (
              <PostComponent
                item={item}
                key={item.id}
                onDelete={() => handleDelete(item.id)}
                onEdit={() => navigate(`/edit-post/${item.id}`)}
                onDetail={() => navigate(`/posts/${item.id}`)}
              />
            ))}
      </div>
    </div>
  )
}

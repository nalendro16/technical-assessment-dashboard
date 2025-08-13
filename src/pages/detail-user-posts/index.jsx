import { Button, message, Popconfirm } from 'antd'
import { Pencil, Trash } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  deleteComment,
  getCommentsByPost,
  getPostDetail,
} from '~/api/jsonPlaceholder'

export default function DetailUserPost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [comment, setComment] = useState([])
  const [post, setPost] = useState()
  const [loading, setLoading] = useState(false)
  const [loadingComment, setLoadingComment] = useState(false)

  useEffect(() => {
    fetchPosts(id)
    fetchComment(id)
  }, [id])

  const fetchPosts = async (postID) => {
    setLoading(true)
    try {
      const data = await getPostDetail(postID)
      setPost(data)
    } catch (err) {
      message.error('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  const fetchComment = async (postID) => {
    setLoadingComment(true)
    try {
      const data = await getCommentsByPost(postID)
      setComment(data)
    } catch (err) {
      message.error('Gagal memuat data')
    } finally {
      setLoadingComment(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteComment(id)
      setComment((prev) => prev.filter((post) => post.id !== id))
      message.success('Post berhasil dihapus')
    } catch {
      message.error('Gagal menghapus post')
    }
  }

  return (
    <div className='mx-4'>
      {loading ? (
        'Loading...'
      ) : (
        <div>
          <div className='flex flex-col'>
            <span className='my-2 font-semibold text-xl'>
              Detail {post?.title}
            </span>
            <span>{post?.body}</span>
          </div>
        </div>
      )}

      <div className='mt-8'>
        <Button onClick={() => navigate(`/create-comment/${id}`)}>
          Create Post
        </Button>
        <span>Comments: </span>
        {loadingComment
          ? 'Loading...'
          : comment?.map((item) => (
              <div
                className='py-2 flex gap-2 items-center first:mt-4 outline rounded-lg my-2 p-2 flex-col'
                key={item.id}
              >
                <div className='flex items-center justify-between w-full'>
                  <div>
                    <div>{item.name}</div>
                    <div className='cursor-pointer text-sm text-neutral-500'>
                      {item.email}
                    </div>
                  </div>
                  <div className='flex'>
                    <Popconfirm
                      title='Delete the post'
                      description='Are you sure to delete this post?'
                      onConfirm={() => handleDelete(item.id)}
                      onCancel={() => console.log('cancel')}
                      okText='Yes'
                      cancelText='No'
                    >
                      <Trash
                        size={18}
                        className='cursor-pointer text-red-500 hover:text-red-600'
                      />
                    </Popconfirm>

                    <Pencil
                      size={18}
                      className='cursor-pointer text-blue-500 hover:text-blue-600'
                      onClick={() => navigate(`/edit-comment/${item.id}`)}
                    />
                  </div>
                </div>

                <div>
                  <div>Body:</div>
                  <div>{item.body}</div>
                </div>
              </div>
            ))}
      </div>
    </div>
  )
}

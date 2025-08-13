import { message } from 'antd'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPostDetail, updatePost } from '~/api/jsonPlaceholder'

export default function EditPost() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    body: '',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await getPostDetail(Number(id))
        setForm({
          title: data.title,
          body: data.body,
        })
      } catch {
        message.error('Gagal memuat data post')
      }
    }

    if (id) {
      fetchPost()
    }
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await updatePost(Number(id), {
        title: form.title,
        body: form.body,
        userId: id,
      })

      console.log(res)
      message.success('Post berhasil diperbarui')
      navigate(-1)
    } catch {
      message.error('Gagal memperbarui post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='max-w-md mx-auto p-6 shadow rounded-lg'>
      <h1 className='text-2xl font-bold mb-4'>Edit Post</h1>

      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label htmlFor='title' className='block font-medium mb-1'>
            Title
          </label>
          <input
            id='title'
            name='title'
            type='text'
            className='w-full border rounded p-2 text-black focus:outline-none focus:ring focus:ring-blue-300'
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor='body' className='block font-medium mb-1'>
            Body
          </label>
          <textarea
            id='body'
            name='body'
            className='w-full border rounded p-2 text-black focus:outline-none focus:ring focus:ring-blue-300'
            value={form.body}
            onChange={handleChange}
            rows={4}
            required
          />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded disabled:opacity-50'
        >
          {loading ? 'Loading...' : 'Update Post'}
        </button>
      </form>
    </div>
  )
}

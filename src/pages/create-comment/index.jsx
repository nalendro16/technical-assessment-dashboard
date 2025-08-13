import { message } from 'antd'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createComment } from '~/api/jsonPlaceholder'

export default function CreateComment() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    body: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)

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
      const res = await createComment({
        name: form.name,
        email: form.email,
        body: form.body,
        userId: id,
      })

      setForm({
        title: '',
        body: '',
      })
      console.log('res', res)
      message.success('Post berhasil dibuat')
      navigate(-1)
    } catch {
      message.error('Gagal membuat post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='max-w-md mx-auto p-6 shadow rounded-lg'>
      <h1 className='text-2xl font-bold mb-4'>Create Post</h1>

      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label htmlFor='name' className='block font-medium mb-1'>
            Name
          </label>
          <input
            id='name'
            name='name'
            className='text-black'
            type='text'
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor='email' className='block font-medium mb-1'>
            Email
          </label>
          <input
            id='email'
            name='email'
            className='text-black'
            type='text'
            value={form.email}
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
            value={form.body}
            className='text-black'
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
          {loading ? 'Loading...' : 'Create Post'}
        </button>
      </form>
    </div>
  )
}

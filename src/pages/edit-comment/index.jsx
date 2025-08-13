import { message } from 'antd'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function EditComment() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    body: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)

  // Ambil data comment untuk prefill form
  useEffect(() => {
    const fetchComment = async () => {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/comments/${id}`
        )
        const data = await res.json()
        setForm({
          name: data.name,
          email: data.email,
          body: data.body,
        })
      } catch {
        message.error('Gagal memuat comment')
      }
    }
    fetchComment()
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
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/comments/${id}`,
        {
          method: 'PUT',
          body: JSON.stringify(form),
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
          },
        }
      )
      const data = await res.json()
      console.log('res', data)
      message.success('Comment berhasil diupdate')
      navigate(-1)
    } catch {
      message.error('Gagal update comment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='max-w-md mx-auto p-6 shadow rounded-lg'>
      <h1 className='text-2xl font-bold mb-4'>Edit Comment</h1>

      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label htmlFor='name' className='block font-medium mb-1'>
            Name
          </label>
          <input
            id='name'
            name='name'
            className='text-black w-full border rounded px-3 py-2'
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
            className='text-black w-full border rounded px-3 py-2'
            type='email'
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
            className='text-black w-full border rounded px-3 py-2'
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
          {loading ? 'Loading...' : 'Update Comment'}
        </button>
      </form>
    </div>
  )
}

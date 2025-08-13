import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getAlbumsByUser } from '~/api/jsonPlaceholder'

export default function UserProfileAlbums() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [userAlbums, setUserAlbums] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPosts(id)
  }, [id])

  const fetchPosts = async (userId) => {
    setLoading(true)
    try {
      const data = await getAlbumsByUser(userId)
      setUserAlbums(data)
    } catch (err) {
      message.error('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='mx-4'>
      <div className='w-full px-4 h-3/4 mt-4 overflow-y-auto'>
        {loading
          ? 'loading...'
          : userAlbums?.map((item) => (
              <div
                className='py-2 flex gap-2 items-center first:mt-4 outline rounded-lg my-2 p-2'
                key={item.id}
              >
                <span>{item.title}</span>
                <span
                  className='cursor-pointer text-sm text-neutral-500'
                  onClick={() => navigate(`/album/${item.id}/list`)}
                >
                  See albums
                </span>
              </div>
            ))}
      </div>
    </div>
  )
}

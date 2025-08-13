import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPhotosByAlbum } from '~/api/jsonPlaceholder'

export default function ListPhotoAlbums() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [userAlbums, setUserAlbums] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPosts(id)
  }, [id])

  const fetchPosts = async (albumID) => {
    setLoading(true)
    try {
      const data = await getPhotosByAlbum(albumID)
      setUserAlbums(data)
    } catch (err) {
      message.error('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='mx-4'>
      {loading
        ? 'loading...'
        : userAlbums?.map((item) => (
            <div
              className='py-2 flex gap-2 items-center first:mt-4 outline rounded-lg my-2 p-2'
              key={item.id}
            >
              <img
                src={item?.thumbnailUrl}
                alt={item?.url}
                className='outline rounded-md h-10 w-10'
              />
              <span>{item.title}</span>
              <span
                className='cursor-pointer text-sm text-neutral-500'
                onClick={() => navigate(`/photo/${item.id}`)}
              >
                See photos
              </span>
            </div>
          ))}
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPhotoDetail } from '~/api/jsonPlaceholder'

export default function DetailUserPhoto() {
  const { id } = useParams()

  const [photo, setPhoto] = useState()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPosts(id)
  }, [id])

  const fetchPosts = async (albumID) => {
    setLoading(true)
    try {
      const data = await getPhotoDetail(albumID)
      setPhoto(data)
    } catch (err) {
      message.error('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {loading ? (
        'Loading...'
      ) : (
        <div>
          <span>Detail {photo?.title}</span>
          <img
            src={photo?.url}
            alt={photo?.url}
            className='outline rounded-md h-10 w-10'
          />
        </div>
      )}
    </div>
  )
}

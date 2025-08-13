import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUsers } from '~/api/jsonPlaceholder'

const avatarColors = [
  'bg-red-500',
  'bg-blue-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-purple-500',
  'bg-pink-500',
  'bg-indigo-500',
  'bg-teal-500',
]

function getAvatarColor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  const index = Math.abs(hash) % avatarColors.length
  return avatarColors[index]
}

function getInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

export default function RightBar() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const colorClass = getAvatarColor(name)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const data = await getUsers()
      setUsers(data)
    } catch (err) {
      message.error('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  return (
    <aside className='w-1/2 mr-2.5 my-12'>
      <div className='text-lg font-semibold'>Followers</div>
      {loading ? (
        <span>Loading...</span>
      ) : (
        <div className='outline w-full px-4 h-3/4 mt-4 overflow-y-auto rounded-md'>
          {users?.map((item) => (
            <div
              className='py-2 flex gap-2 items-center first:mt-4'
              key={item.id}
            >
              <div
                className={`rounded-full text-white w-10 h-10 flex items-center justify-center ${colorClass} ring-2 ring-white cursor-default`}
              >
                {getInitials(item.name)}
              </div>
              <div className='flex flex-col'>
                <span>{item.name}</span>
                <span
                  className='cursor-pointer text-sm text-neutral-500'
                  onClick={() => navigate(`/${item.id}`)}
                >
                  See profile
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  )
}

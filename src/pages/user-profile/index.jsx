import { Tabs } from 'antd'
import UserProfilePost from './components/post'
import UserProfileAlbums from './components/albums'

const onChange = (key) => {
  console.log(key)
}

const items = [
  {
    key: '1',
    label: 'Posts',
    children: <UserProfilePost />,
  },
  {
    key: '2',
    label: 'Albums',
    children: <UserProfileAlbums />,
  },
]

export default function UserProfile() {
  return (
    <div>
      <h1>User Profile</h1>
      <Tabs
        defaultActiveKey='1'
        items={items}
        onChange={onChange}
        className='text-white'
      />
    </div>
  )
}

import { createBrowserRouter } from 'react-router-dom'

import Home from '~/pages/home'
import MainLayout from '~/layouts/main'
import UserProfile from '~/pages/user-profile'
import ListPhotoAlbums from '~/pages/list-user-albums'
import DetailUserPhoto from '~/pages/detail-user-albums'
import DetailUserPost from '~/pages/detail-user-posts'
import CreatePost from '~/pages/create-post'
import CreateComment from '~/pages/create-comment'
import EditPost from '~/pages/edit-post'
import EditComment from '~/pages/edit-comment'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/:id',
        element: <UserProfile />,
      },
      {
        path: '/album/:id/list',
        element: <ListPhotoAlbums />,
      },
      {
        path: '/photo/:id',
        element: <DetailUserPhoto />,
      },
      {
        path: '/posts/:id',
        element: <DetailUserPost />,
      },
      {
        path: '/create-post/:id',
        element: <CreatePost />,
      },
      {
        path: '/edit-post/:id',
        element: <EditPost />,
      },
      {
        path: '/create-comment/:id',
        element: <CreateComment />,
      },
      {
        path: '/edit-comment/:id',
        element: <EditComment />,
      },
      {
        path: '*',
        element: <div>404 Not Found</div>,
      },
    ],
  },
])

export default routes

import { Outlet } from 'react-router-dom'
import Sidebar from '~/layouts/main/sidebar'
import RightBar from '~/layouts/main/rightbar'
import { ConfigProvider } from 'antd'

export default function MainLayout() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#00b96b',
          borderRadius: 2,
          colorBgContainer: '#fff',
        },
        components: {
          Tabs: { itemColor: '#fff', titleFontSize: 20, cardBg: '#fff' },
        },
      }}
    >
      <div className='mx-auto flex w-full'>
        <Sidebar />
        <main className='flex-1 flex gap-[30px] w-2/3'>
          <main className='fle border-x border-[#2f3336] bg-yellow w-full'>
            <Outlet />
          </main>
          <RightBar />
        </main>
      </div>
    </ConfigProvider>
  )
}

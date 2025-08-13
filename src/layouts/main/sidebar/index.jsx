import Logo from '~/layouts/main/sidebar/logo'
import Menu from '~/layouts/main/sidebar/menu'

export default function Sidebar() {
  return (
    <aside className='w-1/3 min-h-screen px-12  my-12'>
      <Logo />
      <Menu />
    </aside>
  )
}

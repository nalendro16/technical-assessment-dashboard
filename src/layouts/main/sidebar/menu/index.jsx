import { NavLink } from 'react-router-dom'
import classNames from 'classnames'
import { User } from 'lucide-react'

export default function Menu() {
  return (
    <nav className='mt-0.5 mb-1'>
      <NavLink to='/' className='py-1 block group'>
        {({ isActive }) => (
          <div
            className={classNames(
              'p-3 rounded-full transition-colors inline-flex items-center gap-5 group-hover:bg-[#eff3f41a]',
              {
                'font-bold': isActive,
              }
            )}
          >
            {isActive ? <User fill='#fff' /> : <User />}
            <div className='pr-4 text-xl'>Profile</div>
          </div>
        )}
      </NavLink>
    </nav>
  )
}

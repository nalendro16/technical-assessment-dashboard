import React from 'react'
import { Trash, Pencil } from 'lucide-react'
import { Popconfirm } from 'antd'

export default function PostComponent({ item, onDetail, onDelete, onEdit }) {
  return (
    <div className='py-2 flex gap-4 items-center first:mt-4 outline rounded-lg my-2 p-2 justify-between'>
      <span className='font-medium'>{item.title}</span>

      <div className='flex gap-2 items-center'>
        <span
          className='cursor-pointer text-sm text-neutral-500 hover:underline'
          onClick={onDetail}
        >
          Detail
        </span>
        <Popconfirm
          title='Delete the post'
          description='Are you sure to delete this post?'
          onConfirm={onDelete}
          onCancel={() => console.log('cancel')}
          okText='Yes'
          cancelText='No'
        >
          <Trash
            size={18}
            className='cursor-pointer text-red-500 hover:text-red-600'
          />
        </Popconfirm>

        <Pencil
          size={18}
          className='cursor-pointer text-blue-500 hover:text-blue-600'
          onClick={onEdit}
        />
      </div>
    </div>
  )
}

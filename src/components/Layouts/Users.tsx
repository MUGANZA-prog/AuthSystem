import prisma from '@/src/lib/prisma';
import React from 'react'

const Users = async() => {
     const users = await prisma.user.findMany();
  return (
    <div className='bg-white/-80 dark:bg-slate-900/80 backdrop-blur-xl
    border-b border-slate-200/50 dark:border-slate-700/50 py-4 px-6 rounded-2xl'>
      <h1 className="text-2xl font-bold mb-8  text-white">
        Users
      </h1>
      <ol className="list-decimal list-inside font-(family-name:--font-geist-sans)">
        {users.map((user) => (
          <li key={user.id} className="mb-2">
            {user.username}
            {user.email}
            {user.password}
            {user.createdAt.toString()}
          </li>
        ))}
      </ol>
    </div> 
  )
}

export default Users
import React from 'react'
import LoginForm from '@/src/components/LoginForm'
import IMAGE from '@/src/components/images'
import Link from 'next/link'

const RegisterPage = () => {
  return (
    <div className=' bg-gray-50 min-h-screen flex items-center justify-center
     bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50
     dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all
      duration-500'>
        <div className=' bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50
     dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all
      duration-500 flex rounded-2xl shadow-xlg max-w-3xl p-5'>
            <div className='sm:w-1/2 px-16'>
                <h2 className=' font-bold text-2xl text-blue-400'>Login</h2>
                <p className=' text-sm mt-4 text-blue-400'>Please! LogIn here.</p>
                <LoginForm/>

                

                <p className='mt-10 text-md'> Don`t have an account? <Link href="/register" className='text-blue-500 underline'>SignUp</Link></p>
            </div>
            <div className= 'sm:block hidden w-1/2'>
                <IMAGE src= '/img.jpg' alt='image'  />
            </div>
        </div>
    </div>
  )
}

export default RegisterPage
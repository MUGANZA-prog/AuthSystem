import React from 'react'


type props = {
    email?: boolean
}
const Form = ({email = true}: props) => {
  return (
    <form action="" className='flex flex-col gap-4'>

        <input className=' p-3 text-black text-md bg-white mt-8 rounded-xl border' type="text" placeholder='username' />
        {email && <input className=' p-3 text-black text-md bg-white rounded-xl border' type="email" placeholder='email' />}
        <input className=' p-3 text-black text-md bg-white rounded-xl border' type="password" placeholder='password' />

        <button className=' bg-blue-400 rounded-xl text-white py-2'>SignUp!</button>
        
    </form>
  )
}

export default Form
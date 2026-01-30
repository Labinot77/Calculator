import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-amber-50 flex justify-between items-center'>
        <h1 className='text-2xl font-bold p-4'>
            Calculator
        </h1>

        <div>
            <Link href="/auth" className='bg-amber-400 text-white px-4 py-2 rounded-md mr-4'>
                Sign In
            </Link>
        </div>
    </div>
  )
}

export default Navbar
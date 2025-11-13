import React from 'react'
import { MoveDownRight } from 'lucide-react'

const Nav = () => {
  return (
    <div className='flex justify-between p-4 mx-8'>
        <h4 className='uppercase bg-black p-2 rounded-full text-white'>target audience</h4>
        <h4 className='flex justify-center items-center gap-1.5 uppercase bg-gray-200 rounded-full p-2'><MoveDownRight size={15} />digital banking platform</h4>
    </div>
  )
}

export default Nav
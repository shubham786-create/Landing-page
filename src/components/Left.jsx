import React from 'react'
import {ArrowUpRight} from 'lucide-react'

const Left = () => {
  return (
    <div className=' w-[35%] flex flex-col justify-around'>
        <div className="flex flex-col gap-5">
            <h2 className='font-bold text-5xl mx-8  leading-[1.2em]'>Prospective <br /><span>customer</span><br />segmentation</h2>
            <p className='text-xl m-8 font-semibold '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque deleniti, ad repellat cumque quasi commodi rerum officiis perferendis soluta dolorem?</p>
        </div>
        <div className='mx-8'><ArrowUpRight size={50} /></div>
    </div>
  )
}

export default Left
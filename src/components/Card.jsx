import React from 'react'
import {ArrowRight} from 'lucide-react'
const Card = (props) => {
    console.log(props.image)

  return (
    <div className='h-[80%]  border-2 w-[30%] m-2  shrink-0 bg-center bg-cover rounded-2xl' style={{backgroundImage:`url(${props.image})`}}>
        <div className='w-full h-full flex shrink-0 flex-col justify-between bg-black/40 rounded-2xl'>
       <h1 className='bg-white w-12 h-12 rounded-full flex justify-center items-center shadow-2xl shadow-gray-400 p-3 m-8 font-semibold'>{props.index}</h1>
       <div className="flex flex-col">
        <p className='mb-16 p-3 text-white self-start'>{props.content}</p>
        <div className='flex justify-between m-8'>
            <div className='bg-violet-800 text-white p-2 rounded-xl' style={{backgroundColor:props.color}}>{props.tag}</div>
            <button className='p-3 w-10 h-10 rounded-full bg-violet-800 flex justify-center items-center' style={{backgroundColor:props.color}}><ArrowRight color='white' /></button>
        </div>
       </div>
    </div>
    </div>
  )
}

export default Card
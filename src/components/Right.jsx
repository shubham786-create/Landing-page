import React from 'react'
import Card from './Card'
const cards=[
    {
      index:1,
      content:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Esse sit soluta corrupti velit veniam amet?",
      image:"https://images.pexels.com/photos/7693223/pexels-photo-7693223.jpeg",
      color:"purple",
      tag:"Satisfied"
    },
    {
      index:2,
      content:"Fugit, dicta laboriosam. Nobis distinctio, ex consequuntur fuga praesentium, debitis dolorem sit esse",
      image:"https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg",
      color:"green",
      tag:"Undeserved"
    },
    {
      index:3,
      content:"velit veniam amet perferendis sapiente quod velit reiciendis corporis harum, quae est",
      image:"https://images.pexels.com/photos/7222938/pexels-photo-7222938.jpeg",
      color:"violet",
      tag:"Underbanked"
    },
     {
      index:1,
      content:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Esse sit soluta corrupti velit veniam amet?",
      image:"https://images.pexels.com/photos/7693223/pexels-photo-7693223.jpeg",
      color:"purple",
      tag:"Satisfied"
    },

]

const Right = () => {
  return (
    
    <div className='w-[65%] h-full flex items-center overflow-x-scroll no-scrollbar '>
      { cards.map(function(element,index){
         return (
        
          <Card key={index} index={element.index} content={element.content} image={element.image} color={element.color} tag={element.tag} />
        
         )
      })
      
}
    </div>
  )
}

export default Right
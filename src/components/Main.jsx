import Left from './Left'
import Right from './Right'

import React from 'react'

const Main = () => {
  return (
    <div className=' mx-10 my-2 flex  flex-row h-[85vh] justify-between gap-5'>
      <Left />
      <Right />  
    </div>
  )
}

export default Main
import React from 'react'

const Textbox = ({children,id,glass}) => {
  if(glass){
    return(
      <div id={id} className='border border-black p-2 rounded-4 w-100 shadow-lg h-100 glassDiv'>{children}</div>
    )
  }
  return (
    <div id={id} className='border border-black p-2 rounded-4 w-100 shadow-sm h-100'>{children}</div>
  )
}

export default Textbox
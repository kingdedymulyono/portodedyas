import React from 'react'

const Flex = ({children,id}) => {
  return (
    <div className='d-flex flex-column justify-content-center gap-2' id={id}>{children}</div>
  )
}

export default Flex
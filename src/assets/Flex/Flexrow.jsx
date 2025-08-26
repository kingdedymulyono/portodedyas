import React from 'react'

const Flexrow = ({children,id}) => {
    return (
        <div className='d-flex flex-row flexRow justify-content-center gap-2' id={id}>{children}</div>

    )
}

export default Flexrow
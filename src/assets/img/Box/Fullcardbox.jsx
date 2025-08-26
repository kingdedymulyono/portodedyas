import React from 'react'
const Fullcardbox = (prop) => {
    if (prop.img) {
        if (prop.level) {
            let levelClass = ''
            if (prop.level.toLowerCase() == 'beginner') {
                levelClass += ' text-success'
            } else if (prop.level.toLowerCase() == 'intermediate') {
                levelClass += ' text-warning'
            } else if (prop.level.toLowerCase() == 'advance') {
                levelClass += ' text-danger'
            }
            return (
                <div data-aos={prop.anim} data-aos-delay={prop.delay} className="border border-black p-2 rounded-4 w-100 shadow-sm d-flex align-items-center flex-column phoneCardBox">
                    <img src={prop.img} className="skillImg" />
                    <h3 className='fw-bold'>{prop.title}</h3>
                    <span className='text-secondary fs-6'>Level : <span className={levelClass}>{prop.level}</span></span>
                    <p className='m-0 fs-6 fw-light'>{prop.text}</p>
                </div>
            )
        }
        return (
            <div data-aos={prop.anim} data-aos-delay={prop.delay} className="border border-black p-2 rounded-4 w-100 shadow-sm d-flex align-items-center flex-column">
                <img src={prop.img} className="skillImg" />
                <h5>{prop.title}</h5>
                <p className='m-0 fw-light'>{prop.text}</p>
            </div>
        )
    }
    return (
        <div data-aos={prop.anim} data-aos-delay={prop.delay} className="border border-black p-2 rounded-4 w-100 shadow-sm">
            <h5>{prop.title}</h5>
            <p className='m-0 fw-light'>{prop.text}</p>
        </div>
    )
}

export default Fullcardbox
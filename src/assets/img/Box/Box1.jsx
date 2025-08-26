import React from 'react'
import Box from './Box'
import Flex from '../../Flex/Flexcol'
import Flexrow from '../../Flex/Flexrow'
import dedyasImg from '../../../../public/dedyas.png'

const Box1 = () => {
    window.addEventListener("load", function () {
        this.document.querySelectorAll(".placeholder").forEach(function (ph) {
            ph.classList.remove("placeholder")
        })
    })
    return (
        <>
            <Box id="box1">
                <Flexrow id="topDiv">
                    <div className="w-50 halfDiv m-4">
                        <Flex>
                            <h4 className='m-0 text-white fw-light'>FrontEnd Dev</h4>
                            <h1 className='m-0 text-white fw-bold'>HELLO , IM  </h1>
                            <h1 className='m-0 text-white fw-bold'>DEDYAS</h1>
                            <button id='btn1'
                                className='p-2 px-3 mt-2 my-auto rounded-pill border-2 border-light w-75'>
                                <span className='mx-2'>
                                    <a className=' text-decoration-none' href="https://github.com/kingdedymulyono">
                                        Visit me on GIthub
                                    </a>
                                </span>
                            </button>
                        </Flex>
                    </div>

                    <div className="w-50 halfDiv my-4">
                        <div className=" d-flex justify-content-center">
                            <img className='placeholder boxImg bg-light-subtle rounded-circle w-50' src={dedyasImg} alt="" />
                        </div>
                    </div>
                </Flexrow>
                <div className="w-100 fadeBox mt-4">
                </div>
            </Box>
            <h2 className='text-center'>Swipe Up ⬆️</h2>
            <i>
                <h4 className='text-center w-75 mx-auto my-5 py-3 fw-light'>"Always be a <strong className='fw-bold'>better</strong> version of yourself than <strong className='fw-bold'>yesterday</strong>"</h4>
            </i>
            <h5 className=' w-75 mx-auto fw-light'>
                <span className=' text-center'>
                    Hello 👋 my name is <b className=' fw-bold'>DEDYAS,</b><br />
                </span>
                I am a junior developer studying front-end development and want to master Android development in the future.I have my own unique Tagline.
                My tagline is "Ingin Menjadi Frontend Handal (namun) Enggan Desain" <br />
                <span className=' text-center fw-bold'>~IMFHED~</span>
            </h5>
        </>
    )
}
export default Box1
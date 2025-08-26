import React from 'react'
import Flexcol from '../../Flex/Flexcol'
import Flexrow from '../../Flex/Flexrow'
const Footer = () => {
  return (
    <>
      <div id='footer'
        className=' bg-secondary-subtle text-white'>
        <div className="reverseFadeBox"></div>
        <br />
        <div className="p-2">
          <Flexrow id="flexjca">
            <div className="">
              <Flexcol>
                <span className=' fw-bold'>About Me</span>
                <span>Amba</span>
                <span>Tukam</span>
                <span>Ohhh</span>
              </Flexcol>
            </div>
            <div className="">
              <Flexcol>
                <span className="fw-bold">Social Media</span>
                <a href=''>Amba</a>
                <a href=''>Sing</a>
                <a href=''>Hpmhh</a>
              </Flexcol>
            </div>
            <div className="">
              <Flexcol>
                <span className="fw-bold">Project </span>
                <span>Amba</span>
                <span>Tunat</span>
                <span>AAAAA</span>
              </Flexcol>
            </div>
          </Flexrow>

        </div>
      </div>
      <p className='text-white bg-black w-100 p-4 m-0'>{new Date().getFullYear()} Dedyas</p>
    </>
  )
}

export default Footer
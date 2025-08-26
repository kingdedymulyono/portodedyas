import React from 'react'
import Box from './Box'
import Flexcol from '../../Flex/Flexcol'
import Fullcardbox from './Fullcardbox'
import Flex from '../../Flex/Flexcol'
import Flexrow from '../../Flex/Flexrow'
import html from '../../../../public/html.png'
import css from '../../../../public/css.png'
import js from '../../../../public/js.png'
import php from '../../../../public/php.png'

const Box4 = () => {
  let textD=[];
  textD.push("Menguasai struktur dasar dan semantik elemen HTML5. Mampu membangun tata letak halaman web yang kompleks dan terorganisir dengan baik");
  textD.push("Terampil dalam menata dan mendesain antarmuka pengguna yang responsif. Mengerti konsep-konsep seperti Flexbox, Grid, dan animasi dasar untuk menciptakan tampilan yang menarik.")
  textD.push("Sangat mahir dalam JavaScript, termasuk penggunaan konsep asinkron seperti async/await. Mampu mengembangkan aplikasi web interaktif, dinamis, dan berperforma tinggi")
  textD.push("Memiliki pemahaman dasar tentang sintaks dan alur kerja PHP. Baru mulai mempelajari cara menggunakan PHP untuk skrip sisi server sederhana.")
  return (
    <div className="box4" id="box4">
      <h2 className='text-center fw-medium'>
        SKILLS
      </h2>
      <div className="w-75 mx-auto skillBox">
        <Flexcol id="skillFlex">
          <Flexrow>
            <Fullcardbox img={html} title='HTML' text={textD[0]} level='Intermediate'/>
            <Fullcardbox img={css} title='CSS' text={textD[1]} level='Intermediate'/>
          </Flexrow>
          <Flexrow>
            <Fullcardbox img={js} title='JS' text={textD[2]} level='Advance'/>
            <Fullcardbox img={php} title='PHP' text={textD[3]} level='Beginner'/>
          </Flexrow>
        </Flexcol>
      </div>
    </div>
  )
}

export default Box4
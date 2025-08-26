import React, { useState } from 'react'
import Flex from '../../Flex/Flexcol'
import diddy from '../../../../public/diddy.jpeg'
import drake from '../../../../public/drake.jpeg'
import eipstein from '../../../../public/eipstein.jpeg'
import kendrik from '../../../../public/kendrik.jpeg'
import joe from '../../../../public/joe.jpeg'
import Flexrow from '../../Flex/Flexrow'
import Box from '../Box/Box'
import Fullcardbox from './Fullcardbox'
import Textbox from './Textbox'
const Box3 = () => {
    var [i, updI] = useState(0)
    let arrProject = [];
    let img = [];
    let arrText = [];
    arrProject.push("ToDo List");
    arrProject.push("Age Calculator");
    arrProject.push("Reverse Ngl");
    arrProject.push("Class Website");
    arrProject.push("Graduation Text");

    img.push(diddy, drake, eipstein, kendrik, joe)

    arrText.push(`Aplikasi ini membantumu untuk mengatur daftar tugas harian. Kamu bisa menambah, menandai selesai, dan menghapus tugas yang sudah tidak diperlukan. Aplikasi ini cocok untuk siapa saja yang ingin lebih terorganisir dan tidak melewatkan tenggat waktu penting.`)
    arrText.push(`Mau tahu berapa usiamu dalam hitungan hari, bulan, atau tahun? Proyek ini bisa menjawabnya dengan cepat. Cukup masukkan tanggal lahirmu dan aplikasi akan menampilkan usiamu secara akurat, lengkap dengan informasi menarik lainnya seperti berapa hari lagi sampai ulang tahunmu berikutnya.`)
    arrText.push(`Proyek ini adalah alat sederhana untuk melihat balasan anonim yang dikirim melalui NGL Link. Dengan memasukkan tautan NGL, kamu bisa melihat nama pengguna atau akun yang mengirim pesan tersebut. Ini bisa menjadi alat yang menarik untuk mengungkap siapa yang mengirim pesan rahasia padamu.`)
    arrText.push(`Situs web ini dirancang khusus untuk keperluan kelas, tempat semua informasi penting bisa diakses dengan mudah. Kamu dapat menemukan jadwal pelajaran, materi kuliah, pengumuman, dan mungkin juga forum diskusi. Situs ini berfungsi sebagai pusat informasi digital yang terintegrasi untuk seluruh anggota kelas.`)
    arrText.push(`Aplikasi ini membantumu untuk membuat ucapan kelulusan yang unik dan berkesan. Kamu bisa memilih dari berbagai template, menambahkan kutipan, dan menyesuaikannya dengan gaya pribadimu. Ini adalah cara yang cepat dan kreatif untuk mengucapkan selamat kepada teman atau orang terdekat yang baru saja lulus.`)
    let val1 = '<-'
    let val2 = '->'

    const handlePrev = () => {
        if (i <= 0) {
            return
        } else {
            updI(i -= 1)
        }
    }
    const handleNext = () => {
        if (i >= (arrProject.length - 1)) {
            return
        } else {
            updI(i += 1)
        }
    }
    return (
        <>
            <div id="bgbox3">
                <div className="reverseFadeBox"></div>
                <div className="d-flex justify-content-center">
                    <div className="p-4" id='box3'>
                        <div className="glass p-3 rounded-5">

                            <Flexrow id="reverseFlex1">
                                <Flex>
                                    <Textbox glass={true}>
                                        <div className="textBox1">
                                            {arrText[i]}
                                        </div>
                                    </Textbox>
                                </Flex>
                                <div>
                                    <Flex>
                                        <Textbox glass={true}>
                                            <figure className='d-flex flex-column'>
                                                <img src={img[i]} className='rounded-2 projectImg m-0' />
                                            </figure>
                                        </Textbox>
                                        <Textbox glass={true}>
                                            <Flexrow id='noRow1'>
                                                <button
                                                    className='actionBtn border border-black text-black'
                                                    id="prev"
                                                    onClick={() => { handlePrev() }}>{val1}</button>
                                                <div className='p-2 w-50 text-center'>
                                                    <Textbox>
                                                        {arrProject[i]}
                                                    </Textbox>
                                                </div>
                                                <button
                                                    className='actionBtn border border-black text-black'
                                                    id="next"
                                                    onClick={() => { handleNext() }}>{val2}</button>
                                            </Flexrow>
                                        </Textbox>
                                    </Flex>
                                </div>
                            </Flexrow>
                        </div>
                    </div>
                </div>
                <div className="fadeBox"></div>
            </div>
        </>
    )
}

export default Box3
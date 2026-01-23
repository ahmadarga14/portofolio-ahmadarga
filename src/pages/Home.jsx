import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

import '../styles/Home.css'
import Tutor from "../components/Tutor"
import Partners from "../components/Partners"
import Contact from "../components/Contact"

function Home() {
    return (
        <>
            <Navbar />
            {/* home */}
            <div className='wrapper'>
                <img src="https://img.freepik.com/free-vector/web-development-programmer-engineering-coding-website-augmented-reality-interface-screens-developer-project-engineer-programming-software-application-design-cartoon-illustration_107791-3863.jpg?size=626&ext=jpg&ga=GA1.2.1769275626.1605867161" />
                <div className="kolom">
                    <p className="deskripsi">Belajar Programming #dirumahaja</p>
                    <h2>Tetap Sehat, Tetap Semangat</h2>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nesciunt, nobis.</p>
                    <p><a href="" className="tbl-pink">Pelajari Lebih Lanjut</a></p>
                </div>
            </div>
            {/* courses */}
            <section id="courses">
                <div class="kolom">
                    <p class="deskripsi">You Will Need This</p>
                    <h2>Online Courses</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed deserunt voluptatibus possimus blanditiis reiciendis. Qui, facilis! Delectus exercitationem dolores sapiente?</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed deserunt voluptatibus possimus blanditiis reiciendis. Qui, facilis! Delectus exercitationem dolores sapiente?</p>
                    <p><a href="" class="tbl-biru">Pelajari Lebih Lanjut</a></p>
                </div>
                <img src="https://img.freepik.com/free-vector/online-learning-isometric-concept_1284-17947.jpg?size=626&ext=jpg&ga=GA1.2.1769275626.1605867161" />
            </section>
            {/* TUTORS */}
            <section id="tutors">
                <div class="tengah">
                    <div class="kolom">
                        <p class="deskripsi">Our Top Tutors</p>
                        <h2>Tutors</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad, optio!</p>
                    </div>
                </div>
            </section>
            <Tutor />
            {/* Partners */}
            <section id="partners">
                <div class="tengah">
                    <div class="kolom">
                        <p class="deskripsi">Our Top Partners</p>
                        <h2>Partners</h2>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi magni tempore expedita sequi. Similique rerum doloremque impedit saepe atque maxime.</p>
                    </div>
                </div>
            </section>
            <Partners />
            <Footer />
            <Contact />

        </>
    )
}

export default Home

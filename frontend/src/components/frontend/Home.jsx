import React from 'react'
import ServiceImg from '../../assets/images/construction1.jpg'
import ConstructionImg from '../../assets/images/construction2.jpg'
import BlogImg from '../../assets/images/construction2.jpg'
import Icon1 from '../../assets/images/icon-1.svg'
import Icon2 from '../../assets/images/icon-2.svg'
import Icon3 from '../../assets/images/icon-3.svg'
import logophp from '../../assets/images/logophph.png'
import logolaravel from '../../assets/images/logolaravel.png'
import logoreact from '../../assets/images/logoreact.png'
import logojs from '../../assets/images/logojs.png'
import Header from '../common/Header';
import Footer from '../common/Footer';
import 'swiper/css';
import 'swiper/css/pagination';
import About from '../common/About'
import Testimonial from '../common/Testimonial'

const Home = () => {
  return (
    <>
      <Header/>
      <main>
        {/* HERO SECTION */}
        <section className='section-1'>
          <div className='hero d-flex align-items-center'>
            <div className='container-fluid'>
              <div className='text-center'>
                <span>Welcome to Our Portofolio Website</span>
                <h1>Crafting dreams with<br/>precision and excellence.</h1>
                  <div>
                    <a className='btn btn-primary'>Contact Now</a>
                    <a className='btn btn-secondary ms-2'  href='/Projects'>View Projects</a>                 
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT US SECTION */}
        <About/>

        {/* OUR SERVICES SECTION */}
        <section className='section-3 bg-light py-5'>
          <div className='container-fluid py-5'>
            <div className='section-header text-center'>
              <span>Layanan yang tersedia</span>
              <h2>Bahasa dan framework yang tersedia</h2> 
            </div>
            <div className='row'>
              <div className='col-md-3 col-lg-3'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={logoreact} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>React Js</h3>
                      </div>
                      <div className='service-content'>
                        <p>React JS adalah library JavaScript untuk membangun antarmuka pengguna (UI), terutama pada aplikasi web satu halaman (SPA). React menggunakan konsep komponen, sehingga kode lebih terstruktur dan mudah digunakan kembali. Library ini sangat cepat karena menggunakan Virtual DOM untuk memperbarui tampilan secara efisien.</p>
                      </div>
                      <a href="#" className='btn btn-primary'>Read More</a>
                    </div>
                </div>
              </div>
              <div className='col-md-3 col-lg-3'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={logolaravel} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Laravel</h3>
                      </div>
                      <div className='service-content'>
                        <p>Laravel adalah framework PHP yang dirancang untuk mempermudah dan mempercepat pengembangan aplikasi web.</p>
                      </div>
                      <a href="#" className='btn btn-primary'>Read More</a>
                    </div>
                </div>
              </div>
              <div className='col-md-3 col-lg-3'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={logophp} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>PHP</h3>
                      </div>
                      <div className='service-content'>
                        <p>PHP adalah bahasa pemrograman server-side yang digunakan untuk membangun halaman web dinamis.
                        PHP memproses data di server sebelum ditampilkan ke pengguna melalui browser.
                        Sering digunakan untuk mengelola database, formulir, login, dan sistem web lainnya.</p>
                      </div>
                      <a href="#" className='btn btn-primary'>Read More</a>
                    </div>
                </div>
              </div>
              <div className='col-md-3 col-lg-3'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={logojs} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Javascript</h3>
                      </div>
                      <div className='service-content'>
                        <p>JavaScript adalah bahasa pemrograman untuk membuat halaman web interaktif.
                        Digunakan bersama HTML dan CSS untuk membangun tampilan dan fungsi web.
                        Berjalan di browser dan bisa menangani event seperti klik atau input.</p>
                      </div>
                      <a href="#" className='btn btn-primary'>Read More</a>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className='section-4 py-5'>
          <div className='container py-5'>
            <div className='section-header text-center'>
              <span>Why Choose Us</span>
              <h2>Discover our wide variety of projects</h2>
              <p>Created in close partnership with our clients and collaborators, this approach merges industry expertise,<br/>
              decades of experience, innovation, and flexibility to consistently deliver excellence.</p>
            </div>
            <div className='row pt-4'>
              <div className='col-md-4'>
                <div className='card shadow border-0 p-4'>
                  <div className='card-icon'>
                    <img src={Icon1} alt="" />
                  </div>
                  <div className='card-title mt-3'>
                    <h3>Cutting Edge Solutions</h3>
                  </div>
                  <p>Small actions create big impacts. It all begins and ends with each employee commiting to safer work practices daily, ensuring they return home safely</p>
                </div>
              </div>
              <div className='col-md-4'>
                <div className='card shadow border-0 p-4'>
                  <div className='card-icon'>
                    <img src={Icon2} alt="" />
                  </div>
                  <div className='card-title mt-3'>
                    <h3>Cutting Edge Solutions</h3>
                  </div>
                  <p>Small actions create big impacts. It all begins and ends with each employee commiting to safer work practices daily, ensuring they return home safely</p>
                </div>
              </div>
              <div className='col-md-4'>
                <div className='card shadow border-0 p-4'>
                  <div className='card-icon'>
                    <img src={Icon3} alt="" />
                  </div>
                  <div className='card-title mt-3'>
                    <h3>Cutting Edge Solutions</h3>
                  </div>
                  <p>Small actions create big impacts. It all begins and ends with each employee commiting to safer work practices daily, ensuring they return home safely</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR PROJECTS SECTION */}
        <section className='section-3 bg-light py-5'>
          <div className='container-fluid py-5'>
            <div className='section-header text-center'>
              <span>Our Projects</span>
              <h2>Discover our diverse range of projects</h2>
              <p>We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.</p>
            </div>
            <div className='row'>
              <div className='col-md-3 col-lg-3'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={ServiceImg} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Kolkata Project</h3>
                      </div>
                      <div className='service-content'>
                        <p>Specialty construction is a niche sector within the construction industry that focuses on projects requiring specialized skills, materials, and techniques.</p>
                      </div>
                      <a href="#" className='btn btn-primary'>Read More</a>
                    </div>
                </div>
              </div>
              <div className='col-md-3 col-lg-3'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={ServiceImg} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Service Construction</h3>
                      </div>
                      <div className='service-content'>
                        <p>Specialty construction is a niche sector within the construction industry that focuses on projects requiring specialized skills, materials, and techniques.</p>
                      </div>
                      <a href="#" className='btn btn-primary'>Read More</a>
                    </div>
                </div>
              </div>
              <div className='col-md-3 col-lg-3'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={ConstructionImg} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Service Construction</h3>
                      </div>
                      <div className='service-content'>
                        <p>Specialty construction is a niche sector within the construction industry that focuses on projects requiring specialized skills, materials, and techniques.</p>
                      </div>
                      <a href="#" className='btn btn-primary'>Read More</a>
                    </div>
                </div>
              </div>
              <div className='col-md-3 col-lg-3'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={ServiceImg} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Service Construction</h3>
                      </div>
                      <div className='service-content'>
                        <p>Specialty construction is a niche sector within the construction industry that focuses on projects requiring specialized skills, materials, and techniques.</p>
                      </div>
                      <a href="#" className='btn btn-primary'>Read More</a>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL SECTION */}
        <Testimonial/>

        <section className='section-6 bg-light py-5'>
          <div className='container'>
            <div className='section-header text-center'>
              <span>Blog & News</span>
              <h2>Articles & blog posts</h2>
              <p>We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.</p>
            </div>
            <div className='row pt-3'>
              <div className='col-md-4'>
                <div className='card shadow border-0'>
                  <div className='card-img-top'>
                    <img src={BlogImg} alt="" className='w-100'/>
                  </div>
                  <div className='card-body p-4'>
                    <div className='mb-3'>
                      <a href="#" className='title'>Dummy blog title</a>
                    </div>
                    <a href="#" className='btn btn-mini'>Read More</a>
                  </div>
                </div>
              </div>
              <div className='col-md-4'>
                <div className='card shadow border-0'>
                  <div className='card-img-top'>
                    <img src={BlogImg} alt="" className='w-100'/>
                  </div>
                  <div className='card-body p-4'>
                    <div className='mb-3'>
                      <a href="#" className='title'>Dummy blog title</a>
                    </div>
                    <a href="#" className='btn btn-mini'>Read More</a>
                  </div>
                </div>
              </div>
              <div className='col-md-4'>
                <div className='card shadow border-0'>
                  <div className='card-img-top'>
                    <img src={BlogImg} alt="" className='w-100'/>
                  </div>
                  <div className='card-body p-4'>
                    <div className='mb-3'>
                      <a href="#" className='title'>Dummy blog title</a>
                    </div>
                    <a href="#" className='btn btn-mini'>Read More</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer/>
    </>
  )
}

export default Home
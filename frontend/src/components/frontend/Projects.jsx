import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import Hero from '../common/Hero'
import web1 from '../../assets/images/web1.jpeg'
import web2 from '../../assets/images/web2.jpg' 
import web3 from '../../assets/images/web3.jpeg'
import web4 from '../../assets/images/web4.jpeg'
import web5 from '../../assets/images/web5.jpg'
import web6 from '../../assets/images/web6.jpeg' 
import ServiceImg from '../../assets/images/construction1.jpg'
import ConstructionImg from '../../assets/images/construction2.jpg'

const Projects = () => {
  return (
    <>
        <Header/>
        <main>
            <Hero preHeading='Quality. Integrity.Value'
              heading='Our Projects'
              text='We excel at transforming visions into reality<br />through outstanding craftsmanship and precise.'
            />

        <section className='section-3 bg-light py-5'>
          <div className='container py-5'>
            <div className='section-header text-center'>
              <span>Our Projects</span>
              <h2>Discover our diverse range of projects</h2>
              <p>We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.</p>
            </div>
            <div className='row'>
              <div className='col-md-4 col-lg-4'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={web1} alt="" className='w-100'/>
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
              <div className='col-md-4 col-lg-4'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={web2} alt="" className='w-100'/>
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
              <div className='col-md-4 col-lg-4'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={web3} alt="" className='w-100'/>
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
              <div className='col-md-4 col-lg-4'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={web4} alt="" className='w-100'/>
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
                            <div className='col-md-4 col-lg-4'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={web5} alt="" className='w-100'/>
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
                            <div className='col-md-4 col-lg-4'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={web6} alt="" className='w-100'/>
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

        </main>
        <Footer/>
    </>
  )
}

export default Projects
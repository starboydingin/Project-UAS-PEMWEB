import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import Hero from '../common/Hero'
import logophp from '../../assets/images/logophph.png'
import logolaravel from '../../assets/images/logolaravel.png'
import logoreact from '../../assets/images/logoreact.png'
import logojs from '../../assets/images/logojs.png'
import logobs from '../../assets/images/logobs.png'
import logotl from '../../assets/images/logotl.png'
import ServiceImg from '../../assets/images/construction1.jpg'

const Services = () => {
  return (
    <>
        <Header/>
        
        <Hero preHeading='Quality. Integrity.Value'
              heading='Services'
              text='We excel at transforming visions into reality<br />through outstanding craftsmanship and precise.'
        />

        <section className='section-3 bg-light py-5'>
          <div className='container py-5'>
            <div className='section-header text-center'>
              <span>Our Services</span>
              <h2>Our Construction Services</h2>
              <p>We offer a diverse array of construction services, spanning residential, commercial, and industrial projects.</p>
            </div>
            <div className='row'>
              <div className='col-md-4 col-lg-4'>
                <div className='item'>
                  <div className='service-image'>
                    <img src={logojs} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Javascript</h3>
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
                    <img src={logophp} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>PHP</h3>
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
                    <img src={logolaravel} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Laravel</h3>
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
                    <img src={logoreact} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>React JS</h3>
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
                    <img src={logobs} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Bootstrap</h3>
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
                    <img src={logotl} alt="" className='w-100'/>
                  </div>
                    <div className='service-body'>
                      <div className='service-title'>
                        <h3>Tailwind</h3>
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

        <Footer/>
    </>
  )
}

export default Services
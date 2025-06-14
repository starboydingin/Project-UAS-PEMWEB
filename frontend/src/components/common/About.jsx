import React from 'react'
import AboutImg from '../../assets/images/kerjakom.jpg';

const About = () => {
  return (
        <section className='section-2 py-5'>
          <div className='container'>
            <div className='row'>
              <div className='col-md-6'>
                <img src={AboutImg} className='w-100'/>
              </div>

              <div className='col-md-6'>
                <span>About Us</span>
                <h2>Crafting Clean Code for a Better Web</h2>
                <p>Building digital solutions that endure goes beyond writing functional code — it demands thoughtful architecture, modular design, and clean implementation. Just like physical structures, resilient software is grounded in strong foundations: maintainable codebases, scalable systems, and reliable performance.</p>

                <p>By combining modern technologies with lessons learned from legacy systems, We focus on creating applications that are not only efficient today but adaptable for tomorrow.</p>
              </div>
            </div>
          </div>
        </section>
  )
}

export default About
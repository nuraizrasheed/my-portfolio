import React from 'react'
import './about.css'
import ME from '../../assets/me-about.jpg'
import { FaAward } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { GoProjectSymlink } from "react-icons/go";

const About = () => {
  return (
    <section id='about'>
      <h5>Get to know</h5>
      <h2>About Me</h2>

      <div className="container about__container">

        {/* LEFT SIDE */}
        <div className="about__me">
          <div className="about__me-image">
            <img src={ME} alt="About Me" />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="about__content">

          <div className="about__cards">
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>Experience</h5>
              <small>3+ Years Working</small>
            </article>

            <article className="about__card">
              <FiUsers className="about__icon" />
              <h5>Clients</h5>
              <small>300+ Worldwide</small>
            </article>

            <article className="about__card">
              <GoProjectSymlink className="about__icon" />
              <h5>Projects</h5>
              <small>500+ Completed</small>
            </article>
          </div>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Optio iste laboriosam est consectetur possimus, ea quo reiciendis 
            consequuntur, labore nostrum similique.
          </p>

          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>

        </div>

      </div>
    </section>
  )
}

export default About

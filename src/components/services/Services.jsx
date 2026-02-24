import React from 'react'
import './services.css'
import { BsCheckLg } from "react-icons/bs";

const Services = () => {
  return (
    <section id='services'> 
      <h5>What I Offer</h5>
      <h2>Services</h2>

      <div className="container services__container">

        {/* UI/UX DESIGN */}
        <article className="service">
          <div className="service__head">
            <h3>UI / UX Design</h3>
          </div>

          <ul className="service__list">
            <li>
              <BsCheckLg className="service__list-icon" />
              <p>User-centered interface design for web & mobile apps</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Wireframing and interactive prototyping</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Modern, clean, and responsive layouts</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Improving usability and user experience flow</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Design consistency with brand guidelines</p>
            </li>
          </ul>
        </article>

        {/* WEB DEVELOPMENT */}
        <article className="service">
          <div className="service__head">
            <h3>Web Development</h3>
          </div>

          <ul className="service__list">
            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Responsive websites using React & modern CSS</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Full-stack MERN applications (MongoDB, Express, React, Node)</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>REST APIs and backend integration</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Performance optimization & clean code practices</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Authentication, forms, and database handling</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Deployment & hosting support</p>
            </li>
          </ul>
        </article>

        {/* CONTENT CREATION */}
        <article className="service">
          <div className="service__head">
            <h3>Content Creation</h3>
          </div>

          <ul className="service__list">
            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Website content writing & structuring</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Technical documentation & project descriptions</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>SEO-friendly content for better visibility</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Portfolio & product content optimization</p>
            </li>

            <li>
              <BsCheckLg className="service__list-icon" />
              <p>Clear and engaging user-focused messaging</p>
            </li>
          </ul>
        </article>

      </div>
    </section>
  )
}

export default Services

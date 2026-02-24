import React from 'react'
import './portfolio.css'
import IMG1 from '../../assets/portfolio1.jpg'
import IMG2 from '../../assets/portfolio2.jpg'
import IMG3 from '../../assets/portfolio3.jpg'
import IMG4 from '../../assets/portfolio4.jpg'
import IMG5 from '../../assets/portfolio5.png'
import IMG6 from '../../assets/portfolio6.jpg'

const data = [
  {
    id: 1,
    image: IMG1,
    title: 'Cryptocurrency Visualization & Evolution',
    github: 'https://github.com/nuraiz/crypto-visualization',
    demo: 'https://dribbble.com/shots/27060590'
  },
  {
    id: 2,
    image: IMG2,
    title: 'E-commerce Dashboard UI',
    github: 'https://github.com/nuraiz/ecommerce-dashboard',
    demo: 'https://dribbble.com/shots/27060612'
  },
  {
    id: 3,
    image: IMG3,
    title: 'MERN Stack Portfolio Website',
    github: 'https://github.com/nuraiz/mern-portfolio',
    demo: 'https://dribbble.com/shots/27060645'
  },
  {
    id: 4,
    image: IMG4,
    title: 'Healthcare Management System',
    github: 'https://github.com/nuraiz/healthcare-system',
    demo: 'https://dribbble.com/shots/27060678'
  },
  {
    id: 5,
    image: IMG5,
    title: 'Social Media Analytics Tool',
    github: 'https://github.com/nuraiz/social-analytics',
    demo: 'https://dribbble.com/shots/27060701'
  },
  {
    id: 6,
    image: IMG6,
    title: 'Online Learning Platform UI',
    github: 'https://github.com/nuraiz/online-learning',
    demo: 'https://dribbble.com/shots/27060733'
  }
]

const Portfolio = () => {
  return (
    <section id="portfolio">
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>

      <div className="container portfolio__container">
        {data.map(({ id, image, title, github, demo }) => (
          <article key={id} className="portfolio__item">
            <div className="portfolio__item-image">
              <img src={image} alt={title} />
            </div>

            <h3>{title}</h3>

            <div className="portfolio__item-cta">
              <a
                href={github}
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                href={demo}
                className="btn btn-primary"
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Portfolio

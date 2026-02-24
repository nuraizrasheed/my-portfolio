import React from 'react'
import './testimonials.css'
import AVTR1 from '../../assets/avatar1.jpg'
import AVTR2 from '../../assets/avatar2.jpg'
import AVTR3 from '../../assets/avatar3.jpg'
import AVTR4 from '../../assets/avatar4.jpg'

// import Swiper core and required modules
import { Pagination,  } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';

import 'swiper/css/pagination';


const data = [
  {
    avatar: AVTR1,
    name: 'Tina Snow',
    review:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora id consectetur, quis fuga recusandae aut.'
  },
  {
    avatar: AVTR2,
    name: 'John Carter',
    review:
      'Professional and reliable developer. The project was delivered on time with excellent quality.'
  },
  {
    avatar: AVTR3,
    name: 'Ayesha Khan',
    review:
      'Amazing experience working together. Very responsive and skilled in modern web technologies.'
  },
  {
    avatar: AVTR4,
    name: 'Michael Brown',
    review:
      'Clean code, great UI, and smooth communication throughout the project. Highly recommended.'
  }
  
];





const Testimonials = () => {
  return (
     <section id='testimonials'> 
     <h5>Review from Clients</h5>
     <h2>Testimonials</h2>
     <Swiper className="container testiomonials__container" modules={[ Pagination]}
      spaceBetween={40}
      slidesPerView={1}
   
      pagination={{ clickable: true }}>
      {
        data.map(({avatar, name, review}, index) => {
          return(

            <SwiperSlide key={index} className="testimonials">
              <div className="client__avatar">
                <img src={avatar} />
              </div>
              <h5 className="client__name">{name}</h5>
              <small className="client__review">{review}</small>
            </SwiperSlide>
          )
        })
        }
      </Swiper>
</section>
  )
}

export default Testimonials

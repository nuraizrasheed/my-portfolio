import React from 'react'
import './contacts.css'
import { MdEmail } from "react-icons/md";
import { FaFacebookMessenger } from "react-icons/fa";
import { FaSquareWhatsapp } from "react-icons/fa6";
import { useRef } from 'react';
import emailjs from '@emailjs/browser';


const Contacts = () => {
  const form=useRef();
  const sendEmail = (e) => {
  e.preventDefault();

  emailjs.sendForm(
    'service_y9gvkfq',
    'template_98gdb8f',
    form.current,
    'zwWuMBgsrrte1ziFl'
  ).then(
    () => {
      alert('Message sent successfully!');
      e.target.reset();
    },
    (error) => {
      console.log(error.text);
      alert('Something went wrong!');
    }
  );
};









  return (
    <section id='contact'> 
    <h5>Get in Touch</h5>
    <h2>Contact Me</h2>
    <div className="container contact__container">
      <div className="contact__options">
        <article className="contact__option">
          <MdEmail />

          <h4>Email</h4>
          <h5>nuraizrasheed99@gmail.com</h5>
          <a href="mailto:nuraizrasheed99@gmail.com" target="_blank">Contact us through Mail </a>


        </article>
        
        <article className="contact__option">
         <FaFacebookMessenger className='contact__option-icon' />

          <h4>Messenger</h4>
          <h5>Nuraiz Raheed</h5>
          <a href="https://m.me/NuraizRasheed"  target="_blank">Contact us through Messenger</a>


        </article>

        
        <article className="contact__option">
         <FaSquareWhatsapp  className='contact__option-icon'/>

          <h4>WhatsApp</h4>
          <h5>(+92)3074262518</h5>
          <a
  href="https://wa.me/923074262518"
  target="_blank"
  rel="noreferrer"
>
  Contact us through WhatsApp
</a>



        </article>
 
      </div>
      <form ref={form} onSubmit={sendEmail}>
        <input type="text" name='name' placeholder= 'Your Full Name'  required/>
        <input type="text" name='email' placeholder='Your Email'  required/>
        <textarea name="message" rows="7" placeholder='your message' required ></textarea>
        <button type='submit' className="btn btn-primary">Message us</button>
      </form>


    </div>
    
    
    
    
    
     </section>
  )
}

export default Contacts

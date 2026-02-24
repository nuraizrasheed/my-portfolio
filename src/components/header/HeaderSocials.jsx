import React from 'react'
import { GrLinkedin } from "react-icons/gr";
import { FaGithub } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";

const HeaderSocials = () => {
  return (
    <div className='header__socials'>
        <a href="https://likedin.com" target="_blank"><GrLinkedin /></a>
        <a href="https://github.com" target="_blank"><FaGithub /></a>
        <a href="https://google.com" target="_blank"><FaGoogle />
</a>
      
    </div>
  )
}

export default HeaderSocials

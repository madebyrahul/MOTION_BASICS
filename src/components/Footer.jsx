import React from 'react'
import {SOCIAL_MEDIA_LINKS} from "../constants"

const Footer = () => {
  return (
    <div className='mt-20 mb-8'>
       <div className="flex items-center justify-center gap-8">
            {
                SOCIAL_MEDIA_LINKS.map((link,index)=>(
                     <a key={index} href={link.href} target="_blank" rel='noopener noreferrer' >{link.icon}</a>
                ))
            }
       </div>
       <p className="mt-8 text-center tracking-tighter text-neutral-500">
          &copy;Rahul_Kumar. All rights reserved.
       </p>
    </div>
  )
}

export default Footer

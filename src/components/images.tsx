import React from 'react'
import Image from 'next/image'
 type props = {
    src: string,
    alt: string

 }
const IMAGE = ({src, alt} : props) => {
  return (
    <Image
     src = {src}
     alt = {alt}
     width={800}
     height={800}
     className= " rounded-2xl h-full"
    />
  )
}

export default IMAGE
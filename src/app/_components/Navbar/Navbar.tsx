'use client'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

export default function Navbar() {

    const [shownav, setShownav] = useState(false)



  return <>
  <nav className={`bg-black transition-all duration-700 fixed h-screen flex ${shownav?"":"-translate-x-62.5"} z-50`}>
    <div className='text-white px-5 mt-5 flex flex-col justify-between'>
     <div>
           <ul className={`${shownav?"":"mt-40"} transition-all duration-700`}>
            <li className='my-4'><Link onClick={()=>setShownav(!shownav)} href={"/search"}>Search</Link></li>
            <li className='my-4'><Link onClick={()=>setShownav(!shownav)} href={"/categories"}>Categories</Link></li>
            <li className='my-4'><Link onClick={()=>setShownav(!shownav)} href={"/area"}>Area</Link></li>
            <li className='my-4'><Link onClick={()=>setShownav(!shownav)} href={"/ingredients"}>Ingredients</Link></li>
            <li className='my-4'><Link onClick={()=>setShownav(!shownav)} href={"/contactus"}>Contact us</Link></li>
        </ul>
     </div>

        <div className='py-5'>
            <ul className='flex'>
                <li><i className="cursor-pointer fa-brands fa-facebook"></i></li>
                <li><i className="cursor-pointer fa-brands fa-twitter"></i></li>
                <li><i className="cursor-pointer fa-solid fa-globe"></i></li>
            </ul>
            <p >Copyright Â© 2019 All Rights<br/> Reserved.</p>
        </div>
    </div>
    <div className='bg-white flex flex-col justify-between items-center p-2.5'>
        <div>
<Link href={"/"}>
        <Image src={"/logo.png"} width={50} height={50} alt='logo'/>
</Link>
        </div>
        <i onClick={()=>setShownav(!shownav)} className={ shownav?"fa-solid fa-x cursor-pointer text-3xl":`fa-solid fa-bars cursor-pointer text-3xl`}></i>
        <ul>
            <li><i className="cursor-pointer fa-solid fa-globe"></i></li>
            <li><i className="cursor-pointer fa-solid fa-share-nodes"></i></li>
        </ul>
    </div>
  </nav>
  </>
}

// import Image from 'next/image'
// import Link from 'next/link'
// import React from 'react'

// export default function Navbar() {

//     const links=<>
//     <Link href={'/'} className='mx-2'>Home</Link>
//     <Link href={'/allproducts'} className='mx-2'> All Products </Link>
//     <Link href={'/addproducts'} className='mx-2'> Add Products </Link>


   
  
//     </>

//   return (
//     <div className='bg-gray-400 fixed top-0 w-full z-50 '><div className="navbar shadow-sm ">
//   <div className="navbar-start lg:ml-20">
//     <div className="dropdown">
//         <div className='items-center flex'>

//       <Image src={'https://i.ibb.co.com/rR8r6Hsc/online-shopping.png'} alt='icon' height={60} width={60}/>
//       <a className="btn btn-ghost text-2xl">NextShop</a>
//       </div>
//       <ul
//         tabIndex={0}
//         className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
//  {links}
//       </ul>
//     </div>
//   </div>
//   <div className="navbar-center hidden lg:flex">
//     <ul className="menu menu-horizontal px-1">
//       {links}
//     </ul>
//   </div>
//   <div className="navbar-end lg:mr-20">
//     <Link href={'/register'}>
    
//     <button className="btn mx-2 bg-blue-500 px-5 rounded-2xl">Register</button>
//     </Link>
//     <Link href={'/login'}>
    
//     <button className="btn bg-blue-500 px-5 rounded-2xl">Login</button>
//     </Link>
//   </div>
// </div></div>
//   )
// }



"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const flag = localStorage.getItem("loggedIn");
    setIsLoggedIn(flag === "true");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setIsLoggedIn(false);
    router.push("/login");
  };

  return (
    <div className='bg-gray-400 fixed top-0 w-full z-50'>
      <div className="navbar shadow-sm">
        <div className="navbar-start lg:ml-20 flex items-center">
          <Image src={'https://i.ibb.co/rR8r6Hsc/online-shopping.png'} alt='icon' height={60} width={60}/>
          <span className="text-2xl font-bold ml-2">NextShop</span>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/allproducts">All Products</Link></li>
            {isLoggedIn && <li><Link href="/addproducts">Add Products</Link></li>}
          </ul>
        </div>
        <div className="navbar-end lg:mr-20">
          {!isLoggedIn ? (
            <>
              <Link href="/register"><button className="btn mx-2 bg-blue-500 px-5 rounded-2xl">Register</button></Link>
              <Link href="/login"><button className="btn bg-blue-500 px-5 rounded-2xl">Login</button></Link>
            </>
          ) : (
            <button className="btn bg-red-500 px-5 rounded-2xl" onClick={handleLogout}>Logout</button>
          )}
        </div>
      </div>
    </div>
  );
}

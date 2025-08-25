import React from 'react'
import HomeProducts from './components/HomeProducts'
import Banner from '@/components/Banner'

export default function Home() {
  return (
    <div>
     <Banner></Banner>
     <div className='mt-20 mb-40'>

     <HomeProducts></HomeProducts>
     </div>
    </div>
  )
}

import React from 'react'
import banner from '../assets/banner.jpg'

const MidBanner = () => {
  return (
    <div className="bg-gray-100 md:py-24">
      <div className='relative max-w-7xl mx-auto md:rounded-2xl pt-28 bg-cover bg-center h-125 md:h-150 overflow-hidden' style={{backgroundImage: `url(${banner}`, backgrondPosition: 'center', backgroundAttachment: 'fixed'}}>
        <div className='absolute inset-0 bg-black/60 md:rounded-2xl bg:opacity-50 flex flex-col text-center text-white items-center justify-center'>
        <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-4'>Next-Gen Products at Your fingertips</h1>
        <p className='text-lg md:text-xl mb-6 max-w-3xl'>Discover the latest tech innovations with unbeatable prices and free shipping on all orders.</p>
        <button className='bg-red-500 hover:bg-red-600 text-white font-semibold py-4 px-5 md:py-4 md:px-6 rounded-lg transition duration-300'>Shop Now</button>
        </div>
      </div>
    </div>
  )
}

export default MidBanner

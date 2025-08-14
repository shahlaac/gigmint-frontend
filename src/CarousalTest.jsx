import React from 'react'
import { Carousel } from 'flowbite-react'

function CarousalTest() {
  return (
      <div className="w-full h-64 sm:h-80 xl:h-96 2xl:h-[500px]">
      <Carousel slide={true} indicators={true}>
        <div className="flex items-center justify-center h-full bg-red-500 text-white text-2xl font-bold">
          Slide 1
        </div>
        <div className="flex items-center justify-center h-full bg-green-500 text-white text-2xl font-bold">
          Slide 2
        </div>
        <div className="flex items-center justify-center h-full bg-blue-500 text-white text-2xl font-bold">
          Slide 3
        </div>
      </Carousel>
    </div>
  )
}

export default CarousalTest

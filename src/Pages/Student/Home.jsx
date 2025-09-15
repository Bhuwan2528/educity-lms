import React, { useEffect } from 'react'
import Hero from '../../Components/Student/Hero'
import Companies from '../../Components/Student/Companies'
import CoursesSection from '../../Components/Student/CoursesSection'
import Testimonials from '../../Components/Student/Testimonials'

const Home = () => {

  useEffect(()=>{
        alert("welcome to home page")
    },[])

  return (
    <div className='flex flex-col items-center space-y-7'>
        <Hero/>
        <Companies/>
        <CoursesSection/>
        <Testimonials/>
    </div>
  )
}

export default Home
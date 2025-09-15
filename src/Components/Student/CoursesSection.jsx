import React, { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../../Context/AppContext'
import CourseCard from './CourseCard'

const CoursesSection = () => {

    const {allCourses} = useContext(AppContext)

    

  return (
    <div className='py-16 md:px-40 px-80'>
        <h2 className='text-3xl text-center font-medium text-gray-800'>Learn from the best</h2>
        <p className='text-sm md:text-center textgray500 mt-3'>Discover our top-rated courses across various categories. From coding and design to <br /> business and wellness, our courses are crafted to deliver results.</p>

        <div className='grid grid-cols-4 px-4 md:px-0 md:my-16 my-10 gap-4'>
            {allCourses.slice(0,4).map((course, index)=> <CourseCard key = {index} course = {course} />)}
        </div>

        <div className='flex justify-center mt-6'>
            <Link 
                to={'/course-list'} 
                onClick={()=>scrollTo(0,0)}
                className='text-gray-500 border border-gray-500/30 px-10 py-3 rounded text-center'
            >
                Show All Courses
            </Link>
        </div>
    </div>
  )
}

export default CoursesSection
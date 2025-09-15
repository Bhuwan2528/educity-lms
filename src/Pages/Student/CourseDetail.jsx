import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../../Context/AppContext';
import Loading from '../../Components/Student/Loading';
import { assets } from '../../assets/assets';
import humanizeDuration from 'humanize-duration';
import YouTube from 'react-youtube';

const CourseDetail = () => {

    const {id} = useParams()

    const [courseData, setCourseData] = useState(null);
    const [openSection, setOpenSection] = useState({});
    const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false);
    const [playerData, setPlayerData] = useState(null);

    const {allCourses,calculateChapterTime, calculateCourseDuration, calculateNoOfLectures, currency} = useContext(AppContext)

    const fetchCourseData = async()=>{
        const findCourse = allCourses.find(course => course._id === id)
        setCourseData(findCourse);
    }

    useEffect(() => {
        fetchCourseData()
    }, [allCourses, id])

    const toggleSection = (index) => {
        setOpenSection((prev) => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

  return courseData ?  (
    <>
    <div className='flex md:flex-row flex-col-reverse gap-10 relative items-start justify-between md:px-36 px-8 md:pt-30 pt-20 text-left'>
        
        <div className="absolute top-0 left-0 w-full min-h-1/2 -z-10 bg-gradient-to-b from-cyan-100/70"></div>

        {/* left column */}
        <div className='max-w-xl z-10 text-gray-500'>
            <h1 className='text-3xl font-semibold text-gray-800'>{courseData.courseTitle}</h1>
            <p className='pt-4 md:text-base text-sm' dangerouslySetInnerHTML={{__html: courseData.courseDescription.slice(0,200)}}></p>


            {/* REVIEW AND RATING */}

            <div className='flex items-center space-x-2 pt-3 pb-1 text-sm'>
                <p>4.5</p>
                <div className='flex'>
                    {[...Array(5)].map((_,i)=>(<img key={i} src={assets.star}
                    className='w-3.5 h-3.5' />))}
                </div>
                <p className='text-gray-500'>22</p>

                <p className=''>3 Students</p>
             </div>
             <p className='text-sm'>Course By <span className='text-blue-600 underline'>GreatStack</span></p>

             <div className='pt-8 textgray-800'>
                <h2 className='text-xl font-semibold'>Course Structure</h2>

                <div className='pt-5'>
                        {courseData.courseContent.map((chapter, index)=> (
                            <div key={index} className='border border-gray-300 bg-white mb-2 rounded'>
                                <div className='flex items-center justify-between px-4 py-3 cursor-pointer select-none' onClick={()=> toggleSection(index)}>
                                    <div className='flex items-center gap-2'>
                                        <img className={`transform transition-transform ${openSection[index] ? 'rotate-180' : ''}`}
                                         src={assets.down_arrow_icon} />
                                        <p className='font-medium md:text-base text-sm'>{chapter.chapterTitle}</p>
                                    </div>
                                    <p className='text-sm md:text-default'>{chapter.chapterContent.length} lectures - {calculateChapterTime(chapter)}</p>
                                </div>

                                <div className={`overflow-hidden transition-all duration-300 ${openSection[index] ? 'max-h-96' : 'max-h-0'}`}>
                                    <ul className='list-disc md:pl-10 pl-4 pr-4 py-2 text-gray-600 border-t border-gray-300'>
                                    {chapter.chapterContent.map((lecture,i) => (
                                        <li key={i} className='flex items-start gap-2 py-1'>
                                            <img src={assets.play_icon} className='w-4 h-4 mt-1' />
                                            <div className='flex items-center justify-between w-full text-gray-800 text-xs md:text-default'>
                                                <p>{lecture.lectureTitle}</p>
                                                <div className='flex gap-2'>
                                                    {lecture.isPreviewFree && <p className='text-blue-500 cursor-pointer' onClick={()=> setPlayerData({
                                                        videoId: lecture.lectureUrl.split('/').pop()
                                                    })}>Preview</p>}
                                                    <p>{humanizeDuration(lecture.lectureDuration *60*1000, {units: ['h', 'm']})}</p>
                                                </div>
                                            </div>
                                        </li>
                                    ))}</ul>
                                </div>
                            </div>
                        ))}
                </div>
             </div>

            <div className='py-20 text-sm md:text-default'>
                <h3 className='text-xl font-semibold text-gray-800'>Course Description</h3>
                <p className='pt-3 rich-text' dangerouslySetInnerHTML={{__html: courseData.courseDescription}}></p>
            </div>

        </div>

        {/* right column */}
        <div className='max-w-lg z-10 shadow-custom-card rounded-t md:rounded-none overflow-hidden bg-gray-100 min-w-[300px]  '>
            {
                playerData 
                ? <YouTube videoId={playerData.videoId} opts={{playerVars:{autoplay: 1}}} iframeClassName='w-full aspect-video'/>
                :<img src={courseData.courseThumbnail} alt="" />
            }
            
            <div className='p-5'>
                <div className='flex items-center gap-2'>
                    <img src={assets.time_left_clock_icon} className='w-3.5' />
                    <p className='text-red-500'> <span className='font-medium'>5 days</span>  Left at this price</p>
                </div>

                <div className='flex gap-3 items-center'>
                    <p className='text-gray-800 md:text-4xl text-2xl font-semibold'>{currency} {(courseData.coursePrice - courseData.discount * courseData.coursePrice /100).toFixed(2)}</p>
                    <p className='md:text-lg text-gray-500 line-thrigh'>{currency}{courseData.coursePrice}</p>
                    <p className='md:text-lg text-gray-500 line-thrigh'>{courseData.discount}% off</p>
                </div>
                <div className='flex items-center space-x-2 pt-3 pb-1 text-sm'>
                <p>4.5</p>
                <div className='flex'>
                    {[...Array(5)].map((_,i)=>(<img key={i} src={assets.star}
                    className='w-3.5 h-3.5' />))}
                </div>
                <p className='text-gray-500'>22</p>

                <p className=''>3 Students</p>
             </div>
             <p className='text-sm'>Course By <span className='text-blue-600 underline'>GreatStack</span></p>
                <p className='pt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa quibusdam similique qui atque, placeat quam omnis nostrum incidunt iure eveniet delectus soluta rerum tempore cumque suscipit facilis velit dolor itaque.</p>

                <button className='md:mmt-6 mt-4 w-full py-3 rounded bg-blue-600 text-white font-medium'>
                {isAlreadyEnrolled ? 'Already Enrolled' : 'Enroll Now'}</button>

            </div>
        </div>
    </div>
    </>
  ) : <Loading />
}

export default CourseDetail
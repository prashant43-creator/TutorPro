import React from 'react'

import { useParams } from 'react-router-dom'
import ReviewForm from '../../Reviews/ReviewForm'
import TeacherInfo from '../../Reviews/TeacherInfo'
import TeacherReviews from '../../Reviews/Reviews'

const TeacherDetails = () => {

  const {teacherProfileId} = useParams()
  console.log(teacherProfileId)
  return (
    <div className="min-h-screen bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Container to hold Teacher Info and future sections like Reviews */}
      <div className="  space-y-6">
        
        {/* Teacher Info Section */}
        <TeacherInfo />
        <ReviewForm teacherProfileId={teacherProfileId} />
        <TeacherReviews teacherProfileId={teacherProfileId}/>
      </div>
    </div>
  )
}

export default TeacherDetails
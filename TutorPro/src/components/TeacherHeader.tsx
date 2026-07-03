import React, { useContext } from 'react'
import Context from '../Context'
import { Button } from 'antd'


const TeacherHeader = () => {

    const {session} = useContext(Context)
   

  return (
    <div className='h-30 '>
         <div className='flex justify-between  gap-2 max-w-11/12'>
            <div className='flex gap-3  flex-col px-5'>
              <h1 className='text-5xl font-mono '>Welcome Back</h1>
            <h1 className='text-4xl font-mono text-yellow-600 ml-7'>{session.fullname} </h1>
            </div>

            {/* <div>
                <Button type='primary' className='py-5!' >Find a new Teacher</Button>
            </div> */}
            
         </div>
         {/* <div className='mt-5 '>
            <h1 className='text-xl text-white/20 font-medium'>Track your booked tuition classes, monitor approval status from teachers, and manage your overall learning schedule in one place</h1>
         </div> */}
         
    </div>
  )
}

export default TeacherHeader
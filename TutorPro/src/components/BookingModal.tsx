import { Button, Card, Checkbox, Modal } from 'antd'
import React, { useState, type FC } from 'react'
import HttpInterceptor from '../lib/HttpInterceptor'

interface BookingModelInterface {
     teacher: any
     onClose: ()=> void
}

const BookingModal:FC<BookingModelInterface> = ({teacher,onClose}) => {

    const [selectedSlot, setselectedSlot] = useState("") 
    const [isModalOpen, setisModalOpen] = useState(true)
    const [loading, setloading] = useState(false)

const AvailableSlots = [
      { value: "Morning", label: 'Morning', className: 'label-1' },
      { value: "Afternoon", label: 'Afternoon', className: 'label-2' },
      { value: "Evening", label: 'Evening', className: 'label-3' }
  ]

  const ConfirmBooking = async() => { 
      if(!selectedSlot)
          alert("Please select one slot!")
          
        try{
            const {data} = await HttpInterceptor.post("/booking/create", {
               teacherProfileId : teacher._id,
               slot: selectedSlot,
               subject: teacher.subject
            })

           
        }  
        catch(err)
        {
          console.log(err)
        }


   }
  return (
      <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
       <Card  className='w-9/11'>
          <h1 className='text-2xl font-bold mb-9'>Book a Teacher</h1>
         <div className='space-y-6'>
            <div className='flex items-center gap-3'>
              <span className='text-gray-600 text-xl font-bold'>Teacher Name :</span>
              <h1 className=' text-xl capitalize font-medium'>{teacher.userId.fullname} </h1>
            </div>

            <div className='flex items-center gap-3'>
              <span className='text-gray-600 text-xl font-bold'>Subject :</span>
              <h1 className=' text-xl capitalize font-medium'>{teacher.subject} </h1>
            </div>

            <div className='flex items-center gap-3'>
              <span className='text-gray-600 text-xl font-bold'>Experience :</span>
              <h1 className=' text-xl capitalize font-medium'>{teacher.experience} </h1>
            </div>

             <div className='flex items-center gap-3'>
              <span className='text-gray-600 text-xl font-bold'>Hourly Rate :</span>
              <h1 className=' text-xl capitalize font-medium'>{teacher.price} </h1>
            </div>

             <div className='flex flex-col gap-2 w-full'>
              <span className='text-gray-600 text-xl font-bold'>Availabe Slots :</span>
              <Checkbox.Group options={AvailableSlots} className='space-x-3! space-y-2!' value={selectedSlot ? [selectedSlot] : []}
              onChange={(checkedValues)=> {

                const lastSelected = checkedValues[checkedValues.length - 1]

                setselectedSlot(lastSelected ? String(lastSelected) : "")
              } }
              />
            </div>

            <button className='w-full bg-indigo-500 text-white rounded py-2 font-medium  text-xl' onClick={ConfirmBooking}>Confirm Booking</button>

         </div>

       </Card>
      </div>
  )
}

export default BookingModal
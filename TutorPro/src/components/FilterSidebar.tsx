import { useState } from 'react'
import { Button, Card, Checkbox, Input, Select, Slider } from 'antd'

// 1. TypeScript Interface banayi jo parent se function legi
interface FilterSidebarProps {
  onApplyFilters: (filters: any) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ onApplyFilters }) => {

  const [subject, setSubject] = useState<string>("")
  const [minExperience, setMinExperience] = useState<string>("1 year")
  const [slots, setSlots] = useState<any[]>([])
  const [hourlyRate, setHourlyRate] = useState<number>(500)
  const [language, setLanguage] = useState<string>("English")

  const MinExperience = [
      { value: "1", label: '1 year' }, // Value ko simple number string rakha taaki backend easily query kar sake
      { value: "2", label: '2 year' },
      { value: "3", label: '3 year' },
      { value: "5", label: '5 year' },
      { value: "10", label: '10+ year' }
  ]

  const Language = [
      { value: "Marathi", label: 'Marathi' },
      { value: "Hindi", label: 'Hindi' },
      { value: "English", label: 'English' }
  ]

  const AvailableSlots = [
      { value: "Morning", label: 'Morning', className: 'label-1' },
      { value: "Afternoon", label: 'Afternoon', className: 'label-2' },
      { value: "Evening", label: 'Evening', className: 'label-3' }
  ]

  // Button click hote hi ye sara data parent ke pass bhej dega
  const handleApplyChanges = () => {
    onApplyFilters({
      subject,
      minExperience,
      slots: slots.join(","), // Array ko comma separated string banaya taaki backend parse kar sake
      hourlyRate,
      language
    })
  }

  return (
    <Card title="Filters" className='w-2xs'>
       <div>
           <span>Subject</span>
           <Input className='mt-2!' placeholder='Enter a subject' value={subject} onChange={(e) => setSubject(e.target.value)} />
       </div>
       <div className='flex flex-col mt-4'>
           <span>Min Experience</span>
           <Select defaultValue="1" options={MinExperience} className='mt-2!' onChange={(value) => setMinExperience(value)} />
       </div>

       <div className='flex flex-col mt-4 gap-2'>
           <span>Available Slots</span>
           <div className='flex! flex-row!'>
               <Checkbox.Group options={AvailableSlots} className='space-x-3! space-y-2!' onChange={(checkedValues) => setSlots(checkedValues)} />
           </div>
       </div>

       <div className='flex flex-col mt-4 gap-2'>
           <span>Hourly Rate</span>
           <Slider min={500} max={5000} included={true} value={hourlyRate} onChange={(value) => setHourlyRate(value as number)} />
       </div>

       <div className='flex flex-col mt-4 gap-2'>
           <span>Language you prefer</span>
           <Select defaultValue="English" options={Language} className='mt-2!' onChange={(value) => setLanguage(value)} />
       </div>

       <div className='mt-4 w-full'>
        <Button type='primary' className='w-full!' onClick={handleApplyChanges}>Apply Changes</Button>
       </div>
    </Card>
  )
}

export default FilterSidebar
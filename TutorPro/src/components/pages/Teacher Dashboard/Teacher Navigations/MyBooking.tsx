import React, { useEffect, useState } from 'react';
import { Input, Select, Avatar, Tag, Pagination, Menu, Spin, message, Row, Col, Card } from 'antd';
import { 
  SearchOutlined, FilterOutlined
} from '@ant-design/icons';
import Sidebar from '../../Sidebar';
import HttpInterceptor from '../../../../lib/HttpInterceptor';
import Header from '../../Student Dashboard/Header';


const { Option } = Select;

interface StudentInfo { _id: string; fullname: string; email: string; mobile: string; }
interface Booking { _id: string; studentId: StudentInfo; teacherProfileId: string; subject: string; slot: string; status: string; createdAt: string; updatedAt: string; }

const TeacherMyBooking: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchText, setSearchText] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await HttpInterceptor.get('/teacher/bookings');
      if (response.data?.data) setBookings(response.data.data);
    } catch (error) {
      message.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const getStatusTag = (status: string) => {
    const colors: Record<string, string> = { approved: 'success', pending: 'warning', cancelled: 'error' };
    return (
      <Tag color={colors[status.toLowerCase()] || 'default'} className="rounded-md px-4 py-1 font-semibold text-sm capitalize m-0">
        {status}
      </Tag>
    );
  };

  const actionMenu = (id: string) => (
    <Menu items={[{ key: 'contact', label: 'Contact Student' }, { key: 'cancel', label: 'Cancel Session', danger: true }]} />
  );

  return (
    <div className="flex w-full min-h-screen bg-slate-50 text-slate-800">
      
      {/* Sidebar */}
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      
      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 w-full">
        {/* Header */}
        <Header setMobileMenuOpen={setMobileMenuOpen} />
        
        {/* FIXED: max-w-7xl + mx-auto (आता कन्टेंट मोठा होईल आणि मध्यभागी येईल) */}
        <div className="p-4 md:p-6 lg:p-8 w-full max-w-7xl mx-auto space-y-6">
          
          {/* Banner Section */}
          <div className="flex justify-between items-center bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-800 m-0">Student Bookings</h1>
              <p className="text-gray-400 text-sm mt-1 m-0">Track and manage all bookings from your students.</p>
            </div>
            <img src="/images/calender.png" alt="Calendar" className="w-45 md:w-32 h-auto  sm:block object-contain" />
          </div>

          {/* Controls Toolbar */}
          <div className="bg-white p-5 rounded-xl   shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
            <div className="w-full sm:max-w-md mt-5"> {/* Increased search bar max-width */}
              <Input 
                placeholder="Search student or subject..." 
                prefix={<SearchOutlined className="text-gray-700! text-xl!" />} 
                className="rounded-xl h-10! border-gray-700!"
                onChange={(e) => setSearchText(e.target.value)} 
              />
            </div>
            <div className="flex gap-4 items-center justify-start sm:justify-end flex-wrap">
              <Select defaultValue="all" className="w-32 h-10 bg-blue-800/70! text-white! " suffixIcon={<FilterOutlined className='text-white!'/>} onChange={setStatusFilter} >
                <Option value="all" >All Status</Option>
                <Option value="approved">Approved</Option>
                <Option value="pending">Pending</Option>
                <Option value="cancelled">Cancelled</Option>
              </Select>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm whitespace-nowrap">Sort:</span>
                <Select defaultValue="recent" className="w-36 h-10 bg-indigo-800/80! text-white!" onChange={setSortBy} >
                  <Option value="recent" >Most Recent</Option>
                  <Option value="oldest">Oldest</Option>
                </Select>
              </div>
            </div>
          </div>

          {/* Bookings List */}
          {loading ? (
            <div className="text-center py-12"><Spin size="large" /></div>
          ) : (
            <div className="flex flex-col gap-4 w-full">
              {bookings.map((booking) => (
                <BookingCard 
                  key={booking._id} 
                  booking={booking} 
                  getStatusTag={getStatusTag} 
                  actionMenu={actionMenu} 
                />
              ))}
              
              {bookings.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 text-gray-400">
                  No student bookings found.
                </div>
              )}
            </div>
          )}

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4 text-gray-400 text-sm">
            <span>Showing 1 to {bookings.length} of {bookings.length} bookings</span>
            <Pagination defaultCurrent={1} total={bookings.length} pageSize={5} />
          </div>

        </div>
      </div>
    </div>
  );
};

// --- REUSABLE BOOKING CARD (FIXED GRID FOR BETTER SPREAD) ---
const BookingCard = ({ booking }: { booking: Booking; getStatusTag: any; actionMenu: any }) => {
  const student = booking.studentId;
  const fullname = student?.fullname || 'Student';

  return (
    <Card className="bg-blue-300/20! shadow-sm hover:shadow-md transition-all w-full" bodyStyle={{ padding: '24px' }}>
      {/* FIXED: adjusted columns grid values so data spreads nicely across screen */}
      <Row gutter={[24, 16]} align="middle" className="w-full m-0">
        
        {/* Student Profile Info (Takes 6 cols on large screen) */}
        
          <Avatar 
            size={40}  
            className=" text-indigo-600 object-cover! font-bold uppercase border bg-black! text-4xl! p-3!"
          >
            {fullname.charAt(0)}{fullname.charAt(8)}
          </Avatar>
          <div className="min-w-0 mr-5 ml-3">
            <h4 className="text-base font-medium text-slate-800 capitalize mt-2">
              {fullname}
            </h4>
            <p className="m-0 text-blue-800  font-medium mb-3">Student</p>
          </div>
        

        {/* Dynamic Details Columns (Gave it 13 cols to comfortably expand text) */}
        <Col xs={24} sm={16} lg={14} className="p-0">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            
              <div className="min-w-0">
                <div className="text-gray-600 text-[17px] uppercase tracking-wider font-bold">Subject</div>
                <div className="font-medium text-slate-800 truncate text-[17px]">{booking.subject}</div>
            </div>

            
             
              <div className="min-w-0">
                <div className="text-gray-600 text-[17px] uppercase tracking-wider font-bold">Slot</div>
                <div className="font-medium text-slate-800 text-[17px] ">{booking.slot}</div>
             
            </div>

            
              
              <div className="min-w-0">
                <div className="text-gray-600 text-[17px] uppercase tracking-wider font-bold">Email</div>
                <div className="font-medium text-slate-800 text-[17px] truncate">{student?.email || 'N/A'}</div>
              </div>
            </div>
        </Col>

        {/* Card Footer */}
        <Col span={24} >
         
          <span className='font-medium text-xl'>Received on       :   {new Date(booking.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
        </Col>

      </Row>
    </Card>
  );
};

export default TeacherMyBooking;
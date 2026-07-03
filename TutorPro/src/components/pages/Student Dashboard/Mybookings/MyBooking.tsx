import React, { useEffect, useState } from 'react';
import { Input, Select, Button, Avatar, Tag, Pagination, Dropdown, Menu, Spin, message, Row, Col, Card } from 'antd';
import { 
  SearchOutlined, FilterOutlined, CalendarOutlined, 
  ClockCircleOutlined, GlobalOutlined, MoreOutlined
} from '@ant-design/icons';
import Sidebar from '../../Sidebar';
import Header from '../Header';
import HttpInterceptor from '../../../../lib/HttpInterceptor';

const { Option } = Select;

// --- INTERFACES ---
interface UserInfo { _id: string; fullname: string; email: string; mobile: string; }

interface TeacherProfile { _id: string; userId: UserInfo; subject: string; price: number; language: string; experience: number; availableSlots: string[]; }

interface Booking { _id: string; studentId: string; teacherProfileId: TeacherProfile; subject: string; slot: string; status: string; createdAt: string; updatedAt: string; }

const MyBooking: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await HttpInterceptor.get('/teacher/student/bookings');
      if (response.data?.data) setBookings(response.data.data);
    } catch (error) {
      message.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  // UI Helpers
  const getStatusTag = (status: string) => {
    const colors: Record<string, string> = { approved: 'success', pending: 'warning', cancelled: 'error' };
    return (
      <Tag color={colors[status.toLowerCase()] || 'default'} style={{ borderRadius: '6px', padding: '2px 12px', fontWeight: 500, textTransform: 'capitalize' }}>
        {status}
      </Tag>
    );
  };

  const actionMenu = (id: string) => (
    <Menu items={[{ key: 'report', label: 'Report Tutor' }, { key: 'cancel', label: 'Cancel Booking', danger: true }]} />
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f9f9fb' }}>
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header setMobileMenuOpen={setMobileMenuOpen}/>
        
        <div style={{ padding: 'clamp(16px, 3vw, 40px)', width: '100%', maxWidth: '1400px', margin: '0 auto' }}>
          
          {/* Banner Section */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', borderRadius: '16px', padding: '24px clamp(16px, 4vw, 40px)', marginBottom: '30px', border: '1px solid #f0f0f0' }}>
            <div>
              <h1 style={{ fontSize: 'clamp(20px, 4vw, 28px)', fontWeight: 700, margin: 0 }}>My Bookings</h1>
              <p style={{ color: '#747475', fontSize: '14px', marginTop: '6px', margin: 0 }}>Track and manage all your tutor booking requests.</p>
            </div>
            <img src="/images/calender.png" alt="Calendar" style={{ height: 'clamp(80px, 10vw, 120px)', display: 'block' }} />
          </div>

          {/* Controls Toolbar */}
          <Row  justify="space-between" align="middle" style={{ marginBottom: '24px' }}>
            <Col xs={24} md={12} lg={8}>
              <Input placeholder="Search by tutor name or subject..." prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} style={{ borderRadius: '8px', height: '40px' }} onChange={(e) => setSearchText(e.target.value)} />
            </Col>
            <Col xs={24} md={12} lg={10} style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <Select defaultValue="all" style={{ width: '130px', height: '40px' }} suffixIcon={<FilterOutlined />} onChange={setStatusFilter}>
                <Option value="all">All Status</Option>
                <Option value="approved">Approved</Option>
                <Option value="pending">Pending</Option>
                <Option value="cancelled">Cancelled</Option>
              </Select>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#747475' }}>Sort by:</span>
                <Select defaultValue="recent" style={{ width: '140px', height: '40px' }} onChange={setSortBy}>
                  <Option value="recent">Most Recent</Option>
                  <Option value="oldest">Oldest</Option>
                </Select>
              </div>
            </Col>
          </Row>

          {/* Bookings List */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {bookings.map((booking) => (
                <BookingCard key={booking._id} booking={booking} getStatusTag={getStatusTag} actionMenu={actionMenu} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', flexWrap: 'wrap', gap: '12px' }}>
            <span style={{ color: '#747475' }}>Showing 1 to {bookings.length} of {bookings.length} bookings</span>
            <Pagination defaultCurrent={1} total={bookings.length} pageSize={5} />
          </div>

        </div>
      </div>
    </div>
  );
};

// --- SCALABLE & REUSABLE SUB-COMPONENT ---
const BookingCard = ({ booking, getStatusTag, actionMenu }: { booking: Booking; getStatusTag: any; actionMenu: any }) => {
  const tutor = booking.teacherProfileId;
  const bookingId = `BK-${booking._id?.substring(0, 6).toUpperCase()}`;

  // Fullname variable secure kela parsing error/undefined crash vaachavnyasathi
  const fullname = tutor?.userId?.fullname || 'Tutor';

  // Loop cha vapar karun repetitive columns cha code kami kela (Scalable Approach)
  const details = [
    { icon: <CalendarOutlined />, color: '#2f54eb', bg: '#f0f5ff', label: 'Subject', value: booking.subject },
    { icon: <ClockCircleOutlined />, color: '#52c41a', bg: '#f6ffed', label: 'Slot', value: booking.slot },
    { icon: <span style={{ fontWeight: 'bold' }}>₹</span>, color: '#fa8c16', bg: '#fff7e6', label: 'Rate', value: `₹${tutor?.price || 0} / hour` },
    { icon: <GlobalOutlined />, color: '#722ed1', bg: '#f9f0ff', label: 'Language', value: tutor?.language || 'English' },
  ];

  return (
    <Card style={{ borderRadius: '12px', border: '1px solid #eef0f3' }} bodyStyle={{ padding: '20px 24px' }}>
      <Row gutter={[16, 16]} align="middle">
        {/* Tutor Profile */}
        <Col xs={24} sm={24} md={6} lg={5} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* Strict logic applied here inside your exact original layout */}
          <Avatar 
            size={54}  
            style={{ 
              backgroundColor: '#e6f7ff', 
              color: '#1890ff', 
              flexShrink: 0,
              textTransform: 'uppercase',
              fontWeight: 600
            }}
          >
            {fullname.charAt(0)}{fullname.charAt(9)}
          </Avatar>

          <div style={{ minWidth: 0 }}>
            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 600, textTransform: 'capitalize', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {fullname}
            </h4>
            <p style={{ margin: '2px 0 0 0', color: '#747475', fontSize: '13px' }}>{booking.subject} Tutor</p>
          </div>
        </Col>

        {/* Dynamic Details Columns */}
        {details.map((item, index) => (
          <Col xs={12} sm={6} md={4} lg={4} key={index}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ backgroundColor: item.bg, padding: '6px', borderRadius: '6px', color: item.color, display: 'inline-flex' }}>{item.icon}</span>
              <div>
                <div style={{ color: '#8c8c8c', fontSize: '11px' }}>{item.label}</div>
                <div style={{ fontWeight: 500, color: '#262626', textTransform: 'capitalize', fontSize: '13px' }}>{item.value}</div>
              </div>
            </div>
          </Col>
        ))}

        {/* Status & Actions */}
        <Col xs={24} sm={24} md={6} lg={3} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px', marginLeft: 'auto' }}>
          {getStatusTag(booking.status)}
          <div style={{ fontSize: '11px', color: '#8c8c8c' }}>{bookingId}</div>
          <div style={{ display: 'flex', gap: '8px', width: '100%', justifyContent: 'flex-end', marginTop: '4px' }}>
            <Button size="small" style={{ borderRadius: '6px' }}>View Tutor</Button>
            <Dropdown  trigger={['click']}>
              <Button size="small" icon={<MoreOutlined />} style={{ borderRadius: '6px' }} />
            </Dropdown>
          </div>
        </Col>

        {/* Footer info (Booked on Date) */}
        <Col span={24} style={{ borderTop: '1px dashed #f0f0f0', paddingTop: '10px', marginTop: '4px', fontSize: '12px', color: '#8c8c8c' }}>
          <CalendarOutlined /> Booked on: {new Date(booking.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
        </Col>
      </Row>
    </Card>
  );
};

export default MyBooking;
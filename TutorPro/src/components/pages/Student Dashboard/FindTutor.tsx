import  { useState, useEffect, useMemo } from 'react';
import { Select, message, Spin } from 'antd';
import Sidebar from '../Sidebar';
import Header from './Header';
import FilterPanel from './FilterPanel';
import TutorCard from './TutorCard';
import HttpInterceptor from '../../../lib/HttpInterceptor';

const { Option } = Select;

// Offline Mock Fallback list, jar backend API temporarily offline asel tari error yenar nahi!
const MOCK_TUTORS_FALLBACK = [
  {
    _id: "tutor1",
    userId: { fullname: "Priya Sharma", email: "priya@tutorconnect.com", mobile: "9876543210" },
    subject: "Mathematics",
    experience: 5,
    availableSlots: ["Morning (8AM - 10AM)", "Evening (6PM - 8PM)"],
    price: 500,
    language: "English"
  },
  {
    _id: "tutor2",
    userId: { fullname: "Rahul Verma", email: "rahul@tutorconnect.com", mobile: "9876543211" },
    subject: "Physics",
    experience: 4,
    availableSlots: ["Evening (6PM - 8PM)"],
    price: 550,
    language: "English"
  },
  {
    _id: "tutor3",
    userId: { fullname: "Ananya Patel", email: "ananya@tutorconnect.com", mobile: "9876543212" },
    subject: "Chemistry",
    experience: 3,
    availableSlots: ["Afternoon (2PM - 4PM)"],
    price: 450,
    language: "English"
  }
];

const FindTutorDashboard = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Database filter response teachers state
  const [tutors, setTutors] = useState<any[]>([]);
  
  // Search query inputs state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [maxFees, setMaxFees] = useState(2000);
  const [minExperience, setMinExperience] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [sortBy, setSortBy] = useState("Popular");
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    const fetchFilteredTeachersData = async () => {
      setLoading(true);
      try {
        // Query parameters directly mapping matching your express TypeScript Controller
        const queryParams: any = {};
        if (selectedSubject !== "All") queryParams.subject = selectedSubject;
        if (maxFees < 2000) queryParams.maxFees = maxFees;
        if (minExperience > 0) queryParams.minExperience = minExperience;
        if (selectedSlot) queryParams.slot = selectedSlot;
        
        // Hits the: router.get("/filter", UserMiddleware, getFilteredTeachers) route on port 8080!
        const response = await HttpInterceptor.get('/teacher/filter', {
          params: queryParams
        });
       
        if (response.data && response.data.data) {
          setTutors(response.data.data);
        } else {
          setTutors(MOCK_TUTORS_FALLBACK);
        }
      } catch (err) {
        console.warn("Backend local API error, mock data load kelay safely.");
        // Offline rendering sathi backup fallback data set kela ahe
        setTutors(MOCK_TUTORS_FALLBACK);
      } finally {
        setLoading(false);
      }
    };
    fetchFilteredTeachersData();
  }, [selectedSubject, maxFees, minExperience, selectedSlot]); // API call fires on filters adjustment!

  // Clear states inside filters
  const handleResetFilters = () => {
    setSelectedSubject("All");
    setMaxFees(2000);
    setMinExperience(0);
    setSelectedSlot(null);
    setSelectedLanguage("All");
    setSearchQuery("");
    message.success("Filters Reset Zale!");
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const sortedAndSearchedTutors = useMemo(() => {
    let list = [...tutors];
    
    // Local filter in case search bar input is entered
    if (searchQuery.trim() !== "") {
      list = list.filter(t =>
        (t.userId?.fullname || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.subject || "").toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (sortBy === "PriceLowHigh") {
      list.sort((a, b) => (a.price || a.hourlyRate || 0) - (b.price || b.hourlyRate || 0));
    } else {
      list.sort((a, b) => (b.experience || 0) - (a.experience || 0));
    }
    return list;
  }, [tutors, searchQuery, sortBy]);

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* 1. Sidebar on the left */}
      <Sidebar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      
      <div className="flex-1 flex flex-col min-w-0">
        
        <Header setMobileMenuOpen={setMobileMenuOpen} />
         
        <main className="p-4 md:p-8 max-w-300 mx-auto w-full space-y-6">
           
          {/* Welcome Banner Card */}
          <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 md:p-8 flex justify-between items-center shadow-sm">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-[32px] font-bold text-slate-800 leading-tight">
                Find the <span className="text-indigo-600 bg-indigo-50  py-2 rounded-lg">Perfect Tutor</span>
              </h1>
              <p className="text-slate-400  md:text-[13px] font-medium pt-1">
               Connect with experienced and verified tutors for personalized learning.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Filter side block */}
            <div className="lg:col-span-3">
              <FilterPanel
                selectedSubject={selectedSubject} setSelectedSubject={setSelectedSubject}
                maxFees={maxFees} setMaxFees={setMaxFees}
                minExperience={minExperience} setMinExperience={setMinExperience}
                selectedSlot={selectedSlot} setSelectedSlot={setSelectedSlot}
                selectedLanguage={selectedLanguage} setSelectedLanguage={setSelectedLanguage}
                handleResetFilters={handleResetFilters}
              />
            </div>

            {/* List side block */}
            <div className="lg:col-span-9 space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-slate-500 font-semibold text-mdium">
                   <span className="text-indigo-600 font-bold">{sortedAndSearchedTutors.length}</span> Showing tutors
                </p>
                <Select value={sortBy} onChange={setSortBy} className="w-35 h-9 text-xs">
                  <Option value="Popular">Most Popular</Option>
                  <Option value="PriceLowHigh"> Lowest To High</Option>
                </Select>
              </div>

              {/* Loader layout or Card grid selection */}
              {loading ? (
                <div className="flex justify-center items-center h-48 bg-white border border-slate-100 rounded-2xl">
                  <Spin size="large" />
                </div>
              ) : sortedAndSearchedTutors.length === 0 ? (
                <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm">
                  <p className="text-slate-400 font-medium">No Teacher available</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {sortedAndSearchedTutors.map(tutor => (
                    <TutorCard
                      key={tutor._id}
                      tutor={tutor}
                      isWishlisted={wishlist.includes(tutor._id)}
                      onToggleWishlist={toggleWishlist}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default FindTutorDashboard;

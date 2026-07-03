
import Hero from "./Hero";
import PopularSubjects from "./PopularSubject";
import HowItWorks from "./HowItWorks";
import WhyChooseUs from "./WhyChooseUs";
import StudentReviews from "./StudentReviews";
import Testimonials from "./Testimonial";
import FAQ from "./Testimonial";
import ReadyToLearn from "./ReadyToStart";
import FooterSection from "./FooterSection";
import Navbar from "./Navbar";


const LandingPage = () => {
  return (
    <div>
        <Navbar />
       <Hero />
       <PopularSubjects />
       <HowItWorks />
       <WhyChooseUs />
       <StudentReviews />
       <FAQ />
       <ReadyToLearn />
       <FooterSection />
    </div>
  );
};

export default LandingPage;

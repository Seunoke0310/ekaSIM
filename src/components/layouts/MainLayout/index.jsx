import { Box } from "@mui/material";
import Navbar from "./Navbar";
import Hero from "../../sections/Hero"; // Make sure path is correct
import Footer from "../../sections/Footer";
import FeatureSection from "../../sections/Feature";
import PricingSection from "../../sections/PricingSection"; 
import EsimQASection from "../../sections/QAsection";
import TestimonialSection from "../../sections/Testimonial";
import GetConnectedSection from "../../sections/GetConnected";


const MainLayout = ({ children }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        overflowX: "hidden", // Prevent horizontal scroll
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Hero section */}
      <Hero />

      {/* Feature section right after Hero */}
      <FeatureSection />
      <PricingSection/>
      <GetConnectedSection/>
      <EsimQASection/>
      <TestimonialSection/>

      {/* Other page content */}
      {children && (
        <Box
          sx={{
            px: { xs: 2, sm: 4, md: 8 },
            py: { xs: 4, sm: 6, md: 8 }, // optional spacing for page content
          }}
        >
          {children}
        </Box>
      )}

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default MainLayout;


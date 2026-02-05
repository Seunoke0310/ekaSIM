import React from "react";
import { Box } from "@mui/material";
import { motion } from "framer-motion";

// Example logos (replace with your actual logos)
import Logo1 from "../../assets/logo1.png";
import Logo2 from "../../assets/logo2.png";
import Logo3 from "../../assets/logo3.png";

const MotionBox = motion(Box);

const LogoCarousel = () => {
  const logos = [Logo1, Logo2, Logo3]; // original logos

  // Duplicate logos for seamless effect
  const logosLoop = [...logos, ...logos];

  return (
    <Box
      sx={{
        overflow: "hidden",
        width: "100%",
        mt: 4,
        mb: 8,
      }}
    >
      <MotionBox
        sx={{
          display: "flex",
          width: "max-content",
        }}
        animate={{ x: ["0%", "-50%"] }} // move exactly half width
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
      >
        {logosLoop.map((logo, i) => (
          <Box
            key={i}
            component="img"
            src={logo}
            alt={`logo-${i}`}
            sx={{
              width: { xs: 80, md: 100 },
              height: "auto",
              mx: 4,
            }}
          />
        ))}
      </MotionBox>
    </Box>
  );
};

export default LogoCarousel;
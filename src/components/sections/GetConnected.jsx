import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";
import WifiIcon from "@mui/icons-material/Wifi";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import PublicIcon from "@mui/icons-material/Public";
import ConnectImage from "../../assets/connect.png"; // Replace with your image

const MotionBox = motion(Box);

const connectWays = [
  {
    icon: <WifiIcon sx={{ fontSize: 36, color: "#FF4500" }} />,
    title: "Instant eSIM Activation",
    description: "Get online immediately after activation without delays. Just scan and connect."
  },
  {
    icon: <PhoneAndroidIcon sx={{ fontSize: 36, color: "#FF4500" }} />,
    title: "Flexible Plans",
    description: "Choose a plan that suits your travel duration and data needs. Pay only for what you use."
  },
  {
    icon: <PublicIcon sx={{ fontSize: 36, color: "#FF4500" }} />,
    title: "Global Coverage",
    description: "Connect seamlessly in over 190 countries. Stay online wherever your journey takes you."
  },
];

const GetConnectedSection = () => {
  return (
    <Box
      sx={{
        py: 14,
        px: { xs: 2, md: 8 },
        display: "flex",
        justifyContent: "center",
        alignItems: "stretch", // stretch children to same height
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" }, // stack on mobile
          gap: 6,
          maxWidth: 1400,
          width: "100%",
          alignItems: "stretch", // important for same height
        }}
      >
        {/* LEFT IMAGE */}
        <MotionBox
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          sx={{
            flex: 1, // take half of the width
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src={ConnectImage}
            alt="Get Connected"
            sx={{
              width: "100%",
              maxWidth: 500,
              height: "auto",
            }}
          />
        </MotionBox>

        {/* RIGHT CONTENT */}
        <MotionBox
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          sx={{
            flex: 1, // take same width as left
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between", // stretch content vertically
          }}
        >
          <Box>
            {/* Heading */}
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                color: "#FF4500",
                lineHeight: 1.2,
              }}
            >
              Get Connected in 3 Simple Ways
            </Typography>

            {/* Paragraph */}
            <Typography color="#555" sx={{ lineHeight: 1.7, mt: 2 }}>
              Stay online anywhere with ekaSIM. Connect instantly and manage your plan easily.
            </Typography>
          </Box>

          {/* 3 Ways */}
          <Stack spacing={3} mt={3}>
            {connectWays.map((way, index) => (
              <MotionBox
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 2,
                  borderRadius: 3,
                  p: 3,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >
                {way.icon}
                <Box>
                  <Typography variant="h6" fontWeight={700} mb={0.5}>
                    {way.title}
                  </Typography>
                  <Typography color="#555">{way.description}</Typography>
                </Box>
              </MotionBox>
            ))}
          </Stack>
        </MotionBox>
      </Box>
    </Box>
  );
};

export default GetConnectedSection;
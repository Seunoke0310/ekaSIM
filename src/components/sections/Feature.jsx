import React from "react";
import {
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  Radio,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WifiIcon from "@mui/icons-material/Wifi";
import PublicIcon from "@mui/icons-material/Public";
import DataUsageIcon from "@mui/icons-material/DataUsage";

// Flags
import FlagUS from "../../assets/flag-us.png";
import FlagUK from "../../assets/flag-uk.png";
import FlagFR from "../../assets/flag-fr.png";
import FlagJP from "../../assets/flag-jp.png";
import FlagNG from "../../assets/flag-ng.png";
import FlagBR from "../../assets/flag-br.png";

// QR code
import QrCode from "../../assets/qrcode.png";

const MotionBox = motion(Box);

const FeatureSection = () => {
  const flags = [FlagUS, FlagUK, FlagFR, FlagJP, FlagNG, FlagBR];

  return (
    <Box
      sx={{
        py: 14,
        px: { xs: 2, md: 8 },
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Floating Circles */}
      {[...Array(6)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            width: 100 + i * 20,
            height: 100 + i * 20,
            borderRadius: "50%",
            backgroundColor: "rgba(255,69,0,0.08)",
            top: `${10 + i * 15}%`,
            left: `${5 + i * 15}%`,
            zIndex: 0,
            animation: `float 10s ease-in-out ${i * 0.5}s infinite alternate`,
          }}
        />
      ))}

      {/* Float Animation */}
      <Box
        component="style"
        children={`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
        `}
      />

      {/* Heading */}
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        sx={{ position: "relative", zIndex: 1, mb: 10, textAlign: "center" }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 900,
            fontSize: { xs: 32, md: 42 },
            color: "#FF4500",
            lineHeight: 1.2,
            display: "inline",
          }}
        >
          ekaSIM:{" "}
        </Typography>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 900,
            fontSize: { xs: 32, md: 42 },
            color: "#000",
            display: "inline",
          }}
        >
          Always Connected
        </Typography>

        <Typography
          sx={{
            maxWidth: 700,
            mx: "auto",
            mt: 3,
            lineHeight: 1.7,
            color: "#555",
            fontSize: { xs: 14, md: 16 },
          }}
        >
          Connect globally with seamless coverage. Our eSIM allows you to stay online
          wherever you travel, with flexible plans, instant activation, and reliable service.
        </Typography>
      </MotionBox>

      {/* Cards Section */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        justifyContent="center"
        sx={{ position: "relative", zIndex: 1 }}
      >
        {/* Card 1: Global Coverage */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          sx={{ flex: 1 }}
        >
          <Card
            sx={{
              height: 400,
              borderRadius: 4,
              backdropFilter: "blur(16px)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
              border: "1px solid rgba(255,255,255,0.6)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-10px)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Global Coverage
              </Typography>
              <Typography color="text.secondary" mb={3}>
                Connect in over 190 countries with reliable service wherever you go.
              </Typography>

              {/* Features */}
              <Stack spacing={1.5} mb={3}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <PublicIcon sx={{ color: "#3f3e3e" }} />
                  <Typography>Worldwide coverage in 190+ countries</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <WifiIcon sx={{ color: "#3f3e3e" }} />
                  <Typography>High-speed internet wherever you travel</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <DataUsageIcon sx={{ color: "#3f3e3e" }} />
                  <Typography>Unlimited data plans available</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CheckCircleIcon sx={{ color: "#3f3e3e" }} />
                  <Typography>Easy activation and management</Typography>
                </Stack>
              </Stack>

              {/* Flags */}
              <Stack direction="row" justifyContent="center" spacing={2}>
                {flags.map((flag, i) => (
                  <Box
                    key={i}
                    component="img"
                    src={flag}
                    alt={`flag-${i}`}
                    sx={{ width: 40, height: 40, border: "1px solid #ddd" }}
                  />
                ))}
              </Stack>
            </CardContent>
          </Card>
        </MotionBox>

        {/* Card 2: Flexible Plans */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          sx={{ flex: 1 }}
        >
          <Card
            sx={{
              height: 400,
              borderRadius: 4,
              backdropFilter: "blur(16px)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
              border: "1px solid rgba(255,255,255,0.6)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-10px)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Flexible Plans
              </Typography>
              <Typography color="text.secondary" mb={3}>
                Choose plans that fit your travel. Affordable options for every journey.
              </Typography>

              <Stack spacing={2}>
                {[
                  { label: "50 - 30 days", price: "$5.56", checked: false },
                  { label: "100 - 60 days", price: "$9.99", checked: true },
                  { label: "200 - 90 days", price: "$15.00", checked: false },
                ].map(({ label, price, checked }, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      border: checked ? "2px solid #FF4500" : "1px solid #ccc",
                      backgroundColor: checked ? "rgba(255,69,0,0.1)" : "#fff",
                      borderRadius: "12px",
                      px: 3,
                      py: 1.2,
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                      },
                    }}
                  >
                    <Radio
                      checked={checked}
                      sx={{
                        color: "#FF4500",
                        "&.Mui-checked": { color: "#FF4500" },
                      }}
                    />
                    <Typography sx={{ flex: 1 }}>{label}</Typography>
                    <Typography fontWeight={700}>{price}</Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </MotionBox>

        {/* Card 3: Instant Activation */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          sx={{ flex: 1 }}
        >
          <Card
            sx={{
              height: 400,
              borderRadius: 4,
              backdropFilter: "blur(16px)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
              border: "1px solid rgba(255,255,255,0.6)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-10px)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
              },
            }}
          >
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Instant Activation
              </Typography>
              <Typography color="text.secondary" mb={3}>
                Activate your plan instantly. No waiting, just connect.
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Box
                  component="img"
                  src={QrCode}
                  alt="qr-code"
                  sx={{
                    width: 140,
                    height: 140,
                    mb: 2,
                    borderRadius: 3,
                    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  }}
                />
                <Typography fontSize="0.9rem" mb={1}>
                  Scan QR code for Android
                </Typography>
                <Button
                  variant="outlined"
                  sx={{
                    color: "#FF4500",
                    borderColor: "#FF4500",
                    textTransform: "none",
                    "&:hover": { backgroundColor: "rgba(255,69,0,0.1)" },
                  }}
                >
                  Install on Apple
                </Button>
              </Box>
            </CardContent>
          </Card>
        </MotionBox>
      </Stack>
    </Box>
  );
};

export default FeatureSection;
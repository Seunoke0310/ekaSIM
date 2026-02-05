import { Box, Typography, TextField, InputAdornment, Button, Stack } from "@mui/material";
import Phone1 from "../../assets/phone1.png";
import Phone2 from "../../assets/phone2.png";
import Earth from "../../assets/earth.png";
import PublicIcon from "@mui/icons-material/Public";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { motion } from "framer-motion";

const MotionBox = motion.create(Box);

const Hero = () => {
  return (
    <Box
      sx={{
        background: "linear-gradient(180deg, rgba(255,69,0,0.08), #FFF5E6)",
        px: { xs: 2, md: 8 },
        pt: { xs: 12, md: 10 },
        pb: 0,
        minHeight: "100vh",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        overflow: "visible", 
        position: "relative",
      }}
    >
      <Box
        sx={{
          maxWidth: "1400px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
          gap: 6,
          alignItems: "start",
          textAlign: { xs: "center", md: "left" },
        }}
      >
        {/* LEFT CONTENT */}
        <MotionBox
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Typography
            sx={{
              fontSize: { xs: "2rem", sm: "2.6rem", md: "3.4rem" },
              fontWeight: 600,
              lineHeight: 1.15,
            }}
          >
            Travel Freely
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "2rem", sm: "2.6rem", md: "3.4rem" },
              fontWeight: 600,
              lineHeight: 1.15,
            }}
          >
            Connect Instantly
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1.8rem", sm: "2.2rem", md: "3.2rem" },
              fontWeight: 600,
              color: "#B76E79",
              mb: 2,
            }}
          >
            Anytime, Anywhere
          </Typography>

          <Typography
            sx={{
              maxWidth: 520,
              color: "#555",
              mb: 4,
              lineHeight: 1.7,
              mx: { xs: "auto", md: 0 },
            }}
          >
            Enjoy seamless global connectivity with ekaSIM.
            <br />
            Stay online wherever your journey takes you.
          </Typography>

          {/* SEARCH BAR */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#fff",
              borderRadius: "40px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              overflow: "hidden",
              maxWidth: 520,
              mx: { xs: "auto", md: 0 },
            }}
          >
            <TextField
              placeholder="Search destination"
              variant="standard"
              InputProps={{
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <PublicIcon sx={{ color: "#C0C0C0", ml: 2 }} />
                  </InputAdornment>
                ),
              }}
              sx={{ flex: 1, px: 2 }}
            />

            <Button
              startIcon={<SearchIcon />}
              sx={{
                backgroundColor: "#FF4500",
                color: "#fff",
                px: 4,
                py: 1.8,
                borderRadius: "40px",
                textTransform: "none",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: "#CC5500",
                },
              }}
            >
              Search
            </Button>
          </Box>

          {/* FEATURES */}
          <Stack
            direction="row"
            spacing={3}
            mt={3}
            flexWrap="wrap"
            justifyContent={{ xs: "center", md: "flex-start" }}
          >
            {["Global Coverage", "190+ Countries", "24/7 Support"].map((item) => (
              <Stack direction="row" spacing={1} key={item}>
                <CheckCircleIcon sx={{ color: "#000" }} />
                <Typography sx={{ fontWeight: 500 }}>{item}</Typography>
              </Stack>
            ))}
          </Stack>
        </MotionBox>

        {/* RIGHT CONTENT */}
        <MotionBox
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          sx={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: { xs: 500, md: 420 },
            mt: { xs: 6, md: 0 },
            overflow: "visible",
          }}
        >
          {/* EARTH BACKGROUND */}
          <Box
            component="img"
            src={Earth}
            alt="World"
            sx={{
              position: "absolute",
              top: "-60px",
              width: { xs: "150%", md: "120%" },
              right: { xs: "-30px", md: "-10px" },
              opacity: 0.25,
            }}
          />

          {/* PHONE 1 */}
          <MotionBox
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            component="img"
            src={Phone1}
            alt="Phone 1"
            sx={{
              width: { xs: "200px", sm: "240px", md: "280px" },
              position: "absolute",
              left: { xs: "50%", md: 40 },
              top: { xs: 0, md: 0 },
              transform: { xs: "translateX(-50%)", md: "none" },
              zIndex: 2,
            }}
          />

          {/* PHONE 2 */}
          <MotionBox
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            component="img"
            src={Phone2}
            alt="Phone 2"
            sx={{
              width: { xs: "180px", sm: "220px", md: "260px" },
              position: "absolute",
              left: { xs: "50%", md: 160 },
              top: { xs: 150, md: 80 },
              transform: { xs: "translateX(-50%)", md: "none" },
              zIndex: 1,
            }}
          />

          {/* MODAL CARD */}
          <MotionBox
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            sx={{
              position: "absolute",
              bottom: { xs: -20, md: 20 },
              left: { xs: "50%", md: -30 },
              transform: { xs: "translateX(-50%)", md: "none" },
              backgroundColor: "#fff",
              borderRadius: "16px",
              px: 2,
              py: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 1,
              boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
              zIndex: 3,
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                backgroundColor: "#FFDAB9",
              }}
            />
            <Box>
              <Typography fontWeight={600}>Europe</Typography>
              <Typography fontSize="0.85rem" color="text.secondary">
                Start from $2.99
              </Typography>
            </Box>
            <Box
              sx={{
                width: 36,
                height: 20,
                borderRadius: 20,
                backgroundColor: "#ddd",
                ml: 2,
              }}
            />
          </MotionBox>
        </MotionBox>
      </Box>
    </Box>
  );
};

export default Hero;
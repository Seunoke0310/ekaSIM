import React from "react";
import { Box, Typography, Stack, Card, CardContent, Avatar } from "@mui/material";
import { motion } from "framer-motion";
import StarIcon from "@mui/icons-material/Star";

// Motion wrapper
const MotionBox = motion(Box);

// Sample testimonials
const testimonials = [
  {
    name: "Giulia Rossi",
    country: "Italy",
    date: "Feb 3, 2026",
    comment: "The eSIM service is seamless! I stayed connected everywhere during my trip.",
    rating: 5,
    avatar: "https://i.pravatar.cc/50?img=1",
  },
  {
    name: "Liam Smith",
    country: "USA",
    date: "Jan 28, 2026",
    comment: "Fast activation and easy to use. Highly recommend ekaSIM for global travel.",
    rating: 4,
    avatar: "https://i.pravatar.cc/50?img=2",
  },
  {
    name: "Sofia Müller",
    country: "Germany",
    date: "Feb 1, 2026",
    comment: "I loved how I could switch plans instantly. Excellent service and support.",
    rating: 5,
    avatar: "https://i.pravatar.cc/50?img=3",
  },
];

const TestimonialSection = () => {
  return (
    <Box
      sx={{
        py: 14,
        px: { xs: 2, md: 8 },
        background: "#fff",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Heading */}
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        sx={{ textAlign: "center", mb: 8 }}
      >
        <Typography variant="h4" fontWeight={700} mb={2}>
          What Our Users Say
        </Typography>
        <Typography sx={{ color: "#555", maxWidth: 600, mx: "auto", lineHeight: 1.6 }}>
          Real feedback from travelers around the world using ekaSIM. See why our eSIM service is trusted globally.
        </Typography>
      </MotionBox>

      {/* Testimonial Cards */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        justifyContent="center"
        alignItems="stretch"
      >
        {testimonials.map((t, index) => (
          <MotionBox
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            sx={{ flex: 1 }}
          >
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 15px 40px rgba(0,0,0,0.06)",
                p: 3,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 25px 60px rgba(0,0,0,0.12)",
                  transition: "all 0.3s ease",
                },
              }}
            >
              {/* User info */}
              <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                <Avatar src={t.avatar} alt={t.name} sx={{ width: 40, height: 40 }} />
                <Box>
                  <Typography fontWeight={600}>{t.name}</Typography>
                  <Typography fontSize={12} color="text.secondary">
                    from {t.country}
                  </Typography>
                </Box>
              </Stack>

              {/* Comment */}
              <Typography sx={{ color: "#333", mb: 2, flex: 1 }}>{t.comment}</Typography>

              {/* Footer: Country, Date, Rating */}
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography fontSize={12} color="text.secondary">
                  {t.country} • {t.date}
                </Typography>
                <Stack direction="row" spacing={0.3}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <StarIcon key={i} sx={{ fontSize: 16, color: "#FFB400" }} />
                  ))}
                </Stack>
              </Stack>
            </Card>
          </MotionBox>
        ))}
      </Stack>
    </Box>
  );
};

export default TestimonialSection;
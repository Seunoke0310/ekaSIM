import React, { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Card,
  Button,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { motion } from "framer-motion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// Example flags (replace with actual images)
import FlagUS from "../../assets/flag-us.png";
import FlagUK from "../../assets/flag-uk.png";
import FlagFR from "../../assets/flag-fr.png";
import FlagJP from "../../assets/flag-jp.png";
import FlagNG from "../../assets/flag-ng.png";
import FlagBR from "../../assets/flag-br.png";

const MotionBox = motion(Box);

const cardsData = [
  { flag: FlagUS, country: "USA", price: 3.59, duration: "7 days" },
  { flag: FlagUK, country: "UK", price: 4.25, duration: "7 days" },
  { flag: FlagFR, country: "France", price: 3.99, duration: "7 days" },
  { flag: FlagJP, country: "Japan", price: 5.1, duration: "7 days" },
  { flag: FlagNG, country: "Nigeria", price: 3.5, duration: "7 days" },
  { flag: FlagBR, country: "Brazil", price: 4.0, duration: "7 days" },
  { flag: FlagUS, country: "Canada", price: 3.8, duration: "7 days" },
  { flag: FlagUK, country: "Germany", price: 4.2, duration: "7 days" },
  { flag: FlagFR, country: "Italy", price: 3.95, duration: "7 days" },
  { flag: FlagJP, country: "China", price: 5.0, duration: "7 days" },
  { flag: FlagNG, country: "Kenya", price: 3.6, duration: "7 days" },
  { flag: FlagBR, country: "Argentina", price: 4.1, duration: "7 days" },
];

const PricingSection = () => {
  const [selected, setSelected] = useState("popular");
  const [activeCard, setActiveCard] = useState(null);

  const handleSelection = (event, newSelection) => {
    if (newSelection !== null) setSelected(newSelection);
  };

  return (
    <Box sx={{ py: 10, px: { xs: 2, md: 8 }, backgroundColor: "#f9f9f9" }}>
      {/* Heading */}
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Typography
          variant="h4"
          textAlign="center"
          sx={{ fontWeight: 700, mb: 1, color: "#FF4500" }}
        >
          Pick a Destination
        </Typography>
        <Typography variant="body2" textAlign="center" sx={{ color: "#555", mb: 4 }}>
          Explore our range of eSIMs tailored for your travel needs.
        </Typography>
      </MotionBox>

      {/* Toggle Buttons */}
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
          sx={{ mb: 6 }}
        >
          <ToggleButtonGroup
            value={selected}
            exclusive
            onChange={handleSelection}
            sx={{
              borderRadius: "50px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              px: 1,
            }}
          >
            <ToggleButton value="popular" sx={{ px: 3, textTransform: "none" }}>
              Popular eSIMs
            </ToggleButton>
            <ToggleButton value="regional" sx={{ px: 3, textTransform: "none" }}>
              Regional eSIMs
            </ToggleButton>
            <ToggleButton value="global" sx={{ px: 3, textTransform: "none" }}>
              Global eSIMs
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </MotionBox>

      {/* Cards Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 3,
        }}
      >
        {cardsData.map((card, index) => {
          const isActive = activeCard === index;
          return (
            <MotionBox
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <Card
                onClick={() => setActiveCard(index)}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: 2,
                  minHeight: 140,
                  borderRadius: 3,
                  border: isActive ? "1px solid darkgrey" : "1px solid #eee",
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <Box>
                  {/* Country Flag + Name */}
                  <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                    <Box
                      component="img"
                      src={card.flag}
                      alt={card.country}
                      sx={{ width: 32, height: 32, borderRadius: "50%" }}
                    />
                    <Typography fontWeight={600}>{card.country} eSIM</Typography>
                  </Stack>

                  {/* Divider line */}
                  <Box
                    sx={{
                      height: 2,
                      backgroundColor: "grey",
                      mb: 1,
                      borderRadius: 1,
                      width: "100%",
                    }}
                  />

                  {/* Price */}
                  <Typography fontSize="0.7rem" color="text.secondary">
                    Price starts from
                  </Typography>
                  <Typography fontSize="1.3rem" fontWeight={700} color="#000">
                    ${card.price}{" "}
                    <Typography component="span" fontSize="0.7rem" color="text.secondary">
                      / {card.duration}
                    </Typography>
                  </Typography>

                  {/* Plan info */}
                  <Typography fontSize="0.65rem" color="green">
                    Unlimited data plan
                  </Typography>
                </Box>

                {/* Arrow button */}
                <Button
                  sx={{
                    minWidth: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: isActive ? "#FF4500" : "#fff",
                    color: isActive ? "#fff" : "#000",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                    "&:hover": {
                      backgroundColor: isActive ? "#CC5500" : "#f0f0f0",
                    },
                  }}
                >
                  <ArrowForwardIcon />
                </Button>
              </Card>
            </MotionBox>
          );
        })}
      </Box>

      {/* See All Destinations Button */}
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        sx={{ mt: 4 }}
      >
        <Stack direction="row" justifyContent="center">
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#FF4500",
              color: "#fff",
              borderRadius: "20px",
              padding: "10px 20px",
              "&:hover": {
                backgroundColor: "#CC5500",
              },
            }}
          >
            See All Destinations
          </Button>
        </Stack>
      </MotionBox>
    </Box>
  );
};

export default PricingSection;
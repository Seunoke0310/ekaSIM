import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { motion } from "framer-motion";

const qaData = [
  {
    question: "What is an eSIM?",
    answer:
      "An eSIM is a digital SIM that allows you to activate a cellular plan without a physical SIM card."
  },
  {
    question: "Can I use eSIM internationally?",
    answer:
      "Yes, eSIM lets you connect globally without changing SIM cards or paying expensive roaming fees."
  },
  {
    question: "Is eSIM secure?",
    answer:
      "Yes. eSIMs are embedded directly into your device, making them more secure and harder to steal or clone."
  },
  {
    question: "Can I keep my physical SIM while using eSIM?",
    answer:
      "Yes. Most devices support dual SIM functionality, allowing you to use your physical SIM and eSIM at the same time."
  },
  {
    question: "How long does eSIM activation take?",
    answer:
      "Activation usually takes just a few minutes after scanning the QR code, as long as you have a stable internet connection."
  },
  {
    question: "Can I switch carriers with eSIM?",
    answer:
      "Yes. eSIM makes it easy to switch carriers without physically swapping SIM cards—just download a new profile."
  }
];

const EsimQASection = () => {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 14 },
        px: { xs: 2, md: 8 },
        background:
          "linear-gradient(180deg, rgba(255,69,0,0.12) 0%, #FFF7ED 40%, #FFFFFF 100%)"
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" }, // stack on mobile
            gap: { xs: 8, md: 10 }, // responsive spacing
            alignItems: "flex-start",
          }}
        >
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            style={{ flex: 1 }}
          >
            {/* Headline with split colors */}
            <Typography
              sx={{
                fontSize: { xs: 28, sm: 32, md: 42 },
                fontWeight: 900,
                lineHeight: 1.1,
                mb: 2
              }}
            >
              <Box component="span" sx={{ color: "#000000" }}>
                Everything you need,
              </Box>
              <br />
              <Box component="span" sx={{ color: "#B76E79" }}>
                clearly answered.
              </Box>
            </Typography>

            {/* Paragraph */}
            <Typography
              sx={{
                color: "#6b3a24",
                fontSize: { xs: 14, md: 16 },
                maxWidth: { xs: "100%", md: 420 },
                lineHeight: 1.8,
                mb: 5
              }}
            >
              Simple explanations about eSIM usage, supported devices,
              security, activation, and how to stay connected wherever you travel.
            </Typography>

            {/* CTA CARD */}
            <Box
              sx={{
                p: 4,
                borderRadius: 4,
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.85), rgba(255,255,255,0.55))",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.9)",
                boxShadow: "0 20px 40px rgba(255,69,0,0.12)",
                width: { xs: "100%", md: "auto" }
              }}
            >
              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#B76E79",
                  mb: 1.2,
                  fontSize: { xs: 16, md: 18 }
                }}
              >
                Still have questions?
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: 13, md: 14 },
                  color: "#5a2d1a",
                  mb: 3
                }}
              >
                Talk to our support team and get help choosing the best eSIM
                plan for your journey.
              </Typography>

              <Button
                sx={{
                  backgroundColor: "#FF4500",
                  color: "#fff",
                  px: { xs: 3, md: 4 },
                  py: 1.2,
                  fontWeight: 700,
                  borderRadius: 999,
                  textTransform: "none",
                  boxShadow: "0 10px 20px rgba(255,69,0,0.35)",
                  fontSize: { xs: 14, md: 16 },
                  "&:hover": {
                    backgroundColor: "#e03e00"
                  }
                }}
              >
                Contact Support
              </Button>
            </Box>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            style={{ flex: 1 }}
          >
            {qaData.map((item, index) => (
              <Accordion
                key={index}
                sx={{
                  mb: 3,
                  borderRadius: 3,
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.7))",
                  backdropFilter: "blur(18px)",
                  border: "1px solid rgba(255,255,255,0.9)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
                  "&:before": { display: "none" }
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: "#FF4500" }} />}
                >
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: 14, md: 16 }
                    }}
                  >
                    {item.question}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails>
                  <Typography
                    sx={{
                      color: "#444",
                      lineHeight: 1.7,
                      fontSize: { xs: 13, md: 14 }
                    }}
                  >
                    {item.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default EsimQASection;
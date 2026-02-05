import {
  Box,
  Typography,
  Link,
  Stack,
  IconButton,
  SvgIcon,
} from "@mui/material";
import {
  Facebook,
  Instagram,
  LinkedIn,
  Phone,
  Email,
  LocationOn,
} from "@mui/icons-material";

/* TikTok Icon (MUI DOES NOT PROVIDE ONE) */
const TikTokIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path d="M16.5 1h-2.6v13.2c0 1.8-1.4 3.3-3.2 3.3-1.8 0-3.2-1.5-3.2-3.3 0-1.8 1.4-3.2 3.2-3.2.3 0 .6 0 .9.1V8.4c-.3 0-.6-.1-.9-.1-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6V7.3c.8.6 1.8 1 2.9 1V5.6c-1.8-.1-3.1-1.4-3.1-3.1Z" />
  </SvgIcon>
);

const Footer = () => {
  return (
    <Box component="footer">
      {/* MAIN FOOTER */}
      <Box
        sx={{
          backgroundColor: "#111",
          color: "#ccc",
          px: { xs: 3, md: 8 },
          py: 6,
        }}
      >
        {/* GRID LAYOUT */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "2fr 1fr 1fr 1fr",
            },
            gap: 4,
          }}
        >
          {/* COLUMN 1 */}
          <Box>
            <Typography variant="h6" color="white" gutterBottom>
              ekaSIM
            </Typography>
            <Typography variant="body2" sx={{ lineHeight: 1.7 }}>
              ekaSIM provides seamless global eSIM solutions for travelers.
              Stay connected anywhere in the world with affordable and
              reliable data plans.
            </Typography>

            <Stack direction="row" spacing={1} mt={2}>
              {[<Facebook />, <Instagram />, <LinkedIn />, <TikTokIcon />].map(
                (icon, i) => (
                  <IconButton
                    key={i}
                    sx={{
                      color: "#aaa",
                      "&:hover": { color: "#ff7a00" },
                    }}
                  >
                    {icon}
                  </IconButton>
                )
              )}
            </Stack>
          </Box>

          {/* COLUMN 2 */}
          <Box>
            <Typography variant="h6" color="white" gutterBottom>
              Quick Links
            </Typography>
            {["About Us", "Destinations", "Blogs", "FAQs", "Contact Us"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  underline="none"
                  display="block"
                  sx={{
                    color: "#aaa",
                    mb: 1,
                    "&:hover": { color: "#ff7a00" },
                  }}
                >
                  {item}
                </Link>
              )
            )}
          </Box>

          {/* COLUMN 3 */}
          <Box>
            <Typography variant="h6" color="white" gutterBottom>
              Resources
            </Typography>
            {[
              "View eSIM Compatible Devices",
              "Privacy Policy",
              "Return Policy",
              "Terms & Conditions",
            ].map((item) => (
              <Link
                key={item}
                href="#"
                underline="none"
                display="block"
                sx={{
                  color: "#aaa",
                  mb: 1,
                  "&:hover": { color: "#ff7a00" },
                }}
              >
                {item}
              </Link>
            ))}
          </Box>

          {/* COLUMN 4 */}
          <Box>
            <Typography variant="h6" color="white" gutterBottom>
              Contact
            </Typography>

            <Stack direction="row" spacing={1} mb={1}>
              <Phone sx={{ color: "#ff7a00" }} />
              <Typography variant="body2">+234 800 000 0000</Typography>
            </Stack>

            <Stack direction="row" spacing={1} mb={1}>
              <Email sx={{ color: "#ff7a00" }} />
              <Typography variant="body2">support@ekasim.com</Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <LocationOn sx={{ color: "#ff7a00" }} />
              <Typography variant="body2">Lagos, Nigeria</Typography>
            </Stack>
          </Box>
        </Box>
      </Box>

      {/* COPYRIGHT SECTION */}
      <Box
        sx={{
          backgroundColor: "#FFFAF0", 
          color: "#333",
          textAlign: "center",
          py: 2,
          mt: 2,
        }}
      >
        <Typography variant="body2">
          &copy; {new Date().getFullYear()} ekaSIM. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
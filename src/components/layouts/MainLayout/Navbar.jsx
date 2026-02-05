import { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const MotionAppBar = motion.create(AppBar);

const navItems = [
  { label: "Home", path: "/" },
  { label: "Destination", path: "/destination" },
  { label: "About Us", path: "/about" },
  { label: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <MotionAppBar
        elevation={0}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        sx={{
          background: "linear-gradient(180deg, rgba(255,69,0,0.08), #FFF5E6)",
          backdropFilter: "blur(12px)",
          color: "#000",
          px: { xs: 1, md: 4 },
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* LOGO */}
          <Typography
            component={Link}
            to="/"
            sx={{
              fontWeight: 700,
              fontSize: "1.6rem",
              textDecoration: "none",
              color: "#FF4500",
            }}
          >
            ekaSIM
          </Typography>

          {/* DESKTOP NAV */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 4,
              alignItems: "center",
            }}
          >
            {navItems.map((item) => (
              <Typography
                key={item.label}
                component={Link}
                to={item.path}
                sx={{
                  textDecoration: "none",
                  color: "#000",
                  fontWeight: 500,
                  position: "relative",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    width: "0%",
                    height: "2px",
                    bottom: -4,
                    left: 0,
                    backgroundColor: "#FF4500",
                    transition: "width 0.3s ease",
                  },
                  "&:hover::after": {
                    width: "100%",
                  },
                }}
              >
                {item.label}
              </Typography>
            ))}

            <Button
              component={Link}
              to="/login"
              sx={{
                backgroundColor: "#FF4500",
                color: "#fff",
                px: 3,
                py: 1,
                borderRadius: "20px",
                textTransform: "none",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: "#CC5500",
                },
              }}
            >
              Sign In
            </Button>
          </Box>

          {/* MOBILE MENU ICON */}
          <IconButton
            onClick={() => setOpen(true)}
            sx={{
              display: { xs: "flex", md: "none" },
              color: "#FF4500",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </MotionAppBar>

      {/* MOBILE DRAWER */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            width: 260,
            height: "100%",
            backgroundColor: "#FFDAB9",
            p: 3,
          }}
        >
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "1.4rem",
              color: "#FF4500",
              mb: 3,
            }}
          >
            ekaSIM
          </Typography>

          <List>
            {navItems.map((item) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  onClick={() => setOpen(false)}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: 500,
                      color: "#000",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Button
            component={Link}
            to="/login"
            fullWidth
            sx={{
              mt: 3,
              backgroundColor: "#FF4500",
              color: "#fff",
              py: 1.2,
              borderRadius: "20px",
              textTransform: "none",
              fontWeight: 600,
              "&:hover": {
                backgroundColor: "#CC5500",
              },
            }}
          >
            Sign In
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;

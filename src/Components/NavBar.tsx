import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Container,
  Divider,
  Modal,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import type { MouseEvent } from "react";
import { FormModal } from "./FormModal";
import { Logo } from "./Logo";
import data from "../data.json";
import MenuIcon from "@mui/icons-material/Menu";

const links = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

// Returns the id of the section crossing the middle of the screen.
const useActiveSection = () => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) =>
          setActive((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? "" : current;
          })
        ),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
};

export const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const active = useActiveSection();
  // From other pages, section links have to go back to the home page first
  const homePath = useLocation().pathname === "/" ? "" : "/";

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleMenuClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="sticky"
      color="primary"
      elevation={0}
      sx={{
        backgroundColor: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(0, 0, 0, 0.07)",
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          <Box component="a" href="/" aria-label={`${data.info.name}, home`}>
            <Logo />
          </Box>

          <Box
            component="nav"
            aria-label="Main"
            sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5 }}
          >
            {links.map(({ id, label }) => (
              <Button
                key={id}
                href={`${homePath}#${id}`}
                aria-current={active === id ? "location" : undefined}
                sx={{
                  textTransform: "none",
                  fontSize: 16,
                  fontWeight: 600,
                  px: 1.5,
                  color: active === id ? "var(--brand)" : "#3c4643",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    left: 12,
                    right: 12,
                    bottom: 4,
                    height: 2,
                    backgroundColor: "var(--brand)",
                    transform: active === id ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.25s ease",
                  },
                  "&:hover": {
                    color: "var(--brand)",
                    backgroundColor: "transparent",
                  },
                }}
              >
                {label}
              </Button>
            ))}
            <Button
              color="secondary"
              href={data.info.CV}
              download="Pratik_CV.pdf"
              sx={{ textTransform: "none", fontSize: 16, fontWeight: 600, ml: 2 }}
            >
              Download CV
            </Button>
            <Button
              variant="contained"
              color="secondary"
              disableElevation
              onClick={handleOpen}
              sx={{ textTransform: "none", fontSize: 16, fontWeight: 700, borderRadius: 2, ml: 1 }}
            >
              Say Hello
            </Button>
          </Box>

          <Box sx={{ display: { xs: "block", md: "none" } }}>
            <IconButton
              edge="end"
              color="inherit"
              aria-label="Open menu"
              aria-haspopup="true"
              onClick={(event: MouseEvent<HTMLElement>) =>
                setAnchorEl(event.currentTarget)
              }
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              // Otherwise focus returns to the menu button and cancels the jump
              disableRestoreFocus
              disableScrollLock
              slotProps={{ paper: { sx: { borderRadius: 2, minWidth: 200 } } }}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              {links.map(({ id, label }) => (
                <MenuItem
                  key={id}
                  component="a"
                  href={`${homePath}#${id}`}
                  onClick={handleMenuClose}
                  sx={{ py: 1.25 }}
                >
                  {label}
                </MenuItem>
              ))}
              <Divider />
              <MenuItem
                component="a"
                href={data.info.CV}
                download="Pratik_CV.pdf"
                onClick={handleMenuClose}
                sx={{ py: 1.25 }}
              >
                Download CV
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleOpen();
                  handleMenuClose();
                }}
                sx={{ py: 1.25, fontWeight: 700, color: "var(--brand)" }}
              >
                Say Hello
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
      <Modal open={open} onClose={handleClose}>
        <FormModal open={open} handleClose={handleClose} />
      </Modal>
    </AppBar>
  );
};

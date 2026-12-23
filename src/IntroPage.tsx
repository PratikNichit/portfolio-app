import { Container, Typography, Box, Button, IconButton, Modal, Stack } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { motion } from "framer-motion";
import { useState } from "react";
import { FormModal } from "./Components/FormModal";
import data from "./data.json";

const socials = [
  { label: "GitHub", href: data.social.gitHubUrl, Icon: GitHubIcon },
  { label: "LinkedIn", href: data.social.linkedInUrl, Icon: LinkedInIcon },
  { label: "X", href: data.social.xUrl, Icon: XIcon },
];

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

const buttonSx = {
  textTransform: "none",
  borderRadius: 2,
  fontSize: 17,
  fontWeight: 700,
  px: 3,
  py: 1.25,
  boxShadow: "none",
};

export const IntroPage = () => {
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  return (
    <Container sx={{ py: { xs: 5, md: 10 } }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.25fr 1fr" },
          gap: { xs: 6, md: 9 },
          alignItems: "center",
        }}
      >
        <Box>
          <motion.div {...rise(0)}>
            <Typography component="h1" sx={{ color: "#16201d" }}>
              <Box
                component="span"
                sx={{
                  display: "block",
                  mb: 2,
                  fontWeight: 700,
                  fontSize: { xs: 17, md: 20 },
                  color: "var(--brand)",
                }}
              >
                Hey, I'm {data.info.name}
              </Box>
              <Box
                component="span"
                sx={{
                  display: "block",
                  fontWeight: 700,
                  fontSize: { xs: 38, sm: 50, md: 60 },
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                }}
              >
                I build fast websites and mobile apps for businesses
              </Box>
            </Typography>
          </motion.div>

          <motion.div {...rise(0.12)}>
            <Typography
              sx={{
                mt: 3,
                maxWidth: 500,
                fontSize: { xs: 17, md: 19 },
                fontWeight: 500,
                lineHeight: 1.6,
                color: "#55605c",
              }}
            >
              Full stack developer in Pune, working with React, React Native,
              Node.js and WordPress.
            </Typography>
          </motion.div>

          <motion.div {...rise(0.24)}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 4 }}>
              <Button
                variant="contained"
                color="secondary"
                href="#projects"
                endIcon={<ArrowDownwardIcon />}
                sx={buttonSx}
              >
                View my work
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => setOpen(true)}
                sx={buttonSx}
              >
                Contact me
              </Button>
            </Box>
            <Stack direction="row" spacing={0.5} sx={{ mt: 3, ml: -1 }}>
              {socials.map(({ label, href, Icon }) => (
                <IconButton
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${data.info.name} on ${label}`}
                  sx={{ color: "#55605c", "&:hover": { color: "var(--brand)" } }}
                >
                  <Icon />
                </IconButton>
              ))}
            </Stack>
          </motion.div>
        </Box>

        {/* Photo on an offset block of the brand colour */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: { xs: 300, sm: 380, md: 420 },
            mx: { xs: 0, md: "auto" },
            aspectRatio: "4 / 5",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: 1, x: 18, y: 18 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 20,
              background: "var(--brand)",
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            style={{
              position: "relative",
              height: "100%",
              overflow: "hidden",
              borderRadius: 20,
              background:
                "linear-gradient(rgba(var(--brand-rgb), 0.14), rgba(var(--brand-rgb), 0.14)), #fff",
            }}
          >
            {/* multiply lets the tint show through the photo's white background */}
            <img
              src="/image.webp"
              alt={`${data.info.name}, full stack developer`}
              decoding="async"
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                mixBlendMode: "multiply",
              }}
            />
          </motion.div>
        </Box>
      </Box>
      <Modal open={open} onClose={handleClose}>
        <FormModal open={open} handleClose={handleClose} />
      </Modal>
    </Container>
  );
};

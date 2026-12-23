import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
  Modal,
} from "@mui/material";
import { SubTitle } from "./Components/SubTitle";
import { SelfInfo } from "./Components/SelfInfo";
import { Reveal } from "./Components/Reveal";
import data from "./data.json";
import { useState } from "react";
import { FormModal } from "./Components/FormModal";

interface SkillCategory {
  category: string;
  items: string[];
}

interface AboutMePage {
  para1: string;
  para2: string;
  para3: string;
  skills: SkillCategory[];
}

const aboutData: AboutMePage = data.aboutMePage;

const headingSx = {
  fontWeight: 800,
  mb: 2,
  fontSize: { xs: 17, sm: 20, md: 25 },
};

export const AboutPage = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box
      component="section"
      id="about"
      sx={{ backgroundColor: "#f5f7f6", py: { xs: 7, md: 11 } }}
    >
      <Container>
        <SubTitle
          title="About Me"
          description="What I do, and the tools I use to do it."
        />
        <Reveal>
        <Grid container spacing={5} sx={{ mt: { xs: 0, md: 2 } }}>
          {/* Left Section */}
          <Grid item xs={12} sm={6}>
            <Box>
              <Typography variant="h2" sx={headingSx}>
                Get to know me
              </Typography>
              <SelfInfo
                para1={aboutData.para1}
                para2={aboutData.para2}
                para3={aboutData.para3}
              />
              <Button
                variant="contained"
                size="large"
                color="secondary"
                sx={{ mt: 4, textTransform: "none", borderRadius: 2, fontWeight: 700 }}
                disableElevation
                onClick={handleOpen}
              >
                Contact Me
              </Button>
            </Box>
          </Grid>

          {/* Right Section */}
          <Grid item xs={12} sm={6}>
            <Typography variant="h2" sx={headingSx}>
              My skills
            </Typography>
            {aboutData.skills.map(({ category, items }) => (
              <Box key={category} sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                  {category}
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                  {items.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      sx={{
                        borderRadius: 2,
                        backgroundColor: "#fff",
                        border: "1px solid rgba(0, 0, 0, 0.1)",
                        fontSize: { xs: 14, md: 16 },
                        fontWeight: 600,
                      }}
                    />
                  ))}
                </Box>
              </Box>
            ))}
          </Grid>
        </Grid>
        </Reveal>
      </Container>
      <Modal open={open} onClose={handleClose}>
        <FormModal open={open} handleClose={handleClose} />
      </Modal>
    </Box>
  );
};
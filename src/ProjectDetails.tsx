import { Box, Typography, Container, Button } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { NavBar } from "./Components/NavBar";
import { ProjectDetailContent } from "./Components/ProjectDetailContent";
import { FooterSection } from "./FooterSection";
import type { Project } from "./types";
import data from "./data.json";

const projects: Project[] = data.projectPage.ProjectList;

export const ProjectDetails = () => {
  const { title } = useParams<{ title: string }>();
  const index = projects.findIndex(
    (p) => p.title.toLowerCase() === title?.toLowerCase()
  );

  // Start at the top, including when moving on to the next project
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [title]);

  if (index === -1) {
    return (
      <>
        <NavBar />
        <Container sx={{ py: { xs: 10, md: 16 } }}>
          <Typography component="h1" sx={{ fontWeight: 700, fontSize: { xs: 32, md: 44 } }}>
            Project not found
          </Typography>
          <Typography sx={{ mt: 1.5, mb: 4, fontSize: 18, color: "#55605c" }}>
            It might have been moved or renamed.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            disableElevation
            component={Link}
            to="/#projects"
            startIcon={<ArrowBackIcon />}
            sx={{ textTransform: "none", fontWeight: 700, borderRadius: 2 }}
          >
            See all projects
          </Button>
        </Container>
      </>
    );
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <NavBar />
      <Container component="main" sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 8, md: 12 } }}>
        <Button
          color="secondary"
          component={Link}
          to="/#projects"
          startIcon={<ArrowBackIcon />}
          sx={{ textTransform: "none", fontWeight: 700, fontSize: 16, ml: -1, mb: { xs: 3, md: 5 } }}
        >
          Back to projects
        </Button>
        {/* key resets the animations and image state for each project */}
        <ProjectDetailContent key={project.title} project={project} />
      </Container>

      <Box
        component={Link}
        to={`/ProjectDetails/${encodeURIComponent(nextProject.title)}`}
        sx={{
          display: "block",
          textDecoration: "none",
          backgroundColor: "#f5f7f6",
          py: { xs: 5, md: 8 },
          transition: "background-color 0.25s ease",
          "&:hover": { backgroundColor: "rgba(var(--brand-rgb), 0.12)" },
          "&:hover .next-arrow": { transform: "translateX(8px)" },
          "&:focus-visible": {
            outline: "2px solid var(--brand)",
            outlineOffset: "-4px",
          },
        }}
      >
        <Container
          sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 3 }}
        >
          <Box>
            <Typography sx={{ fontWeight: 600, color: "#55605c" }}>Next project</Typography>
            <Typography
              sx={{
                mt: 0.5,
                fontWeight: 700,
                fontSize: { xs: 24, md: 36 },
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "#16201d",
              }}
            >
              {nextProject.title}
            </Typography>
          </Box>
          <ArrowForwardIcon
            className="next-arrow"
            sx={{
              fontSize: { xs: 32, md: 44 },
              color: "var(--brand)",
              transition: "transform 0.25s ease",
            }}
          />
        </Container>
      </Box>
      <FooterSection />
    </>
  );
};

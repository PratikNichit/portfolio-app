import { Box, Container, Typography } from "@mui/material";
import { SubTitle } from "./Components/SubTitle";
import { FeaturedProject } from "./Components/FeaturedProject";
import { ProjectCard } from "./Components/ProjectCard";
import { Reveal } from "./Components/Reveal";
import type { Project } from "./types";

interface Props {
  ProjectList: Project[];
}

export const ProjectPage = ({ ProjectList }: Props) => {
  const featured = ProjectList.filter((project) => project.featured);
  const others = ProjectList.filter((project) => !project.featured);

  return (
    <Box
      component="section"
      id="projects"
      sx={{ py: { xs: 7, md: 11 }, borderTop: "1px solid rgba(0, 0, 0, 0.07)" }}
    >
      <Container>
        <SubTitle
          title="My Recent Work"
          description="Client and personal projects I have designed, built and shipped."
        />
        <Box sx={{ display: "grid", gap: { xs: 8, md: 12 }, mt: { xs: 5, md: 7 } }}>
          {featured.map((project, index) => (
            <FeaturedProject
              key={project.title}
              project={project}
              imageOnRight={index % 2 === 1}
            />
          ))}
        </Box>

        <Typography
          component="h3"
          sx={{ mt: { xs: 9, md: 13 }, mb: 3, fontWeight: 700, fontSize: { xs: 22, md: 26 } }}
        >
          More projects
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: 3,
          }}
        >
          {others.map((project, index) => (
            <Reveal
              key={project.title}
              delay={(index % 3) * 0.08}
              style={{ height: "100%" }}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

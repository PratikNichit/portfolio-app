import { Box, Button, Typography } from "@mui/material";
import LaunchIcon from "@mui/icons-material/Launch";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useState } from "react";
import type { Project } from "../types";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { ProjectImage } from "./ProjectImage";
import { Reveal } from "./Reveal";

interface Props {
  project: Project;
  imageOnRight: boolean;
}

const linkSx = { textTransform: "none", fontWeight: 700, fontSize: 16 };

export const FeaturedProject = ({ project, imageOnRight }: Props) => {
  const [open, setOpen] = useState(false);
  const { title, subTitle, imageUrl, highlights, techUsed, gitLink, viewLink } =
    project;

  return (
    <Reveal>
      <Box
        component="article"
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: imageOnRight ? "1fr 1.25fr" : "1.25fr 1fr",
          },
          gap: { xs: 3, md: 7 },
          alignItems: "center",
        }}
      >
        <Box
          onClick={() => setOpen(true)}
          sx={{
            order: { md: imageOnRight ? 1 : 0 },
            aspectRatio: "16 / 9",
            overflow: "hidden",
            borderRadius: 3,
            border: "1px solid rgba(0, 0, 0, 0.08)",
            cursor: "pointer",
            "&:hover .project-image": { transform: "scale(1.04)" },
          }}
        >
          <ProjectImage src={imageUrl} title={title} />
        </Box>

        <Box>
          <Typography
            component="h3"
            sx={{
              fontWeight: 700,
              fontSize: { xs: 25, md: 32 },
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              color: "#16201d",
            }}
          >
            {title}
          </Typography>
          <Typography
            sx={{ mt: 1.5, fontSize: 17, fontWeight: 500, lineHeight: 1.6, color: "#55605c" }}
          >
            {subTitle}
          </Typography>

          {highlights && (
            <Box
              component="ul"
              sx={{
                mt: 2,
                mb: 0,
                pl: 2.5,
                typography: "body1",
                "& li": { mb: 0.75, fontSize: 16, fontWeight: 500, color: "#2c3633" },
                "& li::marker": { color: "var(--brand)" },
              }}
            >
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </Box>
          )}

          <Typography sx={{ mt: 2.5, fontSize: 15, fontWeight: 600, color: "#55605c" }}>
            {techUsed
              .slice(0, 5)
              .map((tech) => tech.name)
              .join(", ")}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
            <Button
              variant="contained"
              color="secondary"
              disableElevation
              onClick={() => setOpen(true)}
              aria-label={`Read more about ${title}`}
              sx={{ ...linkSx, borderRadius: 2, px: 2.5 }}
            >
              Read more
            </Button>
            {viewLink && (
              <Button
                color="secondary"
                href={viewLink}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<LaunchIcon />}
                sx={linkSx}
              >
                Live demo
              </Button>
            )}
            {gitLink && (
              <Button
                color="secondary"
                href={gitLink}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<GitHubIcon />}
                sx={linkSx}
              >
                GitHub
              </Button>
            )}
          </Box>
        </Box>
      </Box>
      <ProjectDetailModal
        open={open}
        onClose={() => setOpen(false)}
        project={project}
      />
    </Reveal>
  );
};

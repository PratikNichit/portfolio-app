import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import { useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import type { Project } from "../types";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { ProjectImage } from "./ProjectImage";

interface Props {
  project: Project;
}

const clampTwoLines = {
  overflow: "hidden",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
};

export const ProjectCard = ({ project }: Props) => {
  const { title, subTitle, imageUrl, techUsed, gitLink, viewLink } = project;
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpen = () => setModalOpen(true);
  const stopPropagation = (event: MouseEvent) => event.stopPropagation();

  const handleKeyDown = (event: KeyboardEvent) => {
    // Let the links and button inside the card handle their own keys
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <>
      <ProjectDetailModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        project={project}
      />
      <Card
        variant="outlined"
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderRadius: 3,
          cursor: "pointer",
          transition: "border-color 0.25s ease, box-shadow 0.25s ease",
          "&:hover": {
            borderColor: "rgba(var(--brand-rgb), 0.45)",
            boxShadow: "0 10px 28px rgba(0, 0, 0, 0.08)",
          },
          "&:hover .project-image": { transform: "scale(1.05)" },
          "&:focus-visible": {
            outline: "2px solid var(--brand)",
            outlineOffset: "2px",
          },
        }}
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`View details for ${title} project`}
      >
        <Box sx={{ height: 200, overflow: "hidden", flexShrink: 0 }}>
          <ProjectImage src={imageUrl} title={title} />
        </Box>

        <CardContent sx={{ flexGrow: 1, pb: 1 }}>
          <Typography
            component="h3"
            sx={{ fontWeight: 700, fontSize: 21, lineHeight: 1.3, mb: 1, ...clampTwoLines }}
          >
            {title}
          </Typography>
          <Typography
            sx={{ color: "#55605c", fontSize: 15, fontWeight: 500, mb: 2, ...clampTwoLines }}
          >
            {subTitle}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
            {techUsed.slice(0, 3).map((tech) => (
              <Chip key={tech.name} label={tech.name} size="small" variant="outlined" />
            ))}
            {techUsed.length > 3 && (
              <Chip label={`+${techUsed.length - 3}`} size="small" variant="outlined" />
            )}
          </Box>
        </CardContent>

        <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
          <Button
            color="secondary"
            onClick={(event) => {
              event.stopPropagation();
              handleOpen();
            }}
            sx={{ textTransform: "none", fontWeight: 700, fontSize: 15, ml: -1 }}
          >
            Details
          </Button>
          <Box>
            {gitLink && (
              <Tooltip title="View on GitHub">
                <IconButton
                  href={gitLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={stopPropagation}
                  aria-label={`View ${title} on GitHub`}
                >
                  <GitHubIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {viewLink && (
              <Tooltip title="View live demo">
                <IconButton
                  href={viewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={stopPropagation}
                  aria-label={`View ${title} live demo`}
                >
                  <LaunchIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </CardActions>
      </Card>
    </>
  );
};

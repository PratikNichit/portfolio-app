import { Box, Button, Container, Dialog, Slide } from "@mui/material";
import { forwardRef, useId } from "react";
import type { TransitionProps } from "@mui/material/transitions";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import type { Project } from "../types";
import { ProjectDetailContent } from "./ProjectDetailContent";

interface Props {
  open: boolean;
  onClose: () => void;
  project: Project;
}

// Slide up transition — feels like a page push
const Transition = forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export const ProjectDetailModal = ({ open, onClose, project }: Props) => {
  const titleId = useId();

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      TransitionComponent={Transition}
      aria-labelledby={titleId}
    >
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          py: 1.25,
          borderBottom: "1px solid rgba(0, 0, 0, 0.07)",
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Container>
          <Button
            color="secondary"
            startIcon={<ArrowBackIcon />}
            onClick={onClose}
            sx={{ textTransform: "none", fontWeight: 700, fontSize: 16, ml: -1 }}
          >
            Back to projects
          </Button>
        </Container>
      </Box>
      <Container sx={{ py: { xs: 5, md: 8 } }}>
        <ProjectDetailContent project={project} titleId={titleId} />
      </Container>
    </Dialog>
  );
};

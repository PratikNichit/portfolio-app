import { Box, Typography } from "@mui/material";
import { useState } from "react";

interface Props {
  src: string;
  title: string;
}

// Fills its parent. Shows the project name if there is no screenshot yet.
export const ProjectImage = ({ src, title }: Props) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          p: 2.5,
          boxSizing: "border-box",
          backgroundColor: "var(--brand-dark)",
        }}
      >
        <Typography
          aria-hidden="true"
          sx={{ color: "#fff", fontWeight: 700, fontSize: 24, lineHeight: 1.2 }}
        >
          {title}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="img"
      className="project-image"
      src={src}
      alt={`${title} screenshot`}
      loading="lazy"
      onError={() => setFailed(true)}
      sx={{
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "top",
        transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        "@media (prefers-reduced-motion: reduce)": { transition: "none" },
      }}
    />
  );
};

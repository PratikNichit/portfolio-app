import { Box, Button, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import CheckIcon from "@mui/icons-material/Check";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Project, TechStack } from "../types";
import { Reveal } from "./Reveal";

interface Props {
  project: Project;
  titleId?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

const headingSx = {
  fontWeight: 700,
  fontSize: { xs: 21, md: 24 },
  letterSpacing: "-0.01em",
  color: "#16201d",
};

const buttonSx = {
  textTransform: "none",
  borderRadius: 2,
  fontWeight: 700,
  fontSize: 16,
  px: 2.5,
  py: 1,
};

// Falls back to the first letter when a logo is missing
const TechLogo = ({ name, link }: TechStack) => {
  const [failed, setFailed] = useState(!link);

  if (failed) {
    return (
      <Box component="span" aria-hidden="true" sx={{ fontWeight: 700, fontSize: 18 }}>
        {name[0]}
      </Box>
    );
  }
  return (
    <img
      src={link}
      alt=""
      onError={() => setFailed(true)}
      style={{ width: "100%", height: "100%", objectFit: "contain" }}
    />
  );
};

// Shared by the project pop-up and the /ProjectDetails/:title page.
export const ProjectDetailContent = ({ project, titleId }: Props) => {
  const { title, subTitle, highlights, techUsed, gitLink, viewLink, details } =
    project;
  const [bannerFailed, setBannerFailed] = useState(false);

  return (
    <article>
      <motion.div {...rise(0)}>
        <Typography
          id={titleId}
          component="h1"
          sx={{
            maxWidth: 820,
            fontWeight: 700,
            fontSize: { xs: 34, sm: 44, md: 56 },
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "#16201d",
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            mt: 2.5,
            maxWidth: 680,
            fontSize: { xs: 17, md: 20 },
            fontWeight: 500,
            lineHeight: 1.6,
            color: "#55605c",
          }}
        >
          {subTitle}
        </Typography>
        {(viewLink || gitLink) && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 3.5 }}>
            {viewLink && (
              <Button
                variant="contained"
                color="secondary"
                disableElevation
                startIcon={<LaunchIcon />}
                href={viewLink}
                target="_blank"
                rel="noopener noreferrer"
                sx={buttonSx}
              >
                Live demo
              </Button>
            )}
            {gitLink && (
              <Button
                variant={viewLink ? "outlined" : "contained"}
                color="secondary"
                disableElevation
                startIcon={<GitHubIcon />}
                href={gitLink}
                target="_blank"
                rel="noopener noreferrer"
                sx={buttonSx}
              >
                GitHub
              </Button>
            )}
          </Box>
        )}
      </motion.div>

      {!bannerFailed && (
        <motion.div {...rise(0.15)}>
          {/* Screenshot on a panel of the brand colour */}
          <Box
            sx={{
              mt: { xs: 5, md: 7 },
              p: { xs: 1.5, sm: 3, md: 5 },
              borderRadius: { xs: 3, md: 5 },
              backgroundColor: "var(--brand)",
            }}
          >
            <Box
              component="img"
              src={project.bannerImage || project.imageUrl}
              alt={`${title} screenshot`}
              onError={() => setBannerFailed(true)}
              sx={{
                display: "block",
                maxWidth: "100%",
                maxHeight: { md: 560 },
                mx: "auto",
                borderRadius: { xs: 2, md: 3 },
              }}
            />
          </Box>
        </motion.div>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) 320px" },
          gap: { xs: 6, md: 10 },
          alignItems: "start",
          mt: { xs: 6, md: 9 },
        }}
      >
        <Box>
          <Reveal>
            <Typography component="h2" sx={headingSx}>
              About the project
            </Typography>
            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: 18, md: 21 },
                fontWeight: 500,
                lineHeight: 1.65,
                color: "#16201d",
              }}
            >
              {details.para1}
            </Typography>
          </Reveal>

          {highlights && (
            <Reveal>
              <Box
                component="ul"
                sx={{
                  listStyle: "none",
                  m: 0,
                  mt: 4,
                  p: { xs: 2.5, md: 3.5 },
                  display: "grid",
                  gap: 1.75,
                  borderRadius: 3,
                  backgroundColor: "rgba(var(--brand-rgb), 0.07)",
                }}
              >
                {highlights.map((highlight) => (
                  <Box
                    component="li"
                    key={highlight}
                    sx={{ display: "flex", gap: 1.5, typography: "body1", fontWeight: 600 }}
                  >
                    <CheckIcon sx={{ color: "var(--brand)" }} />
                    {highlight}
                  </Box>
                ))}
              </Box>
            </Reveal>
          )}

          {[details.para2, details.para3].filter(Boolean).map((para) => (
            <Reveal key={para}>
              <Typography
                sx={{
                  mt: 3.5,
                  maxWidth: "68ch",
                  fontSize: { xs: 16, md: 17 },
                  fontWeight: 500,
                  lineHeight: 1.8,
                  color: "#3c4643",
                }}
              >
                {para}
              </Typography>
            </Reveal>
          ))}
        </Box>

        <Box component="aside" sx={{ position: { md: "sticky" }, top: 96 }}>
          <Typography component="h2" sx={headingSx}>
            Built with
          </Typography>
          <Box
            component="ul"
            sx={{
              listStyle: "none",
              m: 0,
              mt: 2,
              p: 0,
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", md: "1fr" },
              columnGap: 2,
            }}
          >
            {techUsed.map((tech, index) => (
              <motion.li
                key={tech.name}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05, ease }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.75,
                    py: 1.25,
                    borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
                    typography: "body1",
                    fontWeight: 600,
                  }}
                >
                  <Box
                    sx={{
                      width: 30,
                      height: 30,
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      color: "var(--brand)",
                    }}
                  >
                    <TechLogo {...tech} />
                  </Box>
                  {tech.name}
                </Box>
              </motion.li>
            ))}
          </Box>
        </Box>
      </Box>
    </article>
  );
};

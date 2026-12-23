import { Typography, Box } from "@mui/material";
import { Reveal } from "./Reveal";

interface Props {
  title: string;
  description: string;
}

export const SubTitle = ({ title, description }: Props) => {
  return (
    <Reveal>
      <Box sx={{ maxWidth: 640 }}>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 700,
            fontSize: { xs: 30, md: 44 },
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            color: "#16201d",
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{ mt: 1.5, fontWeight: 500, fontSize: { xs: 16, md: 18 }, color: "#55605c" }}
        >
          {description}
        </Typography>
      </Box>
    </Reveal>
  );
};

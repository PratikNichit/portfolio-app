import { Box, Typography, Chip } from "@mui/material";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

interface Props {
  role: string;
  companyName: string;
  date: string;
  discription: string;
  isLast?: boolean;
}

export const ExperienceCard = ({
  role,
  companyName,
  date,
  discription,
  isLast = false,
}: Props) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        gap: { xs: 1.5, sm: 2, md: 3 },
        position: "relative",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Timeline Column */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flexShrink: 0,
          pt: "4px",
        }}
      >
        {/* Dot */}
        <Box
          sx={{
            width: { xs: 14, sm: 16 },
            height: { xs: 14, sm: 16 },
            borderRadius: "50%",
            backgroundColor: "var(--brand)",
            border: "3.5px solid rgba(var(--brand-rgb), 0.18)",
            flexShrink: 0,
            mt: "4px",
            zIndex: 1,
          }}
        />
        {/* Connector line */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              width: 2,
              flex: 1,
              minHeight: 40,
              marginTop: 6,
              transformOrigin: "top",
              background: "rgba(var(--brand-rgb), 0.3)",
            }}
          />
        )}
      </Box>

      {/* Content */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          pb: isLast ? 0 : { xs: 3.5, md: 5 },
        }}
      >
        <Reveal>
        {/* Content card */}
        <Box
          sx={{
            p: { xs: 2, sm: 2.25, md: 2.5 },
            borderRadius: 2.5,
            border: "1px solid rgba(0, 0, 0, 0.05)",
            backgroundColor: "#fafafa",
            wordBreak: "break-word",
            overflowWrap: "break-word",
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              borderColor: "rgba(var(--brand-rgb), 0.15)",
              boxShadow: "0 2px 12px rgba(var(--brand-rgb), 0.06)",
            },
          }}
        >
          {/* Date chip */}
          <Chip
            label={date}
            size="small"
            sx={{
              mb: 1.5,
              fontSize: { xs: 11.5, sm: 12.5 },
              fontWeight: 600,
              letterSpacing: "0.3px",
              color: "var(--brand)",
              backgroundColor: "rgba(var(--brand-rgb), 0.07)",
              border: "1px solid rgba(var(--brand-rgb), 0.16)",
              borderRadius: "6px",
              height: 26,
              maxWidth: "100%",
              "& .MuiChip-label": { px: 1.2 },
            }}
          />

          {/* Role */}
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: { xs: 16.5, sm: 19, md: 23 },
              lineHeight: 1.3,
              color: "#111",
              letterSpacing: "-0.4px",
              mb: 0.6,
              wordBreak: "break-word",
            }}
          >
            {role}
          </Typography>

          {/* Company */}
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: { xs: 13.5, sm: 14.5, md: 16 },
              color: "#666",
              mb: discription ? 1.5 : 0,
              letterSpacing: "0.1px",
              wordBreak: "break-word",
            }}
          >
            {companyName}
          </Typography>

          {/* Description */}
          {discription && (
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: { xs: 13.5, sm: 14.5, md: 16 },
                color: "#444",
                lineHeight: 1.8,
                wordBreak: "break-word",
              }}
            >
              {discription}
            </Typography>
          )}
        </Box>
        </Reveal>
      </Box>
    </Box>
  );
};

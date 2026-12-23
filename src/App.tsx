import { createTheme, ThemeProvider } from "@mui/material/styles";
import GlobalStyles from "@mui/material/GlobalStyles";
import { MotionConfig } from "framer-motion";
import { HomePage } from "./HomePage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProjectDetails } from "./ProjectDetails";
import { brand } from "./brand";

const theme = createTheme({
  palette: {
    primary: {
      main: "#ffffff", // primary
      contrastText: "#000000",
    },
    secondary: {
      main: brand.main, // Secondary
      dark: brand.dark,
      contrastText: "#ffffff",
    },
    info: {
      main: "#000000", // Warning
      contrastText: "#ffffff",
    },
  },
  typography: {
    fontFamily: "Quicksand, Inconsolata, Arial, sans-serif",
  },
});

const brandVariables = (
  <GlobalStyles
    styles={{
      ":root": {
        "--brand": brand.main,
        "--brand-dark": brand.dark,
        "--brand-rgb": brand.rgb,
      },
    }}
  />
);

function App() {
  return (
    <ThemeProvider theme={theme}>
      {brandVariables}
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ProjectDetails/:title" element={<ProjectDetails />} />
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;

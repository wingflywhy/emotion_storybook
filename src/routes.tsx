import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./components/layout/RootLayout";
import AboutPage from "./pages/About/AboutPage";
import ServicesPage from "./pages/Services/ServicesPage";
import ProjectsPage from "./pages/Projects/ProjectsPage";
import EmotionStorybookPage from "./pages/Home/EmotionStorybookPage";
import EmotionInputPage from "./pages/EmotionInput/EmotionInputPage";
import GeneratingPage from "./pages/Generating/GeneratingPage";
import StoriesListPage from "./pages/Stories/StoriesListPage";
import StorybookPage from "./pages/Storybook/StorybookPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "",
        element: <EmotionStorybookPage />,
        index: true,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "services",
        element: <ServicesPage />,
      },
      {
        path: "projects",
        element: <ProjectsPage />,
      },
      {
        path: "emotion-input",
        element: <EmotionInputPage />,
      },
      {
        path: "generating",
        element: <GeneratingPage />,
      },
      {
        path: "stories",
        element: <StoriesListPage />,
      },
      {
        path: "storybook",
        element: <StorybookPage />,
      },
    ],
  },
]);

export default router;
import { createBrowserRouter } from "react-router"
import { RootLayout } from "@/components/RootLayout"
import { CaseStudyPage } from "@/pages/CaseStudyPage"
import { HomePage } from "@/pages/HomePage"
import { ProjectsPage } from "@/pages/ProjectsPage"
import { RouteErrorPage } from "@/pages/RouteErrorPage"
import { caseStudyLoader } from "@/routes/caseStudyLoader"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "projects", element: <ProjectsPage /> },
      {
        path: "projects/:id",
        element: <CaseStudyPage />,
        loader: caseStudyLoader,
      },
    ],
  },
])

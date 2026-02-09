import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import Layout from "./components/Layout"
import PaymentList from "./components/PaymentList"
import SurveyList from "./components/SurveyList"
import Welcome from "./components/Welcome"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Welcome />,
      },
      {
        path: "survey",
        element: <SurveyList />,
      },
      {
        path: "payment",
        element: <PaymentList />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App

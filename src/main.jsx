import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root.jsx';
import SingleProject from './Component/SingleProject/SingleProject.jsx';
import Home from './Component/Home/Home.jsx';
import LoanPage from './Component/SingleProject/MicroLoan/LoanPage/LoanPage.jsx';
// import MicroLoan from './Component/SingleProject/MicroLoan/MicroLoan.jsx';
// import MicroLoan from './Component/SingleProject/MicroLoan/MicroLoan.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
     {
      index:true,
      Component:Home
     },
      {
        path:"/book-haven",
        Component:SingleProject
      },
      {
        path:"/micro-loan",
        Component:LoanPage
      }

    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />,
  </StrictMode>,
)

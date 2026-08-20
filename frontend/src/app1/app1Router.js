// app1Router.tsx

import App1Layout from "./App1Layout";
// import Dashboard from "./modules/Dashboard";
// import Users from "./modules/Users";
import MAT from "./page/MAT/MAT";
export const app1Routes = [
  {
    path: "/app1",
    element: <App1Layout />,
    children: [
      {
        path: "mat",
        element: <MAT />
      },
      
    ]
  }
];
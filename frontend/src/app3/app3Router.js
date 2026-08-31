// app1Router.tsx

import App3Layout from "./App3Layout";
// import Dashboard from "./modules/Dashboard";
// import Users from "./modules/Users";
import Entity from "./page/Entity/Entity";
export const app3Routes = [
  {
    path: "/app3",
    element: <App3Layout />,
    children: [
      {
        path: "entity",
        element: <Entity />
      },
      
    ]
  }
];
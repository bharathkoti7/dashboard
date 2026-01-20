import Dashboard from "./pages/Dashboard"
import { ProfileSection } from "./components/ProfileSection"
import { useEffect, useState } from "react"
import type { User } from "./App.types";
import { TopBar } from "./components/TopBar/TopBar";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { MoreInfoCard } from "./components/userData/MoreInfoCard";

function AppLayout() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(()=>{
    const stored = sessionStorage.getItem("accountUser");
    if(stored) {
      setUser(JSON.parse(stored));
    }

  },[])

  return (
    <div className="appLayout">
      <TopBar isLoggedIn={user ? true : false}/>
      <aside className="sidebar">
        <ProfileSection user={user} setUser={setUser}/>
      </aside>

      { user ?
        (<main className="mainContent">
          <Outlet />
        </main>) : (
        <div className="dayDisplay" >
          <div>Today is {new Date().toLocaleDateString("en-US", {weekday: "long"})} </div>  
        </div>
      )
      }
    </div>

  )
}

const App = ()=> <RouterProvider router={router} />
export default App

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path:"/",
        element: <Dashboard />
      },
      {
        path: "/user/:id",
        element: <MoreInfoCard />
      }
    ]
  }
])
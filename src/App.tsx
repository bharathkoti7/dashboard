import Dashboard from "./pages/Dashboard"
import { ProfileSection } from "./components/ProfileSection"
import { useState } from "react"
import type { User } from "./App.types";
import { TopBar } from "./components/TopBar/TopBar";

function App() {
  const [user, setUser] = useState<User | null>(null);

  return (
    <div className="appLayout">
      <TopBar isLoggedIn={user ? true : false}/>
      <aside className="sidebar">
        <ProfileSection user={user} setUser={setUser}/>
      </aside>

      { user ?
        (<main className="mainContent">
          <Dashboard />
        </main>) : (
        <div className="dayDisplay" >
          <div>Today is {new Date().toLocaleDateString("en-US", {weekday: "long"})} </div>  
        </div>
      )
      }
    </div>

  )
}

export default App

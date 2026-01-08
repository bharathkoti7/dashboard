import Dashboard from "./pages/Dashboard"
import { ProfileSection } from "./components/ProfileSection"
import { useState } from "react"
import type { User } from "./App.types";

function App() {
  const [user, setUser] = useState<User | null>(null);

  return (
    <div className="appLayout">
      <aside className="sidebar">
        <ProfileSection user={user} setUser={setUser}/>
      </aside>

      <main className="mainContent">
        <Dashboard />
      </main>
    </div>

  )
}

export default App

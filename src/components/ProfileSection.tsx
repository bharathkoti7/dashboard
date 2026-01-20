import type { User } from "../App.types";
import {dummyUser} from "../App.types"

export const ProfileSection = ({user, setUser} : {user:User | null, setUser:any}) => {

  const handleLogin = () => {
    // fake login for now
    sessionStorage.setItem("accountUser", JSON.stringify(dummyUser))
    setUser(dummyUser);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("accountUser")
    setUser(null);
  };

  return (
    <div className="profileSection">
      <h2 className="appTitle">User Dashboard</h2>

      {user ? (
        <div className="profileCard">
          <div className="avatar">{user.name[0]}</div>
          <div>
            <div className="profileName">{user.name}</div>
            <div className="profileEmail">{user.email}</div>
          </div>

          <button onClick={handleLogout} className="logoutBtn">
            Logout
          </button>
        </div>
      ) : (
        <button onClick={handleLogin} className="loginBtn">
          Login
        </button>
      )}
    </div>
  );
};

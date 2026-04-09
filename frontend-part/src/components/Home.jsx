import { useNavigate, Link } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  if (!username) {
    navigate("/");
  }

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      <h2>Welcome {username}</h2>
      <Link to="/profile">Profile</Link>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Home;
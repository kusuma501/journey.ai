import { Link } from "react-router-dom";
export default function Navbar(){
  return (
    <nav className="flex items-center gap-6 p-4 border-b">
      <Link to="/">Home</Link>
      <Link to="/create-trip">Create Trip</Link>
      <Link to="/my-trips">My Trips</Link>
      <Link to="/chat">AI Chat</Link>
    </nav>
  );
}

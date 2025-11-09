import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/HomePage";
import CreateTrip from "./pages/CreateTrip";
import MyTrips from "./pages/MyTrips";
import ChatBot from "./pages/ChatBot";

function App() {
  return (
    <>
      {/* Navbar appears on all pages */}
      <Navbar />

      {/* Page Routes */}
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create-trip" element={<CreateTrip />} />
          <Route path="/my-trips" element={<MyTrips />} />
          <Route path="/chat" element={<ChatBot />} />
        </Routes>
      </div>
    </>
  );
}

export default App;

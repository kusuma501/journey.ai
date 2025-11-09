import Navbar from "../components/Navbar";

export default function MyTrips() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">My Trips</h2>
        <p className="text-gray-600">Your saved trips will appear here.</p>
      </div>
    </div>
  );
}





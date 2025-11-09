import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col items-center justify-center text-center py-20">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">
          Plan your dream trip with <span className="text-blue-600">Journey.ai</span>
        </h2>
        <p className="text-gray-600 max-w-xl mb-8">
          Use our AI assistant to craft personalized travel itineraries just for you.
        </p>
        <a
          href="/create-trip"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Start Planning
        </a>
      </div>
    </div>
  );
}

import Navbar from "../components/Navbar";

export default function CreateTrip() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-xl mx-auto mt-12 p-6 bg-white rounded-lg shadow">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Create Your Trip</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Destination"
            className="w-full p-3 border rounded-md"
          />
          <input
            type="date"
            className="w-full p-3 border rounded-md"
          />
          <textarea
            placeholder="Describe your ideal trip..."
            className="w-full p-3 border rounded-md"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Generate Plan
          </button>
        </form>
      </div>
    </div>
  );
}




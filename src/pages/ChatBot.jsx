import Navbar from "../components/Navbar";

export default function ChatBot() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col items-center mt-20">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">AI Travel Assistant</h2>
        <div className="w-full max-w-lg p-4 bg-white rounded-lg shadow">
          <p className="text-gray-600 text-center">Chatbot feature coming soon...</p>
        </div>
      </div>
    </div>
  );
}



import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleReset = () => {
    setName("");
    setAge("");
  };

  const isAdult = Number(age) >= 18;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-80">
        <input
          className="border p-2 rounded mb-3 w-full"
          type="text"
          onChange={(e) => setName(e.target.value)}
          value={name}
          placeholder="Enter your name..."
        />

        <input
          className="border p-2 rounded mb-4 w-full"
          type="number"
          onChange={(e) => setAge(e.target.value)}
          value={age}
          placeholder="Enter your age"
        />

        <h1 className="text-lg font-bold mb-2">
          Hello {name || "Stranger"}
          {age && `, you are ${age} years old`}
        </h1>

        {age && (
          <p className="mb-4 font-medium">
            {isAdult ? "You are an adult" : "You are a minor"}
          </p>
        )}

        <button
          onClick={handleReset}
          className="bg-red-600 text-white px-4 py-2 rounded w-full hover:bg-red-700 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;

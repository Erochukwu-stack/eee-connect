import { useState } from "react";
import { students } from "../data/students";

export default function Lookup() {
  const [matric, setMatric] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    setLoading(true);

    setTimeout(() => {
      const found = students.find(
        (s) => s.matric.toLowerCase() === matric.toLowerCase()
      );

      setResult(found || "not-found");
      setLoading(false);
    }, 600);
  };

  return (
    <div className="text-white">

      <h1 className="text-3xl font-bold mb-6">
        Student Result Lookup
      </h1>

      {/* INPUT CARD */}
      <div className="bg-slate-800 p-5 rounded-xl max-w-md">

        <input
          placeholder="Enter Matric Number (e.g EEE/001)"
          className="w-full p-2 text-black mb-3"
          value={matric}
          onChange={(e) => setMatric(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 px-4 py-2 rounded"
        >
          Search
        </button>

      </div>

      {/* LOADING */}
      {loading && (
        <p className="text-blue-400 mt-4">
          Searching student record...
        </p>
      )}

      {/* RESULT */}
      <div className="mt-6">

        {result === "not-found" && (
          <p className="text-red-400">
            Student not found
          </p>
        )}

        {result && result !== "not-found" && (
          <div className="bg-slate-900 p-6 rounded-xl max-w-md mt-4">

            <h2 className="text-xl font-bold mb-3">
              Student Result
            </h2>

            <p><b>Name:</b> {result.name}</p>
            <p><b>Matric:</b> {result.matric}</p>

            <div className="mt-3">
              <p className="text-blue-400 text-lg">
                GPA: {result.gpa}
              </p>
              <p className="text-green-400 text-lg">
                CGPA: {result.cgpa}
              </p>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
import { useState } from "react";

export default function Gpa() {
  const courseList = [
    { code: "EEE102", title: "Intro to Electrical & Electronics Eng", unit: 2 },
    { code: "CHM102", title: "General Chemistry 2", unit: 2 },
    { code: "CHM108", title: "Practical Chemistry 2", unit: 1 },
    { code: "GST112", title: "Nigerian People & Culture", unit: 2 },
    { code: "AFIT-GST108", title: "Library & ICT Skills", unit: 1 },
    { code: "PHY104", title: "Waves and Optics", unit: 2 },
    { code: "PHY108", title: "Practical Physics 2", unit: 1 },
    { code: "AFIT-PHY102", title: "General Physics 2", unit: 2 },
    { code: "GET102", title: "Engineering Graphics", unit: 2 },
    { code: "MTH102", title: "Calculus", unit: 2 },
    { code: "STAT112", title: "Probability", unit: 2 },
  ];

  const [scores, setScores] = useState({});

  // Grade point system
  const getGradePoint = (score) => {
    if (score >= 70) return 5;
    if (score >= 60) return 4;
    if (score >= 50) return 3;
    if (score >= 45) return 2;
    if (score >= 40) return 1;
    return 0;
  };

  // Letter grade (optional display)
  const getGrade = (score) => {
    if (score >= 70) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    if (score >= 45) return "D";
    if (score >= 40) return "E";
    return "F";
  };

  const handleChange = (code, value) => {
    setScores({
      ...scores,
      [code]: value,
    });
  };

  const calculateGPA = () => {
    let totalPoints = 0;
    let totalUnits = 0;

    courseList.forEach((course) => {
      const score = Number(scores[course.code] || 0);
      totalPoints += getGradePoint(score) * course.unit;
      totalUnits += course.unit;
    });

    if (totalUnits === 0) return 0;

    return (totalPoints / totalUnits).toFixed(2);
  };

  const gpa = calculateGPA();

  return (
    <div className="text-white">

      <h1 className="text-3xl font-bold mb-6">
        EEE 100 Level GPA System
      </h1>

      {/* COURSE TABLE */}
      <div className="bg-slate-800 p-5 rounded-xl">

        {courseList.map((course) => {
          const score = scores[course.code] || "";
          return (
            <div
              key={course.code}
              className="flex justify-between items-center mb-4 border-b border-slate-700 pb-2"
            >
              <div>
                <p className="font-bold">{course.code}</p>
                <p className="text-sm text-gray-400">{course.title}</p>
                <p className="text-sm text-gray-500">
                  {course.unit} Unit
                </p>
              </div>

              <div className="text-right">
                <input
                  type="number"
                  placeholder="Score"
                  className="p-1 text-black w-20 mb-1"
                  value={score}
                  onChange={(e) =>
                    handleChange(course.code, e.target.value)
                  }
                />

                {score !== "" && (
                  <p className="text-sm text-blue-400">
                    Grade: {getGrade(Number(score))}
                  </p>
                )}
              </div>
            </div>
          );
        })}

      </div>

      {/* GPA RESULT */}
      <div className="mt-6 bg-slate-900 p-6 rounded-xl text-center">
        <h2 className="text-xl font-bold">Your GPA</h2>
        <p className="text-4xl text-blue-400 font-bold mt-2">
          {isNaN(gpa) ? "0.00" : gpa}
        </p>
      </div>

    </div>
  );
}
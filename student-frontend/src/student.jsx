import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function StudentForm() {
  const [formData, setFormData] = useState({
    readingScore: "",
    writingScore: "",
    testPrep: "completed",
    lunch: "standard",
    gender: "female",
    parentalEducation: "some college"
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ FIX 1: Changed from form onSubmit to button onClick to prevent page reload
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", {
        "reading score": formData.readingScore,
        "writing score": formData.writingScore,
        "Test preparation course": formData.testPrep,
        "lunch": formData.lunch,
        "Parental level of education": formData.parentalEducation,
        "gender": formData.gender
      });
      setPrediction(res.data.predicted_final_grade);
    } catch (err) {
      console.error(err);
      alert("Error predicting score!");
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 50 }}
      className="max-w-xl mx-auto mt-12 p-8 bg-gradient-to-r from-purple-500 to-indigo-500 shadow-2xl rounded-3xl"
    >
      <h1 className="text-3xl font-extrabold mb-6 text-white text-center drop-shadow-lg">
        Student Performance Predictor
      </h1>

      {/* ✅ FIX 2: Removed <form> tag entirely, now just a div */}
      <div className="space-y-5">

        {/** Reading Score */}
        <div>
          <label className="block font-semibold text-white mb-1">Reading Score</label>
          <motion.input
            whileFocus={{ scale: 1.05, boxShadow: "0 0 8px rgba(255,255,255,0.6)" }}
            type="number"
            name="readingScore"
            value={formData.readingScore}
            onChange={handleChange}
            // ✅ FIX 3: Added bg-white and text-gray-800 so input is visible
            className="w-full border border-transparent rounded-lg px-4 py-2 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            min="0" max="100"
            placeholder="Enter score (0-100)"
            required
          />
        </div>

        {/** Writing Score */}
        <div>
          <label className="block font-semibold text-white mb-1">Writing Score</label>
          <motion.input
            whileFocus={{ scale: 1.05, boxShadow: "0 0 8px rgba(255,255,255,0.6)" }}
            type="number"
            name="writingScore"
            value={formData.writingScore}
            onChange={handleChange}
            // ✅ FIX 3: Added bg-white and text-gray-800 so input is visible
            className="w-full border border-transparent rounded-lg px-4 py-2 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            min="0" max="100"
            placeholder="Enter score (0-100)"
            required
          />
        </div>

        {/** Test Preparation */}
        <div>
          <label className="block font-semibold text-white mb-1">Test Preparation</label>
          <motion.select
            whileHover={{ scale: 1.03 }}
            name="testPrep"
            value={formData.testPrep}
            onChange={handleChange}
            className="w-full bg-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          >
            <option value="completed">Completed</option>
            <option value="none">None</option>
          </motion.select>
        </div>

        {/** Lunch */}
        <div>
          <label className="block font-semibold  text-white mb-1">Lunch</label>
          <motion.select
            whileHover={{ scale: 1.03 }}
            name="lunch"
            value={formData.lunch}
            onChange={handleChange}
            className="w-full rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-white"
          >
            <option value="standard">Standard</option>
            <option value="free">Free/Reduced</option>
          </motion.select>
        </div>

        {/** Gender */}
        <div>
          <label className="block font-semibold text-white mb-1">Gender</label>
          <motion.select
            whileHover={{ scale: 1.03 }}
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full rounded-lg px-4 py-2 focus:outline-none bg-white focus:ring-2 focus:ring-white"
          >
            <option value="female">Female</option>
            <option value="male">Male</option>
          </motion.select>
        </div>

        {/** Parental Education */}
        <div>
          <label className="block font-semibold text-white mb-1">Parental Education</label>
          <motion.select
            whileHover={{ scale: 1.03 }}
            name="parentalEducation"
            value={formData.parentalEducation}
            onChange={handleChange}
            className="w-full rounded-lg px-4 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-white"
          >
            <option value="associates degree">Associates Degree</option>
            <option value="bachelor's degree">Bachelor's Degree</option>
            <option value="high school">High School</option>
            <option value="master's degree">Master's Degree</option>
            <option value="some college">Some College</option>
            <option value="some high school">Some High School</option>
          </motion.select>
        </div>

        {/* ✅ FIX 1: Changed to type="button" with onClick instead of form submit */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={handleSubmit}
          className="w-full bg-white text-purple-700 font-bold py-3 rounded-xl shadow-lg hover:bg-gray-100 transition"
        >
          {loading ? "Predicting..." : "Predict"}
        </motion.button>
      </div>

      {prediction && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mt-8 p-5 bg-white rounded-2xl shadow-2xl text-center"
        >
          <p className="text-xl font-bold mb-2 text-purple-700">Predicted Final Grade</p>
          <div className="w-full bg-purple-200 rounded-full h-6">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(prediction,100)}%` }}
              transition={{ duration: 1.2 }}
              className="h-6 bg-purple-600 rounded-full text-white font-bold flex items-center justify-center"
            >
              {Math.round(prediction)}
            </motion.div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
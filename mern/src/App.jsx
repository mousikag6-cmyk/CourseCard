import React from "react";
import CourseCard from "./CourseCard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Our Courses</h1>

      <div className="course-container">
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard />
      </div>
    </div>
  );
}

export default App;
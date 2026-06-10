import React from "react";
import "./CourseCard.css";

function CourseCard() {
  return (
    <div className="card">
      <h3>Computer Science Engineering</h3>

      <p><b>Instructor:</b> Mousika G</p>
      <p><b>Duration:</b> 4 years</p>
      <p><b>Rating:</b> 4.9 / 5</p>
      <p><b>Fee:</b> 80,000/yr</p>

      <button>Enroll Now</button>
    </div>
  );
}

export default CourseCard;
import React from "react";
import "../styles/teacherList.css";
import Image1 from "../assets/image.png";

const teachers = [
  {
    image: Image1,
    name: "Prof. Jhone Doe",
    duration: "20 hours lesson",
    cost: "$100/hr",
  },
  {
    image: Image1,
    name: "Prof. Jhone Doe",
    duration: "20 hours lesson",
    cost: "$100/hr",
  },
  {
    image: Image1,
    name: "Prof. Jhone Doe",
    duration: "20 hours lesson",
    cost: "$100/hr",
  },
  {
    image: Image1,
    name: "Prof. Jhone Doe",
    duration: "20 hours lesson",
    cost: "$100/hr",
  },
];

const TeacherList = () => {
  return (
    <div className="teacher--list">
      <div className="list--header">
        <h2>Teachers</h2>
        <select>
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
        </select>
      </div>
      <div className="list--container">
        {teachers.map((teachers) => (
          <div className="list">
            <div className="teacher--detail">
              <img src={teachers.image} alt={teachers.name} />
              <h2>{teachers.name}</h2>
            </div>
            <span>{teachers.duration}</span>
            <span>{teachers.cost}</span>
            <span className="teacher--todo">:</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherList;

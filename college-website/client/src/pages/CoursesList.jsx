import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

// We'll create an object to hold the "detailed information" for each department
// This is content that we don't need to store in the database.
const departmentDetails = {
  "Computer Science": {
    icon: "fas fa-laptop-code",
    description: "Our Computer Science department focuses on cutting-edge technologies including Artificial Intelligence, Machine Learning, and software development. We prepare students to be innovators and problem-solvers in a digital world."
  },
  "Mechanical Engineering": {
    icon: "fas fa-cogs",
    description: "The Mechanical Engineering department emphasizes robotics, automation, and thermodynamic systems. Students get hands-on experience in designing and building the machines of tomorrow."
  },
  "Civil Engineering": {
    icon: "fas fa-hard-hat",
    description: "Students in Civil Engineering learn to design, build, and maintain the infrastructure of modern society, from smart cities and sustainable structures to advanced transportation networks."
  },
  "Electronics & Telecomm": {
    icon: "fas fa-broadcast-tower",
    description: "This department connects the world. We focus on advanced communication networks, VLSI design, and embedded systems, preparing students for a high-demand industry."
  },
  "Chemical Engineering": {
    icon: "fas fa-atom",
    description: "Our Chemical Engineering program is at the forefront of developing sustainable solutions and advanced materials, with applications from pharmaceuticals to green energy production."
  },
  "Production Engineering": {
    icon: "fas fa-industry",
    description: "This program focuses on optimizing complex manufacturing processes, improving quality control, and managing modern supply chains to increase efficiency and reduce waste."
  }
};

function CoursesList() {
  // 1. New state to hold our courses *after* they are grouped
  const [groupedCourses, setGroupedCourses] = useState({});

  useEffect(() => {
    // 2. Fetch ALL courses from the API (just like before)
    axios.get('/api/courses')
      .then(response => {
        // 3. Once we have the courses, we group them
        const courses = response.data;
        
        // This 'reduce' function turns an array into an object
        // It's like sorting your courses into different "buckets"
        const groups = courses.reduce((acc, course) => {
          const dept = course.department;
          if (!acc[dept]) {
            acc[dept] = []; // Create a new "bucket" if one doesn't exist
          }
          acc[dept].push(course); // Add the course to its department's bucket
          return acc;
        }, {});
        
        setGroupedCourses(groups);
      })
      .catch(error => console.error('Error fetching courses:', error));
  }, []); 

  return (
    <div className="App-content"> 
      <h2 style={{textAlign: 'center'}}>Departments & Courses</h2>
      <p style={{textAlign: 'center', fontSize: '1.1rem', marginBottom: '3rem'}}>
        Explore the academic programs offered at DYPCET. Each department provides a unique blend of theoretical knowledge and practical skills.
      </p>

      {/* 4. We loop over our "departmentDetails" object to ensure a consistent order */}
      {Object.keys(departmentDetails).map(deptName => {
        const details = departmentDetails[deptName];
        // 5. We find the courses that match this department from our state
        const coursesInDept = groupedCourses[deptName] || [];

        return (
          // 6. We render a new "section" for each department
          <div key={deptName} className="department-section">
            <div className="department-header">
              <i className={`${details.icon} department-icon`}></i>
              <div>
                <h3>{deptName}</h3>
                <p>{details.description}</p>
              </div>
            </div>

            <h4>Courses Offered:</h4>
            {coursesInDept.length > 0 ? (
              <ul className="course-list">
                {coursesInDept.map(course => (
                  <li key={course._id} className="course-list-item">
                    {course.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No courses currently listed for this department.</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default CoursesList;
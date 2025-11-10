import React from "react";
import "./Profile.css";

const Profile = () => {
  return (
    <div className="profile-container">
      <h1 className="name">Faimida Attar</h1>

      <div className="contact-info">
        <p>
          <strong>Email:</strong> <a href="mailto:faimidaattar@gmail.com">faimidaattar@gmail.com</a> |{" "}
          <strong>Phone:</strong> 9098765432 |{" "}
          <strong>LinkedIn:</strong>{" "}
          <a href="https://linkedin.com/in/faimida-attar" target="_blank" rel="noopener noreferrer">
            faimida-attar
          </a>{" "}
          |{" "}
          <strong>GitHub:</strong>{" "}
          <a href="https://github.com/faimida-attar" target="_blank" rel="noopener noreferrer">
            faimida-attar
          </a>
        </p>
      </div>

      <section>
        <h2>Profile</h2>
        <p>
          I am a Computer Science student. I have done projects in web development and now I want to
          explore and learn data science.
        </p>
      </section>

      <section>
        <h2>Experience</h2>
        <ul>
          <li>
            <strong>Softron:</strong> Learned web development and built a project using HTML, CSS, and JavaScript.
          </li>
          <li>
            <strong>Domain Computer Education Training and Placement Center (07/2022 – 08/2022):</strong> Learned basic Python programming and core concepts.
          </li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>Timetable Scheduling Application (10/2023):</strong> Managed timetables for classes, teachers, and rooms without clashes.
          </li>
          <li>
            <strong>Appointment Scheduling System (10/2024):</strong> Built a doctor scheduling website using HTML, CSS, React, and MongoDB.
          </li>
          <li>
            <strong>E-commerce Website (Kolhapuri Chappal) (10/2024):</strong> Created an online platform for handmade Kolhapuri chappals with login and order tracking features.
          </li>
        </ul>
      </section>

      <section>
        <h2>Skills</h2>
        <p>HTML, CSS, JavaScript, React, Bootstrap</p>
      </section>

      <section>
        <h2>Education</h2>
        <ul>
          <li>
            Bachelor in Computer Science Engineering, D. Y. Patil College of Engineering and Technology, Kolhapur — <strong>CGPA: 8.22 (Current)</strong>
          </li>
          <li>
            Diploma in Computer Engineering, Dr. D. Y. Patil Polytechnic, Kolhapur — <strong>Marks: 85.89%</strong>
          </li>
        </ul>
      </section>

      <section>
        <h2>Certificates</h2>
        <ul>
          <li>Crash Course on Python (Coursera)</li>
          <li>Introduction to HTML, CSS, JavaScript (Coursera)</li>
          <li>technoV23 – Project Presentation (Voice Through Payment)</li>
          <li>IMPULSE 2025 – Paper Presentation (Big Data Big Impact)</li>
        </ul>
      </section>

      <section>
        <h2>Publication</h2>
        <ul>
          <li>Timetable Scheduling Application</li>
        </ul>
      </section>
    </div>
  );
};

export default Profile;

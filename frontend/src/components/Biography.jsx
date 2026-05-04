import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
            Our team is dedicated to building a user-friendly hospital management
            platform that helps patients, doctors, and administrators connect
            more efficiently. We focus on clean design, clear workflows, and
            reliable data handling so every visit and appointment runs smoothly.
          </p>
          <p>
            This application is designed to make appointment booking simple,
            streamline medical records access, and support secure messaging
            between care providers and patients.
          </p>
          <p>
            With a modern MERN stack foundation, we combine React front-end
            responsiveness with fast, scalable backend services to provide a
            dependable experience for healthcare teams.
          </p>
          <p>
            Our goal is to help healthcare professionals spend less time on
            paperwork and more time focusing on patient care.
          </p>
        </div>
      </div>
    </>
  );
};

export default Biography;

import React from "react";
import "./ProfileCard.css";

const ProfileCard = ({ user }) => {
  return (
    <div className="card">
      <div className="card-image-container">
        <img src={user.image} alt={user.name} className="profile-img" />
      </div>

      <div className="card-details">
        <p><strong>Id:</strong> {user.id}</p>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Position:</strong> {user.position || user.role}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
        <p><strong>Mobile No.:</strong> {user.contactNo}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
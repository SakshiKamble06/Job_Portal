import { useState } from "react";

function Profile() {

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    skills: "",
    education: ""
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Profile Data:", profile);

    alert("Profile updated successfully!");
  };

  return (
    <div className="container py-5">

      <div className="form-container">

        <h2 className="fw-bold mb-4">My Profile</h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Full Name</label>

            <input
              type="text"
              name="fullName"
              className="form-control"
              value={profile.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              className="form-control"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              className="form-control"
              value={profile.phone}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Skills</label>

            <textarea
              name="skills"
              className="form-control"
              rows="3"
              placeholder="React, JavaScript, Node.js..."
              value={profile.skills}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Education</label>

            <input
              type="text"
              name="education"
              className="form-control"
              placeholder="Enter your qualification"
              value={profile.education}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary w-100">
            Update Profile
          </button>

        </form>

      </div>

    </div>
  );
}

export default Profile;
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";
import { useApplications } from "../context/ApplicationContext";

function ApplyJob() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { applyForJob } = useApplications();

  // Find selected job
  const job = jobs.find((item) => item.id === Number(id));

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    coverLetter: ""
  });

  // Resume state
  const [resume, setResume] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {

    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume!");
      return;
    }

    const applicationData = {
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      ...formData,
      resumeName: resume.name,
      resumeFile: resume
    };

    applyForJob(applicationData);

    alert("Your application submitted successfully!");

    navigate("/my-applications");
  };

  if (!job) {
    return <div className="container py-5">Job not found.</div>;
  }

  return (
    <div className="container py-5">

      <div className="form-container">

        <h2 className="fw-bold mb-2">Apply for Job</h2>

        <p className="text-muted">
          {job.title} - {job.company}
        </p>

        <hr />

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Full Name</label>

            <input
              type="text"
              name="fullName"
              className="form-control"
              value={formData.fullName}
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
              value={formData.email}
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
              pattern="[0-9]{10}"
              placeholder="10 digit mobile number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Upload Resume (PDF)</label>

            <input
              type="file"
              className="form-control"
              accept=".pdf,application/pdf"
              onChange={(e) => setResume(e.target.files[0] || null)}
              required
            />

            {resume && (
              <small className="text-success">
                Selected: {resume.name}
              </small>
            )}
          </div>

          <div className="mb-3">
            <label>Cover Letter</label>

            <textarea
              name="coverLetter"
              className="form-control"
              rows="5"
              placeholder="Tell the employer why you are suitable for this job..."
              value={formData.coverLetter}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary w-100">
            Submit Application
          </button>

        </form>

      </div>

    </div>
  );
}

export default ApplyJob;
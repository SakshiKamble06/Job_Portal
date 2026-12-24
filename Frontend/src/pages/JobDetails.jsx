import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetails() {

  // Get job ID from URL
  const { id } = useParams();

  // Navigation
  const navigate = useNavigate();

  // Find selected job
  const job = jobs.find((item) => item.id === Number(id));

  // If job does not exist
  if (!job) {
    return (
      <div className="container text-center py-5">
        <h3>Job Not Found!</h3>

        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/jobs")}
        >
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <div className="details-card">

        <span className="badge bg-primary">
          {job.jobType}
        </span>

        <h2 className="mt-3 fw-bold">
          {job.title}
        </h2>

        <h5 className="text-muted">
          {job.company}
        </h5>

        <hr />

        <div className="row my-4">

          <div className="col-md-4">
            <h6>Location</h6>
            <p>{job.location}</p>
          </div>

          <div className="col-md-4">
            <h6>Salary</h6>
            <p>{job.salary}</p>
          </div>

          <div className="col-md-4">
            <h6>Experience</h6>
            <p>{job.experience}</p>
          </div>

        </div>

        <hr />

        <h4>Job Description</h4>

        <p className="mt-3">
          {job.description}
        </p>

        <h4 className="mt-4">Required Skills</h4>

        <div className="d-flex flex-wrap gap-2 mt-3">

          {job.skills.map((skill, index) => (
            <span
              className="badge bg-light text-dark p-2"
              key={index}
            >
              {skill}
            </span>
          ))}

        </div>

        <button
          className="btn btn-primary btn-lg mt-4"
           onClick={() => navigate(`/apply/${job.id}`)}
        >
          Apply Now
        </button>

        <button
          className="btn btn-outline-secondary btn-lg mt-4 ms-2"
          onClick={() => navigate("/jobs")}
        >
          Back to Jobs
        </button>

      </div>

    </div>
  );
}

export default JobDetails;
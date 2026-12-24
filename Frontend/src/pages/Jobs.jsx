import { useState } from "react";
import { useNavigate } from "react-router-dom";
import jobs from "../data/jobs";

function Jobs() {

  const navigate = useNavigate();

  // Search state
  const [search, setSearch] = useState("");

  // Location filter
  const [location, setLocation] = useState("All");

  // Job type filter
  const [jobType, setJobType] = useState("All");

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {

    const searchMatch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const locationMatch =
      location === "All" || job.location === location;

    const typeMatch =
      jobType === "All" || job.jobType === jobType;

    return searchMatch && locationMatch && typeMatch;
  });

  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h2 className="fw-bold">Find Your Dream Job</h2>
        <p className="text-muted">
          Explore the latest job opportunities.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search job or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="All">All Locations</option>
            <option value="Pune">Pune</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Nashik">Nashik</option>
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="All">All Job Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Remote">Remote</option>
          </select>
        </div>

      </div>

      {/* Job Count */}
      <h5 className="mb-4">
        Available Jobs: {filteredJobs.length}
      </h5>

      {/* Job Cards */}
      <div className="row g-4">

        {filteredJobs.length > 0 ? (

          filteredJobs.map((job) => (

            <div className="col-md-6 col-lg-4" key={job.id}>

              <div className="job-card">

                <span className="badge bg-primary mb-3">
                  {job.jobType}
                </span>

                <h5>{job.title}</h5>

                <p className="text-muted">
                  {job.company}
                </p>

                <hr />

                <p>📍 {job.location}</p>

                <p>💰 {job.salary}</p>

                <p>Experience: {job.experience}</p>

                <button
                  className="btn btn-primary w-100"
                  onClick={() => navigate(`/jobs/${job.id}`)}
                >
                  View Details
                </button>

              </div>

            </div>

          ))

        ) : (

          <div className="text-center py-5">
            <h5>No jobs found!</h5>
            <p>Try changing your search or filters.</p>
          </div>

        )}

      </div>

    </div>
  );
}

export default Jobs;
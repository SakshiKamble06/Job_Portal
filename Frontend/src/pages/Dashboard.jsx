import { Link } from "react-router-dom";
import { useApplications } from "../context/ApplicationContext";

function Dashboard() {

  const {
    applications,
    totalApplications,
    shortlisted,
    rejected
  } = useApplications();

  return (
    <div className="container py-5">

      <h2 className="fw-bold">Job Seeker Dashboard</h2>

      <p className="text-muted">
        Welcome to your JobConnect dashboard.
      </p>

      {/* Statistics */}
      <div className="row g-4 mt-3">

        <div className="col-md-4">
          <div className="dashboard-card">
            <h6>Total Applications</h6>
            <h2>{totalApplications}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="dashboard-card">
            <h6>Shortlisted</h6>
            <h2>{shortlisted}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="dashboard-card">
            <h6>Rejected</h6>
            <h2>{rejected}</h2>
          </div>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="mt-5">

        <h4>Quick Actions</h4>

        <div className="d-flex flex-wrap gap-3 mt-3">

          <Link to="/jobs" className="btn btn-primary">
            Find Jobs
          </Link>

          <Link to="/my-applications" className="btn btn-outline-primary">
            My Applications
          </Link>

          <Link to="/profile" className="btn btn-outline-primary">
            My Profile
          </Link>

        </div>

      </div>

      {/* Recent Applications */}
      <div className="mt-5">

        <h4>Recent Applications</h4>

        {applications.length === 0 ? (

          <p className="text-muted mt-3">
            No recent applications found.
          </p>

        ) : (

          applications.slice(-3).reverse().map((app) => (

            <div className="application-card mt-3" key={app.id}>

              <h5>{app.jobTitle}</h5>

              <p>{app.company}</p>

              <span className="badge bg-warning text-dark">
                {app.status}
              </span>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Dashboard;
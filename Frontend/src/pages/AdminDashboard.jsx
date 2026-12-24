
import { Link } from "react-router-dom";
import { useAdminJobs } from "../context/AdminJobContext";
import { useApplications } from "../context/ApplicationContext";

function AdminDashboard() {
  // Get jobs from AdminJobContext
  const { adminJobs } = useAdminJobs();

  // Get applications from ApplicationContext
  const { applications } = useApplications();

  // Calculate dashboard statistics
  const totalJobs = adminJobs.length;
  const totalApplications = applications.length;

  const totalUsers = new Set(
    applications.map((app) => app.email)
  ).size;

  const pendingApplications = applications.filter(
    (app) => app.status === "Pending"
  ).length;

  const stats = [
    {
      title: "Total Users",
      count: totalUsers,
      icon: "bi-people",
    },
    {
      title: "Total Jobs",
      count: totalJobs,
      icon: "bi-briefcase",
    },
    {
      title: "Total Applications",
      count: totalApplications,
      icon: "bi-file-earmark-text",
    },
    {
      title: "Pending Applications",
      count: pendingApplications,
      icon: "bi-clock",
    },
  ];

  return (
    <div className="container py-5">
      <h2 className="fw-bold">Admin Dashboard</h2>

      <p className="text-muted">
        Welcome to JobConnect administration.
      </p>

      <div className="row g-4 mt-2">
        {stats.map((item) => (
          <div className="col-md-3" key={item.title}>
            <div className="card shadow-sm border-0 p-4 h-100">
              <i className={`bi ${item.icon} fs-2 text-primary`}></i>

              <h3 className="fw-bold mt-3">
                {item.count}
              </h3>

              <p className="text-muted mb-0">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h4 className="mt-5 mb-3">
        Admin Management
      </h4>

      <div className="row g-3">

        <div className="col-md-4">
          <Link
            to="/admin/manage-jobs"
            className="btn btn-outline-primary w-100 p-3"
          >
            Manage Jobs
          </Link>
        </div>

        <div className="col-md-4">
          <Link
            to="/admin/manage-applications"
            className="btn btn-outline-primary w-100 p-3"
          >
            Manage Applications
          </Link>
        </div>

        <div className="col-md-4">
          <Link
            to="/admin/manage-users"
            className="btn btn-outline-primary w-100 p-3"
          >
            Manage Users
          </Link>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;

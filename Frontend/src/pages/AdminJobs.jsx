import { useAdminJobs } from "../context/AdminJobContext";

function AdminJobs() {
  const {
    adminJobs,
    addAdminJob,
    updateAdminJob,
    deleteAdminJob,
    getAdminJobById,
  } = useAdminJobs();

  return (
    <div className="container py-5">
      <h2>Manage All Jobs</h2>

      {adminJobs.map((job) => (
        <div className="card p-3 mb-3" key={job.id}>
          <h5>{job.title}</h5>
          <p>{job.company}</p>

          <button
            className="btn btn-danger"
            onClick={() => deleteAdminJob(job.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminJobs;
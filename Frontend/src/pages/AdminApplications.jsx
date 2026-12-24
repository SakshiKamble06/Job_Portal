
import { useApplications } from "../context/ApplicationContext";

function AdminApplications() {
  const {
    applications,
    updateApplicationStatus,
  } = useApplications();

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Manage Applications</h2>

      {applications.length === 0 ? (
        <div className="alert alert-info">
          No applications available.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Candidate</th>
                <th>Job</th>
                <th>Email</th>
                <th>Resume</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>{app.fullName}</td>
                  <td>{app.jobTitle}</td>
                  <td>{app.email}</td>
                  <td>{app.resumeName || "Not uploaded"}</td>
                  <td>{app.status}</td>
                  <td>
                    <select
                      className="form-select"
                      value={app.status}
                      onChange={(e) =>
                        updateApplicationStatus(
                          app.id,
                          e.target.value
                        )
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminApplications;

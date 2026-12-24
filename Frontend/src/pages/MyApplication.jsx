import { useApplications } from "../context/ApplicationContext";

function MyApplications() {

  const { applications } = useApplications();

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-2">
        My Applications
      </h2>

      <p className="text-muted mb-4">
        Track your submitted job applications.
      </p>

      {applications.length === 0 ? (

        <div className="empty-state text-center">
          <h4>No Applications Yet!</h4>

          <p>
            You haven't applied for any jobs.
          </p>

        </div>

      ) : (

        <div className="row g-4">

          {applications.map((app) => (

            <div className="col-md-6" key={app.id}>

              <div className="application-card">

                <h5>{app.jobTitle}</h5>

                <p className="text-muted">
                  {app.company}
                </p>

                <hr />

                <p>
                  <strong>Applicant:</strong> {app.fullName}
                </p>

                <p>
                  <strong>Email:</strong> {app.email}
                </p>

                <p>
                  <strong>Resume:</strong> {app.resumeName}
                </p>

                <p>
                  <strong>Applied Date:</strong> {app.appliedDate}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className={`status-${app.status.toLowerCase()}`}>
                    {app.status}
                  </span>
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default MyApplications;
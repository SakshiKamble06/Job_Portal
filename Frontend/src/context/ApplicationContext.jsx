import { createContext, useContext, useState } from "react";

const ApplicationContext = createContext();

export function ApplicationProvider({ children }) {

  const [applications, setApplications] = useState([]);

  // Submit application
  const applyForJob = (application) => {

    setApplications((prevApplications) => [
      ...prevApplications,
      {
        ...application,
        id: Date.now(),
        status: "Pending",
        appliedDate: new Date().toLocaleDateString()
      }
    ]);

  };

  // Calculate application statistics
  const totalApplications = applications.length;

  const shortlisted = applications.filter(
    (app) => app.status === "Shortlisted"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        applyForJob,
        totalApplications,
        shortlisted,
        rejected
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplications() {
  return useContext(ApplicationContext);
}
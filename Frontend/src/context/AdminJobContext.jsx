
import { createContext, useContext, useState } from "react";
import initialJobs from "../data/jobs";

const AdminJobContext = createContext();

export function AdminJobProvider({ children }) {
  const [adminJobs, setAdminJobs] = useState(initialJobs);

  // Get all jobs
  const getAllJobs = () => {
    return adminJobs;
  };

  // Add new job
  const addAdminJob = (jobData) => {
    const newJob = {
      ...jobData,
      id: Date.now(),
    };

    setAdminJobs((prevJobs) => [newJob, ...prevJobs]);
  };

  // Update job
  const updateAdminJob = (id, updatedData) => {
    setAdminJobs((prevJobs) =>
      prevJobs.map((job) =>
        String(job.id) === String(id)
          ? { ...job, ...updatedData }
          : job
      )
    );
  };

  // Delete job
  const deleteAdminJob = (id) => {
    setAdminJobs((prevJobs) =>
      prevJobs.filter(
        (job) => String(job.id) !== String(id)
      )
    );
  };

  // Get single job
  const getAdminJobById = (id) => {
    return adminJobs.find(
      (job) => String(job.id) === String(id)
    );
  };

  return (
    <AdminJobContext.Provider
      value={{
        adminJobs,
        getAllJobs,
        addAdminJob,
        updateAdminJob,
        deleteAdminJob,
        getAdminJobById,
      }}
    >
      {children}
    </AdminJobContext.Provider>
  );
}

// Custom hook
export function useAdminJobs() {
  return useContext(AdminJobContext);
}

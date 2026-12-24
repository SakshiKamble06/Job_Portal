
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import ApplyJob from "./pages/ApplyJob";

// Job Seeker Pages
import Dashboard from "./pages/Dashboard";
import MyApplications from "./pages/MyApplication";
import Profile from "./pages/Profile";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminApplications from "./pages/AdminApplications";
import AdminJobs from "./pages/AdminJobs";

// Context Providers
import { ApplicationProvider } from "./context/ApplicationContext";
import { AdminJobProvider } from "./context/AdminJobContext";

function App() {
  return (
    <AdminJobProvider>
      <ApplicationProvider>
        <BrowserRouter>

          <Navbar />

          <Routes>

            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Job Routes */}
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route path="/apply/:id" element={<ApplyJob />} />

            {/* Job Seeker Routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/my-applications"
              element={<MyApplications />}
            />
            <Route path="/profile" element={<Profile />} />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/manage-applications"
              element={<AdminApplications />}
            />

            <Route
              path="/admin/manage-jobs"
              element={<AdminJobs />}
            />

          </Routes>

          <Footer />

        </BrowserRouter>
      </ApplicationProvider>
    </AdminJobProvider>
  );
}

export default App;

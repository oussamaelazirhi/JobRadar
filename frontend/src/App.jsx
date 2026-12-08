// import UploadCV from "./pages/UploadCV";

// function App() {
//   return (
//     <div>
//       <UploadCV />
//     </div>
//   );
// }

// export default App;
// import JobMatching from "./pages/JobMatching";

// function App() {

//   return (
//     <div>
//       <JobMatching />
//     </div>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import CandidateDashboard from "./pages/CandidateDashboard";
import HRDashboard from "./pages/HRDashboard";

import UploadCV from "./pages/UploadCV";
import JobMatching from "./pages/JobMatching";
import JobApplications from "./components/hr/JobApplications";
import EditJob from "./components/hr/EditJob";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/candidate-dashboard"
          element={
            <ProtectedRoute role="candidate">
              <CandidateDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hr-dashboard"
          element={
            <ProtectedRoute role="hr">
              <HRDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/upload-cv"
          element={
            <ProtectedRoute role="candidate">
              <UploadCV />
            </ProtectedRoute>
          }
        />

        <Route
    path="/hr/jobs/:id/applications"
    element={<JobApplications />}
/>
<Route

    path="/hr/jobs/edit/:id"

    element={<EditJob/>}

/>

       <Route
  path="/job-matching"
  element={
    <ProtectedRoute role="candidate">
      <JobMatching />
    </ProtectedRoute>
  }
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;
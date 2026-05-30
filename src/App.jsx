
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// import AdminLogin from "./pages/AdminLogin";
// import Dashboard from "./pages/Dashboard";
// import AdminCourses from "./pages/AdminCourses";
// import AdminCMS from "./pages/AdminCMS";
// import CertificateGenerator from "./pages/CertificateGenerator";

// import ProtectedRoute from "./components/ProtectedRoute";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* Public Website */}
//         <Route path="/" element={<Home />} />

//         {/* Admin Login */}
//         <Route
//           path="/admin-login"
//           element={<AdminLogin />}
//         />

//         {/* Dashboard */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* Courses Management */}
//         <Route
//           path="/admin-courses"
//           element={
//             <ProtectedRoute>
//               <AdminCourses />
//             </ProtectedRoute>
//           }
//         />

//         {/* Website CMS */}
//         <Route
//           path="/admin-cms"
//           element={
//             <ProtectedRoute>
//               <AdminCMS />
//             </ProtectedRoute>
//           }
//         />

//         {/* Certificate Generator */}
//         <Route
//           path="/certificate"
//           element={
//             <ProtectedRoute>
//               <CertificateGenerator />
//             </ProtectedRoute>
//           }
//         />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import AdminCourses from "./pages/AdminCourses";
import AdminCMS from "./pages/AdminCMS";
import AdminNotice from "./pages/AdminNotice";
import CertificateGenerator from "./pages/CertificateGenerator";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Website */}
       <Route path="/" element={<Home />} />

        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Course Management */}
        <Route
          path="/admin-courses"
          element={
            <ProtectedRoute>
              <AdminCourses />
            </ProtectedRoute>
          }
        />

        {/* Website CMS */}
        <Route
          path="/admin-cms"
          element={
            <ProtectedRoute>
              <AdminCMS />
            </ProtectedRoute>
          }
        />

        {/* Notice Management */}
        <Route
          path="/admin-notice"
          element={
            <ProtectedRoute>
              <AdminNotice />
            </ProtectedRoute>
          }
        />

        {/* Certificate Generator */}
        <Route
          path="/certificate"
          element={
            <ProtectedRoute>
              <CertificateGenerator />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
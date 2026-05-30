 

// import { useEffect, useState } from "react";
// import { db } from "../firebase/firebase";

// import {
//   collection,
//   getDocs,
//   deleteDoc,
//   doc,
// } from "firebase/firestore";

// function Dashboard() {
//   const [students, setStudents] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   const fetchStudents = async () => {
//     try {
//       const querySnapshot = await getDocs(
//         collection(db, "students")
//       );

//       const data = querySnapshot.docs.map((item) => ({
//         id: item.id,
//         ...item.data(),
//       }));

//       setStudents(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const deleteStudent = async (id) => {
//     try {
//       await deleteDoc(doc(db, "students", id));

//       alert("Student Deleted Successfully");

//       fetchStudents();
//     } catch (error) {
//       console.log(error);
//       alert("Delete Failed");
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem("admin");
//     window.location.href = "/admin-login";
//   };

//   const filteredStudents = students.filter(
//     (student) =>
//       student.name
//         ?.toLowerCase()
//         .includes(search.toLowerCase()) ||
//       student.email
//         ?.toLowerCase()
//         .includes(search.toLowerCase())
//   );

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "#000",
//         color: "#fff",
//         padding: "30px",
//       }}
//     >
//       <h1
//         style={{
//           color: "red",
//           marginBottom: "20px",
//         }}
//       >
//         CS1BITE Admin Dashboard
//       </h1>

//       <div
//         style={{
//           display: "flex",
//           gap: "10px",
//           flexWrap: "wrap",
//           marginBottom: "25px",
//         }}
//       >
//         <a href="/admin-courses" style={linkStyle}>
//           Manage Courses
//         </a>

//         <a href="/admin-cms" style={linkStyle}>
//           Website CMS
//         </a>

//         <a href="/admin-notice" style={linkStyle}>
//           Notice Management
//         </a>

//         <a href="/certificate" style={linkStyle}>
//           Certificate Generator
//         </a>

//         <button
//           onClick={logout}
//           style={buttonStyle}
//         >
//           Logout
//         </button>
//       </div>

//       <div
//         style={{
//           background: "#111",
//           padding: "20px",
//           borderRadius: "10px",
//           marginBottom: "20px",
//         }}
//       >
//         <h2>
//           Total Students: {students.length}
//         </h2>
//       </div>

//       <input
//         type="text"
//         placeholder="Search Student..."
//         value={search}
//         onChange={(e) =>
//           setSearch(e.target.value)
//         }
//         style={{
//           width: "100%",
//           maxWidth: "500px",
//           padding: "12px",
//           borderRadius: "8px",
//           border: "1px solid red",
//           marginBottom: "20px",
//         }}
//       />

//       {filteredStudents.length === 0 ? (
//         <p>No Students Found</p>
//       ) : (
//         filteredStudents.map((student) => (
//           <div
//             key={student.id}
//             style={{
//               border: "1px solid red",
//               borderRadius: "10px",
//               padding: "15px",
//               marginBottom: "15px",
//               background: "#111",
//             }}
//           >
//             <h3>{student.name}</h3>

//             <p>
//               Email: {student.email}
//             </p>

//             <button
//               onClick={() =>
//                 deleteStudent(student.id)
//               }
//               style={buttonStyle}
//             >
//               Delete Student
//             </button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// const linkStyle = {
//   background: "red",
//   color: "white",
//   padding: "10px 15px",
//   textDecoration: "none",
//   borderRadius: "5px",
// };

// const buttonStyle = {
//   background: "red",
//   color: "white",
//   border: "none",
//   padding: "10px 15px",
//   borderRadius: "5px",
//   cursor: "pointer",
// };

// export default Dashboard;

import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";

import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const querySnapshot = await getDocs(
        collection(db, "students")
      );

      const studentData = querySnapshot.docs.map(
        (docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        })
      );

      setStudents(studentData);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await deleteDoc(doc(db, "students", id));

      alert("Student Deleted");

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/admin-login";
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      student.email
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        color: "#fff",
        padding: "30px",
      }}
    >
      <h1
        style={{
          color: "red",
          marginBottom: "20px",
        }}
      >
        CS1BITE Admin Dashboard
      </h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <a
          href="/admin-courses"
          style={linkStyle}
        >
          Manage Courses
        </a>

        <a
          href="/admin-cms"
          style={linkStyle}
        >
          Website CMS
        </a>

        <a
          href="/admin-notice"
          style={linkStyle}
        >
          Notice Management
        </a>

        <a
          href="/certificate"
          style={linkStyle}
        >
          Certificate Generator
        </a>

        <button
          onClick={logout}
          style={buttonStyle}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          background: "#111",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <h2>
          Total Students: {students.length}
        </h2>
      </div>

      <input
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={{
          width: "100%",
          maxWidth: "500px",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid red",
          marginBottom: "20px",
        }}
      />

      {filteredStudents.length === 0 ? (
        <p>No Students Found</p>
      ) : (
        filteredStudents.map((student) => (
          <div
            key={student.id}
            style={{
              border: "1px solid red",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              background: "#111",
            }}
          >
            <h3>{student.name}</h3>

            <p>
              <strong>Email:</strong>{" "}
              {student.email}
            </p>

            {student.phone && (
              <p>
                <strong>Phone:</strong>{" "}
                {student.phone}
              </p>
            )}

            {student.course && (
              <p>
                <strong>Course:</strong>{" "}
                {student.course}
              </p>
            )}

            <button
              onClick={() =>
                deleteStudent(student.id)
              }
              style={buttonStyle}
            >
              Delete Student
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const linkStyle = {
  background: "red",
  color: "white",
  padding: "10px 15px",
  textDecoration: "none",
  borderRadius: "5px",
  fontWeight: "bold",
};

const buttonStyle = {
  background: "red",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Dashboard;
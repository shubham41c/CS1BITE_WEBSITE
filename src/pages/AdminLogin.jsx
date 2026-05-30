// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function AdminLogin() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (
//       email === "admin@cs1bite.com" &&
//       password === "Admin123"
//     ) {
//       localStorage.setItem("admin", "true");
//       navigate("/dashboard");
//     } else {
//       alert("Invalid Credentials");
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "black",
//         color: "white",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <form
//         onSubmit={handleLogin}
//         style={{
//           width: "400px",
//           display: "flex",
//           flexDirection: "column",
//           gap: "15px",
//         }}
//       >
//         <h1 style={{ color: "red" }}>
//           Admin Login
//         </h1>

//         <input
//           type="email"
//           placeholder="Admin Email"
//           value={email}
//           onChange={(e) =>
//             setEmail(e.target.value)
//           }
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) =>
//             setPassword(e.target.value)
//           }
//         />

//         <button type="submit">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AdminLogin;

// import { useState } from "react";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase/firebase";
// import { useNavigate } from "react-router-dom";

// function AdminLogin() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const login = async (e) => {
//     e.preventDefault();

//     try {
//       await signInWithEmailAndPassword(
//         auth,
//         email,
//         password
//       );

//       navigate("/dashboard");
//     } catch (error) {
//       alert("Invalid Login");
//       console.log(error);
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "black",
//         color: "white",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <form
//         onSubmit={login}
//         style={{
//           width: "400px",
//           display: "flex",
//           flexDirection: "column",
//           gap: "15px",
//         }}
//       >
//         <h1 style={{ color: "red" }}>
//           Admin Login
//         </h1>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) =>
//             setEmail(e.target.value)
//           }
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) =>
//             setPassword(e.target.value)
//           }
//         />

//         <button type="submit">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AdminLogin;

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();

    if (
      email === "gspshubham2004@gmail.com" &&
      password === "Admin@123"
    ) {
      localStorage.setItem("admin", "true");

      alert("Login Successful");

      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
      }}
    >
      <form
        onSubmit={login}
        style={{
          width: "400px",
          background: "#111",
          padding: "30px",
          borderRadius: "10px",
          border: "1px solid red",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "red",
            marginBottom: "20px",
          }}
        >
          Admin Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "5px",
          }}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "5px",
          }}
          required
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Login
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
            color: "#aaa",
          }}
        >
          CS1BITE Admin Panel
        </p>
      </form>
    </div>
  );
}

export default AdminLogin;
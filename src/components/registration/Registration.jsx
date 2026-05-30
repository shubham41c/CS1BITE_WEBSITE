 import { useState } from "react";
import { db } from "../../firebase/firebase";
import { collection, addDoc } from "firebase/firestore";


// function Registration() {
//   return (
//     <section
//       style={{
//         background: "#111",
//         color: "white",
//         padding: "80px 20px",
//       }}
//     >
//       <h1
//         style={{
//           textAlign: "center",
//           fontSize: "50px",
//           color: "red",
//           marginBottom: "40px",
//         }}
//       >
//         Student Registration
//       </h1>

//       <form
//         style={{
//           maxWidth: "600px",
//           margin: "auto",
//           display: "flex",
//           flexDirection: "column",
//           gap: "15px",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Full Name"
//           style={inputStyle}
//         />

//         <input
//           type="email"
//           placeholder="Email Address"
//           style={inputStyle}
//         />

//         <input
//           type="text"
//           placeholder="Mobile Number"
//           style={inputStyle}
//         />

//         <input
//           type="text"
//           placeholder="College Name"
//           style={inputStyle}
//         />

//         <select style={inputStyle}>
//           <option>Select Course</option>
//           <option>C Programming</option>
//           <option>Python</option>
//           <option>Web Development</option>
//         </select>

//         <button
//           type="submit"
//           style={{
//             background: "red",
//             color: "white",
//             border: "none",
//             padding: "15px",
//             borderRadius: "10px",
//             cursor: "pointer",
//             fontSize: "18px",
//           }}
//         >
//           Register Now
//         </button>
//       </form>
//     </section>
//   );
// }

// const inputStyle = {
//   padding: "15px",
//   borderRadius: "10px",
//   border: "1px solid #444",
//   background: "#222",
//   color: "white",
// };

// export default Registration;

function Registration() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "students"), {
        name,
        email,
        createdAt: new Date(),
      });

      alert("Registration Successful");

      setName("");
      setEmail("");
    } catch (error) {
      console.log(error);
      alert("Error Saving Data");
    }
  };

  return (
    <section style={{
      background:"#111",
      color:"white",
      padding:"80px 20px"
    }}>
      <h1 style={{
        textAlign:"center",
        color:"red",
        marginBottom:"30px"
      }}>
        Student Registration
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth:"500px",
          margin:"auto",
          display:"flex",
          flexDirection:"column",
          gap:"15px"
        }}
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <button type="submit">
          Register
        </button>
      </form>
    </section>
  );
}

export default Registration;
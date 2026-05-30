import { useState } from "react";

function CertificateGenerator() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const generateCertificate = () => {
    if (!name || !course) {
      alert("Fill all fields");
      return;
    }

    window.print();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "white",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1>Certificate Generator</h1>

      <div
        style={{
          maxWidth: "500px",
          margin: "20px auto",
        }}
      >
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <input
          type="text"
          placeholder="Course Name"
          value={course}
          onChange={(e) =>
            setCourse(e.target.value)
          }
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <button
          onClick={generateCertificate}
        >
          Generate Certificate
        </button>
      </div>

      <div
        style={{
          border: "8px solid black",
          marginTop: "40px",
          padding: "40px",
        }}
      >
        <h1>
          Certificate of Completion
        </h1>

        <h2>{name}</h2>

        <p>
          Successfully completed
        </p>

        <h2>{course}</h2>

        <p>
          Issued by CS1BITE
        </p>
      </div>
    </div>
  );
}

export default CertificateGenerator;
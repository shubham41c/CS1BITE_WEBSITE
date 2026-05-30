function Team() {
  return (
    <section
      style={{
        background: "#111",
        color: "white",
        padding: "80px 20px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          color: "red",
          fontSize: "50px",
          marginBottom: "40px",
        }}
      >
        Our Team
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "black",
            padding: "20px",
            border: "1px solid red",
            borderRadius: "10px",
            width: "250px",
          }}
        >
          <h2>Founder</h2>
          <p>CS1BITE</p>
        </div>

        <div
          style={{
            background: "black",
            padding: "20px",
            border: "1px solid red",
            borderRadius: "10px",
            width: "250px",
          }}
        >
          <h2>Mentor</h2>
          <p>Programming Expert</p>
        </div>
      </div>
    </section>
  );
}

export default Team;
function About() {
  return (
    <section
      style={{
        background: "black",
        color: "white",
        padding: "80px 20px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "50px",
          color: "red",
          marginBottom: "30px",
        }}
      >
        About CS1BITE
      </h1>

      <p
        style={{
          maxWidth: "900px",
          margin: "auto",
          fontSize: "20px",
          lineHeight: "1.8",
        }}
      >
        CS1BITE is a modern learning platform that provides
        industry-level training in Programming, Cybersecurity,
        Web Development, AI Tools, and Software Development.
        Our mission is to help students become job-ready with
        practical skills and real-world projects.
      </p>
    </section>
  );
}

export default About;
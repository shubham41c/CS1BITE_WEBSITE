function Testimonials() {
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
          color: "red",
          fontSize: "50px",
          marginBottom: "40px",
        }}
      >
        Student Reviews
      </h1>

      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
        }}
      >
        <p>
          ⭐⭐⭐⭐⭐
          <br />
          Excellent learning platform.
        </p>

        <br />

        <p>
          ⭐⭐⭐⭐⭐
          <br />
          Very practical and easy to understand.
        </p>
      </div>
    </section>
  );
}

export default Testimonials;
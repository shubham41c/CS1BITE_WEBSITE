function Contact() {
  return (
    <section
      style={{
        background: "black",
        color: "white",
        padding: "80px 20px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "50px",
          color: "red",
          marginBottom: "40px",
        }}
      >
        Contact Us
      </h1>

      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          textAlign: "center",
          lineHeight: "2",
          fontSize: "20px",
        }}
      >
        <p>Email: contact@cs1bite.com</p>

        <p>Phone: +91 9876543210</p>

        <p>Location: India</p>
      </div>
    </section>
  );
}

export default Contact;
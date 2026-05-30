// function Navbar() {

//   return (

//     <nav className="bg-red-600 p-5 text-white text-3xl font-bold">

//       CS1BITE

//     </nav>

//   )
// }

// export default Navbar
function Hero() {
  return (
    <section
      style={{
        background: "black",
        color: "white",
        padding: "100px 20px",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "60px",
          color: "red",
        }}
      >
        Learn Programming With CS1BITE
      </h1>

      <p
        style={{
          fontSize: "22px",
          marginTop: "20px",
        }}
      >
        Industry Level Training For Students
      </p>

      <button
        style={{
          marginTop: "30px",
          padding: "15px 30px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Start Learning
      </button>
    </section>
  );
}

export default Hero;
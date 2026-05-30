import { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const querySnapshot = await getDocs(
        collection(db, "courses")
      );

      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setCourses(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section
      style={{
        background: "#111",
        color: "white",
        padding: "80px 20px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "red",
          fontSize: "50px",
          marginBottom: "40px",
        }}
      >
        Our Courses
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {courses.map((course) => (
          <div
            key={course.id}
            style={{
              width: "300px",
              background: "black",
              border: "1px solid red",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>{course.title}</h2>

            <p>
              <strong>Duration:</strong>{" "}
              {course.duration}
            </p>

            <p>{course.description}</p>

            <button
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "10px 20px",
                cursor: "pointer",
                borderRadius: "5px",
              }}
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
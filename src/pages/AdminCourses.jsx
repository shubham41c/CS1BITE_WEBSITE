// import { useEffect, useState } from "react";
// import { db } from "../firebase/firebase";

// import {
//   collection,
//   addDoc,
//   getDocs,
//   deleteDoc,
//   doc,
// } from "firebase/firestore";

// function AdminCourses() {
//   const [title, setTitle] = useState("");
//   const [duration, setDuration] = useState("");
//   const [description, setDescription] = useState("");

//   const [courses, setCourses] = useState([]);

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const fetchCourses = async () => {
//     const querySnapshot = await getDocs(
//       collection(db, "courses")
//     );

//     const data = querySnapshot.docs.map((docItem) => ({
//       id: docItem.id,
//       ...docItem.data(),
//     }));

//     setCourses(data);
//   };

//   const addCourse = async (e) => {
//     e.preventDefault();

//     try {
//       await addDoc(collection(db, "courses"), {
//         title,
//         duration,
//         description,
//       });

//       setTitle("");
//       setDuration("");
//       setDescription("");

//       fetchCourses();

//       alert("Course Added");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const deleteCourse = async (id) => {
//     await deleteDoc(doc(db, "courses", id));

//     fetchCourses();
//   };

//   return (
//     <div
//       style={{
//         background: "black",
//         color: "white",
//         minHeight: "100vh",
//         padding: "30px",
//       }}
//     >
//       <h1 style={{ color: "red" }}>
//         Course Management
//       </h1>

//       <form
//         onSubmit={addCourse}
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           gap: "10px",
//           maxWidth: "500px",
//           marginTop: "20px",
//         }}
//       >
//         <input
//           placeholder="Course Title"
//           value={title}
//           onChange={(e) =>
//             setTitle(e.target.value)
//           }
//         />

//         <input
//           placeholder="Duration"
//           value={duration}
//           onChange={(e) =>
//             setDuration(e.target.value)
//           }
//         />

//         <textarea
//           placeholder="Description"
//           value={description}
//           onChange={(e) =>
//             setDescription(e.target.value)
//           }
//         />

//         <button type="submit">
//           Add Course
//         </button>
//       </form>

//       <hr />

//       <h2>All Courses</h2>

//       {courses.map((course) => (
//         <div
//           key={course.id}
//           style={{
//             border: "1px solid red",
//             padding: "15px",
//             marginTop: "10px",
//           }}
//         >
//           <h3>{course.title}</h3>

//           <p>{course.duration}</p>

//           <p>{course.description}</p>

//           <button
//             onClick={() =>
//               deleteCourse(course.id)
//             }
//           >
//             Delete Course
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default AdminCourses;

import { useEffect, useState } from "react";
import { db, storage } from "../firebase/firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

function AdminCourses() {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const querySnapshot = await getDocs(
        collection(db, "courses")
      );

      const data = querySnapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));

      setCourses(data);
    } catch (error) {
      console.log(error);
    }
  };

  const addCourse = async (e) => {
    e.preventDefault();

    try {
      let imageUrl = "";

      if (image) {
        const imageRef = ref(
          storage,
          `courses/${Date.now()}-${image.name}`
        );

        await uploadBytes(imageRef, image);

        imageUrl = await getDownloadURL(imageRef);
      }

      await addDoc(collection(db, "courses"), {
        title,
        duration,
        description,
        imageUrl,
        createdAt: new Date(),
      });

      alert("Course Added Successfully");

      setTitle("");
      setDuration("");
      setDescription("");
      setImage(null);

      fetchCourses();
    } catch (error) {
      console.log(error);
      alert("Error Adding Course");
    }
  };

  const deleteCourse = async (id) => {
    try {
      await deleteDoc(doc(db, "courses", id));

      alert("Course Deleted");

      fetchCourses();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "black",
        color: "white",
        padding: "30px",
      }}
    >
      <h1
        style={{
          color: "red",
          marginBottom: "20px",
        }}
      >
        Course Management
      </h1>

      <form
        onSubmit={addCourse}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "600px",
          marginBottom: "40px",
        }}
      >
        <input
          type="text"
          placeholder="Course Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          required
        />

        <input
          type="text"
          placeholder="Course Duration"
          value={duration}
          onChange={(e) =>
            setDuration(e.target.value)
          }
          required
        />

        <textarea
          placeholder="Course Description"
          rows="5"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          required
        />

        <input
          type="file"
          onChange={(e) =>
            setImage(e.target.files[0])
          }
        />

        <button
          type="submit"
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Course
        </button>
      </form>

      <hr />

      <h2
        style={{
          marginTop: "30px",
          marginBottom: "20px",
        }}
      >
        All Courses
      </h2>

      {courses.map((course) => (
        <div
          key={course.id}
          style={{
            border: "1px solid red",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "20px",
            background: "#111",
          }}
        >
          {course.imageUrl && (
            <img
              src={course.imageUrl}
              alt={course.title}
              style={{
                width: "250px",
                height: "150px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
          )}

          <h3>{course.title}</h3>

          <p>
            <strong>Duration:</strong>{" "}
            {course.duration}
          </p>

          <p>{course.description}</p>

          <button
            onClick={() =>
              deleteCourse(course.id)
            }
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "10px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Delete Course
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminCourses;
import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";

import {
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";

function AdminCMS() {
  const [heroTitle, setHeroTitle] = useState("");
  const [heroSubtitle, setHeroSubtitle] = useState("");
  const [aboutText, setAboutText] = useState("");

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const docRef = doc(
        db,
        "websiteContent",
        "mainContent"
      );

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();

        setHeroTitle(data.heroTitle || "");
        setHeroSubtitle(data.heroSubtitle || "");
        setAboutText(data.aboutText || "");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const saveContent = async (e) => {
    e.preventDefault();

    try {
      await setDoc(
        doc(
          db,
          "websiteContent",
          "mainContent"
        ),
        {
          heroTitle,
          heroSubtitle,
          aboutText,
        }
      );

      alert("Content Updated Successfully");
    } catch (error) {
      console.log(error);
      alert("Error Updating Content");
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
      <h1 style={{ color: "red" }}>
        Website CMS
      </h1>

      <form
        onSubmit={saveContent}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "700px",
          marginTop: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Hero Title"
          value={heroTitle}
          onChange={(e) =>
            setHeroTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Hero Subtitle"
          value={heroSubtitle}
          onChange={(e) =>
            setHeroSubtitle(e.target.value)
          }
        />

        <textarea
          rows="8"
          placeholder="About Content"
          value={aboutText}
          onChange={(e) =>
            setAboutText(e.target.value)
          }
        />

        <button type="submit">
          Save Content
        </button>
      </form>
    </div>
  );
}

export default AdminCMS;
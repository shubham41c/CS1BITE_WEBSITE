import { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import {
  collection,
  getDocs,
} from "firebase/firestore";

function Notice() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = async () => {
    const querySnapshot = await getDocs(
      collection(db, "notices")
    );

    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setNotices(data);
  };

  return (
    <section
      style={{
        background: "#111",
        color: "white",
        padding: "40px",
      }}
    >
      <h2 style={{ color: "red" }}>
        Latest Announcements
      </h2>

      {notices.map((item) => (
        <p key={item.id}>
          📢 {item.notice}
        </p>
      ))}
    </section>
  );
}

export default Notice;
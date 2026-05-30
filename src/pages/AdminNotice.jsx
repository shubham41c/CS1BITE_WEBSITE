import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

function AdminNotice() {
  const [notice, setNotice] = useState("");
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    const querySnapshot = await getDocs(
      collection(db, "notices")
    );

    const data = querySnapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    setNotices(data);
  };

  const addNotice = async (e) => {
    e.preventDefault();

    if (!notice) return;

    await addDoc(collection(db, "notices"), {
      notice,
      createdAt: new Date(),
    });

    setNotice("");
    fetchNotices();
  };

  const deleteNotice = async (id) => {
    await deleteDoc(doc(db, "notices", id));
    fetchNotices();
  };

  return (
    <div
      style={{
        background: "black",
        color: "white",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h1 style={{ color: "red" }}>
        Notice Management
      </h1>

      <form onSubmit={addNotice}>
        <input
          type="text"
          placeholder="Enter Notice"
          value={notice}
          onChange={(e) =>
            setNotice(e.target.value)
          }
        />

        <button type="submit">
          Add Notice
        </button>
      </form>

      <br />

      {notices.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid red",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p>{item.notice}</p>

          <button
            onClick={() =>
              deleteNotice(item.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminNotice;

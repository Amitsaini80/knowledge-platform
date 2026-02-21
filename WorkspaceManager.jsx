import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
} from "firebase/firestore";

function WorkspaceManager({ setSelectedWorkspace }) {
  const [name, setName] = useState("");
  const [workspaces, setWorkspaces] = useState([]);

  const workspaceRef = collection(db, "workspaces");

  useEffect(() => {
    const unsubscribe = onSnapshot(workspaceRef, (snapshot) => {
      setWorkspaces(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return () => unsubscribe();
  }, []);

  const createWorkspace = async () => {
    if (!name.trim()) return;

    await addDoc(workspaceRef, {
      name,
      createdAt: new Date(),
    });

    setName("");
  };

  return (
    <div className="bg-white p-4 rounded shadow w-80">
      <h2 className="font-bold mb-3">Workspaces</h2>

      <div className="flex gap-2 mb-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New workspace"
          className="border p-2 flex-1 rounded"
        />
        <button
          onClick={createWorkspace}
          className="bg-blue-500 text-white px-3 rounded"
        >
          +
        </button>
      </div>

      {workspaces.map((ws) => (
        <div
          key={ws.id}
          onClick={() => setSelectedWorkspace(ws.id)}
          className="cursor-pointer p-2 hover:bg-gray-100 rounded"
        >
          {ws.name}
        </div>
      ))}
    </div>
  );
}

export default WorkspaceManager;
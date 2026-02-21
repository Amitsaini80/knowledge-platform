import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import WorkspaceManager from "../components/WorkspaceManager";
import ArticleManager from "../components/ArticleManager";

function Dashboard() {
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="min-h-screen flex bg-gray-100 p-6 gap-6">
      <WorkspaceManager setSelectedWorkspace={setSelectedWorkspace} />
      {selectedWorkspace && (
        <ArticleManager workspaceId={selectedWorkspace} />
      )}
      <button
        onClick={handleLogout}
        className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
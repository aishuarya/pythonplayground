import usePlaygroundStore from "../store/playgroundStore";
import { saveProgram } from "../services/storageService";

function Navbar() {
  const code = usePlaygroundStore((state) => state.code);
  const worker = usePlaygroundStore((state) => state.worker);
  const setStatus = usePlaygroundStore((state) => state.setStatus);

  function handleRun() {
    if (!worker) {
      alert("Python runtime is still loading.");
      return;
    }

    setStatus("RUNNING");

    worker.postMessage({
      code,
    });
  }

  function handleSave() {
    const name = prompt("Program Name");

    if (!name) return;

    try {
      saveProgram({
        id: crypto.randomUUID(),
        name,
        code,
      });

      window.location.reload();
    } catch {
      alert("Unable to save.");
    }
  }

  return (
    <div className="navbar">
      <div className="app-title">
        Python Playground
      </div>

      <div className="navbar-actions">
        <button
          className="save-btn"
          onClick={handleSave}
        >
          Save
        </button>

        <button
          className="run-btn"
          onClick={handleRun}
        >
          ▶ Run
        </button>
      </div>
    </div>
  );
}

export default Navbar;
import usePlaygroundStore from "../store/playgroundStore";

import {
  saveProgram,
} from "../services/storageService";

function Toolbar() {
  const code = usePlaygroundStore(
    (state) => state.code
  );

  const worker = usePlaygroundStore(
    (state) => state.worker
  );

  const setStatus = usePlaygroundStore(
    (state) => state.setStatus
  );

  function handleRun() {
    if (!worker) {
      alert(
        "Python runtime is still loading."
      );

      return;
    }

    setStatus("RUNNING");

    worker.postMessage({
      code,
    });
  }

  function handleSave() {
    const name =
      prompt("Program Name");

    if (!name) {
      return;
    }

    try {
      saveProgram({
        id: crypto.randomUUID(),
        name,
        code,
      });

      alert("Program saved.");
    } catch (error) {
      alert(
        "Unable to save. Browser storage may be full."
      );
    }
  }

  return (
    <div className="toolbar">
      <button
        className="run-btn"
        onClick={handleRun}
      >
        ▶ Run
      </button>

      <button
        onClick={handleSave}
      >
        Save
      </button>
    </div>
  );
}

export default Toolbar;
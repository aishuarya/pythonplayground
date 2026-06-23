import usePlaygroundStore
from "../store/playgroundStore";

function StatusBar() {

  const status =
    usePlaygroundStore(
      state => state.status
    );

  const map = {
    LOADING: "⏳ Loading Runtime",
    READY: "🟢 Ready",
    RUNNING: "🟡 Running",
    SUCCESS: "✅ Success",
    ERROR: "❌ Error"
  };

  return (
    <div className="status-bar">
      {map[status]}
    </div>
  );
}

export default StatusBar;
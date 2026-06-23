import Toolbar from "./components/Toolbar";
import StatusBar from "./components/StatusBar";
import CodeEditor from "./components/CodeEditor";
import OutputPanel from "./components/OutputPanel";
import SavedPrograms from "./components/SavedPrograms";

import useExecution from "./hooks/useExecution";

function App() {
  useExecution();

  return (
    <div className="container">

      <Toolbar />

      <StatusBar />

      <div className="playground-layout">

        <div className="editor-container">
          <CodeEditor />
        </div>

        <div className="side-panel">

          <div className="output-container">
            <OutputPanel />
          </div>

          <div className="saved-container">
            <SavedPrograms />
          </div>

        </div>

      </div>

    </div>
  );
}

export default App;
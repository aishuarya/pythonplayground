import usePlaygroundStore from "../store/playgroundStore";

function OutputPanel() {

  const output = usePlaygroundStore(
    (state) => state.output
  );

  return (
    <div className="output-panel">
      <h3>Output</h3>

      <pre>
        {output || "No Output"}
      </pre>
    </div>
  );
}

export default OutputPanel;
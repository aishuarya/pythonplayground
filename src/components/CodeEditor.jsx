import Editor from "@monaco-editor/react";
import usePlaygroundStore from "../store/playgroundStore";

function CodeEditor() {

  const code = usePlaygroundStore(
    (state) => state.code
  );

  const setCode = usePlaygroundStore(
    (state) => state.setCode
  );

  return (
    <Editor
      height="100%"
      language="python"
      theme="vs-dark"
      value={code}
      onChange={(value) =>
        setCode(value || "")
      }
      options={{
        fontSize: 16,
        minimap: {
          enabled: false,
        },
      }}
    />
  );
}

export default CodeEditor;
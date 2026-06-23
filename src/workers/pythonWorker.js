// src/workers/pythonWorker.js

importScripts(
  "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"
);

let pyodide = null;

async function initializePyodide() {
  try {

    pyodide = await loadPyodide({
      indexURL:
        "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
    });

    self.postMessage({
      type: "READY"
    });

  } catch (error) {

    self.postMessage({
      type: "INIT_ERROR",
      error: error.message
    });

  }
}

initializePyodide();

self.onmessage = async (event) => {

  const { code } = event.data;

  try {

    await pyodide.runPythonAsync(`
import sys
from io import StringIO

sys.stdout = StringIO()
`);

    await pyodide.runPythonAsync(code);

    const output =
      await pyodide.runPythonAsync(
        "sys.stdout.getvalue()"
      );

    self.postMessage({
      type: "SUCCESS",
      output
    });

  } catch (error) {

    self.postMessage({
      type: "ERROR",
      error: error.toString()
    });

  }
};
import { useEffect, useRef } from "react";
import usePlaygroundStore from "../store/playgroundStore";

export default function useExecution() {
  const workerRef = useRef(null);
  const timeoutRef = useRef(null);

  const setStatus = usePlaygroundStore(
    (state) => state.setStatus
  );

  const setOutput = usePlaygroundStore(
    (state) => state.setOutput
  );

  const setWorkerReady = usePlaygroundStore(
    (state) => state.setWorkerReady
  );

  const setWorker = usePlaygroundStore(
    (state) => state.setWorker
  );

  useEffect(() => {
    if (typeof WebAssembly === "undefined") {
      setStatus("ERROR");

      setOutput(
        "WebAssembly is not supported in this browser."
      );

      return;
    }

    createWorker();

    return () => {
      clearExecutionTimeout();

      if (workerRef.current) {
        workerRef.current.terminate();
      }
    };
  }, []);

  function clearExecutionTimeout() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }

  function createWorker() {
    const worker = new Worker(
      new URL(
        "../workers/pythonWorker.js",
        import.meta.url
      )
    );

    worker.onmessage = (event) => {
      const data = event.data;

      switch (data.type) {
        case "READY":
          setStatus("READY");
          setWorkerReady(true);
          break;

        case "SUCCESS":
          clearExecutionTimeout();

          setStatus("SUCCESS");

          setOutput(
            data.output || "Program completed."
          );
          break;

        case "ERROR":
          clearExecutionTimeout();

          setStatus("ERROR");

          setOutput(data.error);
          break;

        case "INIT_ERROR":
          setStatus("ERROR");

          setOutput(
            "Pyodide initialization failed:\n\n" +
              data.error
          );
          break;

        default:
          break;
      }
    };

    workerRef.current = worker;

    // Store worker globally in Zustand
    setWorker(worker);
  }

  return null;
}
import { create } from "zustand";

const usePlaygroundStore = create((set) => ({
  code: `print("Hello World")`,

  output: "",

  status: "LOADING",

  workerReady: false,

  worker: null,

  programs: [],

  setWorker: (worker) =>
    set({
      worker,
    }),

  setPrograms: (programs) =>
    set({
      programs,
    }),

  setCode: (code) =>
    set({
      code,
    }),

  setOutput: (output) =>
    set({
      output,
    }),

  setStatus: (status) =>
    set({
      status,
    }),

  setWorkerReady: (workerReady) =>
    set({
      workerReady,
    }),
}));

export default usePlaygroundStore;
const STORAGE_KEY = "PYTHON_PLAYGROUND_PROGRAMS";

export function getPrograms() {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    ) || [];
  } catch {
    return [];
  }
}

export function saveProgram(program) {

  const programs = getPrograms();

  programs.push(program);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(programs)
  );
}

export function deleteProgram(id) {

  const programs =
    getPrograms().filter(
      p => p.id !== id
    );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(programs)
  );
}
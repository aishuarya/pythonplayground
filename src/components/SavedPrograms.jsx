import { useEffect } from "react";

import usePlaygroundStore from "../store/playgroundStore";

import {
  getPrograms,
  deleteProgram
} from "../services/storageService";

function SavedPrograms() {

  const setCode =
    usePlaygroundStore(
      state => state.setCode
    );

  const programs =
    usePlaygroundStore(
      state => state.programs
    );

  const setPrograms =
    usePlaygroundStore(
      state => state.setPrograms
    );

  function refresh() {
    setPrograms(
      getPrograms()
    );
  }

  useEffect(() => {
    refresh();
  }, []);

  function load(program) {
    setCode(program.code);
  }

  function remove(id) {

    deleteProgram(id);

    refresh();
  }

  return (
    <div className="saved-programs-container">

      <h3>Saved Programs</h3>

      <table className="saved-programs-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {programs.length === 0 ? (

            <tr>
              <td colSpan="2">
                No saved programs
              </td>
            </tr>

          ) : (

            programs.map((program) => (

              <tr key={program.id}>

                <td>
                  {program.name}
                </td>

                <td>

                  <button
                    className="load-btn"
                    onClick={() =>
                      load(program)
                    }
                  >
                    Load
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      remove(program.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default SavedPrograms;
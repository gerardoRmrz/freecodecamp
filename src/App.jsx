import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause, faSync } from "@fortawesome/free-solid-svg-icons";
import { faArrowUp, faArrowDown } from "@fortawesome/free-solid-svg-icons";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="header-container">
        <h1>25 + 5 Clock</h1>
      </section>

      <section id="setup-container">
        <div id="break-length">
          <p>Break Length</p>
          <div className="setup-controls">
            <button className="buttons">
              <FontAwesomeIcon icon={faArrowUp} className="arrows" />
            </button>
            <p>5</p>
            <button className="buttons">
              <FontAwesomeIcon icon={faArrowDown} className="arrows" />
            </button>
          </div>
        </div>
        <div id="session-length">
          <p>Session Length</p>
          <div className="setup-controls">
            <button className="buttons">
              <FontAwesomeIcon icon={faArrowUp} className="arrows" />
            </button>
            <p>5</p>
            <button className="buttons">
              <FontAwesomeIcon icon={faArrowDown} className="arrows" />
            </button>
          </div>
        </div>
      </section>

      <section id="timer-container">
        <div id="timer">
          <p>Session</p>
          <p id="display">25:00</p>
        </div>
      </section>

      <section id="controls">
        <button className="controls" type="button">
          <FontAwesomeIcon icon={faPlay} />
        </button>
        <button className="controls" type="button">
          <FontAwesomeIcon icon={faPause} />
        </button>
        <button className="controls" type="reset">
          <FontAwesomeIcon icon={faSync} />
        </button>
      </section>
    </>
  );
}

export default App;

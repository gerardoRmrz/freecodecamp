import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause, faSync } from "@fortawesome/free-solid-svg-icons";
import { faArrowUp, faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { useSelector, useDispatch } from "react-redux";
import { setSession } from "./sessionSlice";
import { setBreak } from "./breakSlice";
import { setControls } from "./controlsSlice";
import { useEffect, useRef } from "react";
import Timer from "./Timer";

import "./App.css";

function App() {
  const dispatch = useDispatch();
  const sessionLength = useSelector((state) => state.session.sessionLength);
  const breakLength = useSelector((state) => state.break.breakLength);
  const isRunning = useSelector((state) => state.controls.isRunning);
  const remainingTime = useSelector((state) => state.controls.remainingTime);
  const isSession = useSelector((state) => state.controls.isSession);

  const audioRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      if (remainingTime > 0) {
        const timeOut = setTimeout(
          () =>
            dispatch(
              setControls({
                type: "PLAY",
                value: remainingTime,
              }),
            ),
          1000,
        );
        return () => clearTimeout(timeOut);
      }
      if (remainingTime === 0) {
        audioRef.current.play();
      }
      if (remainingTime === 0 && isSession) {
        const endSession = setTimeout(() => {
          dispatch(setControls({ type: "BREAK" }));
        }, 1000);
        return () => clearTimeout(endSession);
      } else {
        const endBreak = setTimeout(() => {
          dispatch(
            setControls({
              type: "REPLAY",
              value: sessionLength,
            }),
          );
        }, 1000);
        return () => clearTimeout(endBreak);
      }
    }
  }, [dispatch, isRunning, remainingTime]);

  /*########################################################*/

  return (
    <>
      <section id="header-container">
        <h1>25 + 5 Clock</h1>
      </section>

      <section id="setup-container">
        <div>
          <p id="break-label">Break Length</p>
          <div className="setup-controls">
            <button
              className="buttons"
              id="break-increment"
              onClick={() => dispatch(setBreak("INCREMENT"))}
            >
              <FontAwesomeIcon icon={faArrowUp} className="arrows" />
            </button>
            <p id="break-length">{breakLength / 60000}</p>
            <button
              className="buttons"
              id="break-decrement"
              onClick={() => dispatch(setBreak("DECREMENT"))}
            >
              <FontAwesomeIcon icon={faArrowDown} className="arrows" />
            </button>
          </div>
        </div>
        <div>
          <p id="session-label">Session Length</p>
          <div className="setup-controls">
            <button
              className="buttons"
              id="session-increment"
              onClick={() => dispatch(setSession("INCREMENT"))}
            >
              <FontAwesomeIcon icon={faArrowUp} className="arrows" />
            </button>
            <p id="session-length">{sessionLength / 60000}</p>
            <button
              className="buttons"
              id="session-decrement"
              onClick={() => dispatch(setSession("DECREMENT"))}
            >
              <FontAwesomeIcon icon={faArrowDown} className="arrows" />
            </button>
          </div>
        </div>
      </section>
      {/*################## TIMER ############################*/}
      <section id="timer-container">
        <Timer
          isSession={isSession}
          timerRef={timerRef}
          timeLeft={remainingTime}
        />
      </section>
      {/*################## TIMER ############################*/}
      {/*########## SOUND ###################*/}
      <audio ref={audioRef} id="beep" autoPlay>
        <source src="./src/bleep.wav" type="audio/wav" />
      </audio>
      {/*########## SOUND ###################*/}
      <section id="controls">
        <button
          className="controls"
          id="start_stop"
          type="button"
          onClick={() =>
            isRunning
              ? dispatch(setControls({ type: "PAUSE" }))
              : setTimeout(() => {
                  dispatch(setControls({ type: "PLAY", value: remainingTime }));
                }, 1000)
          }
        >
          <FontAwesomeIcon icon={faPlay} />
        </button>
        <button
          className="controls"
          id="pause"
          type="button"
          onClick={() =>
            dispatch(setControls({ type: "PAUSE", value: sessionLength }))
          }
        >
          <FontAwesomeIcon icon={faPause} />
        </button>
        <button
          className="controls"
          id="reset"
          type="reset"
          onClick={() => {
            dispatch(setControls({ type: "RESET" }));
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }}
        >
          <FontAwesomeIcon icon={faSync} />
        </button>
      </section>
    </>
  );
}

export default App;

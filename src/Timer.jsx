const Timer = ({ isSession, timerRef, timeLeft }) => {
  const formattingTime = (timeInMSec) => {
    const minutes = Math.floor(timeInMSec / 60000);
    const seconds = Math.floor((timeInMSec / 1000) % 60);

    const formattedMin = String(minutes).padStart(2, "0");
    const formattedSec = String(seconds).padStart(2, "0");

    return `${formattedMin}:${formattedSec}`;
  };

  let style = {};
  let name = "";
  if (!isSession) {
    style = { color: "orange" };
    name = "Break";
  } else {
    style = { color: "white" };
    name = "Session";
  }

  return (
    <div id="timer">
      <p id="timer-label" style={style}>
        {name}
      </p>
      <p id="time-left" style={style} ref={timerRef}>
        {formattingTime(timeLeft)}
      </p>
    </div>
  );
};

export default Timer;

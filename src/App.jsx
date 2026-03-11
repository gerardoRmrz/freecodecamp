import { useState } from "react";
import "./App.css";

function App() {
  const [soundName, setSoundName] = useState(null);
  const drumKeys = [
    {
      key: "Q",
      sound: "Heater 1",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3",
    },
    {
      key: "W",
      sound: "Heater 2",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3",
    },
    {
      key: "E",
      sound: "Heater 3",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3",
    },
    {
      key: "A",
      sound: "Heater 4",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3",
    },
    {
      key: "S",
      sound: "Clap",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3",
    },
    {
      key: "D",
      sound: "Open-HH",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3",
    },
    {
      key: "Z",
      sound: "Kick-n'-Hat",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3",
    },
    {
      key: "X",
      sound: "Kick",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3",
    },
    {
      key: "C",
      sound: "Closed-HH",
      url: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3",
    },
  ];

  const playAudio = (id) => {
    if (id) {
      const drumKey = drumKeys.find((s) => s.key === id);
      setSoundName(drumKey.sound);
      const audio = document.getElementById(id);
      audio.play();
      setTimeout(() => {
        setSoundName("");
      }, 3000);
    }
  };

  document.addEventListener("keydown", (e) => {
    if (e) {
      const keyName = e.key;
      playAudio(keyName.toUpperCase());
    }
  });

  const drumPad = () => {
    return (
      <div id="drums-container">
        {drumKeys.map((item) => (
          <button
            key={item.sound}
            className="drum-pad"
            id={item.sound}
            type="button"
            onClick={() => playAudio(item.key)}
          >
            {item.key}
            <audio src={item.url} className="clip" id={item.key}></audio>
          </button>
        ))}
      </div>
    );
  };

  const display = () => {
    return <div id="display">{soundName}</div>;
  };

  return (
    <>
      <section>{drumPad()}</section>
      <section>{display()}</section>
    </>
  );
}

export default App;

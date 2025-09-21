import "./App.css";
import { useState, useEffect } from "react";

let App = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  let interval;

  useEffect(() => {
    if (running) {
      interval = setInterval(() => {
        let time = new Date();
        setHours(time.getHours());
        setMinutes(time.getMinutes());
        setSeconds(time.getSeconds());
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [running]);

  return (
    <>
        <h1>Digital Clock</h1>
      <div className="clock">
        <span>{hours}</span>
        <span>:</span>
        <span>{minutes}</span>
        <span>:</span>
        <span>{seconds}</span>
      </div>

      <div className="buttons">
        <button onClick={() => setRunning(true)}>start</button>
        <button onClick={() => setRunning(false)}>stop</button>
      </div>
    </>
  );
};

export default App;

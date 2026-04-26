import { useEffect, useState } from "react";
import "./Timer.css";

function Timer({ isRunning }) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className="timer">
      ⏱️ {minutes}:{seconds.toString().padStart(2, "0")}
    </div>
  );
}

export default Timer;
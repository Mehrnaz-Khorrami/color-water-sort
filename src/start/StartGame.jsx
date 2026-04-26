import { useState } from "react";
import "./StartGame.css"
function StartGame({ onSubmit }) {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) return;
    onSubmit(name);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h1>👋 !خوش اومدی</h1>

        <input
          type="text"
          placeholder="اسم خودتو وارد کن"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={handleSubmit}>
          تایید
        </button>
      </div>
    </div>
  );
}

export default StartGame;
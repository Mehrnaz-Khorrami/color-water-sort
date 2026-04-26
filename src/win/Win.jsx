import "./Win.css";

function Win({ open, onRestart }) {
    if(!open) return null
    return(
        <div className="modal-overlay">

        <div className="modal">
  
          <h2 className="win-text">🎉 !شما برنده شدید</h2>
  
          <button onClick={onRestart}>شروع مجدد</button>
  
        </div>
  
      </div>
    )
}
export default Win
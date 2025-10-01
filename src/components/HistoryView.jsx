import "./HistoryView.css";
import { useEffect, useState } from "react";

function HistoryView(props) {
  const [diary, setDiary] = useState({});

  useEffect(() => {
    setDiary(JSON.parse(localStorage.getItem("diary") || "{}"));
  }, [])
  

  return (
    <>
      <div style={{ display: "flex", alignItems: "center" }}>
        <button
          className="back-btn"
          onClick={() => {
            // MainView 화면으로 전환
            props.setView("main");
          }}>
          &lt;
        </button>
        <h4>다이어리 기록</h4>
      </div>

       
      {Object.entries(diary).length === 0 && <div>기록된 내용이 없습니다.</div>}
      {Object.entries(diary).map(([key, value]) => {
         return (
          <div className="diary-item" key={key}>  
            <div className="diary-date">{key}</div>
            <div>{value}</div>
          </div>
        )
      })}
      
      
    </>
  );
}
export default HistoryView;

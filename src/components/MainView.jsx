import { useEffect, useState } from "react";
import "./MainView.css";

const year = new Date().getFullYear();
const month = String(new Date().getMonth() + 1).padStart(2, '0') ;
const date = String(new Date().getDate()).padStart(2, '0'); 
const todayKey = `${year}-${month}-${date}`;

function MainView(props) {
  const [questions, setQuestions] = useState({});
  const [diary, setDiary] = useState({});
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    fetch("src/questions.json")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        console.log(data);
      });
  }, []);

  useEffect(() => {
    const localDiary = localStorage.getItem("diary");
    if (localDiary) {
      try { 
        JSON.parse(localDiary); 
      } catch(e) { 
        console.error("로컬스토리지의 diary 데이터가 올바른 JSON 형식이 아닙니다.");
        return;
      }

      const localDiaryJson = JSON.parse(localDiary);
      setDiary(localDiaryJson);
      setAnswer(localDiaryJson[todayKey] || "");
    }
  }, []);

  return (
    <>
      <div className="header">
        <div>{todayKey}</div>
        <div>
          <button
            className="history-btn"
            onClick={() => {
              // HistoryView 화면으로 전환
              props.setView("history");
            }}>
            기록 보기
          </button>
        </div>
      </div>
      <div className="question">{questions && questions[new Date().getDate()] && questions[new Date().getDate()]}</div>
      <div className="content">
        <textarea value={answer}
          onChange={(e) => {
            console.log("onChange :", e.target.value);
            setAnswer(e.target.value);
            localStorage.setItem("diary", JSON.stringify({...diary, [todayKey] : e.target.value}));
          }}
        />
      </div>
    </>
  );
}

export default MainView;

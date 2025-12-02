import React from "react";
import "../styles/qa.css";
import izuLogo from "../image/arma_1.png";

function QAPage({
  faculties,
  selectedFaculty,
  setSelectedFaculty,
  question,
  loading,
  history,
  setQuestion,
  handleAsk,
  resetAll,
  resetQA,
  locked,
}) {
  return (
    <>
      <div className="navbar">
        <img src={izuLogo} alt="İZÜ Logo" />
        <h1>İZÜBot</h1>
      </div>

      <div className="qa-layout">
        {/* Sol Menü */}
        <div className="sidebar">
          <h3>Fakülteler</h3>
          {faculties.map((fac, idx) => (
            <button
              key={idx}
              className={fac === selectedFaculty ? "active" : ""}
              onClick={() => {
                setSelectedFaculty(fac);
                setQuestion("");
                resetQA();
              }}
            >
              {fac}
            </button>
          ))}
          <div className="sidebar-footer">
            <button onClick={resetAll}>Ana Sayfa</button>
          </div>
        </div>

        {/* Sağ İçerik */}
        <div className="qa-wrapper">
          <div className="qa-center-container">
            <div className="qa-history">
              {[...history[selectedFaculty]].reverse().map((item, idx) => (
                <>
                  <div key={idx} className="question-box">
                      <em>{item.question}</em>
                  </div>
                  <div key={idx} className="answer-box">
                    <p>{item.answer}</p>
                  </div>
                </>
              ))}
            </div>

            <div className="qa-input-fixed">
              <textarea
                rows="3"
                className={locked ? "locked" : ""}
                disabled={locked}
                placeholder={`${selectedFaculty} hakkında merak ettiklerinizi yazın...`}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleAsk();
                  }
                }}
              />
              <div className="button-group">
                <button onClick={handleAsk} disabled={loading}>
                  {loading ? "Yükleniyor..." : "Gönder"}
                </button>
                <button onClick={resetAll}>Temizle</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default QAPage;

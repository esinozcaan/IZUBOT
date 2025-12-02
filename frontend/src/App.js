import React, { useEffect, useState } from "react";
import ChatbotEntryPage from "./components/ChatbotEntryPage";
import WelcomeScreen from "./components/WelcomeScreen";
import QAPage from "./components/QAPage";

function App() {
  const historyDefault = {
    "Eğitim Fakültesi": [],
    "İnsan ve Toplum Bilimleri Fakültesi": [],
    "Hukuk Fakültesi": [],
    "Sağlık Bilimleri Fakültesi": [],
    "Mühendislik ve Doğa Bilimleri Fakültesi": [],
    "Spor Bilimleri Fakültesi": [],
    "İşletme ve Yönetim Bilimleri Fakültesi": [],
    "İslami İlimler Fakltesi": [],
    "Üniversite Geneli": [],
  }
  const [page, setPage] = useState("entry");
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(historyDefault);
  const [locked, setLocked] = useState(false);
  const faculties = [
    "Eğitim Fakültesi",
    "İnsan ve Toplum Bilimleri Fakültesi",
    "Hukuk Fakültesi",
    "Sağlık Bilimleri Fakültesi",
    "Mühendislik ve Doğa Bilimleri Fakültesi",
    "Spor Bilimleri Fakültesi",
    "İşletme ve Yönetim Bilimleri Fakültesi",
    "İslami İlimler Fakltesi",
    "Üniversite Geneli",
  ];

  const handleAsk = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setLocked(true);
    try {
      const response = await fetch("http://localhost:5723/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, faculty: selectedFaculty }),
      });
      const data = await response.json();
      setAnswer(data.answer);
      setQuestion("");
      setLocked(false);
      const newHistory = {...history, [selectedFaculty]: [...history[selectedFaculty], { question, answer: data.answer }]}
      setHistory(newHistory);
      console.log(newHistory);
    } catch (err) {
      setLocked(false);
      setAnswer("Sunucuya ulaşılamadı.");
    }
    setLocked(false);
    setLoading(false);
  };

  const resetAll = () => {
    // setSelectedFaculty("");
    setQuestion("");
    setAnswer("");
    setHistory(historyDefault);
    // setPage("entry");
  };

  const resetQA = () => {
    setQuestion("");
    setAnswer("");
  };
  useEffect(() => {
    const isRefresh =
      performance?.navigation?.type === 1 ||
      performance?.getEntriesByType("navigation")?.[0]?.type === "reload";
    if (isRefresh) {
      setPage("welcome");
    }
  }, []);
  return (
    <div className="app-container">
      {page === "entry" && (
        <ChatbotEntryPage onStart={() => setPage("welcome")} />
      )}
      {page === "welcome" && (
        <WelcomeScreen
          faculties={faculties}
          onSelect={(fac) => {
            setSelectedFaculty(fac);
            setPage("qa");
          }}
        />
      )}
      {page === "qa" && (
        <QAPage
          locked={locked}
          faculties={faculties}
          selectedFaculty={selectedFaculty}
          setSelectedFaculty={setSelectedFaculty}
          question={question}
          answer={answer}
          loading={loading}
          setQuestion={setQuestion}
          handleAsk={handleAsk}
          resetAll={resetAll}
          resetQA={resetQA}
          history={history}
        />
      )}
    </div>
  );
}

export default App;

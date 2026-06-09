import { useState } from "react";

function App() {
  const [englishText, setEnglishText] = useState("");
  const [tamilText, setTamilText] = useState("");

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setEnglishText(transcript);
    };

    recognition.start();
    recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  console.log(transcript);
  setEnglishText(transcript);
};
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          position: "absolute",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "40px",
          color: "#444",
        }}
      >
        Konjam Konjam
      </h1>

      {/* Left Side */}
      <div
        style={{
          flex: 1,
          backgroundColor: "beige",
          padding: "20px",
          borderRight: "2px solid #ddd",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h1>English</h1>

        <textarea
          value={englishText}
          onChange={(e) => setEnglishText(e.target.value)}
          placeholder="Type English here..."
          style={{
            width: "100%",
            height: "200px",
            fontSize: "18px",
            padding: "10px",
            borderRadius: "10px",
          }}
        />

        <p>You typed: {englishText}</p>

        <button
          onClick={startListening}
          style={{
            backgroundColor: "pink",
            marginTop: "20px",
            padding: "15px 25px",
            fontSize: "18px",
            cursor: "pointer",
            border: "none",
            borderRadius: "10px",
          }}
        >
          🎤 Speak
        </button>
      </div>

      {/* Right Side */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#ffd6e7",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h1>Tamil</h1>

        <textarea
          value={tamilText}
          onChange={(e) => setTamilText(e.target.value)}
          placeholder="தமிழில் தட்டச்சு செய்யவும்..."
          style={{
            width: "100%",
            height: "200px",
            fontSize: "18px",
            padding: "10px",
            borderRadius: "10px",
          }}
        />

        <p>
  Translation: {
    englishText.toLowerCase().includes("hello")
      ? "வணக்கம்"
      : englishText.toLowerCase().includes("thank")
      ? "நன்றி"
      : englishText.toLowerCase().includes("good morning")
      ? "காலை வணக்கம்"
      : englishText.toLowerCase().includes("how are you") ||
        englishText.toLowerCase().includes("how r u")
      ? "நீங்கள் எப்படி இருக்கிறீர்கள்?"
      : englishText
  }
        </p>
      </div>
    </div>
  );
}

export default App;
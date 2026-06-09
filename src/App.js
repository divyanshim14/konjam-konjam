import { useState } from "react";

function App() {
  const [englishText, setEnglishText] = useState("");
  const [tamilText, setTamilText] = useState("");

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

        <p>
          You typed: {englishText}
        </p>

        <button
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
    englishText.toLowerCase() === "hello"
      ? "வணக்கம்"
      : englishText.toLowerCase() === "thank you"
      ? "நன்றி"
      : englishText.toLowerCase() === "good morning"
      ? "காலை வணக்கம்"
      : englishText
  }
</p>


        <button
          style={{
            marginTop: "20px",
            padding: "15px 25px",
            fontSize: "18px",
            cursor: "pointer",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "#ff8fb1",
          }}
        >
          🎤 பேசு
        </button>
      </div>
    </div>
  );
}

export default App
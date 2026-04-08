import { useState } from "react";

function App() {
  const choices = ["Rock", "Paper", "Scissors"];

  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [winStreak, setWinStreak] = useState(0);
  const [result, setResult] = useState("");

  const getComputerChoice = () => {
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
  };

  const handleClick = (choice) => {
    const compChoice = getComputerChoice();

    setUserChoice(choice);
    setComputerChoice(compChoice);

    if (choice === compChoice) {
      setResult("It's a Draw 🤝");
      setWinStreak(0);
      return;
    }

    const userWins =
      (choice === "Rock" && compChoice === "Scissors") ||
      (choice === "Paper" && compChoice === "Rock") ||
      (choice === "Scissors" && compChoice === "Paper");

    if (userWins) {
      setUserScore((prev) => prev + 1);
      setWinStreak((prev) => prev + 1);
      setResult("You Win! 🎉");
    } else {
      setComputerScore((prev) => prev + 1);
      setWinStreak(0);
      setResult("Computer Wins 😢");
    }
  };

  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setUserScore(0);
    setComputerScore(0);
    setWinStreak(0);
    setResult("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Computer : User</h1>

      <h2>
        {computerChoice || "?"} : {userChoice || "?"}
      </h2>

      <h3>
        Score → Computer: {computerScore} | You: {userScore}
      </h3>

      <h3>🔥 Win Streak: {winStreak}</h3>

      <h2>{result}</h2>

      <div style={{ marginTop: "30px" }}>
        <button onClick={() => handleClick("Rock")} style={btnStyle}>
          🪨 Rock
        </button>

        <button onClick={() => handleClick("Paper")} style={btnStyle}>
          📄 Paper
        </button>

        <button onClick={() => handleClick("Scissors")} style={btnStyle}>
          ✂️ Scissors
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={resetGame} style={resetStyle}>
          🔄 Reset Game
        </button>
      </div>
    </div>
  );
}

const btnStyle = {
  margin: "10px",
  padding: "10px 20px",
  fontSize: "18px",
  cursor: "pointer",
  borderRadius: "8px",
};

const resetStyle = {
  marginTop: "20px",
  padding: "10px 25px",
  fontSize: "16px",
  cursor: "pointer",
  borderRadius: "8px",
  backgroundColor: "#ff4d4d",
  color: "white",
  border: "none",
};

export default App;
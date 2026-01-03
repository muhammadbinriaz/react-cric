import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [userRuns, setuserRuns] = useState(0);
  const [userBalls, setuserBalls] = useState(0);
  const [compRuns, setcompRuns] = useState(0);
  const [compBalls, setcompBalls] = useState(0);
  const [finish, setfinish] = useState(false);
  const [userScoring, setuserScoring] = useState(true);
  const [winner, setwinner] = useState(null);

  function handleUserHit() {
    if (!userScoring || finish || userBalls >= 6) return;
    let userRand = Math.floor(Math.random() * 7);
    setuserRuns((prev) => prev + userRand);
    setuserBalls((prev) => prev + 1);
    console.log(userRand);
  }
  useEffect(() => {
    if (userBalls === 6) {
      setuserScoring(false);
    }
  }, [userBalls]);

  function handleCompHit() {
    if (userScoring || compBalls >= 6) return;
    console.log("comp well!");
    let compRand = Math.floor(Math.random() * 7);
    setcompRuns((prev) => prev + compRand);
    setcompBalls((prev) => prev + 1);
  }

  useEffect(() => {
    if (compBalls === 6 && userBalls === 6) {
      setfinish(true);
      won();
    }
  }, [compBalls, userBalls]);

  function won() {
    if (userRuns > compRuns) {
      setwinner("User Wins");
    } else if (userRuns < compRuns) {
      setwinner("Computer wins!");
    } else {
      setwinner("match Tied!");
    }
  }

  function resetAll() {
    setuserRuns(0);
    setuserBalls(0);
    setcompRuns(0);
    setcompBalls(0);
    setfinish(false);
    setuserScoring(true);
    setwinner(null);
  }

  return (
    <div className="game-container">
      <div className="header">Welcome to cricket game</div>
      <div className="user">
        <h1>User Runs: {userRuns}</h1>
        <button onClick={handleUserHit} disabled={userBalls === 6}>
          Hit
        </button>
        {userBalls === 6 && (
          <div className="txt">Total Score of user :{userRuns}</div>
        )}
      </div>
      <div className="computer">
        <h1>Computer Runs : {compRuns}</h1>
        <button onClick={handleCompHit} disabled={compBalls === 6}>
          Hit
        </button>
        {compBalls === 6 && (
          <div className="txt">Total Score of Computer :{compRuns}</div>
        )}
      </div>
      {finish && (
        <div
          className="txt"
          style={
            userRuns > compRuns
              ? { backgroundColor: "green" }
              : userRuns == compRuns
              ? { backgroundColor: "yellow" }
              : { backgroundColor: "red" }
          }
        >
          winnner : {winner}
        </div>
      )}
      <div className="reset">
        <button className="reset-btn" onClick={resetAll}>
          reset
        </button>
      </div>
    </div>
  );
};

export default App;

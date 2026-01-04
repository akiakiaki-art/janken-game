"use client";

import { useState, useCallback } from "react";

type Hand = "グー" | "チョキ" | "パー";
type Result = "勝ち" | "負け" | "あいこ" | "";

const hands: Hand[] = ["グー", "チョキ", "パー"];

export default function Home() {
  const [myHand, setMyHand] = useState<Hand | null>(null);
  const [computerHand, setComputerHand] = useState<Hand | null>(null);
  const [result, setResult] = useState<Result>("");

  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);

  const playGame = useCallback((playerChoice: Hand) => {
    setMyHand(playerChoice);

    const computerChoice = hands[Math.floor(Math.random() * hands.length)];
    setComputerHand(computerChoice);

    let gameResult: Result = "";
    if (playerChoice === computerChoice) {
      gameResult = "あいこ";
      setDraws(d => d + 1);
    } else if (
      (playerChoice === "グー" && computerChoice === "チョキ") ||
      (playerChoice === "チョキ" && computerChoice === "パー") ||
      (playerChoice === "パー" && computerChoice === "グー")
    ) {
      gameResult = "勝ち";
      setWins(w => w + 1);
    } else {
      gameResult = "負け";
      setLosses(l => l + 1);
    }
    setResult(gameResult);
  }, []);

  const resetGame = useCallback(() => {
    setMyHand(null);
    setComputerHand(null);
    setResult("");
    setWins(0);
    setLosses(0);
    setDraws(0);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-5xl font-extrabold text-blue-700 mb-8 drop-shadow-lg">
        じゃんけんゲーム
      </h1>

      <div className="flex space-x-6 mb-10">
        {hands.map((hand) => (
          <button
            key={hand}
            onClick={() => playGame(hand)}
            className="px-8 py-4 text-3xl font-bold rounded-full shadow-xl transition-all duration-300 transform hover:scale-105
                       bg-white text-gray-800 border-4 border-blue-500 hover:bg-blue-500 hover:text-white
                       focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            {hand}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-700">対戦成績</h2>
        <div className="flex justify-around text-2xl font-semibold">
          <p className="text-green-600">勝ち: {wins}</p>
          <p className="text-red-600">負け: {losses}</p>
          <p className="text-yellow-600">あいこ: {draws}</p>
        </div>
      </div>

      {myHand && computerHand && (
        <div className="text-3xl font-semibold mb-6 space-y-3 text-gray-800">
          <p>
            自分の手: <span className="text-blue-600">{myHand}</span>
          </p>
          <p>
            相手の手: <span className="text-red-600">{computerHand}</span>
          </p>
        </div>
      )}

      {result && (
        <p
          className={`text-6xl font-black mb-8 ${
            result === "勝ち"
              ? "text-green-600"
              : result === "負け"
              ? "text-red-600"
              : "text-yellow-600"
          } animate-bounce`}
        >
          {result}！
        </p>
      )}
      
      <button
        onClick={resetGame}
        className="px-6 py-3 text-xl font-semibold rounded-lg shadow-md transition-colors duration-300
                   bg-gray-500 text-white hover:bg-gray-700
                   focus:outline-none focus:ring-4 focus:ring-gray-400"
      >
        リセット
      </button>

    </div>
  );
}

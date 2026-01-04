"use client";

import { useState } from "react";

type Hand = "グー" | "チョキ" | "パー";
type Result = "勝ち" | "負け" | "あいこ" | "";

const hands: Hand[] = ["グー", "チョキ", "パー"];

export default function Home() {
  const [myHand, setMyHand] = useState<Hand | null>(null);
  const [computerHand, setComputerHand] = useState<Hand | null>(null);
  const [result, setResult] = useState<Result>("");

  const playGame = (playerChoice: Hand) => {
    setMyHand(playerChoice);

    const computerChoice = hands[Math.floor(Math.random() * hands.length)];
    setComputerHand(computerChoice);

    let gameResult: Result = "";
    if (playerChoice === computerChoice) {
      gameResult = "あいこ";
    } else if (
      (playerChoice === "グー" && computerChoice === "チョキ") ||
      (playerChoice === "チョキ" && computerChoice === "パー") ||
      (playerChoice === "パー" && computerChoice === "グー")
    ) {
      gameResult = "勝ち";
    } else {
      gameResult = "負け";
    }
    setResult(gameResult);
  };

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
          className={`text-6xl font-black ${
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
    </div>
  );
}

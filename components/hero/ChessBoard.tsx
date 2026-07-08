"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

const files = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;
const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"] as const;

type PieceColor = "white" | "black";

type Piece = {
  id: string;
  color: PieceColor;
  square: string;
  symbol: string;
};

type Move = {
  captureId?: string;
  from: string;
  pieceId: string;
  san: string;
  to: string;
};

const initialPieces: Piece[] = [
  { id: "br-a8", color: "black", square: "a8", symbol: "\u265c" },
  { id: "bn-b8", color: "black", square: "b8", symbol: "\u265e" },
  { id: "bb-c8", color: "black", square: "c8", symbol: "\u265d" },
  { id: "bq-d8", color: "black", square: "d8", symbol: "\u265b" },
  { id: "bk-e8", color: "black", square: "e8", symbol: "\u265a" },
  { id: "bb-f8", color: "black", square: "f8", symbol: "\u265d" },
  { id: "bn-g8", color: "black", square: "g8", symbol: "\u265e" },
  { id: "br-h8", color: "black", square: "h8", symbol: "\u265c" },
  { id: "bp-a7", color: "black", square: "a7", symbol: "\u265f" },
  { id: "bp-b7", color: "black", square: "b7", symbol: "\u265f" },
  { id: "bp-c7", color: "black", square: "c7", symbol: "\u265f" },
  { id: "bp-d7", color: "black", square: "d7", symbol: "\u265f" },
  { id: "bp-e7", color: "black", square: "e7", symbol: "\u265f" },
  { id: "bp-f7", color: "black", square: "f7", symbol: "\u265f" },
  { id: "bp-g7", color: "black", square: "g7", symbol: "\u265f" },
  { id: "bp-h7", color: "black", square: "h7", symbol: "\u265f" },
  { id: "wr-a1", color: "white", square: "a1", symbol: "\u2656" },
  { id: "wn-b1", color: "white", square: "b1", symbol: "\u2658" },
  { id: "wb-c1", color: "white", square: "c1", symbol: "\u2657" },
  { id: "wq-d1", color: "white", square: "d1", symbol: "\u2655" },
  { id: "wk-e1", color: "white", square: "e1", symbol: "\u2654" },
  { id: "wb-f1", color: "white", square: "f1", symbol: "\u2657" },
  { id: "wn-g1", color: "white", square: "g1", symbol: "\u2658" },
  { id: "wr-h1", color: "white", square: "h1", symbol: "\u2656" },
  { id: "wp-a2", color: "white", square: "a2", symbol: "\u2659" },
  { id: "wp-b2", color: "white", square: "b2", symbol: "\u2659" },
  { id: "wp-c2", color: "white", square: "c2", symbol: "\u2659" },
  { id: "wp-d2", color: "white", square: "d2", symbol: "\u2659" },
  { id: "wp-e2", color: "white", square: "e2", symbol: "\u2659" },
  { id: "wp-f2", color: "white", square: "f2", symbol: "\u2659" },
  { id: "wp-g2", color: "white", square: "g2", symbol: "\u2659" },
  { id: "wp-h2", color: "white", square: "h2", symbol: "\u2659" },
];

const autoplayMoves: Move[] = [
  { pieceId: "wp-e2", from: "e2", to: "e4", san: "1. e4" },
  { pieceId: "bp-e7", from: "e7", to: "e5", san: "... e5" },
  { pieceId: "wn-g1", from: "g1", to: "f3", san: "2. Nf3" },
  { pieceId: "bn-b8", from: "b8", to: "c6", san: "... Nc6" },
  { pieceId: "wb-f1", from: "f1", to: "c4", san: "3. Bc4" },
  { pieceId: "bb-f8", from: "f8", to: "c5", san: "... Bc5" },
  { pieceId: "wp-b2", from: "b2", to: "b3", san: "4. b3" },
  { pieceId: "bn-g8", from: "g8", to: "f6", san: "... Nf6" },
  { pieceId: "wp-d2", from: "d2", to: "d3", san: "5. d3" },
  { pieceId: "bp-d7", from: "d7", to: "d6", san: "... d6" },
  { pieceId: "wb-c1", from: "c1", to: "g5", san: "6. Bg5" },
  { pieceId: "bb-c8", from: "c8", to: "g4", san: "... Bg4" },
];

function squareToPosition(square: string) {
  const file = files.indexOf(square[0] as (typeof files)[number]);
  const rank = ranks.indexOf(square[1] as (typeof ranks)[number]);

  return { file, rank };
}

export function ChessBoard() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % (autoplayMoves.length + 1));
    }, 1150);

    return () => window.clearInterval(timer);
  }, []);

  const boardState = useMemo(() => {
    const positions = new Map(initialPieces.map((piece) => [piece.id, piece.square]));
    const captured = new Set<string>();

    autoplayMoves.slice(0, step).forEach((move) => {
      positions.set(move.pieceId, move.to);
      if (move.captureId) {
        captured.add(move.captureId);
      }
    });

    return { captured, positions };
  }, [step]);

  const latestMove = step > 0 ? autoplayMoves[step - 1] : autoplayMoves[0];

  return (
    <article className="game-card">
      <div className="board-wrap">
        <div
          className={["board", step === 0 ? "board--resetting" : ""]
            .filter(Boolean)
            .join(" ")}
          role="img"
          aria-label="Animated chess board autoplaying opening moves from Anderssen versus Dufresne, 1852"
        >
          {ranks.map((rank, rankIndex) =>
            files.map((file, fileIndex) => {
              const key = `${file}${rank}`;
              const isDark = (rankIndex + fileIndex) % 2 === 1;
              const isHighlighted =
                key === latestMove.from || key === latestMove.to;

              return (
                <div
                  className={[
                    "square",
                    isDark ? "square--dark" : "square--light",
                    isHighlighted ? "square--highlight" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  key={key}
                >
                  {fileIndex === 0 ? <span className="rank">{rank}</span> : null}
                  {rankIndex === ranks.length - 1 ? (
                    <span className="file">{file}</span>
                  ) : null}
                </div>
              );
            }),
          )}

          <div className="piece-layer" aria-hidden="true">
            {initialPieces
              .filter((piece) => !boardState.captured.has(piece.id))
              .map((piece) => {
                const square = boardState.positions.get(piece.id) ?? piece.square;
                const { file, rank } = squareToPosition(square);
                const style = {
                  transform: `translate(${file * 100}%, ${rank * 100}%)`,
                } as CSSProperties;

                return (
                  <span
                    className={`piece-token piece-token--${piece.color}`}
                    key={piece.id}
                    style={style}
                  >
                    {piece.symbol}
                  </span>
                );
              })}
          </div>
        </div>
      </div>

      <div className="game-card__meta">
        <div>
          <p>The Evergreen Game</p>
          <strong>Anderssen vs Dufresne, 1852</strong>
        </div>
        <div className="moves-left" aria-label="4 moves left">
          <strong>4</strong>
          <span>Moves left</span>
        </div>
      </div>

      <div className="autoplay" aria-live="polite">
        <span className="autoplay__icon" aria-hidden="true">
          &#9655;
        </span>
        <span>Autoplay in Progress...</span>
        <span className="sr-only">Current move: {latestMove.san}</span>
      </div>
    </article>
  );
}

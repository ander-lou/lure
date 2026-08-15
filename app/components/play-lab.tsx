"use client";

import { useRef, useState } from "react";

type Piece = {
  id: number;
  x: number;
  y: number;
  startX: number;
  startY: number;
  shape: string;
  color: string;
  rotate: number;
};

const initialPieces: Piece[] = [
  { id: 1, x: 9, y: 20, startX: 9, startY: 20, shape: "arch", color: "coral", rotate: -7 },
  { id: 2, x: 34, y: 52, startX: 34, startY: 52, shape: "block", color: "blue", rotate: 5 },
  { id: 3, x: 60, y: 16, startX: 60, startY: 16, shape: "half", color: "yellow", rotate: 9 },
  { id: 4, x: 75, y: 57, startX: 75, startY: 57, shape: "pill", color: "teal", rotate: -12 },
  { id: 5, x: 48, y: 34, startX: 48, startY: 34, shape: "circle", color: "lilac", rotate: 0 },
];

export function PlayLab() {
  const [pieces, setPieces] = useState(initialPieces);
  const [active, setActive] = useState<number | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  function movePiece(event: React.PointerEvent, id: number) {
    if (!boardRef.current || active !== id) return;
    const rect = boardRef.current.getBoundingClientRect();
    const x = Math.max(2, Math.min(88, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(5, Math.min(78, ((event.clientY - rect.top) / rect.height) * 100));
    setPieces((current) => current.map((piece) => (piece.id === id ? { ...piece, x, y } : piece)));
  }

  return (
    <section className="play-lab section-pad" aria-labelledby="play-title">
      <div className="play-copy">
        <p className="eyebrow">Experimente</p>
        <h2 id="play-title">E se esta peça<br />virasse outra coisa?</h2>
        <p>Arraste, aproxime, invente. Não existe resposta certa — só uma nova pergunta esperando para acontecer.</p>
        <button type="button" onClick={() => setPieces(initialPieces)}>
          Recomeçar <span aria-hidden="true">↺</span>
        </button>
      </div>
      <div className="play-board" ref={boardRef}>
        <span className="board-note">arraste as peças</span>
        <div className="board-ground" />
        {pieces.map((piece) => (
          <button
            type="button"
            className={`toy-piece shape-${piece.shape} color-${piece.color} ${active === piece.id ? "is-active" : ""}`}
            key={piece.id}
            aria-label={`Mover peça ${piece.id}`}
            style={{ left: `${piece.x}%`, top: `${piece.y}%`, transform: `rotate(${piece.rotate}deg)` }}
            onPointerDown={(event) => {
              setActive(piece.id);
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => movePiece(event, piece.id)}
            onPointerUp={() => setActive(null)}
            onPointerCancel={() => setActive(null)}
          />
        ))}
      </div>
    </section>
  );
}

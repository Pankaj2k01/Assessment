import Image from "next/image";
import { ChessBoard } from "./ChessBoard";
import { Logo } from "./Logo";

export function Hero() {
  return (
    <section className="hero-shell" id="hero-section" aria-labelledby="hero-title">
      <DecorativePiece className="ambient-piece--knight" codePoint="265e" />
      <DecorativePiece className="ambient-piece--bishop" codePoint="265d" />
      <DecorativePiece className="ambient-piece--rook" codePoint="265c" />

      <div className="hero">
        <div className="hero__content">
          <Logo />

          <div className="hero__copy">
            <h1 id="hero-title">
              Build the Future of <span>Online Chess</span>
            </h1>
            <p className="hero__eyebrow">
              Making the Best Move on the Way to the Top
            </p>
            <p className="hero__lead">
              A complete chess platform to play, learn, compete, and grow - built
              to become the world&apos;s #1 destination for chess.
            </p>
          </div>

          <div className="hero__actions" aria-label="Primary actions">
            <a className="hero__cta" href="#interactive-demo">
              <Image
                src="https://www.xlchess.com/play%20icon.png"
                alt=""
                width={34}
                height={34}
                unoptimized
                priority
              />
              <span>Play</span>
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-label="Evergreen game chess position">
          <ChessBoard />
        </div>
      </div>
    </section>
  );
}

function DecorativePiece({
  className,
  codePoint,
}: {
  className: string;
  codePoint: string;
}) {
  return (
    <span className={`ambient-piece ${className}`} aria-hidden="true">
      {String.fromCodePoint(Number.parseInt(codePoint, 16))}
    </span>
  );
}

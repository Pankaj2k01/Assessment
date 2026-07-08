import Image from "next/image";

export function Logo() {
  return (
    <a className="logo" href="#hero-section" aria-label="XLChess home">
      <Image
        src="https://www.xlchess.com/final%20logo.png"
        alt="XLChess"
        width={156}
        height={144}
        unoptimized
        priority
      />
    </a>
  );
}

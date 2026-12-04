export function HeartIcon({ shaking }: { shaking: boolean }) {
  return (
    <div
      className={`flex items-center justify-center ${shaking ? "heart-shake" : ""}`}
      aria-hidden="true"
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 32 29"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: "drop-shadow(0 4px 10px rgba(181, 48, 74, 0.35))" }}
      >
        <path
          d="M16 28.2C15.6 28.2 15.2 28.06 14.9 27.8C10.3 23.9 6.3 20.2 3.5 16.4C1.4 13.5 0.4 10.8 0.4 8.1C0.4 3.6 3.9 0 8.3 0C11 0 13.5 1.4 16 4C18.5 1.4 21 0 23.7 0C28.1 0 31.6 3.6 31.6 8.1C31.6 10.8 30.6 13.5 28.5 16.4C25.7 20.2 21.7 23.9 17.1 27.8C16.8 28.06 16.4 28.2 16 28.2Z"
          fill="#c23b58"
        />
      </svg>
    </div>
  );
}

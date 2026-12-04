interface KeypadProps {
  filledCount: number;
  disabled: boolean;
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onClear: () => void;
}

interface KeypadKey {
  label: string;
  value: "digit" | "clear" | "backspace";
  digit?: string;
}

const PASSCODE_LENGTH = 6;

const KEYS: KeypadKey[] = [
  { label: "1", value: "digit", digit: "1" },
  { label: "2", value: "digit", digit: "2" },
  { label: "3", value: "digit", digit: "3" },
  { label: "4", value: "digit", digit: "4" },
  { label: "5", value: "digit", digit: "5" },
  { label: "6", value: "digit", digit: "6" },
  { label: "7", value: "digit", digit: "7" },
  { label: "8", value: "digit", digit: "8" },
  { label: "9", value: "digit", digit: "9" },
  { label: "C", value: "clear" },
  { label: "0", value: "digit", digit: "0" },
  { label: "⌫", value: "backspace" },
];

export function Keypad({
  filledCount,
  disabled,
  onDigit,
  onBackspace,
  onClear,
}: KeypadProps) {
  return (
    <div className="flex flex-col items-center gap-8">
      <div
        className="flex items-center gap-3"
        aria-label="passcode entry progress"
      >
        {Array.from({ length: PASSCODE_LENGTH }).map((_, index) => (
          <span
            key={index}
            className="h-3 w-3 rounded-full border transition-colors duration-150"
            style={{
              borderColor: "#b5304a",
              backgroundColor:
                index < filledCount ? "#b5304a" : "transparent",
            }}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {KEYS.map((key, index) => {
          const isDigit = key.value === "digit";
          return (
            <button
              key={index}
              type="button"
              disabled={disabled}
              onClick={() => {
                if (key.value === "digit" && key.digit !== undefined) {
                  onDigit(key.digit);
                } else if (key.value === "clear") {
                  onClear();
                } else if (key.value === "backspace") {
                  onBackspace();
                }
              }}
              className="flex h-16 w-16 select-none items-center justify-center rounded-full text-xl font-medium transition-all duration-150 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                backgroundColor: isDigit
                  ? "rgba(255,255,255,0.75)"
                  : "rgba(181,48,74,0.12)",
                color: isDigit ? "#5a3a3a" : "#b5304a",
                boxShadow: "0 2px 8px rgba(90, 58, 58, 0.12)",
              }}
              aria-label={
                key.value === "backspace"
                  ? "Backspace"
                  : key.value === "clear"
                    ? "Clear"
                    : key.label
              }
            >
              {key.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

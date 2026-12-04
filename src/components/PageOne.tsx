import { useRef, useState } from "react";
import { HeartIcon } from "./HeartIcon";
import { Keypad } from "./Keypad";

const CORRECT_PASSCODE = "000000";
const PASSCODE_LENGTH = 6;
const SHAKE_RESET_MS = 600;

export function PageOne({
  onUnlock,
  onPasscodeMatched,
}: {
  onUnlock: () => void;
  onPasscodeMatched?: () => void;
}) {
  const [passcode, setPasscode] = useState("");
  const [shaking, setShaking] = useState(false);
  const [locked, setLocked] = useState(false);
  const timerRef = useRef<number | null>(null);

  const triggerWrongPasscode = () => {
    setShaking(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setShaking(false);
      setPasscode("");
      setLocked(false);
    }, SHAKE_RESET_MS);
  };

  const handleDigit = (digit: string) => {
    if (locked || passcode.length >= PASSCODE_LENGTH) return;
    const next = passcode + digit;
    setPasscode(next);
    if (next.length === PASSCODE_LENGTH) {
      setLocked(true);
      if (next === CORRECT_PASSCODE) {
        onPasscodeMatched?.();
        window.setTimeout(() => {
          onUnlock();
        }, 200);
      } else {
        triggerWrongPasscode();
      }
    }
  };

  const handleBackspace = () => {
    if (!locked) {
      setPasscode((prev) => prev.slice(0, -1));
    }
  };

  const handleClear = () => {
    if (!locked) {
      setPasscode("");
    }
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ backgroundColor: "#faf0e6" }}
    >
      <div className="flex min-h-screen w-full flex-col items-center justify-center gap-10 px-6">
        <HeartIcon shaking={shaking} />
        <Keypad
          filledCount={passcode.length}
          disabled={locked}
          onDigit={handleDigit}
          onBackspace={handleBackspace}
          onClear={handleClear}
        />
      </div>
    </div>
  );
}

import { useCallback, useEffect, useState } from "react";

function App() {
  const [password, setPassword] = useState<string>("");
  const [length, setLength] = useState<number>(12);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(false);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const generatePassword = useCallback(
    function () {
      let charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (includeNumbers) charset += "0123456789";
      if (includeSymbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";
      let password = "";
      for (let i = 0; i < length; i++) {
        let index = Math.floor(Math.random() * charset.length);
        password += charset[index];
      }
      setPassword(password);
    },
    [length, includeNumbers, includeSymbols],
  );

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  function copyToClipboard() {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        {/* Heading */}
        <h1 className="text-xl font-semibold text-gray-800 mb-1">
          Password Generator
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Generate a strong, random password
        </p>

        {/* Password display box */}
        <div className="flex items-center justify-between bg-gray-100 rounded-lg px-4 py-3 mb-6">
          <span className="font-mono text-gray-800 text-lg truncate">
            {password}
          </span>
          {/* Copy button — add onClick to copy `password` to clipboard */}
          <button
            className={`ml-3 shrink-0 transition ${
              copied ? "text-green-600" : "text-gray-500 hover:text-gray-800"
            }`}
            onClick={copyToClipboard}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Length slider */}
        <div className="mb-5">
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Length</label>
            <span className="text-sm text-gray-500">{length}</span>
          </div>
          <input
            type="range"
            min={4}
            max={32}
            className="w-full accent-indigo-600 cursor-pointer"
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div className="space-y-3 mb-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            <span className="text-sm text-gray-700">Include numbers</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
            <span className="text-sm text-gray-700">Include symbols</span>
          </label>
        </div>
        <button
          className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-medium py-2.5 rounded-lg transition"
          onClick={generatePassword}
        >
          Regenerate
        </button>
      </div>
    </div>
  );
}

export default App;

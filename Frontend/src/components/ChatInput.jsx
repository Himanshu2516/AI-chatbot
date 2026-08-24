import { useState } from "react";
import { Send } from "lucide-react";

function ChatInput({
  isDark,
  onSend,
  isLoading,
}) {
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!message.trim() || isLoading) return;

    onSend(message);

    setMessage("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      handleSubmit(e);
    }
  }

  return (
    <div
      className={`shrink-0 border-t p-4 ${
        isDark
          ? "bg-gray-900 border-gray-700"
          : "bg-white border-gray-200"
      }`}
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto"
      >
        <div
          className={`flex items-center gap-3 rounded-xl px-3 py-2 border ${
            isDark
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-300"
          }`}
        >
          <input
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            type="text"
            placeholder="Message AI Assistant..."
            className={`flex-1 outline-none text-sm bg-transparent ${
              isDark
                ? "text-white placeholder-gray-500"
                : "text-gray-800 placeholder-gray-400"
            }`}
          />

          <button
            type="submit"
            disabled={
              isLoading || !message.trim()
            }
            className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center hover:bg-gray-800 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send size={17} />
          </button>
        </div>

        <p
          className={`text-center text-xs mt-2 ${
            isDark
              ? "text-gray-500"
              : "text-gray-400"
          }`}
        >
          AI can make mistakes. Check important information.
        </p>
      </form>
    </div>
  );
}

export default ChatInput;
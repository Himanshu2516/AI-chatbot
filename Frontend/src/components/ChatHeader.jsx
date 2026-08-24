import {
  Menu,
  Sun,
  Moon,
} from "lucide-react";

function ChatHeader({
  onMenuClick,
  isDark,
  onThemeToggle,
}) {
  return (
    <div
      className={`h-16 shrink-0 flex items-center px-4 border-b ${
        isDark
          ? "bg-gray-900 border-gray-700"
          : "bg-white border-gray-200"
      }`}
    >
      <button
        onClick={onMenuClick}
        className={`p-2 rounded-lg mr-3 ${
          isDark
            ? "hover:bg-gray-800"
            : "hover:bg-gray-100"
        }`}
      >
        <Menu size={21} />
      </button>

      <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-sm font-semibold">
        AI
      </div>

      <div className="ml-3">
        <h2 className="text-sm font-semibold">
          AI Assistant
        </h2>

        <p
          className={`text-xs ${
            isDark
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Online
        </p>
      </div>

      <button
        onClick={onThemeToggle}
        className={`ml-auto p-2 rounded-lg ${
          isDark
            ? "hover:bg-gray-800"
            : "hover:bg-gray-100"
        }`}
      >
        {isDark ? (
          <Sun size={20} />
        ) : (
          <Moon size={20} />
        )}
      </button>
    </div>
  );
}

export default ChatHeader;
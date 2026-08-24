function Message({ sender, text, isDark }) {
  const isUser = sender === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] px-4 py-3 text-sm leading-6 whitespace-pre-wrap ${
          isUser
            ? "bg-black text-white rounded-2xl rounded-br-md"
            : isDark
            ? "bg-gray-800 text-gray-200 rounded-2xl rounded-bl-md"
            : "bg-gray-100 text-gray-800 rounded-2xl rounded-bl-md"
        }`}
      >
        {text}
      </div>
    </div>
  );
}

export default Message;
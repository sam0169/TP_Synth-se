type Props = {
  type: "succes" | "erreur";
  message: string;
};

export default function MessageAlert({ type, message }: Props) {
  return (
    <div
      className={`p-3 rounded-lg text-sm mb-4 ${
        type === "succes"
          ? "bg-green-50 text-green-700 border border-green-200"
          : "bg-red-50 text-red-700 border border-red-200"
      }`}
    >
      {type === "succes" ? "✓" : "✗"} {message}
    </div>
  );
}

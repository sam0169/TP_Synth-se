type Props = {
  type: "succes" | "erreur";
  message: string;
};

export default function MessageAlert({ type, message }: Props) {
  return (
    <div
      className={`p-3 rounded-lg text-sm mb-4 ${
        type === "succes"
          ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/40"
          : "bg-rose-500/10 text-rose-300 border border-rose-500/40"
      }`}
    >
      {type === "succes" ? "✓" : "✗"} {message}
    </div>
  );
}

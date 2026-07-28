export default function Card({ title, children }) {
  return (
    <div className="w-full max-w-md mx-auto my-6 p-6 bg-white rounded-xl shadow-lg border border-slate-200/80">
      <h2 className="text-xl font-bold text-slate-800 mb-4">{title}</h2>
      {children}
    </div>
  );
}
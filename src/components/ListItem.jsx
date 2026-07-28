
export default function ListItem({ user }) {
  return (
    <li className="py-2.5 px-3 my-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg transition-all flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 border border-slate-200/60">
      <span className="font-semibold text-slate-700">{user.name}</span>
      <span className="text-xs sm:text-sm text-slate-500">{user.email}</span>
    </li>
  );
}
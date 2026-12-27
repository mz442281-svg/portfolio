import { S } from "../settings";
export default function SocialLinks() {
  const items = [["LinkedIn", S.linkedin], ["GitHub", S.github], ["Instagram", S.instagram], ["Email", S.email && `mailto:${S.email}`], [S.phone, S.phone && `tel:${S.phone}`]].filter(([, u]) => u);
  return (
    <div className="w-full bg-white/5 rounded-2xl p-6 backdrop-blur-xl">
      <h3 className="text-xl font-semibold text-white mb-4">Connect With Me</h3>
      <div className="flex flex-col gap-3">
        {items.map(([t, u]) => <a key={t} href={u} target="_blank" rel="noopener noreferrer" className="p-4 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-indigo-600/30 transition">{t}</a>)}
      </div>
    </div>
  );
}

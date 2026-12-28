import { useState } from "react";
import { supabase } from "../../supabase";
import { S, FIELDS } from "../../settings";
export default function Settings() {
  const [v, setV] = useState({ ...S });
  const [msg, setMsg] = useState("");
  const cls = "w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white";
  const upload = async (file) => {
    if (!file) return;
    setMsg("Uploading...");
    const path = `profile-${Date.now()}-${file.name.replace(/[^\w.]/g, "")}`;
    const bucket = supabase.storage.from("project-images");
    const { error } = await bucket.upload(path, file);
    if (error) return setMsg(error.message);
    setV((o) => ({ ...o, photo: bucket.getPublicUrl(path).data.publicUrl }));
    setMsg("Photo uploaded. Press Save.");
  };
  const save = async () => {
    const { error } = await supabase.from("site_settings").upsert({ id: 1, data: v });
    setMsg(error ? error.message : "Saved. Refresh the site to see it.");
  };
  return (
    <div className="max-w-xl space-y-4 text-white">
      <h2 className="text-2xl font-bold">My info</h2>
      <label className="block">Photo<input type="file" accept="image/*" className={cls} onChange={(e) => upload(e.target.files[0])} /></label>
      {FIELDS.map(([k, label, big]) => {
        const Tag = big ? "textarea" : "input";
        return <label key={k} className="block">{label}<Tag className={cls} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} /></label>;
      })}
      <button onClick={save} className="px-6 py-3 rounded-lg bg-indigo-600">Save</button>
      <p>{msg}</p>
    </div>
  );
}

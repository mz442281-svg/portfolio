import { supabase } from "./supabase";
export const FIELDS = [["name","Name"],["role","Specialty"],["words","Typing lines (one per line)",1],["intro","Short intro",1],["about","About you",1],["quote","Favourite quote"],["tools","Skills (one per line)",1],["since","Start date (YYYY-MM-DD)"],["github","GitHub link"],["linkedin","LinkedIn link"],["instagram","Instagram link"],["email","Email"],["phone","Phone"],["cv","CV link"]];
export const S = { name: "Your Name", role: "Your Specialty", words: "Your Specialty", intro: "", about: "", quote: "", tools: "", since: "", github: "", linkedin: "", instagram: "", email: "", phone: "", cv: "", photo: "" };
export const list = (v) => v.split("\n").map((x) => x.trim()).filter(Boolean);
export async function loadSettings() {
  const { data, error } = await supabase.from("site_settings").select("data").eq("id", 1).maybeSingle();
  if (error) console.error("Settings:", error.message);
  Object.entries(data?.data || {}).forEach(([k, v]) => { if (v) S[k] = v; });
}

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Trash2, Pencil, Plus, X } from "lucide-react";

interface Vacancy {
  id: string;
  country: string;
  title: string;
  location: string;
  type: string;
  category: string;
  salary: string;
  positions: number;
  description: string;
  requirements: string[];
  active: boolean;
}

const empty: Omit<Vacancy, "id"> = {
  country: "", title: "", location: "", type: "Full-time",
  category: "Skilled", salary: "", positions: 1,
  description: "", requirements: [], active: true,
};

const AdminVacancies = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Vacancy | null>(null);
  const [form, setForm] = useState(empty);
  const [reqInput, setReqInput] = useState("");

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate("/auth"); return; }
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id);
      if (!roles?.some((r: any) => r.role === "admin")) {
        toast({ title: "Forbidden", description: "Admin access required", variant: "destructive" });
        navigate("/");
        return;
      }
      load();
    })();
  }, [navigate]);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("job_vacancies").select("*").order("country");
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else setItems((data || []) as Vacancy[]);
    setLoading(false);
  };

  const startEdit = (v: Vacancy) => {
    setEditing(v);
    setForm(v);
  };
  const startNew = () => {
    setEditing({ id: "", ...empty } as Vacancy);
    setForm(empty);
  };
  const cancel = () => { setEditing(null); setForm(empty); setReqInput(""); };

  const save = async () => {
    if (!form.country || !form.title) {
      toast({ title: "Missing fields", description: "Country and title required", variant: "destructive" });
      return;
    }
    const payload = { ...form, positions: Number(form.positions) || 1 };
    let error;
    if (editing && editing.id) {
      ({ error } = await supabase.from("job_vacancies").update(payload).eq("id", editing.id));
    } else {
      ({ error } = await supabase.from("job_vacancies").insert(payload));
    }
    if (error) toast({ title: "Save failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Saved" }); cancel(); load(); }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this vacancy?")) return;
    const { error } = await supabase.from("job_vacancies").delete().eq("id", id);
    if (error) toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Deleted" }); load(); }
  };

  const addReq = () => {
    if (!reqInput.trim()) return;
    setForm({ ...form, requirements: [...form.requirements, reqInput.trim()] });
    setReqInput("");
  };

  return (
    <div className="pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Manage Vacancies</h1>
        <Button onClick={startNew}><Plus className="h-4 w-4 mr-2" /> New Vacancy</Button>
      </div>

      {editing && (
        <div className="glassmorphism p-6 mb-8 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl text-white font-semibold">{editing.id ? "Edit" : "New"} Vacancy</h2>
            <Button variant="ghost" size="icon" onClick={cancel}><X className="h-4 w-4" /></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
            <Input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <Input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            <Input placeholder="Type (e.g. Full-time)" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
            <Input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <Input placeholder="Salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
            <Input type="number" placeholder="Positions" value={form.positions} onChange={(e) => setForm({ ...form, positions: parseInt(e.target.value) || 1 })} />
            <label className="flex items-center text-white space-x-2">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
              <span>Active</span>
            </label>
          </div>
          <Textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div>
            <div className="flex gap-2">
              <Input placeholder="Add requirement" value={reqInput} onChange={(e) => setReqInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addReq())} />
              <Button onClick={addReq} type="button">Add</Button>
            </div>
            <ul className="mt-2 space-y-1">
              {form.requirements.map((r, i) => (
                <li key={i} className="text-gray-300 flex justify-between items-center bg-psyco-black-light rounded px-3 py-1">
                  {r}
                  <button onClick={() => setForm({ ...form, requirements: form.requirements.filter((_, idx) => idx !== i) })}>
                    <X className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <Button onClick={save}>Save</Button>
        </div>
      )}

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : (
        <div className="space-y-3">
          {items.map((v) => (
            <div key={v.id} className="glassmorphism p-4 flex justify-between items-center">
              <div>
                <div className="text-white font-medium">{v.title} <span className="text-sm text-gray-400">— {v.country}</span></div>
                <div className="text-sm text-gray-400">{v.location} · {v.positions} positions {v.active ? "" : "· (inactive)"}</div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => startEdit(v)}><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => remove(v.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminVacancies;

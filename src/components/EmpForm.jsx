import { useState } from "react";
import { addEmp } from "../api";

export default function EmpForm({ onNotify }) {
  const [eName, setEName] = useState("");
  const [salary, setSalary] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { eName: eName.trim(), salary: parseFloat(salary) };
      const res = await addEmp(payload);
      onNotify?.({ type: "success", message: res || "Emp added successfully" });
      setEName("");
      setSalary("");
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || "Failed to add";
      onNotify?.({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div id="add" className="card p-6">
      <h2 className="text-xl font-semibold mb-4">Add Employee</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label" htmlFor="name">Name</label>
          <input id="name" className="input" placeholder="e.g. Alice" value={eName} onChange={(e)=>setEName(e.target.value)} required />
        </div>
        <div>
          <label className="label" htmlFor="salary">Salary</label>
          <input id="salary" className="input" type="number" min="10000" step="0.01" placeholder="e.g. 15000" value={salary} onChange={(e)=>setSalary(e.target.value)} required />
          <p className="text-xs text-slate-500 mt-1">Minimum 10000.00</p>
        </div>
        <button className="btn-primary w-full" disabled={loading}>
          {loading ? "Adding..." : "Add Employee"}
        </button>
      </form>
    </div>
  );
}
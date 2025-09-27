import { useState } from "react";
import { getEmp, updateEmp, deleteEmp } from "../api";

export default function EmpFinder({ onNotify }) {
  const [empId, setEmpId] = useState("");
  const [emp, setEmp] = useState(null);
  const [busy, setBusy] = useState(false);

  async function find() {
    if (!empId) return;
    setBusy(true);
    try {
      const data = await getEmp(empId);
      console.log('Found employee data:', data);
      console.log('Employee ID from backend:', data.empId, 'Type:', typeof data.empId);
      
      // Ensure the empId is properly set
      if (!data.empId) {
        onNotify?.({ type: "error", message: "Employee data missing ID field" });
        return;
      }
      
      setEmp(data);
      onNotify?.({ type: "success", message: `Loaded employee #${empId}` });
    } catch (err) {
      setEmp(null);
      const msg = err?.response?.data?.message || err?.message || "Not found";
      onNotify?.({ type: "error", message: msg });
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    setBusy(true);
    try {
      // Ensure we have a valid ID - if empId is not a valid number, use the string version
      let empId = emp.empId;
      if (typeof empId === 'string' && !isNaN(parseInt(empId))) {
        empId = parseInt(empId);
      }
      
      // Validate that we have a valid ID
      if (!empId || empId === 'NaN' || empId === 'undefined') {
        onNotify?.({ type: "error", message: "Invalid employee ID - please find the employee again" });
        return;
      }
      
      console.log('Updating employee with ID:', empId, 'Type:', typeof empId);
      const body = { eName: emp.eName, salary: parseFloat(emp.salary) };
      const res = await updateEmp(empId, body);
      onNotify?.({ type: "success", message: res || "Updated successfully" });
    } catch (err) {
      console.error('Update error:', err);
      const msg = err?.response?.data?.message || err?.message || "Update failed - Check if backend is running on port 8080";
      onNotify?.({ type: "error", message: msg });
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!confirm("Delete this employee?")) return;
    setBusy(true);
    try {
      // Ensure we have a valid ID - if empId is not a valid number, use the string version
      let empId = emp.empId;
      if (typeof empId === 'string' && !isNaN(parseInt(empId))) {
        empId = parseInt(empId);
      }
      
      // Validate that we have a valid ID
      if (!empId || empId === 'NaN' || empId === 'undefined') {
        onNotify?.({ type: "error", message: "Invalid employee ID - please find the employee again" });
        return;
      }
      
      console.log('Deleting employee with ID:', empId, 'Type:', typeof empId);
      const res = await deleteEmp(empId);
      onNotify?.({ type: "success", message: res || "Deleted successfully" });
      setEmp(null);
    } catch (err) {
      console.error('Delete error:', err);
      const msg = err?.response?.data?.message || err?.message || "Delete failed - Check if backend is running on port 8080";
      onNotify?.({ type: "error", message: msg });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div id="find" className="card p-6">
      <h2 className="text-xl font-semibold mb-4">Find / Edit Employee</h2>

      <div className="flex gap-2">
        <input className="input" placeholder="Enter employee ID" value={empId} onChange={(e)=>setEmpId(e.target.value)} />
        <button className="btn-ghost" onClick={find} disabled={busy || !empId}>Find</button>
      </div>

      {emp && (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">ID</label>
              <input className="input" value={emp.empId} disabled />
            </div>
            <div>
              <label className="label">Name</label>
              <input className="input" value={emp.eName} onChange={(e)=>setEmp({ ...emp, eName: e.target.value })} />
            </div>
            <div>
              <label className="label">Salary</label>
              <input className="input" type="number" min="10000" step="0.01" value={emp.salary} onChange={(e)=>setEmp({ ...emp, salary: parseFloat(e.target.value) })} />
            </div>
          </div>

          <div className="flex gap-2">
            <button className="btn-primary" onClick={save} disabled={busy}>Save Changes</button>
            <button className="btn-ghost" onClick={remove} disabled={busy}>Delete</button>
          </div>
        </div>
      )}

      {!emp && (
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          Search an employee by ID to view, update, or delete.
        </p>
      )}
    </div>
  );
}
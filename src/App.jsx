import { useState } from "react";
import Hero from "./components/Hero.jsx";
import EmpForm from "./components/EmpForm.jsx";
import EmpFinder from "./components/EmpFinder.jsx";
import Toast from "./components/Toast.jsx";

export default function App() {
  const [toast, setToast] = useState(null);

  return (
    <div className="min-h-screen font-display">
      <Hero />
      <main className="mx-auto max-w-6xl px-4 pb-24">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <EmpForm onNotify={setToast} />
          <EmpFinder onNotify={setToast} />
        </section>
      </main>

      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
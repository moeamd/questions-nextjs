export const QAForm = ({ onSave }: { onSave: (q: string, a: string) => void }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const q = (form.elements.namedItem("question") as HTMLInputElement).value;
    const a = (form.elements.namedItem("answer") as HTMLTextAreaElement).value;
    
    if (q && a) {
      onSave(q, a);
      form.reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div>
        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">New Question</label>
        <input name="question" required className="w-full mt-2 py-3 bg-transparent border-b border-slate-200 dark:border-slate-800 focus:border-indigo-500 outline-none text-lg" />
      </div>
      <div>
        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Detailed Answer</label>
        <textarea name="answer" required className="w-full mt-2 py-3 bg-transparent border-b border-slate-200 dark:border-slate-800 focus:border-indigo-500 outline-none text-lg h-20" />
      </div>
      <button className="self-start px-10 py-3 bg-slate-900 dark:bg-white dark:text-black text-white rounded-full font-medium">Save Entry</button>
    </form>
  );
};

export default QAForm;
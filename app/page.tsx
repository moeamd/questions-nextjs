"use client";
import { useState } from "react";
import QAForm from "@/components/QAForm";
import QAItem from "@/components/QAItem";
import EditModal from "@/components/EditModal";


export type Question = {
  id: string;
  question: string;
  answer: string;
};

export default function Home() {
  const [questions, setQuestions] = useState<Question[]>([
    { id: "1", question: "What is Next.js?", answer: "A React framework for production." },
  ]);
  
  const [editingItem, setEditingItem] = useState<Question | null>(null);

  // --- Logic Functions ---
  const addQuestion = (q: string, a: string) => {
    const newEntry = { id: Date.now().toString(), question: q, answer: a };
    setQuestions([newEntry, ...questions]);
  };

  const deleteQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (updatedItem: Question) => {
    setQuestions(questions.map((q) => (q.id === updatedItem.id ? updatedItem : q)));
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen py-20 px-6 max-w-3xl mx-auto">
      <header className="mb-16">
        <h1 className="text-3xl font-serif font-medium">Knowledge Base</h1>
      </header>

      <main className="space-y-20">
        <QAForm onSave={addQuestion} />
        
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Archive</h2>
          {questions.map((q) => (
            <QAItem 
              key={q.id} 
              item={q} 
              onDelete={deleteQuestion} 
              onEdit={() => setEditingItem(q)} 
            />
          ))}
        </div>
      </main>

      {/* Modal only appears when editingItem is not null */}
      {editingItem && (
        <EditModal 
          item={editingItem} 
          onClose={() => setEditingItem(null)} 
          onUpdate={updateQuestion} 
        />
      )}
    </div>
  );
}
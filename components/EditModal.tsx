"use client";
import { useState } from "react";
import { Question } from "../app/page";

interface Props {
  item: Question;
  onClose: () => void;
  onUpdate: (updated: Question) => void;
}

export default function EditModal({ item, onClose, onUpdate }: Props) {
  const [question, setQuestion] = useState(item.question);
  const [answer, setAnswer] = useState(item.answer);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
        <h2 className="text-xl font-bold mb-6">Edit Entry</h2>
        
        <div className="space-y-6">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full py-2 bg-transparent border-b border-slate-200 focus:border-indigo-500 outline-none text-lg"
          />
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full py-2 bg-transparent border-b border-slate-200 focus:border-indigo-500 outline-none h-32 resize-none"
          />
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <button onClick={onClose} className="text-slate-500 font-medium hover:text-slate-800">Cancel</button>
          <button 
            onClick={() => onUpdate({ ...item, question, answer })}
            className="bg-indigo-600 text-white px-6 py-2 rounded-full font-medium shadow-md hover:bg-indigo-700 transition-all"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
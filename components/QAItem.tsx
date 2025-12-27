import { Question } from "../app/page";

const QAItem = ({ item, onDelete, onEdit }: { item: Question; onDelete: (id: string) => void; onEdit: () => void }) => {
  return (
    <div className="group py-8 border-b border-slate-100 dark:border-slate-900 flex justify-between items-start transition-all hover:translate-x-1">
      <div className="max-w-xl">
        <h3 className="text-xl font-semibold mb-2">{item.question}</h3>
        <p className="text-slate-500 leading-relaxed">{item.answer}</p>
      </div>
      <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity pt-1">
        <button onClick={onEdit} className="text-sm font-bold text-indigo-500 hover:text-indigo-700">Edit</button>
        <button onClick={() => onDelete(item.id)} className="text-sm font-bold text-red-400 hover:text-red-600">Delete</button>
      </div>
    </div>
  );
};

export default QAItem;
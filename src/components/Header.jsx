import { CheckCircle2 } from 'lucide-react';

export default function Header({ tasks }) {
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;

  return (
    <header className="app-header">
      <h1 className="app-title">
        <CheckCircle2 size={32} className="text-accent" />
        <span className="text-gradient">Shopping  List</span>
      </h1>
      <div className="task-stats">
        {completedTasks} / {totalTasks} Completed
      </div>
    </header>
  );
}

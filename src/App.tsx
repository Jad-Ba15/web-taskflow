import React, { useMemo, useCallback } from 'react';
import { Task, FilterType } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';

const generateId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

const App: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('task-tracker-tasks', []);
  const [filter, setFilter] = useLocalStorage<FilterType>('task-tracker-filter', 'all');

  const addTask = useCallback((text: string) => {
    const newTask: Task = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, [setTasks]);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, [setTasks]);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, [setTasks]);

  const editTask = useCallback((id: string, newText: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  }, [setTasks]);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  }, [setTasks]);

  const filteredTasks = useMemo(() => {
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    if (filter === 'incomplete') return tasks.filter((t) => !t.completed);
    return tasks;
  }, [tasks, filter]);

  const counts = useMemo(() => ({
    all: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    incomplete: tasks.filter((t) => !t.completed).length,
  }), [tasks]);

  const completedPercent = tasks.length > 0 ? Math.round((counts.completed / tasks.length) * 100) : 0;

  return (
    <div className="app">
      <div className="app-bg" aria-hidden="true" />

      <main className="container">
        <header className="header">
          <div className="header-top">
            <h1 className="app-title">
              <span className="title-accent">Task</span>
              <span className="title-main"> Tracker</span>
            </h1>
            <p className="app-subtitle">Stay organised, stay ahead.</p>
          </div>

          {tasks.length > 0 && (
            <div className="progress-wrap">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${completedPercent}%` }}
                />
              </div>
              <span className="progress-label">{completedPercent}% complete</span>
            </div>
          )}
        </header>

        <TaskInput onAdd={addTask} />

        <FilterBar filter={filter} onFilter={setFilter} counts={counts} />

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
          filterLabel={filter}
        />

        {counts.completed > 0 && (
          <div className="footer-actions">
            <button className="btn-clear" onClick={clearCompleted}>
              Clear {counts.completed} completed
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;

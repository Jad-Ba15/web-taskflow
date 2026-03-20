import React, { useState } from 'react';

interface TaskInputProps {
  onAdd: (text: string) => void;
}

const TaskInput: React.FC<TaskInputProps> = ({ onAdd }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue('');
  };

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Add a new task…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={200}
      />
      <button className="btn btn-add" type="submit" disabled={!value.trim()}>
        <span className="btn-icon">+</span>
        <span>Add</span>
      </button>
    </form>
  );
};

export default TaskInput;

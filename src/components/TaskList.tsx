import React from 'react';
import { Task } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  filterLabel: string;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggle, onDelete, onEdit, filterLabel }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          {filterLabel === 'completed' ? '✓' : filterLabel === 'incomplete' ? '○' : '✦'}
        </div>
        <p className="empty-text">
          {filterLabel === 'completed'
            ? 'No completed tasks yet'
            : filterLabel === 'incomplete'
            ? 'All tasks are done!'
            : 'No tasks yet — add one above'}
        </p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
};

export default TaskList;

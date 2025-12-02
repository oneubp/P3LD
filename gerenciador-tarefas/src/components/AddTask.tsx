import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { useTaskContext } from '../TaskContext';

interface AddTaskProps {
  categoryId: number;
}

const AddTask: React.FC<AddTaskProps> = ({ categoryId }) => {
  const [taskText, setTaskText] = useState<string>('');
  const { addTask } = useTaskContext();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    addTask(categoryId, taskText);
    setTaskText('');
  };

  return (
    <form onSubmit={handleSubmit} style={styles.formColumn}>
      <label style={styles.label}>Adicionar Tarefa</label>
      <div style={styles.row}>
        <input 
          type="text" 
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Adicionar</button>
      </div>
    </form>
  );
};

const styles = {
  formColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '15px',
  } as React.CSSProperties,
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#000',
  } as React.CSSProperties,
  row: {
    display: 'flex',
    gap: '10px',
  } as React.CSSProperties,
  input: {
    flex: 1,
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '16px',
  } as React.CSSProperties,
  button: {
    padding: '8px 16px',
    borderRadius: '20px',
    border: '1px solid #ddd',
    backgroundColor: '#f5f5f5',
    cursor: 'pointer',
    fontWeight: '600',
  } as React.CSSProperties,
};

export default AddTask;
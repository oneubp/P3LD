import React, { createContext, useState, useContext, type ReactNode } from 'react';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export interface Category {
  id: number;
  name: string;
  tasks: Task[];
}

interface TaskContextType {
  categories: Category[];
  addCategory: (categoryName: string) => void;
  addTask: (categoryId: number, taskText: string) => void;
  toggleTask: (categoryId: number, taskId: number) => void;
  deleteCategory: (categoryId: number) => void;      
  deleteTask: (categoryId: number, taskId: number) => void; 
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [categories, setCategories] = useState<Category[]>([]);

  const addCategory = (categoryName: string) => {
    if (!categoryName.trim()) return;
    const newCategory: Category = {
      id: Date.now(),
      name: categoryName,
      tasks: [],
    };
    setCategories([...categories, newCategory]);
  };

  const addTask = (categoryId: number, taskText: string) => {
    if (!taskText.trim()) return;
    setCategories(prev => prev.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          tasks: [...cat.tasks, { id: Date.now(), text: taskText, completed: false }]
        };
      }
      return cat;
    }));
  };

  const toggleTask = (categoryId: number, taskId: number) => {
    setCategories(prev => prev.map(cat => {
      if (cat.id === categoryId) {
        const updatedTasks = cat.tasks.map(task => 
          task.id === taskId ? { ...task, completed: !task.completed } : task
        );
        return { ...cat, tasks: updatedTasks };
      }
      return cat;
    }));
  };

  const deleteCategory = (categoryId: number) => {
    setCategories(prev => prev.filter(cat => cat.id !== categoryId));
  };

  const deleteTask = (categoryId: number, taskId: number) => {
    setCategories(prev => prev.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          tasks: cat.tasks.filter(task => task.id !== taskId)
        };
      }
      return cat;
    }));
  };

  return (
    <TaskContext.Provider value={{ categories, addCategory, addTask, toggleTask, deleteCategory, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext deve ser usado dentro de um TaskProvider");
  }
  return context;
};
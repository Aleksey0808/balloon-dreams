import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const TaskContext = createContext();

const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem('tasks');
        const storedFavorites = await AsyncStorage.getItem('favorites');
        if (storedTasks) setTasks(JSON.parse(storedTasks));
        if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    loadData();
  }, []);

  const saveTasks = async (newTasks) => {
    try {
      await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
      setTasks(newTasks);
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  };

  const saveFavorites = async (newFavorites) => {
    try {
      await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
      setFavorites(newFavorites);
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const addTask = ({ title, description, status, date }) => {
    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      status,
      date: date || new Date().toISOString().split('T')[0],
      isFavorite: false, 
    };
    const updatedTasks = [...tasks, newTask];
    saveTasks(updatedTasks);
  };

  const deleteTask = (taskIds) => {
    
    const idsToDelete = Array.isArray(taskIds) ? taskIds : [taskIds];
    
    const updatedTasks = tasks.filter((task) => !idsToDelete.includes(task.id));
    
    const updatedFavorites = favorites.filter((favId) => !idsToDelete.includes(favId));
    
    saveTasks(updatedTasks);
    saveFavorites(updatedFavorites);
  };

  const editTask = (taskId, title, description, date) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId
        ? { ...task, title: title.trim(), description: description.trim(), date }
        : task
    );
    saveTasks(updatedTasks);
  };

  const moveTask = (taskIds, newStatus) => {
    const updatedTasks = tasks.map((task) =>
      taskIds.includes(task.id) ? { ...task, status: newStatus } : task
    );
    saveTasks(updatedTasks);
  };

  const toggleFavorite = (taskId) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, isFavorite: !task.isFavorite } : task
    );
    
    const task = updatedTasks.find((t) => t.id === taskId);
    let updatedFavorites = [...favorites];
    
    if (task.isFavorite) {
      if (!favorites.includes(taskId)) {
        updatedFavorites.push(taskId);
      }
    } else {
      updatedFavorites = updatedFavorites.filter((id) => id !== taskId);
    }

    saveTasks(updatedTasks);
    saveFavorites(updatedFavorites);
  };

  return (
    <TaskContext.Provider 
      value={{ 
        tasks, 
        favorites,
        addTask, 
        deleteTask, 
        editTask, 
        moveTask, 
        toggleFavorite,
        setTasks,
        setFavorites,
        saveFavorites
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export default TaskProvider;
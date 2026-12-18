import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SQLite from 'expo-sqlite';

export type Task = { id: number; title: string; done: boolean; createdAt: string };
const KEY = 'life-control-tasks-v1';
let db: SQLite.SQLiteDatabase | null = null;
async function database() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('life-control.db');
    await db.execAsync('CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0, createdAt TEXT NOT NULL)');
  }
  return db;
}
export async function getTasks(): Promise<Task[]> {
  if (Platform.OS === 'web') return JSON.parse((await AsyncStorage.getItem(KEY)) || '[]');
  const rows = await (await database()).getAllAsync<any>('SELECT * FROM tasks ORDER BY done ASC, id DESC');
  return rows.map(r => ({ ...r, done: !!r.done }));
}
export async function addTask(title: string): Promise<Task> {
  const task: Task = { id: Date.now(), title, done: false, createdAt: new Date().toISOString() };
  if (Platform.OS === 'web') {
    const list = await getTasks(); list.unshift(task); await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } else {
    const d = await database(); const result = await d.runAsync('INSERT INTO tasks (title, done, createdAt) VALUES (?, 0, ?)', title, task.createdAt);
    task.id = result.lastInsertRowId;
  }
  return task;
}
export async function toggleTask(id: number, done: boolean) {
  if (Platform.OS === 'web') {
    const list = await getTasks(); await AsyncStorage.setItem(KEY, JSON.stringify(list.map(t => t.id === id ? {...t, done} : t)));
  } else await (await database()).runAsync('UPDATE tasks SET done = ? WHERE id = ?', done ? 1 : 0, id);
}
export async function deleteTask(id: number) {
  if (Platform.OS === 'web') {
    const list = await getTasks(); await AsyncStorage.setItem(KEY, JSON.stringify(list.filter(t => t.id !== id)));
  } else await (await database()).runAsync('DELETE FROM tasks WHERE id = ?', id);
}
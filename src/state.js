import { muat, simpan } from './storage.js';

export const state = {
    tasks: [],
    currentUser: ""
};

export function initTasks() {
    state.tasks = muat();
}

export function addTask(task) {
    state.tasks.push(task);
    simpan(state.tasks);
}

export function removeTask(id) {
    state.tasks = state.tasks.filter(t => t.id !== id);
    simpan(state.tasks);
}

export function updateTaskStatus(id, newStatus) {
    state.tasks = state.tasks.map(t => {
        if (t.id === id) {
            return { ...t, status: newStatus, selesai: (newStatus === "Selesai") };
        }
        return t;
    });
    simpan(state.tasks);
}
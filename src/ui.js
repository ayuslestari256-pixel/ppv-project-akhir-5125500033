import { state } from './state.js';
import { createTaskItem } from './Komponen.js';

export function renderTugas(handlers) {
    const taskList = document.getElementById("taskList");
    const emptyState = document.getElementById("emptyState");
    const angkaStat = document.getElementById("angkaStat");
    const isiProgres = document.getElementById("isiProgres");

    if (!taskList) return;

    taskList.innerHTML = "";

    if (state.tasks.length === 0) {
        if (emptyState) emptyState.style.display = "block";
    } else {
        if (emptyState) emptyState.style.display = "none";
        state.tasks.forEach(function(tugas) {
            const li = createTaskItem(tugas, handlers);
            taskList.appendChild(li);
        });
    }

    hitungStatistik(angkaStat, isiProgres);
}

function hitungStatistik(angkaStat, isiProgres) {
    const total = state.tasks.length;
    if (total === 0) {
        if (angkaStat) angkaStat.textContent = "0";
        if (isiProgres) isiProgres.style.width = "0%";
        return;
    }

    const selesaiCount = state.tasks.filter(t => t.selesai).length;
    const persen = Math.round((selesaiCount / total) * 100);

    if (angkaStat) angkaStat.textContent = persen;
    if (isiProgres) isiProgres.style.width = persen + "%";
}
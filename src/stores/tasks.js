// stores/tasks.js
import { writable } from 'svelte/store';

// Cargar tareas desde localStorage
function loadTasks() {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('tasks');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Convertir las fechas de string a Date
                return parsed.map(task => ({
                    ...task,
                    createdAt: task.createdAt ? new Date(task.createdAt) : new Date(),
                    dueDate: task.dueDate ? new Date(task.dueDate) : null
                }));
            } catch (e) {
                console.error('Error al cargar tareas:', e);
                return [];
            }
        }
    }
    return [];
}

// Guardar tareas en localStorage
function saveTasks(tasks) {
    if (typeof window !== 'undefined') {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
}

// Crear el store con las tareas guardadas
export const tasks = writable(loadTasks());

// Suscribirse a cambios para guardar automáticamente
tasks.subscribe(value => {
    saveTasks(value);
});

// Función helper para agregar tarea
export function addTask(text, dueDate = null) {
    tasks.update(current => [...current, {
        id: Date.now(),
        text,
        completed: false,
        createdAt: new Date(),
        dueDate: dueDate ? new Date(dueDate) : null
    }]);
}

// Función helper para toggle completado
export function toggleTask(id) {
    tasks.update(current =>
        current.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        )
    );
}

// Función helper para eliminar tarea
export function deleteTask(id) {
    tasks.update(current => current.filter(task => task.id !== id));
}

// Función helper para formatear fecha
export function formatDate(date) {
    if (!date) return null;

    const dateObj = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Resetear horas para comparación
    today.setHours(0, 0, 0, 0);
    tomorrow.setHours(0, 0, 0, 0);
    const compareDate = new Date(dateObj);
    compareDate.setHours(0, 0, 0, 0);

    if (compareDate.getTime() === today.getTime()) {
        return 'Hoy';
    } else if (compareDate.getTime() === tomorrow.getTime()) {
        return 'Mañana';
    } else {
        const options = { day: 'numeric', month: 'short' };
        return dateObj.toLocaleDateString('es-ES', options);
    }
}

// Función para verificar si una tarea está vencida
export function isOverdue(dueDate, completed) {
    if (!dueDate || completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
}

// Función para verificar si es hoy
export function isDueToday(dueDate) {
    if (!dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due.getTime() === today.getTime();
}
<script>
    import {
        tasks,
        toggleTask,
        deleteTask,
        formatDate,
        isOverdue,
        isDueToday,
    } from "./stores/tasks.js";
    import { fade, fly } from "svelte/transition";
    import { flip } from "svelte/animate";
</script>

<ul>
    {#each $tasks as task (task.id)}
        <li
            in:fly={{ y: 20, duration: 300 }}
            out:fade={{ duration: 200 }}
            animate:flip={{ duration: 300 }}
            class:completed={task.completed}
            class:overdue={isOverdue(task.dueDate, task.completed)}
            class:due-today={isDueToday(task.dueDate) && !task.completed}
        >
            <div class="task-content">
                <label class="checkbox-container">
                    <input
                        type="checkbox"
                        checked={task.completed}
                        on:change={() => toggleTask(task.id)}
                    />
                    <span class="checkmark"></span>
                </label>

                <div class="task-info">
                    <span class="task-text">{task.text}</span>

                    {#if task.dueDate}
                        <div class="task-meta">
                            <span
                                class="date-badge"
                                class:overdue={isOverdue(
                                    task.dueDate,
                                    task.completed,
                                )}
                                class:today={isDueToday(task.dueDate)}
                            >
                                📅 {formatDate(task.dueDate)}
                                {#if isOverdue(task.dueDate, task.completed)}
                                    <span class="overdue-indicator"
                                        >¡Vencida!</span
                                    >
                                {/if}
                            </span>
                        </div>
                    {/if}
                </div>
            </div>

            <button class="delete-btn" on:click={() => deleteTask(task.id)}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                        d="M12 4L4 12M4 4L12 12"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                    />
                </svg>
            </button>
        </li>
    {/each}
</ul>

<style>
    ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 18px 20px;
        margin-bottom: 12px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 15px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
    }

    li::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        height: 100%;
        width: 4px;
        background: linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%);
        transform: scaleY(0);
        transition: transform 0.3s ease;
    }

    li:hover::before {
        transform: scaleY(1);
    }

    li:hover {
        transform: translateX(5px);
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    }

    li.completed {
        opacity: 0.7;
    }

    li.completed::before {
        background: linear-gradient(135deg, #00b894 0%, #55efc4 100%);
        transform: scaleY(1);
    }

    li.overdue::before {
        background: linear-gradient(135deg, #ff7675 0%, #d63031 100%);
        transform: scaleY(1);
    }

    li.due-today::before {
        background: linear-gradient(135deg, #fdcb6e 0%, #ffeaa7 100%);
        transform: scaleY(1);
        animation: pulse 2s infinite;
    }

    .task-content {
        display: flex;
        align-items: center;
        gap: 15px;
        flex: 1;
        min-width: 0;
    }

    .checkbox-container {
        position: relative;
        cursor: pointer;
        user-select: none;
        display: flex;
        align-items: center;
        flex-shrink: 0;
    }

    .checkbox-container input {
        position: absolute;
        opacity: 0;
        cursor: pointer;
        height: 0;
        width: 0;
    }

    .checkmark {
        height: 24px;
        width: 24px;
        background-color: #fff;
        border: 2px solid #dfe6e9;
        border-radius: 6px;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .checkbox-container:hover .checkmark {
        border-color: #6c5ce7;
        transform: scale(1.1);
    }

    .checkbox-container input:checked ~ .checkmark {
        background: linear-gradient(135deg, #00b894 0%, #55efc4 100%);
        border-color: #00b894;
    }

    .checkmark::after {
        content: "";
        display: none;
        width: 6px;
        height: 10px;
        border: solid white;
        border-width: 0 2px 2px 0;
        transform: rotate(45deg);
    }

    .checkbox-container input:checked ~ .checkmark::after {
        display: block;
        animation: checkAnim 0.3s ease;
    }

    .task-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
    }

    .task-text {
        color: #2d3436;
        font-size: 15px;
        transition: all 0.3s ease;
        word-break: break-word;
    }

    li.completed .task-text {
        text-decoration: line-through;
        color: #b2bec3;
    }

    .task-meta {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .date-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        background: rgba(108, 92, 231, 0.1);
        color: #6c5ce7;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        transition: all 0.3s ease;
    }

    .date-badge.today {
        background: rgba(253, 203, 110, 0.2);
        color: #fdcb6e;
        animation: glow 2s infinite;
    }

    .date-badge.overdue {
        background: rgba(255, 118, 117, 0.2);
        color: #d63031;
    }

    .overdue-indicator {
        font-size: 11px;
        font-weight: 700;
        animation: shake 0.5s infinite;
    }

    .delete-btn {
        background: linear-gradient(135deg, #ff7675 0%, #d63031 100%);
        color: white;
        border: none;
        border-radius: 10px;
        width: 36px;
        height: 36px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(214, 48, 49, 0.3);
        flex-shrink: 0;
    }

    .delete-btn:hover {
        transform: scale(1.1) rotate(90deg);
        box-shadow: 0 6px 20px rgba(214, 48, 49, 0.4);
    }

    .delete-btn:active {
        transform: scale(0.95) rotate(90deg);
    }

    @keyframes checkAnim {
        0% {
            height: 0;
        }
        100% {
            height: 10px;
        }
    }

    @keyframes pulse {
        0%,
        100% {
            opacity: 1;
        }
        50% {
            opacity: 0.7;
        }
    }

    @keyframes glow {
        0%,
        100% {
            box-shadow: 0 0 5px rgba(253, 203, 110, 0.5);
        }
        50% {
            box-shadow: 0 0 15px rgba(253, 203, 110, 0.8);
        }
    }

    @keyframes shake {
        0%,
        100% {
            transform: translateX(0);
        }
        25% {
            transform: translateX(-2px);
        }
        75% {
            transform: translateX(2px);
        }
    }
</style>

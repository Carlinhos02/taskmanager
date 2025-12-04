<script>
    import AddTask from "./AddTask.svelte";
    import TaskItem from "./TaskItem.svelte";
    import { tasks } from "./stores/tasks.js";

    $: totalTasks = $tasks.length;
    $: completedTasks = $tasks.filter((t) => t.completed).length;
    $: pendingTasks = totalTasks - completedTasks;
    $: completionPercentage =
        totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
</script>

<div class="app-container">
    <div class="header">
        <h1>✨ Mi Lista de Tareas</h1>
        <p class="subtitle">Organiza tu día de manera efectiva</p>
    </div>

    <div class="stats-container">
        <div class="stat-card">
            <div class="stat-number">{totalTasks}</div>
            <div class="stat-label">Total</div>
        </div>
        <div class="stat-card pending">
            <div class="stat-number">{pendingTasks}</div>
            <div class="stat-label">Pendientes</div>
        </div>
        <div class="stat-card completed">
            <div class="stat-number">{completedTasks}</div>
            <div class="stat-label">Completadas</div>
        </div>
    </div>

    {#if totalTasks > 0}
        <div class="progress-container">
            <div class="progress-bar">
                <div
                    class="progress-fill"
                    style="width: {completionPercentage}%"
                ></div>
            </div>
            <span class="progress-text"
                >{completionPercentage.toFixed(0)}% Completado</span
            >
        </div>
    {/if}

    <AddTask />

    {#if $tasks.length === 0}
        <div class="empty-state">
            <div class="empty-icon">📝</div>
            <p class="empty-message">No hay tareas aún</p>
            <p class="empty-hint">¡Añade una tarea para empezar!</p>
        </div>
    {:else}
        <TaskItem />
    {/if}
</div>

<style>
    :global(body) {
        margin: 0;
        padding: 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        min-height: 100vh;
        font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
    }

    .app-container {
        max-width: 600px;
        margin: 0 auto;
        padding: 40px 20px;
    }

    .header {
        text-align: center;
        margin-bottom: 30px;
        animation: fadeInDown 0.6s ease-out;
    }

    h1 {
        color: white;
        font-size: 2.5rem;
        margin: 0 0 10px 0;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }

    .subtitle {
        color: rgba(255, 255, 255, 0.9);
        font-size: 1rem;
        margin: 0;
    }

    .stats-container {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 15px;
        margin-bottom: 25px;
        animation: fadeInUp 0.6s ease-out 0.2s both;
    }

    .stat-card {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 15px;
        padding: 20px;
        text-align: center;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
    }

    .stat-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    }

    .stat-card.pending {
        background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
    }

    .stat-card.completed {
        background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
    }

    .stat-number {
        font-size: 2rem;
        font-weight: bold;
        color: #2d3436;
        margin-bottom: 5px;
    }

    .stat-label {
        font-size: 0.85rem;
        color: #636e72;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    .progress-container {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 15px;
        padding: 20px;
        margin-bottom: 25px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        animation: fadeInUp 0.6s ease-out 0.3s both;
    }

    .progress-bar {
        width: 100%;
        height: 12px;
        background: rgba(0, 0, 0, 0.1);
        border-radius: 10px;
        overflow: hidden;
        margin-bottom: 10px;
    }

    .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #00b894 0%, #55efc4 100%);
        border-radius: 10px;
        transition: width 0.5s ease;
    }

    .progress-text {
        display: block;
        text-align: center;
        color: #2d3436;
        font-weight: 600;
        font-size: 0.9rem;
    }

    .empty-state {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        padding: 60px 40px;
        text-align: center;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        animation: fadeInUp 0.6s ease-out 0.4s both;
    }

    .empty-icon {
        font-size: 4rem;
        margin-bottom: 20px;
        animation: bounce 2s infinite;
    }

    .empty-message {
        color: #2d3436;
        font-size: 1.5rem;
        font-weight: 600;
        margin: 0 0 10px 0;
    }

    .empty-hint {
        color: #636e72;
        font-size: 1rem;
        margin: 0;
    }

    @keyframes fadeInDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes bounce {
        0%,
        100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }
</style>

<script>
  import { addTask } from "./stores/tasks.js";
  let newTask = "";
  let dueDate = "";
  let showDatePicker = false;

  function handleAddTask() {
    if (newTask.trim() !== "") {
      addTask(newTask.trim(), dueDate || null);
      newTask = "";
      dueDate = "";
    }
  }

  function toggleDatePicker() {
    showDatePicker = !showDatePicker;
    // Limpiar la fecha cuando se oculta el selector
    if (!showDatePicker) {
      dueDate = "";
    }
  }

  // Obtener fecha mínima (hoy)
  const today = new Date().toISOString().split("T")[0];
</script>

<div class="add-task-wrapper">
  <div class="input-section">
    <input
      class="task-input"
      bind:value={newTask}
      placeholder="✍️ Escribe una nueva tarea..."
      on:keypress={(e) => e.key === "Enter" && handleAddTask()}
    />

    {#if showDatePicker}
      <div class="date-input-container">
        <label class="date-label">📅 Fecha de vencimiento:</label>
        <div class="date-input-wrapper">
          <input
            type="date"
            class="date-input"
            bind:value={dueDate}
            min={today}
          />
          {#if dueDate}
            <button
              class="clear-date-btn"
              on:click={() => (dueDate = "")}
              title="Limpiar fecha"
              type="button"
            >
              ✕
            </button>
          {/if}
        </div>
      </div>
    {/if}
  </div>

  <div class="button-group">
    <button
      class="date-toggle-btn"
      class:active={showDatePicker}
      on:click={toggleDatePicker}
      title={showDatePicker ? "Ocultar fecha" : "Añadir fecha"}
      type="button"
    >
      <span class="calendar-icon">📅</span>
    </button>

    <button class="add-btn" on:click={handleAddTask} type="button">
      <span class="button-text">Añadir</span>
      <span class="button-icon">+</span>
    </button>
  </div>
</div>

<style>
  .add-task-wrapper {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-bottom: 25px;
    animation: fadeInUp 0.6s ease-out 0.4s both;
  }

  .input-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .task-input {
    width: 100%;
    padding: 16px 20px;
    border: none;
    border-radius: 15px;
    font-size: 15px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    color: #2d3436;
    box-sizing: border-box;
  }

  .task-input::placeholder {
    color: #b2bec3;
  }

  .task-input:focus {
    outline: none;
    box-shadow:
      0 8px 32px rgba(0, 0, 0, 0.15),
      0 0 0 3px rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
  }

  .date-input-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 15px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-radius: 15px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    animation: slideDown 0.3s ease-out;
  }

  .date-label {
    font-size: 13px;
    font-weight: 600;
    color: #6c5ce7;
    margin-bottom: 4px;
  }

  .date-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
  }

  .date-input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid rgba(108, 92, 231, 0.3);
    border-radius: 12px;
    font-size: 14px;
    background: white;
    color: #2d3436;
    transition: all 0.3s ease;
    font-family: inherit;
  }

  .date-input:focus {
    outline: none;
    border-color: #6c5ce7;
    box-shadow: 0 4px 12px rgba(108, 92, 231, 0.2);
  }

  .clear-date-btn {
    position: absolute;
    right: 12px;
    background: #ff7675;
    color: white;
    border: none;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    transition: all 0.3s ease;
    flex-shrink: 0;
  }

  .clear-date-btn:hover {
    background: #d63031;
    transform: scale(1.1);
  }

  .button-group {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }

  .date-toggle-btn {
    padding: 14px 20px;
    background: rgba(255, 255, 255, 0.95);
    border: 2px solid transparent;
    border-radius: 15px;
    cursor: pointer;
    font-size: 20px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .date-toggle-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
    border-color: rgba(108, 92, 231, 0.3);
  }

  .date-toggle-btn.active {
    background: linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%);
    box-shadow: 0 8px 32px rgba(108, 92, 231, 0.3);
    border-color: transparent;
  }

  .calendar-icon {
    display: block;
    transition: transform 0.3s ease;
  }

  .date-toggle-btn:hover .calendar-icon {
    transform: scale(1.1);
  }

  .add-btn {
    padding: 14px 28px;
    background: linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%);
    color: white;
    border: none;
    border-radius: 15px;
    cursor: pointer;
    font-size: 15px;
    font-weight: 600;
    box-shadow: 0 8px 32px rgba(108, 92, 231, 0.3);
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
    position: relative;
    overflow: hidden;
  }

  .add-btn::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transform: translate(-50%, -50%);
    transition:
      width 0.6s,
      height 0.6s;
  }

  .add-btn:hover::before {
    width: 300px;
    height: 300px;
  }

  .add-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(108, 92, 231, 0.4);
  }

  .add-btn:active {
    transform: translateY(-1px);
  }

  .button-text,
  .button-icon {
    position: relative;
    z-index: 1;
  }

  .button-icon {
    font-size: 20px;
    font-weight: bold;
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

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
      max-height: 0;
    }
    to {
      opacity: 1;
      transform: translateY(0);
      max-height: 200px;
    }
  }

  /* Responsive */
  @media (max-width: 500px) {
    .button-group {
      width: 100%;
    }

    .date-toggle-btn,
    .add-btn {
      flex: 1;
    }
  }
</style>

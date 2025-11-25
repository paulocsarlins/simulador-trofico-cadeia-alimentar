// ========================================
// GLOBAL STATE & CONFIGURATION
// ========================================

// Simulation state object
const simulation = {
    isRunning: false,
    speed: 1, // 1 = slow (default), 2 = medium, 3 = fast
    timeElapsed: 0,
    intervalId: null,
    populations: {
        plant: 0,
        rabbit: 0,
        snake: 0,
        boar: 0
    },
    // Historical data for chart
    history: {
        time: [],
        plant: [],
        rabbit: [],
        snake: [],
        boar: []
    }
};

// Organism configuration with ecological parameters
const organismConfig = {
    plant: {
        icon: '🌱',
        name: 'Plantas',
        color: '#10b981',
        growthRate: 0.05, // Natural growth rate per cycle
        maxPopulation: 1000
    },
    rabbit: {
        icon: '🐰',
        name: 'Coelhos',
        color: '#f59e0b',
        birthRate: 0.03, // Birth rate when food is available
        deathRate: 0.02, // Natural death rate
        foodRequired: 2, // Plants needed per rabbit per cycle
        maxPopulation: 500
    },
    snake: {
        icon: '🐍',
        name: 'Cobras',
        color: '#8b5cf6',
        birthRate: 0.025,
        deathRate: 0.015,
        foodRequired: 1.5, // Rabbits needed per snake per cycle
        maxPopulation: 300
    },
    boar: {
        icon: '🐗',
        name: 'Javalis',
        color: '#ef4444',
        birthRate: 0.02,
        deathRate: 0.01,
        foodRequired: 1, // Snakes needed per boar per cycle
        maxPopulation: 200
    }
};

// Chart instance
let populationChart = null;

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initializeChart();
    attachEventListeners();
    updateAllDisplays();
});

// ========================================
// CHART INITIALIZATION
// ========================================

function initializeChart() {
    // Chart is removed, but keep function for compatibility
    populationChart = null;
}

// ========================================
// EVENT LISTENERS
// ========================================

function attachEventListeners() {
    // Add organism buttons
    document.querySelectorAll('[data-add]').forEach(button => {
        button.addEventListener('click', (e) => {
            const organismType = e.currentTarget.dataset.add;
            addOrganism(organismType);
        });
    });

    // Simulation control buttons
    document.getElementById('start-btn').addEventListener('click', startSimulation);
    document.getElementById('pause-btn').addEventListener('click', pauseSimulation);
    document.getElementById('reset-btn').addEventListener('click', resetSimulation);

    // Tooltip for environment organisms
    const environment = document.getElementById('environment');
    environment.addEventListener('mouseover', handleOrganismHover);
    environment.addEventListener('mouseout', hideTooltip);
    environment.addEventListener('mousemove', moveTooltip);
}

// ========================================
// ORGANISM MANAGEMENT
// ========================================

function addOrganism(type) {
    const amountInput = document.getElementById(`${type}-amount`);
    const amount = parseInt(amountInput.value) || 0;

    if (amount <= 0) {
        alert('Por favor, insira uma quantidade válida.');
        return;
    }

    // Add to population
    simulation.populations[type] += amount;

    // Update displays
    updatePopulationDisplay(type);
    updateEnvironmentDisplay();

    // Add to chart if simulation hasn't started
    if (!simulation.isRunning && simulation.timeElapsed === 0) {
        updateChartData();
    }
}

// ========================================
// SIMULATION LOGIC
// ========================================

function startSimulation() {
    if (simulation.isRunning) return;

    // Check if there are any organisms
    const totalPopulation = Object.values(simulation.populations).reduce((a, b) => a + b, 0);
    if (totalPopulation === 0) {
        alert('Adicione alguns organismos antes de iniciar a simulação!');
        return;
    }

    simulation.isRunning = true;

    // Update button states
    document.getElementById('start-btn').disabled = true;
    document.getElementById('pause-btn').disabled = false;

    // Calculate interval based on speed (slow: 1000ms, medium: 500ms, fast: 250ms)
    const intervalMap = { 1: 1000, 2: 500, 3: 250 };
    const interval = intervalMap[simulation.speed];

    // Start simulation loop
    simulation.intervalId = setInterval(simulationStep, interval);
}

function pauseSimulation() {
    if (!simulation.isRunning) return;

    simulation.isRunning = false;
    clearInterval(simulation.intervalId);

    // Update button states
    document.getElementById('start-btn').disabled = false;
    document.getElementById('pause-btn').disabled = true;
}

function resetSimulation() {
    // Pause if running
    pauseSimulation();

    // Reset all populations
    simulation.populations = {
        plant: 0,
        rabbit: 0,
        snake: 0,
        boar: 0
    };

    // Reset time
    simulation.timeElapsed = 0;

    // Clear history
    simulation.history = {
        time: [],
        plant: [],
        rabbit: [],
        snake: [],
        boar: []
    };

    // Update all displays
    updateAllDisplays();
    updateChartData();
}

function simulationStep() {
    // Increment time
    simulation.timeElapsed++;

    // Store current populations for calculations
    const currentPop = { ...simulation.populations };

    // PLANT DYNAMICS
    // Plants grow naturally but are consumed by rabbits
    let plantGrowth = currentPop.plant * organismConfig.plant.growthRate;
    let plantConsumption = currentPop.rabbit * organismConfig.rabbit.foodRequired;
    simulation.populations.plant = Math.max(0, Math.min(
        currentPop.plant + plantGrowth - plantConsumption,
        organismConfig.plant.maxPopulation
    ));

    // RABBIT DYNAMICS
    // Rabbits reproduce if plants are available, die naturally, and are eaten by snakes
    let rabbitBirths = 0;
    let rabbitDeaths = currentPop.rabbit * organismConfig.rabbit.deathRate;
    let rabbitPredation = currentPop.snake * organismConfig.snake.foodRequired;

    // If there are plants available, rabbits can reproduce
    if (currentPop.plant > plantConsumption) {
        rabbitBirths = currentPop.rabbit * organismConfig.rabbit.birthRate;
    }

    // STARVATION: If there are NO plants, rabbits die one by one
    let rabbitStarvation = 0;
    if (simulation.populations.plant === 0 && currentPop.rabbit > 0) {
        rabbitStarvation = 1; // One rabbit dies per cycle when no plants
    }

    simulation.populations.rabbit = Math.max(0, Math.min(
        currentPop.rabbit + rabbitBirths - rabbitDeaths - rabbitPredation - rabbitStarvation,
        organismConfig.rabbit.maxPopulation
    ));

    // SNAKE DYNAMICS
    // Snakes reproduce if rabbits are available, die naturally, and are eaten by boars
    let snakeBirths = 0;
    let snakeDeaths = currentPop.snake * organismConfig.snake.deathRate;
    let snakePredation = currentPop.boar * organismConfig.boar.foodRequired;

    // If there are rabbits available, snakes can reproduce
    if (currentPop.rabbit > rabbitPredation) {
        snakeBirths = currentPop.snake * organismConfig.snake.birthRate;
    }

    // STARVATION: If there are NO rabbits, snakes die one by one
    let snakeStarvation = 0;
    if (simulation.populations.rabbit === 0 && currentPop.snake > 0) {
        snakeStarvation = 1; // One snake dies per cycle when no rabbits
    }

    simulation.populations.snake = Math.max(0, Math.min(
        currentPop.snake + snakeBirths - snakeDeaths - snakePredation - snakeStarvation,
        organismConfig.snake.maxPopulation
    ));

    // BOAR DYNAMICS
    // Boars reproduce if snakes are available and die naturally
    let boarBirths = 0;
    let boarDeaths = currentPop.boar * organismConfig.boar.deathRate;

    // If there are snakes available, boars can reproduce
    if (currentPop.snake > snakePredation) {
        boarBirths = currentPop.boar * organismConfig.boar.birthRate;
    }

    // STARVATION: If there are NO snakes, boars die one by one
    let boarStarvation = 0;
    if (simulation.populations.snake === 0 && currentPop.boar > 0) {
        boarStarvation = 1; // One boar dies per cycle when no snakes
    }

    simulation.populations.boar = Math.max(0, Math.min(
        currentPop.boar + boarBirths - boarDeaths - boarStarvation,
        organismConfig.boar.maxPopulation
    ));

    // Round all populations
    Object.keys(simulation.populations).forEach(key => {
        simulation.populations[key] = Math.round(simulation.populations[key]);
    });

    // Update displays
    updateAllDisplays();
    updateChartData();

    // Check if ecosystem has collapsed (all populations are zero)
    const totalPop = Object.values(simulation.populations).reduce((a, b) => a + b, 0);
    if (totalPop === 0) {
        pauseSimulation();
        alert('O ecossistema entrou em colapso! Todas as populações foram extintas.');
    }
}

// ========================================
// DISPLAY UPDATES
// ========================================

function updateAllDisplays() {
    Object.keys(simulation.populations).forEach(type => {
        updatePopulationDisplay(type);
    });
    updateEnvironmentDisplay();
    updateTimeDisplay();
}

function updatePopulationDisplay(type) {
    const displayElement = document.getElementById(`${type}-population`);
    if (displayElement) {
        displayElement.textContent = Math.round(simulation.populations[type]);
    }
}

function updateEnvironmentDisplay() {
    const environment = document.getElementById('environment');

    // Remove only organism entities, keep decoration
    const existingOrganisms = environment.querySelectorAll('.organism-entity');
    existingOrganisms.forEach(org => org.remove());

    // Maximum total organisms to display for performance
    const maxTotalDisplay = 50;
    let totalDisplayed = 0;

    Object.keys(simulation.populations).forEach(type => {
        const population = simulation.populations[type];
        const config = organismConfig[type];

        // Display exactly the number of organisms, up to the max limit
        let displayCount = Math.min(population, maxTotalDisplay - totalDisplayed);

        for (let i = 0; i < displayCount; i++) {
            const organism = document.createElement('span');
            organism.className = 'organism-entity';
            organism.textContent = config.icon;
            organism.dataset.type = type;
            organism.dataset.name = config.name;
            organism.dataset.population = population;

            // Random positioning within the environment
            // Avoid top 30% (sky area) and bottom 10% (grass area)
            const randomTop = 30 + Math.random() * 60; // 30% to 90%
            const randomLeft = 5 + Math.random() * 90; // 5% to 95%

            organism.style.position = 'absolute';
            organism.style.top = randomTop + '%';
            organism.style.left = randomLeft + '%';
            organism.style.transform = 'translate(-50%, -50%)';

            environment.appendChild(organism);
            totalDisplayed++;

            // Stop if we've reached the maximum
            if (totalDisplayed >= maxTotalDisplay) break;
        }

        // Stop if we've reached the maximum
        if (totalDisplayed >= maxTotalDisplay) return;
    });
}

function updateTimeDisplay() {
    document.getElementById('time-elapsed').textContent = simulation.timeElapsed;
}

function updateChartData() {
    // Add current time point
    simulation.history.time.push(simulation.timeElapsed);

    // Add current populations
    Object.keys(simulation.populations).forEach(type => {
        simulation.history[type].push(simulation.populations[type]);
    });

    // Limit history to last 50 points for performance
    if (simulation.history.time.length > 50) {
        simulation.history.time.shift();
        Object.keys(simulation.populations).forEach(type => {
            simulation.history[type].shift();
        });
    }

    // Chart is removed, but keep function for compatibility
}

// ========================================
// TOOLTIP FUNCTIONALITY
// ========================================

function handleOrganismHover(e) {
    if (e.target.classList.contains('organism-entity')) {
        const tooltip = document.getElementById('tooltip');
        const type = e.target.dataset.type;
        const config = organismConfig[type];

        document.getElementById('tooltip-name').textContent = config.name;
        document.getElementById('tooltip-info').textContent =
            `População atual: ${simulation.populations[type]}`;

        tooltip.classList.remove('hidden');
    }
}

function hideTooltip() {
    const tooltip = document.getElementById('tooltip');
    tooltip.classList.add('hidden');
}

function moveTooltip(e) {
    const tooltip = document.getElementById('tooltip');
    if (!tooltip.classList.contains('hidden')) {
        tooltip.style.left = (e.pageX + 15) + 'px';
        tooltip.style.top = (e.pageY + 15) + 'px';
    }
}

const templatePromise = fetch(new URL('./statline.html', import.meta.url)).then((response) =>
  response.text()
);

const BASELINE_COST = 16;
const STAT_DEFAULTS = {
  move: 6,
  def: 9,
  ap: 2,
  hp: 7,
  atk: 3,
  fight: 7,
  shoot: 7,
};

const STAT_RULES = {
  move: { label: 'Move', increase: 4, decrease: -4, min: 5, max: 8 },
  def: { label: 'DEF', increase: 1, decrease: -1, min: 5, max: 11, inverse: true },
  ap: { label: 'AP', increase: 4, decrease: -4, min: 2, max: 4 },
  hp: { label: 'HP', increase: 1, decrease: -1, min: 3, max: 99 },
  atk: { label: 'ATK', increase: 2, decrease: 0, min: 3, max: 5 },
  fight: { label: 'Fight', increase: 2, decrease: -1, min: 5, max: 11, inverse: true },
  shoot: { label: 'Shoot', increase: 2, decrease: -1, min: 5, max: 11, inverse: true },
};

function getStatCost(statKey, value) {
  const rule = STAT_RULES[statKey];
  const baseline = STAT_DEFAULTS[statKey];
  if (!rule) return { cost: 0, note: '' };

  let steps;
  if (rule.inverse) {
    steps = baseline - value;
  } else {
    steps = value - baseline;
  }

  if (steps === 0) {
    return { cost: 0, note: `${rule.label}: baseline` };
  }

  const modifier = steps > 0 ? rule.increase : rule.decrease;
  const cost = Math.abs(steps) * modifier;
  const direction = steps > 0 ? 'upgrade' : 'downgrade';
  return {
    cost,
    note: `${rule.label} ${direction} (${value})` + (cost ? `: ${cost > 0 ? '+' : ''}${cost} pts` : ''),
  };
}

export const statlineModule = {
  id: 'statline',
  title: 'Statline Builder',
  description:
    'Set core stats for your fighter. Costs are calculated from the baseline human soldier (16 pts).',
  async render(container, state, notify) {
    const html = await templatePromise;
    container.innerHTML = html;

    const inputs = {
      name: container.querySelector('#fighter-name'),
      keywords: container.querySelector('#fighter-keywords'),
      notes: container.querySelector('#fighter-notes'),
      move: container.querySelector('#stat-move'),
      def: container.querySelector('#stat-def'),
      ap: container.querySelector('#stat-ap'),
      hp: container.querySelector('#stat-hp'),
      atk: container.querySelector('#stat-atk'),
      fight: container.querySelector('#stat-fight'),
      shoot: container.querySelector('#stat-shoot'),
    };

    const pointsEl = container.querySelector('#statline-points');
    const breakdownEl = container.querySelector('#statline-breakdown');

    function syncInputs() {
      inputs.name.value = state.fighter.name;
      inputs.keywords.value = state.fighter.keywords;
      inputs.notes.value = state.fighter.notes;
      Object.entries(STAT_DEFAULTS).forEach(([key, baseline]) => {
        const value = state.fighter.stats[key] ?? baseline;
        inputs[key].value = value;
      });
      renderBreakdown();
    }

    function renderBreakdown() {
      const breakdown = state.fighter.breakdown || [];
      breakdownEl.innerHTML = '';
      if (breakdown.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No modifications from baseline yet.';
        breakdownEl.appendChild(li);
      } else {
        breakdown.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          breakdownEl.appendChild(li);
        });
      }
      pointsEl.textContent = `${state.fighter.baseCost} pts`;
    }

    function updateState() {
      state.fighter.name = inputs.name.value.trim();
      state.fighter.keywords = inputs.keywords.value.trim();
      state.fighter.notes = inputs.notes.value.trim();

      Object.keys(STAT_DEFAULTS).forEach((key) => {
        const value = Number(inputs[key].value);
        state.fighter.stats[key] = Number.isFinite(value) ? value : STAT_DEFAULTS[key];
      });

      const breakdown = [];
      let total = BASELINE_COST;
      Object.keys(STAT_DEFAULTS).forEach((key) => {
        const { cost, note } = getStatCost(key, state.fighter.stats[key]);
        total += cost;
        if (cost !== 0) breakdown.push(note);
      });

      state.fighter.baseCost = total;
      state.fighter.breakdown = breakdown;
      renderBreakdown();
      notify();
    }

    Object.values(inputs).forEach((input) => {
      input.addEventListener('input', updateState);
    });

    if (!state.fighter.initialized) {
      state.fighter.name = '';
      state.fighter.keywords = '';
      state.fighter.notes = '';
      state.fighter.stats = { ...STAT_DEFAULTS };
      state.fighter.initialized = true;
      updateState();
    } else {
      syncInputs();
    }
  },
};


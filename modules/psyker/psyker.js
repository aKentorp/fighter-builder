const templatePromise = fetch(new URL('./psyker.html', import.meta.url)).then((response) =>
  response.text()
);

const psykerTypes = [
  { key: 'none', name: 'No Psychic Ability', description: 'Fighter is not a psyker.', multiplier: 0 },
  {
    key: 'psyker',
    name: 'Psyker',
    description: 'Select 2 powers, use 1 per activation. Cost = 50% of fighter cost (rounded up).',
    multiplier: 0.5,
  },
  {
    key: 'master',
    name: 'Master Psyker',
    description: 'Select 3 powers, use 2 per activation. Cost = 66% of fighter cost (rounded up).',
    multiplier: 2 / 3,
  },
];

const psychicPowers = [
  {
    name: 'Curse',
    difficulty: '5+',
    effect: 'Target gains Reroll (SR) against it for all attacks until next turn.',
  },
  {
    name: 'Control',
    difficulty: 'Target AP × 3',
    effect: 'Move target 4”, or reduce Move to 3”, or reduce AP by 1 until next turn.',
  },
  {
    name: 'Fireblast',
    difficulty: '3+',
    effect: 'Ranged attack ATK 4, Hit 5+, DMG 3/4, Blast (2”), MW (1).',
  },
  {
    name: 'Teleport',
    difficulty: '6+',
    effect: 'Reposition self or ally within 9” by 6”, ignoring terrain. Counts as reposition.',
  },
  {
    name: 'Shatter Mind',
    difficulty: 'Target AP × 3',
    effect: 'Deal D3 + 3 MW (D3 + 6 on roll 11+). Range 18”.',
  },
  {
    name: 'Heal',
    difficulty: '5+',
    effect: 'Range 9” or self. Restore 2D3 lost HP.',
  },
  {
    name: 'Boost',
    difficulty: '5+',
    effect: 'Range 9” or self. Target gains +1 AP and +1 melee damage until end of turn.',
  },
  {
    name: 'Shield',
    difficulty: '4+',
    effect: 'Range 9” or self. Target rerolls 1 defense die each time it is attacked until next turn.',
  },
  {
    name: 'Hex',
    difficulty: '3+',
    effect: 'Range 18”. Target gains a Poison token.',
  },
];

function computePsykerCost(state) {
  const selectedType = state.psyker.type || 'none';
  const type = psykerTypes.find((entry) => entry.key === selectedType);
  if (!type || !type.multiplier) return 0;
  const baseCost = state.fighter.baseCost || 0;
  return Math.ceil(baseCost * type.multiplier);
}

export const psykerModule = {
  id: 'psyker',
  title: 'Psyker Options',
  description: 'Toggle psychic ability and pick powers. Costs scale from the fighter’s statline.',
  async render(container, state, notify) {
    const html = await templatePromise;
    container.innerHTML = html;

    if (!state.psyker.initialized) {
      state.psyker.type = 'none';
      state.psyker.powers = [];
      state.psyker.initialized = true;
    }

    const typeContainer = container.querySelector('#psyker-types');
    const powerContainer = container.querySelector('#psyker-powers');
    const powerCountEl = container.querySelector('#psyker-power-count');

    const typeRadios = psykerTypes.map((type) => {
      const wrapper = document.createElement('label');
      wrapper.className = 'option';
      wrapper.innerHTML = `
        <span class="option__title">
          <span>${type.name}</span>
          <span>${type.multiplier ? `${Math.round(type.multiplier * 100)}%` : '0%'} of fighter cost</span>
        </span>
        <span class="option__meta">${type.description}</span>
        <input type="radio" name="psyker-type" value="${type.key}" ${
          state.psyker.type === type.key ? 'checked' : ''
        } />
      `;
      typeContainer.appendChild(wrapper);
      return wrapper.querySelector('input');
    });

    function maxPowerCount() {
      if (state.psyker.type === 'master') return 3;
      if (state.psyker.type === 'psyker') return 2;
      return 0;
    }

    function syncPowerCount() {
      const limit = maxPowerCount();
      const current = state.psyker.powers.length;
      powerCountEl.textContent = `${current} selected` + (limit ? ` / ${limit}` : '');
      Array.from(powerContainer.querySelectorAll('input[type="checkbox"]')).forEach((checkbox) => {
        checkbox.disabled = limit === 0;
      });
    }

    typeRadios.forEach((radio) => {
      radio.addEventListener('change', () => {
        if (radio.checked) {
          state.psyker.type = radio.value;
          const limit = maxPowerCount();
          if (state.psyker.powers.length > limit) {
            state.psyker.powers = state.psyker.powers.slice(0, limit);
          }
          renderPowers();
          notify();
        }
      });
    });

    function renderPowers() {
      powerContainer.innerHTML = '';
      const selected = new Set(state.psyker.powers || []);
      const limit = maxPowerCount();
      psychicPowers.forEach((power) => {
        const wrapper = document.createElement('label');
        wrapper.className = 'option';
        const isChecked = selected.has(power.name);
        wrapper.innerHTML = `
          <span class="option__title">
            <span>${power.name}</span>
            <span>Test ${power.difficulty}</span>
          </span>
          <span class="option__meta">${power.effect}</span>
          <input type="checkbox" value="${power.name}" ${isChecked ? 'checked' : ''} ${
          limit === 0 ? 'disabled' : ''
        } />
        `;
        const checkbox = wrapper.querySelector('input');
        checkbox.addEventListener('change', () => {
          if (checkbox.checked) {
            if (state.psyker.powers.length >= limit) {
              checkbox.checked = false;
              return;
            }
            selected.add(power.name);
          } else {
            selected.delete(power.name);
          }
          state.psyker.powers = Array.from(selected);
          syncPowerCount();
          notify();
        });
        powerContainer.appendChild(wrapper);
      });
      state.psyker.powers = Array.from(selected).slice(0, limit);
      syncPowerCount();
    }

    renderPowers();
  },

  getPoints(state) {
    return computePsykerCost(state);
  },

  getSelectedDetails(state) {
    return {
      type: psykerTypes.find((entry) => entry.key === state.psyker.type) || psykerTypes[0],
      powers: psychicPowers.filter((power) => (state.psyker.powers || []).includes(power.name)),
    };
  },
};


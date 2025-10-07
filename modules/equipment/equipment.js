const templatePromise = fetch(new URL('./equipment.html', import.meta.url)).then((response) =>
  response.text()
);

const equipmentOptions = [
  {
    name: 'Medipack Kit (+)',
    cost: 4,
    limited: true,
    description: '1 AP: Friendly within 1” regains 2D3 lost HP.',
  },
  {
    name: 'Scanner/Auspex',
    cost: 4,
    description: '1 AP: Place a token on an enemy in LoS; shooting gains Reroll (SR) until next turn.',
  },
  {
    name: 'Jump Pack / Rokkit Pack / Wings',
    percentOfFighter: 0.33,
    description: 'Gains Jump Move (+3” Move, ignore terrain when repositioning). Cost = 33% of fighter cost (no skills or weapons).',
  },
  {
    name: 'Blink Pack / Personal Teleporter (+)',
    percentOfFighter: 0.5,
    limited: true,
    description:
      '1 AP: Reposition 12”, ignore terrain. Roll D12 after use; on 1-2 suffer D3 MW and activation ends. Cost = 50% of fighter cost (no skills or weapons).',
  },
  {
    name: 'Mastercrafted Force Field (+)',
    cost: 10,
    limited: true,
    description: 'Grants a 7+ Aegis save.',
  },
  {
    name: 'Holy Relic (+)',
    cost: 3,
    limited: true,
    description: 'Ignore one normal damage attack per game.',
  },
  {
    name: 'Climbing Equipment',
    cost: 2,
    description: 'Ignore the first 2” of vertical repositioning.',
  },
  {
    name: 'Banner (+)',
    cost: 2,
    limited: true,
    description: 'Friendly fighters within 3” gain +1 to hit with shooting and close combat.',
  },
  {
    name: 'Camo Cloak',
    cost: 4,
    description: 'Gain -1 to hit while in cover or Hidden (stacks).',
  },
  {
    name: 'Combat Drugs',
    cost: 4,
    description:
      'At activation choose: heal 2D3 HP, gain Reroll (SR) in melee, or +2” Move until end of turn.',
  },
  {
    name: 'Demolitions (+)',
    cost: 6,
    limited: true,
    description: 'Place an explosive during reposition; detonate 1 AP attack ATK 4, Hit 2+, DMG 5/6, Piercing (-2), Blast (2”).',
  },
  {
    name: 'Force Field (+)',
    cost: 5,
    limited: true,
    description: 'Grants a 9+ Aegis save.',
  },
  {
    name: 'Grenadier (+)',
    cost: 6,
    limited: true,
    description: 'Unlimited Frag/Krak grenades and +2 to hit when using them.',
  },
  {
    name: 'Suspensor System',
    cost: 3,
    description: 'Heavy weapons gain Heavy (Move).',
  },
  {
    name: 'Comms Equipment (+)',
    cost: 4,
    limited: true,
    description: '1 AP: Grant a friendly within 9” +1 AP.',
  },
  {
    name: 'Recon Drone / Servo Skull',
    cost: 4,
    description: '1 AP: Mark enemy in LoS; ignores cover penalties until end of turn.',
  },
  {
    name: 'Breaching Ram (+)',
    cost: 5,
    limited: true,
    description: 'Treat walls under 1” thick as accessible terrain (costs 1” Move).',
  },
  {
    name: 'Shimmershield (+)',
    cost: 4,
    limited: true,
    description: 'User and friendlies within 2” reduce Piercing of enemy shooting by 2.',
  },
  {
    name: 'Digital Weapons (+)',
    cost: 2,
    limited: true,
    description: 'Deal 2 damage at the start of each melee activation.',
  },
  {
    name: 'Comms Jammer (+)',
    cost: 5,
    limited: true,
    description: '1 AP: Visible enemy must activate last this turn.',
  },
  {
    name: 'Storm Shield (+)',
    cost: 5,
    limited: true,
    description: '7+ Aegis (not modified); 4 DEF dice in melee. Restricts ranged weapons to Pistols.',
  },
  {
    name: 'Grappling Hook Gun (+)',
    cost: 5,
    limited: true,
    description: '1 AP: Move to chosen terrain point within LoS. Counts as Move. Cannot have ranged weapons.',
  },
  {
    name: 'Command Uplink (+)',
    cost: 5,
    limited: true,
    description: 'Gain 1 extra FP at the start of the battle.',
  },
  {
    name: 'Macabre Memento (+)',
    cost: 6,
    limited: true,
    description: 'Enemies within 3” reduce ATK characteristic of weapons by 1.',
  },
  {
    name: 'Blessid / Tainted Ammo (+)',
    cost: 5,
    limited: true,
    description: 'Adds +1/+1 damage to this fighter’s ranged weapons (not Heavy).',
  },
  {
    name: 'Targeting Designator',
    cost: 14,
    description: 'Adds Artillery Strike weapon (ATK 4, Hit 6+, DMG 3/5, Blast (2”), Heavy (Dash), usable while Hidden).',
  },
  {
    name: 'Laser Sight',
    cost: 3,
    description: 'Ranged weapons with Rng X gain +1” range (not flamers/grenades).',
  },
  {
    name: 'Grav Chute / Sliders',
    cost: 3,
    description: 'Ignore vertical distance when dropping down.',
  },
  {
    name: 'Gorget Protection',
    cost: 4,
    description: 'Enemies can only crit in melee on 11+.',
  },
  {
    name: 'Hyperstatic Field',
    cost: 5,
    description: 'When enemies move within 1”, roll 3D12; each 9+ deals 1 MW.',
  },
  {
    name: 'Operational Intelligence',
    cost: 4,
    description: 'Once per battle reroll initiative (or redraw activation token).',
  },
  {
    name: 'Markerlights',
    cost: 5,
    description: '1 AP: Add markerlight token. Attacks gain No Cover (1 token) or No Cover + Reroll (1) (2 tokens).',
  },
];

export function computeEquipmentCost(option, state) {
  if (typeof option.cost === 'number') {
    return option.cost;
  }
  if (option.percentOfFighter) {
    const baseCost = state.fighter.baseCost || 0;
    return Math.ceil(baseCost * option.percentOfFighter);
  }
  return 0;
}

function renderOption(option, checked, state) {
  const costDisplay =
    typeof option.cost === 'number'
      ? `${option.cost} pts`
      : option.percentOfFighter
      ? `${Math.round(option.percentOfFighter * 100)}% of fighter cost`
      : '—';

  const label = document.createElement('label');
  label.className = 'option';
  label.innerHTML = `
    <span class="option__title">
      <span>${option.name}</span>
      <span>${costDisplay}</span>
    </span>
    <span class="option__meta">${option.description}${option.limited ? ' • Team limit (+)' : ''}</span>
    <input type="checkbox" value="${option.name}" ${checked ? 'checked' : ''} />
  `;
  return label;
}

export const equipmentModule = {
  id: 'equipment',
  title: 'Equipment',
  description: 'Equip relics and gadgets. Percent-based items auto-calculate from the fighter’s current stat cost.',
  async render(container, state, notify) {
    const html = await templatePromise;
    container.innerHTML = html;

    if (!state.equipment.initialized) {
      state.equipment.selected = [];
      state.equipment.notes = '';
      state.equipment.initialized = true;
    }

    const listEl = container.querySelector('#equipment-options');
    const totalEl = container.querySelector('#equipment-total');
    const notesArea = container.querySelector('#equipment-notes');
    this.optionElements = {};
    this.totalEl = totalEl;

    listEl.innerHTML = '';
    const selected = new Set(state.equipment.selected || []);
    equipmentOptions.forEach((option) => {
      const optionEl = renderOption(option, selected.has(option.name), state);
      this.optionElements[option.name] = optionEl;
      const checkbox = optionEl.querySelector('input');
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          selected.add(option.name);
        } else {
          selected.delete(option.name);
        }
        state.equipment.selected = Array.from(selected);
        this.update(state);
        notify();
      });
      listEl.appendChild(optionEl);
    });

    this.update(state);

    notesArea.value = state.equipment.notes || '';
    notesArea.addEventListener('input', () => {
      state.equipment.notes = notesArea.value;
      notify();
    });
  },

  update(state) {
    if (!this.optionElements || !this.totalEl) return;
    Object.entries(this.optionElements).forEach(([name, element]) => {
      const option = equipmentOptions.find((item) => item.name === name);
      if (!option) return;
      if (option.percentOfFighter) {
        const span = element.querySelector('.option__title span:last-child');
        if (span) {
          span.textContent = `${Math.ceil((state.fighter.baseCost || 0) * option.percentOfFighter)} pts`;
        }
      }
    });

    const total = (state.equipment.selected || []).reduce((sum, name) => {
      const option = equipmentOptions.find((item) => item.name === name);
      if (!option) return sum;
      return sum + computeEquipmentCost(option, state);
    }, 0);
    this.totalEl.textContent = `${total} pts`;
  },

  getPoints(state) {
    return (state.equipment.selected || []).reduce((sum, name) => {
      const option = equipmentOptions.find((item) => item.name === name);
      if (!option) return sum;
      return sum + computeEquipmentCost(option, state);
    }, 0);
  },

  getSelectedDetails(state) {
    return equipmentOptions.filter((option) => (state.equipment.selected || []).includes(option.name));
  },
};


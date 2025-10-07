const templatePromise = fetch(new URL('./feats.html', import.meta.url)).then((response) =>
  response.text()
);

const featCategories = [
  {
    name: 'Repositioning',
    feats: [
      {
        name: 'Adrenaline Rush (+)',
        cost: '1 FP',
        description: 'Counteracting fighter gains an extra 1 AP action (different actions only).',
      },
      {
        name: 'Move like the Wind (+)',
        cost: '1 FP',
        description: 'D3 Fast fighters make a free Dash (no dash later this turn). Not usable on turn 1.',
      },
      {
        name: 'Like a Blur',
        cost: '1 FP',
        description: 'When shot after repositioning this turn, reroll one defence die.',
      },
      {
        name: 'Move! (+)',
        cost: '1 FP',
        description: 'Add 1” Move to the active fighter for the rest of its activation.',
      },
      {
        name: 'Retrieve the Objectives!',
        cost: '1 FP',
        description: 'When moving/charging toward a chosen objective, gain +1” Move if ending within 2” of it.',
      },
    ],
  },
  {
    name: 'Shooting & Close Combat',
    feats: [
      { name: 'Crossfire (+)', cost: '1 FP', description: 'Reroll attack dice if target was shot earlier this turn.' },
      { name: 'Extreme Aggression', cost: '1 FP', description: 'Add +1 ATK to melee weapons for the turn.' },
      { name: 'Steady Shot', cost: '1 FP', description: 'If the shooter has not repositioned, gain Reroll (1) on ranged weapons.' },
      { name: 'Rampage (+)', cost: '1 FP', description: 'After melee ends out of engagement, immediately perform a free 3” Charge.' },
      { name: 'Come at Me...', cost: '1 FP', description: 'Melee weapons gain Reroll (SR) when fighting ready enemies.' },
      { name: 'Sadistic', cost: '1 FP', description: 'Against wounded targets, weapons gain Reroll (1).' },
      { name: 'Precise Fighters', cost: '1 FP', description: 'Friendly melee weapons gain Reroll (1) for the turn.' },
      { name: 'Just... Die Already! (+)', cost: '1 FP', description: 'Against wounded targets reroll any attack dice for that attack.' },
      { name: 'Don’t Let Them Have It! (+)', cost: '1 FP', description: 'Against objective holders reroll any attack dice for that attack.' },
      { name: 'Brute Force (+)', cost: '1 FP', description: 'Add +1/+1 damage to the active fighter’s melee weapons.' },
      { name: 'Relentless Firepower', cost: '1 FP', description: 'Ranged weapons gain Reroll (SR) vs ready enemies (Reroll Any if already has SR).' },
      { name: 'Brutal Charge', cost: '1 FP', description: 'First action charge deals D3 damage to an engaged enemy at end of move.' },
      { name: 'No Hiding from Me...', cost: '1 FP', description: 'Targets within 6” cannot benefit from light cover when chosen.' },
      { name: 'Incredible Aim (+)', cost: '1 FP', description: 'Light/Medium/Special shooting can target locked-in-combat enemies.' },
      { name: 'Ramp it Up! (+)', cost: '1 FP', description: 'Active fighter gains a free Shoot or melee action this activation.' },
      { name: 'Poisonous Warfare (+)', cost: '1 FP', description: 'Give a Poison token to an enemy within 3” before/after an action.' },
      { name: 'Zealous Charge', cost: '1 FP', description: 'Charged fighters crit on 9+ in melee this activation.' },
      { name: 'Hunt Him Down...', cost: '1 FP', description: 'Choose an enemy; attacks against it gain Reroll (SR) for the turn.' },
      { name: 'Loud Interference Scrambler', cost: '1 FP', description: 'Enemies within 6” cannot reroll attack dice during shooting or melee.' },
      { name: 'Target Acquired', cost: '1 FP', description: 'Ranged weapons gain Reroll (SR) against spent enemies.' },
      { name: 'Strike Him Down!', cost: '1 FP', description: 'When enemy falls back from within 1”, on 7+ deal D6 MW before moving.' },
    ],
  },
  {
    name: 'Tactical',
    feats: [
      { name: 'Neuro Scrambler (+)', cost: '1 FP', description: 'Reduce a visible enemy’s AP by 1 until end of turn.' },
      {
        name: 'Massive Vox Interference (+)',
        cost: '1 FP',
        description: 'Force opponent to activate a different fighter. Once per game.',
      },
      {
        name: 'Tactical Genius',
        cost: '1 FP',
        description: 'During initiative step reroll your die/draw or force opponent to reroll.',
      },
      { name: 'Hold... (+)', cost: '1 FP', description: 'Skip your activation to delay until later in the turn.' },
    ],
  },
  {
    name: 'Defense',
    feats: [
      { name: 'Protected by Fate (+)', cost: '1 FP', description: 'Turn enemy crits into normal hits (MW still apply).' },
      { name: 'Dodge and Weave', cost: '1 FP', description: 'Without cover, retain one defence die as a normal success.' },
      { name: 'Protect the Objective!', cost: '1 FP', description: 'While within 3” of objective, reroll one defence die when shot.' },
      { name: 'Combat Medic Stimms (+)', cost: '1 FP', description: 'Active fighter (not engaged) heals D3+2 lost HP. Once per fighter per battle.' },
      { name: 'Brace!', cost: '1 FP', description: 'If target stayed still, reduce damage ≥4 by 1 (min 2).' },
      { name: 'Take Cover!', cost: '1 FP', description: 'If fighter has heavy cover and >2” from enemies, reroll one defence die.' },
      { name: 'Tough as Nails', cost: '1 FP', description: 'First time taking damage, halve it (min 2).' },
      { name: 'The Emperor Protects (+)', cost: '1 FP', description: 'Turn one normal defence success into a critical success.' },
    ],
  },
  {
    name: 'Other',
    feats: [
      { name: 'Maximum Effort! (+)', cost: '1 FP', description: 'Active fighter gains +1 AP until end of activation.' },
      { name: 'Terrifying', cost: '1 FP', description: 'Enemies within 1” of 14+ HP fighters worsen their Hit stat by 1.' },
      { name: 'Revenge! (+)', cost: '1 FP', description: 'When a fighter is slain, future attacks vs killer gain Reroll (1) until it dies.' },
      { name: 'Expert Teamwork (+)', cost: '1 FP', description: 'Activate a nearby ready ally immediately after this fighter.' },
      { name: 'Scrapcode Injection (+)', cost: '1 FP', description: 'Before an enemy shoots, their ranged weapons gain Risky for that attack.' },
      { name: 'Final Spite (+)', cost: '1 FP', description: 'A slain ready fighter (not engaged) performs one last free action before removal.' },
      {
        name: 'Seize the Objective!',
        cost: '1 FP',
        description: 'Treat friendly APL as +1 for control; fighters within 3” gain +1 ATK in melee.',
      },
    ],
  },
];

export const featsModule = {
  id: 'feats',
  title: 'Team Feats',
  description: 'Pick two feats for your roster to reflect your faction’s battlefield tricks.',
  async render(container, state, notify) {
    const html = await templatePromise;
    container.innerHTML = html;

    if (!state.feats.initialized) {
      state.feats.selected = [];
      state.feats.initialized = true;
    }

    const groupsEl = container.querySelector('#feat-groups');
    const countEl = container.querySelector('#feats-count');
    const selected = new Set(state.feats.selected || []);

    function updateCount() {
      countEl.textContent = `${selected.size} / 2`;
    }

    groupsEl.innerHTML = '';
    featCategories.forEach((category) => {
      const section = document.createElement('section');
      section.className = 'group';
      const title = document.createElement('h4');
      title.textContent = category.name;
      section.appendChild(title);
      category.feats.forEach((feat) => {
        const option = document.createElement('label');
        option.className = 'option';
        const isChecked = selected.has(feat.name);
        option.innerHTML = `
          <span class="option__title">
            <span>${feat.name}</span>
            <span>${feat.cost}</span>
          </span>
          <span class="option__meta">${feat.description}</span>
          <input type="checkbox" value="${feat.name}" ${isChecked ? 'checked' : ''} />
        `;
        const checkbox = option.querySelector('input');
        checkbox.addEventListener('change', () => {
          if (checkbox.checked) {
            if (selected.size >= 2) {
              checkbox.checked = false;
              return;
            }
            selected.add(feat.name);
          } else {
            selected.delete(feat.name);
          }
          state.feats.selected = Array.from(selected);
          updateCount();
          notify();
        });
        section.appendChild(option);
      });
      groupsEl.appendChild(section);
    });

    updateCount();
  },

  getPoints() {
    return 0; // Feats cost command points, not roster points
  },

  getSelectedDetails(state) {
    const picked = state.feats.selected || [];
    const feats = [];
    featCategories.forEach((category) => {
      category.feats.forEach((feat) => {
        if (picked.includes(feat.name)) feats.push({ ...feat, category: category.name });
      });
    });
    return feats;
  },
};


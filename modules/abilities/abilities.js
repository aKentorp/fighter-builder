const templatePromise = fetch(new URL('./abilities.html', import.meta.url)).then((response) =>
  response.text()
);

const leaderAbilities = [
  { name: 'Inspiring Presence', description: '1 AP: Friendly fighters within 3” gain 1 AP until end of turn.' },
  { name: 'Master Tactician', description: '1 AP: Immediately gain 1 FP.' },
  { name: 'Heroic Leader', description: 'May use one Feat for free each turn during their activation.' },
  { name: 'Give Orders', description: '1 AP: Fighters within 6” gain +1 to hit, +1” charge, or Hide for 0 AP until end of turn.' },
  { name: 'Get Him! (Mark Target)', description: '1 AP: Select a visible enemy. Friendly shooting attacks gain Reroll (SR) against it until end of turn.' },
  { name: 'Guidance', description: '1 AP: Friendly fighter in LoS gains 1 AP until end of turn.' },
  { name: 'Grizzled Veteran', description: 'As long as on the field, Tactical Reroll costs 0 FP once per turn.' },
  { name: 'No Escape', description: 'Enemies within engagement range reduce Fall Back move by 2”.' },
  { name: 'Perfect Duellist', description: 'May defend against critical hits in melee with normal defense rolls.' },
  { name: 'Mind on the Mission', description: 'Friendly fighters within 6” use Interact for 0 AP.' },
  { name: 'Feed on Pain', description: 'If this fighter slays an enemy, it regains 3 lost HP.' },
  { name: 'Implacable', description: 'Immune to Glancing Hits.' },
  { name: 'Impermeable', description: 'Immune to Poison and Fire keyword effects.' },
  { name: 'Whispers of the Warp', description: 'When an enemy within 6” activates, roll D6; if result > AP they lose 1 AP.' },
  { name: 'Spiritual Pariah', description: 'Enemies within 6” and visible cannot reroll attacks or defenses.' },
  {
    name: 'Get Him! (Battle Plan)',
    description:
      '2 AP: Once per battle, allies within 6” and visible gain either +2 Move & Fight or +2 Shoot. Fighter becomes spent.',
  },
  { name: 'Infernal', description: 'Weapons gain Poison/Fire; vs targets with such tokens deal +1/+1 damage.' },
  {
    name: 'Uncontrolled Eruption',
    description: '2 AP: Deals D3+2 MW to every other fighter within 2” and visible.',
  },
  {
    name: 'Merciless Onslaught',
    description: '1 AP: Before melee roll, glancing hits deal 2 damage for that attack.',
  },
];

const fighterAbilities = [
  { name: 'Counterstrike', cost: 4, description: 'When damaged in melee, deal 1 MW back per attack die that dealt damage.' },
  {
    name: 'Horrifying Dismemberment',
    cost: 2,
    description: 'Slaying an enemy in melee gives nearby enemies (6”) -1 AP for the turn.',
  },
  { name: 'Terrifying', cost: 3, description: 'Enemies within 1” suffer -2 to hit in close combat.' },
  { name: 'Expert Gunfighter', cost: 4, description: 'May use pistol shooting while within 1” of enemies.' },
  { name: 'Expert Dueller', cost: 4, description: 'Close combat weapons gain Reroll (SR).' },
  {
    name: 'Experienced Brawler',
    cost: 2,
    description: 'Ignores multi-engagement penalties and denies bonuses to enemies engaging with allies.',
  },
  {
    name: 'Null / Pariah',
    cost: 5,
    description: 'Cannot be targeted by psychic powers and blocks powers within 6”. Cannot be a psyker.',
  },
  { name: 'Zealot', cost: 3, description: 'Gains +1 to hit in melee if it charged this activation.' },
  { name: 'Fast', cost: 2, description: 'May perform one free Dash action during activation.' },
  {
    name: 'Hyper Aggressive',
    cost: 4,
    description: 'May perform two Shoot (pistols/light/medium) or two Close Combat actions per activation.',
  },
  {
    name: 'Gestalt Mind',
    cost: 2,
    description: 'Shares AP with other Gestalt fighters, up to 4 AP total.',
  },
  {
    name: 'Reanimation',
    cost: 4,
    description: 'Place a token when slain. On 5+ at turn start return with D3+2 HP once per game.',
  },
  {
    name: 'Vengeance',
    cost: 2,
    description: 'Enemies that slay your fighters gain tokens letting you upgrade hits to crits when attacking them.',
  },
  {
    name: 'Power from Pain',
    cost: 2,
    description: 'Gain PfP tokens when injuring/slaying; spend for +1 AP, heal D3+1, or Reroll (SR) until end of turn.',
  },
  { name: 'Ruthless', cost: 2, description: 'Can shoot into engagements; 1s-2s hit friendly fighters as normal damage.' },
  { name: 'Regenerate', cost: 4, description: 'Regains D3+1 HP at the start of its activation.' },
  {
    name: 'Extremely Resilient',
    dynamic: (state) => Math.ceil((state.fighter.stats?.hp || 0) * 0.33),
    description: 'Roll a D12 per damage suffered; on 9+ ignore that point of damage.',
  },
  { name: 'Unfettered Rage', cost: 4, description: 'If no crits are scored in melee, convert one normal hit to a crit.' },
  {
    name: 'Noxious Presence',
    cost: 4,
    description: 'Enemies within 3” reduce their DEF stat by 1 (stacks with others).',
  },
  {
    name: 'Scarred',
    cost: 3,
    description: 'Once per turn lose 1 HP to reroll a melee attack die; success deals +1 damage, fail loses 1 HP.',
  },
  {
    name: 'Born in Darkness',
    cost: 5,
    description: 'Cannot be targeted by shooting from ≥12”; cannot shoot targets ≥12” away.',
  },
  { name: 'Chem Specialist', cost: 3, description: 'Poison/Fire token damage from this fighter deals D3+1 instead.' },
  { name: 'Trench Warrior', cost: 4, description: 'Can Shoot even while Hidden.' },
  {
    name: 'Safeguard',
    cost: 3,
    description: 'Within objective range, weapons gain Reroll (SR).',
  },
  {
    name: 'Gunslinger',
    cost: 4,
    description: '1 AP: If no shoot action used yet, perform two free pistol shoot actions.',
  },
  {
    name: 'Head-taker',
    cost: 3,
    description: 'When killing in melee, increase crit damage by +2 for the rest of the battle.',
  },
  {
    name: 'Volatile Expiration',
    cost: 3,
    description: 'On death roll D12 (–2 within 1” of enemy); on 6+ each fighter within 2” suffers D3 MW.',
  },
  { name: 'Expendable', cost: 3, description: 'On death roll D12; on 6+ gain 1 FP.' },
  {
    name: 'Overwatch',
    cost: 4,
    description: 'If enemy ends move within 6” and visible, perform Shoot with -2 as counteraction (not within 1”).',
  },
  {
    name: 'Endless Horde',
    dynamic: (state) => state.fighter.stats?.hp || 0,
    description: 'Upon death return at rear deployment start of next turn. Only for fighters with ≤2 AP and ≤10 HP.',
  },
  { name: 'Agent', cost: 2, description: 'Interact actions cost -1 AP (min 0).' },
  {
    name: 'Veteran Astartes',
    cost: 10,
    description: 'May perform two Shoot or two melee actions (special/heavy shoot costs 2 AP). Counteracts with two different actions.',
  },
];

export function abilityCost(ability, state) {
  if (typeof ability.cost === 'number') return ability.cost;
  if (typeof ability.dynamic === 'function') return ability.dynamic(state) || 0;
  return 0;
}

function createOption({ name, description }, checked, inputType = 'checkbox', nameAttr) {
  const wrapper = document.createElement('label');
  wrapper.className = 'option';
  wrapper.innerHTML = `
    <span class="option__title">
      <span>${name}</span>
    </span>
    <span class="option__meta">${description}</span>
    <input type="${inputType}" name="${nameAttr}" value="${name}" ${checked ? 'checked' : ''} />
  `;
  return wrapper;
}

export const abilitiesModule = {
  id: 'abilities',
  title: 'Abilities',
  description: 'Assign leader auras and fighter skills. Leader abilities are free but limited; fighter abilities add to the point cost.',
  async render(container, state, notify) {
    const html = await templatePromise;
    container.innerHTML = html;

    if (!state.abilities.initialized) {
      state.abilities.leader = [];
      state.abilities.fighter = [];
      state.abilities.initialized = true;
    }

    const leaderList = container.querySelector('#leader-abilities');
    const fighterList = container.querySelector('#fighter-abilities');
    const leaderTotalEl = container.querySelector('#leader-abilities-total');
    const fighterTotalEl = container.querySelector('#fighter-abilities-total');
    this.fighterAbilityElements = {};
    this.fighterTotalEl = fighterTotalEl;
    this.leaderTotalEl = leaderTotalEl;

    function updateTotals() {
      const fighterTotal = (state.abilities.fighter || []).reduce((sum, name) => {
        const ability = fighterAbilities.find((entry) => entry.name === name);
        if (!ability) return sum;
        return sum + abilityCost(ability, state);
      }, 0);
      fighterTotalEl.textContent = `${fighterTotal} pts`;
      leaderTotalEl.textContent = '0 pts';
    }

    leaderList.innerHTML = '';
    const leaderSelected = new Set(state.abilities.leader || []);
    leaderAbilities.forEach((ability) => {
      const option = createOption(ability, leaderSelected.has(ability.name), 'checkbox', 'leader-ability');
      const checkbox = option.querySelector('input');
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          if (leaderSelected.size >= 2) {
            checkbox.checked = false;
            return;
          }
          leaderSelected.add(ability.name);
        } else {
          leaderSelected.delete(ability.name);
        }
        state.abilities.leader = Array.from(leaderSelected);
        notify();
      });
      leaderList.appendChild(option);
    });

    fighterList.innerHTML = '';
    const fighterSelected = new Set(state.abilities.fighter || []);
    fighterAbilities.forEach((ability) => {
      const checked = fighterSelected.has(ability.name);
      const option = document.createElement('label');
      option.className = 'option';
      const cost = abilityCost(ability, state);
      option.innerHTML = `
        <span class="option__title">
          <span>${ability.name}</span>
          <span>${cost} pts</span>
        </span>
        <span class="option__meta">${ability.description}</span>
        <input type="checkbox" value="${ability.name}" ${checked ? 'checked' : ''} />
      `;
      this.fighterAbilityElements[ability.name] = option;
      const checkbox = option.querySelector('input');
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          fighterSelected.add(ability.name);
        } else {
          fighterSelected.delete(ability.name);
        }
        state.abilities.fighter = Array.from(fighterSelected);
        updateTotals();
        notify();
      });
      fighterList.appendChild(option);
    });

    updateTotals();
  },

  update(state) {
    if (!this.fighterAbilityElements) return;
    Object.entries(this.fighterAbilityElements).forEach(([name, element]) => {
      const ability = fighterAbilities.find((entry) => entry.name === name);
      if (!ability) return;
      const costSpan = element.querySelector('.option__title span:last-child');
      if (costSpan) {
        costSpan.textContent = `${abilityCost(ability, state)} pts`;
      }
    });
    if (this.fighterTotalEl && this.leaderTotalEl) {
      const fighterTotal = (state.abilities.fighter || []).reduce((sum, name) => {
        const ability = fighterAbilities.find((entry) => entry.name === name);
        if (!ability) return sum;
        return sum + abilityCost(ability, state);
      }, 0);
      this.fighterTotalEl.textContent = `${fighterTotal} pts`;
      this.leaderTotalEl.textContent = '0 pts';
    }
  },

  getPoints(state) {
    return (state.abilities.fighter || []).reduce((sum, name) => {
      const ability = fighterAbilities.find((entry) => entry.name === name);
      if (!ability) return sum;
      return sum + abilityCost(ability, state);
    }, 0);
  },

  getSelectedDetails(state) {
    return {
      leader: leaderAbilities.filter((ability) => (state.abilities.leader || []).includes(ability.name)),
      fighter: fighterAbilities.filter((ability) => (state.abilities.fighter || []).includes(ability.name)),
    };
  },
};


import { weaponsModule } from '../weapons/weapons.js';
import { equipmentModule, computeEquipmentCost } from '../equipment/equipment.js';
import { psykerModule } from '../psyker/psyker.js';
import { abilitiesModule, abilityCost } from '../abilities/abilities.js';
import { featsModule } from '../feats/feats.js';

const templatePromise = fetch(new URL('./summary.html', import.meta.url)).then((response) =>
  response.text()
);

function formatWeapons(details) {
  const sections = [];
  Object.entries(details).forEach(([key, items]) => {
    if (!items || items.length === 0) return;
    const heading = key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase());
    const lines = items
      .map((item) => `${item.name} (${item.cost} pts${item.special ? `, ${item.special}` : ''})`)
      .join('\n');
    sections.push(`${heading}:\n${lines}`);
  });
  return sections.join('\n\n') || 'None';
}

function formatEquipment(items, state) {
  if (!items || items.length === 0) return 'None';
  return items
    .map((item) => `${item.name} (${computeEquipmentCost(item, state)} pts)`)
    .join('\n');
}

function formatAbilities(state, { leader, fighter }) {
  const parts = [];
  if (leader && leader.length) {
    parts.push(`Leader Abilities:\n${leader.map((ability) => `• ${ability.name}`).join('\n')}`);
  }
  if (fighter && fighter.length) {
    parts.push(
      `Fighter Abilities:\n${fighter
        .map((ability) => `• ${ability.name} (${abilityCost(ability, state)} pts)`)
        .join('\n')}`
    );
  }
  return parts.join('\n\n') || 'None';
}

function formatFeats(feats) {
  if (!feats || feats.length === 0) return 'None';
  return feats.map((feat) => `• ${feat.name} (${feat.category})`).join('\n');
}

function aggregateNotes(state) {
  const notes = [];
  if (state.fighter.notes) notes.push(`Background: ${state.fighter.notes}`);
  if (state.weapons.notes) notes.push(`Weapon Notes: ${state.weapons.notes}`);
  if (state.equipment.notes) notes.push(`Equipment Notes: ${state.equipment.notes}`);
  return notes.join('\n\n');
}

export const summaryModule = {
  id: 'summary',
  title: 'Summary & Export',
  description: 'Review the calculated point cost and export a text summary for your roster.',
  async render(container, state, notify) {
    const html = await templatePromise;
    container.innerHTML = html;
    this.summaryList = container.querySelector('#summary-content');
    this.summaryNotes = container.querySelector('#summary-notes');
    const copyBtn = container.querySelector('#copy-summary');
    copyBtn.addEventListener('click', () => {
      const text = this.summaryList.dataset.copy || '';
      navigator.clipboard.writeText(text).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy Summary';
        }, 1500);
      });
    });
    this.update(state);
  },

  update(state) {
    if (!this.summaryList || !this.summaryNotes) return;
    const weaponPoints = weaponsModule.getPoints(state);
    const equipmentPoints = equipmentModule.getPoints(state);
    const psykerPoints = psykerModule.getPoints(state);
    const abilityPoints = abilitiesModule.getPoints(state);
    const featsPoints = featsModule.getPoints(state);
    const totalPoints =
      (state.fighter.baseCost || 0) + weaponPoints + equipmentPoints + psykerPoints + abilityPoints + featsPoints;

    const summaryItems = [
      { label: 'Fighter Name', value: state.fighter.name || 'Unnamed fighter' },
      { label: 'Keywords', value: state.fighter.keywords || '—' },
      { label: 'Statline Cost', value: `${state.fighter.baseCost || 0} pts`, detail: (state.fighter.breakdown || []).join('\n') || 'Baseline stats' },
      { label: 'Weapons', value: `${weaponPoints} pts`, detail: formatWeapons(weaponsModule.getSelectedDetails(state)) },
      {
        label: 'Equipment',
        value: `${equipmentPoints} pts`,
        detail: formatEquipment(equipmentModule.getSelectedDetails(state), state),
      },
      {
        label: 'Psyker',
        value: `${psykerPoints} pts`,
        detail: (() => {
          const info = psykerModule.getSelectedDetails(state);
          if (!info || info.type.key === 'none') return 'Not a psyker';
          const powers = info.powers.map((power) => `• ${power.name} (Test ${power.difficulty})`).join('\n');
          return `${info.type.name}\n${powers}`;
        })(),
      },
      {
        label: 'Abilities',
        value: `${abilityPoints} pts`,
        detail: (() => {
          const detail = abilitiesModule.getSelectedDetails(state);
          return formatAbilities(state, detail);
        })(),
      },
      { label: 'Feats', value: '0 pts', detail: formatFeats(featsModule.getSelectedDetails(state)) },
      { label: 'Total Points', value: `${totalPoints} pts` },
    ];

    this.summaryList.innerHTML = '';
    const copyLines = [];
    summaryItems.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'summary__item';
      const label = document.createElement('span');
      label.textContent = item.label;
      const value = document.createElement('strong');
      value.textContent = item.value;
      row.appendChild(label);
      row.appendChild(value);
      this.summaryList.appendChild(row);
      copyLines.push(`${item.label}: ${item.value}`);
      if (item.detail) {
        const detailBlock = document.createElement('pre');
        detailBlock.textContent = item.detail;
        detailBlock.className = 'summary__detail';
        this.summaryList.appendChild(detailBlock);
        copyLines.push(item.detail);
      }
    });

    const notesText = aggregateNotes(state) || 'Add narrative notes above to include them here.';
    this.summaryNotes.innerHTML = `<h3>Notes</h3><p>${notesText.replace(/\n/g, '<br/>')}</p>`;
    copyLines.push('Notes:');
    copyLines.push(notesText);
    this.summaryList.dataset.copy = copyLines.join('\n');
  },
};


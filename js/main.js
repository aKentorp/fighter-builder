import { statlineModule } from '../modules/statline/statline.js';
import { weaponsModule } from '../modules/weapons/weapons.js';
import { equipmentModule } from '../modules/equipment/equipment.js';
import { psykerModule } from '../modules/psyker/psyker.js';
import { abilitiesModule } from '../modules/abilities/abilities.js';
import { featsModule } from '../modules/feats/feats.js';
import { summaryModule } from '../modules/summary/summary.js';

const state = {
  fighter: {},
  weapons: {},
  equipment: {},
  psyker: {},
  abilities: {},
  feats: {},
};

const modules = [
  statlineModule,
  weaponsModule,
  equipmentModule,
  psykerModule,
  abilitiesModule,
  featsModule,
  summaryModule,
];

const builderRoot = document.getElementById('encounter28-builder');
const template = document.getElementById('module-loader');

function notify() {
  if (typeof equipmentModule.update === 'function') {
    equipmentModule.update(state);
  }
  if (typeof abilitiesModule.update === 'function') {
    abilitiesModule.update(state);
  }
  if (typeof summaryModule.update === 'function') {
    summaryModule.update(state);
  }
}

async function init() {
  for (const [index, module] of modules.entries()) {
    const clone = template.content.firstElementChild.cloneNode(true);
    clone.querySelector('.module__title').textContent = module.title;
    clone.querySelector('.module__description').textContent = module.description || '';
    const container = clone.querySelector('.module__content');
    builderRoot.appendChild(clone);
    await module.render(container, state, notify);
  }
  notify();
}

init();

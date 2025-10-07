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

function createModuleAccordion(module, index) {
  const details = document.createElement('details');
  details.className = 'module';
  if (index === 0) {
    details.setAttribute('open', '');
  }

  const summary = document.createElement('summary');
  summary.className = 'module__summary';

  const summaryText = document.createElement('div');
  summaryText.className = 'module__summary-text';

  const title = document.createElement('h2');
  title.className = 'module__title';
  title.textContent = module.title;
  summaryText.appendChild(title);

  if (module.description) {
    const description = document.createElement('p');
    description.className = 'module__description';
    description.textContent = module.description;
    summaryText.appendChild(description);
  }

  const chevron = document.createElement('span');
  chevron.className = 'module__chevron';
  chevron.setAttribute('aria-hidden', 'true');

  summary.append(summaryText, chevron);

  const content = document.createElement('div');
  content.className = 'module__content';

  details.append(summary, content);
  builderRoot.appendChild(details);

  return { details, content };
}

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
    const { content } = createModuleAccordion(module, index);
    await module.render(content, state, notify);
  }
  notify();
}

init();

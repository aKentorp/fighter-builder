const templatePromise = fetch(new URL('./weapons.html', import.meta.url)).then((response) =>
  response.text()
);

const closeCombatWeapons = [
  { name: 'Fists/Claws', atk: 'User', hit: 'User', dmg: '2/3', special: '—', cost: 0 },
  { name: 'Beast Claws/Bite', atk: 'User', hit: 'User', dmg: '3/4', special: '—', cost: 2 },
  { name: 'Big Blade/Axe', atk: 'User', hit: 'User', dmg: '3/5', special: '—', cost: 3 },
  { name: 'Big Chainblade', atk: 'User', hit: 'User', dmg: '5/6', special: '—', cost: 5 },
  { name: 'Blade/Axe', atk: 'User', hit: 'User', dmg: '3/4', special: '—', cost: 2 },
  { name: 'Chainsword', atk: 'User', hit: 'User', dmg: '4/5', special: '—', cost: 4 },
  { name: 'Huge Hammer/Axe/Blade', atk: 'User', hit: 'User', dmg: '5/6', special: 'Reroll (1)', cost: 6 },
  { name: 'Monstrous Claws', atk: 'User', hit: 'User', dmg: '5/6', special: 'MW (1)', cost: 6 },
  { name: 'Poisoned Knife', atk: 'User', hit: 'User', dmg: '3/4', special: 'Poison', cost: 3 },
  { name: 'Poisoned Weapon', atk: 'User', hit: 'User', dmg: '4/5', special: 'Poison, Reroll (SR)', cost: 6 },
  { name: 'Power Fist', atk: 'User', hit: 'User', dmg: '5/7', special: 'Crits on 9+, MW (1), -2 Hit', cost: 7 },
  { name: 'Power Knife', atk: 'User', hit: 'User', dmg: '3/5', special: 'Crits on 9+', cost: 4 },
  { name: 'Power Rapier', atk: 'User', hit: 'User', dmg: '4/5', special: 'Crits on 9+', cost: 6 },
  { name: 'Power Weapon', atk: 'User', hit: 'User', dmg: '4/6', special: 'Crits on 9+', cost: 7 },
  { name: 'Psychic Staff', atk: 'User', hit: 'User', dmg: '4/6', special: 'Crits on 9+, Fire', cost: 8 },
  { name: 'Thunder Hammer', atk: 'User', hit: 'User', dmg: '5/7', special: 'Crits on 9+, MW (2), -2 Hit', cost: 8 },
];

const pistolsAndGrenades = [
  { name: 'Arc Pistol', atk: 4, hit: 'User', dmg: '4/5', special: 'Rng 8”, Piercing (-3)', cost: 4 },
  { name: 'Auto/Laspistol', atk: 4, hit: 'User', dmg: '2/3', special: 'Rng 8”', cost: 2 },
  { name: 'Bolt Pistol', atk: 4, hit: 'User', dmg: '3/4', special: 'Rng 8”, Piercing Crits (-2)', cost: 3 },
  { name: 'Hand Flamer', atk: 4, hit: 'User+2', dmg: '3/4', special: 'Rng 6”, Ignores Cover, Torrent (1”), Fire', cost: 5 },
  { name: 'Melta Pistol', atk: 4, hit: 'User', dmg: '6/3', special: 'Rng 3”, Piercing (-5), MW (4)', cost: 7 },
  { name: 'Phosphor Blast Pistol', atk: 4, hit: 'User', dmg: '3/4', special: 'Rng 8", Blast (1”)', cost: 4 },
  { name: 'Plasma Pistol (Standard)', atk: 4, hit: 'User', dmg: '5/6', special: 'Rng 8”, Piercing (-3), Crits on 9+', cost: 7 },
  { name: 'Plasma Pistol (Supercharged)', atk: 4, hit: 'User', dmg: '6/6', special: 'Rng 8”, Piercing (-4), Crits on 9+, Risky', cost: 7 },
  { name: 'Rokkit Pistol', atk: 6, hit: 'User', dmg: '4/5', special: 'Rng 8", Blast (1”)', cost: 7 },
  { name: 'Slugga', atk: 6, hit: 'User', dmg: '1/2', special: 'Rng 8”', cost: 2 },
  { name: 'Warpflame Pistol', atk: 4, hit: 'User+2', dmg: '3/4', special: 'Rng 6”, Ignores Cover, Piercing (-2), Torrent (1”), Fire', cost: 6 },
  { name: 'Frag Grenade', atk: 4, hit: 'User-2', dmg: '2/4', special: 'Rng 6", Blast (2”), Ignores Cover, One Use', cost: 2 },
  { name: 'Krak Grenade', atk: 4, hit: 'User-2', dmg: '4/5', special: 'Rng 6”, Piercing (-2), Ignores Cover, One Use', cost: 2 },
  { name: 'Melta Bomb', atk: 4, hit: 'User-2', dmg: '5/6', special: 'Rng 6", Blast (2”), Piercing (-2), One Use, 2 AP', cost: 4 },
];

const lightMediumWeapons = [
  { name: 'Auto/Lasgun', atk: 4, hit: 'User', dmg: '2/3', special: '—', cost: 3 },
  { name: 'Bolt Gun', atk: 4, hit: 'User', dmg: '3/4', special: 'Piercing Crits (-2)', cost: 4 },
  { name: 'Gauss Blaster', atk: 4, hit: 'User', dmg: '4/5', special: 'Piercing (-2)', cost: 5 },
  { name: 'Heavy Shotgun', atk: 4, hit: '3+', dmg: '4/4', special: 'Rng 6”', cost: 4 },
  { name: 'Inferno Bolt Gun', atk: 4, hit: 'User', dmg: '3/4', special: 'Piercing (-2)', cost: 5 },
  { name: 'Ion Rifle', atk: 4, hit: 'User', dmg: '4/5', special: 'Piercing Crits (-2)', cost: 5 },
  { name: 'Neutron Blaster', atk: 4, hit: 'User', dmg: '3/3', special: 'MW (2)', cost: 6 },
  { name: 'Pulse Carbine', atk: 4, hit: 'User', dmg: '4/5', special: 'Reroll (1)', cost: 5 },
  { name: 'Shotgun', atk: 4, hit: '3+', dmg: '3/3', special: 'Rng 6”', cost: 3 },
  { name: 'Tesla Carbine', atk: 5, hit: 'User', dmg: '3/3', special: 'Deals MW (2) within 2” of target', cost: 6 },
];

const specialWeapons = [
  { name: 'Flamer', atk: 4, hit: 'User+2', dmg: '4/4', special: 'Rng 10”, Ignores Cover, Torrent (2”), Fire', cost: 10 },
  { name: 'Grenade Launcher (Frag)', atk: 4, hit: 'User', dmg: '2/4', special: 'Blast (2”)', cost: 10 },
  { name: 'Grenade Launcher (Krak)', atk: 4, hit: 'User', dmg: '4/5', special: 'Piercing (-2)', cost: 10 },
  { name: 'Melta Gun', atk: 4, hit: 'User', dmg: '6/3', special: 'Rng 6”, Piercing (-5), MW (4)', cost: 10 },
  { name: 'Neutron Rail Rifle', atk: 4, hit: 'User', dmg: '4/4', special: 'MW (2)', cost: 7 },
  { name: 'Plasma Gun (Standard)', atk: 4, hit: 'User', dmg: '5/6', special: 'Piercing (-3), Crits on 9+', cost: 10 },
  { name: 'Plasma Gun (Supercharged)', atk: 4, hit: 'User', dmg: '6/6', special: 'Piercing (-4), Crits on 9+, Risky', cost: 10 },
  { name: 'Scoped Big Shoota', atk: 5, hit: 'User+1', dmg: '3/3', special: 'MW (2), Heavy', cost: 10 },
  { name: 'Shredder', atk: 4, hit: 'User', dmg: '4/5', special: 'Piercing (-3)', cost: 9 },
  { name: 'Sniper Rifle', atk: 4, hit: 'User+1', dmg: '3/3', special: 'Piercing (-2), Ignores Cover, MW (3)', cost: 12 },
  { name: 'Synaptic Disintegrator', atk: 4, hit: 'User+1', dmg: '4/3', special: 'Piercing (-2), Ignores Cover, MW (2)', cost: 14 },
  { name: 'Warpflamer', atk: 4, hit: 'User+2', dmg: '4/4', special: 'Rng 8”, Ignores Cover, Torrent (2”), Piercing (-2), Fire', cost: 7 },
];

const heavyWeapons = [
  { name: '‘Eavy Rokkit Launcha', atk: 6, hit: 'User+2', dmg: '4/5', special: 'Blast (1”), Heavy (Dash)', cost: 13 },
  { name: 'Big Shoota', atk: 6, hit: 'User', dmg: '3/4', special: '—', cost: 7 },
  { name: 'Chaincannon', atk: 6, hit: 'User', dmg: '4/4', special: 'Reroll (1), Heavy (Dash)', cost: 10 },
  { name: 'Frag Cannon (Shell)', atk: 4, hit: 'User', dmg: '5/7', special: 'Piercing (-3)', cost: 10 },
  { name: 'Frag Cannon (Shrapnel)', atk: 5, hit: 'User', dmg: '4/5', special: 'Blast (2”)', cost: 10 },
  { name: 'Heavy Bolter', atk: 5, hit: 'User', dmg: '5/6', special: 'Reroll (1), Heavy (Dash)', cost: 10 },
  { name: 'Heavy Stubber', atk: 5, hit: 'User', dmg: '4/5', special: 'Heavy (Dash)', cost: 6 },
  { name: 'Lascannon', atk: 4, hit: 'User', dmg: '6/7', special: 'Piercing (-2), MW (2), Heavy (Dash)', cost: 10 },
  { name: 'Missile Launcher (Krak)', atk: 4, hit: 'User', dmg: '6/7', special: 'Piercing (-4), Heavy (Dash)', cost: 10 },
  { name: 'Missile Launcher (Frag)', atk: 4, hit: 'User', dmg: '3/5', special: 'Blast (2”), Piercing Crits (-2), Heavy (Dash)', cost: 10 },
  { name: 'Multi Melta', atk: 4, hit: 'User', dmg: '6/3', special: 'MW (4), Heavy (Dash), Piercing (-5)', cost: 13 },
  { name: 'Plasma Cannon (Standard)', atk: 4, hit: 'User', dmg: '5/6', special: 'Blast (2”), Piercing (-3), Heavy (Dash)', cost: 12 },
  { name: 'Plasma Cannon (Supercharged)', atk: 4, hit: 'User', dmg: '6/6', special: 'Blast (2”), Piercing (-3), Heavy (Dash), Risky', cost: 12 },
  { name: 'Rokkit Launcha', atk: 6, hit: 'User', dmg: '4/5', special: 'Blast (1”)', cost: 9 },
  { name: 'Shuriken Cannon', atk: 5, hit: 'User', dmg: '4/5', special: '—', cost: 7 },
  { name: 'Soulreaper Cannon', atk: 6, hit: 'User', dmg: '4/5', special: 'Piercing Crits (-2)', cost: 12 },
  { name: 'Wraith Cannon', atk: 4, hit: 'User', dmg: '6/3', special: 'MW (3), Heavy (Dash), Piercing (-4), Crits on 9+', cost: 13 },
];

const categories = [
  { key: 'closeCombat', titleId: 'cc-total', containerId: 'cc-options', items: closeCombatWeapons },
  { key: 'pistols', titleId: 'pistol-total', containerId: 'pistol-options', items: pistolsAndGrenades },
  { key: 'lightMedium', titleId: 'light-total', containerId: 'light-options', items: lightMediumWeapons },
  { key: 'special', titleId: 'special-total', containerId: 'special-options', items: specialWeapons },
  { key: 'heavy', titleId: 'heavy-total', containerId: 'heavy-options', items: heavyWeapons },
];

function createOption(item, name, checked) {
  const wrapper = document.createElement('label');
  wrapper.className = 'option';
  wrapper.innerHTML = `
    <span class="option__title">
      <span>${item.name}</span>
      <span>${item.cost} pts</span>
    </span>
    <span class="option__meta">ATK ${item.atk} • Hit ${item.hit} • DMG ${item.dmg}${
      item.special && item.special !== '—' ? ` • ${item.special}` : ''
    }</span>
    <input type="checkbox" name="${name}" value="${item.name}" ${checked ? 'checked' : ''} />
  `;
  return wrapper;
}

export const weaponsModule = {
  id: 'weapons',
  title: 'Weapons & Loadout',
  description: 'Select close combat, pistol, ranged, special and heavy weapons for this fighter.',
  async render(container, state, notify) {
    const html = await templatePromise;
    container.innerHTML = html;

    if (!state.weapons.initialized) {
      state.weapons.closeCombat = [];
      state.weapons.pistols = [];
      state.weapons.lightMedium = [];
      state.weapons.special = [];
      state.weapons.heavy = [];
      state.weapons.notes = '';
      state.weapons.initialized = true;
    }

    categories.forEach(({ key, titleId, containerId, items }) => {
      const listEl = container.querySelector(`#${containerId}`);
      const totalEl = container.querySelector(`#${titleId}`);
      listEl.innerHTML = '';
      const inputName = `${key}-option`;
      const selected = new Set(state.weapons[key] || []);
      items.forEach((item) => {
        const optionEl = createOption(item, inputName, selected.has(item.name));
        const checkbox = optionEl.querySelector('input');
        checkbox.addEventListener('change', () => {
          const selection = new Set(state.weapons[key] || []);
          if (checkbox.checked) {
            selection.add(item.name);
          } else {
            selection.delete(item.name);
          }
          state.weapons[key] = Array.from(selection);
          updateTotals();
          notify();
        });
        listEl.appendChild(optionEl);
      });

      function updateTotals() {
        const selection = new Set(state.weapons[key] || []);
        const total = items
          .filter((item) => selection.has(item.name))
          .reduce((sum, item) => sum + item.cost, 0);
        totalEl.textContent = `${total} pts`;
      }

      updateTotals();
    });

    const notesArea = container.querySelector('#weapon-notes');
    notesArea.value = state.weapons.notes || '';
    notesArea.addEventListener('input', () => {
      state.weapons.notes = notesArea.value;
      notify();
    });
  },

  getPoints(state) {
    return categories.reduce((total, { key, items }) => {
      const selected = new Set(state.weapons[key] || []);
      const categoryPoints = items
        .filter((item) => selected.has(item.name))
        .reduce((sum, item) => sum + item.cost, 0);
      return total + categoryPoints;
    }, 0);
  },

  getSelectedDetails(state) {
    const detail = {};
    categories.forEach(({ key, items }) => {
      const selected = new Set(state.weapons[key] || []);
      detail[key] = items.filter((item) => selected.has(item.name));
    });
    return detail;
  },
};


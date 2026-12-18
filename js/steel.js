(() => {
  'use strict';
  const fields = ['target', 'steel', 'iron', 'pig', 'flux', 'fuel'];
  const validCount = v => Number.isInteger(v) && v >= 0 && v <= 99999;
  function plan(stock) {
    if (!stock || fields.some(key => !validCount(stock[key])) ||
        !['normal', 'magma'].includes(stock.smelter)) {
      throw new RangeError('Enter whole counts from 0 to 99,999 and choose a smelter.');
    }
    const steelJobs = Math.ceil(Math.max(0, stock.target - stock.steel) / 2);
    const pigJobs = Math.max(0, steelJobs - stock.pig);
    const steelMade = 2 * steelJobs;
    const finalSteel = stock.steel + steelMade;
    const jobs = pigJobs + steelJobs;
    // Each job uses a carbon bar. Only a fuel-fired smelter also burns one for heat.
    const fuelPerJob = stock.smelter === 'normal' ? 2 : 1;
    const fuelNeeded = jobs * fuelPerJob;
    // A stored pig iron bar buys a one-job finish. Each later pair needs two jobs.
    const slots = Math.min(stock.iron, stock.flux, Math.floor(stock.fuel / fuelPerJob));
    const direct = Math.min(slots, stock.pig);
    const now = Math.min(steelJobs, direct + Math.floor((slots - direct) / 2));
    return {
      now, prepNow: Math.max(0, now - stock.pig),
      steelJobs, pigJobs, steelMade, finalSteel, extra: finalSteel - stock.target,
      ironNeeded: jobs, fluxNeeded: jobs, fuelNeeded,
      ironShort: Math.max(0, jobs - stock.iron),
      fluxShort: Math.max(0, jobs - stock.flux),
      fuelShort: Math.max(0, fuelNeeded - stock.fuel)
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = {plan};
  if (typeof document === 'undefined') return;
  const form = document.getElementById('steel-form');
  if (!form) return;
  const result = document.getElementById('steel-result');
  const error = document.getElementById('steel-error');
  const status = document.getElementById('steel-status');
  const instruction = document.getElementById('steel-order');
  const heat = document.getElementById('steel-heat');
  const outputs = result.querySelectorAll('[data-result]');

  function update() {
    const stock = {};
    const invalid = [];
    for (const name of fields) {
      const input = form.elements[name];
      const n = Number(input.value);
      const valid = /^\d+$/.test(input.value) && validCount(n) && input.validity.valid;
      input.setAttribute('aria-invalid', String(!valid));
      if (!valid) invalid.push(input.labels[0].textContent.trim());
      stock[name] = n;
    }
    stock.smelter = form.elements.smelter.value;
    const badSmelter = !['normal', 'magma'].includes(stock.smelter);
    form.elements.smelter.setAttribute('aria-invalid', String(badSmelter));
    result.hidden = Boolean(invalid.length || badSmelter);
    error.hidden = !result.hidden;
    error.textContent = [
      invalid.length ? `Enter a whole number from 0 to 99,999 for ${invalid.join(', ')}.` : '',
      badSmelter ? 'Choose a smelter.' : ''
    ].filter(Boolean).join(' ');
    if (result.hidden) return;

    const p = plan(stock);
    for (const cell of outputs) cell.textContent = String(p[cell.dataset.result]);
    const short = p.ironShort + p.fluxShort + p.fuelShort > 0;
    status.textContent = !p.steelJobs ? 'Target already met' :
      short ? 'Gather the missing materials first' : 'Enough materials for this batch';
    status.dataset.state = short ? 'short' : 'ready';
    const jobs = p.pigJobs + p.steelJobs;
    const jobText = (n, type) => `${n} ${type} job${n === 1 ? '' : 's'}`;
    instruction.textContent = !p.steelJobs ? 'Keep your current stock. No smelting is needed.' :
      p.pigJobs ? `Queue ${jobText(p.pigJobs, 'pig iron')} first, then ${jobText(p.steelJobs, 'steel')}.` :
        `Use stored pig iron. Queue ${jobText(p.steelJobs, 'steel')}.`;
    heat.textContent = `Fuel breakdown · ${jobs} for carbon + ${p.fuelNeeded - jobs} for heat.`;
    const partial = document.getElementById('steel-partial');
    partial.hidden = !short;
    partial.textContent = !p.now ? 'Current stock cannot finish a pair of steel bars. Keep one ordinary iron bar for the final reaction.' :
      `Smelt now instead: ${p.prepNow ? jobText(p.prepNow, 'pig iron') + ' then ' : ''}${jobText(p.now, 'steel')} brings your total to ${stock.steel + 2 * p.now} bars. Recount before ordering the rest.`;
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  form.addEventListener('submit', e => {
    e.preventDefault();
    update();
    form.querySelector('[aria-invalid="true"]')?.focus();
  });
  update();
  form.hidden = false;
})();

// @ts-check

// TODO : importer calculateEnergy et multiplyEnergy depuis energie.js
// TODO : importer formatResult depuis messages.js
import { calculateEnergy, multiplyEnergy } from "./energie.js";
import { formatResult } from "./messages";
/**
 * Crée une synthèse à partir d'une énergie de base et d'un bonus.
 *
 * @param {string} name
 * @param {number} base énergie de base
 * @param {number} bonus énergie bonus
 * @returns {string}
 */
export function createSynthesis(name, base, bonus = 0) {
  let energy = calculateEnergy(base, bonus);
  return formatResult(name, energy);
}

/**
 * Crée une synthèse avec une énergie multipliée.
 *
 * @param {string} name
 * @param {number} base
 * @param {number} factor
 * @returns {string}
 */
export function createBoostedSynthesis(name, base, factor = 2) {
  let energy = multiplyEnergy(base, factor);
  return formatResult(name, energy);
}

// @ts-check

/**
 * Calcule une énergie en ajoutant un bonus.
 *
 * @param {Number} base
 * @param {Number} bonus
 * @returns {Number}
 */
export function calculateEnergy(base, bonus = 0) {
  return base + bonus;
}

/**
 * Multiplie une énergie par un facteur.
 *
 * @param {Number} energy
 * @param {Number} factor multiplicateur d'énergie
 * @returns {Number}
 */
export function multiplyEnergy(energy, factor = 2) {
  return energy * factor;
}

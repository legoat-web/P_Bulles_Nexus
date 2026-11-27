// @ts-check

/**
 * Double une charge.
 *
 * @param {Number} charge
 * @returns {Number} retourne le double de la charge
 */
export function doubleCharge(charge) {
  return charge * 2;
}

/**
 * Calcule une puissance à partir d'une base et d'un multiplicateur.
 *
 * @param {Number} base
 * @param {Number} multiplier
 * @returns {Number}
 */
export function forgePower(base, multiplier) {
  return base * multiplier;
}

/**
 * Stabilise une énergie avec un facteur, égal à 2 par défaut.
 *
 * @param {Number} energy
 * @param {Number} factor vaut par défaut 2
 * @returns {Number}
 */
export function stabilizeEnergy(energy, factor = 2) {
  return energy * factor;
}

/**
 * Construit un message de la Forge.
 *
 * @param {string} element
 * @param {string} prefix
 * @returns {string}
 */
export function forgeMessage(element, prefix = "Forge") {
  return `${prefix} : ${element}`;
}

/**
 * Calcule l'énergie restante après une perte.
 *
 * @param {Number} energy
 * @param {Number} loss perte d'énergie
 * @returns {Number} retourne l'énergie restante
 */
export function calculateOutput(energy, loss) {
  return energy - loss;
}

/**
 * Calcule puis amplifie l'énergie restante.
 *
 * @param {Number} energy
 * @param {Number} loss
 * @param {Number} factor
 * @returns {Number} retourne l'énergie après une perte et la multiplication par 2 de cette énergie
 */
export function boostedOutput(energy, loss, factor = 2) {
  let value = calculateOutput(energy, loss);
  value = stabilizeEnergy(value, factor); // on met value à la place d'energy car value a été modifié par la fonction d'avant et pas energy
  return value;
}

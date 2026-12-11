// @ts-check

// TODO : importer calculateOutput depuis ../catalyseur/catalyseur.js
import { calculateOutput } from "../catalyseur/catalyseur.js";
/**
 * Crée un réservoir vide.
 *
 * @param {string} name
 * @param {Number} capacity
 * @returns {object}
 */
export function createReservoir(name, capacity) {
  return {
    name: name,
    capacity: capacity,
    level: 0,
    history: [],
  };
}

/**
 * Remplit un réservoir sans dépasser sa capacité.
 * Le réservoir reçu est modifié.
 */
/**
 *
 * @param {*} reservoir
 * @param {*} amount
 * @returns {Number}
 */
export function fillReservoir(reservoir, amount) {
  if (amount <= 0) {
    throw new Error("Quantité invalide");
  }

  let result;
  if (amount < reservoir.capacity - reservoir.level) {
    result = amount;
  } else {
    result = reservoir.capacity - reservoir.level;
  }

  if (result > 0) {
    reservoir.level += result;
    reservoir.history.push(result);
  }

  return result;
}

/**
 * Vide un réservoir sans descendre sous zéro.
 * Le réservoir reçu est modifié.
 */
export function drainReservoir(reservoir, amount) {
  if (amount <= 0) {
    throw new Error("Quantité invalide");
  }

  let result;

  if (amount < reservoir.level) {
    result = amount;
  } else {
    result = reservoir.level;
  }

  if (result > 0) {
    reservoir.level -= result;
    reservoir.history.push(-result);
  }

  return result;
}

/**
 * Applique une fuite à plusieurs réservoirs.
 * Les réservoirs reçus sont modifiés.
 */
export function applyLeak(reservoirs, loss) {
  // réservoirs contient plusieurs réservoirs
  // si il descend sous 0, il vaut 0
  // la perte réelle est enregistrée dans history seuelement si elle est supérieure à 0.

  // A COMPRENDRE LE PROBLEME
  for (const x of reservoirs) {
    calculateOutput(x.level, loss);
    if (x.level < 0) x.level === 0;

    x.history.push(-x.level);
  }
}

/**
 * Transfère de l'énergie d'un réservoir à un autre.
 * Les deux réservoirs sont modifiés.
 */
export function transferEnergy(source, target, amount) {
  // TODO
}

/**
 * Remet un réservoir à zéro et retourne ce même réservoir.
 */
export function resetReservoir(reservoir) {
  // TODO
}

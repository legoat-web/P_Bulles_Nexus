// @ts-check

// TODO : importer sumFragments et averageFragments depuis ../fragments-energie/fragments.js
import {
  sumFragments,
  averageFragments,
  countFragments,
} from "../fragments-energie/fragments.js";
/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 *
 * @param {string} name
 * @param  {...any} ingredients
 * @returns {object}
 */
export function createFormula(name, ...ingredients) {
  return {
    name: name,
    ingredients: ingredients,
    energy: sumFragments(...ingredients),
  };
}

/**
 * Répartit une énergie en parts égales.
 *
 * @param {Number} energy
 * @param {Number} parts diviseur
 * @returns {Object} Retourne le nombre d'énergie par part et le reste
 */
export function splitEnergy(energy, parts) {
  let remainder = energy % parts;
  return {
    share: (energy - remainder) / parts,
    remainder: remainder,
  };
}

/**
 * Analyse les ingrédients d'une formule.
 * @param {*} formula
 * @returns {...*}
 */
export function analyzeFormula(formula) {
  let ingredients = formula.ingredients;
  let max = null;
  let min = null;
  /* A CORRIGER */
  for (let x of ingredients) {
    if (x < min || min == null) {
      min = x;
    }
    if (x > max) {
      max = x;
    }
  }
  if (ingredients.length === 0) {
    return {
      name: formula.name,
      count: 0,
      min: null,
      max: null,
      average: null,
    };
  }
  return {
    name: formula.name,
    count: ingredients.length,
    min: min,
    max: max,
    average: averageFragments(...ingredients),
  };
}

/**
 * Compare l'énergie de deux formules.
 *
 * @param {*} first première formule
 * @param {*} second deuxième formule
 * @returns {object} retourne un objet qui contient le gap et la personne la plus forte
 */
export function compareFormulas(first, second) {
  let gap; // écart entre first et second en somme des ingrédients
  let firstIngredients = sumFragments(...first.ingredients); // opérateur spread obligatoire sinon il ne prendrai pas tous les ingrédients
  let secondIngredients = sumFragments(...second.ingredients);
  let strongest; // qui est le plus fort en first et second

  gap = Math.abs(firstIngredients - secondIngredients); // toujours positif

  if (firstIngredients > secondIngredients) {
    strongest = first.name;
  } else if (secondIngredients > firstIngredients) {
    strongest = second.name;
  } else {
    // cas d'égalité
    strongest = null;
  }
  const obj = {
    gap: gap,
    strongest: strongest,
  };
  return obj;
}
/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 *
 * @param {string} name Nom de la formule fusionnée
 * @param {*} first
 * @param {*} second
 * @returns {object}
 */
export function fuseFormulas(name, first, second) {
  return createFormula(name, ...first.ingredients, ...second.ingredients);
}

// @ts-check

// TODO : importer sumFragments et averageFragments depuis ../fragments-energie/fragments.js
import {
  sumFragments,
  averageFragments,
  countFragments,
} from "../fragments-energie/fragments.js";
/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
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
 */
export function compareFormulas(first, second) {
  let gap; // écart entre first et second en somme des ingrédients
  let firstIngredients = sumFragments(first.ingredients);
  let secondIngredients = sumFragments(second.ingredients);

  return `strongest: ${second.name}, gap :`;
}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 */
export function fuseFormulas(name, first, second) {
  // TODO
}

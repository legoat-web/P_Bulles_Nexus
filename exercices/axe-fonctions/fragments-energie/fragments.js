// @ts-check

/**
 * Additionne un nombre variable de fragments d'énergie.
 *
 * @param  {...Number} fragments
 * @returns {number}
 */
export function sumFragments(...fragments) {
  let sum = 0;
  for (const x of fragments) {
    sum += x;
  }
  return sum;
}

/**
 * Compte le nombre de fragments reçus.
 *
 * @param  {...Number} fragments
 * @returns {Number}
 */
export function countFragments(...fragments) {
  return fragments.length;
}

/**
 * Calcule la moyenne des fragments reçus.
 *
 * @param  {...Number} fragments
 * @returns {Number}
 */
export function averageFragments(...fragments) {
  return sumFragments(...fragments) / fragments.length;
}

/**
 * Ajoute la somme des fragments à une valeur de base.
 *
 * @param {Number} base
 * @param  {...Number} fragments
 * @returns {Number} retourne la somme des fragments + valeur de base
 */
export function totalWithBase(base, ...fragments) {
  return base + sumFragments(...fragments);
}

/**
 * Construit un libellé indiquant le nombre de valeurs.
 *
 * @param {string} name Nom du fragment
 * @param  {...Number} values Fragments
 * @returns {string}
 */
export function formulaLabel(name, ...values) {
  return `${name} : ${countFragments(...values)} valeurs`;
}

/**
 * Prépare un résumé contenant la somme des valeurs.
 *
 * @param {string} name Nom du fragment
 * @param  {...Number} values Fragments
 * @returns {string} Retroune "Nom = Total"
 */
export function prepareMixture(name, ...values) {
  let total = sumFragments(...values);
  return `${name} = ${total}`;
}

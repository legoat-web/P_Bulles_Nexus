// @ts-check

/**
 * Représente une découverte conservée dans les Archives.
 */
export class Discovery {
  /**
   * Crée une nouvelle découverte.
   */
  constructor(name, date, importance) {
    this.name = name,
    this.date = date,
    this.importance = importance
  }

  /**
   * Indique si la découverte est importante.
   */
  isImportant() {
    return this.importance >= 4;
  }

  /**
   * Retourne l'année de la découverte.
   */
  year() {
    let year = new Date(this.date).getFullYear();
    return year;
  }
}


/**
 * Calcule le nombre de jours entre deux dates.
 */
export function daysBetween(date1, date2) {
  const difference =  (1000 * 60 * 60 * 24);
  let dayDate1 = date1.getTime() / difference;
  let dayDate2 = date2.getTime() / difference
  return Math.abs(dayDate1 - dayDate2);
}

/**
 * Recherche une découverte par son nom.
 */
export function findDiscovery(discoveries, name) {
  const found = discoveries.find(e => e.name === name);
  return found;
}

/**
 * Construit un résumé d'une découverte.
 */
export function discoverySummary(discovery) {
  const year = new Date(discovery.date).getFullYear();
  return `${discovery.name} - ${year}`
}


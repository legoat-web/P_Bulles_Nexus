// @ts-check

import {
  createArtifact,
  artifactLabel,
  fromJson,
} from "../fiches-artefacts/artefacts.js";
import {
  isArchiveCode,
  normalizeArtifactName,
} from "../inventaire-archives/inventaire.js";
/**
 * Transforme une ligne du registre en fiche d'artefact.
 */
export function parseEntry(line) {
  // words[0] = "ARC-12" (id), words[1] = nom, words[2] = pouvoir

  let words = line.split(";").map((x) => x.trim());
  let id = words[0]; // "ARC-12"
  let idWithoutText = id.replace("ARC-", ""); // 12
  let name = words[1];
  let power = words[2];

  if (!isArchiveCode(id)) {
    throw new Error(`Code invalide : ${id}`);
  } else if (isNaN(power)) {
    throw new Error(`Puissance invalide : ${name}`);
  }

  return createArtifact(Number(idWithoutText), name, Number(power));
}

/**
 * Construit le registre à partir d'un texte de plusieurs lignes.
 */
export function buildRegistry(text) {
  let trimText = text.split("\n").filter((x) => x.trim() !== "");
  let lines = [];
  for (let line of trimText) {
    lines.push(parseEntry(line));
  }
  return lines;
}

/**
 * Sélectionne et trie les artefacts les plus puissants, sans modifier le registre.
 */
export function strongestArtifacts(registry, minPower = 0) {
  let filterRegistry = registry.filter((x) => x >= minPower);
  return filterRegistry.sort((a, b) => b - a);
}

/**
 * Construit les libellés de tous les artefacts.
 */
export function registryLabels(registry) {
  // TODO
}

/**
 * Calcule la puissance totale du registre.
 */
export function totalPower(registry) {
  // TODO
}

/**
 * Regroupe les noms des artefacts par niveau de puissance.
 */
export function groupByPowerLevel(registry) {
  // TODO
}

/**
 * Recherche un artefact par son nom, sans tenir compte des majuscules ni des espaces externes.
 */
export function findByName(registry, name) {
  // TODO
}

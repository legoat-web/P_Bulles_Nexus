// @ts-check

/**
 * Crée une fiche d'artefact.
 */
export function createArtifact(id, name, power) {
  let player = {
    id: id,
    name: name,
    power: power,
  };
  return player;
}

/**
 * Construit le libellé d'un artefact.
 */
export function artifactLabel(artifact) {
  const { name, power } = artifact;
  return `${name} (${power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 */
export function upgradeArtifact(artifact, bonus) {
  const artifact2 = {
    ...artifact,
    power: artifact.power + bonus,
  };
  return artifact2;
}

/**
 * Crée une copie archivée d'un artefact.
 */
export function archiveArtifact(artifact) {
  let archiveArtifact = {
    archived: true,
    ...artifact,
  };
  return archiveArtifact;
}

/**
 * Convertit un artefact en chaîne JSON.
 */
export function toJson(artifact) {
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 */
export function fromJson(text) {
  return JSON.parse(text);
}

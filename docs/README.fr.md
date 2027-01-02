[English](../README.md) · [繁體中文](README.zh_TW.md) · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Français** · [Español](README.es.md)

<p align="center"><img src="../icons/128.png" width="74" alt="Navigation flottante Feedly"></p>

<h1 align="center">Navigation flottante Feedly</h1>

<p align="center">Parcourez Feedly avec des boutons mobiles et des raccourcis personnalisés.</p>

<p align="center">
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation" alt="Télécharger la version stable V1.0.0"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation?include_prereleases&amp;label=latest" alt="Versions publiées"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/actions/workflows/package.yml"><img src="https://img.shields.io/github/actions/workflow/status/7mentori/Feedly-Floating-Navigation/package.yml?branch=main" alt="État de la compilation"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/V1.0.0/Feedly-Floating-Navigation-v1.0.0-three-buttons.zip">Télécharger la version stable · 1.0.0 ZIP</a></strong>  ·  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/v1.3.0-beta.1/Feedly-Floating-Navigation-v1.3.0-beta.1.zip">Essayer la bêta · 1.3.0-beta.1 ZIP</a></strong>
  <br><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0">Notes de version 1.0.0</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1">Notes de version 1.3.0-beta.1</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases">Toutes les versions</a>
</p>

<p align="center">
  <img src="toolbar-fr.png" width="760" alt="Barre flottante sur une page de démonstration locale">
  <br><em>Démo locale dans Chrome avec les API de l’extension simulées. La barre affiche les touches par défaut K/M/N.</em>
</p>

<p align="center"><a href="#install">Installation</a> · <a href="#usage">Utilisation</a> · <a href="#controls">Personnalisation</a> · <a href="#help">FAQ</a> · <a href="#dev">Développement</a> · <a href="#versions">Historique</a></p>

<a name="install"></a>

## Installation

Chrome pour ordinateur avec prise en charge de Manifest V3. Le même ZIP convient à toutes les architectures. Les réglages présentés ici sont ceux de la bêta.

1. Téléchargez et décompressez le ZIP choisi. Ouvrez `chrome://extensions`, activez le mode développeur et cliquez sur « Charger l’extension non empaquetée ».
2. Sélectionnez le dossier contenant `manifest.json`. Il se trouve dans `Feedly-Floating-Navigation/` pour la version stable et à la racine du ZIP pour la bêta.
3. Actualisez Feedly. Pour mettre à jour, remplacez les fichiers dans le même dossier, rechargez l’extension dans Chrome puis actualisez Feedly.

<a name="usage"></a>

## Utilisation · 1.3.0-beta.1

Ouvrez une liste dans Feedly. En mode Classique, cliquez sur ▽ pour sélectionner l’article suivant sans l’ouvrir. Pour le lire directement, passez en mode Lecture et cliquez sur ▼. **M** inverse l’état lu ou non lu de l’article sélectionné.

| Mode | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Classique · K M N | Ouvrir le précédent (K) | Lu / non lu (M) | Sélectionner le suivant (N) |
| Lecture · K M J | Ouvrir le précédent (K) | Lu / non lu (M) | Ouvrir le suivant (J) |
| Sélection · P M N | Sélectionner le précédent (P) | Lu / non lu (M) | Sélectionner le suivant (N) |

<a name="controls"></a>

## Personnalisation · 1.3.0-beta.1

Cliquez pour envoyer une touche. Faites glisser un bouton pour déplacer la barre. Dans le menu, réorganisez de 1 à 9 boutons avec les poignées ou les flèches. Choisir un mode remplace la liste.

Choisissez une action comme **Lire plus tard (S)** ou saisissez une lettre ou un chiffre distinct par bouton. La sauvegarde est automatique. Exportez la liste en JSON avant de changer de mode pour la conserver.

<p align="center">
  <img src="fr.png" width="330" alt="Ordre des boutons et raccourcis">
  <img src="screenshots/chrome-appearance-fr.png" width="330" alt="Aperçu des boutons sombres en ligne">
  <br><em>Ordre des boutons et raccourcis · Aperçu des boutons sombres en ligne</em>
</p>

Prévisualisez la taille, l’espacement, la disposition, la forme, le thème et l’opacité. Les options avancées permettent de verrouiller la position, d’aligner la barre sur les bords, de l’atténuer après trois secondes ou de la limiter aux pages `/i/`.

## Données et compatibilité

Les réglages restent locaux par défaut. La synchronisation Chrome facultative et les sauvegardes JSON excluent la position. La copie distante reste disponible après désactivation. La langue suit Chrome, avec l’anglais par défaut.

<details>
<summary>Captures d’écran · Alignement sur les bords et atténuation après trois secondes</summary>
<p align="center"><img src="screenshots/chrome-advanced-fr.png" width="360" alt="Alignement sur les bords et atténuation après trois secondes"></p>
</details>

<a name="help"></a>

## FAQ

**La barre est invisible ?**

Vérifiez l’interrupteur principal et actualisez Feedly. Le filtre facultatif limite la barre aux pages sous `/i/`. Vous pouvez réinitialiser sa position dans Avancé.

**Un bouton ne répond pas ?**

Les touches personnalisées ne modifient pas les [raccourcis Feedly](https://docs.feedly.com/docs/personalization-reading-experience). Si une mise à jour ou un champ de saisie perturbe une action, essayez la touche physique et appuyez sur `?` dans Feedly.

<a name="dev"></a>

## Développement

Aucune compilation nécessaire. Le panneau enregistre les réglages dans Chrome Storage. Le script de contenu affiche les boutons sur Feedly et envoie les événements clavier. Avec Node.js 24 et Python 3, ces commandes vérifient le code et créent le ZIP dans `dist/`.

```sh
node tests/check.cjs
python3 tools/package.py
```

[Tests dans le navigateur · Playwright](../CONTRIBUTING.md)

<a name="versions"></a>

## Historique

- [1.3.0-beta.1](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1) · 2026-12-31 UTC — Ajout des modes, des réglages visuels, des sauvegardes et de sept langues.
- [1.0.0](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0) · 2026-11-25 UTC — Trois boutons mobiles

[Historique complet](../CHANGELOG.md)

## Auteur et licence

[7mentori](https://github.com/7mentori) · Le dépôt ne précise aucune licence.

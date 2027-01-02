[English](../README.md) · [繁體中文](README.zh_TW.md) · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · **Español**

<p align="center"><img src="../icons/128.png" width="74" alt="Navegación flotante de Feedly"></p>

<h1 align="center">Navegación flotante de Feedly</h1>

<p align="center">Explora Feedly con botones móviles y atajos personalizados.</p>

<p align="center">
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation" alt="Descargar versión estable V1.0.0"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases"><img src="https://img.shields.io/github/v/release/7mentori/Feedly-Floating-Navigation?include_prereleases&amp;label=latest" alt="Versiones publicadas"></a>
  <a href="https://github.com/7mentori/Feedly-Floating-Navigation/actions/workflows/package.yml"><img src="https://img.shields.io/github/actions/workflow/status/7mentori/Feedly-Floating-Navigation/package.yml?branch=main" alt="Estado de compilación"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/V1.0.0/Feedly-Floating-Navigation-v1.0.0-three-buttons.zip">Descargar versión estable · 1.0.0 ZIP</a></strong>  ·  <strong><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/download/v1.3.0-beta.1/Feedly-Floating-Navigation-v1.3.0-beta.1.zip">Probar la beta · 1.3.0-beta.1 ZIP</a></strong>
  <br><a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0">Notas de versión 1.0.0</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1">Notas de versión 1.3.0-beta.1</a> · <a href="https://github.com/7mentori/Feedly-Floating-Navigation/releases">Todas las versiones</a>
</p>

<p align="center">
  <img src="toolbar-es.png" width="760" alt="Barra flotante en una página de demostración local">
  <br><em>Demostración local en Chrome con las API de la extensión simuladas. La barra muestra las teclas predeterminadas K/M/N.</em>
</p>

<p align="center"><a href="#install">Instalación</a> · <a href="#usage">Uso</a> · <a href="#controls">Personalización</a> · <a href="#help">FAQ</a> · <a href="#dev">Desarrollo</a> · <a href="#versions">Historial</a></p>

<a name="install"></a>

## Instalación

Chrome de escritorio compatible con Manifest V3. El mismo ZIP sirve para todas las arquitecturas. Los ajustes que se muestran aquí corresponden a la beta.

1. Descarga el ZIP que prefieras y descomprímelo. Abre `chrome://extensions`, activa el modo de desarrollador y pulsa «Cargar descomprimida».
2. Elige la carpeta que contiene `manifest.json`. En la versión estable está en `Feedly-Floating-Navigation/` y en la beta está en la raíz del ZIP.
3. Actualiza Feedly. Para actualizar la extensión, sustituye los archivos en la misma carpeta, vuelve a cargar la extensión en Chrome y actualiza Feedly.

<a name="usage"></a>

## Uso · 1.3.0-beta.1

Abre una lista de artículos en Feedly. En modo Clásico, pulsa ▽ para seleccionar el siguiente sin abrirlo. Para leerlo directamente, elige Lectura y pulsa ▼. **M** alterna el estado de lectura del artículo seleccionado.

| Modo | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Clásico · K M N | Abrir anterior (K) | Leído / no leído (M) | Seleccionar siguiente (N) |
| Lectura · K M J | Abrir anterior (K) | Leído / no leído (M) | Abrir siguiente (J) |
| Selección · P M N | Seleccionar anterior (P) | Leído / no leído (M) | Seleccionar siguiente (N) |

<a name="controls"></a>

## Personalización · 1.3.0-beta.1

Pulsa un botón para enviar una tecla. Arrastra cualquier botón para mover la barra. En el menú, ordena de 1 a 9 botones con los tiradores o las flechas. Al elegir un modo se reemplaza la lista.

Elige una acción como **Leer después (S)** o introduce una letra o un dígito distinto para cada botón. Los cambios se guardan automáticamente. Para conservar tu lista, expórtala como JSON antes de cambiar de modo.

<p align="center">
  <img src="es.png" width="330" alt="Orden de los botones y atajos">
  <img src="screenshots/chrome-appearance-es.png" width="330" alt="Vista previa de botones oscuros en horizontal">
  <br><em>Orden de los botones y atajos · Vista previa de botones oscuros en horizontal</em>
</p>

Previsualiza tamaño, espacio, disposición, forma, tema y opacidad. En las opciones avanzadas puedes fijar la posición, ajustar la barra a los bordes, atenuarla tras tres segundos o limitarla a páginas `/i/`.

## Datos y compatibilidad

Los ajustes se guardan localmente por defecto. La sincronización opcional de Chrome y las copias JSON excluyen la posición. Al desactivar la sincronización se conserva la copia en la nube. La interfaz sigue el idioma de Chrome y usa inglés si no está disponible.

<details>
<summary>Capturas de pantalla · Ajuste a los bordes y atenuación tras tres segundos</summary>
<p align="center"><img src="screenshots/chrome-advanced-es.png" width="360" alt="Ajuste a los bordes y atenuación tras tres segundos"></p>
</details>

<a name="help"></a>

## FAQ

**¿No aparece la barra?**

Comprueba el interruptor principal y actualiza Feedly. El filtro opcional limita la barra a las páginas bajo `/i/`. Puedes restablecer su posición en Avanzado.

**¿Un botón no responde?**

Las teclas personalizadas no cambian los [atajos de Feedly](https://docs.feedly.com/docs/personalization-reading-experience). Si una actualización o un campo de texto impide una acción, prueba la tecla física y pulsa `?` en Feedly.

<a name="dev"></a>

## Desarrollo

No hace falta compilar. El panel guarda los ajustes en Chrome Storage. El script de contenido muestra los botones en Feedly y envía eventos de teclado. Con Node.js 24 y Python 3, los siguientes comandos comprueban el código y crean el ZIP en `dist/`.

```sh
node tests/check.cjs
python3 tools/package.py
```

[Pruebas en el navegador · Playwright](../CONTRIBUTING.md)

<a name="versions"></a>

## Historial

- [1.3.0-beta.1](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/v1.3.0-beta.1) · 2026-12-31 UTC — Añade modos, ajustes de aspecto, copias de seguridad y siete idiomas.
- [1.0.0](https://github.com/7mentori/Feedly-Floating-Navigation/releases/tag/V1.0.0) · 2026-11-25 UTC — Tres botones móviles

[Historial completo](../CHANGELOG.md)

## Autor y licencia

[7mentori](https://github.com/7mentori) · El repositorio no especifica una licencia.

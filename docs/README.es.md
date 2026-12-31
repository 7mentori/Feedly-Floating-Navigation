# Navegación flotante de Feedly

[English](../README.md) · [繁體中文](README.zh_TW.md) · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · **Español**

Explora Feedly con botones móviles y atajos personalizados.

![Barra flotante en una página de demostración local](toolbar-es.png)

<details>
<summary>Configuración de botones</summary>

![Configuración de botones](es.png)

</details>

## Instalar la beta

Descarga el ZIP de la extensión desde [Releases](https://github.com/7mentori/Feedly-Floating-Navigation/releases) y descomprímelo. Abre `chrome://extensions`, activa el modo de desarrollador, pulsa «Cargar descomprimida» y selecciona la carpeta que contiene `manifest.json`. Actualiza Feedly. Para actualizar la extensión, reemplaza los archivos en la misma carpeta y vuelve a cargarla.

## Uso

Pulsa un botón para enviar una tecla. Arrastra cualquier botón para mover la barra. En el menú, ordena de 1 a 9 botones con los tiradores o las flechas. Al elegir un modo se reemplaza la lista.

| Modo | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Clásico · K M N | Abrir anterior (K) | Leído / no leído (M) | Seleccionar siguiente (N) |
| Lectura · K M J | Abrir anterior (K) | Leído / no leído (M) | Abrir siguiente (J) |
| Selección · P M N | Seleccionar anterior (P) | Leído / no leído (M) | Seleccionar siguiente (N) |

Previsualiza tamaño, espacio, disposición, forma, tema y opacidad. En las opciones avanzadas puedes fijar la posición, ajustar la barra a los bordes, atenuarla tras tres segundos o limitarla a páginas `/i/`.

## Datos y compatibilidad

Los ajustes se guardan localmente por defecto. La sincronización opcional de Chrome y las copias JSON excluyen la posición. Al desactivar la sincronización se conserva la copia en la nube. La interfaz sigue el idioma de Chrome y usa inglés si no está disponible.

Las teclas personalizadas no cambian los [atajos de Feedly](https://docs.feedly.com/docs/personalization-reading-experience). Si una actualización o un campo de texto impide una acción, prueba la tecla física y pulsa `?` en Feedly.

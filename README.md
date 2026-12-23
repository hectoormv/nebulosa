<div align="center">

<img src="docs/img/logo.png" width="96" alt="Logo de Nebulosa" />

# Nebulosa

**Isla dinámica y dock para Windows, en español.**

[![Descargar](https://img.shields.io/github/v/release/hectoormv/nebulosa?label=Descargar&color=ff3b30)](https://github.com/hectoormv/nebulosa/releases/latest)

<br/>

<img src="docs/img/escritorio.png" width="900" alt="Nebulosa en el escritorio: isla arriba, ajustes y dock abajo" />

</div>

---

## Qué es

Nebulosa sustituye la barra de tareas de Windows por un **dock** y añade una **isla** en la parte de arriba de la pantalla, al estilo de la isla dinámica del iPhone. Todo con animaciones suaves y consumiendo muy poco.

## La isla

<p align="center">
  <img src="docs/img/isla.png" width="560" alt="Estados de la isla: cerrada, música, centro de control y calendario" />
</p>

- **Cerrada**: la hora y, si suena música, la portada y un visualizador que se mueve con el audio.
- **Música**: portada, canción, artista, controles y volumen.
- **Centro de control**: Wi-Fi, Bluetooth, no molestar, volumen y brillo.
- **Calendario**: vista del mes y temporizador Pomodoro.

Pasa de un panel a otro con las flechas que hay junto a la hora.

## El dock

- Sustituye a la barra de tareas de Windows.
- Arrastra los iconos para reordenarlos.
- Pasa el ratón por encima para ver la ventana de cada app.
- Clic derecho para el menú de cada app.

## Pensado para mí

- **En español** desde el primer momento.
- **Batería automática**: en un PC de sobremesa no aparece; en un portátil, sí. También se puede forzar desde *Ajustes → General → Batería del PC*.
- **Se actualiza sola**: cada versión nueva que publico aquí llega a la app. Si prefieres quedarte en una versión, desactiva *Actualización automática* en *Ajustes → Acerca de*.

## Instalar

1. Si tienes **Bloom** instalado, desinstálalo primero (las dos apps sustituyen la barra de tareas).
2. Descarga `Nebulosa_x.x.x_x64-setup.exe` desde [Releases](https://github.com/hectoormv/nebulosa/releases/latest).
3. Ejecútalo. Si Windows SmartScreen avisa, pulsa **Más información → Ejecutar de todas formas** (la app no tiene un certificado de pago).

Requiere Windows de 64 bits.

## Compilar desde el código

Necesitas [Rust](https://rustup.rs/), [Bun](https://bun.sh/) y las Build Tools de Visual Studio.

```bash
git clone https://github.com/hectoormv/nebulosa.git
cd nebulosa
bun install
bun run tauri dev     # para probar
bun run tauri build   # para crear el instalador
```

Cada push a `main` compila, firma y publica una versión nueva automáticamente con GitHub Actions.

---

<div align="center">

Creado por **[hvalles](https://github.com/hectoormv)**

<sub>Nebulosa parte de <a href="https://github.com/little-systems/bloom">Bloom</a> de Sehajveer Singh y se distribuye bajo la licencia <a href="LICENSE">GPL-3.0</a>.</sub>

</div>

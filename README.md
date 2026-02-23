# Juego de Mono Brincando Barriles

![Deploy static site to GitHub Pages](https://github.com/j19951201/juego-de-mono-brincando-jumping-monkey/actions/workflows/deploy-pages.yml/badge.svg)

Juego web simple donde un mono brinca barriles para sumar puntos.

## Cómo jugar

- Presiona `Espacio`, `Flecha Arriba` o haz clic para brincar.
- Evita chocar con los barriles.
- Cada barril evitado suma 1 punto.
- El récord se guarda en el navegador.

## Ejecutar localmente

Como es un proyecto estático, puedes abrir `index.html` directamente en tu navegador.

También puedes usar un servidor local desde la carpeta del proyecto:

```bash
python3 -m http.server 8080
```

Luego abre `http://localhost:8080`.

## Subirlo a GitHub

Si todavía no lo has subido, usa:

```bash
git init
git add .
git commit -m "feat: juego de mono brincando barriles"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/juego-de-mono-brincando-jumping-monkey.git
git push -u origin main
```

## Publicarlo en GitHub Pages

Este repositorio ya incluye el workflow de despliegue automático en:

- `.github/workflows/deploy-pages.yml`

### Pasos exactos

1. Sube los cambios al repositorio:

```bash
git add .
git commit -m "chore: configurar deploy a GitHub Pages"
git push origin main
```

2. En GitHub abre tu repo → **Settings** → **Pages**.
3. En **Build and deployment**, selecciona **Source: GitHub Actions**.
4. Espera a que termine el workflow en la pestaña **Actions**.

Tu juego quedará publicado en:

- https://j19951201.github.io/juego-de-mono-brincando-jumping-monkey/
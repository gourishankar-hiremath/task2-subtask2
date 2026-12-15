Updated website design
# Community Asset and Youth Mapping — Centre Setup

A phone-friendly prototype for setting a simulated centre and a radius from 8 km to 10 km.

## Features

- Enter latitude and longitude, then apply the centre.
- Click the map or drag the marker to choose a centre.
- Set the radius from 8 km to 10 km in 0.5 km steps (default: 9 km).
- View a circle around the selected centre.
- Reset to the default simulated point.
- Switch to a labelled schematic fallback when map tiles fail.
- Responsive layout for phone and desktop screens.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser.
3. Internet access is needed for Leaflet and OpenStreetMap tiles. If the map tiles fail, the prototype displays a schematic fallback.

## GitHub Pages

1. Push `index.html`, `style.css`, `script.js`, and `README.md` to your GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your branch (usually `main`) and folder `/ (root)`.
5. Save and wait for GitHub Pages to publish the site.

## Important data note

All data is simulated sample data and is not a real or verified Dream a Dream location. The default coordinates are a placeholder sample point. The map circle is a prototype visualization, not verified service coverage.

## Map attribution

Map tiles are provided by OpenStreetMap. See https://www.openstreetmap.org/copyright.

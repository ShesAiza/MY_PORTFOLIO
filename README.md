# Aiza Mae L. Datu — Personal Portfolio

A responsive portfolio website built with HTML, CSS, and vanilla JavaScript. It includes animated sections, a saved Light/Dark theme, a Leaflet contact map, and links to 13 class activities and projects.

## Project structure

- `index.html` — portfolio content and section layout.
- `css/styles.css` — colors, responsive layout, rounded controls, map styling, and animations.
- `js/script.js` — theme toggle, navigation, reveal animations, contact form, and map behavior.
- `js/config.js` — contact email and GitHub URLs.
- `images/` — profile image.
- `activities/` — submitted class activities and project files.
- `code-reference/` — plain-text copies of the JavaScript and CSS for easy reading in Notepad.
- `FILE_STRUCTURE.txt` — a quick folder overview.

The browser loads the `.css` and `.js` files in their folders. The `.txt` files in `code-reference/` are reading copies only; edit the original `css/styles.css`, `js/script.js`, or `js/config.js` files to change the website.

## Theme and accessibility

The eye button switches between Light and Dark modes. The open eye represents Light mode, while the crossed-eye represents Dark mode. The selected theme is saved in the browser and restored on the next visit. The initial page theme also follows the device preference when no saved choice exists.

Both themes use high-contrast text and matching form, button, popup, and map colors. The theme change has a short transition, and motion is reduced automatically when the visitor's device requests reduced motion.

## Contact settings

Edit `js/config.js` to update the email address, GitHub profile, and repository URL. The contact form opens a prepared email in the visitor's mail app; it does not send messages through a server.

The contact details show an email icon and a GitHub icon beside their links. The email address currently configured is `20250441@nbsc.edu.ph`; replace it with the address you want visitors to use when needed.

## Activities

The `activities/` folder contains the original HTML, CSS, JavaScript, and image assets from the submitted activities. Each activity card on the main page opens the corresponding project in a new browser tab.

Known source-package gaps are retained in the activity notes:
- Activity 2 references `images/aiza.jpg`, which was not included in the original activity ZIP.
- Activity 8 and Activity 9 reference style sheets that were not included in the original activity ZIP.

The API Location project and the portfolio contact map use Leaflet. The public home marker is an approximate Poblacion area reference point, not an exact house pin.

## Run the portfolio

1. Extract the ZIP file.
2. Open the `minimalist_portfolio` folder in VS Code.
3. Open `index.html` using the VS Code Live Server extension.
4. Keep an internet connection available for the Leaflet map tiles, Google Fonts, and external API demos.

No npm install or build command is required.

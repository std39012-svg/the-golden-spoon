# The Golden Spoon — Restaurant Menu & Information Portal

A modern, elegant, responsive restaurant website created as a front-end web development project. It introduces the restaurant concept, displays a sample menu in Pakistani Rupees (PKR), highlights specials, and includes a contact form with browser-side validation.

> **Educational demo:** The restaurant, menu, prices, address, hours, and email are illustrative sample content. Replace them with verified information before using this website for a real business.

## Live Demo

After enabling GitHub Pages, your site will be available at:

`https://YOUR-USERNAME.github.io/the-golden-spoon/`

Replace `YOUR-USERNAME` with your GitHub username.

## Project Preview / Sections

- **Home:** Restaurant introduction and calls to action.
- **Our Story:** Short brand introduction.
- **Menu:** Starters, main courses, desserts, and drinks with sample PKR prices.
- **Specials:** Promotional content area.
- **Contact:** Sample contact details and validated contact form.
- **Footer:** Copyright and navigation.

## Technologies Used

- HTML5 — semantic page structure and accessible form labels.
- CSS3 — responsive layout, typography, colours, spacing, borders, and hover effects.
- JavaScript — mobile navigation, menu category filtering, DOM updates, and form validation.
- Google Fonts — Playfair Display and DM Sans.
- Git and GitHub — source control and hosting through GitHub Pages.

## Folder Structure

```text
the-golden-spoon/
├── index.html
├── styles.css
├── script.js
├── prompts.txt
├── README.md
└── assets/
    ├── images/
    └── fonts/
```

## Run the Website Locally

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or use a local development server such as VS Code Live Server.
4. The website uses Google Fonts and a remote Unsplash hero image, so those visual assets require an internet connection.

## GitHub Setup and Deployment

### 1. Create a public repository

1. Sign in at [GitHub](https://github.com/).
2. Select **New repository**.
3. Name it `the-golden-spoon`.
4. Choose **Public**.
5. Create the repository. You can add this README and project files in the next step.

### 2. Add the project files

Place `index.html`, `styles.css`, `script.js`, `prompts.txt`, `README.md`, and the `assets` folder in the repository root, matching the folder structure above.

### 3. Initialize Git and push the project

Open a terminal inside the project folder. If you cloned an empty repository, run:

```bash
git add .
git commit -m "Add The Golden Spoon restaurant website"
git push origin main
```

If you created the files locally before creating the GitHub repository, connect the remote first:

```bash
git init
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/the-golden-spoon.git
git add .
git commit -m "Add The Golden Spoon restaurant website"
git push -u origin main
```

Use the command set that matches your setup. Do not run `git remote add origin` again if the remote is already configured.

### 4. Activate GitHub Pages

1. Open your repository on GitHub.
2. Select **Settings**.
3. Select **Pages** from the sidebar.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**.
6. Click **Save**.
7. Wait for GitHub Pages to finish publishing. Refresh the Pages settings if needed to find the published link.

Your expected URL is:

`https://YOUR-USERNAME.github.io/the-golden-spoon/`

### 5. Test before submission

- Open the live demo URL in a browser.
- Check that the navigation links work.
- Test each menu category filter.
- Submit the contact form with invalid and valid details.
- Check the layout on a mobile-sized screen.
- Confirm that all five required files appear in the public repository.

## JavaScript Features

1. **Responsive navigation:** A click event opens and closes the mobile navigation menu.
2. **Menu filter:** Buttons filter menu cards by category using DOM manipulation.
3. **Form validation:** Checks the visitor's name, email format, and message length, then displays feedback on the page.
4. **Dynamic year:** JavaScript inserts the current year in the footer.

## Contact Form Note

The form is a front-end demonstration only. It validates the entered information in the browser but does not email, store, or transmit submissions. A backend or trusted form service is needed to receive real messages.

## Credits

- Fonts: Google Fonts — Playfair Display and DM Sans.
- Hero background image: Unsplash remote image URL embedded in `styles.css`.
- Menu content and contact details: illustrative AI-assisted educational sample content.

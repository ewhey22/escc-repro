# East Sutherland Canoe Club site copy

Static proof of concept based on the public [ESCC Wix site](https://webmaster60258.wixsite.com/escc). It includes the homepage and the Join, FAQs, Contact, Learn to Kayak, White Water, Sea Kayaking, Open Canoe, and Documents pages.

## Open locally

Open `index.html` directly in a browser, or serve this directory with a static server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`. Each page has its own `index.html` file. Links work both at the domain root and under a GitHub Pages project path.

## Publish with GitHub Pages

This repository includes a [GitHub Actions workflow](.github/workflows/pages.yml) that publishes the static files on every push to `main`. Create a repository, push this directory to its `main` branch, then choose **Settings → Pages → Build and deployment → Source: GitHub Actions**. The public URL will be `https://<user>.github.io/<repository>/` unless you configure a custom domain. The empty `.nojekyll` file keeps GitHub Pages from processing the static files with Jekyll.

For example, to create a public repository under the signed-in account:

```sh
git init -b main
git add .
git commit -m "Prepare ESCC static copy for GitHub Pages"
gh auth login -h github.com
gh repo create escc-repro --public --source . --remote origin --push
```

The Pages source setting must be enabled on GitHub before the workflow can deploy successfully.

## Current limits

The page images and documents use the original Wix media URLs, and the font uses Google Fonts. They require an internet connection. The contact forms open an email draft through `mailto:`; they do not reproduce Wix's form submission service. The external forum and Facebook links still point to their original destinations.

The layout and content were reconstructed from the publicly indexed site. A browser screenshot comparison against the original is still needed before calling it pixel accurate.

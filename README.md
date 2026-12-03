# East Sutherland Canoe Club site copy

Static proof of concept based on the public [ESCC Wix site](https://webmaster60258.wixsite.com/escc). It includes the homepage and the Join, FAQs, Contact, Learn to Kayak, White Water, Sea Kayaking, Open Canoe, and Documents pages.

## Open locally

Open `index.html` directly in a browser, or serve this directory with a static server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`. Each page has its own `index.html` file. Links work both at the domain root and under a GitHub Pages project path.

## Publish with GitHub Pages

This repository includes a [GitHub Actions workflow](.github/workflows/pages.yml) that downloads the club images and publishes the static files on every push to `main`. Create a repository, push this directory to its `main` branch, then choose **Settings → Pages → Build and deployment → Source: GitHub Actions**. The public URL will be `https://<user>.github.io/<repository>/` unless you configure a custom domain. The empty `.nojekyll` file keeps GitHub Pages from processing the static files with Jekyll.

For example, to create a public repository under the signed-in account:

```sh
git init -b main
git add .
git commit -m "Prepare ESCC static copy for GitHub Pages"
gh auth login -h github.com
gh repo create escc-repro --public --source . --remote origin --push
```

The Pages source setting must be enabled on GitHub before the workflow can deploy successfully.

## Save the images in this checkout

Run `node scripts/download-images.mjs` with an internet connection. It saves the original Wix image files in `assets/images/`. Commit that directory to keep the photos in the repository as well as in the deployed site. The deployment workflow reuses saved images, so future deployments no longer need Wix for those files. The deployed pages use their own `/assets/images/` copies; the Wix URLs are only browser fallbacks if a local image is missing.

## Current limits

The image downloader still depends on the original Wix files being available when it runs. Clarity depends on the resolution of those stored files. Documents still use Wix URLs and the font uses Google Fonts. The contact forms open an email draft through `mailto:`; they do not reproduce Wix's form submission service. The external forum and Facebook links still point to their original destinations.

The layout and content were reconstructed from the publicly indexed site. A browser screenshot comparison against the original is still needed before calling it pixel accurate.

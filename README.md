# Warangkana Singbandit — Portfolio

A lightweight, bilingual (Thai / English) portfolio website built with plain HTML, CSS and JavaScript. No build tools or paid services required.

## Update your work

1. Open `assets/works.js`.
2. Add a new object inside the `works` array.
3. Fill in `category`, `title`, `titleTh`, `description`, `descriptionTh` and `url`.
4. Commit the change. The website updates automatically after GitHub Pages deploys.

Example:

```js
{
  category: "SEO & Shopping",
  title: "Article title",
  titleTh: "ชื่อบทความภาษาไทย",
  description: "Publication · Topic",
  descriptionTh: "เว็บไซต์ · หมวดหมู่",
  url: "https://example.com/article"
}
```

Use one of these category values: `SEO & Shopping` or `Lifestyle`.

## Publish with GitHub Pages

In your repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then Save.

Your site should be available at:
`https://warangkanasing-glitch.github.io/warangkana-portfolio/`

If it does not appear immediately, wait a few minutes and refresh the Pages settings page.

## Customize

- Main colors, fonts and layout: `assets/style.css`
- Portfolio entries: `assets/works.js`
- Page content and navigation: `index.html`, `seo-shopping.html`, `lifestyle.html`

The article names for entries where only a category link was supplied are intentionally generic. Replace them with exact published titles whenever you want.

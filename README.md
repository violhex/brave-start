# Brave Start (VTAB)

An extremely simplistic new tab + startup tab extension I made for myself.

![showcase](./media/showcase.png)

## Install

To install, follow the steps below.

### Add Extension

- Open Brave's extension window: `brave://extensions`
- Enable developer mode
- Select load unpacked then select the folder you downloaded the repository to

### Set Startup

- Go to Brave's settings
- Go to `Get Started` if you're not already there
- Find `On startup` and select `Open the new tab page`

![startup](./media/new-tab.png)

## Customize

Customize it however you like. The codebase is extremely simple.

When you have finished customizing, there are a few commands you can run:

### Node Commands

- Format: `npm run format`
- Validate: `npm run validate`
- Build: `npm run build`
- Icons: `npm run icons`
- Audit: `npm run audit`
- Check: `node --check ./vtab/vt.js`

That's it. Dead simple.
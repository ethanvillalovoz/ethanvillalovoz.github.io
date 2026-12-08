# Summary

Describe what changed and why.

## Scope

- [ ] Repository only, such as documentation or GitHub tooling
- [ ] Application changes, including application dependencies

## Verification

### Repository-only changes

- [ ] `npm run validate`
- [ ] `git diff --check`
- [ ] Check relative Markdown links and heading anchors when documentation changes

### Application changes

- [ ] `npm ci`
- [ ] `npm run check`
- [ ] `npm audit`

### Visible changes

- [ ] Follow the desktop, mobile, theme, and interaction checks in `CONTRIBUTING.md`
- [ ] Include before and after screenshots

## Content integrity

- [ ] Publication author order, venues, dates, and links remain accurate
- [ ] Verify rights to use new images and third-party material, and credit their sources
- [ ] No placeholder Writing route or entry was added
- [ ] The locked homepage was unchanged unless this pull request explicitly targets it

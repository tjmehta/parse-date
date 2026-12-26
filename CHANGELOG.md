# Changelog

## 1.1.1

- Reject calendar dates that do not exist. `parse('2020-02-30')` now throws, and returns `null` from `parse-date/silent`. Before, it returned March 1. This covers year-first numeric dates (`2020-02-30`, `2020/2/30`), with or without a time, and dates with a month name and a four-digit year (`Feb 30 2020`, `30 Feb 2020`). Other formats, such as `02/30/2020`, are not checked.
- Publish only `index.js`, `silent.js`, the README and the LICENSE. Tests and CI config are no longer in the package.
- Development: replace Travis CI with GitHub Actions on Node 22, 24 and 26.

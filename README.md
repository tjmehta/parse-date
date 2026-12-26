# parse-date  [![CI](https://github.com/tjmehta/parse-date/actions/workflows/ci.yml/badge.svg)](https://github.com/tjmehta/parse-date/actions/workflows/ci.yml) [![js-standard-style](https://img.shields.io/badge/code%20style-standard-brightgreen.svg?style=flat)](http://standardjs.com/)
Basic date parse util, throws error or returns null if date is invalid

# Installation
```bash
npm i --save parse-date
```

# Usage
Example: throw error for invalid dates
```js
var parse = require('parse-date')

var date
date = parse(1465335409856)
// [Date: Tue Jun 07 2016 14:36:49 GMT-0700 (PDT)]
date = parse('Tue Jun 07 2016 14:36:29 GMT-0700 (PDT)')
// [Date: Tue Jun 07 2016 14:37:09 GMT-0700 (PDT)]
try {
  date = parse('foo')
} catch (e) {
  // [Error: Invalid date: foo]
}
try {
  date = parse('2020-02-30')
} catch (e) {
  // [Error: Invalid date: 2020-02-30]
}
```

Example: return null for invalid dates
```js
var parse = require('parse-date/silent')

var date
date = parse(1465335409856)
// [Date: Tue Jun 07 2016 14:36:49 GMT-0700 (PDT)]
date = parse('Tue Jun 07 2016 14:36:29 GMT-0700 (PDT)')
// [Date: Tue Jun 07 2016 14:37:09 GMT-0700 (PDT)]
date = parse('foo')
// null
date = parse('2020-02-30')
// null
```

# Dates that do not exist
A day that its month does not have, such as February 30, is invalid in these formats, with or without a time:
- year first: `2020-02-30`, `2020/2/30`
- month name with a four-digit year: `Feb 30 2020`, `30 Feb 2020`

Other formats, such as `02/30/2020`, get the native `Date` behavior, which rolls the extra days into the next month.

# License
MIT

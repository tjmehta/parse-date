var assert = require('assert')

var silent = require('./silent')

module.exports = parse

/**
 * parse date from literal
 * @param  {*} val
 * @throws {AssertionError} If `val` is not a valid date
 * @return {Date}
 */
function parse (val) {
  var date = silent(val)
  assert(date !== null, 'Invalid date: ' + val)
  return date
}

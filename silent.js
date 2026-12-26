var exists = require('101/exists')

var MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
var MONTH = '(' + MONTHS.join('|') + ')[a-z]*'
var WEEKDAY = '^\\s*(?:[a-z]+,?\\s+)?'

// Only days 29-31 can roll over. Date already rejects 32 and up, or reads it as a year.
// Years 0000-0099 are left to Date, which reads some of them as a month: 0012/02/30 is Dec 2.
var YEAR_MONTH_DAY = /^\s*([+-]\d{6}|(?!00)\d{4})([-/])(\d{1,2})\2(29|3[01])(?!\d)/
var MONTH_DAY_YEAR = new RegExp(WEEKDAY + MONTH + '\\s+(29|3[01]),?\\s+(\\d{4})(?!\\d)', 'i')
var DAY_MONTH_YEAR = new RegExp(WEEKDAY + '(29|3[01])[\\s-]' + MONTH + '[\\s-](\\d{4})(?!\\d)', 'i')

module.exports = parse

/**
 * parse date from literal
 * @param  {*} val
 * @return {Date|null} null if `val` is not a valid date
 */
function parse (val) {
  if (!exists(val)) { return null }
  var date = new Date(val)
  return isNaN(date.valueOf()) || isNonexistentDay(val + '') ? null : date
}

/**
 * check for a day its month does not have, which Date rolls into the next month
 * the written day is checked, not the parsed one, because time zones can move the parsed day
 * @param  {String} str
 * @return {Boolean} false if the format is not recognized
 */
function isNonexistentDay (str) {
  var match
  if ((match = YEAR_MONTH_DAY.exec(str))) {
    return match[4] > daysInMonth(match[1], match[3])
  }
  if ((match = MONTH_DAY_YEAR.exec(str))) {
    return match[2] > daysInMonth(match[3], monthNumber(match[1]))
  }
  if ((match = DAY_MONTH_YEAR.exec(str))) {
    return match[1] > daysInMonth(match[3], monthNumber(match[2]))
  }
  return false
}

function monthNumber (name) {
  return MONTHS.indexOf(name.toLowerCase()) + 1
}

function daysInMonth (year, month) {
  // The calendar repeats every 400 years. This avoids Date.UTC reading years 0-99 as 1900-1999.
  return new Date(Date.UTC(2000 + year % 400, month, 0)).getUTCDate()
}

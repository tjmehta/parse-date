var describe = global.describe
var it = global.it

var expect = require('code').expect

var parse = require('../index.js')

describe('parse-date', function () {
  it('should parse a valid date', function () {
    var d
    d = new Date()
    expect(parse(d)).to.be.an.instanceOf(Date)
    expect(parse(d).toString()).to.equal(d.toString())
    d = Date.now()
    expect(parse(d)).to.be.an.instanceOf(Date)
    expect(parse(d).toString()).to.equal(new Date(d).toString())
    d = new Date().toString()
    expect(parse(d)).to.be.an.instanceOf(Date)
    expect(parse(d).toString()).to.equal(d.toString())
  })

  it('should throw for null date', function () {
    expect(function () {
      parse(null)
    }).to.throw(/Invalid date:.*null/)
    expect(function () {
      parse(undefined)
    }).to.throw(/Invalid date:.*undefined/)
  })

  it('should throw for invalid date', function () {
    expect(function () {
      parse('foobar')
    }).to.throw(/Invalid date: foobar/)
  })

  describe('silent', function () {
    var parse = require('../silent.js')

    it('should parse a valid date', function () {
      var d
      d = new Date()
      expect(parse(d)).to.be.an.instanceOf(Date)
      expect(parse(d).toString()).to.equal(d.toString())
      d = Date.now()
      expect(parse(d)).to.be.an.instanceOf(Date)
      expect(parse(d).toString()).to.equal(new Date(d).toString())
      d = new Date().toString()
      expect(parse(d)).to.be.an.instanceOf(Date)
      expect(parse(d).toString()).to.equal(d.toString())
    })

    it('should throw for null date', function () {
      expect(parse(null)).to.equal(null)
      expect(parse(undefined)).to.equal(null)
    })

    it('should throw for invalid date', function () {
      expect(parse('foobar')).to.equal(null)
    })
  })

  describe('calendar dates', function () {
    var silent = require('../silent.js')

    var nonexistent = [
      '2020-02-30',
      '2019-02-29',
      '1900-02-29',
      '2020-04-31',
      ' 2020-02-30',
      '+002020-02-30',
      '2020-02-30T10:00',
      '2020-02-30T10:00:00Z',
      '2020-02-30T10:00:00.000+05:00',
      '2020-04-31T00:00:00+05:00',
      '2020-02-30 10:00',
      '2020-2-30',
      '2020/02/30',
      'Feb 30 2020',
      'February 30, 2020 10:00',
      'Sun Feb 30 2020 10:00:00 GMT-0700 (PDT)',
      '30 Feb 2020',
      '30-Feb-2020',
      'Sun, 30 Feb 2020 10:00:00 GMT'
    ]

    // expected values are what each string means, independent of the parser under test
    var existing = {
      '2020-02-29': Date.UTC(2020, 1, 29),
      '2000-02-29': Date.UTC(2000, 1, 29),
      '+002020-02-29': Date.UTC(2020, 1, 29),
      '2020-04-30': Date.UTC(2020, 3, 30),
      '2020-02-29T10:00': new Date(2020, 1, 29, 10).getTime(),
      '2020-02-29T24:00:00Z': Date.UTC(2020, 2, 1),
      // the offset moves the UTC day back, then forward, across the end of the month
      '2020-03-01T00:30:00+05:00': Date.UTC(2020, 1, 29, 19, 30),
      '2020-02-29T23:30:00-05:00': Date.UTC(2020, 2, 1, 4, 30),
      '2020/02/29': new Date(2020, 1, 29).getTime(),
      // Date reads these numbers in another order
      '0012/02/30': new Date(2030, 11, 2).getTime(),
      'April 38 0018': new Date(2038, 3, 18).getTime(),
      'Feb 29 2020': new Date(2020, 1, 29).getTime(),
      'Sat, 29 Feb 2020 10:00:00 GMT': Date.UTC(2020, 1, 29, 10),
      'Tue Jun 07 2016 14:36:29 GMT-0700 (PDT)': Date.UTC(2016, 5, 7, 21, 36, 29)
    }

    nonexistent.forEach(function (str) {
      it('should reject "' + str + '"', function () {
        expect(function () {
          parse(str)
        }).to.throw('Invalid date: ' + str)
        expect(silent(str)).to.equal(null)
      })
    })

    Object.keys(existing).forEach(function (str) {
      it('should parse "' + str + '"', function () {
        expect(parse(str).getTime()).to.equal(existing[str])
        expect(silent(str).getTime()).to.equal(existing[str])
      })
    })

    it('should parse timestamps and dates on a leap day', function () {
      var time = Date.UTC(2020, 1, 29, 12)
      expect(parse(time).getTime()).to.equal(time)
      expect(silent(time).getTime()).to.equal(time)
      expect(parse(new Date(time)).getTime()).to.equal(time)
      expect(silent(new Date(time)).getTime()).to.equal(time)
    })
  })
})

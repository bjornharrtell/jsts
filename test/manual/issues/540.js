import expect from 'expect.js'

import WKTReader from '../../../src/org/locationtech/jts/io/WKTReader.js'
import WKTWriter from '../../../src/org/locationtech/jts/io/WKTWriter.js'
import IsValidOp from '../../../src/org/locationtech/jts/operation/valid/IsValidOp.js'
import TopologyPreservingSimplifier from '../../../src/org/locationtech/jts/simplify/TopologyPreservingSimplifier.js'

describe('Test (#540)', function() {
  const reader = new WKTReader()
  const writer = new WKTWriter()

  it('preserves a shell vertex touched by a hole', function() {
    const input = 'POLYGON ((10 10, 10 80, 50 90, 90 80, 90 10, 10 10), (70 81, 30 81, 50 90, 70 81))'
    const result = TopologyPreservingSimplifier.simplify(reader.read(input), 10)
    expect(writer.write(result)).to.equal(input)
    expect(IsValidOp.isValid(result)).to.equal(true)
  })

  it('handles an empty member in a MultiLineString', function() {
    const input = 'MULTILINESTRING (EMPTY, (10 10, 20 21, 30 30), (10 10, 10 30, 30 30))'
    const result = TopologyPreservingSimplifier.simplify(reader.read(input), 10)
    expect(writer.write(result)).to.equal('MULTILINESTRING ((10 10, 30 30), (10 10, 10 30, 30 30))')
  })

  it('handles an empty member in a MultiPolygon', function() {
    const input = 'MULTIPOLYGON (EMPTY, ((10 90, 10 10, 90 10, 50 60, 10 90)), ((70 90, 90 90, 90 70, 70 70, 70 90)))'
    const result = TopologyPreservingSimplifier.simplify(reader.read(input), 10)
    expect(writer.write(result)).to.equal('MULTIPOLYGON (((10 90, 10 10, 90 10, 50 60, 10 90)), ((70 90, 90 90, 90 70, 70 70, 70 90)))')
  })
})

import expect from 'expect.js'

import LineDissolver from '../../../src/org/locationtech/jts/dissolve/LineDissolver.js'
import WKTReader from '../../../src/org/locationtech/jts/io/WKTReader.js'
import WKTWriter from '../../../src/org/locationtech/jts/io/WKTWriter.js'

describe('LineDissolver', function() {
  const reader = new WKTReader()
  const writer = new WKTWriter()

  it('dissolves shared segments across separate lines (#520)', function() {
    const dissolver = new LineDissolver()
    const first = reader.read('LINESTRING (0 0, 1 0, 2 0)')
    dissolver.add(new WKTReader().read('POINT (3 3)'))
    dissolver.add(first)
    dissolver.add(reader.read('LINESTRING (3 0, 2 0, 1 0)'))
    const result = dissolver.getResult()
    expect(result.getFactory()).to.be(first.getFactory())
    result.normalize()
    expect(writer.write(result)).to.equal('LINESTRING (0 0, 1 0, 2 0, 3 0)')
  })

  it('keeps polygon rings closed inside collections', function() {
    const input = reader.read('GEOMETRYCOLLECTION (POINT (3 3), POLYGON ((0 0, 2 0, 2 2, 0 0)))')
    const result = LineDissolver.dissolve(input)
    expect(writer.write(result)).to.equal('LINESTRING (0 0, 2 0, 2 2, 0 0)')
  })

  it('returns an empty geometry when there are no lines', function() {
    const input = reader.read('MULTILINESTRING EMPTY')
    const result = LineDissolver.dissolve(input)
    expect(result.isEmpty()).to.be(true)
    expect(result.getFactory()).to.be(input.getFactory())
  })
})

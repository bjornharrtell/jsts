import expect from 'expect.js'

import GeometryFactory from '../../../src/org/locationtech/jts/geom/GeometryFactory.js'
import WKTReader from '../../../src/org/locationtech/jts/io/WKTReader.js'
import ConformingDelaunayTriangulationBuilder from '../../../src/org/locationtech/jts/triangulate/ConformingDelaunayTriangulationBuilder.js'

describe('ConformingDelaunayTriangulationBuilder', function() {
  it('splits an encroached constraint into two edges', function() {
    const reader = new WKTReader()
    const builder = new ConformingDelaunayTriangulationBuilder()
    builder.setSites(reader.read('MULTIPOINT ((5 1), (5 -1))'))
    builder.setConstraints(reader.read('LINESTRING (0 0, 10 0)'))

    const edges = builder.getEdges(new GeometryFactory())
    edges.normalize()
    const expected = reader.read('MULTILINESTRING ((0 0, 5 0), (5 0, 10 0), (0 0, 5 1), (0 0, 5 -1), (5 0, 5 1), (5 0, 5 -1), (5 1, 10 0), (5 -1, 10 0))')
    expected.normalize()
    expect(edges.equalsExact(expected)).to.be.ok()
  })
})

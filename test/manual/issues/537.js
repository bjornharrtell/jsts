import expect from 'expect.js'

import ArrayList from '../../../src/java/util/ArrayList.js'
import IllegalStateException from '../../../src/java/lang/IllegalStateException.js'
import OverlayOp from '../../../src/org/locationtech/jts/operation/overlay/OverlayOp.js'
import WKTReader from '../../../src/org/locationtech/jts/io/WKTReader.js'

describe('ArrayList iterator removal (#537)', function() {
  it('removes the last value visited even if the same value occurs earlier', function() {
    const list = new ArrayList()
    for (const value of ['a', 'b', 'a', 'c']) list.add(value)
    const it = list.iterator()
    expect(() => it.remove()).to.throwException(e => expect(e).to.be.a(IllegalStateException))
    it.next()
    it.next()
    expect(it.next()).to.be('a')
    it.remove()
    expect(list.toArray()).to.eql(['a', 'b', 'c'])
    expect(() => it.remove()).to.throwException(e => expect(e).to.be.a(IllegalStateException))
    expect(it.next()).to.be('c')
    it.remove()
    expect(it.hasNext()).to.be(false)
    expect(list.toArray()).to.eql(['a', 'b'])
  })

  it('removes collapsed edges during a polygon union', function() {
    const reader = new WKTReader()
    const a = reader.read('POLYGON ((1074.66 313.86000000000007, 1073.4 311.2, 1091 390.7, 1074.66 313.86, 1074.66 313.86000000000007))')
    const b = reader.read('POLYGON ((1106.9 357.7, 1074.66 313.86000000000007, 1086 337.8, 1106.9 357.7))')
    for (const [first, second] of [[a, b], [b, a]]) {
      const union = OverlayOp.overlayOp(first, second, OverlayOp.UNION)
      expect(Math.abs(union.getArea() - 164.017) < 1e-8).to.be(true)
    }
  })
})

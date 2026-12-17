import RayCrossingCounter from '../algorithm/RayCrossingCounter.js'
import Envelope from '../geom/Envelope.js'
export default class ComponentJumpChecker {
  constructor() {
    ComponentJumpChecker.constructor_.apply(this, arguments)
  }
  static constructor_() {
    this._components = null
    const components = arguments[0]
    this._components = components
  }
  hasJump(line, start, end, seg) {
    const sectionEnv = ComponentJumpChecker.computeEnvelope(line, start, end)
    for (let i = this._components.iterator(); i.hasNext(); ) {
      const comp = i.next()
      if (comp === line) continue
      const compPt = comp.getComponentPoint()
      if (sectionEnv.intersects(compPt) && ComponentJumpChecker.hasJumpAtComponent(compPt, line, start, end, seg))
        return true
    }
    return false
  }
  static hasJumpAtComponent(compPt, line, start, end, seg) {
    const sectionCount = ComponentJumpChecker.crossingCount(compPt, line, start, end)
    const segCount = ComponentJumpChecker.crossingCount(compPt, seg)
    return sectionCount % 2 !== segCount % 2
  }
  static crossingCount(compPt, lineOrSeg, start, end) {
    const counter = new RayCrossingCounter(compPt)
    if (start === undefined) {
      counter.countSegment(lineOrSeg.p0, lineOrSeg.p1)
    } else {
      const pts = lineOrSeg.getParentCoordinates()
      for (let i = start; i < end; i++) 
        counter.countSegment(pts[i], pts[i + 1])
      
    }
    return counter.getCount()
  }
  static computeEnvelope(line, start, end) {
    const env = new Envelope()
    const pts = line.getParentCoordinates()
    for (let i = start; i <= end; i++) 
      env.expandToInclude(pts[i])
    
    return env
  }
}

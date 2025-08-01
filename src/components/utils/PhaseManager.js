import { SketchPhase } from '../phases/SketchPhase.js'
import { WireframePhase } from '../phases/WireframePhase.js'
import { PolishedPhase } from '../phases/PolishedPhase.js'

export class PhaseManager {
  constructor(scene, camera, renderer) {
    this.scene = scene
    this.camera = camera
    this.renderer = renderer
    
    this.phases = {
      sketch: new SketchPhase(scene, camera, renderer),
      wireframe: new WireframePhase(scene, camera, renderer),
      polished: new PolishedPhase(scene, camera, renderer)
    }
    
    this.currentPhase = null
    this.previousPhase = null
    this.isTransitioning = false
    
    this.initializePhases()
  }

  initializePhases() {
    // Initialize all phases
    Object.values(this.phases).forEach(phase => {
      phase.init()
      phase.deactivate() // Start with all phases deactivated
    })
    
    // Activate the sketch phase by default
    this.switchTo('sketch')
  }

  switchTo(phaseName) {
    if (this.isTransitioning) {
      console.warn('Phase transition already in progress')
      return
    }

    if (!this.phases[phaseName]) {
      console.error(`Phase "${phaseName}" does not exist`)
      return
    }

    if (this.currentPhase === phaseName) {
      console.log(`Already in ${phaseName} phase`)
      return
    }

    console.log(`Switching from ${this.currentPhase} to ${phaseName}`)
    
    this.previousPhase = this.currentPhase
    this.currentPhase = phaseName
    
    // Deactivate previous phase
    if (this.previousPhase && this.phases[this.previousPhase]) {
      this.phases[this.previousPhase].deactivate()
    }
    
    // Activate new phase
    this.phases[this.currentPhase].activate()
    
    // TODO: Add transition animations here
    // For now, it's an instant switch
  }

  update(deltaTime) {
    // Update the current active phase
    if (this.currentPhase && this.phases[this.currentPhase]) {
      this.phases[this.currentPhase].update(deltaTime)
    }
  }

  getCurrentPhase() {
    return this.currentPhase
  }

  getPhase(phaseName) {
    return this.phases[phaseName]
  }

  // Method to clean up all phases (useful for disposal)
  cleanup() {
    Object.values(this.phases).forEach(phase => {
      phase.cleanup()
    })
  }
}
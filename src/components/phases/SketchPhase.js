import * as THREE from 'three'

export class SketchPhase {
  constructor(scene, camera, renderer) {
    this.scene = scene
    this.camera = camera
    this.renderer = renderer
    this.objects = []
    this.isActive = false
  }

  init() {
    console.log('Initializing Sketch Phase')
    
    // Create rough, hand-drawn style geometry
    this.createSketchElements()
    this.setupSketchLighting()
    this.setupSketchMaterials()
  }

  createSketchElements() {
    // Placeholder sketchy cube with wobbling vertices
    const geometry = new THREE.BoxGeometry(1, 1, 1, 8, 8, 8)
    
    // Add some randomness to vertices for sketchy effect
    const positions = geometry.attributes.position
    for (let i = 0; i < positions.count; i++) {
      positions.setX(i, positions.getX(i) + (Math.random() - 0.5) * 0.1)
      positions.setY(i, positions.getY(i) + (Math.random() - 0.5) * 0.1)
      positions.setZ(i, positions.getZ(i) + (Math.random() - 0.5) * 0.1)
    }
    positions.needsUpdate = true
    
    const material = new THREE.MeshStandardMaterial({
      color: 0x333333,
      wireframe: true,
      opacity: 0.8,
      transparent: true
    })
    
    const sketchCube = new THREE.Mesh(geometry, material)
    sketchCube.name = 'sketch-cube'
    
    this.objects.push(sketchCube)
    this.scene.add(sketchCube)
  }

  setupSketchLighting() {
    // Warm, organic lighting for sketch phase
    const ambientLight = new THREE.AmbientLight(0xfff8e1, 0.4)
    ambientLight.name = 'sketch-ambient'
    this.scene.add(ambientLight)
    
    const directionalLight = new THREE.DirectionalLight(0xfff3c4, 0.6)
    directionalLight.position.set(5, 5, 3)
    directionalLight.name = 'sketch-directional'
    this.scene.add(directionalLight)
  }

  setupSketchMaterials() {
    // Paper-like background
    this.scene.background = new THREE.Color(0xfefefe)
  }

  activate() {
    console.log('Activating Sketch Phase')
    this.isActive = true
    
    // Show sketch elements
    this.objects.forEach(obj => {
      obj.visible = true
    })
  }

  deactivate() {
    console.log('Deactivating Sketch Phase')
    this.isActive = false
    
    // Hide sketch elements
    this.objects.forEach(obj => {
      obj.visible = false
    })
  }

  update(deltaTime) {
    if (!this.isActive) return
    
    // Animate sketch elements with organic movement
    this.objects.forEach((obj, index) => {
      if (obj.name === 'sketch-cube') {
        obj.rotation.x += Math.sin(Date.now() * 0.001 + index) * 0.005
        obj.rotation.y += Math.cos(Date.now() * 0.001 + index) * 0.005
        obj.position.y = Math.sin(Date.now() * 0.002 + index) * 0.1
      }
    })
  }

  cleanup() {
    // Remove all sketch objects from scene
    this.objects.forEach(obj => {
      this.scene.remove(obj)
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) obj.material.dispose()
    })
    
    // Remove sketch-specific lighting
    const sketchLights = this.scene.children.filter(child => 
      child.name && child.name.includes('sketch')
    )
    sketchLights.forEach(light => this.scene.remove(light))
    
    this.objects = []
  }
}
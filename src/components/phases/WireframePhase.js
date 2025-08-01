import * as THREE from 'three'

export class WireframePhase {
  constructor(scene, camera, renderer) {
    this.scene = scene
    this.camera = camera
    this.renderer = renderer
    this.objects = []
    this.isActive = false
  }

  init() {
    console.log('Initializing Wireframe Phase')
    
    this.createWireframeElements()
    this.setupWireframeLighting()
    this.setupWireframeMaterials()
  }

  createWireframeElements() {
    // Clean geometric wireframe structures
    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const edges = new THREE.EdgesGeometry(geometry)
    
    const material = new THREE.LineBasicMaterial({ 
      color: 0x4a90e2,
      linewidth: 2,
      opacity: 0.9,
      transparent: true
    })
    
    const wireframe = new THREE.LineSegments(edges, material)
    wireframe.name = 'wireframe-cube'
    
    // Grid helper for architectural feel
    const gridHelper = new THREE.GridHelper(5, 10, 0x4a90e2, 0x87ceeb)
    gridHelper.name = 'wireframe-grid'
    gridHelper.material.opacity = 0.3
    gridHelper.material.transparent = true
    
    this.objects.push(wireframe, gridHelper)
    this.scene.add(wireframe, gridHelper)
  }

  setupWireframeLighting() {
    // Cool, technical lighting for wireframe phase
    const ambientLight = new THREE.AmbientLight(0xe3f2fd, 0.5)
    ambientLight.name = 'wireframe-ambient'
    this.scene.add(ambientLight)
    
    const directionalLight = new THREE.DirectionalLight(0xbbdefb, 0.7)
    directionalLight.position.set(8, 8, 4)
    directionalLight.name = 'wireframe-directional'
    this.scene.add(directionalLight)
  }

  setupWireframeMaterials() {
    // Blueprint-like background
    this.scene.background = new THREE.Color(0xf8fbff)
  }

  activate() {
    console.log('Activating Wireframe Phase')
    this.isActive = true
    
    this.objects.forEach(obj => {
      obj.visible = true
    })
  }

  deactivate() {
    console.log('Deactivating Wireframe Phase')
    this.isActive = false
    
    this.objects.forEach(obj => {
      obj.visible = false
    })
  }

  update(deltaTime) {
    if (!this.isActive) return
    
    // Precise, measured animations
    this.objects.forEach((obj, index) => {
      if (obj.name === 'wireframe-cube') {
        obj.rotation.x += 0.008
        obj.rotation.y += 0.012
      }
    })
  }

  cleanup() {
    this.objects.forEach(obj => {
      this.scene.remove(obj)
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach(mat => mat.dispose())
        } else {
          obj.material.dispose()
        }
      }
    })
    
    const wireframeLights = this.scene.children.filter(child => 
      child.name && child.name.includes('wireframe')
    )
    wireframeLights.forEach(light => this.scene.remove(light))
    
    this.objects = []
  }
}
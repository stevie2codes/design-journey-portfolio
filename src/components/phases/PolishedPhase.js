import * as THREE from 'three'

export class PolishedPhase {
  constructor(scene, camera, renderer) {
    this.scene = scene
    this.camera = camera
    this.renderer = renderer
    this.objects = []
    this.isActive = false
  }

  init() {
    console.log('Initializing Polished Phase')
    
    this.createPolishedElements()
    this.setupPolishedLighting()
    this.setupPolishedMaterials()
  }

  createPolishedElements() {
    // High-fidelity, photorealistic elements
    const geometry = new THREE.BoxGeometry(1, 1, 1)
    
    // Create multiple materials for different faces
    const materials = [
      new THREE.MeshStandardMaterial({ color: 0x646cff, metalness: 0.3, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x747bff, metalness: 0.3, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x535bf2, metalness: 0.3, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x646cff, metalness: 0.3, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x747bff, metalness: 0.3, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x535bf2, metalness: 0.3, roughness: 0.4 })
    ]
    
    const polishedCube = new THREE.Mesh(geometry, materials)
    polishedCube.name = 'polished-cube'
    polishedCube.castShadow = true
    polishedCube.receiveShadow = true
    
    // Add a subtle ground plane for shadows
    const groundGeometry = new THREE.PlaneGeometry(10, 10)
    const groundMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xffffff, 
      roughness: 0.8,
      metalness: 0.1
    })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -1
    ground.receiveShadow = true
    ground.name = 'polished-ground'
    
    this.objects.push(polishedCube, ground)
    this.scene.add(polishedCube, ground)
  }

  setupPolishedLighting() {
    // Professional, studio-quality lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
    ambientLight.name = 'polished-ambient'
    this.scene.add(ambientLight)
    
    // Key light
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.0)
    keyLight.position.set(5, 10, 5)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 2048
    keyLight.shadow.mapSize.height = 2048
    keyLight.name = 'polished-key'
    this.scene.add(keyLight)
    
    // Fill light
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4)
    fillLight.position.set(-3, 5, -2)
    fillLight.name = 'polished-fill'
    this.scene.add(fillLight)
    
    // Rim light
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.6)
    rimLight.position.set(-5, 2, -5)
    rimLight.name = 'polished-rim'
    this.scene.add(rimLight)
  }

  setupPolishedMaterials() {
    // Premium white background
    this.scene.background = new THREE.Color(0xfafafa)
  }

  activate() {
    console.log('Activating Polished Phase')
    this.isActive = true
    
    this.objects.forEach(obj => {
      obj.visible = true
    })
  }

  deactivate() {
    console.log('Deactivating Polished Phase')
    this.isActive = false
    
    this.objects.forEach(obj => {
      obj.visible = false
    })
  }

  update(deltaTime) {
    if (!this.isActive) return
    
    // Smooth, premium animations
    this.objects.forEach((obj, index) => {
      if (obj.name === 'polished-cube') {
        obj.rotation.x += 0.005
        obj.rotation.y += 0.01
        obj.position.y = Math.sin(Date.now() * 0.001) * 0.2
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
    
    const polishedLights = this.scene.children.filter(child => 
      child.name && child.name.includes('polished')
    )
    polishedLights.forEach(light => this.scene.remove(light))
    
    this.objects = []
  }
}
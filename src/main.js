import './styles/main.css'
import * as THREE from 'three'
import { gsap } from 'gsap'
import Stats from 'stats.js'
import GUI from 'lil-gui'
import { PhaseManager } from './components/utils/PhaseManager.js'

class DesignJourneyPortfolio {
  constructor() {
    this.scene = null
    this.camera = null
    this.renderer = null
    this.stats = null
    this.gui = null
    this.phaseManager = null
    this.clock = new THREE.Clock()
    
    this.init()
    this.setupGUI()
    this.animate()
  }

  init() {
    // Scene setup
    this.scene = new THREE.Scene()

    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    this.camera.position.set(0, 0, 5)

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true })
    this.renderer.setSize(window.innerWidth, window.innerHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap

    // Add to DOM
    const app = document.querySelector('#app')
    app.innerHTML = ''
    app.appendChild(this.renderer.domElement)

    // Stats setup
    this.stats = new Stats()
    this.stats.showPanel(0)
    document.body.appendChild(this.stats.dom)

    // Initialize phase management system
    this.phaseManager = new PhaseManager(this.scene, this.camera, this.renderer)

    // Handle window resize
    window.addEventListener('resize', () => this.onWindowResize())
  }

  setupGUI() {
    this.gui = new GUI()
    
    const phaseController = {
      phase: this.phaseManager.getCurrentPhase()
    }

    this.gui
      .add(phaseController, 'phase', ['sketch', 'wireframe', 'polished'])
      .name('Design Phase')
      .onChange((value) => {
        this.phaseManager.switchTo(value)
      })

    // Add camera controls
    const cameraFolder = this.gui.addFolder('Camera')
    cameraFolder.add(this.camera.position, 'x', -10, 10).name('Position X')
    cameraFolder.add(this.camera.position, 'y', -10, 10).name('Position Y')
    cameraFolder.add(this.camera.position, 'z', 1, 20).name('Position Z')
    cameraFolder.close()

    // Add scene controls
    const sceneFolder = this.gui.addFolder('Scene')
    sceneFolder.add(this.renderer.shadowMap, 'enabled').name('Shadows')
    sceneFolder.close()
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(window.innerWidth, window.innerHeight)
  }

  animate() {
    requestAnimationFrame(() => this.animate())
    
    this.stats.begin()
    
    const deltaTime = this.clock.getDelta()
    
    // Update phase manager
    if (this.phaseManager) {
      this.phaseManager.update(deltaTime)
    }
    
    this.renderer.render(this.scene, this.camera)
    
    this.stats.end()
  }

  // Cleanup method for disposal
  dispose() {
    if (this.phaseManager) {
      this.phaseManager.cleanup()
    }
    
    if (this.gui) {
      this.gui.destroy()
    }
    
    if (this.stats && this.stats.dom) {
      document.body.removeChild(this.stats.dom)
    }
    
    window.removeEventListener('resize', this.onWindowResize)
  }
}

// Initialize the portfolio
const portfolio = new DesignJourneyPortfolio()

// Make it globally accessible for debugging
window.portfolio = portfolio

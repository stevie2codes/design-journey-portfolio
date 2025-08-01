# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
An immersive 3D portfolio website that represents a designer's creative workflow journey using Three.js. The experience evolves through three distinct visual phases that mirror the design process: Ideation (Sketchy) → Planning (Wireframe) → Execution (Polished).

## Core Concept
**"The Design Journey"** - A meta-portfolio that tells the story of design thinking through interactive 3D environments. Users progress through phases that visually transform from rough sketches to wireframes to polished presentations.

## Technical Architecture

### Tech Stack
- **Framework**: Vanilla Three.js + Vite
- **Animation**: GSAP for timeline orchestration
- **Shaders**: Custom GLSL for seamless transitions
- **Build Tool**: Vite for fast development
- **Version Control**: Git with frequent commits

### Common Commands
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build locally
npm install        # Install dependencies
```

### Project Structure
```
src/
├── components/
│   ├── phases/
│   │   ├── SketchPhase.js       # Rough, hand-drawn aesthetics
│   │   ├── WireframePhase.js    # Clean geometric structures
│   │   └── PolishedPhase.js     # High-fidelity project displays
│   ├── transitions/
│   │   ├── PhaseTransition.js   # Manages morphing between phases
│   │   └── shaders/             # Custom GLSL transition effects
│   ├── ui/                      # Interface components
│   └── utils/                   # Helper functions
├── assets/
│   ├── textures/               # Paper, materials, etc.
│   ├── models/                 # 3D assets
│   └── fonts/                  # Typography assets
├── styles/                     # CSS styling
└── data/
    └── projects.js             # Portfolio project data
```

## Three Phases Detailed

### Phase 1: Sketch/Ideation
**Visual Style**: Raw, organic, hand-drawn
- Animated line drawing effects
- Paper textures with coffee stains
- Wobbling, imperfect geometries
- Floating post-it notes and concept sketches
- Pencil stroke particles
- Organic hover interactions

### Phase 2: Wireframe/Planning
**Visual Style**: Clean, architectural, systematic
- Blueprint aesthetics with grid systems
- Monochromatic color palette (blues/grays)
- Geometric wireframe structures
- Projects as architectural models
- Dotted connection lines
- Measured, precise movements

### Phase 3: Polished/Execution
**Visual Style**: Professional, high-fidelity
- Photorealistic materials and lighting
- Smooth animations and premium interactions
- Rich textures and perfect typography
- Gallery-style project presentation
- Professional color schemes
- Museum exhibit aesthetic

## Key Features to Implement

### Transition System
- **Morphing Animations**: Lines evolve into surfaces, rough becomes smooth
- **Custom Shaders**: Material properties interpolate between phases
- **Timeline Orchestration**: GSAP controls complex animation sequences
- **Camera Movements**: Smooth transitions between viewpoints

### Interactive Elements
- **Progressive Disclosure**: Navigate from abstract to concrete
- **Project Discovery**: Each phase reveals different aspects of work
- **Process Storytelling**: Visual narrative of design thinking
- **Responsive Design**: Works on mobile and desktop

### Performance Considerations
- **Progressive Loading**: Load assets based on current phase
- **LOD System**: Different detail levels for performance
- **Shader Optimization**: Efficient material transitions
- **Mobile Adaptations**: Touch-friendly interactions

## Project Data Structure
```javascript
const project = {
  id: 'unique-project-id',
  title: 'Project Name',
  category: 'UX/UI | Visual Design | Development',
  phases: {
    sketch: {
      elements: [...], // Rough lines, concepts
      animations: [...], // Drawing sequences
      interactions: [...]
    },
    wireframe: {
      structure: [...], // Clean geometry
      layout: [...], // Grid systems
      navigation: [...]
    },
    polished: {
      assets: [...], // Final materials
      presentation: [...], // Gallery display
      details: [...] // Rich content
    }
  },
  story: 'Design process narrative...',
  technologies: ['Three.js', 'React', 'etc.'],
  outcomes: 'Project results and impact'
}
```

## Development Workflow

### Phase-Based Development
1. **Foundation**: Scene setup, phase management, basic navigation
2. **Sketch World**: Hand-drawn aesthetics, animated strokes
3. **Wireframe World**: Clean geometry, blueprint styling
4. **Polished Gallery**: High-fidelity presentation
5. **Transitions**: Seamless morphing between phases
6. **Polish**: Performance, responsiveness, final touches

### Git Strategy
- Frequent commits with descriptive messages
- Feature branches for major phases
- Clear commit prefixes: `feat:`, `fix:`, `style:`, `refactor:`

## Key Dependencies
```json
{
  "three": "Latest version for 3D rendering",
  "gsap": "Animation timeline control",
  "lil-gui": "Development debugging",
  "stats.js": "Performance monitoring"
}
```

## Development Notes
- Prioritize visual impact and smooth transitions
- Focus on storytelling through visual progression
- Maintain 60fps performance throughout
- Design mobile-first responsive interactions
- Use modular architecture for easy maintenance
- Implement progressive enhancement strategies
- The project uses ES modules (`"type": "module"` in package.json)
- Vite handles module bundling and hot reloading
- Three.js TypeScript definitions are included for better development experience

## Technical Challenges
- **Shader Complexity**: Smooth material transitions
- **Performance**: Maintaining frame rate during transitions
- **Responsive Design**: 3D experience on mobile
- **Loading Strategy**: Progressive asset loading
- **Cross-browser**: WebGL compatibility

## Success Metrics
- **Visual Impact**: Stunning transitions that wow viewers
- **Storytelling**: Clear narrative of design process
- **Performance**: Smooth 60fps on modern devices
- **Accessibility**: Works across devices and browsers
- **Memorability**: Unique approach that stands out
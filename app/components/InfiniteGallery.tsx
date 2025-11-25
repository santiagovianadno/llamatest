'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'

export interface ImageData {
  src: string
  keywords: string[]
  title: string
  author: string
  year: number
  designArea: string
  projectUrl: string
}

export const images: ImageData[] = [
  { 
    src: 'https://assets.codepen.io/58281/lama-3.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'mamífero'],
    title: 'Llama en el Altiplano',
    author: 'María González',
    year: 2023,
    designArea: 'Fotografía de Naturaleza',
    projectUrl: 'https://ejemplo.com/proyecto1'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-2.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'retrato'],
    title: 'Retrato de Llama',
    author: 'Carlos Ramírez',
    year: 2022,
    designArea: 'Fotografía de Retrato',
    projectUrl: 'https://ejemplo.com/proyecto2'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-1.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'primer plano'],
    title: 'Detalle de Llama',
    author: 'Ana Martínez',
    year: 2024,
    designArea: 'Fotografía Macro',
    projectUrl: 'https://ejemplo.com/proyecto3'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-3.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'mamífero'],
    title: 'Llama en el Altiplano',
    author: 'María González',
    year: 2023,
    designArea: 'Fotografía de Naturaleza',
    projectUrl: 'https://ejemplo.com/proyecto1'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-2.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'retrato'],
    title: 'Retrato de Llama',
    author: 'Carlos Ramírez',
    year: 2022,
    designArea: 'Fotografía de Retrato',
    projectUrl: 'https://ejemplo.com/proyecto2'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-1.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'primer plano'],
    title: 'Detalle de Llama',
    author: 'Ana Martínez',
    year: 2024,
    designArea: 'Fotografía Macro',
    projectUrl: 'https://ejemplo.com/proyecto3'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-3.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'mamífero'],
    title: 'Llama en el Altiplano',
    author: 'María González',
    year: 2023,
    designArea: 'Fotografía de Naturaleza',
    projectUrl: 'https://ejemplo.com/proyecto1'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-2.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'retrato'],
    title: 'Retrato de Llama',
    author: 'Carlos Ramírez',
    year: 2022,
    designArea: 'Fotografía de Retrato',
    projectUrl: 'https://ejemplo.com/proyecto2'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-1.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'primer plano'],
    title: 'Detalle de Llama',
    author: 'Ana Martínez',
    year: 2024,
    designArea: 'Fotografía Macro',
    projectUrl: 'https://ejemplo.com/proyecto3'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-3.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'mamífero'],
    title: 'Llama en el Altiplano',
    author: 'María González',
    year: 2023,
    designArea: 'Fotografía de Naturaleza',
    projectUrl: 'https://ejemplo.com/proyecto1'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-2.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'retrato'],
    title: 'Retrato de Llama',
    author: 'Carlos Ramírez',
    year: 2022,
    designArea: 'Fotografía de Retrato',
    projectUrl: 'https://ejemplo.com/proyecto2'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-1.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'primer plano'],
    title: 'Detalle de Llama',
    author: 'Ana Martínez',
    year: 2024,
    designArea: 'Fotografía Macro',
    projectUrl: 'https://ejemplo.com/proyecto3'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-1.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'primer plano'],
    title: 'Detalle de Llama',
    author: 'Ana Martínez',
    year: 2024,
    designArea: 'Fotografía Macro',
    projectUrl: 'https://ejemplo.com/proyecto3'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-3.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'mamífero'],
    title: 'Llama en el Altiplano',
    author: 'María González',
    year: 2023,
    designArea: 'Fotografía de Naturaleza',
    projectUrl: 'https://ejemplo.com/proyecto1'
  },
  { 
    src: 'https://assets.codepen.io/58281/lama-2.jpg?width=1100&format=auto', 
    keywords: ['animal', 'llama', 'naturaleza', 'vida silvestre', 'retrato'],
    title: 'Retrato de Llama',
    author: 'Carlos Ramírez',
    year: 2022,
    designArea: 'Fotografía de Retrato',
    projectUrl: 'https://ejemplo.com/proyecto2'
  },
]

const vertexShader = `
precision mediump float;
uniform float u_diff;
varying vec2 vUv;
void main(){
  vec3 pos = position;
  
  pos.y *= 1. - u_diff;
  pos.x *= 1. - u_diff;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);;
}
`

const fragmentShader = `
precision mediump float;
uniform vec2 u_res;
uniform vec2 u_size;
uniform sampler2D u_texture;
vec2 cover(vec2 screenSize, vec2 imageSize, vec2 uv) {
  float screenRatio = screenSize.x / screenSize.y;
  float imageRatio = imageSize.x / imageSize.y;
  vec2 newSize = screenRatio < imageRatio 
      ? vec2(imageSize.x * (screenSize.y / imageSize.y), screenSize.y)
      : vec2(screenSize.x, imageSize.y * (screenSize.x / imageSize.x));
  vec2 newOffset = (screenRatio < imageRatio 
      ? vec2((newSize.x - screenSize.x) / 2.0, 0.0) 
      : vec2(0.0, (newSize.y - screenSize.y) / 2.0)) / newSize;
  return uv * screenSize / newSize + newOffset;
}
varying vec2 vUv;
void main() {
    vec2 uv = vUv;
    vec2 uvCover = cover(u_res, u_size, uv);
    vec4 texture = texture2D(u_texture, uvCover);
	
    gl_FragColor = texture;
}
`

class Plane extends THREE.Object3D {
  el: HTMLElement
  x: number = 0
  y: number = 0
  my: number
  geometry: THREE.BufferGeometry
  material: THREE.ShaderMaterial
  texture: THREE.Texture | null = null
  mesh: THREE.Mesh
  rect: DOMRect | null = null
  xOffset: number = 0
  yOffset: number = 0

  constructor(el: HTMLElement, i: number, loader: THREE.TextureLoader, ww: number, wh: number) {
    super()
    this.el = el
    this.my = 1 - ((i % 5) * 0.1)
    
    const geometry = new THREE.PlaneGeometry(1, 1, 1, 1)
    this.geometry = geometry
    
    this.material = new THREE.ShaderMaterial({
      fragmentShader,
      vertexShader,
      uniforms: {
        u_texture: { value: null as THREE.Texture | null },
        u_res: { value: new THREE.Vector2(1, 1) },
        u_size: { value: new THREE.Vector2(1, 1) },
        u_diff: { value: 0 }
      }
    })

    const src = this.el.getAttribute('data-src')
    if (src) {
      this.texture = loader.load(src, (texture) => {
        texture.minFilter = THREE.LinearFilter
        texture.generateMipmaps = false
        const { naturalWidth, naturalHeight } = texture.image
        const { u_size, u_texture } = this.material.uniforms
        u_texture.value = texture
        u_size.value.x = naturalWidth
        u_size.value.y = naturalHeight
      })
    }

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.add(this.mesh)

    this.resize(ww, wh)
  }

  update = (x: number, y: number, max: { x: number; y: number }, diff: number) => {
    if (!this.rect) return

    const { right, bottom } = this.rect
    const { u_diff } = this.material.uniforms

    this.y = gsap.utils.wrap(
      -(max.y - bottom),
      bottom,
      y * this.my
    ) - this.yOffset

    this.x = gsap.utils.wrap(
      -(max.x - right),
      right,
      x
    ) - this.xOffset

    u_diff.value = diff

    this.position.x = this.x
    this.position.y = this.y
  }

  resize(ww: number, wh: number) {
    this.rect = this.el.getBoundingClientRect()
    const { left, top, width, height } = this.rect
    const { u_res } = this.material.uniforms

    this.xOffset = (left + (width / 2)) - (ww / 2)
    this.yOffset = (top + (height / 2)) - (wh / 2)
    this.position.x = this.xOffset
    this.position.y = this.yOffset

    u_res.value.x = width
    u_res.value.y = height

    this.mesh.scale.set(width, height, 1)
  }
}

interface InfiniteGalleryProps {
  searchQuery: string
  onImageClick: (image: ImageData) => void
}

export default function InfiniteGallery({ searchQuery, onImageClick }: InfiniteGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const onImageClickRef = useRef(onImageClick)
  const filteredImagesRef = useRef<ImageData[]>([])
  
  // Filter images based on search query
  const filteredImages = images.filter(img => {
    if (!searchQuery.trim()) return true
    const query = searchQuery.toLowerCase()
    return img.keywords.some(keyword => keyword.toLowerCase().includes(query))
  })
  
  // Update refs
  filteredImagesRef.current = filteredImages
  onImageClickRef.current = onImageClick
  const coreRef = useRef<{
    tx: number
    ty: number
    cx: number
    cy: number
    diff: number
    wheel: { x: number; y: number }
    on: { x: number; y: number }
    max: { x: number; y: number }
    isDragging: boolean
    scene: THREE.Scene
    camera: THREE.OrthographicCamera
    renderer: THREE.WebGLRenderer
    planes: Plane[]
    tick: () => void
    onMouseMove: (e: MouseEvent) => void
    onMouseDown: (e: MouseEvent) => void
    onMouseUp: (e: MouseEvent) => void
    onWheel: (e: WheelEvent) => void
    resize: () => void
  } | null>(null)

  useEffect(() => {
    if (!containerRef.current || !gridRef.current) return

    let ww = window.innerWidth
    let wh = window.innerHeight
    const isFirefox = navigator.userAgent.indexOf('Firefox') > -1
    const isWindows = navigator.appVersion.indexOf("Win") != -1
    const mouseMultiplier = 0.6
    const firefoxMultiplier = 20
    const multipliers = {
      mouse: isWindows ? mouseMultiplier * 2 : mouseMultiplier,
      firefox: isWindows ? firefoxMultiplier * 2 : firefoxMultiplier
    }

    const el = gridRef.current
    const loader = new THREE.TextureLoader()

    // Create Core
    const core = {
      tx: 0,
      ty: 0,
      cx: 0,
      cy: 0,
      diff: 0,
      wheel: { x: 0, y: 0 },
      on: { x: 0, y: 0 },
      max: { x: 0, y: 0 },
      isDragging: false,
      scene: new THREE.Scene(),
      camera: new THREE.OrthographicCamera(
        ww / -2, ww / 2, wh / 2, wh / -2, 1, 1000
      ),
      renderer: new THREE.WebGLRenderer({ antialias: true }),
      planes: [] as Plane[],
      tick: () => {},
      onMouseMove: () => {},
      onMouseDown: () => {},
      onMouseUp: () => {},
      onWheel: () => {},
      resize: () => {}
    }

    core.camera.lookAt(core.scene.position)
    core.camera.position.z = 1
    core.renderer.setSize(ww, wh)
    core.renderer.setPixelRatio(
      gsap.utils.clamp(1, 1.5, window.devicePixelRatio)
    )
    containerRef.current.appendChild(core.renderer.domElement)

    // Wait for next frame to ensure all grids are rendered
    requestAnimationFrame(() => {
      // Add planes from all grids
      const allGrids = document.querySelectorAll('.js-grid')
      let planeIndex = 0
      allGrids.forEach((grid) => {
        const planeElements = grid.querySelectorAll('.js-plane')
        Array.from(planeElements).forEach((el) => {
          const plane = new Plane(el as HTMLElement, planeIndex, loader, ww, wh)
          core.scene.add(plane)
          core.planes.push(plane)
          planeIndex++
        })
      })
      
      // Initial resize after planes are added
      core.resize()
    })

    // Tick function
    core.tick = () => {
      const xDiff = core.tx - core.cx
      const yDiff = core.ty - core.cy

      core.cx += xDiff * 0.085
      core.cx = Math.round(core.cx * 100) / 100

      core.cy += yDiff * 0.085
      core.cy = Math.round(core.cy * 100) / 100

      core.diff = Math.max(
        Math.abs(yDiff * 0.0001),
        Math.abs(xDiff * 0.0001)
      )

      if (core.planes.length) {
        core.planes.forEach(plane =>
          plane.update(core.cx, core.cy, core.max, core.diff)
        )
      }
      core.renderer.render(core.scene, core.camera)
    }

    // Store click position for raycasting
    let clickPosition = { x: 0, y: 0 }
    let isClick = false

    // Event handlers
    core.onMouseMove = ({ clientX, clientY }: MouseEvent) => {
      // Check if hovering over a plane
      if (!core.isDragging) {
        const mouseX = (clientX / ww) * 2 - 1
        const mouseY = -(clientY / wh) * 2 + 1
        const raycaster = new THREE.Raycaster()
        const mouse = new THREE.Vector2(mouseX, mouseY)
        raycaster.setFromCamera(mouse, core.camera)
        
        const intersects = raycaster.intersectObjects(core.planes, true)
        if (intersects.length > 0 && core.renderer.domElement) {
          core.renderer.domElement.style.cursor = 'pointer'
        } else if (core.renderer.domElement) {
          core.renderer.domElement.style.cursor = 'grab'
        }
      }

      if (!core.isDragging) return

      core.tx = core.on.x + clientX * 2.5
      core.ty = core.on.y - clientY * 2.5
    }

    core.onMouseDown = ({ clientX, clientY }: MouseEvent) => {
      clickPosition.x = (clientX / ww) * 2 - 1
      clickPosition.y = -(clientY / wh) * 2 + 1
      isClick = true

      if (core.isDragging) return

      // Check if clicking on a plane - if so, don't start dragging
      const mouseX = (clientX / ww) * 2 - 1
      const mouseY = -(clientY / wh) * 2 + 1
      const raycaster = new THREE.Raycaster()
      const mouse = new THREE.Vector2(mouseX, mouseY)
      raycaster.setFromCamera(mouse, core.camera)
      
      const intersects = raycaster.intersectObjects(core.planes, true)
      if (intersects.length > 0) {
        // Clicked on an image, will handle in mouseUp
        return
      }

      core.isDragging = true
      if (core.renderer.domElement) {
        core.renderer.domElement.style.cursor = 'grabbing'
      }
      core.on.x = core.tx - clientX * 2.5
      core.on.y = core.ty + clientY * 2.5
    }

    core.onMouseUp = () => {
      if (isClick && !core.isDragging) {
        // Use raycasting to detect which plane was clicked
        const raycaster = new THREE.Raycaster()
        const mouse = new THREE.Vector2(clickPosition.x, clickPosition.y)
        raycaster.setFromCamera(mouse, core.camera)
        
        const intersects = raycaster.intersectObjects(core.planes, true)
        if (intersects.length > 0) {
          const clickedPlane = intersects[0].object.parent as Plane
          if (clickedPlane && clickedPlane.el) {
            const imageIndex = clickedPlane.el.getAttribute('data-image-index')
            if (imageIndex !== null) {
              const index = parseInt(imageIndex)
              const allImages = filteredImagesRef.current.length > 0 ? filteredImagesRef.current : images
              if (index >= 0 && index < allImages.length) {
                onImageClickRef.current(allImages[index])
              }
            }
          }
        }
      }
      isClick = false
      
      if (core.isDragging && core.renderer.domElement) {
        core.renderer.domElement.style.cursor = 'grab'
      }
      
      if (!core.isDragging) return
      core.isDragging = false
    }

    core.onWheel = (e: WheelEvent) => {
      const { mouse, firefox } = multipliers

      core.wheel.x = (e as any).wheelDeltaX || e.deltaX * -1
      core.wheel.y = (e as any).wheelDeltaY || e.deltaY * -1
      if (isFirefox && e.deltaMode === 1) {
        core.wheel.x *= firefox
        core.wheel.y *= firefox
      }
      core.wheel.y *= mouse
      core.wheel.x *= mouse

      core.tx += core.wheel.x
      core.ty -= core.wheel.y
    }

    core.resize = () => {
      ww = window.innerWidth
      wh = window.innerHeight

      // Get the bounding rect from all grids combined
      const allGrids = document.querySelectorAll('.js-grid')
      let maxRight = 0
      let maxBottom = 0
      allGrids.forEach((grid) => {
        const rect = (grid as HTMLElement).getBoundingClientRect()
        maxRight = Math.max(maxRight, rect.right)
        maxBottom = Math.max(maxBottom, rect.bottom)
      })

      core.max.x = maxRight
      core.max.y = maxBottom

      core.camera.left = ww / -2
      core.camera.right = ww / 2
      core.camera.top = wh / 2
      core.camera.bottom = wh / -2
      core.camera.updateProjectionMatrix()

      core.renderer.setSize(ww, wh)

      core.planes.forEach(plane => plane.resize(ww, wh))
    }

    // Add event listeners
    gsap.ticker.add(core.tick)
    window.addEventListener('mousemove', core.onMouseMove)
    window.addEventListener('mousedown', core.onMouseDown)
    window.addEventListener('mouseup', core.onMouseUp)
    window.addEventListener('wheel', core.onWheel)
    window.addEventListener('resize', core.resize)

    coreRef.current = core

    // Cleanup
    return () => {
      gsap.ticker.remove(core.tick)
      window.removeEventListener('mousemove', core.onMouseMove)
      window.removeEventListener('mousedown', core.onMouseDown)
      window.removeEventListener('mouseup', core.onMouseUp)
      window.removeEventListener('wheel', core.onWheel)
      window.removeEventListener('resize', core.resize)

      // Dispose Three.js resources
      core.planes.forEach(plane => {
        if (plane.texture) {
          plane.texture.dispose()
        }
        plane.material.dispose()
        plane.geometry.dispose()
      })
      core.renderer.dispose()

      if (containerRef.current && core.renderer.domElement.parentNode) {
        core.renderer.domElement.parentNode.removeChild(core.renderer.domElement)
      }
    }
  }, [filteredImages])

  // Use filtered images, or duplicate them for infinite scroll effect
  const displayImages = filteredImages.length > 0 ? filteredImages : images


  return (
    <>
      <div ref={containerRef} />
      <div ref={gridRef} className="grid js-grid">
        {displayImages.map((img, i) => (
          <div key={i}>
            <figure 
              className="js-plane" 
              data-src={img.src}
              data-image-index={i}
            ></figure>
          </div>
        ))}
      </div>
      <div className="page js-page"></div>
      <div className="grid js-grid">
        {displayImages.map((img, i) => (
          <div key={`second-${i}`}>
            <figure 
              className="js-plane" 
              data-src={img.src}
              data-image-index={i}
            ></figure>
          </div>
        ))}
      </div>
      <div className="page js-page"></div>
    </>
  )
}


import React, { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader'

export default function ArmViewer(){
  const mountRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const cameraRef = useRef(null)
  const groupRef = useRef(null)
  const [loadedFilesLabel, setLoadedFilesLabel] = useState('Load URDF / STL')

  useEffect(()=>{
    const mount = mountRef.current
    if(!mount) return

    const width = mount.clientWidth
    const height = mount.clientHeight
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width/height, 0.1, 1000)
    camera.position.set(0, 40, 140)

    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.enablePan = false
    controls.minDistance = 50
    controls.maxDistance = 300

    const light = new THREE.DirectionalLight(0x8ff6ff, 1.1)
    light.position.set(80, 120, 100)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0x1f4a5a, 0.4))

    // group for loaded model or fallback arm
    const group = new THREE.Group(); scene.add(group)
    groupRef.current = group

    // fallback simple arm (visible until URDF/STLs are loaded)
    const mat = new THREE.MeshStandardMaterial({ color: 0x2ed8ff, metalness: 0.32, roughness: 0.34 })
    const base = new THREE.Group(); group.add(base)
    const baseGeom = new THREE.CylinderGeometry(12,12,10,24)
    const baseMesh = new THREE.Mesh(baseGeom, new THREE.MeshStandardMaterial({ color: 0x02060a, metalness: 0.5, roughness: 0.8 }))
    baseMesh.position.y = -5
    base.add(baseMesh)

    const joint1 = new THREE.Group(); joint1.position.y = 0; base.add(joint1)
    const seg1 = new THREE.Mesh(new THREE.BoxGeometry(10,48,10), mat); seg1.position.y = 24; joint1.add(seg1)

    const joint2 = new THREE.Group(); joint2.position.y = 48; joint1.add(joint2)
    const seg2 = new THREE.Mesh(new THREE.BoxGeometry(9,36,9), mat); seg2.position.y = 18; joint2.add(seg2)

    const joint3 = new THREE.Group(); joint3.position.y = 36; joint2.add(joint3)
    const seg3 = new THREE.Mesh(new THREE.BoxGeometry(8,28,8), mat); seg3.position.y = 14; joint3.add(seg3)

    const gripper = new THREE.Group(); gripper.position.y = 28; joint3.add(gripper)
    const eff = new THREE.Mesh(new THREE.BoxGeometry(4,14,18), new THREE.MeshStandardMaterial({ color: 0x7af7d5, metalness: 0.28, roughness: 0.3 })); eff.position.y = 7; gripper.add(eff)

    // subtle floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(600,600), new THREE.MeshStandardMaterial({ color: 0x02060a, opacity: 0.55, transparent: true }))
    floor.rotation.x = -Math.PI/2; floor.position.y = -8; scene.add(floor)

    // store refs
    sceneRef.current = scene
    rendererRef.current = renderer
    cameraRef.current = camera

    let raf = null
    function onResize(){
      const w = mount.clientWidth; const h = mount.clientHeight
      camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h)
    }

    let mouseX = 0, mouseY = 0
    function onPointerMove(e){
      const rect = mount.getBoundingClientRect()
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1
    }

    function animate(){
      // Keep the arm at 90 degrees by default and allow slight pointer offset.
      base.rotation.y += ((Math.PI / 2) + mouseX * 0.25 - base.rotation.y) * 0.06
      joint1.rotation.x += ( -mouseY * 0.6 - joint1.rotation.x) * 0.06
      joint2.rotation.x += ( -mouseY * 0.35 - joint2.rotation.x) * 0.05
      joint3.rotation.z += (mouseX * 0.25 - joint3.rotation.z) * 0.03
      controls.update()
      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', onResize)
    mount.addEventListener('pointermove', onPointerMove)
    animate()

    return ()=>{
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      mount.removeEventListener('pointermove', onPointerMove)
      try{ mount.removeChild(renderer.domElement) }catch(e){}
      // dispose group children
      group.traverse(obj=>{ if(obj.isMesh){ try{ obj.geometry.dispose(); obj.material.dispose() }catch(e){} } })
      renderer.dispose()
    }
  }, [])

  // handle files: URDF + STLs
  async function handleFiles(e){
    const files = Array.from(e.target.files || [])
    if(files.length===0) return
    setLoadedFilesLabel('Loading...')
    const urdfFile = files.find(f=>f.name.toLowerCase().endsWith('.urdf'))
    const stlFiles = files.filter(f=>f.name.toLowerCase().endsWith('.stl'))
    const loader = new STLLoader()
    const scene = sceneRef.current
    const group = groupRef.current
    if(!scene || !group){ setLoadedFilesLabel('Load URDF / STL'); return }
    // clear previous model
    while(group.children.length) group.remove(group.children[0])

    if(urdfFile){
      const text = await urdfFile.text()
      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'application/xml')
      const meshElems = Array.from(doc.querySelectorAll('mesh'))
      for(const meshElem of meshElems){
        const filename = meshElem.getAttribute('filename') || meshElem.getAttribute('name') || ''
        const basename = filename.split('/').pop()
        const matching = stlFiles.find(f=>f.name === basename) || stlFiles.find(f=>f.name.toLowerCase() === basename.toLowerCase())
        if(matching){
          try{
            const ab = await matching.arrayBuffer()
            const geom = loader.parse(ab)
            geom.computeVertexNormals()
            const mat = new THREE.MeshStandardMaterial({ color: 0x35d0ff, metalness: 0.3, roughness: 0.45 })
            const mesh = new THREE.Mesh(geom, mat)
            // try read origin if present
            const visual = meshElem.closest('visual') || meshElem.parentElement
            if(visual){
              const origin = visual.querySelector('origin')
              if(origin){
                const xyz = origin.getAttribute('xyz')
                const rpy = origin.getAttribute('rpy')
                if(xyz){ const [x,y,z] = xyz.split(/\s+/).map(Number); mesh.position.set(x,y,z) }
                if(rpy){ const [rx,ry,rz] = rpy.split(/\s+/).map(Number); mesh.rotation.set(rx,ry,rz) }
              }
            }
            group.add(mesh)
          }catch(err){ console.warn('Failed to load STL', matching.name, err) }
        }
      }
      setLoadedFilesLabel('Loaded URDF')
      return
    }

    // fallback: load all STLs
    for(const f of stlFiles){
      try{
        const ab = await f.arrayBuffer()
        const geom = loader.parse(ab)
        geom.computeVertexNormals()
        const mesh = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({ color: 0x35d0ff, metalness: 0.2, roughness: 0.5 }))
        group.add(mesh)
      }catch(e){ console.warn('stl load failed', f.name, e) }
    }
    setLoadedFilesLabel('Loaded STLs')
  }

  return (
    <div className="arm-viewer-wrap">
      <div className="arm-controls">
        <label className="file-label">{loadedFilesLabel}
          <input type="file" accept=".urdf,.stl" multiple onChange={handleFiles} style={{display:'none'}} />
        </label>
      </div>
      <div ref={mountRef} className="arm-viewer" aria-hidden="false" />
    </div>
  )
}

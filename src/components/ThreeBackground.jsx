import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function ThreeBackground(){
  const mountRef = useRef(null)

  useEffect(()=>{
    const mount = mountRef.current
    if(!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 1000)
    camera.position.z = 120

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.display = 'block'
    mount.appendChild(renderer.domElement)

    // gentle point cloud
    const geometry = new THREE.BufferGeometry()
    const COUNT = 600
    const positions = new Float32Array(COUNT * 3)
    for(let i=0;i<COUNT;i++){
      const r = 60 + Math.random()*160
      const theta = Math.random()*Math.PI*2
      const phi = Math.acos((Math.random()*2)-1)
      positions[i*3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i*3+1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i*3+2] = r * Math.cos(phi)
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({ size: 1.6, color: 0x35d0ff, transparent: true, opacity: 0.75 })
    const cloud = new THREE.Points(geometry, material)
    scene.add(cloud)

    const light = new THREE.DirectionalLight(0x7af7d5, 0.5)
    light.position.set(1, 1, 1)
    scene.add(light)

    let raf = null
    function onResize(){
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w/h
      camera.updateProjectionMatrix()
      renderer.setSize(w,h)
    }

    function animate(t){
      cloud.rotation.y += 0.0009 * (1 + Math.sin(t*0.0005))
      cloud.rotation.x += 0.0004
      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', onResize)
    animate(0)

    return ()=>{
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      try{ mount.removeChild(renderer.domElement) }catch(e){}
      geometry.dispose(); material.dispose(); renderer.dispose();
    }
  }, [])

  return <div ref={mountRef} className="three-bg-canvas" aria-hidden="true" />
}

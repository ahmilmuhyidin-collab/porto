import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, Html, OrbitControls } from '@react-three/drei'
import { VictorianModel } from './VictorianModel'

export function FashionShowcase() {
  return (
    <main className="fashion-page">
      <section className="hero-copy">
        <p className="kicker">Maison Nocturne · Spring Atelier</p>
        <h1>Victorian Couture Reimagined in 3D</h1>
        <p>
          Step into a modern runway experience where classic tailoring and ornate details are
          brought to life with real-time 3D animation.
        </p>
        <div className="cta-row">
          <button type="button">Explore Collection</button>
          <button type="button" className="ghost">
            Book a Fitting
          </button>
        </div>
      </section>

      <section className="viewer-card" aria-label="3D fashion viewer">
        <Canvas shadows camera={{ position: [0, 1.2, 3.3], fov: 42 }}>
          <color attach="background" args={['#0d0a16']} />
          <fog attach="fog" args={['#0d0a16', 4, 10]} />

          <ambientLight intensity={0.45} />
          <spotLight
            castShadow
            intensity={1.4}
            angle={0.35}
            penumbra={0.5}
            position={[2.5, 5, 2]}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight intensity={0.7} position={[-2, 2, -2]} color="#f7b2ff" />

          <Suspense
            fallback={
              <Html center>
                <span className="loading">Draping the garment…</span>
              </Html>
            }
          >
            <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.45}>
              <VictorianModel position={[0, -0.6, 0]} />
            </Float>
            <Environment preset="city" />
          </Suspense>

          <mesh receiveShadow rotation-x={-Math.PI / 2} position={[0, -1.1, 0]}>
            <circleGeometry args={[3.5, 64]} />
            <meshStandardMaterial color="#21192e" roughness={0.85} metalness={0.15} />
          </mesh>

          <OrbitControls
            enablePan={false}
            minDistance={2.4}
            maxDistance={5.5}
            minPolarAngle={Math.PI / 2.8}
            maxPolarAngle={Math.PI / 1.85}
          />
        </Canvas>
      </section>
    </main>
  )
}

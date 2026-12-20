import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  type RefObject,
} from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Environment,
  Lightformer,
  Stars,
  useGLTF,
} from '@react-three/drei'
import * as THREE from 'three'
import { extendLoader } from './specGlossPlugin'

type Quality = 'desktop' | 'mobile'

type HeroSceneProps = {
  journeyRef: RefObject<number>
  quality: Quality
  reducedMotion: boolean
}

type Pose = {
  position: [number, number, number]
  rotation: [number, number, number]
}

type NormalizedModelProps = {
  url: string
  desiredSize: number
  journeyRef: RefObject<number>
  poses?: Pose[]
  trajectory?: THREE.CatmullRomCurve3
  orientAlongTravel?: boolean
  reducedMotion: boolean
}

const battleshipTrajectory = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(-6, 2, -10),
    new THREE.Vector3(-4.5, 1.2, -6),
    new THREE.Vector3(-2, 0, -2),
    new THREE.Vector3(2, -0.5, 4),
    new THREE.Vector3(8, 0.5, 11),
    new THREE.Vector3(12, 2.5, 8),
    new THREE.Vector3(10, 2, -2),
    new THREE.Vector3(7, 1, -10),
    new THREE.Vector3(3, 0, -18),
    new THREE.Vector3(-2, 1, -22),
  ],
  false,
  'catmullrom',
  0.45,
)

const blackHolePoses: Pose[] = [
  {
    position: [0, 0, -11],
    rotation: [-Math.PI / 2, 0, 0],
  },
  {
    position: [4, 1, -15],
    rotation: [-Math.PI / 2, 0, 0],
  },
  {
    position: [-6, 2, -17],
    rotation: [-Math.PI / 2, 0, 0],
  },
  {
    position: [5, 1, -18],
    rotation: [-Math.PI / 2, 0, 0],
  },
  {
    position: [-5, 1, -18],
    rotation: [-Math.PI / 2, 0, 0],
  },
  {
    position: [4, 0, -16],
    rotation: [-Math.PI / 2, 0, 0],
  },
  {
    position: [0, 0, -11],
    rotation: [-Math.PI / 2, 0, 0],
  },
]

function poseAtProgress(progress: number, poses: Pose[]) {
  const index = THREE.MathUtils.clamp(
    progress * (poses.length - 1),
    0,
    poses.length - 1,
  )
  const lower = Math.floor(index)
  const upper = Math.min(lower + 1, poses.length - 1)
  const blend = THREE.MathUtils.smoothstep(index - lower, 0, 1)
  const from = poses[lower]
  const to = poses[upper]

  return {
    position: from.position.map((value, axis) =>
      THREE.MathUtils.lerp(value, to.position[axis], blend),
    ) as [number, number, number],
    rotation: from.rotation.map((value, axis) =>
      THREE.MathUtils.lerp(value, to.rotation[axis], blend),
    ) as [number, number, number],
  }
}

function NormalizedModel({
  url,
  desiredSize,
  journeyRef,
  poses,
  trajectory,
  orientAlongTravel,
  reducedMotion,
}: NormalizedModelProps) {
  const { scene, animations } = useGLTF(
    url,
    false,
    false,
    extendLoader,
  )
  const groupRef = useRef<THREE.Group>(null)
  const pointRef = useRef(new THREE.Vector3())
  const tangentRef = useRef(new THREE.Vector3())
  const targetQuaternionRef = useRef(new THREE.Quaternion())
  const localAxisRef = useRef(new THREE.Vector3(1, 0, 0))
  const rollRef = useRef(
    new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(1, 0, 0),
      -0.12,
    ),
  )

  const { object, scale, mixer, action } = useMemo(() => {
    const clone = scene.clone(true)
    const bounds = new THREE.Box3().setFromObject(clone)
    const size = bounds.getSize(new THREE.Vector3())
    const center = bounds.getCenter(new THREE.Vector3())
    clone.position.set(-center.x, -center.y, -center.z)
    clone.updateMatrixWorld(true)

    const mixer = new THREE.AnimationMixer(clone)
    const action = animations[0]
      ? mixer.clipAction(animations[0])
      : null
    action?.setLoop(THREE.LoopRepeat, Infinity)

    return {
      object: clone,
      scale: desiredSize / Math.max(size.x, size.y, size.z),
      mixer,
      action,
    }
  }, [scene, animations, desiredSize])

  useEffect(() => {
    if (action) {
      action.reset().play()
      action.paused = reducedMotion
    }
    return () => {
      action?.stop()
    }
  }, [action, reducedMotion])

  useFrame((_, delta) => {
    mixer.update(delta)
    const group = groupRef.current
    if (!group) return

    const damping = reducedMotion ? 12 : 3.2

    if (trajectory) {
      const progress = THREE.MathUtils.clamp(journeyRef.current, 0, 1)
      const point = trajectory.getPointAt(progress, pointRef.current)
      const tangent = trajectory.getTangentAt(
        progress,
        tangentRef.current,
      ).normalize()

      group.position.x = THREE.MathUtils.damp(
        group.position.x,
        point.x,
        damping,
        delta,
      )
      group.position.y = THREE.MathUtils.damp(
        group.position.y,
        point.y,
        damping,
        delta,
      )
      group.position.z = THREE.MathUtils.damp(
        group.position.z,
        point.z,
        damping,
        delta,
      )

      if (orientAlongTravel) {
        const targetQuaternion = targetQuaternionRef.current
        targetQuaternion
          .setFromUnitVectors(localAxisRef.current, tangent)
          .multiply(rollRef.current)
        const alpha = 1 - Math.exp(-damping * delta)
        group.quaternion.slerp(targetQuaternion, alpha)
      }
    } else if (poses) {
      const pose = poseAtProgress(journeyRef.current, poses)
      group.position.x = THREE.MathUtils.damp(
        group.position.x,
        pose.position[0],
        damping,
        delta,
      )
      group.position.y = THREE.MathUtils.damp(
        group.position.y,
        pose.position[1],
        damping,
        delta,
      )
      group.position.z = THREE.MathUtils.damp(
        group.position.z,
        pose.position[2],
        damping,
        delta,
      )
      group.rotation.x = THREE.MathUtils.damp(
        group.rotation.x,
        pose.rotation[0],
        damping,
        delta,
      )
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        pose.rotation[1],
        damping,
        delta,
      )
      group.rotation.z = THREE.MathUtils.damp(
        group.rotation.z,
        pose.rotation[2],
        damping,
        delta,
      )
    }
  })

  return (
    <group ref={groupRef} scale={scale}>
      <primitive object={object} />
    </group>
  )
}

function CameraRig({
  journeyRef,
  reducedMotion,
}: {
  journeyRef: RefObject<number>
  reducedMotion: boolean
}) {
  const cameraCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, 1.25, 16.5),
          new THREE.Vector3(1, 1.5, 15.5),
          new THREE.Vector3(3, 1.8, 15),
          new THREE.Vector3(4, 1.5, 14),
          new THREE.Vector3(4, 1, 14),
          new THREE.Vector3(2, 2, 12),
          new THREE.Vector3(-4, 3, 14),
          new THREE.Vector3(0, 1.1, 14.5),
        ],
        false,
        'catmullrom',
        0.5,
      ),
    [],
  )
  const targetCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, 0, -11),
          new THREE.Vector3(-2, 0.5, -10),
          new THREE.Vector3(-1, 0, -6),
          new THREE.Vector3(4, 0, 7),
          new THREE.Vector3(9, 0, 10),
          new THREE.Vector3(11, 0, 5),
          new THREE.Vector3(5, 0, -12),
          new THREE.Vector3(0, 0, -18),
        ],
        false,
        'catmullrom',
        0.5,
      ),
    [],
  )
  const cameraTargetRef = useRef(new THREE.Vector3())
  const cameraPointRef = useRef(new THREE.Vector3())
  const target = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ camera, pointer, clock }, delta) => {
    const progress = journeyRef.current
    const pathProgress = THREE.MathUtils.clamp(progress, 0, 1)
    const cameraPoint = cameraCurve.getPointAt(
      pathProgress,
      cameraPointRef.current,
    )
    const cameraTarget = targetCurve.getPointAt(
      pathProgress,
      cameraTargetRef.current,
    )

    const parallaxX = reducedMotion ? 0 : pointer.x * 0.28
    const parallaxY = reducedMotion ? 0 : pointer.y * 0.18
    const drift = reducedMotion ? 0 : Math.sin(clock.getElapsedTime() * 0.13)
    const targetX = cameraPoint.x + parallaxX
    const targetY = cameraPoint.y + parallaxY + drift * 0.08
    const targetZ = cameraPoint.z

    const damping = reducedMotion ? 12 : 2.8
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetX,
      damping,
      delta,
    )
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetY,
      damping,
      delta,
    )
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetZ,
      damping,
      delta,
    )

    target.set(
      cameraTarget.x + (reducedMotion ? 0 : pointer.x * 0.08),
      cameraTarget.y,
      cameraTarget.z,
    )
    camera.lookAt(target)
  })

  return null
}

function TransmissionSignal({
  journeyRef,
  reducedMotion,
}: {
  journeyRef: RefObject<number>
  reducedMotion: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)
  const ringRefs = useRef<Array<THREE.Mesh | null>>([])
  const pointsRef = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const values = new Float32Array(72)
    for (let index = 0; index < 24; index += 1) {
      const angle = (index / 24) * Math.PI * 2
      const radius = 1.2 + (index % 4) * 0.45
      values[index * 3] = Math.cos(angle) * radius
      values[index * 3 + 1] = Math.sin(angle) * radius
      values[index * 3 + 2] = (index % 3) * 0.08
    }
    return values
  }, [])

  useFrame(({ clock }) => {
    const group = groupRef.current
    if (!group) return

    const progress = journeyRef.current
    const active = progress > 0.84
    group.visible = active
    if (!active) return

    const phase = reducedMotion ? 0 : clock.getElapsedTime() * 0.16
    ringRefs.current.forEach((ring, index) => {
      if (!ring) return
      const cycle = (phase + index / 3) % 1
      ring.scale.setScalar(0.5 + cycle * 3.4)
      const material = ring.material as THREE.MeshBasicMaterial
      material.opacity = 0.42 * (1 - cycle)
    })

    if (pointsRef.current) {
      pointsRef.current.rotation.z = reducedMotion
        ? 0
        : clock.getElapsedTime() * 0.06
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, -18]} visible={false}>
      {[0, 1, 2].map((index) => (
        <mesh
          key={index}
          ref={(node) => {
            ringRefs.current[index] = node
          }}
          rotation={[0, 0, 0]}
        >
          <torusGeometry args={[1, 0.012, 8, 96]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      ))}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          size={0.055}
          transparent
          opacity={0.48}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </group>
  )
}

function Nebula({ count }: { count: number }) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * Math.PI * 2
      const radius = 18 + Math.random() * 42
      values[index * 3] = Math.cos(angle) * radius
      values[index * 3 + 1] = (Math.random() - 0.5) * 24
      values[index * 3 + 2] = -16 - Math.random() * 58
    }
    return values
  }, [count])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.09}
        color="#668cff"
        transparent
        opacity={0.24}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function DeepSpace({ quality }: { quality: Quality }) {
  const starCount = quality === 'mobile' ? 280 : 900
  const nebulaCount = quality === 'mobile' ? 90 : 220

  return (
    <>
      <color attach="background" args={['#020309']} />
      <fog attach="fog" args={['#020309', 16, 58]} />
      <ambientLight intensity={0.28} color="#8da2ff" />
      <hemisphereLight args={['#7186ff', '#010208', 0.65]} />
      <directionalLight
        position={[7, 8, 12]}
        intensity={2.35}
        color="#dbe8ff"
      />
      <spotLight
        position={[-10, 3, 8]}
        target-position={[0, 0, 0]}
        intensity={85}
        angle={0.55}
        penumbra={0.85}
        distance={38}
        decay={2}
        color="#5c7cff"
      />
      <pointLight
        position={[0, 1, -9]}
        intensity={72}
        distance={28}
        decay={2}
        color="#ff7b32"
      />
      <Environment resolution={quality === 'mobile' ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#b4c9ff"
          position={[5, 6, 8]}
          scale={[7, 7, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.8}
          color="#ff6a26"
          position={[0, 0, -9]}
          scale={[8, 8, 1]}
          target={[0, 0, -9]}
        />
      </Environment>
      <Stars
        radius={75}
        depth={45}
        count={starCount}
        factor={2.4}
        saturation={0.28}
        fade
        speed={0.14}
      />
      <Nebula count={nebulaCount} />
    </>
  )
}

function HeroContent({
  journeyRef,
  quality,
  reducedMotion,
}: HeroSceneProps) {
  return (
    <>
      <DeepSpace quality={quality} />
      <NormalizedModel
        url="/models/blackhole-web.glb"
        desiredSize={24}
        journeyRef={journeyRef}
        poses={blackHolePoses}
        reducedMotion={reducedMotion}
      />
      <NormalizedModel
        url="/models/battleship-web.glb"
        desiredSize={13.5}
        journeyRef={journeyRef}
        trajectory={battleshipTrajectory}
        orientAlongTravel
        reducedMotion={reducedMotion}
      />
      <TransmissionSignal
        journeyRef={journeyRef}
        reducedMotion={reducedMotion}
      />
      <CameraRig
        journeyRef={journeyRef}
        reducedMotion={reducedMotion}
      />
    </>
  )
}

export function HeroScene({
  journeyRef,
  quality,
  reducedMotion,
}: HeroSceneProps) {
  return (
    <Canvas
      camera={{
        position: [0, 1.25, 16.5],
        fov: 38,
        near: 0.1,
        far: 120,
      }}
      dpr={quality === 'mobile' ? [1, 1] : [1, 1.5]}
      gl={{
        antialias: quality !== 'mobile',
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      fallback={
        <div className="webgl-fallback">
          SINGULARITY / WEBGL UNAVAILABLE
        </div>
      }
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 0.92
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
    >
      <Suspense fallback={null}>
        <HeroContent
          journeyRef={journeyRef}
          quality={quality}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  )
}

useGLTF.preload(
  '/models/blackhole-web.glb',
  false,
  false,
  extendLoader,
)
useGLTF.preload(
  '/models/battleship-web.glb',
  false,
  false,
  extendLoader,
)

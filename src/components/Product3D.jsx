import { Canvas, useFrame } from "@react-three/fiber";

import {
  useGLTF,
  OrbitControls,
  Float,
  Center,
  Resize,
  Environment,
  Lightformer,
  ContactShadows
} from "@react-three/drei";

import { Suspense, useMemo } from "react";
import * as THREE from "three";

function Model({ color }) {

  const { scene } = useGLTF("/models/tshirt.glb");

  const model = useMemo(() => {

    const copy = scene.clone(true);

    copy.traverse((child) => {

      if (child.isMesh) {

        child.castShadow = true;
        child.receiveShadow = true;

        function createMaterial(original) {

          const material = original.clone();

          if ("roughness" in material) {
            material.roughness = 0.9;
          }

          if ("metalness" in material) {
            material.metalness = 0;
          }

          if ("envMapIntensity" in material) {
            material.envMapIntensity = 0.7;
          }

          return material;
        }

        child.material = Array.isArray(child.material)
          ? child.material.map(createMaterial)
          : createMaterial(child.material);

      }

    });

    return copy;

  }, [scene]);

  const targetColor = useMemo(() => {
    return new THREE.Color(color);
  }, [color]);

  useFrame((state, delta) => {

    model.traverse((child) => {

      if (child.isMesh) {

        const materials = Array.isArray(child.material)
          ? child.material
          : [child.material];

        materials.forEach((material) => {

          material.color?.lerp(
            targetColor,
            1 - Math.exp(-4 * delta)
          );

        });

      }

    });

  });

  return (

    <Float
      speed={1.5}
      rotationIntensity={0.08}
      floatIntensity={0.2}
    >

      <Resize scale={4.2}>

        <Center>

          <primitive
            object={model}
            rotation={[0.08, -0.4, -0.18]}
          />

        </Center>

      </Resize>

    </Float>

  );
}

export default function Product3D({
  color = "#62654A"
}) {

  return (

    <div className="w-full h-[390px] md:h-[540px] lg:h-[min(72vh,750px)]">

      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 0, 6.8],
          fov: 40
        }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1
        }}
      >

        <ambientLight intensity={0.4} />

        <directionalLight
          position={[-4, 6, 5]}
          intensity={3}
          color="#FFF1D6"
        />

        <directionalLight
          position={[4, 3, -5]}
          intensity={3.5}
          color="#E8DFC5"
        />

        <directionalLight
          position={[0, 0, 5]}
          intensity={0.5}
        />

        <Suspense fallback={null}>

          <Environment resolution={256}>

            <Lightformer
              intensity={3}
              position={[-3, 4, 4]}
              scale={[4, 6, 1]}
              target={[0, 0, 0]}
            />

            <Lightformer
              intensity={2}
              position={[4, 2, -4]}
              scale={[2, 5, 1]}
              target={[0, 0, 0]}
            />

          </Environment>

          <Model color={color} />

          <ContactShadows
            position={[0, -2.35, 0]}
            opacity={0.6}
            scale={7}
            blur={3}
            far={4}
            resolution={256}
          />

        </Suspense>

        <OrbitControls
          autoRotate
          autoRotateSpeed={0.65}
          enableZoom={true}
          enablePan={false}
          enableDamping={true}
          dampingFactor={0.05}
          minDistance={5.5}
          maxDistance={10}
          minPolarAngle={Math.PI / 2.7}
          maxPolarAngle={Math.PI / 1.8}
        />

      </Canvas>

    </div>

  );
}

useGLTF.preload("/models/tshirt.glb");
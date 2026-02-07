
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls, Float, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { MARKERS, ROTATION_STEP } from '../constants';
import { MarkerData } from '../types';

interface CityMapProps {
  currentSide: number;
  onMarkerSelect: (marker: MarkerData) => void;
  selectedMarkerId: string | null;
}

const Marker: React.FC<{ 
  data: MarkerData; 
  onSelect: (m: MarkerData) => void;
  isSelected: boolean;
}> = ({ data, onSelect, isSelected }) => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh 
        position={data.position} 
        onClick={(e) => {
          e.stopPropagation();
          onSelect(data);
        }}
      >
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial 
          color={isSelected ? "#fbbf24" : "#ffffff"} 
          emissive={isSelected ? "#fbbf24" : "#ffffff"}
          emissiveIntensity={isSelected ? 5 : 0.2}
          roughness={0}
        />
        <pointLight intensity={isSelected ? 20 : 5} distance={10} color="#fbbf24" />
      </mesh>
    </Float>
  );
};

const District: React.FC<{ rotation: number; color: string; sideIndex: number }> = ({ rotation, color }) => {
  // Use useMemo to prevent re-randomizing building heights on every render
  const buildingHeights = useMemo(() => [
    2 + Math.random() * 4,
    1 + Math.random() * 2,
    1 + Math.random() * 2
  ], []);

  return (
    <group rotation={[0, rotation, 0]}>
      <mesh position={[8, buildingHeights[0] / 2, 0]}>
        <boxGeometry args={[3, buildingHeights[0], 3]} />
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.8} />
      </mesh>
      <mesh position={[6, buildingHeights[1] / 2, 2.5]}>
        <boxGeometry args={[2, buildingHeights[1], 2]} />
        <meshStandardMaterial color="#444" />
      </mesh>
      <mesh position={[6, buildingHeights[2] / 2, -2.5]}>
        <boxGeometry args={[2, buildingHeights[2], 2]} />
        <meshStandardMaterial color="#333" />
      </mesh>
    </group>
  );
};

const MapContent: React.FC<CityMapProps> = ({ currentSide, onMarkerSelect, selectedMarkerId }) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotation = useRef(0);

  useFrame((state, delta) => {
    if (groupRef.current) {
      targetRotation.current = -currentSide * ROTATION_STEP;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotation.current,
        0.1
      );
    }
  });

  const colors = ["#ff5f5f", "#5fff5f", "#5f5fff", "#ffff5f", "#5fffff", "#ff5fff"];

  return (
    <group>
      <group ref={groupRef}>
        {/* City Base */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
          <cylinderGeometry args={[14, 14, 0.2, 6]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
        </mesh>

        {/* Districts */}
        {colors.map((color, i) => (
          <District key={i} rotation={i * ROTATION_STEP} color={color} sideIndex={i} />
        ))}

        {/* Interactive Markers */}
        {MARKERS.map((marker) => (
          <Marker 
            key={marker.id} 
            data={marker} 
            onSelect={onMarkerSelect}
            isSelected={selectedMarkerId === marker.id}
          />
        ))}
      </group>

      <Environment preset="city" />
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} />
      <ContactShadows position={[0, -0.2, 0]} opacity={0.4} scale={30} blur={2.4} far={10} />
    </group>
  );
};

const CityMap: React.FC<CityMapProps> = (props) => {
  return (
    <div className="w-full h-full">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 12, 22]} fov={45} />
        <MapContent {...props} />
        <OrbitControls 
          enableRotate={false} 
          enablePan={false}
          makeDefault 
        />
      </Canvas>
    </div>
  );
};

export default CityMap;

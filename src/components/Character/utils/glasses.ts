import * as THREE from "three";

const FRAME_COLOR = 0x08090c;
const LENS_COLOR = 0xd8edf5;

const drawRoundedRect = (
  path: THREE.Shape | THREE.Path,
  width: number,
  height: number,
  radius: number
) => {
  const left = -width / 2;
  const right = width / 2;
  const bottom = -height / 2;
  const top = height / 2;

  path.moveTo(left + radius, bottom);
  path.lineTo(right - radius, bottom);
  path.quadraticCurveTo(right, bottom, right, bottom + radius);
  path.lineTo(right, top - radius);
  path.quadraticCurveTo(right, top, right - radius, top);
  path.lineTo(left + radius, top);
  path.quadraticCurveTo(left, top, left, top - radius);
  path.lineTo(left, bottom + radius);
  path.quadraticCurveTo(left, bottom, left + radius, bottom);
};

const createFrameGeometry = () => {
  const outer = new THREE.Shape();
  const inner = new THREE.Path();
  drawRoundedRect(outer, 0.78, 0.46, 0.18);
  drawRoundedRect(inner, 0.71, 0.39, 0.145);
  outer.holes.push(inner);

  const geometry = new THREE.ExtrudeGeometry(outer, {
    depth: 0.035,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.008,
    bevelThickness: 0.008,
    curveSegments: 12,
  });
  geometry.translate(0, 0, -0.0175);
  return geometry;
};

const createLensGeometry = () => {
  const lens = new THREE.Shape();
  drawRoundedRect(lens, 0.7, 0.38, 0.14);
  return new THREE.ShapeGeometry(lens, 16);
};

const createBlackGlasses = () => {
  const glasses = new THREE.Group();
  glasses.name = "blackGlasses";

  const frameMaterial = new THREE.MeshPhysicalMaterial({
    color: FRAME_COLOR,
    metalness: 0.18,
    roughness: 0.22,
    clearcoat: 0.8,
    clearcoatRoughness: 0.2,
  });
  const lensMaterial = new THREE.MeshPhysicalMaterial({
    color: LENS_COLOR,
    metalness: 0,
    roughness: 0.04,
    transparent: true,
    opacity: 0.16,
    transmission: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    ior: 1.45,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const frameGeometry = createFrameGeometry();
  const lensGeometry = createLensGeometry();

  [-0.43, 0.43].forEach((x) => {
    const lens = new THREE.Mesh(lensGeometry, lensMaterial);
    lens.position.set(x, 0, -0.006);
    glasses.add(lens);

    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.set(x, 0, 0.025);
    glasses.add(frame);
  });

  const bridgeCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.075, 0.015, 0.045),
    new THREE.Vector3(0, 0.095, 0.055),
    new THREE.Vector3(0.075, 0.015, 0.045)
  );
  const bridge = new THREE.Mesh(
    new THREE.TubeGeometry(bridgeCurve, 16, 0.017, 8, false),
    frameMaterial
  );
  glasses.add(bridge);

  [-1, 1].forEach((side) => {
    const armCurve = new THREE.LineCurve3(
      new THREE.Vector3(side * 0.8, 0.055, 0.01),
      new THREE.Vector3(side * 1.05, 0.035, -0.4)
    );
    const arm = new THREE.Mesh(
      new THREE.TubeGeometry(armCurve, 8, 0.015, 8, false),
      frameMaterial
    );
    glasses.add(arm);
  });

  // Positioned just below the eyebrow bones and close to the face.
  glasses.position.set(0, 1.31, 1.16);
  glasses.rotation.x = -0.045;

  return glasses;
};

export default createBlackGlasses;

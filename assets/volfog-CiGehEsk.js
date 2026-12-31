import{In as e,It as t,Kt as n,Tn as r,hn as i,in as a,it as o}from"./index-Fc7QZQxQ.js";var s=`
  varying vec2 vUv;
  varying float vDist;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec4 mv = viewMatrix * wp;
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,c=`
  uniform float uTime, uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying float vDist;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float edge = 1.0 - smoothstep(0.32, 0.98, length(centered));
    float near = smoothstep(5.0, 18.0, vDist);
    float n1 = noise(vUv * 7.0 + vec2(uTime * 0.025, uTime * 0.013));
    float n2 = noise(vUv * 15.0 - vec2(uTime * 0.018, -uTime * 0.011));
    float puff = smoothstep(0.24, 0.86, n1 * 0.65 + n2 * 0.35);
    float a = uOpacity * edge * near * puff;
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,l=`
  varying vec2 vUv;
  varying vec3 vNormalV, vViewDir;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,u=`
  uniform float uPower, uTime;
  varying vec2 vUv;
  varying vec3 vNormalV, vViewDir;
  void main() {
    // vUv.y = 1 at headlamp tip, 0 at far open end
    float along = clamp(vUv.y, 0.0, 1.0);
    float axial = smoothstep(0.0, 0.55, along) * smoothstep(1.0, 0.90, along);
    float fres = pow(abs(dot(vNormalV, vViewDir)), 1.6);
    float shimmer = 0.92 + 0.08 * sin(uTime * 2.3 + along * 9.0);
    float a = uPower * axial * fres * shimmer * 0.24;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vec3(1.0, 0.95, 0.84) * a, a);
  }
`,d=class{constructor(o,d){this.scene=o,this.carRoot=d,this.time=0;let f=new i(180,180);f.rotateX(-Math.PI/2),this.mistMat=new r({vertexShader:s,fragmentShader:c,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uOpacity:{value:0},uColor:{value:new e(.8,.84,.9)}}}),this.mistLow=new a(f,this.mistMat),this.mistLow.renderOrder=5,this.mistLow.visible=!1,this.mistLow.frustumCulled=!1,this.mistHigh=new a(f,this.mistMat),this.mistHigh.renderOrder=5,this.mistHigh.visible=!1,this.mistHigh.frustumCulled=!1,this.scene.add(this.mistLow,this.mistHigh);let p=new t(3.4,22,18,1,!0);p.translate(0,-11,0),p.rotateX(-Math.PI/2),this.coneMat=new r({vertexShader:l,fragmentShader:u,transparent:!0,depthWrite:!1,blending:2,side:0,uniforms:{uPower:{value:0},uTime:{value:0}}}),this.cones=new n,this.cones.visible=!1;for(let e of[-.7,.7]){let t=new a(p,this.coneMat);t.position.set(e,.63,2.02),t.rotation.x=.065,t.rotation.y=e>0?.04:-.04,t.renderOrder=6,this.cones.add(t)}this.carRoot.add(this.cones),this.hideList=[this.mistLow,this.mistHigh,this.cones]}update(e,{camPos:t,groundY:n=0,mode:r=`sun`,night:i=0,rain:a=0,dust:s=0,fog:c=0,sunset:l=0,lightsOn:u=!1,inside:d=!1}){this.time=(this.time+e)%600;let f=o({mode:r,night:i,rain:a,dust:s,fog:c,sunset:l}),p=f.mistOpacity>.015;this.mistLow.visible=p,this.mistHigh.visible=p&&f.layers>1,p&&(this.mistLow.position.set(t.x,n+1.05,t.z),this.mistHigh.position.set(t.x+8,n+2.85,t.z-6),this.mistMat.uniforms.uTime.value=this.time,this.mistMat.uniforms.uOpacity.value=f.mistOpacity,this.mistMat.uniforms.uColor.value.set(f.mistColor[0],f.mistColor[1],f.mistColor[2]));let m=u&&f.conePower>.04;this.cones.visible=m,m&&(this.coneMat.uniforms.uTime.value=this.time,this.coneMat.uniforms.uPower.value=f.conePower*(d?.55:1))}dispose(){this.scene.remove(this.mistLow,this.mistHigh),this.carRoot.remove(this.cones),this.mistLow.geometry.dispose(),this.mistMat.dispose();for(let e of this.cones.children){e.geometry.dispose();break}this.coneMat.dispose()}};export{d as VolFog};
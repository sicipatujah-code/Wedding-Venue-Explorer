import * as THREE from "./assets/three.module.js";
// Actual WebGL compositor uses two independent camera-fitted textures.
// CSS twin-image compositor is kept alive as an accessible WebGL fallback.
const host=document.querySelector("#visual"),canvas=document.querySelector("#scene-canvas");
try{
  const gl=new THREE.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:"low-power"});
  gl.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  gl.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene(),camera=new THREE.Camera(),loader=new THREE.TextureLoader();
  const textures={},paths=["dollhouse.webp","entrance.webp","aisle.webp","reception.webp","garden.webp","couple.webp"];
  const uniforms={tA:{value:null},tB:{value:null},ratioA:{value:1.5},ratioB:{value:1.5},screen:{value:1.5},fitA:{value:0},fitB:{value:0},p:{value:1},zoom:{value:1},pan:{value:new THREE.Vector2()},paper:{value:new THREE.Color("#f2eee5")}};
  const mat=new THREE.ShaderMaterial({uniforms,vertexShader:`
    varying vec2 vUv;
    void main(){vUv=uv;gl_Position=vec4(position,1.);}
  `,fragmentShader:`
    varying vec2 vUv;
    uniform sampler2D tA,tB;
    uniform float ratioA,ratioB,screen,fitA,fitB,p,zoom;
    uniform vec2 pan;
    uniform vec3 paper;
    vec4 photo(sampler2D tex,float aspect,float cover){
      vec2 q=vUv-.5-pan;
      float factor=screen/aspect;
      vec2 dim=cover>.5?vec2(max(1.,1./factor),max(1.,factor)):vec2(min(1.,1./factor),min(1.,factor));
      vec2 uv=q/(dim*zoom)+.5;
      float edge=smoothstep(0.,.025,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
      vec4 color=texture2D(tex,clamp(uv,0.,1.));
      if(cover<.5)color=mix(vec4(paper,1.),color,edge);
      return color;
    }
    void main(){
      gl_FragColor=mix(photo(tA,ratioA,fitA),photo(tB,ratioB,fitB),p);
      #include <colorspace_fragment>
    }
  `});
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat));
  paths.forEach(path=>loader.load("assets/"+path,t=>{t.colorSpace=THREE.SRGBColorSpace;t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;textures[path]=t},undefined,()=>{}));
  let w=0,h=0,previous="",ready=false,stopped=false;
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();stopped=true;host.classList.remove("webgl")});
  canvas.addEventListener("webglcontextrestored",()=>{stopped=false;previous=""});
  function frame(){
    requestAnimationFrame(frame);if(stopped||document.hidden||document.body.dataset.view==="plan"){host.classList.remove("webgl");return}
    const state=window.venueRenderState;if(!state)return;
    const a=textures[state.a],b=textures[state.b];if(!a||!b){host.classList.remove("webgl");return}
    const width=host.clientWidth,height=host.clientHeight;if(width<1||height<1)return;
    if(w!==width||h!==height){w=width;h=height;gl.setSize(w,h,false);uniforms.screen.value=w/h;previous=""}
    const stamp=[state.a,state.b,state.fa,state.fb,state.mix.toFixed(4),state.zoom.toFixed(4),state.x.toFixed(4),state.y.toFixed(4)].join("|");
    if(stamp!==previous||!host.classList.contains("webgl")){
      uniforms.tA.value=a;uniforms.tB.value=b;uniforms.ratioA.value=a.image.width/a.image.height;uniforms.ratioB.value=b.image.width/b.image.height;uniforms.fitA.value=state.fa;uniforms.fitB.value=state.fb;uniforms.p.value=state.mix;uniforms.zoom.value=state.zoom;uniforms.pan.value.set(state.x,-state.y);gl.render(scene,camera);previous=stamp;host.classList.add("webgl");ready=true;
    }
  }
  frame();
}catch(error){host.classList.remove("webgl");console.info("WebGL unavailable; using photo compositor.",error.message)}

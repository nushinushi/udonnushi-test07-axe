import{n as u,t as S}from"./chunk-CelE4tQz.js";import{n as s,t as p}from"./chunk-Dtzh-ibb.js";import{a as Gt,c as Yt,d as fe,f as he,i as Ft,l as Zt,m as ue,n as Ce$1,o as Kt,p as qt,r as Dt,s as Xt,t as $t,u as _t}from"./chunk-CGk4w-Mg.js";import{t as n}from"./chunk-DcF2n1dY.js";import{Ar as qs,Bt as Xe,J as Me$1,Nt as Vl,O as Gt$1,Sr as pi,Vr as ta,_ as Ct,ar as ml,dr as nl,hr as oa,j as He$1,l as Al,nt as Ne$1,qt as Ye,ri as yo,t as a,u as At,x as El,yt as Se$1}from"./chunk-Cg7rn01a.js";import{az as r,hn as St,mn as Pt,oz as s$1,pn as P,xn as zt}from"./main-U7NIKHOO.js";var we=`
uniform sampler2D diceMarks;
uniform vec3 diceVein;
uniform float diceSeed;
varying vec3 vDiceSpot;

float diceHash( vec3 p ) {
  p = fract( p * 0.3183099 + vec3( 0.71, 0.113, 0.419 ) );
  p *= 17.0;
  return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) );
}

float diceNoise( vec3 x ) {
  vec3 i = floor( x );
  vec3 f = fract( x );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix(
    mix( mix( diceHash( i ), diceHash( i + vec3( 1.0, 0.0, 0.0 ) ), f.x ),
         mix( diceHash( i + vec3( 0.0, 1.0, 0.0 ) ), diceHash( i + vec3( 1.0, 1.0, 0.0 ) ), f.x ), f.y ),
    mix( mix( diceHash( i + vec3( 0.0, 0.0, 1.0 ) ), diceHash( i + vec3( 1.0, 0.0, 1.0 ) ), f.x ),
         mix( diceHash( i + vec3( 0.0, 1.0, 1.0 ) ), diceHash( i + vec3( 1.0, 1.0, 1.0 ) ), f.x ), f.y ),
    f.z );
}

float diceFbm( vec3 p ) {
  float sum = 0.0;
  float weight = 0.5;
  for ( int octave = 0; octave < 5; octave++ ) {
    sum += weight * diceNoise( p );
    p = p * 2.03 + vec3( 11.7, 3.1, 7.9 );
    weight *= 0.5;
  }
  return sum;
}
`;var We=`
float diceMark = texture2D( diceMarks, vMapUv ).r;
`;var Te=`
vec3 diceAt = vDiceSpot * 0.9 + vec3( diceSeed, diceSeed * 0.61, diceSeed * 1.37 );
float diceWarp = diceFbm( diceAt * 1.3 );
float diceSwirl = 0.5 + 0.5 * sin( ( diceAt.x * 1.1 + diceAt.y * 0.7 + diceAt.z * 0.4 ) * 2.2 + diceWarp * 6.5 );
float diceVeined = smoothstep( 0.45, 0.95, diceSwirl ) * 0.65;
float diceEdge = smoothstep( 0.38, 0.46, diceSwirl ) - smoothstep( 0.46, 0.56, diceSwirl );
vec3 diceStone = mix( diffuseColor.rgb, diceVein, diceVeined ) * ( 1.0 - diceEdge * 0.3 );
diffuseColor.rgb = mix( diceStone, diffuseColor.rgb, diceMark );
`;var ke=`
vec3 dicePictureWeight = pow( abs( normalize( vDiceNormal ) ), vec3( 4.0 ) );
dicePictureWeight /= dicePictureWeight.x + dicePictureWeight.y + dicePictureWeight.z;
vec2 dicePictureShift = vec2( diceSeed * 0.1371, diceSeed * 0.2913 );
vec3 dicePictureAt = vDiceSpot * 0.5;
vec4 dicePictureColor =
  texture2D( dicePicture, dicePictureAt.yz + dicePictureShift ) * dicePictureWeight.x +
  texture2D( dicePicture, dicePictureAt.xz + dicePictureShift ) * dicePictureWeight.y +
  texture2D( dicePicture, dicePictureAt.xy + dicePictureShift ) * dicePictureWeight.z;
vec3 diceWorn = mix( diffuseColor.rgb, dicePictureColor.rgb, dicePictureColor.a );
diffuseColor.rgb = mix( diceWorn, diffuseColor.rgb, diceMark );
`;var Re=`
roughnessFactor = mix( roughnessFactor, 0.55, diceMark );
`;var _e=`
metalnessFactor *= 1.0 - diceMark;
`;var $e=Gt$1.transmission_fragment.replace(`material.transmission = transmission;`,`material.transmission = transmission * ( 1.0 - diceMark );`);function xe(n,e){return t=>{Object.assign(t.uniforms,e);let r=n===`picture`;t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vDiceSpot;${r?`
varying vec3 vDiceNormal;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vDiceSpot = position;${r?`
vDiceNormal = normal;`:``}`);let i=r?`${we}
uniform sampler2D dicePicture;
varying vec3 vDiceNormal;`:we,s=n===`marble`?Te:r?ke:``,a=t.fragmentShader.replace(`#include <common>`,`#include <common>
${i}`).replace(`#include <map_fragment>`,`#include <map_fragment>
${We}${s}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${Re}`);n===`metal`&&(a=a.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
${_e}`)),n===`glass`&&(a=a.replace(`#include <transmission_fragment>`,$e)),t.fragmentShader=a}}function Se(n,e,t){let r=S(e,t),[i,s,a]=u;n.aspect=t,n.fov=18,n.position.set(i,s,a).multiplyScalar(r),n.lookAt(0,0,0),n.near=Math.max(.5,r*.2),n.far=r*3,n.updateMatrixWorld(),n.updateProjectionMatrix()}var He=24;var Le=[[`d6`,`standard`],[`d20`,`standard`],[`d10`,`standard`],[`d10`,`tens`],[`d8`,`standard`],[`d12`,`standard`],[`d4`,`standard`],[`d6`,`d3`]];var L=1024;var Ie=3;var I=8;var Ne=.22;var Me=60;var ze=.62;var ye=.5;var Ae=class n$1{constructor(){this.scene=new nl,this.frameCamera=new Ne$1(30,2,.5,400),this.tableCamera=new Ne$1,this.light=new Vl(16777215,2.4),this.drawnSize=new Ct,this.shadowLaidFor=null,this.geometries=/* @__PURE__ */ new Map,this.contactGeometry=new qs(1,1),this.contactTexture=Xt(),this.haloTexture=Kt(),this.materials=/* @__PURE__ */ new Map,this.engravings=/* @__PURE__ */ new Map,this.marks=/* @__PURE__ */ new Map,this.metalLight=null,this.pictures=/* @__PURE__ */ new Map,this.pictureTones=/* @__PURE__ */ new Map,this.warmed=/* @__PURE__ */ new Set([`resin`]),this.carved=/* @__PURE__ */ new Map,this.cancelEngraving=null,this.lost=!1,this.disposed=!1,this.canvas=document.createElement(`canvas`),this.renderer=p(this.canvas,{premultipliedAlpha:!0,powerPreference:`high-performance`}),this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.canvas.addEventListener(`webglcontextlost`,()=>{this.lost=!0});let e=new yo(this.renderer);this.studio=n(e,Yt(),.02),this.scene.environment=this.studio.texture,e.dispose(),this.light.castShadow=!0,this.light.shadow.mapSize.set(L,L),this.light.shadow.bias=-4e-4,this.light.shadow.normalBias=.02,this.scene.add(this.light,this.light.target),this.shadowCatcher=new Ye(new qs(1,1),new Al({opacity:ye})),this.shadowCatcher.receiveShadow=!0,this.scene.add(this.shadowCatcher),this.frameCamera.up.set(0,0,1),this.tableCamera.matrixAutoUpdate=!1,this.tableCamera.matrixWorldAutoUpdate=!1}static async create(){let e=new n$1,t=e.prepare({dice:[{shape:`d6`,labels:`standard`}],color:`#202024`,accent:`critical`,tray:{halfWidth:4,halfDepth:2},result:Ce});return e.scene.add(t.root),e.fit({width:64,height:32,pixelRatio:1}),e.layOut(t.tray,{kind:`frame`},2),await e.renderer.compileAsync(e.scene,e.frameCamera),e.scene.remove(t.root),e.release(t),e.engraveAhead(),e}async warm(e){if(this.warmed.has(e)||this.lost)return;this.warmed.add(e);let t=this.prepare({dice:[{shape:`d6`,labels:`standard`}],color:`#202024`,material:e,tray:{halfWidth:4,halfDepth:2},result:Ce}),r=new nl;r.add(t.root);try{await this.renderer.compileAsync(r,this.frameCamera,this.scene)}finally{r.remove(t.root),this.release(t)}}get isLost(){return this.lost}prepare(e){let t=new pi,r=[],i=e.picture??null,s=i?this.colorsUnder(i,e.color,e.ink):fe(e.color,e.ink),a=i?`resin`:e.material??`resin`,h=e.dice.map((c,z)=>{let y=new pi,u=this.materialOf(c.shape,c.labels,s,a,i),G=Ft(e.seedKey??``,z),A=a===`marble`?this.ownMaterial(u,`marble`,c.shape,c.labels,s,G):i?.fit===`wrap`?this.ownMaterial(u,`picture`,c.shape,c.labels,s,G,this.textureOf(i)):u;A!==u&&r.push(A);let p=new Ye(this.geometryOf(c.shape),A);p.castShadow=!0,p.scale.setScalar(St(c.shape));let[Oe,Pe,Ee,De]=e.result.corrections[z];return p.quaternion.set(Oe,Pe,Ee,De),y.add(p),t.add(y),y}),o=e.dice.map(()=>{let c=new Ye(this.contactGeometry,new oa({color:0,map:this.contactTexture,transparent:!0,depthWrite:!1}));return t.add(c),c}),d=e.accent?$t[e.accent]:null,m=d?e.dice.map(()=>{let c=new Ye(this.contactGeometry,new oa({color:d,map:this.haloTexture,transparent:!0,depthWrite:!1,blending:2,opacity:0}));return t.add(c),c}):[],{restSeconds:S,totalSeconds:M,endSeconds:be}=zt(e.result,d!==null);return{root:t,bodies:h,halos:m,owned:r,endSeconds:be,contacts:o,radii:e.dice.map(c=>St(c.shape)),restHeights:e.dice.map(c=>P(c.shape).inradius*St(c.shape)),result:e.result,tray:e.tray,restSeconds:S,totalSeconds:M}}render(e,t,r,i){let s=this.fit(i);if(this.lost)return s;qt(e,t),this.scene.add(e.root);let a=this.layOut(e.tray,r,i.width/i.height);return this.renderer.render(this.scene,a),this.scene.remove(e.root),s}release(e){for(let t of[...e.contacts,...e.halos])t.material.dispose();for(let t of e.owned)t.dispose()}forgetPicture(e){this.pictures.get(e)?.dispose(),this.pictures.delete(e),this.pictureTones.delete(e);for(let[t,r]of this.materials)!t.endsWith(`|${e}:wrap`)&&!t.endsWith(`|${e}:faces`)||(this.materials.delete(t),N(r))}dispose(){this.disposed=!0,this.cancelEngraving?.(),this.cancelEngraving=null,this.geometries.forEach(e=>e.dispose()),this.materials.forEach(N),this.engravings.forEach(e=>e.dispose()),this.marks.forEach(e=>e.dispose()),this.metalLight?.dispose(),this.studio.dispose(),this.pictures.forEach(e=>e.dispose()),this.carved.clear(),this.contactGeometry.dispose(),this.contactTexture.dispose(),this.haloTexture.dispose(),this.light.shadow.dispose(),a(this.shadowCatcher),s(this.renderer)}fit(e){let t=Math.max(1,Math.round(e.width)),r=Math.max(1,Math.round(e.height));this.renderer.getPixelRatio()!==e.pixelRatio&&this.renderer.setPixelRatio(e.pixelRatio);let i=this.renderer.getSize(this.drawnSize);(i.x<t||i.y<r)&&this.renderer.setSize(Math.max(i.x,t),Math.max(i.y,r),!1);let s=this.renderer.getSize(this.drawnSize).y;this.renderer.setViewport(0,s-r,t,r);let a=this.renderer.getPixelRatio();return{x:0,y:0,width:Math.round(t*a),height:Math.round(r*a)}}layOut(e,t,r){let i=t.kind===`frame`,s=this.shadowLaidFor;if((!s||s.halfWidth!==e.halfWidth||s.halfDepth!==e.halfDepth||s.inFrame!==i)&&(this.layOutShadow(e,i),this.shadowLaidFor={halfWidth:e.halfWidth,halfDepth:e.halfDepth,inFrame:i}),t.kind===`table`){let a=this.tableCamera,[h,o,d]=t.eye??[0,0,0];return a.matrixWorld.makeTranslation(h,o,d),a.matrixWorldInverse.makeTranslation(-h,-o,-d),a.projectionMatrix.fromArray(Array.from(t.projection)).multiply(a.matrixWorld),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a}return Se(this.frameCamera,e,r),this.frameCamera}layOutShadow(e,t){this.shadowCatcher.material.opacity=t?ze:ye,t?this.shadowCatcher.scale.set(Me*2,Me*2,1):this.shadowCatcher.scale.set((e.halfWidth+I)*2,(e.halfDepth+I)*2,1);let r=Math.max(e.halfWidth,e.halfDepth);this.light.position.set(-r*1.6,r*.5,r*1.9),this.light.target.position.set(0,0,0);let i=this.light.shadow.camera,s=t?Ie:I;i.left=-e.halfWidth-s,i.right=e.halfWidth+s,i.top=e.halfDepth+s,i.bottom=-e.halfDepth-s,i.near=1,i.far=r*6,i.updateProjectionMatrix(),this.light.shadow.radius=Ne*L/(i.right-i.left)}geometryOf(e){let t=this.geometries.get(e);if(!t){let r=Pt(e);t=new Me$1,t.setAttribute(`position`,new Xe(r.positions,3)),t.setAttribute(`normal`,new Xe(r.normals,3)),t.setAttribute(`uv`,new Xe(r.uvs,2)),t.setAttribute(`tangent`,new Xe(r.tangents,4)),t.setIndex(new Xe(r.indices,1)),this.geometries.set(e,t)}return t}engravingOf(e,t){let r=`${e}|${t}`,i=this.engravings.get(r);return i||(i=new ml(this.carvingOf(e,t)),i.colorSpace=``,this.engravings.set(r,i),this.carved.delete(r)),i}carvingOf(e,t){let r=`${e}|${t}`,i=this.carved.get(r);return i||(i=Ce$1(e,t),this.carved.set(r,i)),i}engraveAhead(){let t=Le.filter(([r,i])=>{let s=`${r}|${i}`;return!this.engravings.has(s)&&!this.carved.has(s)})[0];!t||this.lost||this.disposed||(this.cancelEngraving=Ge(()=>{this.cancelEngraving=null,!this.disposed&&(this.carvingOf(t[0],t[1]),this.engraveAhead())}))}dress(e,t,r$1,i,s,a,h=null){e.onBeforeCompile=xe(t,r({diceMarks:{value:this.marksOf(r$1,i)},diceVein:{value:Gt(s.body)},diceSeed:{value:a}},h?{dicePicture:{value:h}}:{})),e.customProgramCacheKey=()=>`dice-${t}`}ownMaterial(e,t,r$2,i,s,a,h=null){let o=new El(s$1(r({},Dt[t===`marble`?`marble`:`resin`]),{map:e.map,normalMap:e.normalMap,normalScale:e.normalScale}));return this.dress(o,t,r$2,i,s,a,h),o}colorsUnder(e,t,r){this.pictureTones.has(e.key)||this.pictureTones.set(e.key,he(e.source));let i=this.pictureTones.get(e.key)??t,s=fe(i,r);return{body:fe(t).body,ink:s.ink,accent:s.accent}}textureOf(e){let t=this.pictures.get(e.key);return t||(t=new Se$1(e.source),t.colorSpace=`srgb`,t.wrapS=t.wrapT=1e3,t.flipY=!1,t.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),t.needsUpdate=!0,this.pictures.set(e.key,t)),t}metalStudio(){if(!this.metalLight){let e=new yo(this.renderer);this.metalLight=n(e,Yt(!0),.02),e.dispose()}return this.metalLight.texture}marksOf(e,t){let r=`${e}|${t}`,i=this.marks.get(r);return i||(i=new ml(_t(e,t)),i.colorSpace=``,this.marks.set(r,i)),i}materialOf(e,t,r$3,i=`resin`,s=null){let a=s?`${s.key}:${s.fit}`:``,h=`${e}|${t}|${i}|${r$3.body}|${r$3.ink}|${r$3.accent}|${a}`,o=this.materials.get(h);if(o)return this.materials.delete(h),this.materials.set(h,o),o;let d=s?.fit===`faces`?s.source:null,m=new ml(ue(e,t,Zt(i,r$3),d));if(m.colorSpace=`srgb`,m.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),o=new El(s$1(r({},Dt[i]),{map:m,normalMap:this.engravingOf(e,t),normalScale:new Ct(1,1)})),i===`metal`&&(o.envMap=this.metalStudio()),i===`glass`&&(o.attenuationColor=new At(r$3.body)),i!==`resin`&&this.dress(o,i,e,t,r$3,0),this.materials.set(h,o),this.materials.size>He){let[S,M]=this.materials.entries().next().value;this.materials.delete(S),N(M)}return o}};var Ce={frameCount:1,restFrame:0,frames:new Float32Array([0,0,1,0,0,0,1]),landed:[0],corrections:[[0,0,0,1]],attempt:0,fault:null};function Ge(n){let e=globalThis.requestIdleCallback;if(typeof e==`function`){let r=e(n,{timeout:2e3});return()=>globalThis.cancelIdleCallback(r)}let t=setTimeout(n,50);return()=>clearTimeout(t)}function N(n){n.map?.dispose(),n.dispose()}export{Ae as Dice3dEngine};
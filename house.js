// Publieke woning. Alles wat de scène tekent blijft binnen de meegegeven host.
import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';

const daySky = 'radial-gradient(ellipse at 30% 16%, #f5f6da86, transparent 56%), linear-gradient(160deg,#a5d7e4,#ddeddf 62%,#9fbfb3)';
const nightSky = 'radial-gradient(ellipse at 68% 24%, #304e7455, transparent 70%), linear-gradient(155deg,#0b172b,#1d3650 58%,#0d2133)';
const PI = Math.PI;
const retryHosts=new WeakSet();

export function mountHouse(host,retry) {
  const doc = host.ownerDocument;
  const view = doc.defaultView;
  // Houd bij elke nieuwe poging de 3D-buffers klein, ook op een pc.
  const retrying=retryHosts.has(host);
  const mobile=retrying || view.navigator.maxTouchPoints>0 || /Android/i.test(view.navigator.userAgent);
  const budget=retrying?540000:mobile?950000:2000000;
  const canvas = doc.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:none';
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','3D-woning met zonnepanelen. Sleep om te draaien en knijp om te zoomen.');
  host.prepend(canvas);
  let live = true, active = true, night = false, disposed = false, watts = null;
  let frame = 0, observer, viewport, visible = true, width = 0, height = 0;
  let renderer, controls, scene, camera, model, image;
  let retryButton, activeFlows=false, animating=false, last=0;
  const reduced=view.matchMedia('(prefers-reduced-motion: reduce)');
  const handle = {
    rotate(){
      if(disposed||!live)return false;
      controls.autoRotate=!controls.autoRotate;
      schedule();
      return controls.autoRotate
    },
    setUsage(data){
      if(disposed||!live)return;
      const fresh=data&&!data.stale&&!data.serverUnavailable;
      const p=fresh?data.meter?.active_power_w:null;
      handle.setPower(p);
      activeFlows=model.usage(fresh?data.recent_use:null,p);
      schedule()
    },
    get available(){return live && !disposed},
    setActive(state){
      if(disposed)return;
      active = !!state;
      if(image){image.hidden=!active;retryButton.hidden=!active}
      resume();
    },
    setNight(state){
      if(disposed || night === !!state)return;
      night = !!state;
      lights();
    },
    setPower(value){
      if(disposed)return;
      const next = Number.isFinite(value) ? Math.sign(value) : null;
      if(next === watts)return;
      watts = next;
      if(live){model.power(watts); schedule()}
    },
    reset(){
      if(disposed || !live)return;
      controls.autoRotate=false;controls.reset();
      schedule();
    },
    dispose(){
      if(disposed)return;
      disposed = true;
      release();
      image?.remove();retryButton?.remove();
    }
  };

  function release(){
    live = false;
    view.cancelAnimationFrame(frame);
    frame = 0;
    observer?.disconnect();
    viewport?.disconnect();
    doc.removeEventListener('visibilitychange',resume);
    view.removeEventListener('resize',schedule);
    canvas.removeEventListener('webglcontextlost',fallback);
    controls?.dispose();
    scene?.traverse(obj=>{
      if(obj.isInstancedMesh)obj.dispose();
      obj.geometry?.dispose();
      obj.material?.map?.dispose();
      obj.material?.dispose();
      obj.shadow?.dispose();
    });
    renderer?.dispose();
    if(renderer&&!renderer.getContext().isContextLost())renderer.forceContextLoss();
    canvas.remove();
    renderer = controls = model = scene = camera = null;
  }
  function fallback(event){
    event?.preventDefault?.();
    if(!live || disposed)return;
    retryHosts.add(host);
    release();
    image = doc.createElement('img');
    image.alt = 'Huis met zonnepanelen en tuin';
    image.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
    image.src = new URL('./house-day.png',import.meta.url).href;
    host.prepend(image);
    retryButton=doc.createElement('button');
    retryButton.type='button';
    retryButton.style.cssText='position:absolute;z-index:5;left:50%;top:50%;transform:translate(-50%,-50%);border:1px solid #c0ffdd;border-radius:12px;padding:12px 18px;font:600 15px system-ui;color:#092833;background:#97f4d3;white-space:nowrap;cursor:pointer;min-height:44px';
    retryButton.textContent='3D opnieuw openen';
    retryButton.onclick=()=>{if(!disposed&&active)retry()};
    host.append(retryButton);
    image.hidden=retryButton.hidden=!active;
    lights();
  }
  function lights(){
    if(!live){
      if(image)image.style.filter = night ? 'brightness(.52) saturate(.75) hue-rotate(7deg)' : 'none';
      return;
    }
    canvas.style.background = night ? nightSky : daySky;
    model.illuminate(night);
    schedule();
  }
  function enabled(){
    return live && !disposed && active && visible && !doc.hidden;
  }
  function resume(){
    if(!live || disposed)return;
    controls.enabled = enabled();
    if(enabled())schedule();
    else {view.cancelAnimationFrame(frame);frame=0}
  }
  // Teken alleen op verzoek, of bij draaiing en actieve energiestromen.
  function schedule(){
    if(!frame && !animating && enabled())frame = view.requestAnimationFrame(paint);
  }
  function paint(t){
    frame=0;
    if(!enabled())return;
    const moving=controls.autoRotate||activeFlows&&!reduced.matches&&!retrying;
    if(last && t-last < (retrying?45:mobile||moving?31:15)){schedule();return}
    const w=host.clientWidth,h=host.clientHeight;
    if(!w || !h)return;
    try{
      if(w!==width || h!==height){
        width=w;height=h;
        const ratio=Math.min(view.devicePixelRatio||1,mobile?1.6:2.4,Math.sqrt(budget/(w*h)),(mobile?2048:3072)/Math.max(w,h));
        renderer.setDrawingBufferSize(w,h,ratio);
        const scale=Math.max(11.94,19.5*h/w);
        camera.left=-scale*w/h/2;
        camera.right=-camera.left;
        camera.top=scale/2;
        camera.bottom=-camera.top;
        camera.updateProjectionMatrix();
      }
      animating=true;
      if(controls.autoRotate)controls.update(Math.min(.06,(t-last)*.001));
      if(activeFlows)model.advance(reduced.matches?0:t);
      renderer.render(scene,camera);
      animating=false;
      last=t;
      if(moving)schedule();
    }catch{fallback()}
  }

  try{
    // MSAA kost op aanraakschermen meerdere extra kleur- en dieptebuffers.
    const options={alpha:true,antialias:!mobile,powerPreference:'low-power'};
    const context=canvas.getContext('webgl2',options);
    if(!context){fallback();return handle}
    renderer=new THREE.WebGLRenderer({...options,canvas,context});
    renderer.setClearColor(0,0);
    renderer.shadowMap.enabled=!retrying;
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.shadowMap.needsUpdate=true;
    scene=new THREE.Scene();
    model=build(scene,mobile);
    camera=new THREE.OrthographicCamera(-10,10,5,-5,.5,90);
    camera.position.set(13,13.4,21);
    controls=new OrbitControls(camera,canvas);
    controls.target.set(0,1.61,0);
    controls.enablePan=false;
    controls.rotateSpeed=.7;
    controls.zoomSpeed=.72;
    controls.minPolarAngle=.48;
    controls.maxPolarAngle=1.38;
    controls.minZoom=.76;
    controls.maxZoom=3;
    controls.update();
    controls.saveState();
    let lastZoom=camera.zoom;
    controls.addEventListener('change',()=>{
      // Een ongeldige afstand tussen twee vingers mag de projectie niet wissen.
      if(Number.isFinite(camera.zoom))lastZoom=camera.zoom;
      else{camera.zoom=lastZoom;camera.updateProjectionMatrix()}
      schedule()
    });
    if(view.ResizeObserver){
      observer=new view.ResizeObserver(schedule);
      observer.observe(host);
    }else view.addEventListener('resize',schedule);
    if(view.IntersectionObserver){
      viewport=new view.IntersectionObserver(entries=>{
        visible=!!entries[entries.length-1]?.isIntersecting;
        resume();
      });
      viewport.observe(host);
    }
    doc.addEventListener('visibilitychange',resume);
    canvas.addEventListener('webglcontextlost',fallback);
    lights();
  }catch{fallback()}
  return handle;
}

function build(scene,mobile){
  // Voeg gelijksoortige onderdelen per materiaal samen, ook het kleine tegel- en plantenwerk.
  const pools=new Map();
  const solid=new THREE.MeshLambertMaterial({vertexColors:true});
  const pane=new THREE.MeshLambertMaterial({color:0x6694a3,emissive:0xffbb60});
  const bulb=new THREE.MeshBasicMaterial({color:0xffda96});
  const cable=new THREE.MeshBasicMaterial();
  const cube=new THREE.BoxGeometry();
  const leaf=new THREE.IcosahedronGeometry(1,1);
  const sprig=new THREE.IcosahedronGeometry(1,0);
  const trunk=new THREE.CylinderGeometry(.63,1,1,9);
  const plane=new THREE.PlaneGeometry();
  const v=new THREE.Vector3(),rgb=new THREE.Color();
  const matrix=new THREE.Matrix4(),normal=new THREE.Matrix3(),rotation=new THREE.Quaternion();
  function add(shape,x,y,z,w,h,d,paint,rz=0,ry=0,rx=0){
    const material=typeof paint==='number' ? solid : paint;
    if(!pools.has(material))pools.set(material,{p:[],n:[],c:[],uv:[]});
    const {p,n,c,uv}=pools.get(material);
    const a=shape.attributes,index=shape.index;
    const count=index ? index.count : a.position.count;
    rotation.setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ'));
    matrix.compose(new THREE.Vector3(x,y,z),rotation,new THREE.Vector3(w,h,d));
    normal.getNormalMatrix(matrix);
    if(material===solid)rgb.setHex(paint);
    for(let i=0;i<count;i++){
      const j=index ? index.getX(i) : i;
      v.fromBufferAttribute(a.position,j).applyMatrix4(matrix);
      p.push(v.x,v.y,v.z);
      if(material.isMeshLambertMaterial){
        v.fromBufferAttribute(a.normal,j).applyNormalMatrix(normal);
        n.push(v.x,v.y,v.z);
      }
      if(material===solid)c.push(rgb.r,rgb.g,rgb.b);
      if(material.map)uv.push(a.uv.getX(j),a.uv.getY(j));
    }
  }
  function box(w,h,d,x,y,z,paint,rz=0,ry=0){add(cube,x,y,z,w,h,d,paint,rz,ry)}
  function oval(w,h,d,x,y,z,color,angle=0){add(leaf,x,y,z,w,h,d,color,angle)}
  // Zachte contactschaduwen en lichtvlekken. De textuur ontstaat lokaal in geheugen.
  const size=64,pixels=new Uint8Array(size*size*4);
  for(let i=0;i<size*size;i++){
    const r=Math.hypot((i%size+.5)/32-1,(Math.floor(i/size)+.5)/32-1);
    pixels.set([255,255,255,Math.round(255*Math.max(0,1-r*r)**3)],i*4);
  }
  function halo(color,opacity){
    const map=new THREE.DataTexture(pixels,size,size);
    map.magFilter=THREE.LinearFilter;
    map.needsUpdate=true;
    return new THREE.MeshBasicMaterial({map,color,transparent:true,opacity,depthWrite:false});
  }
  const shade=halo(0x102536,.38), poolsOfLight=halo(0xffc267,.64);
  function patch(x,z,w,d,mat,y=.016){add(plane,x,y,z,w,d,1,mat,0,0,-PI/2)}
  function slab(w,d,top,depth,r,color){
    const s=new THREE.Shape(),a=w/2,b=d/2;
    s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);
    s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);
    s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
    const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:5});
    add(g,0,top-depth,0,1,1,1,color,0,0,-PI/2);
    g.dispose();
  }
  patch(0,0,24,18,shade,-.68);
  slab(14.1,10.6,-.22,.39,.78,0x354f50);
  slab(14.22,10.72,-.13,.14,.82,0xb0bba9);
  slab(14.0,10.5,0,.14,.74,0x80ae5e);
  const cream=0xf5eddb,graphite=0x293d4b,bluegray=0x4a6171,wood=0xb97844,stone=0xc9c7b9;
  const cx=-.88,cz=-.48;
  box(6,3.8,5.2,cx,1.9,cz,cream);
  box(6.08,.24,5.28,cx,.12,cz,0x899899);
  const gable=new THREE.Shape();
  gable.moveTo(-3,0);gable.lineTo(3,0);gable.lineTo(0,2.1);gable.closePath();
  const g=new THREE.ExtrudeGeometry(gable,{depth:5.2,bevelEnabled:false});
  add(g,cx,3.8,cz-2.6,1,1,1,cream);g.dispose();
  const angle=Math.atan(.7),cos=Math.cos(angle),sin=Math.sin(angle);
  for(const side of [-1,1]){
    function roof(start,rise,z,length,depth,breadth,color){
      box(length,depth,breadth,cx+side*(start*cos+rise*sin),5.9-start*sin+rise*cos,cz+z,color,-side*angle);
    }
    roof(1.99,0,0,4.14,.18,5.86,graphite);
    roof(1.99,-.045,2.933,4.1,.07,.045,0x81949a);
    for(let i=-8;i<=8;i++)roof(2,.105,i*.35,4.07,.04,.034,bluegray);
    for(const z of [-2.81,2.81])roof(2,.12,z,4.05,.08,.08,graphite);
    if(side<0)continue;
    for(const row of [1.12,2.87]){
      for(let j=0;j<5;j++){
        const z=(j-2)*1.01;
        roof(row,.17,z,1.68,.09,.976,0xa9bbc0);
        roof(row,.224,z,1.606,.02,.906,0x174370);
        for(let l=-2;l<=2;l++)roof(row+l*.267,.24,z,.016,.006,.9,0x5278ab);
        for(const t of [-.224,0,.224])roof(row,.24,z+t,1.6,.006,.01,0x84a8c8);
      }
    }
  }
  box(.22,.2,5.89,cx,5.94,cz,graphite);
  box(.55,1.68,.62,cx-1.42,5.08,-1.62,0xb26f50);
  box(.71,.14,.78,cx-1.42,5.96,-1.62,graphite);
  box(.34,.19,.38,cx-1.42,6.11,-1.62,bluegray);
  function windowAt(x,y,z,w,h,side=0,back=false){
    function layer(d,wd,ht,off,lift,mat){
      const offset=side ? 0 : back ? -d : d;
      box(side ? .1 : wd,ht,side?wd:.1,x+(side?d*side:off),y+lift,z+offset+(side?off:0),mat);
    }
    layer(.04,w,h,0,0,graphite);
    layer(.057,w-.15,h-.15,0,0,pane);
    layer(.08,.053,h,0,0,graphite);
    layer(.08,w,.043,0,h*.18,graphite);
    layer(.113,w+.1,.071,0,-h/2,bluegray);
  }
  for(const x of [cx-1.81,cx+1.81]){
    windowAt(x,1.22,2.12,1.64,1.76);
    windowAt(x,3.12,2.12,1.23,1.04);
  }
  windowAt(cx,4.25,2.12,.96,1.1);
  // Achteraan een terrasdeur, een keukenraam en ramen onder de nok.
  const rear=cz-2.6;
  windowAt(cx-1.1,1.16,rear,2.82,2.19,0,true);
  box(3.12,.12,.43,cx-1.1,.06,rear-.235,stone);
  windowAt(cx+1.57,1.47,rear,1.68,1.14,0,true);
  for(const x of [cx-1.55,cx+1.55])windowAt(x,3.12,rear,1.35,1.02,0,true);
  windowAt(cx,4.25,rear,.96,1.1,0,true);
  for(const x of [cx-2.91,cx+2.91])box(.075,3.84,.086,x,1.92,rear-.064,bluegray);
  patch(cx,cz,10,8.5,shade);
  patch(3.83,-.85,5.7,6.6,shade);
  box(1.52,3.06,.12,cx,1.54,2.175,0x835134);
  for(let i=-6;i<=6;i++)box(.092,3.06,.06,cx+i*.115,1.54,2.24,wood);
  box(1.08,2.22,.13,cx,1.11,2.29,graphite);
  box(.26,1.7,.04,cx+.265,1.21,2.37,pane);
  box(.06,.68,.12,cx-.35,1.16,2.42,0xe4c892);
  box(1.98,.14,.87,cx,2.43,2.47,graphite);
  box(1.35,.04,.16,cx,2.35,2.76,bulb);
  for(const side of [-1,1]){
    for(const z of [cz-1.38,cz+1.38]){
      windowAt(cx+3*side,3.07,z,1.32,.89,side);
      if(side===-1)windowAt(cx-3,1.35,z,1.7,1.37,side);
    }
  }
  box(3.43,2.32,4.44,3.82,1.16,-.85,cream);
  box(3.72,.23,4.71,3.86,2.385,-.85,graphite);
  box(3.39,.06,4.36,3.86,2.52,-.85,0x53696e);
  for(const z of [-3.15,1.45])box(3.72,.1,.11,3.86,2.55,z,graphite);
  box(.11,.1,4.62,5.665,2.55,-.85,graphite);
  box(2.87,2.06,.11,3.84,1.035,1.409,graphite);
  for(let i=0;i<13;i++)box(2.7,.134,.05,3.84,.12+i*.149,1.48,i%2?0x996543:wood);
  windowAt(5.54,1.25,-1.16,1.64,.97,1);
  // Pad, oprit, tuinverlichting en randbeplanting.
  box(3.34,.04,3.82,3.8,.02,3.32,0x748386);
  for(let i=0;i<5;i++){
    for(let j=0;j<3;j++)box(1.097,.042,.738,2.69+j*1.11,.046,1.832+i*.756,stone);
    box(1.54,.085,.49,cx,.043,2.59+i*.578,0xd7d8ca);
  }
  box(1.79,.15,.45,cx,.083,2.39,bluegray);
  for(const x of [-2.79,1.02]){
    box(1.76,.115,.85,x,.06,2.84,0x52654d);
    for(let j=0;j<5;j++){
      const offset=x-.67+j*.33;
      oval(.3,.31,.29,offset,.28,2.83,0x4d843d);
      add(sprig,offset,.54,2.87,.14,.16,.15,j%2?0xdcacd8:0xffe6cf);
    }
  }
  for(const x of [cx-1.03,cx+1.03])for(const z of [3.65,4.85]){
    box(.13,.41,.13,x,.21,z,graphite);
    box(.13,.14,.13,x,.48,z,bulb);
    box(.16,.047,.16,x,.572,z,graphite);
    patch(x,z,1.36,1.47,poolsOfLight,.091);
  }
  for(const x of [2.26,5.4]){
    box(.16,.49,.11,x,1.66,1.45,graphite);
    box(.18,.21,.13,x,1.66,1.47,bulb);
    patch(x,1.99,1.5,2.1,poolsOfLight,.074);
  }
  patch(cx,2.86,2.6,3,poolsOfLight,.165);
  function tree(x,z,s,color){
    add(trunk,x,.9*s,z,.17*s,1.8*s,.17*s,0x765034);
    add(trunk,x-.24*s,1.35*s,z,.094*s,.86*s,.094*s,wood,.73);
    oval(.85*s,1.05*s,.8*s,x,2.13*s,z,color,.26);
    oval(.65*s,.66*s,.61*s,x-.47*s,1.83*s,z+.12*s,0x538f50);
    oval(.59*s,.79*s,.63*s,x+.49*s,2.04*s,z-.23*s,0x689e4d);
    oval(.6*s,.76*s,.56*s,x+.09*s,2.64*s,z+.05*s,0x8db653);
    patch(x,z,3*s,2.34*s,shade);
    patch(x+.12,z+.2,1.98*s,1.79*s,poolsOfLight,.028);
  }
  tree(-5.4,2.75,.97,0x4d9248);
  tree(-5.46,-2.14,1.25,0x4d8c57);
  tree(5.84,-3.93,.89,0x4e8e51);
  tree(3.11,-4.24,.76,0x619c52);
  for(let i=0;i<15;i++){
    const x=-5.87+i*.832;
    oval(.65,.57,.53,x,.38,-4.56,i%2?0x51814a:0x3e734c);
  }
  for(const side of [-1,1]){
    for(let i=0;i<10;i++){
      const x=6.4*side,z=-3.48+i*.8;
      oval(.32,.44,.55,x,.31,z,i%2?0x41865a:0x44834e);
    }
  }
  for(let i=0;i<7;i++){
    const x=-5.82+i*.46;
    oval(.33,.36,.33,x,.25,4.41,i%2?0x54843e:0x4d9656);
    add(sprig,x,.51,4.42,.124,.16,.16,0xe8a575);
  }
  // Energiekabel blijft uit beeld zonder actuele meting. De kleur volgt de richting van de stroom.
  box(.55,.78,.47,1.49,.4,4.57,bluegray);
  box(.6,.063,.52,1.49,.812,4.57,graphite);
  box(.36,.26,.04,1.49,.57,4.82,graphite);
  box(.26,.15,.05,1.49,.57,4.835,cable);
  box(.105,.046,1.43,1.49,.04,3.8,cable);
  box(.105,.046,.83,1.49,.04,4.81,cable);
  for(const [material,data] of pools){
    const geometry=new THREE.BufferGeometry();
    for(const [name,values,itemSize] of [['position',data.p,3],['normal',data.n,3],['color',data.c,3],['uv',data.uv,2]]){
      if(values.length)geometry.setAttribute(name,new THREE.Float32BufferAttribute(values,itemSize));
    }
    const mesh=new THREE.Mesh(geometry,material);
    mesh.castShadow=material===solid;
    mesh.receiveShadow=material===solid;
    mesh.renderOrder=material===poolsOfLight?2:material===shade?1:0;
    scene.add(mesh);
  }
  pools.clear();
  for(const shape of [cube,leaf,sprig,trunk,plane])shape.dispose();
  const sky=new THREE.HemisphereLight(0xe4f5ff,0xd9cbb6,2.1);
  const sun=new THREE.DirectionalLight(0xffefd7,2.22);
  sun.position.set(-6,13,9);
  sun.castShadow=true;
  const shadowSize=mobile?512:1024;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  sun.shadow.bias=-.0005;
  sun.shadow.normalBias=.021;
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:36});
  const porch=new THREE.PointLight(0xffb565,0,5);
  porch.position.set(cx,1.87,3.33);
  scene.add(sky,sun,porch);
  cable.visible=false;
  // De openbare voorbeeldwoning heeft op alle schermen dezelfde gevel, tuin en daklijn.
  const streams=[],point=new THREE.Vector3();
  function stream(kind,points,color){
    const path=new THREE.CurvePath();
    for(let i=1;i<points.length;i++){
      path.add(new THREE.LineCurve3(new THREE.Vector3(...points[i-1]),new THREE.Vector3(...points[i])))
    }
    const tube=new THREE.Mesh(new THREE.TubeGeometry(path,mobile?24:48,.027,6,false),new THREE.MeshBasicMaterial({color}));
    const dots=new THREE.InstancedMesh(new THREE.SphereGeometry(.068,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),6);
    tube.visible=dots.visible=false;dots.frustumCulled=false;
    scene.add(tube,dots);
    streams.push({kind,path,tube,dots})
  }
  stream('export',[[1.58,4.52,1.43],[2.67,3.8,1.6],[2.67,.24,2.4],[1.49,.24,2.63],[1.49,.42,4.58]],0x25da99);
  stream('import',[[1.49,.42,4.58],[1.49,.17,3.2],[.6,.17,3.2],[.6,.17,2.2]],0x215bdd);
  stream('gas',[[-5.7,.16,4.92],[-3.97,.16,4.92],[-3.97,.16,2.3],[-3.75,.16,2.12]],0xff9b43);
  stream('water',[[-5.7,.16,5.15],[-3.63,.16,5.15],[-3.63,.16,2.18]],0x83e5ff);
  return {
    usage(recent,p){
      for(const row of streams){
        row.tube.visible=row.dots.visible=row.kind==='export'?p<0:row.kind==='import'?p>0:recent?.[row.kind]>0
      }
      return streams.some(s=>s.tube.visible)
    },
    advance(t){
      for(const {path,dots} of streams)if(dots.visible){
        for(let i=0;i<6;i++){
          path.getPoint((t/4500+i/6)%1,point);
          dots.setMatrixAt(i,matrix.makeTranslation(point.x,point.y,point.z));
        }
        dots.instanceMatrix.needsUpdate=true
      }
    },
    illuminate(dark){
      sky.color.setHex(dark?0x8aaedb:0xe4f5ff);
      sky.groundColor.setHex(dark?0x5d7396:0xd9cbb6);
      sky.intensity=dark?1.35:2.1;
      sun.color.setHex(dark?0x9ac4ff:0xffefd7);
      sun.intensity=dark?1.02:2.22;
      pane.emissiveIntensity=dark?1.26:0;
      pane.color.setHex(dark?0x301b14:0x6694a3);
      bulb.color.setHex(dark?0xffde90:0xf6eedc);
      porch.intensity=dark?5:0;
      poolsOfLight.visible=dark;
    },
    power(sign){
      cable.visible=!!sign;
      cable.color.setHex(sign<0 ? 0x31ffc3 : 0x2483ff);
    }
  };
}

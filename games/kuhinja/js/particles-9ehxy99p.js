import{d as N,e as BB}from"./main-jyx5c29a.js";import{Ha as a,Jb as t,Ka as r,Ma as m,Na as i,Pa as C,Sa as p,Za as u,bb as g,eb as s,ha as d,ia as n,ob as o,pb as e,ya as S}from"./main-bh3y52v9.js";import"./main-rscw6xza.js";var JB=[16731501,16761917,5032432,8054146,11766015,16748459,16777215],c={steam:{max:700,count:8,rate:16,life:[1.6,2.8],size:[0.05,0.11],grow:2.6,speed:[0.22,0.42],dir:[0,1,0],spread:0.25,radius:0.05,gravity:-0.08,drag:0.9,turb:0.22,color:16777215,alpha:0.22,blend:"normal",shape:"smoke",soft:0.12,spin:0.6},smoke:{max:500,count:12,rate:10,life:[2.4,4],size:[0.08,0.16],grow:3.2,speed:[0.18,0.38],dir:[0,1,0],spread:0.3,radius:0.06,gravity:-0.18,drag:0.7,turb:0.35,color:3617583,alpha:0.55,blend:"normal",shape:"smoke",soft:0.2,spin:0.4},fire:{max:600,count:14,rate:45,life:[0.3,0.65],size:[0.035,0.075],grow:-0.55,speed:[0.25,0.55],dir:[0,1,0],spread:0.18,radius:0.05,gravity:-0.9,drag:1.4,turb:0.35,color:16752704,alpha:1,blend:"add",shape:"flame",emissive:9,soft:0.04,spin:1.5},bubbles:{max:300,count:8,rate:14,life:[0.35,0.9],size:[0.01,0.028],grow:0.4,speed:[0,0.04],dir:[0,1,0],spread:0.3,radius:0.08,gravity:0,drag:2,turb:0,color:16777215,alpha:0.85,blend:"normal",shape:"bubble",soft:0,spin:0},soapbubbles:{max:160,count:7,rate:3,life:[2.6,5],size:[0.03,0.08],grow:0.1,speed:[0.12,0.32],dir:[0,1,0],spread:0.9,radius:0.06,gravity:-0.03,drag:0.9,turb:0.18,color:16777215,alpha:1,blend:"normal",shape:"soap",soft:0,spin:0.2},sparkle:{max:320,count:16,rate:12,life:[0.5,1.2],size:[0.035,0.08],grow:0,speed:[0.15,0.7],dir:[0,1,0],spread:1.6,radius:0.12,gravity:0.05,drag:2.2,turb:0.05,color:16773570,alpha:1,blend:"add",shape:"star",emissive:5,soft:0,spin:1.2},confetti:{max:700,count:90,rate:30,life:[2.4,3.8],size:[0.022,0.036],grow:0,speed:[2.2,3.6],dir:[0,1,0],spread:0.55,radius:0.08,gravity:3.2,drag:1.7,turb:0.45,color:null,alpha:1,blend:"opaque",shape:"confetti",soft:0,spin:8},splash:{max:420,count:24,rate:30,life:[0.35,0.75],size:[0.008,0.018],grow:-0.3,speed:[0.8,1.8],dir:[0,1,0],spread:0.75,radius:0.04,gravity:9.8,drag:0.35,turb:0,color:14216447,alpha:0.85,blend:"normal",shape:"drop",soft:0,spin:0},crumbs:{max:320,count:16,rate:20,life:[1.3,2.3],size:[0.007,0.016],grow:0,speed:[0.5,1.3],dir:[0,1,0],spread:0.8,radius:0.04,gravity:9.8,drag:0.2,turb:0,color:9067051,alpha:1,blend:"opaque",shape:"crumb",soft:0,spin:6,bounce:!0},dust:{max:320,count:24,rate:8,life:[3,6],size:[0.005,0.011],grow:0,speed:[0.01,0.05],dir:[0,1,0],spread:2,radius:0.3,gravity:-0.004,drag:0.25,turb:0.07,color:16774364,alpha:1,blend:"add",shape:"dot",emissive:1.2,soft:0.05,spin:0},poof:{max:320,count:18,rate:20,life:[0.45,0.85],size:[0.07,0.14],grow:1.6,speed:[1.1,2.1],dir:[0,1,0],spread:2,radius:0.05,gravity:-0.35,drag:4.5,turb:0.1,color:16777215,alpha:0.95,blend:"normal",shape:"puff",emissive:0.95,soft:0.06,spin:0.8}},OB={smoke:0,flame:1,bubble:2,soap:3,star:4,confetti:5,drop:6,crumb:7,dot:8,puff:9};function FB(){let f=document.createElement("canvas");f.width=f.height=512;let H=f.getContext("2d"),R=7,L=()=>{return R=R*16807%2147483647,R/2147483647},V=[];for(let F=0;F<22;F++)V.push({a:L()*Math.PI*2,r:L(),s:0.25+L()*0.35,w:0.4+L()*0.6,d:L()});for(let F=0;F<16;F++){let J=F/15,$=F%4*128,j=Math.floor(F/4)*128;H.save(),H.beginPath(),H.rect($,j,128,128),H.clip();for(let G of V){let M=0.12+0.2*J+G.d*0.08,A=$+64+Math.cos(G.a+J*0.8*(G.d-0.5))*G.r*M*128,I=j+64+Math.sin(G.a+J*0.6)*G.r*M*128-J*4,_=128*G.s*(0.45+0.35*J)*0.6,b=(0.34-0.2*J)*G.w,E=H.createRadialGradient(A-_*0.25,I-_*0.3,_*0.05,A,I,_),D=Math.round(235+20*(1-G.d));E.addColorStop(0,`rgba(${D},${D},${D},${b})`),E.addColorStop(0.55,`rgba(${D-25},${D-25},${D-20},${b*0.55})`),E.addColorStop(1,"rgba(200,200,205,0)"),H.fillStyle=E,H.fillRect($,j,128,128)}H.globalCompositeOperation="destination-out";for(let G=0;G<Math.floor(J*14);G++){let M=$+128*(0.2+L()*0.6),A=j+128*(0.2+L()*0.6),I=128*(0.05+L()*0.1*J),_=H.createRadialGradient(M,A,0,M,A,I);_.addColorStop(0,`rgba(0,0,0,${0.5*J})`),_.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=_,H.fillRect($,j,128,128)}H.globalCompositeOperation="source-over",H.restore()}let Q=new e(f);return Q.colorSpace=a,Q.generateMipmaps=!0,Q.minFilter=S,Q}var LB=`
uniform float uTime;
uniform float uGravity;
uniform float uDrag;
uniform float uTurb;
uniform float uGrow;
uniform float uPx;
uniform float uSpin;
attribute vec4 aVel;      // xyz velocity, w spawn time
attribute vec4 aParams;   // x life, y size, z seed, w floor height (bounce)
attribute vec3 aColor;
varying vec4 vColor;
varying float vLifeT;
varying float vSeed;
varying float vAge;
varying float vViewZ;
varying float vRot;

vec3 curlish( vec3 p, float t ) {
  // analytic curl of two sinusoidal vector potentials (divergence-free swirl)
  vec3 a = vec3( -cos( p.z * 3.1 + t * 1.3 ), -cos( p.x * 2.7 + t * 0.9 ), -cos( p.y * 3.3 + t * 1.1 ) );
  vec3 q = p.yzx * 1.7 + 4.0;
  vec3 b = vec3( -cos( q.z * 2.3 - t * 0.7 ), -cos( q.x * 2.9 + t * 1.7 ), -cos( q.y * 2.1 - t * 1.2 ) );
  return a + b.zxy * 0.6;
}

void main() {
  float age = uTime - aVel.w;
  float life = aParams.x;
  float lt = age / life;
  vSeed = aParams.z;
  vAge = age;
  vLifeT = lt;
  vColor = vec4( aColor, 1.0 );
  vRot = 0.0;
  vViewZ = 1.0;
  if ( age < 0.0 || lt >= 1.0 ) {
    gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 );
    gl_PointSize = 0.0;
    return;
  }
  float k = max( uDrag, 1e-3 );
  float e = exp( -k * age );
  vec3 g = vec3( 0.0, -uGravity, 0.0 );
  vec3 p = position;
  #ifdef BOUNCE
    float floorY = aParams.w;
    float vy = aVel.y;
    float y0 = max( p.y - floorY, 0.0 );
    float gg = max( uGravity, 0.1 );
    float tt = age;
    float tb = ( vy + sqrt( vy * vy + 2.0 * gg * y0 ) ) / gg;
    vec2 vh = aVel.xz;
    vec2 hoff = vec2( 0.0 );
    float rest = 1.0;
    for ( int i = 0; i < 4; i ++ ) {
      if ( tt < tb ) break;
      tt -= tb;
      hoff += vh * tb;
      float vi = sqrt( vy * vy + 2.0 * gg * y0 );
      vy = vi * 0.38;
      y0 = 0.0;
      vh *= 0.45;
      tb = 2.0 * vy / gg;
      rest *= 0.4;
    }
    float yy = y0 + vy * tt - 0.5 * gg * tt * tt;
    if ( tb < 0.02 ) yy = 0.0;
    p = vec3( p.x + hoff.x + vh.x * tt, floorY + max( yy, 0.0 ), p.z + hoff.y + vh.y * tt );
    vRot = aParams.z * 6.28 + age * uSpin * rest;
  #else
    p += aVel.xyz * ( 1.0 - e ) / k + g * ( age / k - ( 1.0 - e ) / ( k * k ) );
    p += curlish( position * 2.0 + aParams.z * 11.0, age ) * uTurb * age * 0.35;
    vRot = aParams.z * 6.28 + age * uSpin * ( aParams.z > 0.5 ? 1.0 : -1.0 );
  #endif
  vec4 mv = modelViewMatrix * vec4( p, 1.0 );
  gl_Position = projectionMatrix * mv;
  vViewZ = -mv.z;
  float size = aParams.y * max( 0.05, 1.0 + uGrow * lt );
  #if SHAPE == 9
    size = aParams.y * ( 0.35 + 1.4 * ( 1.0 - pow( 1.0 - min( lt * 2.5, 1.0 ), 3.0 ) ) ) * ( 1.0 - 0.6 * smoothstep( 0.7, 1.0, lt ) );
  #endif
  #if SHAPE == 2 || SHAPE == 3
    size *= 1.0 + 0.35 * smoothstep( 0.9, 1.0, lt );
  #endif
  #if SHAPE == 4
    size *= 0.6 + 0.4 * sin( age * 18.0 + aParams.z * 40.0 );
  #endif
  gl_PointSize = max( 1.0, uPx * size / max( vViewZ, 0.05 ) );
}`,QB=`
uniform sampler2D tAtlas;
uniform sampler2D tDepth;
uniform float uHasDepth;
uniform vec2 uRes;
uniform float uSoft;
uniform float uAlpha;
uniform vec3 uLight;
uniform vec3 uSunColor;
uniform float uEmissive;
uniform float uScreenScale;
varying vec4 vColor;
varying float vLifeT;
varying float vSeed;
varying float vAge;
varying float vViewZ;
varying float vRot;

vec2 rot( vec2 p, float a ) { float c = cos( a ), s = sin( a ); return vec2( c * p.x - s * p.y, s * p.x + c * p.y ); }
float hash( float n ) { return fract( sin( n ) * 43758.5453 ); }

vec4 atlas( vec2 uv, float t ) {
  float f = clamp( t, 0.0, 1.0 ) * 15.0;
  float f0 = floor( f ), f1 = min( f0 + 1.0, 15.0 );
  vec2 o0 = vec2( mod( f0, 4.0 ), 3.0 - floor( f0 / 4.0 ) ) * 0.25;
  vec2 o1 = vec2( mod( f1, 4.0 ), 3.0 - floor( f1 / 4.0 ) ) * 0.25;
  vec2 u = clamp( uv, 0.01, 0.99 ) * 0.25;
  return mix( texture( tAtlas, o0 + u ), texture( tAtlas, o1 + u ), fract( f ) );
}

void main() {
  vec2 pc = vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y );
  vec2 c = pc - 0.5;
  float soft = 1.0;
  if ( uHasDepth > 0.5 && uSoft > 0.0 ) {
    float sz = texture( tDepth, gl_FragCoord.xy / uRes ).r;
    soft = clamp( ( sz - vViewZ ) / uSoft, 0.0, 1.0 );
  }
  vec3 col = vec3( 0.0 );
  float a = 0.0;
  float lt = vLifeT;

  #if SHAPE == 0
    vec2 uv = rot( c, vRot ) + 0.5;
    vec4 s = atlas( uv, lt );
    float fadeIn = smoothstep( 0.0, 0.12, lt ), fadeOut = 1.0 - smoothstep( 0.55, 1.0, lt );
    a = s.a * uAlpha * fadeIn * fadeOut * smoothstep( 0.5, 0.3, length( c ) );
    float shade = mix( 0.75, 1.1, pc.y ) * ( 0.75 + 0.35 * s.r );
    col = vColor.rgb * ( uLight * shade + uSunColor * 0.08 * pc.y );
  #elif SHAPE == 1
    vec2 uv = rot( c * vec2( 1.0, 0.8 ), vRot * 0.3 ) + 0.5;
    vec4 s = atlas( uv, 0.15 + lt * 0.6 );
    float core = smoothstep( 0.5, 0.0, length( c * vec2( 1.3, 0.9 ) ) );
    float heat = clamp( 1.0 - lt * 1.25, 0.0, 1.0 );
    vec3 hot = mix( vec3( 1.0, 0.25, 0.05 ), mix( vec3( 1.0, 0.62, 0.18 ), vec3( 1.0, 0.95, 0.75 ), heat * heat ), heat );
    float fl = 0.75 + 0.25 * sin( vAge * 40.0 + vSeed * 60.0 );
    a = core * s.a * 2.4 * ( 1.0 - smoothstep( 0.6, 1.0, lt ) ) * smoothstep( 0.0, 0.08, lt );
    col = hot * vColor.rgb * 1.4 * uEmissive * fl * a;
  #elif SHAPE == 2
    float r = length( c ) * 2.0;
    if ( r > 1.0 ) discard;
    float rim = smoothstep( 0.72, 0.95, r ) * ( 1.0 - smoothstep( 0.95, 1.0, r ) );
    float hl = smoothstep( 0.22, 0.0, length( c - vec2( -0.15, 0.17 ) ) );
    float pop = 1.0 - smoothstep( 0.88, 1.0, lt );
    a = ( rim * 0.8 + hl * 0.9 + 0.08 ) * uAlpha * pop * smoothstep( 0.0, 0.15, lt );
    col = vColor.rgb * ( uLight * 1.8 + hl * uLight * 4.0 );
  #elif SHAPE == 3
    float r = length( c ) * 2.0;
    if ( r > 1.0 ) discard;
    float z = sqrt( 1.0 - r * r );
    float fres = pow( 1.0 - z, 2.5 );
    float thick = 0.55 + 0.35 * sin( pc.y * 6.0 + vAge * 1.3 + vSeed * 20.0 ) + 0.25 * pc.y - 0.15 * fres;
    float opd = thick * ( 1.0 + 0.6 * ( 1.0 - z ) );
    vec3 film = 0.5 + 0.5 * cos( 6.2831 * ( opd * 1.6 + vec3( 0.0, 0.33, 0.67 ) ) );
    float hl = smoothstep( 0.18, 0.0, length( c - vec2( -0.17, 0.18 ) ) ) + 0.5 * smoothstep( 0.08, 0.0, length( c - vec2( 0.14, -0.15 ) ) );
    float pop = 1.0 - smoothstep( 0.93, 1.0, lt );
    a = clamp( fres * 0.85 + 0.05 + hl * 0.8, 0.0, 1.0 ) * pop * smoothstep( 0.0, 0.08, lt );
    col = film * uLight * ( 2.2 + 2.0 * fres ) + vec3( hl ) * ( uLight * 6.0 + uSunColor * 0.2 );
  #elif SHAPE == 4
    vec2 p = rot( c * 2.0, vRot );
    float core = exp( -dot( p, p ) * 22.0 );
    float rays = exp( -abs( p.x ) * 28.0 ) * exp( -abs( p.y ) * 3.2 ) + exp( -abs( p.y ) * 28.0 ) * exp( -abs( p.x ) * 3.2 );
    vec2 p2 = rot( p, 0.785 );
    rays += 0.35 * ( exp( -abs( p2.x ) * 40.0 ) * exp( -abs( p2.y ) * 6.0 ) + exp( -abs( p2.y ) * 40.0 ) * exp( -abs( p2.x ) * 6.0 ) );
    float I = core * 1.5 + rays * 0.7;
    float fade = smoothstep( 0.0, 0.1, lt ) * ( 1.0 - smoothstep( 0.6, 1.0, lt ) );
    col = vColor.rgb * I * fade * uEmissive * uScreenScale;
  #elif SHAPE == 5
    vec2 p = rot( c, vRot );
    float tumble = abs( cos( vAge * ( 6.0 + vSeed * 6.0 ) + vSeed * 20.0 ) );
    vec2 hs = vec2( 0.46, 0.04 + 0.24 * tumble );
    if ( abs( p.x ) > hs.x || abs( p.y ) > hs.y ) discard;
    if ( lt > 0.85 && hash( vSeed * 91.0 + floor( vAge * 30.0 ) ) > ( 1.0 - lt ) * 6.0 ) discard;
    float glint = 0.65 + 0.35 * tumble + pow( tumble, 18.0 ) * 1.2;
    col = vColor.rgb * ( uLight * 2.4 + uSunColor * 0.12 ) * glint;
    a = 1.0;
  #elif SHAPE == 6
    float r = length( c ) * 2.0;
    if ( r > 1.0 ) discard;
    float z = sqrt( 1.0 - r * r );
    float hl = smoothstep( 0.3, 0.0, length( c - vec2( -0.15, 0.18 ) ) );
    a = uAlpha * ( 0.35 + 0.65 * ( 1.0 - z ) + hl ) * ( 1.0 - smoothstep( 0.7, 1.0, lt ) );
    col = vColor.rgb * uLight * ( 1.2 + 1.5 * ( 1.0 - z ) ) + vec3( hl ) * ( uLight * 8.0 + uSunColor * 0.3 );
  #elif SHAPE == 7
    vec2 p = rot( c, vRot );
    float ang = atan( p.y, p.x );
    float rr = 0.36 + 0.08 * sin( ang * 3.0 + vSeed * 20.0 ) + 0.05 * sin( ang * 5.0 + vSeed * 7.0 );
    float r = length( p );
    if ( r > rr ) discard;
    float h = sqrt( max( 0.0, 1.0 - ( r / rr ) * ( r / rr ) ) );
    vec3 nrm = normalize( vec3( p / rr, h ) );
    float diff = 0.45 + 0.55 * max( 0.0, dot( nrm, normalize( vec3( -0.4, 0.6, 0.7 ) ) ) );
    col = vColor.rgb * ( 0.8 + 0.4 * hash( vSeed * 13.0 ) ) * uLight * 2.2 * diff;
    a = 1.0;
  #elif SHAPE == 8
    float r = length( c ) * 2.0;
    float fade = smoothstep( 0.0, 0.2, lt ) * ( 1.0 - smoothstep( 0.7, 1.0, lt ) );
    col = vColor.rgb * smoothstep( 1.0, 0.0, r ) * fade * uEmissive * uScreenScale * ( 0.6 + 0.4 * sin( vAge * 3.0 + vSeed * 30.0 ) );
  #elif SHAPE == 9
    vec2 uv = rot( c, vRot ) + 0.5;
    vec4 s = atlas( uv, lt * 0.5 );
    float body = smoothstep( 0.5, 0.3, length( c ) );
    float dens = clamp( s.a * 2.2 + body * 0.55, 0.0, 1.0 ) * smoothstep( 0.5, 0.35, length( c ) );
    a = dens * uAlpha * ( 1.0 - smoothstep( 0.65, 1.0, lt ) );
    float shade = mix( 0.78, 1.08, pc.y );
    vec3 rimC = vec3( 0.75, 0.82, 1.0 );
    col = mix( rimC, vColor.rgb, smoothstep( 0.0, 0.6, dens ) ) * shade * uEmissive * uScreenScale * 0.7;
  #endif

  #if BLEND_MODE == 0
    gl_FragColor = vec4( col * soft, 0.0 );
  #elif BLEND_MODE == 1
    if ( a * soft < 0.003 ) discard;
    gl_FragColor = vec4( col, a * soft );
  #else
    gl_FragColor = vec4( col, 1.0 );
  #endif
}`;function wB({scene:T,renderer:KB,camera:f}={}){let H=FB(),R=0,L=N.quality?N.quality.particleScale:1,V=null,Q={},F=new Set,J=new p,$=new C,j=new C,G=new u;for(let[B,X]of Object.entries(c)){let K=X.max,U=new s,W=new g(new Float32Array(K*3),3),Z=new g(new Float32Array(K*4),4),w=new g(new Float32Array(K*4),4),h=new g(new Float32Array(K*3),3);for(let z of[W,Z,w,h])z.setUsage(r);for(let z=0;z<K;z++)Z.array[z*4+3]=-1e6,w.array[z*4]=1;U.setAttribute("position",W),U.setAttribute("aVel",Z),U.setAttribute("aParams",w),U.setAttribute("aColor",h);let P=X.blend==="add"?0:X.blend==="normal"?1:2,q=new t({vertexShader:LB,fragmentShader:QB,defines:Object.assign({SHAPE:OB[X.shape],BLEND_MODE:P},X.bounce?{BOUNCE:1}:{}),uniforms:{uTime:{value:0},uGravity:{value:X.gravity},uDrag:{value:X.drag},uTurb:{value:X.turb},uGrow:{value:X.grow},uPx:{value:1000},uSpin:{value:X.spin},tAtlas:{value:H},tDepth:{value:null},uHasDepth:{value:0},uRes:{value:new i(1,1)},uSoft:{value:X.soft},uAlpha:{value:X.alpha},uLight:{value:new u(0.3,0.3,0.3)},uSunColor:{value:new u(0,0,0)},uEmissive:{value:X.emissive||1},uScreenScale:{value:1}},transparent:P!==2,depthWrite:P===2,depthTest:!0,blending:P===0?n:d,toneMapped:!1}),Y=new o(U,q);Y.name="particles:"+B,Y.frustumCulled=!1,Y.renderOrder=P===0?960:P===1?950:0,Y.userData.noCapture=!0,Y.onBeforeRender=(z,x,v)=>{z.getCurrentViewport(J),q.uniforms.uRes.value.set(J.z,J.w),q.uniforms.uPx.value=v.isPerspectiveCamera?J.w*(v.zoom||1)/(2*Math.tan(m.degToRad(v.fov)/2)):J.w},Y.visible=!1,T.add(Y),Q[B]={T:X,N:K,head:0,geo:U,pos:W,vel:Z,par:w,col:h,mat:q,points:Y,lastSpawnEnd:-1,dirtyMin:1/0,dirtyMax:-1}}let M=BB((B,X)=>{L=X.particleScale}),A=(B,X)=>B+Math.random()*(X-B),I=(B,X,K)=>{if(B===void 0||B===null)return A(X[0],X[1]);if(Array.isArray(B))return A(B[0],B[1]);return B*(1+(Math.random()*2-1)*K)};function _(B){do B.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(B.lengthSq()>1);return B}function b(B,X){if(X<B.dirtyMin)B.dirtyMin=X;if(X>B.dirtyMax)B.dirtyMax=X}function E(B){if(B.dirtyMax<0)return;let X=B.dirtyMin,K=B.dirtyMax-B.dirtyMin+1;for(let[U,W]of[[B.pos,3],[B.vel,4],[B.par,4],[B.col,3]])U.addUpdateRange(X*W,K*W),U.needsUpdate=!0;B.dirtyMin=1/0,B.dirtyMax=-1}function D(B,X,K={}){let U=Q[B];if(!U)return console.warn("particles: unknown type",B),0;let W=U.T,Z=K.count!==void 0?K.count:Math.max(1,Math.round(W.count*L));Z=Math.min(Math.max(0,Z|0),U.N);let w=K.scale!==void 0?K.scale:1,h=K.spread!==void 0?K.spread:W.spread,P=K.radius!==void 0?K.radius:W.radius*Math.sqrt(w),q=j.set(W.dir[0],W.dir[1],W.dir[2]);if(K.direction)q.set(K.direction.x,K.direction.y,K.direction.z);q.normalize();let{x:Y,y:z,z:x}=X,v=K.floorY!==void 0?K.floorY:z,k;if(Array.isArray(K.color))k=K.color;else if(K.color!==void 0&&K.color!==null)k=[K.color];else if(W.color===null)k=JB;else k=[W.color];let GB=W.shape==="bubble"?0:W.bounce?0.2:1;for(let l=0;l<Z;l++){let O=U.head;if(U.head=(U.head+1)%U.N,_($).multiplyScalar(P),U.pos.array[O*3]=Y+$.x,U.pos.array[O*3+1]=z+Math.abs($.y)*GB,U.pos.array[O*3+2]=x+$.z,_($).multiplyScalar(h),$.add(q),$.lengthSq()<0.000001)$.copy(q);if($.normalize().multiplyScalar(I(K.speed,W.speed,0.3)*(w>1?Math.sqrt(w):1)),U.vel.array[O*4]=$.x,U.vel.array[O*4+1]=$.y,U.vel.array[O*4+2]=$.z,U.vel.array[O*4+3]=R+(K.delay||0)+(K.stagger?Math.random()*K.stagger:0),U.par.array[O*4]=I(K.lifetime,W.life,0.25),U.par.array[O*4+1]=I(null,W.size,0)*w,U.par.array[O*4+2]=Math.random(),U.par.array[O*4+3]=v,G.set(k[Math.random()*k.length|0]),U.col.array[O*3]=G.r,U.col.array[O*3+1]=G.g,U.col.array[O*3+2]=G.b,b(U,O),U.head===0)E(U)}let HB=Array.isArray(K.lifetime)?K.lifetime[1]:K.lifetime?K.lifetime*1.25:W.life[1];if(U.lastSpawnEnd=Math.max(U.lastSpawnEnd,R+HB*1.3+0.5+(K.delay||0)+(K.stagger||0)),U.points.visible=!0,B==="poof"&&!K.noStars)D("sparkle",X,{count:Math.round(6*L),radius:0.1*w,speed:[0.6,1.4],spread:2,scale:0.8*w});return Z}function UB(B,X,K={}){if(!Q[B])return console.warn("particles: unknown type",B),{stop(){},setRate(){},setOffset(){},setOptions(){}};let U={type:B,obj:X,opts:Object.assign({},K),acc:0,rate:K.rate!==void 0?K.rate:Q[B].T.rate,offset:K.offset?new C().copy(K.offset):new C};return delete U.opts.rate,delete U.opts.offset,F.add(U),{stop(){F.delete(U)},setRate(W){U.rate=Math.max(0,W)},setOffset(W){U.offset.copy(W)},setOptions(W){Object.assign(U.opts,W)}}}let y=new C;function WB(B=0.016666666666666666){B=Math.min(Math.max(B||0,0),0.1),R+=B;for(let W of F){if(!W.obj){F.delete(W);continue}W.acc+=W.rate*L*B;let Z=Math.floor(W.acc);if(Z<=0)continue;W.acc-=Z,W.obj.updateWorldMatrix(!0,!1),y.copy(W.offset).applyMatrix4(W.obj.matrixWorld),D(W.type,y,Object.assign({},W.opts,{count:Z}))}let X=N.ambient,K=Math.max(0.0001,N.exposure||1),U=V||N.depthTexture;for(let W of Object.values(Q)){E(W);let Z=W.mat.uniforms;if(Z.uTime.value=R,!W.points.visible)continue;if(R>W.lastSpawnEnd){W.points.visible=!1;continue}Z.uLight.value.copy(X).multiplyScalar(1.4),Z.uSunColor.value.copy(N.sun.color),Z.uScreenScale.value=0.45/K,Z.tDepth.value=U,Z.uHasDepth.value=U&&U.userData&&U.userData.isLinearDepth?1:0}}function XB(B){V=B||null}function ZB(){for(let B of Object.values(Q))B.points.visible=!0,B.lastSpawnEnd=Math.max(B.lastSpawnEnd,R+0.5)}function $B(){M();for(let B of Object.values(Q))T.remove(B.points),B.geo.dispose(),B.mat.dispose();H.dispose(),F.clear()}return{emit:D,attach:UB,update:WB,setDepthTexture:XB,precompileVisible:ZB,dispose:$B,types:Object.keys(c),get time(){return R}}}export{wB as createParticles};

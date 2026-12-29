import{a as Q7}from"./main-qeqtp9vz.js";import{d as WK,e as M7,g as v7}from"./main-j3rcj50k.js";import{$a as uK,$b as oK,Ba as tK,Cb as xJ,Db as t,Fb as F7,Gb as xK,Hb as lK,Ib as rK,Kb as bJ,Lb as H7,Mb as yK,Nb as DK,Oa as Z7,Ob as cK,Qa as vK,Ra as U7,Sb as A7,Tb as j7,Ua as sK,Va as RK,Vb as z7,Xb as oJ,Zb as E7,_a as pK,_b as FK,ab as q7,bc as gK,cb as V7,cc as rJ,db as LJ,dc as WJ,eb as VK,ec as eK,fb as bK,gb as B,hb as nK,jb as MK,jc as O7,lc as C7,mb as ZK,mc as R7,nb as L7,oc as CK,pb as cJ,pc as TK,qb as KJ,qc as G7,rb as $7,rc as T7,tb as wK,ub as pJ,vb as dK,wc as k7,xa as qK,xb as zK,xc as S7,ya as uJ}from"./main-gq2yqdnx.js";import"./main-54fzqh7z.js";class aK{static fromCubeTexture(Z){let K=0,L=new B,O=new B,V=new KJ,w=[0,0,0,0,0,0,0,0,0],$=new CK,U=$.coefficients;for(let Y=0;Y<6;Y++){let M=Z.image[Y],A=M.width,G=M.height,u=document.createElement("canvas");u.width=A,u.height=G;let z=u.getContext("2d");z.drawImage(M,0,0,A,G);let C=z.getImageData(0,0,A,G),l=C.data,j=C.width,X=2/j;for(let f=0,e=l.length;f<e;f+=4){V.setRGB(l[f]/255,l[f+1]/255,l[f+2]/255),Y7(V,Z.colorSpace);let c=f/4,g=-1+(c%j+0.5)*X,R=1-(Math.floor(c/j)+0.5)*X;switch(Y){case 0:L.set(-1,R,-g);break;case 1:L.set(1,R,g);break;case 2:L.set(-g,1,-R);break;case 3:L.set(-g,-1,R);break;case 4:L.set(-g,R,1);break;case 5:L.set(g,R,-1);break}let S=L.lengthSq(),W=4/(Math.sqrt(S)*S);K+=W,O.copy(L).normalize(),CK.getBasisAt(O,w);for(let i=0;i<9;i++)U[i].x+=w[i]*V.r*W,U[i].y+=w[i]*V.g*W,U[i].z+=w[i]*V.b*W}}let E=4*Math.PI/K;for(let Y=0;Y<9;Y++)U[Y].x*=E,U[Y].y*=E,U[Y].z*=E;return new TK($)}static async fromCubeRenderTarget(Z,K){let L=Z.coordinateSystem===V7?-1:1,O=0,V=new B,w=new B,$=new KJ,U=[0,0,0,0,0,0,0,0,0],E=new CK,Y=E.coefficients,M=K.texture.type,A=K.width,G;if(Z.isWebGLRenderer)if(M===sK)G=new Float32Array(A*A*4);else if(M===RK)G=new Uint16Array(A*A*4);else G=new Uint8Array(A*A*4);for(let z=0;z<6;z++){if(Z.isWebGLRenderer)await Z.readRenderTargetPixelsAsync(K,0,0,A,A,G,z);else G=await Z.readRenderTargetPixelsAsync(K,0,0,A,A,0,z);let C=2/A;for(let l=0,j=G.length;l<j;l+=4){let X,f,e;if(M===sK)X=G[l],f=G[l+1],e=G[l+2];else if(M===RK)X=wK.fromHalfFloat(G[l]),f=wK.fromHalfFloat(G[l+1]),e=wK.fromHalfFloat(G[l+2]);else X=G[l]/255,f=G[l+1]/255,e=G[l+2]/255;$.setRGB(X,f,e),Y7($,K.texture.colorSpace);let c=l/4,g=(1-(c%A+0.5)*C)*L,R=1-(Math.floor(c/A)+0.5)*C;switch(z){case 0:V.set(-1*L,R,g*L);break;case 1:V.set(1*L,R,-g*L);break;case 2:V.set(g,1,-R);break;case 3:V.set(g,-1,R);break;case 4:V.set(g,R,1);break;case 5:V.set(-g,R,-1);break}let S=V.lengthSq(),W=4/(Math.sqrt(S)*S);O+=W,w.copy(V).normalize(),CK.getBasisAt(w,U);for(let i=0;i<9;i++)Y[i].x+=U[i]*$.r*W,Y[i].y+=U[i]*$.g*W,Y[i].z+=U[i]*$.b*W}}let u=4*Math.PI/O;for(let z=0;z<9;z++)Y[z].x*=u,Y[z].y*=u,Y[z].z*=u;return new TK(E)}}function Y7(Z,K){switch(K){case uK:Z.convertSRGBToLinear();break;case q7:case pK:break;default:console.warn("WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.");break}return Z}class kK extends t{constructor(){let Z=kK.SkyShader,K=new rJ({name:Z.name,uniforms:gK.clone(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:qK,depthWrite:!1});super(new bJ(1,1,1),K);this.isSky=!0}}kK.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:0.005},mieDirectionalG:{value:0.8},sunPosition:{value:new B},cloudScale:{value:0.0002},cloudSpeed:{value:0.00002},cloudCoverage:{value:0.4},cloudDensity:{value:0.4},cloudElevation:{value:0.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var b7=`
uniform float uSkyScale;
uniform float uNight;
uniform vec3 uMoonDir;
uniform vec3 uMoonColor;
uniform float uStars;
uniform float uOvercast;
uniform vec3 uOvercastColor;
uniform vec3 uSunDiscColor;
uniform vec3 uGround;
uniform float uTime2;
float skyHash13( vec3 p3 ) { p3 = fract( p3 * 0.1031 ); p3 += dot( p3, p3.zyx + 31.32 ); return fract( ( p3.x + p3.y ) * p3.z ); }
vec3 skyHash33( vec3 p3 ) { p3 = fract( p3 * vec3( 0.1031, 0.1030, 0.0973 ) ); p3 += dot( p3, p3.yxz + 33.33 ); return fract( ( p3.xxy + p3.yxx ) * p3.zyx ); }
`,x7=`
  vec3 skyCol = texColor * uSkyScale;
  // overcast / snow haze: flatten the sky toward a soft grey, brighter at the zenith
  vec3 over = uOvercastColor * ( 0.55 + 0.45 * clamp( direction.y * 1.5, 0.0, 1.0 ) );
  skyCol = mix( skyCol, over, uOvercast );
  // night: deep blue gradient, stars and a goofy-big moon
  float upY = max( direction.y, 0.0 );
  vec3 nightCol = mix( vec3( 0.010, 0.016, 0.042 ), vec3( 0.0025, 0.0045, 0.014 ), sqrt( upY ) );
  skyCol += nightCol * uNight * ( 1.0 - 0.6 * uOvercast );
  if ( uNight > 0.01 && direction.y > 0.0 ) {
    vec3 p = direction * 160.0;
    vec3 cell = floor( p );
    vec3 f = fract( p ) - 0.5;
    float h = skyHash13( cell );
    if ( h > 0.982 ) {
      vec3 j = ( skyHash33( cell ) - 0.5 ) * 0.55;
      float d = length( f - j );
      float tw = 0.55 + 0.45 * sin( uTime2 * ( 1.5 + h * 6.0 ) + h * 91.0 );
      float mag = ( h - 0.982 ) * 55.0;
      vec3 starTint = mix( vec3( 1.0, 0.85, 0.7 ), vec3( 0.75, 0.85, 1.0 ), fract( h * 123.4 ) );
      skyCol += starTint * smoothstep( 0.16, 0.0, d ) * tw * mag * 0.35 * uStars * uNight * ( 1.0 - uOvercast ) * smoothstep( 0.0, 0.15, direction.y );
    }
  }
  float md = dot( direction, uMoonDir );
  float moonDisc = smoothstep( 0.99962, 0.99972, md );
  vec3 moonN = normalize( direction - uMoonDir * md );
  float crater = 0.85 + 0.15 * sin( dot( moonN, vec3( 210.0, 160.0, 120.0 ) ) ) * sin( dot( moonN, vec3( -90.0, 230.0, 40.0 ) ) );
  skyCol += uMoonColor * ( moonDisc * crater * 1.6 + pow( max( md, 0.0 ), 900.0 ) * 0.25 + pow( max( md, 0.0 ), 24.0 ) * 0.02 ) * uNight * ( 1.0 - 0.85 * uOvercast );
  // controlled sun disc (the addon's disc is far too hot for a half-float pipeline)
  float sd = dot( direction, vSunDirection );
  skyCol += uSunDiscColor * smoothstep( 0.99988, 0.99994, sd ) * ( 1.0 - uOvercast );
  // below the horizon: ground / haze
  skyCol = mix( skyCol, uGround, smoothstep( 0.0, -0.06, direction.y ) );
  gl_FragColor = vec4( max( skyCol, 0.0 ), 1.0 );
`;function hK(Z=null){let K=kK.SkyShader,L=Z||Object.assign(gK.clone(K.uniforms),{uSkyScale:{value:1},uNight:{value:0},uMoonDir:{value:new B(0,1,0)},uMoonColor:{value:new KJ(0.9,0.93,1)},uStars:{value:1},uOvercast:{value:0},uOvercastColor:{value:new KJ(0.5,0.52,0.56)},uSunDiscColor:{value:new KJ(0,0,0)},uGround:{value:new KJ(0.1,0.1,0.1)},uTime2:{value:0}}),O=K.fragmentShader;if(!O.includes("gl_FragColor = vec4( texColor, 1.0 );"))console.warn("env-sky: unexpected Sky shader source");return O=O.replace("void main() {",b7+`
void main() {`),O=O.replace("gl_FragColor = vec4( texColor, 1.0 );",x7),O=O.replace("#include <tonemapping_fragment>","").replace("#include <colorspace_fragment>",""),new rJ({name:"KitchenSky",uniforms:L,vertexShader:K.vertexShader,fragmentShader:O,side:qK,depthWrite:!1,toneMapped:!1})}function mK(Z){let K=new t(new bJ(1,1,1),Z);return K.scale.setScalar(900),K.frustumCulled=!1,K.renderOrder=-1000,K.castShadow=!1,K.receiveShadow=!1,K.name="sky",K.raycast=()=>{},K.userData.isSky=!0,K}function y7(Z,{mullionsV:K=[0.5],mullionsH:L=[0.62],frame:O=0.065,bar:V=0.03,heart:w=!0,frost:$=!0}={}){let{width:U,height:E}=Z,Y=Z.getContext("2d");Y.setTransform(1,0,0,1,0,0),Y.fillStyle="#000",Y.fillRect(0,0,U,E);let M=O*U,A=O*E;if(Y.fillStyle="#fff",Y.fillRect(M,A,U-2*M,E-2*A),$)for(let[G,u]of[[M,A],[U-M,A],[M,E-A],[U-M,E-A]]){let z=Y.createRadialGradient(G,u,0,G,u,U*0.28);z.addColorStop(0,"rgba(90,90,90,0.65)"),z.addColorStop(1,"rgba(255,255,255,0)"),Y.fillStyle=z,Y.fillRect(0,0,U,E)}Y.fillStyle="#000";for(let G of K)Y.fillRect(G*U-V*U*0.5,0,V*U,E);for(let G of L)Y.fillRect(0,(1-G)*E-V*E*0.5,U,V*E);if(w){let G=U*0.27,u=E*0.66,z=U*0.055;Y.beginPath(),Y.moveTo(G,u+z*0.9),Y.bezierCurveTo(G-z*1.6,u-z*0.1,G-z*0.7,u-z*1.3,G,u-z*0.45),Y.bezierCurveTo(G+z*0.7,u-z*1.3,G+z*1.6,u-z*0.1,G,u+z*0.9),Y.fillStyle="rgba(40,0,10,0.85)",Y.fill()}Y.strokeStyle="#000",Y.lineWidth=2,Y.strokeRect(1,1,U-2,E-2)}var f7=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,w7=`
uniform vec3 uW0;
uniform mat3 uInv;
uniform vec3 uColor;
uniform float uTime;
uniform sampler2D tDepth;
uniform sampler2D tCookie;
uniform vec2 uRes;
uniform vec3 uCamFwd;
uniform vec3 uLightDir;   // direction light travels
uniform float uHasDepth;
uniform int uSteps;
varying vec3 vWorld;
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
float h3( vec3 p ) { p = fract( p * 0.1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }
float vnoise( vec3 p ) {
  vec3 i = floor( p ), f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( h3( i ), h3( i + vec3( 1, 0, 0 ) ), f.x ), mix( h3( i + vec3( 0, 1, 0 ) ), h3( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
              mix( mix( h3( i + vec3( 0, 0, 1 ) ), h3( i + vec3( 1, 0, 1 ) ), f.x ), mix( h3( i + vec3( 0, 1, 1 ) ), h3( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z );
}
void main() {
  vec3 ro = cameraPosition;
  vec3 rd = normalize( vWorld - ro );
  vec3 lo = uInv * ( ro - uW0 );
  vec3 ld = uInv * rd;
  vec3 inv = 1.0 / ( ld + sign( ld ) * 1e-6 + vec3( equal( ld, vec3( 0.0 ) ) ) * 1e-6 );
  vec3 t0 = -lo * inv, t1 = ( 1.0 - lo ) * inv;
  vec3 tmin = min( t0, t1 ), tmax = max( t0, t1 );
  float tn = max( max( tmin.x, tmin.y ), max( tmin.z, 0.0 ) );
  float tf = min( min( tmax.x, tmax.y ), tmax.z );
  if ( uHasDepth > 0.5 ) {
    float zs = texture( tDepth, gl_FragCoord.xy / uRes ).r;
    tf = min( tf, zs / max( dot( rd, uCamFwd ), 1e-3 ) );
  }
  if ( tf <= tn ) discard;
  float jit = ign( gl_FragCoord.xy + fract( uTime * 13.7 ) * 37.0 );
  float dt = ( tf - tn ) / float( uSteps );
  float acc = 0.0;
  for ( int i = 0; i < 32; i ++ ) {
    if ( i >= uSteps ) break;
    float t = tn + ( float( i ) + jit ) * dt;
    vec3 p = lo + ld * t;
    float c = texture( tCookie, p.xy ).r;
    float edge = smoothstep( 0.0, 0.03, p.x ) * smoothstep( 1.0, 0.97, p.x ) * smoothstep( 0.0, 0.03, p.y ) * smoothstep( 1.0, 0.97, p.y );
    float fade = ( 1.0 - p.z ) * ( 1.0 - p.z ) * smoothstep( 0.0, 0.05, p.z );
    vec3 wp = ro + rd * t;
    float dust = 0.55 + 0.45 * vnoise( wp * 3.0 + vec3( uTime * 0.05, uTime * 0.11, -uTime * 0.04 ) );
    acc += c * edge * fade * dust;
  }
  acc *= dt;
  float cosT = dot( -uLightDir, rd );
  float g = 0.45;
  float phase = ( 1.0 - g * g ) / pow( 1.0 + g * g - 2.0 * g * cosT, 1.5 );
  gl_FragColor = vec4( uColor * acc * ( 0.35 + phase ), 0.0 );
}`,p7=`
uniform vec3 uW0;
uniform mat3 uInv;
uniform float uTime;
uniform vec3 uBoxMin;
uniform vec3 uBoxSize;
uniform float uPx;
attribute vec4 aSeed;
varying float vBright;
void main() {
  vec3 p = position;
  p += vec3( sin( uTime * 0.13 + aSeed.x * 40.0 ), sin( uTime * 0.09 + aSeed.y * 30.0 ) - uTime * 0.012, cos( uTime * 0.11 + aSeed.z * 50.0 ) ) * 0.25;
  p += vec3( sin( uTime * 1.3 + aSeed.w * 60.0 ), cos( uTime * 1.1 + aSeed.x * 70.0 ), sin( uTime * 0.9 + aSeed.y * 80.0 ) ) * 0.015;
  p = uBoxMin + mod( p - uBoxMin, uBoxSize );
  vec3 l = uInv * ( p - uW0 );
  float inside = step( 0.0, l.x ) * step( l.x, 1.0 ) * step( 0.0, l.y ) * step( l.y, 1.0 ) * step( 0.0, l.z ) * step( l.z, 1.0 );
  vBright = inside * ( 1.0 - l.z ) * ( 0.4 + 0.6 * pow( 0.5 + 0.5 * sin( uTime * ( 1.0 + aSeed.w * 2.0 ) + aSeed.x * 20.0 ), 3.0 ) );
  vec4 mv = modelViewMatrix * vec4( p, 1.0 );
  gl_Position = projectionMatrix * mv;
  gl_PointSize = inside > 0.0 ? max( 1.5, uPx * ( 0.006 + aSeed.z * 0.006 ) / -mv.z ) : 0.0;
}`,u7=`
uniform vec3 uColor;
varying float vBright;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float a = smoothstep( 0.5, 0.0, length( d ) );
  if ( vBright * a < 0.002 ) discard;
  gl_FragColor = vec4( uColor * vBright * a, 0.0 );
}`;function N7({scene:Z,windowInfo:K,roomInfo:L}){let O=new B(K.normal.x,K.normal.y,K.normal.z).normalize(),V=O.clone().negate(),w=new B(0,1,0),$=new B().crossVectors(V,w).normalize(),U=K.wallThickness??L.wallThickness??0.2,E=new B(K.center.x,K.center.y,K.center.z),Y=K.width,M=K.height,A=E.clone().addScaledVector(O,U*0.5),G=$.clone(),u=A.clone().addScaledVector(G,-Y/2).addScaledVector(w,-M/2),z=document.createElement("canvas");z.width=z.height=256,y7(z,K.mullions||{});let C=new rK(z);C.colorSpace=pK,C.wrapS=C.wrapT=Z7,C.generateMipmaps=!0,C.minFilter=U7;let l=document.createElement("canvas");l.width=l.height=256;let j=new rK(l);j.colorSpace=uK,j.generateMipmaps=!1,j.minFilter=vK;let X=new O7(16777215,0,0,0.2,0,0);X.name="windowGobo",X.castShadow=!0,X.shadow.mapSize.set(512,512),X.shadow.bias=-0.0004,X.shadow.normalBias=0.02,X.shadow.radius=2.5,X.map=j,Z.add(X),Z.add(X.target);let f=new bJ(1,1,1);f.translate(0.5,0.5,0.5);let e=new rJ({vertexShader:f7,fragmentShader:w7,uniforms:{uW0:{value:u.clone()},uInv:{value:new nK},uColor:{value:new KJ},uTime:{value:0},tDepth:{value:null},tCookie:{value:C},uRes:{value:new VK(1,1)},uCamFwd:{value:new B},uLightDir:{value:new B},uHasDepth:{value:0},uSteps:{value:12}},side:qK,transparent:!0,depthWrite:!1,depthTest:!1,blending:tK,toneMapped:!1}),c=new t(f,e);c.name="godRays",c.matrixAutoUpdate=!1,c.frustumCulled=!1,c.renderOrder=900,c.castShadow=c.receiveShadow=!1,c.raycast=()=>{},c.userData.noCapture=!0;let g=new MK;c.onBeforeRender=(s,h,zJ)=>{s.getCurrentViewport(g),e.uniforms.uRes.value.set(g.z,g.w),zJ.getWorldDirection(e.uniforms.uCamFwd.value)},Z.add(c);let R=320,S=new zK,W=new Float32Array(R*3),i=new Float32Array(R*4),$J=new B(L.minX,0.05,L.minZ),QJ=new B(L.maxX-L.minX,L.height-0.1,L.maxZ-L.minZ);for(let s=0;s<R;s++){W[s*3]=$J.x+Math.random()*QJ.x,W[s*3+1]=$J.y+Math.random()*QJ.y,W[s*3+2]=$J.z+Math.random()*QJ.z;for(let h=0;h<4;h++)i[s*4+h]=Math.random()}S.setAttribute("position",new pJ(W,3)),S.setAttribute("aSeed",new pJ(i,4));let HJ=new rJ({vertexShader:p7,fragmentShader:u7,uniforms:{uW0:e.uniforms.uW0,uInv:e.uniforms.uInv,uTime:{value:0},uBoxMin:{value:$J},uBoxSize:{value:QJ},uPx:{value:1000},uColor:{value:new KJ}},transparent:!0,depthWrite:!1,blending:tK,toneMapped:!1}),T=new lK(S,HJ);T.name="dustMotes",T.frustumCulled=!1,T.renderOrder=901,T.userData.noCapture=!0,T.onBeforeRender=(s,h,zJ)=>{s.getCurrentViewport(g),HJ.uniforms.uPx.value=zJ.isPerspectiveCamera?g.w/(2*Math.tan(LJ.degToRad(zJ.fov)/2)):g.w},Z.add(T);let BJ=new ZK,kJ=new nK,SJ=new B,r=new B,OJ=new MK,EJ=new B(9,9,9),yJ=10,UK=Math.hypot(Y,M)*0.5;function JK(s){return OJ.set(s.x,s.y,s.z,1).applyMatrix4(X.shadow.matrix),[OJ.x/OJ.w,OJ.y/OJ.w]}function gJ(){X.updateMatrixWorld(!0),X.target.updateMatrixWorld(!0),X.shadow.updateMatrices(X);let h=E.clone().addScaledVector(V,U*0.5).clone().addScaledVector(G,-Y/2).addScaledVector(w,-M/2),zJ=h.clone().addScaledVector(G,Y),qJ=h.clone().addScaledVector(w,M),[hJ,iJ]=JK(h),[MJ,XJ]=JK(zJ),[AJ,vJ]=JK(qJ),CJ=l.width,YJ=l.getContext("2d");YJ.setTransform(1,0,0,1,0,0),YJ.fillStyle="#000",YJ.fillRect(0,0,CJ,CJ);let jJ=(tJ,IJ)=>[tJ*CJ,(1-IJ)*CJ],[RJ,VJ]=jJ(hJ,iJ),[DJ,sJ]=jJ(MJ,XJ),[FJ,aJ]=jJ(AJ,vJ),mJ=z.width,QK=z.height,KK=(DJ-RJ)/mJ,GJ=(sJ-VJ)/mJ,lJ=(RJ-FJ)/QK,NK=(VJ-aJ)/QK;YJ.setTransform(KK,GJ,lJ,NK,FJ,aJ),YJ.drawImage(z,0,0),YJ.setTransform(1,0,0,1,0,0),j.needsUpdate=!0}function fJ(s,{sunDir:h,color:zJ,intensity:qJ,goboBoost:hJ=0.7,shaftStrength:iJ=0.03,depthTexture:MJ=null,steps:XJ=12,motes:AJ=200,time:vJ=0}){r.copy(h).negate();let CJ=r.dot(O),YJ=CJ>0.02&&h.y>-0.02;if(X.position.copy(E).addScaledVector(h,yJ),X.target.position.copy(E).addScaledVector(r,2),X.angle=Math.atan(UK*1.25/yJ),X.color.copy(zJ),X.intensity=YJ?qJ*hJ:0,X.shadow.camera.near=yJ-3.5,X.shadow.camera.far=yJ+14,EJ.distanceToSquared(h)>0.000001)EJ.copy(h),gJ();let jJ=E.y+M/2,RJ=Math.min(9,(jJ-(L.floorY||0))/Math.max(0.12,-r.y)+0.4);SJ.copy(r).multiplyScalar(RJ),BJ.makeBasis(G.clone().multiplyScalar(Y),w.clone().multiplyScalar(M),SJ),BJ.setPosition(u),c.matrix.copy(BJ),c.matrixWorld.copy(BJ),kJ.setFromMatrix4(BJ).invert();let VJ=e.uniforms;VJ.uInv.value.copy(kJ),VJ.uW0.value.copy(u),VJ.uLightDir.value.copy(r),VJ.uTime.value=vJ,VJ.uSteps.value=XJ,VJ.uColor.value.copy(zJ).multiplyScalar(YJ?qJ*iJ*Math.min(1,CJ*3):0),VJ.tDepth.value=MJ,VJ.uHasDepth.value=MJ?1:0,c.visible=YJ&&qJ>0.0001,HJ.uniforms.uTime.value=vJ,HJ.uniforms.uColor.value.copy(zJ).multiplyScalar(YJ?qJ*iJ*9:0),S.setDrawRange(0,Math.min(R,AJ)),T.visible=c.visible}function OK(s){if(X.shadow.mapSize.x===s)return;if(X.shadow.mapSize.set(s,s),X.shadow.map)X.shadow.map.dispose(),X.shadow.map=null}function wJ(){if(Z.remove(X,X.target,c,T),f.dispose(),e.dispose(),S.dispose(),HJ.dispose(),C.dispose(),j.dispose(),X.shadow.map)X.shadow.map.dispose()}return{gobo:X,rays:c,motes:T,cookieTex:C,update:fJ,setShadowSize:OK,dispose:wJ,frame:{center:E,innerCenter:A,out:V,n:O,right:$,up:w,uAxis:G,W:Y,H:M,wallT:U}}}function P7({scene:Z,roomInfo:K,windowInfo:L}){let O=new xJ({colorWrite:!1,depthWrite:!1}),V=new cJ;V.name="shadowProxies";let{minX:w,maxX:$,minZ:U,maxZ:E,height:Y}=K,M=0.12,A=0.6,G=(u,z,C,l,j,X)=>{let f=new t(new bJ(u,z,C),O);f.position.set(l,j,X),f.castShadow=!0,f.receiveShadow=!1,f.userData.noCapture=!1,V.add(f)};return G($-w+2*A,M,E-U+2*A,(w+$)/2,Y+M/2+0.02,(U+E)/2),G($-w+2*A,Y+0.2,M,(w+$)/2,Y/2,E+0.3),G(M,Y+0.2,E-U+2*A,$+0.3,Y/2,(U+E)/2),Z.add(V),V}function _7(){return{uTime:{value:0},uWind:{value:new VK(0.35,0.1)},uGust:{value:0},uSnow:{value:1},uWet:{value:0},uSunDirView:{value:new B(0,1,0)},uSunColor:{value:new KJ(1,1,1)},uRainTime:{value:0}}}var g7=`
uniform float uTime;
uniform vec2 uWind;
uniform float uGust;
varying vec3 vExtWorldPos;
varying vec3 vExtWorldNormal;
`,h7=`
#ifdef EXT_WIND
{
  vec3 extIp;
  #ifdef USE_INSTANCING
    extIp = ( modelMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
  #else
    extIp = ( modelMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
  #endif
  #ifdef USE_INSTANCING
    float extSY = length( ( modelMatrix * instanceMatrix )[ 1 ].xyz );
  #else
    float extSY = length( modelMatrix[ 1 ].xyz );
  #endif
  float extH = max( 0.0, position.y - EXT_WIND_BASE ) * extSY * EXT_WIND_BEND;
  float extPh = dot( extIp.xz, vec2( 0.73, 0.41 ) );
  float extSway = sin( uTime * 1.7 + extPh ) * 0.55 + sin( uTime * 3.9 + extPh * 2.3 ) * 0.22
                + uGust * ( 0.65 + 0.35 * sin( uTime * 0.8 + extPh * 0.37 ) );
  vec2 extW = uWind * extSway;
  #ifdef EXT_FLUTTER
    extW += uWind * 0.45 * sin( uTime * 8.5 + dot( position, vec3( 17.0, 9.0, 13.0 ) ) );
  #endif
  vec3 extDisp = vec3( extW.x, 0.0, extW.y ) * extH * extH;
  extDisp.y = -0.3 * dot( extDisp.xz, extDisp.xz ) / max( extH, 0.05 );
  mat3 extM = mat3( modelMatrix );
  extDisp = transpose( extM ) * extDisp / max( dot( extM[ 0 ], extM[ 0 ] ), 1e-6 );
  #ifdef USE_INSTANCING
    mat3 extIM = mat3( instanceMatrix );
    extDisp = transpose( extIM ) * extDisp / max( dot( extIM[ 0 ], extIM[ 0 ] ), 1e-6 );
  #endif
  transformed += extDisp;
}
#endif
`,m7=`
{
  vec4 extWP = vec4( transformed, 1.0 );
  vec3 extN = objectNormal;
  #ifdef USE_INSTANCING
    extWP = instanceMatrix * extWP;
    extN = mat3( instanceMatrix ) * extN;
  #endif
  vExtWorldPos = ( modelMatrix * extWP ).xyz;
  vExtWorldNormal = normalize( mat3( modelMatrix ) * extN );
}
`,l7=`
uniform float uTime;
uniform float uSnow;
uniform float uWet;
uniform vec3 uSunDirView;
uniform vec3 uSunColor;
uniform float uRainTime;
varying vec3 vExtWorldPos;
varying vec3 vExtWorldNormal;
float extHash( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }
float extHash3( vec3 p3 ) { p3 = fract( p3 * 0.1031 ); p3 += dot( p3, p3.zyx + 31.32 ); return fract( ( p3.x + p3.y ) * p3.z ); }
float extNoise( vec2 p ) {
  vec2 i = floor( p ), f = fract( p );
  vec2 u = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( extHash( i ), extHash( i + vec2( 1.0, 0.0 ) ), u.x ), mix( extHash( i + vec2( 0.0, 1.0 ) ), extHash( i + vec2( 1.0, 1.0 ) ), u.x ), u.y );
}
`,d7=`
float extSnowMask = 0.0;
float extWetMask = 0.0;
#ifdef EXT_SNOW
{
  float n = extNoise( vExtWorldPos.xz * 5.0 ) * 0.6 + extNoise( vExtWorldPos.xz * 23.0 ) * 0.4;
  float up = vExtWorldNormal.y + ( n - 0.5 ) * 0.4;
  extSnowMask = smoothstep( EXT_SNOW_T, EXT_SNOW_T + 0.22, up ) * uSnow;
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.88, 0.91, 0.97 ), extSnowMask );
}
#endif
#ifdef EXT_WET
{
  float pud = smoothstep( 0.55, 0.75, extNoise( vExtWorldPos.xz * 0.9 ) );
  extWetMask = uWet * ( 1.0 - extSnowMask ) * mix( 0.7, 1.0, pud ) * smoothstep( -0.2, 0.5, vExtWorldNormal.y );
  diffuseColor.rgb *= mix( 1.0, 0.5, extWetMask );
}
#endif
`,c7=`
roughnessFactor = mix( roughnessFactor, 0.62, extSnowMask );
roughnessFactor = mix( roughnessFactor, 0.1, extWetMask );
`,i7=`
#ifdef EXT_FOLIAGE
{
  vec3 L = normalize( uSunDirView );
  float back = pow( saturate( dot( geometryViewDir, -L ) ), 4.0 ) * 0.9 + saturate( dot( -geometryNormal, L ) ) * 0.45;
  reflectedLight.directDiffuse += uSunColor * diffuseColor.rgb * back * EXT_TRANSLUCENCY * ( 1.0 - extSnowMask );
}
#endif
#ifdef EXT_GLINT
{
  vec3 gp = floor( vExtWorldPos * 160.0 );
  float gh = extHash3( gp );
  vec3 H = normalize( normalize( uSunDirView ) + geometryViewDir );
  float tw = 0.5 + 0.5 * sin( uTime * 3.0 + gh * 50.0 );
  float glint = step( 0.992, gh ) * pow( saturate( dot( geometryNormal, H ) ), 40.0 ) * tw;
  reflectedLight.directSpecular += uSunColor * glint * extSnowMask * 6.0;
}
#endif
`;function $K(Z,K,L={}){let O=Object.assign({wind:!1,windBase:0,windBend:1,flutter:!1,snow:!0,snowThreshold:0.55,wet:!0,foliage:!1,translucency:0.6,glint:!1},L),V={};if(O.wind)V.EXT_WIND=1,V.EXT_WIND_BASE=O.windBase.toFixed(4),V.EXT_WIND_BEND=O.windBend.toFixed(4);if(O.flutter)V.EXT_FLUTTER=1;if(O.snow)V.EXT_SNOW=1,V.EXT_SNOW_T=O.snowThreshold.toFixed(3);if(O.wet)V.EXT_WET=1;if(O.foliage)V.EXT_FOLIAGE=1,V.EXT_TRANSLUCENCY=O.translucency.toFixed(3);if(O.glint)V.EXT_GLINT=1;Z.defines=Object.assign(Z.defines||{},V);let w="ext:"+Object.entries(V).map(([$,U])=>$+"="+U).join(",");return Z.customProgramCacheKey=()=>w,Z.onBeforeCompile=($)=>{for(let U of Object.keys(K))$.uniforms[U]=K[U];$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
`+g7).replace("#include <begin_vertex>",`#include <begin_vertex>
`+h7).replace("#include <fog_vertex>",`#include <fog_vertex>
`+m7),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
`+l7).replace("#include <color_fragment>",`#include <color_fragment>
`+d7).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+c7).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+i7)},Z.needsUpdate=!0,Z}function s7(Z){let K=Z>>>0;return()=>{return K=K*1664525+1013904223>>>0,K/4294967296}}function IK(Z,K){return Math.sin(Z*1.7+K*0.9)*0.5+Math.sin(Z*0.63-K*1.31+1.7)*0.35+Math.sin(Z*3.1+K*2.3)*0.15}function B7(Z,K,L,O=0.55){let V=Z.attributes.position,w=new Float32Array(V.count*3);for(let $=0;$<V.count;$++){let U=LJ.clamp((V.getY($)-K)/(L-K),0,1),E=O+(1-O)*Math.sqrt(U);w[$*3]=w[$*3+1]=w[$*3+2]=E}return Z.setAttribute("color",new pJ(w,3)),Z}function X7(Z){let K=0,L=Z.map((Y)=>{let M=Y.index?Y.toNonIndexed():Y;return K+=M.attributes.position.count,M}),O=new Float32Array(K*3),V=new Float32Array(K*3),w=new Float32Array(K*2),$=new Float32Array(K*3),U=0;for(let Y of L){let M=Y.attributes.position.count;if(O.set(Y.attributes.position.array,U*3),Y.attributes.normal)V.set(Y.attributes.normal.array,U*3);if(Y.attributes.uv)w.set(Y.attributes.uv.array,U*2);if(Y.attributes.color)$.set(Y.attributes.color.array,U*3);else $.fill(1,U*3,(U+M)*3);U+=M}let E=new zK;return E.setAttribute("position",new pJ(O,3)),E.setAttribute("normal",new pJ(V,3)),E.setAttribute("uv",new pJ(w,2)),E.setAttribute("color",new pJ($,3)),E}function D7({scene:Z,camera:K,windowInfo:L,roomInfo:O,uniforms:V,exteriorEnv:w}){let $=s7(1234),U=new cJ;U.name="garden",Z.add(U);let E=new B(L.normal.x,L.normal.y,L.normal.z).normalize(),Y=E.clone().negate(),M=new B(0,1,0),A=new B().crossVectors(Y,M).normalize(),G=L.wallThickness??O.wallThickness??0.2,u=new B(L.center.x,L.center.y,L.center.z),z=(O.floorY||0)-0.04,C=u.clone().addScaledVector(Y,G/2),l=new B(C.x,z,C.z),j=(q,N,D=0,P=new B)=>P.copy(l).addScaledVector(A,q).addScaledVector(Y,N).setY(z+D),X=Math.atan2(Y.x,Y.z),f=0,e=0.85,c=0.75,g=[-2,2],R=[0.8,2];if(K){K.updateMatrixWorld(!0);let q=K.getWorldPosition(new B),N=(k)=>{let x=k.clone().sub(l);return[x.dot(A),x.dot(Y),x.y]},D=(k,x)=>{let[I,v,p]=N(q),[UJ,PJ,J]=N(k),H=PJ-v;if(Math.abs(H)<0.0001)return null;let y=(x-v)/H;if(y<1)return null;return[I+(UJ-I)*y,p+(J-p)*y]},P=(k)=>{let[x,I,v]=N(q),[p,UJ,PJ]=N(k),J=PJ-v;if(J>=-0.0001)return null;let H=-v/J;return[x+(p-x)*H,I+(UJ-I)*H]},Q=D(C,e);if(Q)f=Q[0],c=LJ.clamp(Q[1],0.45,1.3);let _=[],m=[];for(let[k,x]of[[-0.5,-0.5],[0.5,-0.5],[-0.5,0.5],[0.5,0.5],[0,0]]){let I=C.clone().addScaledVector(A,k*L.width).addScaledVector(M,x*L.height),v=P(I);if(v&&v[1]>0)_.push(v[0]),m.push(v[1])}if(_.length)g[0]=Math.min(..._)-0.6,g[1]=Math.max(..._)+0.6,R[0]=Math.max(0.25,Math.min(...m)-0.4),R[1]=Math.min(6,Math.max(...m)+0.8)}let S=(g[0]+g[1])/2,W=(q)=>{if(w)q.envMap=w;return q.envMapIntensity=1,q},i=[],$J=(q)=>{return i.push(q),W(q)},QJ=new oJ(70,60,70,60);QJ.rotateX(-Math.PI/2);{let q=QJ.attributes.position;for(let N=0;N<q.count;N++){let D=q.getX(N),P=q.getZ(N),Q=P+30,_=LJ.smoothstep(Q,2.5,12);q.setY(N,(IK(D*0.18,P*0.18)*0.35+IK(D*0.05,P*0.07)*1.2)*_)}QJ.computeVertexNormals()}let HJ=$J($K(new WJ({color:5595194,roughness:0.92}),V,{snow:!0,snowThreshold:-0.2,wet:!0,glint:!0})),T=new t(QJ,HJ);T.rotation.y=X,j(0,30,0,T.position),T.receiveShadow=!0,T.name="gardenGround",U.add(T);let BJ=new t(new oJ(160,160).rotateX(-Math.PI/2),HJ);BJ.position.set((O.minX+O.maxX)/2,z-0.03,(O.minZ+O.maxZ)/2),BJ.receiveShadow=!0,BJ.name="gardenYard",U.add(BJ);let kJ=new zK;{let D=[],P=[],Q=[],_=[];for(let m=0;m<=3;m++){let k=m/3,x=0.012*(1-k*0.92),I=k*k*0.18;D.push(-x,k,I,x,k,I),P.push(0,0.6,0.8,0,0.6,0.8);let v=0.45+0.55*k;if(_.push(v,v,v,v,v,v),m<3){let p=m*2;Q.push(p,p+1,p+2,p+1,p+3,p+2)}}kJ.setAttribute("position",new dK(D,3)),kJ.setAttribute("normal",new dK(P,3)),kJ.setAttribute("color",new dK(_,3)),kJ.setIndex(Q)}let SJ=$J($K(new WJ({color:16777215,vertexColors:!0,roughness:0.75,side:uJ}),V,{wind:!0,windBend:3.2,snow:!1,wet:!0,foliage:!0,translucency:0.5})),r=2200,OJ=new xK(kJ,SJ,r);OJ.name="grass",OJ.castShadow=!1,OJ.receiveShadow=!0,OJ.frustumCulled=!1;let EJ=[];{let q=new ZK,N=new bK,D=new B,P=new B,Q=new KJ;for(let _=0;_<r;_++){let m=_<r*0.8,k=m?LJ.lerp(g[0]-0.5,g[1]+0.5,$()):S+($()-0.5)*9,x=m?LJ.lerp(0.15,R[1]+0.6,Math.pow($(),0.8)):0.2+$()*6,I=0.5+0.5*IK(k*2.2,x*2.2),v=(0.07+$()*0.16)*(0.6+I*0.6);EJ.push([k,x,$()*Math.PI*2,v]),Q.setHSL(0.2+$()*0.07,0.45+$()*0.2,0.2+$()*0.12),OJ.setColorAt(_,Q),j(k,x,0,P),N.setFromAxisAngle(M,EJ[_][2]),D.set(1,v,1),q.compose(P,N,D),OJ.setMatrixAt(_,q)}}U.add(OJ);let yJ=1;function UK(q){if(Math.abs(q-yJ)<0.01)return;yJ=q;let N=new ZK,D=new bK,P=new B,Q=new B;for(let _=0;_<r;_++){let[m,k,x,I]=EJ[_];j(m,k,0,Q),D.setFromAxisAngle(M,x),P.set(1,Math.max(0.01,I*q),1),N.compose(Q,D,P),OJ.setMatrixAt(_,N)}OJ.instanceMatrix.needsUpdate=!0}let JK=$J($K(new WJ({color:2906664,roughness:0.82,vertexColors:!0,flatShading:!1}),V,{wind:!0,windBend:0.6,flutter:!0,snow:!0,snowThreshold:0.42,wet:!0,foliage:!0,translucency:0.55}));function gJ(q=1){let N=[],D=4+Math.floor($()*3);for(let _=0;_<D;_++){let m=(0.22+$()*0.16)*q,k=new z7(m,2),x=k.attributes.position;for(let I=0;I<x.count;I++){let v=x.getX(I),p=x.getY(I),UJ=x.getZ(I),PJ=1+0.18*Math.sin(v*23+p*17)*Math.sin(UJ*19-p*11)+0.08*Math.sin(v*61+UJ*47);x.setXYZ(I,v*PJ,p*PJ,UJ*PJ)}k.computeVertexNormals(),k.translate(($()-0.5)*0.45*q,m*0.8+$()*0.12*q,($()-0.5)*0.35*q),B7(k,0,0.7*q,0.5),N.push(k)}let P=X7(N);N.forEach((_)=>_.dispose());let Q=new t(P,JK);return Q.castShadow=!0,Q.receiveShadow=!0,Q}let fJ=[];for(let[q,N,D]of[[f-0.95,Math.max(R[0],1.1),1],[f+1.15,R[0]+0.9,0.85],[S+2.6,2.6,1.2]]){let P=gJ(D);j(q,N,0,P.position),P.rotation.y=$()*Math.PI*2,P.name="bush",U.add(P),fJ.push(P)}let OK=new DK(0.034,0.006,0.022,5,1,!0);OK.translate(0,0.011,0);let wJ=$J($K(new WJ({color:16446446,roughness:0.55,side:uJ,emissive:0}),V,{wind:!0,windBend:2,snow:!1,wet:!0,foliage:!0,translucency:0.8})),s=new xK(OK,wJ,14);s.name="christmasRoses";{let q=new ZK,N=new bK,D=new B,P=new L7,Q=new KJ;for(let _=0;_<14;_++){let m=fJ[_%2],k=$()*Math.PI*2;D.copy(m.position).addScaledVector(A,Math.cos(k)*(0.35+$()*0.2)).addScaledVector(Y,Math.sin(k)*(0.3+$()*0.2)),D.y=z+0.06+$()*0.08,P.set(($()-0.5)*0.8,$()*6.28,($()-0.5)*0.8),N.setFromEuler(P),q.compose(D,N,new B(1,1,1).multiplyScalar(0.8+$()*0.5)),s.setMatrixAt(_,q),s.setColorAt(_,Q.setHSL(0.95,0.5,_%4===0?0.82:0.96))}}s.castShadow=!1,s.receiveShadow=!0,U.add(s);let h=new cJ;h.name="snowman";let zJ=$J($K(new WJ({color:15922683,roughness:0.7}),V,{snow:!0,snowThreshold:-2,wet:!1,glint:!0})),qJ=$J(new WJ({color:1315860,roughness:0.6})),hJ=$J(new WJ({color:15233054,roughness:0.55})),iJ=$J(new WJ({color:4862498,roughness:0.9})),MJ=$J(new eK({color:13119546,roughness:0.9,sheen:1,sheenRoughness:0.6,sheenColor:new KJ(16746632)})),XJ=$J(new WJ({color:12106946,metalness:1,roughness:0.28}));{let q=c+0.22,N=LJ.clamp(q+0.15,0.8,1.6),D=N*0.21,P=N*0.155,Q=N*0.115,_=D*0.85,m=_+D*0.75+P*0.8,k=m+P*0.75+Q*0.85,x=(F,b)=>{let d=new FK(F,28,20),JJ=d.attributes.position;for(let _J=0;_J<JJ.count;_J++){let dJ=JJ.getX(_J),_K=JJ.getY(_J),BK=JJ.getZ(_J),AK=1+0.025*Math.sin(dJ*40+_K*33)*Math.sin(BK*37);JJ.setXYZ(_J,dJ*AK,_K*AK*0.96,BK*AK)}d.computeVertexNormals();let NJ=new t(d,zJ);return NJ.position.y=b,NJ.castShadow=!0,NJ.receiveShadow=!0,h.add(NJ),NJ};x(D,_),x(P,m);let I=x(Q,k),v=(F,b,d)=>{let JJ=new t(new FK(d,10,8),qJ);JJ.position.set(F*Q,k+b*Q,Math.sqrt(Math.max(0,1-F*F-b*b))*Q*0.98),h.add(JJ)};v(-0.35,0.25,Q*0.12),v(0.35,0.25,Q*0.12);for(let F=0;F<5;F++){let b=(F-2)/2;v(b*0.45,-0.3-0.12*(1-b*b),Q*0.06)}let p=new t(new cK(Q*0.13,Q*1.3,12),hJ);p.rotation.x=Math.PI/2-0.25,p.position.set(0,k-Q*0.02,Q*1.45),p.castShadow=!0,h.add(p);for(let F=0;F<3;F++){let b=new t(new FK(P*0.07,8,6),qJ),d=0.35-F*0.32;b.position.set(0,m+Math.sin(d)*P,Math.cos(d)*P*0.99),h.add(b)}let UJ=(F,b)=>{let d=new DK(0.008,0.012,P*2.6,6);d.translate(0,P*1.3,0);let JJ=new t(d,iJ);JJ.position.set(F*P*0.85,m+P*0.2,0),JJ.rotation.z=-F*(Math.PI/2-b),JJ.castShadow=!0;let NJ=new t(new DK(0.004,0.007,P*0.7,5),iJ);return NJ.position.set(0,P*2.2,0),NJ.rotation.z=F*0.7,JJ.add(NJ),h.add(JJ),JJ};UJ(-1,0.35);let PJ=UJ(1,1.1);h.userData.waving=PJ;let J=new t(new oK(Q*0.95,Q*0.22,10,28),MJ);J.rotation.x=Math.PI/2,J.position.y=k-Q*0.8,J.castShadow=!0,h.add(J);let H=new t(new bJ(Q*0.35,Q*1.2,Q*0.12),MJ);H.position.set(Q*0.5,k-Q*1.4,Q*0.85),H.rotation.z=0.25,h.add(H);let y=new cJ,o=new DK(Q*0.85,Q*0.78,Q*0.9,24,1,!0),n=new t(o,XJ);n.position.y=Q*0.45,y.add(n);let a=new t(new yK(Q*0.85,24),XJ);a.rotation.x=-Math.PI/2,a.position.y=Q*0.9,y.add(a);for(let F of[-1,1]){let b=new t(new oK(Q*0.16,Q*0.04,6,12,Math.PI),XJ);b.position.set(F*Q*0.85,Q*0.6,0),b.rotation.set(0,Math.PI/2,F*Math.PI/2),y.add(b)}XJ.side=uJ,y.position.set(Q*0.1,k+Q*0.72,0),y.rotation.z=-0.22,y.rotation.x=-0.12,y.traverse((F)=>{if(F.isMesh)F.castShadow=!0}),h.add(y),h.userData.head=I}j(f,e,0,h.position),h.rotation.y=Math.atan2(E.x,E.z)+0.15,U.add(h);let AJ=new cJ;AJ.name="firTree";let vJ=$J($K(new WJ({color:2049060,roughness:0.85,vertexColors:!0}),V,{wind:!0,windBend:0.22,snow:!0,snowThreshold:0.25,wet:!0,foliage:!0,translucency:0.3})),CJ=$J(new WJ({color:4008476,roughness:0.95}));{let q=[],N=5;for(let _=0;_<5;_++){let m=_/4,k=LJ.lerp(1.15,0.32,m),x=LJ.lerp(1.2,0.8,m),I=new cK(k,x,11,2,!0),v=I.attributes.position;for(let p=0;p<v.count;p++){let UJ=v.getX(p),PJ=v.getY(p),J=v.getZ(p);if(Math.hypot(UJ,J)>0.001){let y=1+0.14*Math.sin(Math.atan2(J,UJ)*11+_);v.setX(p,UJ*y),v.setZ(p,J*y)}if(PJ<-x*0.45)v.setY(p,PJ-0.06*Math.sin(Math.atan2(J,UJ)*11+_)-0.05)}I.computeVertexNormals(),I.translate(0,0.5+_*0.52+x/2,0),B7(I,0.4+_*0.52,0.5+_*0.52+x,0.55),q.push(I)}let D=X7(q);q.forEach((_)=>_.dispose());let P=new t(D,vJ);P.castShadow=!0,P.receiveShadow=!0,AJ.add(P);let Q=new t(new DK(0.07,0.12,0.9,8),CJ);Q.position.y=0.45,Q.castShadow=!0,AJ.add(Q)}let YJ=46,jJ=new xJ({color:16777215,toneMapped:!1}),RJ=new xK(new FK(0.028,8,6),jJ,YJ);RJ.name="fairyLights";{let q=new ZK,N=new B,D=new KJ,P=[16765562,16738906,8048895,16771504,10354570];for(let Q=0;Q<YJ;Q++){let _=Q/YJ,m=0.65+_*2.4,k=LJ.lerp(1.12,0.12,_)*0.92,x=_*Math.PI*2*5.5;N.set(Math.cos(x)*k,m,Math.sin(x)*k),q.makeTranslation(N.x,N.y,N.z),RJ.setMatrixAt(Q,q),RJ.setColorAt(Q,D.set(P[Q%P.length]))}}RJ.castShadow=!1,AJ.add(RJ),j(S+2.4,Math.max(3.2,R[1]+1.2),0,AJ.position),AJ.scale.setScalar(1.1),U.add(AJ);let VJ=$J($K(new WJ({color:15855076,roughness:0.6}),V,{snow:!0,snowThreshold:0.5,wet:!0})),DJ=70,sJ=new bJ(0.075,0.85,0.022);sJ.translate(0,0.425,0);{let q=sJ.attributes.position;for(let N=0;N<q.count;N++)if(q.getY(N)>0.8)q.setY(N,Math.abs(q.getX(N))<0.01?0.9:0.84+(0.0375-Math.abs(q.getX(N)))*1.2);sJ.computeVertexNormals()}let FJ=new xK(sJ,VJ,DJ);FJ.name="fence";let aJ=Math.max(4.2,R[1]+2);{let q=new ZK,N=new bK().setFromAxisAngle(M,X),D=new B;for(let P=0;P<DJ;P++){let Q=S+(P-DJ/2)*0.16;j(Q,aJ+Math.sin(Q*0.4)*0.05,-0.02+IK(Q,1)*0.02,D),q.compose(D,N,new B(1,0.95+0.1*Math.abs(IK(Q*3,2)),1)),FJ.setMatrixAt(P,q)}}FJ.castShadow=!0,FJ.receiveShadow=!0,U.add(FJ);for(let q of[0.25,0.62]){let N=new t(new bJ(DJ*0.16,0.06,0.03),VJ);j(S,aJ+0.03,q,N.position),N.rotation.y=X,N.castShadow=!0,N.receiveShadow=!0,U.add(N)}let mJ=$J($K(new WJ({color:4743226,roughness:0.95,flatShading:!0}),V,{snow:!0,snowThreshold:0.2,wet:!1})),QK={uHaze:{value:new KJ(0.6,0.68,0.8)},uHazeDensity:{value:0.011}};{let q=mJ.onBeforeCompile;mJ.onBeforeCompile=(D)=>{q(D),D.uniforms.uHaze=QK.uHaze,D.uniforms.uHazeDensity=QK.uHazeDensity,D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uHaze;
uniform float uHazeDensity;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          float hd = length( vExtWorldPos - cameraPosition );
          float hf = 1.0 - exp( -hd * uHazeDensity );
          gl_FragColor.rgb = mix( gl_FragColor.rgb, uHaze, hf );`)};let N=mJ.customProgramCacheKey();mJ.customProgramCacheKey=()=>N+":haze"}let KK=new cJ;KK.name="hills";for(let q=0;q<5;q++){let N=new FK(1,18,8,0,Math.PI*2,0,Math.PI/2),D=N.attributes.position;for(let _=0;_<D.count;_++){let m=D.getX(_),k=D.getY(_),x=D.getZ(_);D.setY(_,k*(1+0.15*Math.sin(m*5+x*3)))}N.computeVertexNormals();let P=new t(N,mJ),Q=40+$()*40;P.scale.set(Q,10+$()*14,Q*0.7),j(S+(q-2)*55+($()-0.5)*20,90+$()*70,-3,P.position),P.receiveShadow=!1,P.castShadow=!1,KK.add(P)}U.add(KK);let GJ=new cJ;GJ.name="sillSnow";{let q=L.sill??u.y-L.height/2,N=L.width-0.02,D=G/2+0.1,P=new H7(0.05,N-0.1,6,16);P.rotateZ(Math.PI/2);let Q=P.attributes.position;for(let I=0;I<Q.count;I++){let v=Q.getX(I),p=Q.getY(I),UJ=Q.getZ(I),PJ=1+0.25*Math.sin(v*13)*Math.sin(v*5.3+1);Q.setXYZ(I,v,Math.max(-0.01,p*0.75*PJ),UJ*(D/0.1))}P.computeVertexNormals();let _=new t(P,zJ),m=u.clone().addScaledVector(Y,0.03+D/2);_.position.set(m.x,q+0.004,m.z),_.quaternion.setFromUnitVectors(new B(1,0,0),A),_.castShadow=!0,_.receiveShadow=!0,GJ.add(_);let k=$J(new eK({color:14676735,roughness:0.08,metalness:0,transparent:!0,opacity:0.75,clearcoat:1,clearcoatRoughness:0.05,ior:1.31})),x=q+L.height;for(let I=0;I<7;I++){let v=0.05+$()*0.13,p=new t(new cK(0.012+$()*0.01,v,7),k);p.rotation.x=Math.PI;let UJ=(I/6-0.5)*(L.width-0.12)+($()-0.5)*0.05,PJ=u.clone().addScaledVector(A,UJ).addScaledVector(Y,G/2-0.02);p.position.set(PJ.x,x-v/2,PJ.z),GJ.add(p)}}U.add(GJ);let lJ={snowman:h,sill:GJ},NK=0;function tJ(q,{snow:N,nightFactor:D,quality:P}){if(NK+=q,h.visible=N>0.35,GJ.visible=N>0.2,GJ.children.forEach((_,m)=>{if(m>0)_.visible=N>0.5}),UK(LJ.lerp(1,0.45,N)),OJ.count=Math.max(0,Math.floor(r*(P?P.grassDensity:1))),h.userData.waving)h.userData.waving.rotation.x=Math.sin(NK*2.2)*0.25;let Q=0.4+40*D*(0.85+0.15*Math.sin(NK*3));jJ.color.setScalar(Q)}function IJ(q){QK.uHaze.value.copy(q)}function PK(q){i.forEach(q),q(jJ)}function fK(q){if(q)h.visible=!0,GJ.visible=!0,GJ.children.forEach((N)=>N.visible=!0)}function iK(){Z.remove(U),U.traverse((q)=>{if(q.geometry)q.geometry.dispose()}),i.forEach((q)=>q.dispose()),jJ.dispose()}return{group:U,update:tJ,setHaze:IJ,forEachMaterial:PK,precompileVisible:fK,dispose:iK,hero:{a:f,b:e,y:c},strip:{a:g,b:R},P:j,right:A,out:Y,origin:l,weatherObjs:lJ}}var a7=`
uniform float uTime;
uniform vec3 uOrigin;
uniform vec3 uRight;
uniform vec3 uOut;
uniform vec3 uBoxMin;   // (a, b, y)
uniform vec3 uBoxSize;
uniform vec2 uWind;     // world xz
uniform float uPx;
uniform float uAmount;
attribute vec4 aSeed;   // x,y,z: base position in box [0,1], w: random
varying float vAlpha;
void main() {
  float speed = 0.45 + aSeed.w * 0.45;
  vec3 l = aSeed.xyz * uBoxSize;
  l.z -= uTime * speed;
  // sway (flakes tumble) + wind drift (projected onto box axes)
  float sw = sin( uTime * ( 0.8 + aSeed.w ) + aSeed.x * 31.0 ) * 0.18 + sin( uTime * 2.1 + aSeed.y * 17.0 ) * 0.05;
  vec2 windL = vec2( dot( vec3( uWind.x, 0.0, uWind.y ), uRight ), dot( vec3( uWind.x, 0.0, uWind.y ), uOut ) );
  l.x += sw + windL.x * uTime * 0.6;
  l.y += cos( uTime * ( 0.7 + aSeed.w ) + aSeed.z * 23.0 ) * 0.12 + windL.y * uTime * 0.6;
  l = mod( l, uBoxSize ) + uBoxMin;
  vec3 wp = uOrigin + uRight * l.x + uOut * l.y + vec3( 0.0, l.z, 0.0 );
  vec4 mv = viewMatrix * vec4( wp, 1.0 );
  gl_Position = projectionMatrix * mv;
  float size = 0.010 + aSeed.w * 0.014;
  gl_PointSize = max( 1.0, uPx * size / -mv.z );
  vAlpha = smoothstep( 0.0, 0.3, l.z - uBoxMin.z );
}`,t7=`
uniform vec3 uColor;
varying float vAlpha;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float a = smoothstep( 0.5, 0.15, length( d ) ) * vAlpha;
  if ( a < 0.01 ) discard;
  gl_FragColor = vec4( uColor, a * 0.9 );
}`,n7=`
uniform float uTime;
uniform vec3 uOrigin;
uniform vec3 uRight;
uniform vec3 uOut;
uniform vec3 uBoxMin;
uniform vec3 uBoxSize;
uniform vec2 uWind;
uniform float uAmount;
attribute vec4 aSeed;
varying float vAlpha;
varying vec2 vUv;
void main() {
  float speed = 6.5 + aSeed.w * 2.5;
  vec3 l = aSeed.xyz * uBoxSize;
  l.z -= uTime * speed;
  vec2 windL = vec2( dot( vec3( uWind.x, 0.0, uWind.y ), uRight ), dot( vec3( uWind.x, 0.0, uWind.y ), uOut ) );
  l.xy += windL * uTime * 2.0;
  l = mod( l, uBoxSize ) + uBoxMin;
  vec3 c = uOrigin + uRight * l.x + uOut * l.y + vec3( 0.0, l.z, 0.0 );
  vec3 vel = normalize( vec3( uWind.x * 2.0, -speed, uWind.y * 2.0 ) );
  vec3 toCam = normalize( cameraPosition - c );
  vec3 side = normalize( cross( vel, toCam ) );
  float len = speed * 0.022;
  vec3 wp = c + side * ( uv.x - 0.5 ) * 0.007 + vel * ( uv.y - 0.5 ) * len;
  gl_Position = projectionMatrix * viewMatrix * vec4( wp, 1.0 );
  vAlpha = 1.0;
  vUv = uv;
}`,r7=`
uniform vec3 uColor;
varying float vAlpha;
varying vec2 vUv;
void main() {
  float a = ( 1.0 - abs( vUv.x - 0.5 ) * 2.0 ) * smoothstep( 0.0, 0.4, vUv.y ) * smoothstep( 1.0, 0.7, vUv.y ) * vAlpha;
  if ( a < 0.01 ) discard;
  gl_FragColor = vec4( uColor, a * 0.35 );
}`;function W7({scene:Z,garden:K,roomInfo:L}){let{origin:O,right:V,out:w}=K,$=K.hero.a,U=new B(Math.min(K.strip.a[0],$-3)-1,0.12,-0.1),E=new B(Math.max(K.strip.a[1],$+3)+1-U.x,5.5,(L.height||2.8)+1.6),Y=()=>({uTime:{value:0},uOrigin:{value:O.clone()},uRight:{value:V.clone()},uOut:{value:w.clone()},uBoxMin:{value:U},uBoxSize:{value:E},uWind:{value:new VK},uAmount:{value:0},uColor:{value:new KJ(1,1,1)}}),M=2600,A=new zK,G=new Float32Array(10400);for(let QJ=0;QJ<10400;QJ++)G[QJ]=Math.random();A.setAttribute("position",new pJ(new Float32Array(7800),3)),A.setAttribute("aSeed",new pJ(G,4));let u=Object.assign(Y(),{uPx:{value:1000}}),z=new rJ({vertexShader:a7,fragmentShader:t7,uniforms:u,transparent:!0,depthWrite:!1,toneMapped:!1}),C=new lK(A,z);C.name="snowfall",C.frustumCulled=!1,C.renderOrder=10,C.userData.noCapture=!0;let l=new MK;C.onBeforeRender=(QJ,HJ,T)=>{QJ.getCurrentViewport(l),u.uPx.value=T.isPerspectiveCamera?l.w/(2*Math.tan(LJ.degToRad(T.fov)/2)):l.w},Z.add(C);let j=1800,X=new oJ(1,1);X.translate(0.5,0.5,0);let f=new G7;f.index=X.index,f.setAttribute("position",X.attributes.position),f.setAttribute("uv",X.attributes.uv);let e=new Float32Array(j*4);for(let QJ=0;QJ<j*4;QJ++)e[QJ]=Math.random();f.setAttribute("aSeed",new F7(e,4)),f.instanceCount=j;let c=Y(),g=new rJ({vertexShader:n7,fragmentShader:r7,uniforms:c,transparent:!0,depthWrite:!1,toneMapped:!1,side:uJ}),R=new t(f,g);R.name="rainfall",R.frustumCulled=!1,R.renderOrder=10,R.userData.noCapture=!0,Z.add(R);let S=0;function W(QJ,{snowAmount:HJ,rainAmount:T,wind:BJ,lightColor:kJ,density:SJ=1}){S+=QJ;for(let r of[u,c])r.uTime.value=S,r.uWind.value.copy(BJ);u.uAmount.value=HJ*SJ,c.uAmount.value=T*SJ,u.uColor.value.copy(kJ),c.uColor.value.copy(kJ).multiplyScalar(0.9),C.visible=HJ>0.01,R.visible=T>0.01,A.setDrawRange(0,Math.ceil(2600*Math.min(1,HJ*SJ))),f.instanceCount=Math.ceil(j*Math.min(1,T*SJ))}function i(){C.visible=!0,R.visible=!0,f.instanceCount=Math.max(1,f.instanceCount)}function $J(){Z.remove(C,R),A.dispose(),z.dispose(),f.dispose(),X.dispose(),g.dispose()}return{snow:C,rain:R,update:W,precompileVisible:i,dispose:$J}}var J7=Math.PI/180,GK=(Z,K,L)=>{let O=Math.min(1,Math.max(0,(L-Z)/(K-Z)));return O*O*(3-2*O)},eJ=LJ.lerp,K7={clear:{snowfall:0,rain:0,snowCover:0,wet:0,overcast:0,turbidity:2.4,clouds:0.25,sun:1,wind:0.22},snow:{snowfall:1,rain:0,snowCover:1,wet:0,overcast:0.28,turbidity:4,clouds:0.5,sun:0.82,wind:0.3},rain:{snowfall:0,rain:1,snowCover:0,wet:1,overcast:0.82,turbidity:9,clouds:0.9,sun:0.22,wind:0.55}};function z8({renderer:Z,scene:K,camera:L,windowInfo:O,roomInfo:V,options:w={}}){let $=Object.assign({sunrise:7,sunset:17,maxElevation:27,startHours:10,timeSpeed:0.02,weather:"snow",sunScale:1,shadowProxies:!1,envSize:256},w);if(typeof w.timeOfDay==="number")$.startHours=w.timeOfDay;let U=(J)=>{return J=+J||0,J>0.25?J/600:J},E={sunny:"clear",sun:"clear",vedro:"clear",snijeg:"snow",snowy:"snow",kisa:"rain","kiša":"rain",rainy:"rain"},Y=(J)=>K7[J]?J:E[J]||null;V=Object.assign({floorY:0,height:2.8},V);let M=new B(O.normal.x,O.normal.y,O.normal.z).normalize(),A=M.clone().negate(),G=new B(0,1,0),u=new B().crossVectors(A,G).normalize(),z=new B((V.minX+V.maxX)/2,(V.floorY||0)+1.3,(V.minZ+V.maxZ)/2),C=$.startHours,l=U($.timeSpeed),j=0,X=WK.quality,f=null,e=0,c=new Set,g={hours:-99,night:-1},R=Y($.weather)||"snow",S=Object.assign({},K7[R]),W=new R7(16777215,3);W.name="sun",W.castShadow=!0,W.shadow.mapSize.set(2048,2048),W.shadow.bias=-0.0003,W.shadow.normalBias=0.025,W.shadow.radius=3,K.add(W),K.add(W.target);let i=new TK;i.name="roomBounceProbe",i.intensity=0,K.add(i);let $J=_7(),QJ=hK(),HJ=mK(QJ);K.add(HJ);let T=QJ.uniforms;T.mieCoefficient.value=0.005,T.mieDirectionalG.value=0.8,T.rayleigh.value=1.3,T.showSunDisc.value=0,T.cloudScale.value=0.00022,T.cloudSpeed.value=0.00003,T.cloudDensity.value=0.5,T.cloudElevation.value=0.55;let BJ=new S7(Z),kJ=$.envSize,SJ=new $7;SJ.add(mK(hK(T)));let r={walls:new xJ({color:8947848,side:qK}),floor:new xJ({color:5592405,side:uJ}),ceiling:new xJ({color:10066329,side:uJ}),patch:new xJ({color:0}),lamp:new xJ({color:0}),counter:new xJ({color:4473924})},OJ=new cJ;SJ.add(OJ);{let{minX:J,maxX:H,minZ:y,maxZ:o,height:n}=V,a=V.floorY||0,F=H-J,b=o-y,d=(ZJ,XK,TJ,jK,LK,HK=0,YK=0)=>{let nJ=new t(ZJ,XK);return nJ.position.set(TJ,jK,LK),nJ.rotation.set(HK,YK,0),OJ.add(nJ),nJ};d(new oJ(F,b),r.floor,(J+H)/2,a,(y+o)/2,-Math.PI/2),d(new oJ(F,b),r.ceiling,(J+H)/2,a+n,(y+o)/2,Math.PI/2);let JJ=r.walls,NJ=(ZJ,XK,TJ,jK)=>d(new oJ(ZJ,n),JJ,XK,a+n/2,TJ,0,jK),_J=new B(O.center.x,O.center.y,O.center.z),dJ=[{nrm:new B(0,0,1),len:F,x:(J+H)/2,z:y,ry:0},{nrm:new B(0,0,-1),len:F,x:(J+H)/2,z:o,ry:Math.PI},{nrm:new B(1,0,0),len:b,x:J,z:(y+o)/2,ry:Math.PI/2},{nrm:new B(-1,0,0),len:b,x:H,z:(y+o)/2,ry:-Math.PI/2}],_K=0,BK=-2;dJ.forEach((ZJ,XK)=>{let TJ=ZJ.nrm.dot(M);if(TJ>BK)BK=TJ,_K=XK}),dJ.forEach((ZJ,XK)=>{if(XK!==_K){NJ(ZJ.len,ZJ.x,ZJ.z,ZJ.ry);return}let TJ=new j7;TJ.moveTo(-ZJ.len/2,0),TJ.lineTo(ZJ.len/2,0),TJ.lineTo(ZJ.len/2,n),TJ.lineTo(-ZJ.len/2,n),TJ.lineTo(-ZJ.len/2,0);let jK=new B(Math.cos(ZJ.ry),0,-Math.sin(ZJ.ry)),LK=_J.clone().sub(new B(ZJ.x,0,ZJ.z)).dot(jK),HK=_J.y-a,YK=new A7,nJ=O.width/2,EK=O.height/2;YK.moveTo(LK-nJ,HK-EK),YK.lineTo(LK-nJ,HK+EK),YK.lineTo(LK+nJ,HK+EK),YK.lineTo(LK+nJ,HK-EK),YK.lineTo(LK-nJ,HK-EK),TJ.holes.push(YK);let I7=d(new E7(TJ),new xJ({color:8947848,side:uJ}),ZJ.x,a,ZJ.z,0,ZJ.ry);r.windowWall=I7.material}),d(new bJ(F*0.9,0.9,0.62),r.counter,(J+H)/2,a+0.45,y+0.31);let AK=d(new yK(0.35,20),r.lamp,z.x,a+n-0.02,z.z,Math.PI/2);AK.material.side=uJ}let EJ=new t(new oJ(1,1),r.patch);EJ.rotation.x=-Math.PI/2,OJ.add(EJ);let yJ=new $7;yJ.add(mK(hK(T)));let UK=new xJ({color:8947848,side:uJ}),JK=new t(new yK(200,32),UK);JK.rotation.x=-Math.PI/2,JK.position.y=-0.5,yJ.add(JK);let gJ=null,fJ=null,OK=16,wJ=null,s=null,h=new WJ({color:14208962,roughness:0.9});function zJ(J){if(wJ)wJ.dispose();wJ=new k7(J,{type:RK,generateMipmaps:!1,minFilter:vK,magFilter:vK}),s=new T7(0.05,80,wJ),s.position.copy(z),s.coordinateSystem=Z.coordinateSystem,s.updateCoordinateSystem(),s.updateMatrixWorld(!0),OK=J}zJ(16);let qJ=-1,hJ=!1,iJ=1;if($.shadowProxies)P7({scene:K,roomInfo:V,windowInfo:O});let MJ=N7({scene:K,windowInfo:O,roomInfo:V});fJ=BJ.fromScene(yJ,0.02,0.1,1000,{size:64});let XJ=D7({scene:K,camera:L,windowInfo:O,roomInfo:V,uniforms:$J,exteriorEnv:fJ.texture}),AJ=W7({scene:K,garden:XJ,roomInfo:V}),vJ=new B,CJ=new B,YJ=new B,jJ=new KJ,RJ=new KJ,VJ=new KJ;Q7(4100,RJ),RJ.multiply(new KJ(0.62,0.8,1.25));let DJ=0,sJ=0,FJ=0,aJ=0;function mJ(J,H,y){let o=J*J7,n=H*J7;return y.copy(A).multiplyScalar(Math.cos(o)*Math.cos(n)).addScaledVector(u,Math.cos(o)*Math.sin(n)).addScaledVector(G,Math.sin(o)).normalize()}function QK(J){let{sunrise:H,sunset:y}=$,o=y-H,n=24-o,a;if(J>=H&&J<=y){let _J=(J-H)/o;DJ=$.maxElevation*Math.sin(Math.PI*_J),a=eJ(-68,68,_J)}else{let _J=((J-y)%24+24)%24/n;DJ=-48*Math.sin(Math.PI*_J),a=68+_J*224}mJ(DJ,a,vJ);let F=((J-y)%24+24)%24/n;sJ=40*Math.sin(Math.PI*F)-6,mJ(Math.max(sJ,-10),eJ(-55,55,F),CJ);let b=Math.max(DJ,-5.9),d=1/(Math.sin(Math.max(b,0)*J7)+0.50572*Math.pow(b+6.07995,-1.6364));FJ=26*Math.pow(0.7,Math.pow(d,0.678))*GK(-1.5,3,DJ)*$.sunScale;let NJ=1850+3900*Math.pow(GK(-1.5,38,DJ),0.75);Q7(NJ,jJ),aJ=0.55*GK(0,12,sJ),j=1-GK(-7,3,DJ)}let KK=[];{let{minX:J,maxX:H,minZ:y,maxZ:o,height:n}=V,a=V.floorY||0;for(let b of[J-0.3,H+0.3])for(let d of[a-0.1,a+n+0.2])for(let JJ of[y-0.3,o+0.3])KK.push(new B(b,d,JJ));let F=XJ;for(let b of[F.strip.a[0]-1,F.strip.a[1]+1])for(let d of[0,F.strip.b[1]+1.2])for(let JJ of[0,2.2])KK.push(F.P(b,d,JJ))}let GJ=new C7,lJ=new B;function NK(J){W.position.copy(z).addScaledVector(J,30),W.target.position.copy(z),W.updateMatrixWorld(!0),W.target.updateMatrixWorld(!0),GJ.position.copy(W.position),GJ.lookAt(z),GJ.updateMatrixWorld(!0);let H=GJ.matrixWorldInverse,y=1/0,o=-1/0,n=1/0,a=-1/0,F=1/0,b=-1/0;for(let JJ of KK)lJ.copy(JJ).applyMatrix4(H),y=Math.min(y,lJ.x),o=Math.max(o,lJ.x),n=Math.min(n,lJ.y),a=Math.max(a,lJ.y),F=Math.min(F,lJ.z),b=Math.max(b,lJ.z);let d=W.shadow.camera;d.left=y-0.2,d.right=o+0.2,d.bottom=n-0.2,d.top=a+0.2,d.near=Math.max(0.1,-b-1),d.far=-F+1,d.updateProjectionMatrix()}let tJ={hours:-99,weather:"",night:-1},IJ=0,PK=new KJ,fK=new KJ;function iK(){let J=1-j,H=(0.25+0.75*J)*eJ(1,0.6,S.overcast),y=FJ*Math.max(0,vJ.y)*0.55/Math.PI,o=0.22*J*H+y*0.22,n=j,a=o+0.25*n;if(PK.setRGB(1,0.93,0.84).multiplyScalar(a),r.walls.color.copy(PK),r.windowWall)r.windowWall.color.copy(PK);r.ceiling.color.setRGB(1,0.95,0.88).multiplyScalar(a*0.8+0.05*n),r.floor.color.setRGB(0.55,0.42,0.3).multiplyScalar(a*1.1),r.counter.color.setRGB(0.6,0.6,0.6).multiplyScalar(a),r.lamp.color.setRGB(1,0.78,0.5).multiplyScalar(30*n+0.2);let F=vJ.clone().negate();if(F.y<-0.05&&F.dot(M)>0.05&&FJ>0){let JJ=new B(O.center.x,O.center.y,O.center.z),NJ=(JJ.y-(V.floorY||0))/-F.y,_J=JJ.addScaledVector(F,NJ);EJ.position.set(_J.x,(V.floorY||0)+0.01,_J.z),EJ.scale.set(O.width,O.height/Math.max(0.2,-F.y),1),EJ.rotation.z=Math.atan2(F.x,F.z),r.patch.color.copy(jJ).multiplyScalar(y*1*eJ(1,0.3,S.overcast)),EJ.visible=!0}else EJ.visible=!1;let b=eJ(0.18,0.85,S.snowCover),d=FJ*Math.max(0,vJ.y)*S.sun+0.6*H+aJ*Math.max(0,CJ.y)*j;UK.color.setRGB(1,1,1).lerp(new KJ(0.35,0.42,0.25),1-S.snowCover).multiplyScalar(b*d/Math.PI),T.uGround.value.copy(UK.color)}function q(){iK();let J=gJ;if(gJ=BJ.fromScene(SJ,0.015,0.05,1000,{size:kJ,position:z}),K.environment=gJ.texture,J)J.dispose()}function N(){let J=fJ;if(fJ=BJ.fromScene(yJ,0.02,0.1,1000,{size:64}),XJ.forEachMaterial((H)=>{if(H.envMap!==void 0&&H.envMap!==null)H.envMap=fJ.texture}),J)J.dispose()}let D=[],P=[];function Q(){K.traverse((J)=>{if(!J.visible)return;if(J.userData.noCapture||J.isPoints||J.isLine){J.visible=!1,D.push(J);return}if(J.isMesh&&J.material&&!Array.isArray(J.material)&&J.material.colorWrite===!1)P.push([J,J.material]),J.material=h})}function _(){D.forEach((J)=>{J.visible=!0}),D.length=0,P.forEach(([J,H])=>{J.material=H}),P.length=0}function m(){if(qJ<0||qJ>5)return;let J=Z.getRenderTarget(),H=Z.shadowMap.autoUpdate,y=Z.shadowMap.needsUpdate;if(Z.shadowMap.autoUpdate=!1,Z.shadowMap.needsUpdate=!1,Q(),Z.setRenderTarget(wJ,qJ),Z.clear(!0,!0,!1),Z.render(K,s.children[qJ]),_(),Z.setRenderTarget(J),Z.shadowMap.autoUpdate=H,Z.shadowMap.needsUpdate=y,qJ++,qJ===6)qJ=-1,hJ=!0,aK.fromCubeRenderTarget(Z,wJ).then((o)=>{hJ=!1;let n=o.sh.coefficients,a=!0;for(let F of n)if(!isFinite(F.x)||!isFinite(F.y)||!isFinite(F.z))a=!1;if(a)i.sh.copy(o.sh),i.intensity=iJ}).catch((o)=>{hJ=!1,console.warn("light probe readback failed",o)})}let k=M7((J,H)=>{if(X=H,W.shadow.mapSize.x!==H.shadowMapSize){if(W.shadow.mapSize.set(H.shadowMapSize,H.shadowMapSize),W.shadow.map)W.shadow.map.dispose(),W.shadow.map=null}if(W.shadow.radius=H.shadowRadius,MJ.setShadowSize(H.goboShadowSize),MJ.gobo.shadow.radius=H.shadowRadius,H.probeSize&&H.probeSize!==OK&&qJ<0&&!hJ)zJ(H.probeSize)}),x=v7((J)=>{if(J==="before")XJ.precompileVisible(!0),AJ.precompileVisible();else p(0)}),I=new VK,v=new B;function p(J){QK(C);let H=K7[R],y=1-Math.exp(-J*0.8),o=1-Math.exp(-J*0.25);for(let dJ of["snowfall","rain","overcast","turbidity","clouds","sun","wind","wet"])S[dJ]+=(H[dJ]-S[dJ])*(J>0?y:1);S.snowCover+=(H.snowCover-S.snowCover)*(J>0?o:1);let n=FJ<0.02&&aJ>0;if(n)YJ.copy(CJ),VJ.copy(RJ),W.intensity=aJ*eJ(1,0.3,S.overcast);else YJ.copy(vJ),VJ.copy(jJ),W.intensity=FJ*S.sun;W.color.copy(VJ),NK(YJ.y>0.02?YJ:v.copy(YJ).setY(0.02).normalize()),T.sunPosition.value.copy(vJ),T.turbidity.value=S.turbidity,T.cloudCoverage.value=S.clouds,T.time.value=e*25,T.uTime2.value=e,T.uSkyScale.value=3.2,T.uNight.value=j,T.uMoonDir.value.copy(CJ),T.uMoonColor.value.setRGB(0.95,0.97,1).multiplyScalar(0.5),T.uOvercast.value=S.overcast;let a=(1-j)*(0.12+0.88*GK(-4,20,DJ));T.uOvercastColor.value.setRGB(0.82,0.86,0.92).multiplyScalar(1.1*a+0.004),T.uSunDiscColor.value.copy(jJ).multiplyScalar(FJ*25),T.uStars.value=1;let F=W.intensity;MJ.update(J,{sunDir:YJ,color:VJ,intensity:F,goboBoost:n?0.9:0.75,shaftStrength:(n?0.05:0.028)*(1+0.6*GK(20,5,DJ))*eJ(1,0.35,S.overcast),depthTexture:f||WK.depthTexture,steps:X?X.godRaySteps:12,motes:X?X.dustMotes:160,time:e});let b=$J;b.uTime.value=e;let d=Math.max(0,Math.sin(e*0.23)*Math.sin(e*0.071+1.3));if(I.set(u.x*0.8+A.x*0.3,u.z*0.8+A.z*0.3).normalize().multiplyScalar(S.wind),b.uWind.value.copy(I),b.uGust.value=d*1.2,b.uSnow.value=S.snowCover,b.uWet.value=S.wet,L)L.updateMatrixWorld(),b.uSunDirView.value.copy(YJ).transformDirection(L.matrixWorldInverse);b.uSunColor.value.copy(VJ).multiplyScalar(W.intensity),XJ.setHaze(fK.setRGB(0.62,0.7,0.82).multiplyScalar(a*2.2*eJ(1,0.75,S.overcast)+0.01)),XJ.update(J,{snow:S.snowCover,nightFactor:j,quality:X});let JJ=(0.35+1.8*a)*eJ(1,0.8,S.overcast);PK.copy(VJ).multiplyScalar(W.intensity*0.06).add(fK.setRGB(0.75,0.8,0.9).multiplyScalar(JJ*0.35+0.02)),AJ.update(J,{snowAmount:S.snowfall,rainAmount:S.rain,wind:I,lightColor:PK,density:X?X.weatherDensity:1}),K.environmentIntensity=0.85,iJ=1;let NJ=WK.sun;if(NJ.direction.copy(YJ),NJ.color.copy(VJ).multiplyScalar(W.intensity),NJ.intensity=n?0:W.intensity,NJ.isMoon=n,WK.nightFactor=j,WK.ambient.setRGB(1,0.94,0.86).multiplyScalar(0.06+0.12*(1-j)*eJ(1,0.6,S.overcast)+0.12*j),12-Math.abs((C-g.hours+36)%24-12)>0.02||Math.abs(j-g.night)>0.01){g.hours=C,g.night=j;let dJ={hours:C,nightFactor:j,weather:R};for(let _K of c)try{_K(dJ)}catch(BK){console.error(BK)}}}function UJ(){if((12-Math.abs((C-tJ.hours+36)%24-12)>0.2||tJ.weather!==R||Math.abs(j-tJ.night)>0.06)&&IJ===0&&qJ<0&&!hJ)tJ={hours:C,weather:R,night:j},IJ=1}function PJ(J=0.016666666666666666){if(J=Math.min(Math.max(J||0,0),0.25),e+=J,C=(C+J*l)%24,C<0)C+=24;if(p(J),UJ(),IJ===1)q(),IJ=2;else if(IJ===2)N(),IJ=3,qJ=0;else if(IJ===3){if(m(),qJ<0)IJ=0}}return p(0),q(),N(),tJ={hours:C,weather:R,night:j},IJ=3,qJ=0,{update:PJ,setTimeOfDay(J){C=(+J%24+24)%24,g.hours=-99,p(0)},getTimeOfDay(){return C},setTimeSpeed(J){l=U(J)},getTimeSpeed(){return l},get nightFactor(){return j},sun:W,lightProbe:i,gobo:MJ.gobo,garden:XJ,onChange(J){return c.add(J),J({hours:C,nightFactor:j,weather:R}),()=>c.delete(J)},setWeather(J){let H=Y(J);if(H)R=H,g.hours=-99},getWeather(){return R},setDepthTexture(J){f=J},setSunScale(J){$.sunScale=J},refresh(){tJ.hours=-99},dispose(){if(k(),x(),K.remove(W,W.target,i,HJ),MJ.dispose(),XJ.dispose(),AJ.dispose(),gJ)gJ.dispose();if(fJ)fJ.dispose();if(wJ)wJ.dispose();if(BJ.dispose(),QJ.dispose(),h.dispose(),Object.values(r).forEach((J)=>J.dispose()),W.shadow.map)W.shadow.map.dispose();if(K.environment===(gJ&&gJ.texture))K.environment=null}}}export{z8 as createEnvironment};

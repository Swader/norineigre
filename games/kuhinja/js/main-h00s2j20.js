var HZ="187";var YZ=0,NQ=1,XZ=2;var $7=1,UZ=2,C8=3,w8=0,fJ=1,Z9=2,o9=0,W7=1,EQ=2,qQ=3,FQ=4,GZ=5;var T8=100,NZ=101,EZ=102,qZ=103,FZ=104,DZ=200,OZ=201,RZ=202,MZ=203,kZ=204,LZ=205,VZ=206,BZ=207,zZ=208,IZ=209,AZ=210,_Z=211,PZ=212,CZ=213,wZ=214,TZ=0,SZ=1,jZ=2,DQ=3,yZ=4,vZ=5,fZ=6,hZ=7,bZ=0,xZ=1,gZ=2,K9=0,OQ=1,RQ=2,MQ=3,kQ=4,LQ=5,VQ=6,BQ=7;var TH=300,Z7=301,S8=302,t7=303,e7=304,pZ=1000,J6=1001,mZ=1002,S9=1003,lZ=1004;var K7=1005;var mJ=1006,Q6=1007;var j9=1008;var tJ=1009,dZ=1010,uZ=1011,H7=1012,zQ=1013,y9=1014,M9=1015,H9=1016,IQ=1017,AQ=1018,a9=1020,cZ=35902,nZ=35899,sZ=1021,iZ=1022,k9=1023,j8=1026,v9=1027,oZ=1028,_Q=1029,r9=1030,PQ=1031;var CQ=1033,$6=33776,W6=33777,Z6=33778,K6=33779,wQ=35840,TQ=35841,SQ=35842,jQ=35843,yQ=36196,vQ=37492,fQ=37496,hQ=37488,bQ=37489,H6=37490,xQ=37491,gQ=37808,pQ=37809,mQ=37810,lQ=37811,dQ=37812,uQ=37813,cQ=37814,nQ=37815,sQ=37816,iQ=37817,oQ=37818,aQ=37819,rQ=37820,tQ=37821,eQ=36492,J$=36494,Q$=36495,$$=36283,W$=36284,Y6=36285,Z$=36286;var K$=0,aZ=1,t9="",rZ="srgb",H$="srgb-linear",Y$="linear",JJ="srgb";var tZ=512,eZ=513,JK=514,X$=515,QK=516,$K=517,U$=518,G$=519;var SH=35048;var N$="300 es",E$=2000;function jH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function yH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function a8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function WK(){let J=a8("canvas");return J.style.display="block",J}var LW={},_8=null;function r8(...J){let Q="THREE."+J.shift();if(_8)_8("log",Q,...J);else console.log(Q,...J)}function ZK(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function C0(...J){J=ZK(J);let Q="THREE."+J.shift();if(_8)_8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function S0(...J){J=ZK(J);let Q="THREE."+J.shift();if(_8)_8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function c9(...J){let Q=J.join(" ");if(Q in LW)return;LW[Q]=!0,C0(...J)}function KK(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var HK={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class L9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var _J=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],VW=1234567,n8=Math.PI/180,n9=180/Math.PI;function V9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(_J[J&255]+_J[J>>8&255]+_J[J>>16&255]+_J[J>>24&255]+"-"+_J[Q&255]+_J[Q>>8&255]+"-"+_J[Q>>16&15|64]+_J[Q>>24&255]+"-"+_J[$&63|128]+_J[$>>8&255]+"-"+_J[$>>16&255]+_J[$>>24&255]+_J[W&255]+_J[W>>8&255]+_J[W>>16&255]+_J[W>>24&255]).toLowerCase()}function j0(J,Q,$){return Math.max(Q,Math.min($,J))}function q$(J,Q){return(J%Q+Q)%Q}function vH(J,Q,$,W,Z){return W+(J-Q)*(Z-W)/($-Q)}function fH(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function s8(J,Q,$){return(1-$)*J+$*Q}function hH(J,Q,$,W){return s8(J,Q,1-Math.exp(-$*W))}function bH(J,Q=1){return Q-Math.abs(q$(J,Q*2)-Q)}function xH(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function gH(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function pH(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function mH(J,Q){return J+Math.random()*(Q-J)}function lH(J){return J*(0.5-Math.random())}function dH(J){if(J!==void 0)VW=J;let Q=VW+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function uH(J){return J*n8}function cH(J){return J*n9}function nH(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function sH(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function F$(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function iH(J,Q,$,W,Z){let{cos:K,sin:H}=Math,Y=K($/2),X=H($/2),U=K((Q+W)/2),N=H((Q+W)/2),q=K((Q-W)/2),G=H((Q-W)/2),D=K((W-Q)/2),R=H((W-Q)/2);switch(Z){case"XYX":J.set(Y*N,X*q,X*G,Y*U);break;case"YZY":J.set(X*G,Y*N,X*q,Y*U);break;case"ZXZ":J.set(X*q,X*G,Y*N,Y*U);break;case"XZX":J.set(Y*N,X*R,X*D,Y*U);break;case"YXY":J.set(X*D,Y*N,X*R,Y*U);break;case"ZYZ":J.set(X*R,X*D,Y*N,Y*U);break;default:C0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function X6(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function D$(J,Q){if(Q.constructor===Float32Array)return J;let $=X6(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function O$(J,Q){if(Q.constructor===Float32Array)return J;let $=X6(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var oH={DEG2RAD:n8,RAD2DEG:n9,generateUUID:V9,clamp:j0,euclideanModulo:q$,mapLinear:vH,inverseLerp:fH,lerp:s8,damp:hH,pingpong:bH,smoothstep:xH,smootherstep:gH,randInt:pH,randFloat:mH,randFloatSpread:lH,seededRandom:dH,degToRad:uH,radToDeg:cH,isPowerOfTwo:nH,ceilPowerOfTwo:sH,floorPowerOfTwo:F$,setQuaternionFromProperEuler:iH,normalize:O$,denormalize:D$};class X0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=j0(this.x,J.x,Q.x),this.y=j0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=j0(this.x,J,Q),this.y=j0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(j0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(j0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class B9{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,H){let Y=$[W+0],X=$[W+1],U=$[W+2],N=$[W+3],q=Z[K+0],G=Z[K+1],D=Z[K+2],R=Z[K+3];if(N!==R||Y!==q||X!==G||U!==D){let I=Y*q+X*G+U*D+N*R;if(I<0)q=-q,G=-G,D=-D,R=-R,I=-I;let F=1-H;if(I<0.9995){let E=Math.acos(I),B=Math.sin(E);F=Math.sin(F*E)/B,H=Math.sin(H*E)/B,Y=Y*F+q*H,X=X*F+G*H,U=U*F+D*H,N=N*F+R*H}else{Y=Y*F+q*H,X=X*F+G*H,U=U*F+D*H,N=N*F+R*H;let E=1/Math.sqrt(Y*Y+X*X+U*U+N*N);Y*=E,X*=E,U*=E,N*=E}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let H=$[W],Y=$[W+1],X=$[W+2],U=$[W+3],N=Z[K],q=Z[K+1],G=Z[K+2],D=Z[K+3];return J[Q]=H*D+U*N+Y*G-X*q,J[Q+1]=Y*D+U*q+X*N-H*G,J[Q+2]=X*D+U*G+H*q-Y*N,J[Q+3]=U*D-H*N-Y*q-X*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(W/2),N=H(Z/2),q=Y($/2),G=Y(W/2),D=Y(Z/2);switch(K){case"XYZ":this._x=q*U*N+X*G*D,this._y=X*G*N-q*U*D,this._z=X*U*D+q*G*N,this._w=X*U*N-q*G*D;break;case"YXZ":this._x=q*U*N+X*G*D,this._y=X*G*N-q*U*D,this._z=X*U*D-q*G*N,this._w=X*U*N+q*G*D;break;case"ZXY":this._x=q*U*N-X*G*D,this._y=X*G*N+q*U*D,this._z=X*U*D+q*G*N,this._w=X*U*N-q*G*D;break;case"ZYX":this._x=q*U*N-X*G*D,this._y=X*G*N+q*U*D,this._z=X*U*D-q*G*N,this._w=X*U*N+q*G*D;break;case"YZX":this._x=q*U*N+X*G*D,this._y=X*G*N+q*U*D,this._z=X*U*D-q*G*N,this._w=X*U*N-q*G*D;break;case"XZY":this._x=q*U*N-X*G*D,this._y=X*G*N-q*U*D,this._z=X*U*D+q*G*N,this._w=X*U*N+q*G*D;break;default:C0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],N=Q[10],q=$+H+N;if(q>0){let G=0.5/Math.sqrt(q+1);this._w=0.25/G,this._x=(U-Y)*G,this._y=(Z-X)*G,this._z=(K-W)*G}else if($>H&&$>N){let G=2*Math.sqrt(1+$-H-N);this._w=(U-Y)/G,this._x=0.25*G,this._y=(W+K)/G,this._z=(Z+X)/G}else if(H>N){let G=2*Math.sqrt(1+H-$-N);this._w=(Z-X)/G,this._x=(W+K)/G,this._y=0.25*G,this._z=(Y+U)/G}else{let G=2*Math.sqrt(1+N-$-H);this._w=(K-W)/G,this._x=(Z+X)/G,this._y=(Y+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(j0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=$*U+K*H+W*X-Z*Y,this._y=W*U+K*Y+Z*H-$*X,this._z=Z*U+K*X+$*Y-W*H,this._w=K*U-$*H-W*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)$=-$,W=-W,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(BW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(BW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*W-H*$),U=2*(H*Q-Z*W),N=2*(Z*$-K*Q);return this.x=Q+Y*X+K*N-H*U,this.y=$+Y*U+H*X-Z*N,this.z=W+Y*N+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=j0(this.x,J.x,Q.x),this.y=j0(this.y,J.y,Q.y),this.z=j0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=j0(this.x,J,Q),this.y=j0(this.y,J,Q),this.z=j0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(j0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=W*Y-Z*H,this.y=Z*K-$*Y,this.z=$*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return f6.copy(this).projectOnVector(J),this.sub(f6)}reflect(J){return this.sub(f6.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(j0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var f6=new j,BW=new B9;class y0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X)}set(J,Q,$,W,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=W,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=$,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],N=$[7],q=$[2],G=$[5],D=$[8],R=W[0],I=W[3],F=W[6],E=W[1],B=W[4],z=W[7],L=W[2],A=W[5],P=W[8];return Z[0]=K*R+H*E+Y*L,Z[3]=K*I+H*B+Y*A,Z[6]=K*F+H*z+Y*P,Z[1]=X*R+U*E+N*L,Z[4]=X*I+U*B+N*A,Z[7]=X*F+U*z+N*P,Z[2]=q*R+G*E+D*L,Z[5]=q*I+G*B+D*A,Z[8]=q*F+G*z+D*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-$*Z*U+$*H*Y+W*Z*X-W*K*Y}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],N=U*K-H*X,q=H*Y-U*Z,G=X*Z-K*Y,D=Q*N+$*q+W*G;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/D;return J[0]=N*R,J[1]=(W*X-U*$)*R,J[2]=(H*$-W*K)*R,J[3]=q*R,J[4]=(U*Q-W*Y)*R,J[5]=(W*Z-H*Q)*R,J[6]=G*R,J[7]=($*Y-X*Q)*R,J[8]=(K*Q-$*Z)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set($*Y,$*X,-$*(Y*K+X*H)+K+J,-W*X,W*Y,-W*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return c9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(h6.makeScale(J,Q)),this}rotate(J){return c9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(h6.makeRotation(-J)),this}translate(J,Q){return c9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(h6.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var h6=new y0,zW=new y0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),IW=new y0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function aH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=R9(Z.r),Z.g=R9(Z.g),Z.b=R9(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=I8(Z.r),Z.g=I8(Z.g),Z.b=I8(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:zW,fromXYZ:IW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:zW,fromXYZ:IW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var u0=aH();function R9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function I8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var W8;class R${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(W8===void 0)W8=a8("canvas");W8.width=J.width,W8.height=J.height;let W=W8.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=W8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=a8("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=R9(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(R9(Q[$]/255)*255);else Q[$]=R9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return C0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var rH=0;class Y7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rH++}),this.uuid=V9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)Z.push(b6(W[K].image));else Z.push(b6(W[K]))}else Z=b6(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function b6(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return R$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return C0("Texture: Unable to serialize Texture."),{}}var tH=0,x6=new j;class VJ extends L9{constructor(J=VJ.DEFAULT_IMAGE,Q=VJ.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,H=1023,Y=1009,X=VJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:tH++}),this.uuid=V9(),this.name="",this.source=new Y7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new X0(0,0),this.repeat=new X0(1,1),this.center=new X0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new y0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(x6).x}get height(){return this.source.getSize(x6).y}get depth(){return this.source.getSize(x6).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){C0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){C0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}VJ.DEFAULT_IMAGE=null;VJ.DEFAULT_MAPPING=300;VJ.DEFAULT_ANISOTROPY=1;class HJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],N=Y[8],q=Y[1],G=Y[5],D=Y[9],R=Y[2],I=Y[6],F=Y[10];if(Math.abs(U-q)<0.01&&Math.abs(N-R)<0.01&&Math.abs(D-I)<0.01){if(Math.abs(U+q)<0.1&&Math.abs(N+R)<0.1&&Math.abs(D+I)<0.1&&Math.abs(X+G+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(X+1)/2,z=(G+1)/2,L=(F+1)/2,A=(U+q)/4,P=(N+R)/4,O=(D+I)/4;if(B>z&&B>L)if(B<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(B),W=A/$,Z=P/$;else if(z>L)if(z<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(z),$=A/W,Z=O/W;else if(L<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(L),$=P/Z,W=O/Z;return this.set($,W,Z,Q),this}let E=Math.sqrt((I-D)*(I-D)+(N-R)*(N-R)+(q-U)*(q-U));if(Math.abs(E)<0.001)E=1;return this.x=(I-D)/E,this.y=(N-R)/E,this.z=(q-U)/E,this.w=Math.acos((X+G+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=j0(this.x,J.x,Q.x),this.y=j0(this.y,J.y,Q.y),this.z=j0(this.z,J.z,Q.z),this.w=j0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=j0(this.x,J,Q),this.y=j0(this.y,J,Q),this.z=j0(this.z,J,Q),this.w=j0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(j0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class M$ extends L9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new HJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new HJ(0,0,J,Q),this.textures=[];let W=$.count;for(let Z=0;Z<W;Z++)this.textures[Z]=new VJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)if(this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isData3DTexture!==!0)this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new Y7(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lJ extends M${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class U6 extends VJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class k$ extends VJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class i0{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,H,Y,X,U,N,q,G,D,R,I){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X,U,N,q,G,D,R,I)}set(J,Q,$,W,Z,K,H,Y,X,U,N,q,G,D,R,I){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=$,F[12]=W,F[1]=Z,F[5]=K,F[9]=H,F[13]=Y,F[2]=X,F[6]=U,F[10]=N,F[14]=q,F[3]=G,F[7]=D,F[11]=R,F[15]=I,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/Z8.setFromMatrixColumn(J,0).length(),Z=1/Z8.setFromMatrixColumn(J,1).length(),K=1/Z8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),H=Math.sin($),Y=Math.cos(W),X=Math.sin(W),U=Math.cos(Z),N=Math.sin(Z);if(J.order==="XYZ"){let q=K*U,G=K*N,D=H*U,R=H*N;Q[0]=Y*U,Q[4]=-Y*N,Q[8]=X,Q[1]=G+D*X,Q[5]=q-R*X,Q[9]=-H*Y,Q[2]=R-q*X,Q[6]=D+G*X,Q[10]=K*Y}else if(J.order==="YXZ"){let q=Y*U,G=Y*N,D=X*U,R=X*N;Q[0]=q+R*H,Q[4]=D*H-G,Q[8]=K*X,Q[1]=K*N,Q[5]=K*U,Q[9]=-H,Q[2]=G*H-D,Q[6]=R+q*H,Q[10]=K*Y}else if(J.order==="ZXY"){let q=Y*U,G=Y*N,D=X*U,R=X*N;Q[0]=q-R*H,Q[4]=-K*N,Q[8]=D+G*H,Q[1]=G+D*H,Q[5]=K*U,Q[9]=R-q*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let q=K*U,G=K*N,D=H*U,R=H*N;Q[0]=Y*U,Q[4]=D*X-G,Q[8]=q*X+R,Q[1]=Y*N,Q[5]=R*X+q,Q[9]=G*X-D,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let q=K*Y,G=K*X,D=H*Y,R=H*X;Q[0]=Y*U,Q[4]=R-q*N,Q[8]=D*N+G,Q[1]=N,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=G*N+D,Q[10]=q-R*N}else if(J.order==="XZY"){let q=K*Y,G=K*X,D=H*Y,R=H*X;Q[0]=Y*U,Q[4]=-N,Q[8]=X*U,Q[1]=q*N+R,Q[5]=K*U,Q[9]=G*N-D,Q[2]=D*N-G,Q[6]=H*U,Q[10]=R*N+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(eH,J,JY)}lookAt(J,Q,$){let W=this.elements;if(bJ.subVectors(J,Q),bJ.lengthSq()===0)bJ.z=1;if(bJ.normalize(),_9.crossVectors($,bJ),_9.lengthSq()===0){if(Math.abs($.z)===1)bJ.x+=0.0001;else bJ.z+=0.0001;bJ.normalize(),_9.crossVectors($,bJ)}return _9.normalize(),V7.crossVectors(bJ,_9),W[0]=_9.x,W[4]=V7.x,W[8]=bJ.x,W[1]=_9.y,W[5]=V7.y,W[9]=bJ.y,W[2]=_9.z,W[6]=V7.z,W[10]=bJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],N=$[5],q=$[9],G=$[13],D=$[2],R=$[6],I=$[10],F=$[14],E=$[3],B=$[7],z=$[11],L=$[15],A=W[0],P=W[4],O=W[8],V=W[12],C=W[1],p=W[5],S=W[9],g=W[13],i=W[2],w=W[6],c=W[10],a=W[14],x=W[3],K0=W[7],u=W[11],t=W[15];return Z[0]=K*A+H*C+Y*i+X*x,Z[4]=K*P+H*p+Y*w+X*K0,Z[8]=K*O+H*S+Y*c+X*u,Z[12]=K*V+H*g+Y*a+X*t,Z[1]=U*A+N*C+q*i+G*x,Z[5]=U*P+N*p+q*w+G*K0,Z[9]=U*O+N*S+q*c+G*u,Z[13]=U*V+N*g+q*a+G*t,Z[2]=D*A+R*C+I*i+F*x,Z[6]=D*P+R*p+I*w+F*K0,Z[10]=D*O+R*S+I*c+F*u,Z[14]=D*V+R*g+I*a+F*t,Z[3]=E*A+B*C+z*i+L*x,Z[7]=E*P+B*p+z*w+L*K0,Z[11]=E*O+B*S+z*c+L*u,Z[15]=E*V+B*g+z*a+L*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],N=J[6],q=J[10],G=J[14],D=J[3],R=J[7],I=J[11],F=J[15],E=Y*G-X*q,B=H*G-X*N,z=H*q-Y*N,L=K*G-X*U,A=K*q-Y*U,P=K*N-H*U;return Q*(R*E-I*B+F*z)-$*(D*E-I*L+F*A)+W*(D*B-R*L+F*P)-Z*(D*z-R*A+I*P)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-$*(Z*U-H*Y)+W*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],N=J[9],q=J[10],G=J[11],D=J[12],R=J[13],I=J[14],F=J[15],E=Q*H-$*K,B=Q*Y-W*K,z=Q*X-Z*K,L=$*Y-W*H,A=$*X-Z*H,P=W*X-Z*Y,O=U*R-N*D,V=U*I-q*D,C=U*F-G*D,p=N*I-q*R,S=N*F-G*R,g=q*F-G*I,i=E*g-B*S+z*p+L*C-A*V+P*O;if(i===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/i;return J[0]=(H*g-Y*S+X*p)*w,J[1]=(W*S-$*g-Z*p)*w,J[2]=(R*P-I*A+F*L)*w,J[3]=(q*A-N*P-G*L)*w,J[4]=(Y*C-K*g-X*V)*w,J[5]=(Q*g-W*C+Z*V)*w,J[6]=(I*z-D*P-F*B)*w,J[7]=(U*P-q*z+G*B)*w,J[8]=(K*S-H*C+X*O)*w,J[9]=($*C-Q*S-Z*O)*w,J[10]=(D*A-R*z+F*E)*w,J[11]=(N*z-U*A-G*E)*w,J[12]=(H*V-K*p-Y*O)*w,J[13]=(Q*p-$*V+W*O)*w,J[14]=(R*B-D*L-I*E)*w,J[15]=(U*L-N*B+q*E)*w,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+$,X*H-W*Y,X*Y+W*H,0,X*H+W*Y,U*H+$,U*Y-W*K,0,X*Y-W*H,U*Y+W*K,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,N=H+H,q=Z*X,G=Z*U,D=Z*N,R=K*U,I=K*N,F=H*N,E=Y*X,B=Y*U,z=Y*N,L=$.x,A=$.y,P=$.z;return W[0]=(1-(R+F))*L,W[1]=(G+z)*L,W[2]=(D-B)*L,W[3]=0,W[4]=(G-z)*A,W[5]=(1-(q+F))*A,W[6]=(I+E)*A,W[7]=0,W[8]=(D+B)*P,W[9]=(I-E)*P,W[10]=(1-(q+R))*P,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=Z8.set(W[0],W[1],W[2]).length(),H=Z8.set(W[4],W[5],W[6]).length(),Y=Z8.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;iJ.copy(this);let X=1/K,U=1/H,N=1/Y;return iJ.elements[0]*=X,iJ.elements[1]*=X,iJ.elements[2]*=X,iJ.elements[4]*=U,iJ.elements[5]*=U,iJ.elements[6]*=U,iJ.elements[8]*=N,iJ.elements[9]*=N,iJ.elements[10]*=N,Q.setFromRotationMatrix(iJ),$.x=K,$.y=H,$.z=Y,this}makePerspective(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),N=2*Z/($-W),q=(Q+J)/(Q-J),G=($+W)/($-W),D,R;if(Y)D=Z/(K-Z),R=K*Z/(K-Z);else if(H===2000)D=-(K+Z)/(K-Z),R=-2*K*Z/(K-Z);else if(H===2001)D=-K/(K-Z),R=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=q,X[12]=0,X[1]=0,X[5]=N,X[9]=G,X[13]=0,X[2]=0,X[6]=0,X[10]=D,X[14]=R,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),N=2/($-W),q=-(Q+J)/(Q-J),G=-($+W)/($-W),D,R;if(Y)D=1/(K-Z),R=K/(K-Z);else if(H===2000)D=-2/(K-Z),R=-(K+Z)/(K-Z);else if(H===2001)D=-1/(K-Z),R=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=q,X[1]=0,X[5]=N,X[9]=0,X[13]=G,X[2]=0,X[6]=0,X[10]=D,X[14]=R,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var Z8=new j,iJ=new i0,eH=new j(0,0,0),JY=new j(1,1,1),_9=new j,V7=new j,bJ=new j,AW=new i0,_W=new B9;class W9{constructor(J=0,Q=0,$=0,W=W9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],H=W[8],Y=W[1],X=W[5],U=W[9],N=W[2],q=W[6],G=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(j0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(q,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-j0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,G),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-N,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(j0(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-j0(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(q,G),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(j0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-N,Z);else this._x=0,this._y=Math.atan2(H,G);break;case"XZY":if(this._z=Math.asin(-j0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(q,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,G),this._y=0;break;default:C0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return AW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(AW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return _W.setFromEuler(this),this.setFromQuaternion(_W,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}W9.DEFAULT_ORDER="XYZ";class X7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var QY=0,PW=new j,K8=new B9,N9=new i0,B7=new j,h8=new j,$Y=new j,WY=new B9,CW=new j(1,0,0),wW=new j(0,1,0),TW=new j(0,0,1),SW={type:"added"},ZY={type:"removed"},H8={type:"childadded",child:null},g6={type:"childremoved",child:null};class YJ extends L9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:QY++}),this.uuid=V9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=YJ.DEFAULT_UP.clone();let J=new j,Q=new W9,$=new B9,W=new j(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new i0},normalMatrix:{value:new y0}}),this.matrix=new i0,this.matrixWorld=new i0,this.matrixAutoUpdate=YJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=YJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new X7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return K8.setFromAxisAngle(J,Q),this.quaternion.multiply(K8),this}rotateOnWorldAxis(J,Q){return K8.setFromAxisAngle(J,Q),this.quaternion.premultiply(K8),this}rotateX(J){return this.rotateOnAxis(CW,J)}rotateY(J){return this.rotateOnAxis(wW,J)}rotateZ(J){return this.rotateOnAxis(TW,J)}translateOnAxis(J,Q){return PW.copy(J).applyQuaternion(this.quaternion),this.position.add(PW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(CW,J)}translateY(J){return this.translateOnAxis(wW,J)}translateZ(J){return this.translateOnAxis(TW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(N9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)B7.copy(J);else B7.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),h8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)N9.lookAt(h8,B7,this.up);else N9.lookAt(B7,h8,this.up);if(this.quaternion.setFromRotationMatrix(N9),W)N9.extractRotation(W.matrixWorld),K8.setFromRotationMatrix(N9),this.quaternion.premultiply(K8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return S0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(SW),H8.child=J,this.dispatchEvent(H8),H8.child=null;else S0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(ZY),g6.child=J,this.dispatchEvent(g6),g6.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),N9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),N9.multiply(J.parent.matrixWorld);return J.applyMatrix4(N9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(SW),H8.child=J,this.dispatchEvent(H8),H8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h8,J,$Y),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h8,WY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null)W.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let N=Y[X];Z(J.shapes,N)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));W.material=H}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];W.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),N=K(J.shapes),q=K(J.skeletons),G=K(J.animations),D=K(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(N.length>0)$.shapes=N;if(q.length>0)$.skeletons=q;if(G.length>0)$.animations=G;if(D.length>0)$.nodes=D}return $.object=W,$;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}YJ.DEFAULT_UP=new j(0,1,0);YJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;YJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class z8 extends YJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var KY={type:"move"};class U7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new z8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new z8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new z8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let R of J.hand.values()){let I=Q.getJointPose(R,$),F=this._getHandJoint(X,R);if(I!==null)F.matrix.fromArray(I.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=I.radius;F.visible=I!==null}let U=X.joints["index-finger-tip"],N=X.joints["thumb-tip"],q=U.position.distanceTo(N.position),G=0.02,D=0.005;if(X.inputState.pinching&&q>G+D)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&q<=G-D)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(KY)}}}if(H!==null)H.visible=W!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new z8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var YK={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},P9={h:0,s:0,l:0},z7={h:0,s:0,l:0};function p6(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class h0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,u0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=u0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,u0.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=u0.workingColorSpace){if(J=q$(J,1),Q=j0(Q,0,1),$=j0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=p6(K,Z,J+0.3333333333333333),this.g=p6(K,Z,J),this.b=p6(K,Z,J-0.3333333333333333)}return u0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)C0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:C0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else C0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=YK[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else C0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=R9(J.r),this.g=R9(J.g),this.b=R9(J.b),this}copyLinearToSRGB(J){return this.r=I8(J.r),this.g=I8(J.g),this.b=I8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return u0.workingToColorSpace(PJ.copy(this),J),Math.round(j0(PJ.r*255,0,255))*65536+Math.round(j0(PJ.g*255,0,255))*256+Math.round(j0(PJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=u0.workingColorSpace){u0.workingToColorSpace(PJ.copy(this),Q);let{r:$,g:W,b:Z}=PJ,K=Math.max($,W,Z),H=Math.min($,W,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let N=K-H;switch(X=U<=0.5?N/(K+H):N/(2-K-H),K){case $:Y=(W-Z)/N+(W<Z?6:0);break;case W:Y=(Z-$)/N+2;break;case Z:Y=($-W)/N+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=u0.workingColorSpace){return u0.workingToColorSpace(PJ.copy(this),Q),J.r=PJ.r,J.g=PJ.g,J.b=PJ.b,J}getStyle(J="srgb"){u0.workingToColorSpace(PJ.copy(this),J);let{r:Q,g:$,b:W}=PJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(P9),this.setHSL(P9.h+J,P9.s+Q,P9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(P9),J.getHSL(z7);let $=s8(P9.h,z7.h,Q),W=s8(P9.s,z7.s,Q),Z=s8(P9.l,z7.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var PJ=new h0;h0.NAMES=YK;class XK extends YJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new W9,this.environmentIntensity=1,this.environmentRotation=new W9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var oJ=new j,E9=new j,m6=new j,q9=new j,Y8=new j,X8=new j,jW=new j,l6=new j,d6=new j,u6=new j,c6=new HJ,n6=new HJ,s6=new HJ;class gJ{constructor(J=new j,Q=new j,$=new j){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),oJ.subVectors(J,Q),W.cross(oJ);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){oJ.subVectors(W,Q),E9.subVectors($,Q),m6.subVectors(J,Q);let K=oJ.dot(oJ),H=oJ.dot(E9),Y=oJ.dot(m6),X=E9.dot(E9),U=E9.dot(m6),N=K*X-H*H;if(N===0)return Z.set(0,0,0),null;let q=1/N,G=(X*Y-H*U)*q,D=(K*U-H*Y)*q;return Z.set(1-G-D,D,G)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,q9)===null)return!1;return q9.x>=0&&q9.y>=0&&q9.x+q9.y<=1}static getInterpolation(J,Q,$,W,Z,K,H,Y){if(this.getBarycoord(J,Q,$,W,q9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,q9.x),Y.addScaledVector(K,q9.y),Y.addScaledVector(H,q9.z),Y}static getInterpolatedAttribute(J,Q,$,W,Z,K){return c6.setScalar(0),n6.setScalar(0),s6.setScalar(0),c6.fromBufferAttribute(J,Q),n6.fromBufferAttribute(J,$),s6.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(c6,Z.x),K.addScaledVector(n6,Z.y),K.addScaledVector(s6,Z.z),K}static isFrontFacing(J,Q,$,W){return oJ.subVectors($,Q),E9.subVectors(J,Q),oJ.cross(E9).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return oJ.subVectors(this.c,this.b),E9.subVectors(this.a,this.b),oJ.cross(E9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return gJ.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return gJ.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return gJ.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return gJ.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return gJ.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,H;Y8.subVectors(W,$),X8.subVectors(Z,$),l6.subVectors(J,$);let Y=Y8.dot(l6),X=X8.dot(l6);if(Y<=0&&X<=0)return Q.copy($);d6.subVectors(J,W);let U=Y8.dot(d6),N=X8.dot(d6);if(U>=0&&N<=U)return Q.copy(W);let q=Y*N-U*X;if(q<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy($).addScaledVector(Y8,K);u6.subVectors(J,Z);let G=Y8.dot(u6),D=X8.dot(u6);if(D>=0&&G<=D)return Q.copy(Z);let R=G*X-Y*D;if(R<=0&&X>=0&&D<=0)return H=X/(X-D),Q.copy($).addScaledVector(X8,H);let I=U*D-G*N;if(I<=0&&N-U>=0&&G-D>=0)return jW.subVectors(Z,W),H=(N-U)/(N-U+(G-D)),Q.copy(W).addScaledVector(jW,H);let F=1/(I+R+q);return K=R*F,H=q*F,Q.copy($).addScaledVector(Y8,K).addScaledVector(X8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class z9{constructor(J=new j(1/0,1/0,1/0),Q=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(aJ.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(aJ.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=aJ.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,aJ);else aJ.fromBufferAttribute(Z,K);aJ.applyMatrix4(J.matrixWorld),this.expandByPoint(aJ)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();I7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();I7.copy($.boundingBox)}I7.applyMatrix4(J.matrixWorld),this.union(I7)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,aJ),aJ.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(b8),A7.subVectors(this.max,b8),U8.subVectors(J.a,b8),G8.subVectors(J.b,b8),N8.subVectors(J.c,b8),C9.subVectors(G8,U8),w9.subVectors(N8,G8),m9.subVectors(U8,N8);let Q=[0,-C9.z,C9.y,0,-w9.z,w9.y,0,-m9.z,m9.y,C9.z,0,-C9.x,w9.z,0,-w9.x,m9.z,0,-m9.x,-C9.y,C9.x,0,-w9.y,w9.x,0,-m9.y,m9.x,0];if(!i6(Q,U8,G8,N8,A7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!i6(Q,U8,G8,N8,A7))return!1;return _7.crossVectors(C9,w9),Q=[_7.x,_7.y,_7.z],i6(Q,U8,G8,N8,A7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,aJ).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(aJ).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return F9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),F9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),F9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),F9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),F9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),F9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),F9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),F9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(F9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var F9=[new j,new j,new j,new j,new j,new j,new j,new j],aJ=new j,I7=new z9,U8=new j,G8=new j,N8=new j,C9=new j,w9=new j,m9=new j,b8=new j,A7=new j,_7=new j,l9=new j;function i6(J,Q,$,W,Z){for(let K=0,H=J.length-3;K<=H;K+=3){l9.fromArray(J,K);let Y=Z.x*Math.abs(l9.x)+Z.y*Math.abs(l9.y)+Z.z*Math.abs(l9.z),X=Q.dot(l9),U=$.dot(l9),N=W.dot(l9);if(Math.max(-Math.max(X,U,N),Math.min(X,U,N))>Y)return!1}return!0}var O9=HY();function HY(){let J=new ArrayBuffer(4),Q=new Float32Array(J),$=new Uint32Array(J),W=new Uint32Array(512),Z=new Uint32Array(512);for(let X=0;X<256;++X){let U=X-127;if(U<-27)W[X]=0,W[X|256]=32768,Z[X]=24,Z[X|256]=24;else if(U<-14)W[X]=1024>>-U-14,W[X|256]=1024>>-U-14|32768,Z[X]=-U-1,Z[X|256]=-U-1;else if(U<=15)W[X]=U+15<<10,W[X|256]=U+15<<10|32768,Z[X]=13,Z[X|256]=13;else if(U<128)W[X]=31744,W[X|256]=64512,Z[X]=24,Z[X|256]=24;else W[X]=31744,W[X|256]=64512,Z[X]=13,Z[X|256]=13}let K=new Uint32Array(2048),H=new Uint32Array(64),Y=new Uint32Array(64);for(let X=1;X<1024;++X){let U=X<<13,N=0;while((U&8388608)===0)U<<=1,N-=8388608;U&=-8388609,N+=947912704,K[X]=U|N}for(let X=1024;X<2048;++X)K[X]=939524096+(X-1024<<13);for(let X=1;X<31;++X)H[X]=X<<23;H[31]=1199570944,H[32]=2147483648;for(let X=33;X<63;++X)H[X]=2147483648+(X-32<<23);H[63]=3347054592;for(let X=1;X<64;++X)if(X!==32)Y[X]=1024;return{floatView:Q,uint32View:$,baseTable:W,shiftTable:Z,mantissaTable:K,exponentTable:H,offsetTable:Y}}function YY(J){if(Math.abs(J)>65504)C0("DataUtils.toHalfFloat(): Value out of range.");J=j0(J,-65504,65504),O9.floatView[0]=J;let Q=O9.uint32View[0],$=Q>>23&511;return O9.baseTable[$]+((Q&8388607)>>O9.shiftTable[$])}function XY(J){let Q=J>>10;return O9.uint32View[0]=O9.mantissaTable[O9.offsetTable[Q]+(J&1023)]+O9.exponentTable[Q],O9.floatView[0]}class UK{static toHalfFloat(J){return YY(J)}static fromHalfFloat(J){return XY(J)}}var qJ=new j,P7=new X0,UY=0;class rJ extends L9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:UY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?X6(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)P7.fromBufferAttribute(this,Q),P7.applyMatrix3(J),this.setXY(Q,P7.x,P7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)qJ.fromBufferAttribute(this,Q),qJ.applyMatrix3(J),this.setXYZ(Q,qJ.x,qJ.y,qJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)qJ.fromBufferAttribute(this,Q),qJ.applyMatrix4(J),this.setXYZ(Q,qJ.x,qJ.y,qJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)qJ.fromBufferAttribute(this,Q),qJ.applyNormalMatrix(J),this.setXYZ(Q,qJ.x,qJ.y,qJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)qJ.fromBufferAttribute(this,Q),qJ.transformDirection(J),this.setXYZ(Q,qJ.x,qJ.y,qJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):D$(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):O$(J,this.array)}}class G6 extends rJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class N6 extends rJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class g0 extends rJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var GY=new z9,x8=new j,o6=new j;class f9{constructor(J=new j,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else GY.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;x8.subVectors(J,this.center);let Q=x8.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(x8,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else o6.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(x8.copy(J.center).add(o6)),this.expandByPoint(x8.copy(J.center).sub(o6));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var NY=0,pJ=new i0,a6=new YJ,E8=new j,xJ=new z9,g8=new z9,kJ=new j;class UJ extends L9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NY++}),this.uuid=V9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((jH(J))?N6:G6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new y0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return pJ.makeRotationFromQuaternion(J),this.applyMatrix4(pJ),this}rotateX(J){return pJ.makeRotationX(J),this.applyMatrix4(pJ),this}rotateY(J){return pJ.makeRotationY(J),this.applyMatrix4(pJ),this}rotateZ(J){return pJ.makeRotationZ(J),this.applyMatrix4(pJ),this}translate(J,Q,$){return pJ.makeTranslation(J,Q,$),this.applyMatrix4(pJ),this}scale(J,Q,$){return pJ.makeScale(J,Q,$),this.applyMatrix4(pJ),this}lookAt(J){return a6.lookAt(J),a6.updateMatrix(),this.applyMatrix4(a6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(E8).negate(),this.translate(E8.x,E8.y,E8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new g0($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)C0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new z9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){S0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(xJ.setFromBufferAttribute(Z),this.morphTargetsRelative)kJ.addVectors(this.boundingBox.min,xJ.min),this.boundingBox.expandByPoint(kJ),kJ.addVectors(this.boundingBox.max,xJ.max),this.boundingBox.expandByPoint(kJ);else this.boundingBox.expandByPoint(xJ.min),this.boundingBox.expandByPoint(xJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))S0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new f9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){S0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(J){let $=this.boundingSphere.center;if(xJ.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(g8.setFromBufferAttribute(H),this.morphTargetsRelative)kJ.addVectors(xJ.min,g8.min),xJ.expandByPoint(kJ),kJ.addVectors(xJ.max,g8.max),xJ.expandByPoint(kJ);else xJ.expandByPoint(g8.min),xJ.expandByPoint(g8.max)}xJ.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)kJ.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(kJ));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if(kJ.fromBufferAttribute(H,X),Y)E8.fromBufferAttribute(J,X),kJ.add(E8);W=Math.max(W,$.distanceToSquared(kJ))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))S0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){S0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new rJ(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array($.count);for(let V=0;V<$.count;V++)H[V]=new j,Y[V]=new j;let U=new j,N=new j,q=new j,G=new X0,D=new X0,R=new X0,I=new j,F=new j;function E(V,C,p){X[V]=X[C]=X[p]=1,U.fromBufferAttribute($,V),N.fromBufferAttribute($,C),q.fromBufferAttribute($,p),G.fromBufferAttribute(Z,V),D.fromBufferAttribute(Z,C),R.fromBufferAttribute(Z,p),N.sub(U),q.sub(U),D.sub(G),R.sub(G);let S=1/(D.x*R.y-R.x*D.y);if(!isFinite(S))return;I.copy(N).multiplyScalar(R.y).addScaledVector(q,-D.y).multiplyScalar(S),F.copy(q).multiplyScalar(D.x).addScaledVector(N,-R.x).multiplyScalar(S),H[V].add(I),H[C].add(I),H[p].add(I),Y[V].add(F),Y[C].add(F),Y[p].add(F)}let B=this.groups;if(B.length===0)B=[{start:0,count:J.count}];for(let V=0,C=B.length;V<C;++V){let p=B[V],S=p.start,g=p.count;for(let i=S,w=S+g;i<w;i+=3)E(J.getX(i+0),J.getX(i+1),J.getX(i+2))}let z=new j,L=new j,A=new j,P=new j;function O(V){A.fromBufferAttribute(W,V),P.copy(A);let C=H[V];z.copy(C),z.sub(A.multiplyScalar(A.dot(C))).normalize(),L.crossVectors(P,C);let S=L.dot(Y[V])<0?-1:1;K.setXYZW(V,z.x,z.y,z.z,S)}for(let V=0,C=$.count;V<C;++V)if(X[V])O(V);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new rJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,G=$.count;q<G;q++)$.setXYZ(q,0,0,0);let W=new j,Z=new j,K=new j,H=new j,Y=new j,X=new j,U=new j,N=new j;if(J)for(let q=0,G=J.count;q<G;q+=3){let D=J.getX(q+0),R=J.getX(q+1),I=J.getX(q+2);W.fromBufferAttribute(Q,D),Z.fromBufferAttribute(Q,R),K.fromBufferAttribute(Q,I),U.subVectors(K,Z),N.subVectors(W,Z),U.cross(N),H.fromBufferAttribute($,D),Y.fromBufferAttribute($,R),X.fromBufferAttribute($,I),H.add(U),Y.add(U),X.add(U),$.setXYZ(D,H.x,H.y,H.z),$.setXYZ(R,Y.x,Y.y,Y.z),$.setXYZ(I,X.x,X.y,X.z)}else for(let q=0,G=Q.count;q<G;q+=3)W.fromBufferAttribute(Q,q+0),Z.fromBufferAttribute(Q,q+1),K.fromBufferAttribute(Q,q+2),U.subVectors(K,Z),N.subVectors(W,Z),U.cross(N),$.setXYZ(q+0,U.x,U.y,U.z),$.setXYZ(q+1,U.x,U.y,U.z),$.setXYZ(q+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)kJ.fromBufferAttribute(J,Q),kJ.normalize(),J.setXYZ(Q,kJ.x,kJ.y,kJ.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:N}=H,q=new X.constructor(Y.length*U),G=0,D=0;for(let R=0,I=Y.length;R<I;R++){if(H.isInterleavedBufferAttribute)G=Y[R]*H.data.stride+H.offset;else G=Y[R]*U;for(let F=0;F<U;F++)q[D++]=X[G++]}return new rJ(q,U,N)}if(this.index===null)return C0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new UJ,$=this.index.array,W=this.attributes;for(let H in W){let Y=W[H],X=J(Y,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,N=X.length;U<N;U++){let q=X[U],G=J(q,$);Y.push(G)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let W={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let N=0,q=X.length;N<q;N++){let G=X[N];U.push(G.toJSON(J.data))}if(U.length>0)W[Y]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let X in W){let U=W[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],N=Z[X];for(let q=0,G=N.length;q<G;q++)U.push(N[q].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let N=K[X];this.addGroup(N.start,N.count,N.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class L${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=V9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let W=0,Z=this.stride;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=yW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),W=new this.constructor($,this.stride);return W.setUsage(this.usage),W}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=yW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function yW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=V9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var TJ=new j;class t8{constructor(J,Q,$,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=W,this._normalizationScale=J!==void 0?X6(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)TJ.fromBufferAttribute(this,Q),TJ.applyMatrix4(J),this.setXYZ(Q,TJ.x,TJ.y,TJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)TJ.fromBufferAttribute(this,Q),TJ.applyNormalMatrix(J),this.setXYZ(Q,TJ.x,TJ.y,TJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)TJ.fromBufferAttribute(this,Q),TJ.transformDirection(J),this.setXYZ(Q,TJ.x,TJ.y,TJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){r8("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return new rJ(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new t8(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){r8("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):D$(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):O$(J,this.data.array)}}var r6=new j,EY=new j,qY=new y0;class $9{constructor(J=new j(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=r6.subVectors($,Q).cross(EY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(r6),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||qY.getNormalMatrix(J),W=this.coplanarPoint(r6).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var FY=0;class eJ extends L9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:FY++}),this.uuid=V9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new h0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){C0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){C0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new h0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new $9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new X0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new X0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class V$ extends eJ{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new h0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var q8,p8=new j,F8=new j,D8=new j,O8=new X0,m8=new X0,GK=new i0,C7=new j,l8=new j,w7=new j,vW=new X0,t6=new X0,fW=new X0;class NK extends YJ{constructor(J=new V$){super();if(this.isSprite=!0,this.type="Sprite",q8===void 0){q8=new UJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new L$(Q,5);q8.setIndex([0,1,2,0,2,3]),q8.setAttribute("position",new t8($,3,0,!1)),q8.setAttribute("uv",new t8($,2,3,!1))}this.geometry=q8,this.material=J,this.center=new X0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)S0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(F8.setFromMatrixScale(this.matrixWorld),GK.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),D8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)F8.multiplyScalar(-D8.z);let $=this.material.rotation,W,Z;if($!==0)Z=Math.cos($),W=Math.sin($);let K=this.center;T7(C7.set(-0.5,-0.5,0),D8,K,F8,W,Z),T7(l8.set(0.5,-0.5,0),D8,K,F8,W,Z),T7(w7.set(0.5,0.5,0),D8,K,F8,W,Z),vW.set(0,0),t6.set(1,0),fW.set(1,1);let H=J.ray.intersectTriangle(C7,l8,w7,!1,p8);if(H===null){if(T7(l8.set(-0.5,0.5,0),D8,K,F8,W,Z),t6.set(0,1),H=J.ray.intersectTriangle(C7,w7,l8,!1,p8),H===null)return}let Y=J.ray.origin.distanceTo(p8);if(Y<J.near||Y>J.far)return;Q.push({distance:Y,point:p8.clone(),uv:gJ.getInterpolation(p8,C7,l8,w7,vW,t6,fW,new X0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function T7(J,Q,$,W,Z,K){if(O8.subVectors(J,$).addScalar(0.5).multiply(W),Z!==void 0)m8.x=K*O8.x-Z*O8.y,m8.y=Z*O8.x+K*O8.y;else m8.copy(O8);J.copy(Q),J.x+=m8.x,J.y+=m8.y,J.applyMatrix4(GK)}var D9=new j,e6=new j,S7=new j,j7=new j;class G7{constructor(J=new j,Q=new j(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,D9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=D9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return D9.copy(this.origin).addScaledVector(this.direction,Q),D9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){e6.copy(J).add(Q).multiplyScalar(0.5),S7.copy(Q).sub(J).normalize(),j7.copy(this.origin).sub(e6);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(S7),H=j7.dot(this.direction),Y=-j7.dot(S7),X=j7.lengthSq(),U=Math.abs(1-K*K),N,q,G,D;if(U>0)if(N=K*Y-H,q=K*H-Y,D=Z*U,N>=0)if(q>=-D)if(q<=D){let R=1/U;N*=R,q*=R,G=N*(N+K*q+2*H)+q*(K*N+q+2*Y)+X}else q=Z,N=Math.max(0,-(K*q+H)),G=-N*N+q*(q+2*Y)+X;else q=-Z,N=Math.max(0,-(K*q+H)),G=-N*N+q*(q+2*Y)+X;else if(q<=-D)N=Math.max(0,-(-K*Z+H)),q=N>0?-Z:Math.min(Math.max(-Z,-Y),Z),G=-N*N+q*(q+2*Y)+X;else if(q<=D)N=0,q=Math.min(Math.max(-Z,-Y),Z),G=q*(q+2*Y)+X;else N=Math.max(0,-(K*Z+H)),q=N>0?Z:Math.min(Math.max(-Z,-Y),Z),G=-N*N+q*(q+2*Y)+X;else q=K>0?-Z:Z,N=Math.max(0,-(K*q+H)),G=-N*N+q*(q+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(W)W.copy(e6).addScaledVector(S7,q);return G}intersectSphere(J,Q){if(J.radius<0)return null;D9.subVectors(J.center,this.origin);let $=D9.dot(this.direction),W=D9.dot(D9)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),H=$-K,Y=$+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,N=1/this.direction.z,q=this.origin;if(X>=0)$=(J.min.x-q.x)*X,W=(J.max.x-q.x)*X;else $=(J.max.x-q.x)*X,W=(J.min.x-q.x)*X;if(U>=0)Z=(J.min.y-q.y)*U,K=(J.max.y-q.y)*U;else Z=(J.max.y-q.y)*U,K=(J.min.y-q.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(N>=0)H=(J.min.z-q.z)*N,Y=(J.max.z-q.z)*N;else H=(J.max.z-q.z)*N,Y=(J.min.z-q.z)*N;if($>Y||H>W)return null;if(H>$||$!==$)$=H;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,D9)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,N=J.x-K.x,q=J.y-K.y,G=J.z-K.z,D=Q.x-K.x,R=Q.y-K.y,I=Q.z-K.z,F=$.x-K.x,E=$.y-K.y,B=$.z-K.z,z=Math.abs(Y),L=Math.abs(X),A=Math.abs(U),P,O,V,C,p,S,g,i,w,c,a,x;if(z>=L&&z>=A)if(V=Y,S=N,w=D,x=F,Y>=0)P=X,O=U,C=q,p=G,g=R,i=I,c=E,a=B;else P=U,O=X,C=G,p=q,g=I,i=R,c=B,a=E;else if(L>=A)if(V=X,S=q,w=R,x=E,X>=0)P=U,O=Y,C=G,p=N,g=I,i=D,c=B,a=F;else P=Y,O=U,C=N,p=G,g=D,i=I,c=F,a=B;else if(V=U,S=G,w=I,x=B,U>=0)P=Y,O=X,C=N,p=q,g=D,i=R,c=F,a=E;else P=X,O=Y,C=q,p=N,g=R,i=D,c=E,a=F;if(V===0)return null;let K0=P/V,u=O/V,t=1/V,$0=C-K0*S,B0=p-u*S,o=g-K0*w,Q0=i-u*w,L0=c-K0*x,P0=a-u*x,w0=L0*Q0-P0*o,V0=$0*P0-B0*L0,o0=o*B0-Q0*$0;if(W){if(w0<0||V0<0||o0<0)return null}else if((w0<0||V0<0||o0<0)&&(w0>0||V0>0||o0>0))return null;let m0=w0+V0+o0;if(m0===0)return null;let b0=t*(w0*S+V0*w+o0*x);if(m0>0?b0<0:b0>0)return null;return this.at(b0/m0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class B$ extends eJ{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new h0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new W9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var hW=new i0,d9=new G7,y7=new f9,bW=new j,v7=new j,f7=new j,h7=new j,JQ=new j,b7=new j,xW=new j,x7=new j;class J9 extends YJ{constructor(J=new UJ,Q=new B$){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,K=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let H=this.morphTargetInfluences;if(Z&&H){b7.set(0,0,0);for(let Y=0,X=Z.length;Y<X;Y++){let U=H[Y],N=Z[Y];if(U===0)continue;if(JQ.fromBufferAttribute(N,J),K)b7.addScaledVector(JQ,U);else b7.addScaledVector(JQ.sub(Q),U)}Q.add(b7)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(y7.copy($.boundingSphere),y7.applyMatrix4(Z),d9.copy(J.ray).recast(J.near),y7.containsPoint(d9.origin)===!1){if(d9.intersectSphere(y7,bW)===null)return;if(d9.origin.distanceToSquared(bW)>(J.far-J.near)**2)return}if(hW.copy(Z).invert(),d9.copy(J.ray).applyMatrix4(hW),$.boundingBox!==null){if(d9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,d9)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,N=Z.attributes.normal,q=Z.groups,G=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let D=0,R=q.length;D<R;D++){let I=q[D],F=K[I.materialIndex],E=Math.max(I.start,G.start),B=Math.min(H.count,Math.min(I.start+I.count,G.start+G.count));for(let z=E,L=B;z<L;z+=3){let A=H.getX(z),P=H.getX(z+1),O=H.getX(z+2);if(W=g7(this,F,J,$,X,U,N,A,P,O),W)W.faceIndex=Math.floor(z/3),W.face.materialIndex=I.materialIndex,Q.push(W)}}else{let D=Math.max(0,G.start),R=Math.min(H.count,G.start+G.count);for(let I=D,F=R;I<F;I+=3){let E=H.getX(I),B=H.getX(I+1),z=H.getX(I+2);if(W=g7(this,K,J,$,X,U,N,E,B,z),W)W.faceIndex=Math.floor(I/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray(K))for(let D=0,R=q.length;D<R;D++){let I=q[D],F=K[I.materialIndex],E=Math.max(I.start,G.start),B=Math.min(Y.count,Math.min(I.start+I.count,G.start+G.count));for(let z=E,L=B;z<L;z+=3){let A=z,P=z+1,O=z+2;if(W=g7(this,F,J,$,X,U,N,A,P,O),W)W.faceIndex=Math.floor(z/3),W.face.materialIndex=I.materialIndex,Q.push(W)}}else{let D=Math.max(0,G.start),R=Math.min(Y.count,G.start+G.count);for(let I=D,F=R;I<F;I+=3){let E=I,B=I+1,z=I+2;if(W=g7(this,K,J,$,X,U,N,E,B,z),W)W.faceIndex=Math.floor(I/3),Q.push(W)}}}}function DY(J,Q,$,W,Z,K,H,Y){let X;if(Q.side===1)X=W.intersectTriangle(H,K,Z,!0,Y);else X=W.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;x7.copy(Y),x7.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(x7);if(U<$.near||U>$.far)return null;return{distance:U,point:x7.clone(),object:J}}function g7(J,Q,$,W,Z,K,H,Y,X,U){J.getVertexPosition(Y,v7),J.getVertexPosition(X,f7),J.getVertexPosition(U,h7);let N=DY(J,Q,$,W,v7,f7,h7,xW);if(N){let q=new j;if(gJ.getBarycoord(xW,v7,f7,h7,q),Z)N.uv=gJ.getInterpolatedAttribute(Z,Y,X,U,q,new X0);if(K)N.uv1=gJ.getInterpolatedAttribute(K,Y,X,U,q,new X0);if(H){if(N.normal=gJ.getInterpolatedAttribute(H,Y,X,U,q,new j),N.normal.dot(W.direction)>0)N.normal.multiplyScalar(-1)}let G={a:Y,b:X,c:U,normal:new j,materialIndex:0};gJ.getNormal(v7,f7,h7,G.normal),N.face=G,N.barycoord=q}return N}class E6 extends VJ{constructor(J=null,Q=1,$=1,W,Z,K,H,Y,X=1003,U=1003,N,q){super(null,K,H,Y,X,U,W,Z,N,q);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class a7 extends rJ{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var R8=new i0,gW=new i0,p7=[],pW=new z9,OY=new i0,d8=new J9,u8=new f9;class EK extends J9{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new a7(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,OY)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new z9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,R8),pW.copy(J.boundingBox).applyMatrix4(R8),this.boundingBox.union(pW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new f9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,R8),u8.copy(J.boundingSphere).applyMatrix4(R8),this.boundingSphere.union(u8)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,K=J*Z+1;for(let H=0;H<$.length;H++)$[H]=W[K+H]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(d8.geometry=this.geometry,d8.material=this.material,d8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(u8.copy(this.boundingSphere),u8.applyMatrix4($),J.ray.intersectsSphere(u8)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,R8),gW.multiplyMatrices($,R8),d8.matrixWorld=gW,d8.raycast(J,p7);for(let K=0,H=p7.length;K<H;K++){let Y=p7[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}p7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new a7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new E6(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<$.length;X++)K+=$[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=W*J;return Z[Y]=H,Z.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var u9=new f9,RY=new X0(0.5,0.5),m7=new j;class s9{constructor(J=new $9,Q=new $9,$=new $9,W=new $9,Z=new $9,K=new $9){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(W),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],N=Z[5],q=Z[6],G=Z[7],D=Z[8],R=Z[9],I=Z[10],F=Z[11],E=Z[12],B=Z[13],z=Z[14],L=Z[15];if(W[0].setComponents(X-K,G-U,F-D,L-E).normalize(),W[1].setComponents(X+K,G+U,F+D,L+E).normalize(),W[2].setComponents(X+H,G+N,F+R,L+B).normalize(),W[3].setComponents(X-H,G-N,F-R,L-B).normalize(),$)W[4].setComponents(Y,q,I,z).normalize(),W[5].setComponents(X-Y,G-q,F-I,L-z).normalize();else if(W[4].setComponents(X-Y,G-q,F-I,L-z).normalize(),Q===2000)W[5].setComponents(X+Y,G+q,F+I,L+z).normalize();else if(Q===2001)W[5].setComponents(Y,q,I,z).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();u9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();u9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(u9)}intersectsSprite(J){u9.center.set(0,0,0);let Q=RY.distanceTo(J.center);return u9.radius=0.7071067811865476+Q,u9.applyMatrix4(J.matrixWorld),this.intersectsSphere(u9)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(m7.x=W.normal.x>0?J.max.x:J.min.x,m7.y=W.normal.y>0?J.max.y:J.min.y,m7.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(m7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var mW=new i0;class q6{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let Z=Q[W];if(mW.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[W]===void 0)$[W]=new s9;$[W].setFromProjectionMatrix(mW,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new s9;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new q6().copy(this)}}class z$ extends eJ{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new h0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var lW=new i0,HQ=new G7,l7=new f9,d7=new j;class qK extends YJ{constructor(J=new UJ,Q=new z$){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Points.threshold,K=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(l7.copy($.boundingSphere),l7.applyMatrix4(W),l7.radius+=Z,J.ray.intersectsSphere(l7)===!1)return;lW.copy(W).invert(),HQ.copy(J.ray).applyMatrix4(lW);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),Y=H*H,X=$.index,N=$.attributes.position;if(X!==null){let q=Math.max(0,K.start),G=Math.min(X.count,K.start+K.count);for(let D=q,R=G;D<R;D++){let I=X.getX(D);d7.fromBufferAttribute(N,I),dW(d7,I,Y,W,J,Q,this)}}else{let q=Math.max(0,K.start),G=Math.min(N.count,K.start+K.count);for(let D=q,R=G;D<R;D++)d7.fromBufferAttribute(N,D),dW(d7,D,Y,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function dW(J,Q,$,W,Z,K,H){let Y=HQ.distanceSqToPoint(J);if(Y<$){let X=new j;HQ.closestPointToPoint(J,X),X.applyMatrix4(W);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;K.push({distance:U,distanceToRay:Math.sqrt(Y),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class F6 extends VJ{constructor(J=[],Q=301,$,W,Z,K,H,Y,X,U){super(J,Q,$,W,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class FK extends VJ{constructor(J,Q,$,W,Z,K,H,Y,X){super(J,Q,$,W,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class h9 extends VJ{constructor(J,Q,$=1014,W,Z,K,H=1003,Y=1003,X,U=1026,N=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let q={width:J,height:Q,depth:N};super(q,W,Z,K,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new Y7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class D6 extends h9{constructor(J,Q=1014,$=301,W,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},N=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,H,Y,X);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class O6 extends VJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class y8 extends UJ{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let H=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],N=[],q=0,G=0;D("z","y","x",-1,-1,$,Q,J,K,Z,0),D("z","y","x",1,-1,$,Q,-J,K,Z,1),D("x","z","y",1,1,J,$,Q,W,K,2),D("x","z","y",1,-1,J,$,-Q,W,K,3),D("x","y","z",1,-1,J,Q,$,W,Z,4),D("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(Y),this.setAttribute("position",new g0(X,3)),this.setAttribute("normal",new g0(U,3)),this.setAttribute("uv",new g0(N,2));function D(R,I,F,E,B,z,L,A,P,O,V){let C=z/P,p=L/O,S=z/2,g=L/2,i=A/2,w=P+1,c=O+1,a=0,x=0,K0=new j;for(let u=0;u<c;u++){let t=u*p-g;for(let $0=0;$0<w;$0++){let B0=$0*C-S;K0[R]=B0*E,K0[I]=t*B,K0[F]=i,X.push(K0.x,K0.y,K0.z),K0[R]=0,K0[I]=0,K0[F]=A>0?1:-1,U.push(K0.x,K0.y,K0.z),N.push($0/P),N.push(1-u/O),a+=1}}for(let u=0;u<O;u++)for(let t=0;t<P;t++){let $0=q+t+w*u,B0=q+t+w*(u+1),o=q+(t+1)+w*(u+1),Q0=q+(t+1)+w*u;Y.push($0,B0,Q0),Y.push(B0,o,Q0),x+=6}H.addGroup(G,x,V),G+=x,q+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new y8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class I$ extends UJ{constructor(J=1,Q=1,$=4,W=8,Z=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:W,heightSegments:Z},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),W=Math.max(3,Math.floor(W)),Z=Math.max(1,Math.floor(Z));let K=[],H=[],Y=[],X=[],U=Q/2,N=Math.PI/2*J,q=Q,G=2*N+q,D=$*2+Z,R=W+1,I=new j,F=new j;for(let E=0;E<=D;E++){let B=0,z=0,L=0,A=0;if(E<=$){let V=E/$,C=V*Math.PI/2;z=-U-J*Math.cos(C),L=J*Math.sin(C),A=-J*Math.cos(C),B=V*N}else if(E<=$+Z){let V=(E-$)/Z;z=-U+V*Q,L=J,A=0,B=N+V*q}else{let V=(E-$-Z)/$,C=V*Math.PI/2;z=U+J*Math.sin(C),L=J*Math.cos(C),A=J*Math.sin(C),B=N+q+V*N}let P=Math.max(0,Math.min(1,B/G)),O=0;if(E===0)O=0.5/W;else if(E===D)O=-0.5/W;for(let V=0;V<=W;V++){let C=V/W,p=C*Math.PI*2,S=Math.sin(p),g=Math.cos(p);F.x=-L*g,F.y=z,F.z=L*S,H.push(F.x,F.y,F.z),I.set(-L*g,A,L*S),I.normalize(),Y.push(I.x,I.y,I.z),X.push(C+O,P)}if(E>0){let V=(E-1)*R;for(let C=0;C<W;C++){let p=V+C,S=V+C+1,g=E*R+C,i=E*R+C+1;K.push(p,S,g),K.push(S,i,g)}}}this.setIndex(K),this.setAttribute("position",new g0(H,3)),this.setAttribute("normal",new g0(Y,3)),this.setAttribute("uv",new g0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new I$(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class A$ extends UJ{constructor(J=1,Q=32,$=0,W=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:W},Q=Math.max(3,Q);let Z=[],K=[],H=[],Y=[],X=new j,U=new X0;K.push(0,0,0),H.push(0,0,1),Y.push(0.5,0.5);for(let N=0,q=3;N<=Q;N++,q+=3){let G=$+N/Q*W;X.x=J*Math.cos(G),X.y=J*Math.sin(G),K.push(X.x,X.y,X.z),H.push(0,0,1),U.x=(K[q]/J+1)/2,U.y=(K[q+1]/J+1)/2,Y.push(U.x,U.y)}for(let N=1;N<=Q;N++)Z.push(N,N+1,0);this.setIndex(Z),this.setAttribute("position",new g0(K,3)),this.setAttribute("normal",new g0(H,3)),this.setAttribute("uv",new g0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new A$(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class R6 extends UJ{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],N=[],q=[],G=[],D=0,R=[],I=$/2,F=0;if(E(),K===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(U),this.setAttribute("position",new g0(N,3)),this.setAttribute("normal",new g0(q,3)),this.setAttribute("uv",new g0(G,2));function E(){let z=new j,L=new j,A=0,P=(Q-J)/$;for(let O=0;O<=Z;O++){let V=[],C=O/Z,p=C*(Q-J)+J;for(let S=0;S<=W;S++){let g=S/W,i=g*Y+H,w=Math.sin(i),c=Math.cos(i);L.x=p*w,L.y=-C*$+I,L.z=p*c,N.push(L.x,L.y,L.z),z.set(w,P,c).normalize(),q.push(z.x,z.y,z.z),G.push(g,1-C),V.push(D++)}R.push(V)}for(let O=0;O<W;O++)for(let V=0;V<Z;V++){let C=R[V][O],p=R[V+1][O],S=R[V+1][O+1],g=R[V][O+1];if(J>0||V!==0)U.push(C,p,g),A+=3;if(Q>0||V!==Z-1)U.push(p,S,g),A+=3}X.addGroup(F,A,0),F+=A}function B(z){let L=D,A=new X0,P=new j,O=0,V=z===!0?J:Q,C=z===!0?1:-1;for(let S=1;S<=W;S++)N.push(0,I*C,0),q.push(0,C,0),G.push(0.5,0.5),D++;let p=D;for(let S=0;S<=W;S++){let i=S/W*Y+H,w=Math.cos(i),c=Math.sin(i);P.x=V*c,P.y=I*C,P.z=V*w,N.push(P.x,P.y,P.z),q.push(0,C,0),A.x=w*0.5+0.5,A.y=c*0.5*C+0.5,G.push(A.x,A.y),D++}for(let S=0;S<W;S++){let g=L+S,i=p+S;if(z===!0)U.push(i,i+1,g);else U.push(i+1,i,g);O+=3}X.addGroup(F,O,z===!0?1:2),F+=O}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class _$ extends R6{constructor(J=1,Q=1,$=32,W=1,Z=!1,K=0,H=Math.PI*2){super(0,J,Q,$,W,Z,K,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:W,openEnded:Z,thetaStart:K,thetaLength:H}}static fromJSON(J){return new _$(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class M6 extends UJ{constructor(J=[],Q=[],$=1,W=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:W};let Z=[],K=[];if(H(W),X($),U(),this.setAttribute("position",new g0(Z,3)),this.setAttribute("normal",new g0(Z.slice(),3)),this.setAttribute("uv",new g0(K,2)),W===0)this.computeVertexNormals();else this.normalizeNormals();function H(E){let B=new j,z=new j,L=new j;for(let A=0;A<Q.length;A+=3)G(Q[A+0],B),G(Q[A+1],z),G(Q[A+2],L),Y(B,z,L,E)}function Y(E,B,z,L){let A=L+1,P=[];for(let O=0;O<=A;O++){P[O]=[];let V=E.clone().lerp(z,O/A),C=B.clone().lerp(z,O/A),p=A-O;for(let S=0;S<=p;S++)if(S===0&&O===A)P[O][S]=V;else P[O][S]=V.clone().lerp(C,S/p)}for(let O=0;O<A;O++)for(let V=0;V<2*(A-O)-1;V++){let C=Math.floor(V/2);if(V%2===0)q(P[O][C+1]),q(P[O+1][C]),q(P[O][C]);else q(P[O][C+1]),q(P[O+1][C+1]),q(P[O+1][C])}}function X(E){let B=new j;for(let z=0;z<Z.length;z+=3)B.x=Z[z+0],B.y=Z[z+1],B.z=Z[z+2],B.normalize().multiplyScalar(E),Z[z+0]=B.x,Z[z+1]=B.y,Z[z+2]=B.z}function U(){let E=new j;for(let B=0;B<Z.length;B+=3){E.x=Z[B+0],E.y=Z[B+1],E.z=Z[B+2];let z=I(E)/2/Math.PI+0.5,L=F(E)/Math.PI+0.5;K.push(z,1-L)}D(),N()}function N(){for(let E=0;E<K.length;E+=6){let B=K[E+0],z=K[E+2],L=K[E+4],A=Math.max(B,z,L),P=Math.min(B,z,L);if(A>0.9&&P<0.1){if(B<0.2)K[E+0]+=1;if(z<0.2)K[E+2]+=1;if(L<0.2)K[E+4]+=1}}}function q(E){Z.push(E.x,E.y,E.z)}function G(E,B){let z=E*3;B.x=J[z+0],B.y=J[z+1],B.z=J[z+2]}function D(){let E=new j,B=new j,z=new j,L=new j,A=new X0,P=new X0,O=new X0;for(let V=0,C=0;V<Z.length;V+=9,C+=6){E.set(Z[V+0],Z[V+1],Z[V+2]),B.set(Z[V+3],Z[V+4],Z[V+5]),z.set(Z[V+6],Z[V+7],Z[V+8]),A.set(K[C+0],K[C+1]),P.set(K[C+2],K[C+3]),O.set(K[C+4],K[C+5]),L.copy(E).add(B).add(z).divideScalar(3);let p=I(L);R(A,C+0,E,p),R(P,C+2,B,p),R(O,C+4,z,p)}}function R(E,B,z,L){if(L<0&&E.x===1)K[B]=E.x-1;if(z.x===0&&z.z===0)K[B]=L/2/Math.PI+0.5}function I(E){return Math.atan2(E.z,-E.x)}function F(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M6(J.vertices,J.indices,J.radius,J.detail)}}class dJ{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){C0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,K;if(Q)K=Q;else K=J*$[Z-1];let H=0,Y=Z-1,X;while(H<=Y)if(W=Math.floor(H+(Y-H)/2),X=$[W]-K,X<0)H=W+1;else if(X>0)Y=W-1;else{Y=W;break}if(W=Y,$[W]===K)return W/(Z-1);let U=$[W],q=$[W+1]-U,G=(K-U)/q;return(W+G)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let K=this.getPoint(W),H=this.getPoint(Z),Y=Q||(K.isVector2?new X0:new j);return Y.copy(H).sub(K).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new j,W=[],Z=[],K=[],H=new j,Y=new i0;for(let G=0;G<=J;G++){let D=G/J;W[G]=this.getTangentAt(D,new j)}Z[0]=new j,K[0]=new j;let X=Number.MAX_VALUE,U=Math.abs(W[0].x),N=Math.abs(W[0].y),q=Math.abs(W[0].z);if(U<=X)X=U,$.set(1,0,0);if(N<=X)X=N,$.set(0,1,0);if(q<=X)$.set(0,0,1);H.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],H),K[0].crossVectors(W[0],Z[0]);for(let G=1;G<=J;G++){if(Z[G]=Z[G-1].clone(),K[G]=K[G-1].clone(),H.crossVectors(W[G-1],W[G]),H.length()>Number.EPSILON){H.normalize();let D=Math.acos(j0(W[G-1].dot(W[G]),-1,1));Z[G].applyMatrix4(Y.makeRotationAxis(H,D))}K[G].crossVectors(W[G],Z[G])}if(Q===!0){let G=Math.acos(j0(Z[0].dot(Z[J]),-1,1));if(G/=J,W[0].dot(H.crossVectors(Z[0],Z[J]))>0)G=-G;for(let D=1;D<=J;D++)Z[D].applyMatrix4(Y.makeRotationAxis(W[D],G*D)),K[D].crossVectors(W[D],Z[D])}return{tangents:W,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class N7 extends dJ{constructor(J=0,Q=0,$=1,W=1,Z=0,K=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=H,this.aRotation=Y}getPoint(J,Q=new X0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(K)Z=0;else Z=W;if(this.aClockwise===!0&&!K)if(Z===W)Z=-W;else Z=Z-W;let H=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),N=Math.sin(this.aRotation),q=Y-this.aX,G=X-this.aY;Y=q*U-G*N+this.aX,X=q*N+G*U+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class P$ extends N7{constructor(J,Q,$,W,Z,K){super(J,Q,$,$,W,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function C$(){let J=0,Q=0,$=0,W=0;function Z(K,H,Y,X){J=K,Q=Y,$=-3*K+3*H-2*Y-X,W=2*K-2*H+Y+X}return{initCatmullRom:function(K,H,Y,X,U){Z(H,Y,U*(Y-K),U*(X-H))},initNonuniformCatmullRom:function(K,H,Y,X,U,N,q){let G=(H-K)/U-(Y-K)/(U+N)+(Y-H)/N,D=(Y-H)/N-(X-H)/(N+q)+(X-Y)/q;G*=N,D*=N,Z(H,Y,G,D)},calc:function(K){let H=K*K,Y=H*K;return J+Q*K+$*H+W*Y}}}var uW=new j,cW=new j,QQ=new C$,$Q=new C$,WQ=new C$;class w$ extends dJ{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new j){let $=Q,W=this.points,Z=W.length,K=(Z-(this.closed?0:1))*J,H=Math.floor(K),Y=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(Y===0&&H===Z-1)H=Z-2,Y=1;let X,U;if(this.closed||H>0)X=W[(H-1)%Z];else cW.subVectors(W[0],W[1]).add(W[0]),X=cW;let N=W[H%Z],q=W[(H+1)%Z];if(this.closed||H+2<Z)U=W[(H+2)%Z];else uW.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=uW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let G=this.curveType==="chordal"?0.5:0.25,D=Math.pow(X.distanceToSquared(N),G),R=Math.pow(N.distanceToSquared(q),G),I=Math.pow(q.distanceToSquared(U),G);if(R<0.0001)R=1;if(D<0.0001)D=R;if(I<0.0001)I=R;QQ.initNonuniformCatmullRom(X.x,N.x,q.x,U.x,D,R,I),$Q.initNonuniformCatmullRom(X.y,N.y,q.y,U.y,D,R,I),WQ.initNonuniformCatmullRom(X.z,N.z,q.z,U.z,D,R,I)}else if(this.curveType==="catmullrom")QQ.initCatmullRom(X.x,N.x,q.x,U.x,this.tension),$Q.initCatmullRom(X.y,N.y,q.y,U.y,this.tension),WQ.initCatmullRom(X.z,N.z,q.z,U.z,this.tension);return $.set(QQ.calc(Y),$Q.calc(Y),WQ.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new j().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function nW(J,Q,$,W,Z){let K=(W-Q)*0.5,H=(Z-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*W+K+H)*X+(-3*$+3*W-2*K-H)*Y+K*J+$}function MY(J,Q){let $=1-J;return $*$*Q}function kY(J,Q){return 2*(1-J)*J*Q}function LY(J,Q){return J*J*Q}function i8(J,Q,$,W){return MY(J,Q)+kY(J,$)+LY(J,W)}function VY(J,Q){let $=1-J;return $*$*$*Q}function BY(J,Q){let $=1-J;return 3*$*$*J*Q}function zY(J,Q){return 3*(1-J)*J*J*Q}function IY(J,Q){return J*J*J*Q}function o8(J,Q,$,W,Z){return VY(J,Q)+BY(J,$)+zY(J,W)+IY(J,Z)}class k6 extends dJ{constructor(J=new X0,Q=new X0,$=new X0,W=new X0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new X0){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(o8(J,W.x,Z.x,K.x,H.x),o8(J,W.y,Z.y,K.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class T$ extends dJ{constructor(J=new j,Q=new j,$=new j,W=new j){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new j){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(o8(J,W.x,Z.x,K.x,H.x),o8(J,W.y,Z.y,K.y,H.y),o8(J,W.z,Z.z,K.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class L6 extends dJ{constructor(J=new X0,Q=new X0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new X0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new X0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class S$ extends dJ{constructor(J=new j,Q=new j){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new j){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new j){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class V6 extends dJ{constructor(J=new X0,Q=new X0,$=new X0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new X0){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(i8(J,W.x,Z.x,K.x),i8(J,W.y,Z.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class B6 extends dJ{constructor(J=new j,Q=new j,$=new j){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new j){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(i8(J,W.x,Z.x,K.x),i8(J,W.y,Z.y,K.y),i8(J,W.z,Z.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class z6 extends dJ{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new X0){let $=Q,W=this.points,Z=(W.length-1)*J,K=Math.floor(Z),H=Z-K,Y=W[K===0?K:K-1],X=W[K],U=W[K>W.length-2?W.length-1:K+1],N=W[K>W.length-3?W.length-1:K+2];return $.set(nW(H,Y.x,X.x,U.x,N.x),nW(H,Y.y,X.y,U.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new X0().fromArray(W))}return this}}var YQ=Object.freeze({__proto__:null,ArcCurve:P$,CatmullRomCurve3:w$,CubicBezierCurve:k6,CubicBezierCurve3:T$,EllipseCurve:N7,LineCurve:L6,LineCurve3:S$,QuadraticBezierCurve:V6,QuadraticBezierCurve3:B6,SplineCurve:z6});class j$ extends dJ{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new YQ[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),W=this.getCurveLengths(),Z=0;while(Z<W.length){if(W[Z]>=$){let K=W[Z]-$,H=this.curves[Z],Y=H.getLength(),X=Y===0?0:1-K/Y;return H.getPointAt(X,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,W=this.curves.length;$<W;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let W=0,Z=this.curves;W<Z.length;W++){let K=Z[W],H=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,Y=K.getPoints(H);for(let X=0;X<Y.length;X++){let U=Y[X];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(W.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let W=this.curves[Q];J.curves.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(new YQ[W.type]().fromJSON(W))}return this.cacheLengths=null,this}}class r7 extends j${constructor(J){super();if(this.type="Path",this.currentPoint=new X0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new L6(this.currentPoint.clone(),new X0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,W){let Z=new V6(this.currentPoint.clone(),new X0(J,Q),new X0($,W));return this.curves.push(Z),this.currentPoint.set($,W),this}bezierCurveTo(J,Q,$,W,Z,K){let H=new k6(this.currentPoint.clone(),new X0(J,Q),new X0($,W),new X0(Z,K));return this.curves.push(H),this.currentPoint.set(Z,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new z6(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,W,Z,K){let H=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+H,Q+Y,$,W,Z,K),this}absarc(J,Q,$,W,Z,K){return this.absellipse(J,Q,$,$,W,Z,K),this}ellipse(J,Q,$,W,Z,K,H,Y){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Q+U,$,W,Z,K,H,Y),this}absellipse(J,Q,$,W,Z,K,H,Y){let X=new N7(J,Q,$,W,Z,K,H,Y);if(this.curves.length>0){let N=X.getPoint(0);if(!N.equals(this.currentPoint))this.lineTo(N.x,N.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class y$ extends r7{constructor(J){super(J);this.uuid=V9(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,W=this.holes.length;$<W;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let W=this.holes[Q];J.holes.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(new r7().fromJSON(W))}return this}}function AY(J,Q,$=2){let W=Q&&Q.length,Z=W?Q[0]*$:J.length,K=DK(J,0,Z,$,!0),H=[];if(!K||K.next===K.prev)return H;let Y,X,U;if(W)K=TY(J,Q,K,$);if(J.length>80*$){Y=J[0],X=J[1];let N=Y,q=X;for(let G=$;G<Z;G+=$){let D=J[G],R=J[G+1];if(D<Y)Y=D;if(R<X)X=R;if(D>N)N=D;if(R>q)q=R}U=Math.max(N-Y,q-X),U=U!==0?32767/U:0}return e8(K,H,$,Y,X,U,0),H}function DK(J,Q,$,W,Z){let K;if(Z===mY(J,Q,$,W)>0)for(let H=Q;H<$;H+=W)K=sW(H/W|0,J[H],J[H+1],K);else for(let H=$-W;H>=Q;H-=W)K=sW(H/W|0,J[H],J[H+1],K);if(K&&P8(K,K.next))Q7(K),K=K.next;return K}function i9(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,W;do if(W=!1,!$.steiner&&(P8($,$.next)||KJ($.prev,$,$.next)===0)){if(Q7($),$=Q=$.prev,$===$.next)break;W=!0}else $=$.next;while(W||$!==Q);return Q}function e8(J,Q,$,W,Z,K,H){if(!J)return;if(!H&&K)fY(J,W,Z,K);let Y=J;while(J.prev!==J.next){let{prev:X,next:U}=J;if(K?PY(J,W,Z,K):_Y(J)){Q.push(X.i,J.i,U.i),Q7(J),J=U.next,Y=U.next;continue}if(J=U,J===Y){if(!H)e8(i9(J),Q,$,W,Z,K,1);else if(H===1)J=CY(i9(J),Q),e8(J,Q,$,W,Z,K,2);else if(H===2)wY(J,Q,$,W,Z,K);break}}}function _Y(J){let Q=J.prev,$=J,W=J.next;if(KJ(Q,$,W)>=0)return!1;let Z=Q.x,K=$.x,H=W.x,Y=Q.y,X=$.y,U=W.y,N=Math.min(Z,K,H),q=Math.min(Y,X,U),G=Math.max(Z,K,H),D=Math.max(Y,X,U),R=W.next;while(R!==Q){if(R.x>=N&&R.x<=G&&R.y>=q&&R.y<=D&&c8(Z,Y,K,X,H,U,R.x,R.y)&&KJ(R.prev,R,R.next)>=0)return!1;R=R.next}return!0}function PY(J,Q,$,W){let Z=J.prev,K=J,H=J.next;if(KJ(Z,K,H)>=0)return!1;let Y=Z.x,X=K.x,U=H.x,N=Z.y,q=K.y,G=H.y,D=Math.min(Y,X,U),R=Math.min(N,q,G),I=Math.max(Y,X,U),F=Math.max(N,q,G),E=XQ(D,R,Q,$,W),B=XQ(I,F,Q,$,W),z=J.prevZ,L=J.nextZ;while(z&&z.z>=E&&L&&L.z<=B){if(z.x>=D&&z.x<=I&&z.y>=R&&z.y<=F&&z!==Z&&z!==H&&c8(Y,N,X,q,U,G,z.x,z.y)&&KJ(z.prev,z,z.next)>=0)return!1;if(z=z.prevZ,L.x>=D&&L.x<=I&&L.y>=R&&L.y<=F&&L!==Z&&L!==H&&c8(Y,N,X,q,U,G,L.x,L.y)&&KJ(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(z&&z.z>=E){if(z.x>=D&&z.x<=I&&z.y>=R&&z.y<=F&&z!==Z&&z!==H&&c8(Y,N,X,q,U,G,z.x,z.y)&&KJ(z.prev,z,z.next)>=0)return!1;z=z.prevZ}while(L&&L.z<=B){if(L.x>=D&&L.x<=I&&L.y>=R&&L.y<=F&&L!==Z&&L!==H&&c8(Y,N,X,q,U,G,L.x,L.y)&&KJ(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function CY(J,Q){let $=J;do{let W=$.prev,Z=$.next.next;if(!P8(W,Z)&&RK(W,$,$.next,Z)&&J7(W,Z)&&J7(Z,W))Q.push(W.i,$.i,Z.i),Q7($),Q7($.next),$=J=Z;$=$.next}while($!==J);return i9($)}function wY(J,Q,$,W,Z,K){let H=J;do{let Y=H.next.next;while(Y!==H.prev){if(H.i!==Y.i&&xY(H,Y)){let X=MK(H,Y);H=i9(H,H.next),X=i9(X,X.next),e8(H,Q,$,W,Z,K,0),e8(X,Q,$,W,Z,K,0);return}Y=Y.next}H=H.next}while(H!==J)}function TY(J,Q,$,W){let Z=[];for(let K=0,H=Q.length;K<H;K++){let Y=Q[K]*W,X=K<H-1?Q[K+1]*W:J.length,U=DK(J,Y,X,W,!1);if(U===U.next)U.steiner=!0;Z.push(bY(U))}Z.sort(SY);for(let K=0;K<Z.length;K++)$=jY(Z[K],$);return $}function SY(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let W=(J.next.y-J.y)/(J.next.x-J.x),Z=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=W-Z}}return $}function jY(J,Q){let $=yY(J,Q);if(!$)return Q;let W=MK($,J);return i9(W,W.next),i9($,$.next)}function yY(J,Q){let $=Q,W=J.x,Z=J.y,K=-1/0,H;if(P8(J,$))return $;do{if(P8(J,$.next))return $.next;else if(Z<=$.y&&Z>=$.next.y&&$.next.y!==$.y){let q=$.x+(Z-$.y)*($.next.x-$.x)/($.next.y-$.y);if(q<=W&&q>K){if(K=q,H=$.x<$.next.x?$:$.next,q===W)return H}}$=$.next}while($!==Q);if(!H)return null;let Y=H,X=H.x,U=H.y,N=1/0;$=H;do{if(W>=$.x&&$.x>=X&&W!==$.x&&OK(Z<U?W:K,Z,X,U,Z<U?K:W,Z,$.x,$.y)){let q=Math.abs(Z-$.y)/(W-$.x);if(J7($,J)&&(q<N||q===N&&($.x>H.x||$.x===H.x&&vY(H,$))))H=$,N=q}$=$.next}while($!==Y);return H}function vY(J,Q){return KJ(J.prev,J,Q.prev)<0&&KJ(Q.next,J,J.next)<0}function fY(J,Q,$,W){let Z=J;do{if(Z.z===0)Z.z=XQ(Z.x,Z.y,Q,$,W);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,hY(Z)}function hY(J){let Q,$=1;do{let W=J,Z;J=null;let K=null;Q=0;while(W){Q++;let H=W,Y=0;for(let U=0;U<$;U++)if(Y++,H=H.nextZ,!H)break;let X=$;while(Y>0||X>0&&H){if(Y!==0&&(X===0||!H||W.z<=H.z))Z=W,W=W.nextZ,Y--;else Z=H,H=H.nextZ,X--;if(K)K.nextZ=Z;else J=Z;Z.prevZ=K,K=Z}W=H}K.nextZ=null,$*=2}while(Q>1);return J}function XQ(J,Q,$,W,Z){return J=(J-$)*Z|0,Q=(Q-W)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function bY(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function OK(J,Q,$,W,Z,K,H,Y){return(Z-H)*(Q-Y)>=(J-H)*(K-Y)&&(J-H)*(W-Y)>=($-H)*(Q-Y)&&($-H)*(K-Y)>=(Z-H)*(W-Y)}function c8(J,Q,$,W,Z,K,H,Y){return!(J===H&&Q===Y)&&OK(J,Q,$,W,Z,K,H,Y)}function xY(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!gY(J,Q)&&(J7(J,Q)&&J7(Q,J)&&pY(J,Q)&&(KJ(J.prev,J,Q.prev)||KJ(J,Q.prev,Q))||P8(J,Q)&&KJ(J.prev,J,J.next)>0&&KJ(Q.prev,Q,Q.next)>0)}function KJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function P8(J,Q){return J.x===Q.x&&J.y===Q.y}function RK(J,Q,$,W){let Z=c7(KJ(J,Q,$)),K=c7(KJ(J,Q,W)),H=c7(KJ($,W,J)),Y=c7(KJ($,W,Q));if(Z!==K&&H!==Y)return!0;if(Z===0&&u7(J,$,Q))return!0;if(K===0&&u7(J,W,Q))return!0;if(H===0&&u7($,J,W))return!0;if(Y===0&&u7($,Q,W))return!0;return!1}function u7(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function c7(J){return J>0?1:J<0?-1:0}function gY(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&RK($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function J7(J,Q){return KJ(J.prev,J,J.next)<0?KJ(J,Q,J.next)>=0&&KJ(J,J.prev,Q)>=0:KJ(J,Q,J.prev)<0||KJ(J,J.next,Q)<0}function pY(J,Q){let $=J,W=!1,Z=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if($.y>K!==$.next.y>K&&$.next.y!==$.y&&Z<($.next.x-$.x)*(K-$.y)/($.next.y-$.y)+$.x)W=!W;$=$.next}while($!==J);return W}function MK(J,Q){let $=UQ(J.i,J.x,J.y),W=UQ(Q.i,Q.x,Q.y),Z=J.next,K=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,W.next=$,$.prev=W,K.next=W,W.prev=K,W}function sW(J,Q,$,W){let Z=UQ(J,Q,$);if(!W)Z.prev=Z,Z.next=Z;else Z.next=W.next,Z.prev=W,W.next.prev=Z,W.next=Z;return Z}function Q7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function UQ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mY(J,Q,$,W){let Z=0;for(let K=Q,H=$-W;K<$;K+=W)Z+=(J[H]-J[K])*(J[K+1]+J[H+1]),H=K;return Z}class kK{static triangulate(J,Q,$=2){return AY(J,Q,$)}}class A8{static area(J){let Q=J.length,$=0;for(let W=Q-1,Z=0;Z<Q;W=Z++)$+=J[W].x*J[Z].y-J[Z].x*J[W].y;return $*0.5}static isClockWise(J){return A8.area(J)<0}static triangulateShape(J,Q){let $=[],W=[],Z=[];iW(J),oW($,J);let K=J.length;Q.forEach(iW);for(let Y=0;Y<Q.length;Y++)W.push(K),K+=Q[Y].length,oW($,Q[Y]);let H=kK.triangulate($,W);for(let Y=0;Y<H.length;Y+=3)Z.push(H.slice(Y,Y+3));return Z}}function iW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function oW(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class v$ extends M6{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,W=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(W,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new v$(J.radius,J.detail)}}class f$ extends UJ{constructor(J=[new X0(0,-0.5),new X0(0.5,0),new X0(0,0.5)],Q=12,$=0,W=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:W},Q=Math.floor(Q),W=j0(W,0,Math.PI*2);let Z=[],K=[],H=[],Y=[],X=[],U=1/Q,N=new j,q=new X0,G=new j,D=new j,R=new j,I=0,F=0;for(let E=0;E<=J.length-1;E++)switch(E){case 0:I=J[E+1].x-J[E].x,F=J[E+1].y-J[E].y,G.x=F*1,G.y=-I,G.z=F*0,R.copy(G),G.normalize(),Y.push(G.x,G.y,G.z);break;case J.length-1:R.normalize(),Y.push(R.x,R.y,R.z);break;default:I=J[E+1].x-J[E].x,F=J[E+1].y-J[E].y,G.x=F*1,G.y=-I,G.z=F*0,D.copy(G),G.x+=R.x,G.y+=R.y,G.z+=R.z,G.normalize(),Y.push(G.x,G.y,G.z),R.copy(D)}for(let E=0;E<=Q;E++){let B=$+E*U*W,z=Math.sin(B),L=Math.cos(B);for(let A=0;A<=J.length-1;A++){N.x=J[A].x*z,N.y=J[A].y,N.z=J[A].x*L,K.push(N.x,N.y,N.z),q.x=E/Q,q.y=A/(J.length-1),H.push(q.x,q.y);let P=Y[3*A+0]*z,O=Y[3*A+1],V=Y[3*A+0]*L;X.push(P,O,V)}}for(let E=0;E<Q;E++)for(let B=0;B<J.length-1;B++){let z=B+E*J.length,L=z,A=z+J.length,P=z+J.length+1,O=z+1;Z.push(L,A,O),Z.push(P,O,A)}this.setIndex(Z),this.setAttribute("position",new g0(K,3)),this.setAttribute("uv",new g0(H,2)),this.setAttribute("normal",new g0(X,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new f$(J.points,J.segments,J.phiStart,J.phiLength)}}class E7 extends UJ{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,H=Math.floor($),Y=Math.floor(W),X=H+1,U=Y+1,N=J/H,q=Q/Y,G=[],D=[],R=[],I=[];for(let F=0;F<U;F++){let E=F*q-K;for(let B=0;B<X;B++){let z=B*N-Z;D.push(z,-E,0),R.push(0,0,1),I.push(B/H),I.push(1-F/Y)}}for(let F=0;F<Y;F++)for(let E=0;E<H;E++){let B=E+X*F,z=E+X*(F+1),L=E+1+X*(F+1),A=E+1+X*F;G.push(B,z,A),G.push(z,L,A)}this.setIndex(G),this.setAttribute("position",new g0(D,3)),this.setAttribute("normal",new g0(R,3)),this.setAttribute("uv",new g0(I,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new E7(J.width,J.height,J.widthSegments,J.heightSegments)}}class h$ extends UJ{constructor(J=0.5,Q=1,$=32,W=1,Z=0,K=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:W,thetaStart:Z,thetaLength:K},$=Math.max(3,$),W=Math.max(1,W);let H=[],Y=[],X=[],U=[],N=J,q=(Q-J)/W,G=new j,D=new X0;for(let R=0;R<=W;R++){for(let I=0;I<=$;I++){let F=Z+I/$*K;G.x=N*Math.cos(F),G.y=N*Math.sin(F),Y.push(G.x,G.y,G.z),X.push(0,0,1),D.x=(G.x/Q+1)/2,D.y=(G.y/Q+1)/2,U.push(D.x,D.y)}N+=q}for(let R=0;R<W;R++){let I=R*($+1);for(let F=0;F<$;F++){let E=F+I,B=E,z=E+$+1,L=E+$+2,A=E+1;H.push(B,z,A),H.push(z,L,A)}}this.setIndex(H),this.setAttribute("position",new g0(Y,3)),this.setAttribute("normal",new g0(X,3)),this.setAttribute("uv",new g0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h$(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class b$ extends UJ{constructor(J=new y$([new X0(0,0.5),new X0(-0.5,-0.5),new X0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],W=[],Z=[],K=[],H=0,Y=0;if(Array.isArray(J)===!1)X(J);else for(let U=0;U<J.length;U++)X(J[U]),this.addGroup(H,Y,U),H+=Y,Y=0;this.setIndex($),this.setAttribute("position",new g0(W,3)),this.setAttribute("normal",new g0(Z,3)),this.setAttribute("uv",new g0(K,2));function X(U){let N=W.length/3,q=U.extractPoints(Q),G=q.shape,D=q.holes;if(A8.isClockWise(G)===!1)G=G.reverse();for(let I=0,F=D.length;I<F;I++){let E=D[I];if(A8.isClockWise(E)===!0)D[I]=E.reverse()}let R=A8.triangulateShape(G,D);for(let I=0,F=D.length;I<F;I++){let E=D[I];G=G.concat(E)}for(let I=0,F=G.length;I<F;I++){let E=G[I];W.push(E.x,E.y,0),Z.push(0,0,1),K.push(E.x,E.y)}for(let I=0,F=R.length;I<F;I++){let E=R[I],B=E[0]+N,z=E[1]+N,L=E[2]+N;$.push(B,z,L),Y+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return lY(Q,J)}static fromJSON(J,Q){let $=[];for(let W=0,Z=J.shapes.length;W<Z;W++){let K=Q[J.shapes[W]];$.push(K)}return new b$($,J.curveSegments)}}function lY(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Z=J[$];Q.shapes.push(Z.uuid)}else Q.shapes.push(J.uuid);return Q}class x$ extends UJ{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(K+H,Math.PI),X=0,U=[],N=new j,q=new j,G=[],D=[],R=[],I=[];for(let F=0;F<=$;F++){let E=[],B=F/$,z=K+B*H,L=J*Math.cos(z),A=Math.sqrt(J*J-L*L),P=0;if(F===0&&K===0)P=0.5/Q;else if(F===$&&Y===Math.PI)P=-0.5/Q;for(let O=0;O<=Q;O++){let V=O/Q,C=W+V*Z;N.x=-A*Math.cos(C),N.y=L,N.z=A*Math.sin(C),D.push(N.x,N.y,N.z),q.copy(N).normalize(),R.push(q.x,q.y,q.z),I.push(V+P,1-B),E.push(X++)}U.push(E)}for(let F=0;F<$;F++)for(let E=0;E<Q;E++){let B=U[F][E+1],z=U[F][E],L=U[F+1][E],A=U[F+1][E+1];if(F!==0||K>0)G.push(B,z,A);if(F!==$-1||Y<Math.PI)G.push(z,L,A)}this.setIndex(G),this.setAttribute("position",new g0(D,3)),this.setAttribute("normal",new g0(R,3)),this.setAttribute("uv",new g0(I,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new x$(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class g$ extends UJ{constructor(J=1,Q=0.4,$=12,W=48,Z=Math.PI*2,K=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:W,arc:Z,thetaStart:K,thetaLength:H},$=Math.floor($),W=Math.floor(W);let Y=[],X=[],U=[],N=[],q=new j,G=new j,D=new j;for(let R=0;R<=$;R++){let I=K+R/$*H;for(let F=0;F<=W;F++){let E=F/W*Z;G.x=(J+Q*Math.cos(I))*Math.cos(E),G.y=(J+Q*Math.cos(I))*Math.sin(E),G.z=Q*Math.sin(I),X.push(G.x,G.y,G.z),q.x=J*Math.cos(E),q.y=J*Math.sin(E),D.subVectors(G,q).normalize(),U.push(D.x,D.y,D.z),N.push(F/W),N.push(R/$)}}for(let R=1;R<=$;R++)for(let I=1;I<=W;I++){let F=(W+1)*R+I-1,E=(W+1)*(R-1)+I-1,B=(W+1)*(R-1)+I,z=(W+1)*R+I;Y.push(F,E,z),Y.push(E,B,z)}this.setIndex(Y),this.setAttribute("position",new g0(X,3)),this.setAttribute("normal",new g0(U,3)),this.setAttribute("uv",new g0(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new g$(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class p$ extends UJ{constructor(J=new B6(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),Q=64,$=1,W=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:W,closed:Z};let K=J.computeFrenetFrames(Q,Z);this.tangents=K.tangents,this.normals=K.normals,this.binormals=K.binormals;let H=new j,Y=new j,X=new X0,U=new j,N=[],q=[],G=[],D=[];R(),this.setIndex(D),this.setAttribute("position",new g0(N,3)),this.setAttribute("normal",new g0(q,3)),this.setAttribute("uv",new g0(G,2));function R(){for(let B=0;B<Q;B++)I(B);I(Z===!1?Q:0),E(),F()}function I(B){U=J.getPointAt(B/Q,U);let z=K.normals[B],L=K.binormals[B];for(let A=0;A<=W;A++){let P=A/W*Math.PI*2,O=Math.sin(P),V=-Math.cos(P);Y.x=V*z.x+O*L.x,Y.y=V*z.y+O*L.y,Y.z=V*z.z+O*L.z,Y.normalize(),q.push(Y.x,Y.y,Y.z),H.x=U.x+$*Y.x,H.y=U.y+$*Y.y,H.z=U.z+$*Y.z,N.push(H.x,H.y,H.z)}}function F(){for(let B=1;B<=Q;B++)for(let z=1;z<=W;z++){let L=(W+1)*(B-1)+(z-1),A=(W+1)*B+(z-1),P=(W+1)*B+z,O=(W+1)*(B-1)+z;D.push(L,A,O),D.push(A,P,O)}}function E(){for(let B=0;B<=Q;B++)for(let z=0;z<=W;z++)X.x=B/Q,X.y=z/W,G.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new p$(new YQ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function e9(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(aW(Z))if(Z.isRenderTargetTexture)C0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(aW(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function CJ(J){let Q={};for(let $=0;$<J.length;$++){let W=e9(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function aW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function dY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function m$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return u0.workingColorSpace}var LK={clone:e9,merge:CJ},uY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class I9 extends eJ{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uY,this.fragmentShader=cY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=e9(J.uniforms),this.uniformsGroups=dY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new h0().setHex(W.value);break;case"v2":this.uniforms[$].value=new X0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new j().fromArray(W.value);break;case"v4":this.uniforms[$].value=new HJ().fromArray(W.value);break;case"m3":this.uniforms[$].value=new y0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new i0().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class l$ extends I9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class d$ extends eJ{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new h0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new h0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new W9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class VK extends d${constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new X0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return j0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new h0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new h0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new h0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return c9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){c9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class BK extends eJ{constructor(J){super();this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(J)}copy(J){return super.copy(J),this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.flatShading=J.flatShading,this}}class zK extends eJ{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new h0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new h0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new W9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class u$ extends eJ{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class c$ extends eJ{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function M8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function n7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class J8{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];$:{J:{let K;Q:{W:if(!(J<W)){for(let H=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=W,W=Q[++$],J<W)break J}K=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(W=Z,Z=Q[--$-1],J>=Z)break J}K=$,$=0;break Q}break $}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class n$ extends J8{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,H=W[Z],Y=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=W.length-2,H=Q+W[Z]-W[Z+1];break;default:Z=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*$-Q;break;case 2402:K=1,Y=$+W[1]-W[0];break;default:K=J-1,Y=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,N=this._offsetNext,q=this._weightPrev,G=this._weightNext,D=($-Q)/(W-Q),R=D*D,I=R*D,F=-q*I+2*q*R-q*D,E=(1+q)*I+(-1.5-2*q)*R+(-0.5+q)*D+1,B=(-1-G)*I+(1.5+G)*R+0.5*D,z=G*I-G*R;for(let L=0;L!==H;++L)Z[L]=F*K[U+L]+E*K[X+L]+B*K[Y+L]+z*K[N+L];return Z}}class s$ extends J8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Q)/(W-Q),N=1-U;for(let q=0;q!==H;++q)Z[q]=K[X+q]*N+K[Y+q]*U;return Z}}class i$ extends J8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class o$ extends J8{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,N=this.outTangents;if(!U||!N){let D=($-Q)/(W-Q),R=1-D;for(let I=0;I!==H;++I)Z[I]=K[X+I]*R+K[Y+I]*D;return Z}let q=H*2,G=J-1;for(let D=0;D!==H;++D){let R=K[X+D],I=K[Y+D],F=G*q+D*2,E=N[F],B=N[F+1],z=J*q+D*2,L=U[z],A=U[z+1],P=sY($,Q,E,L,W);Z[D]=IK(P,R,B,A,I)}return Z}}function IK(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function nY(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function sY(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=IK(K,Q,$,W,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=nY(K,Q,$,W,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class uJ{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=M8(Q,this.TimeBufferType),this.values=M8($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:M8(J.times,Array),values:M8(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(n7(J.settings))$.settings={inTangents:M8(J.settings.inTangents,Array),outTangents:M8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new i$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new s$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new n$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new o$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return C0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(n7(this.settings))rW(this.settings.inTangents,J),rW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(n7(this.settings))tW(this.settings.inTangents,J),tW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)S0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)S0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){S0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){S0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if(W!==void 0){if(yH(W))for(let H=0,Y=W.length;H!==Y;++H){let X=W[H];if(isNaN(X)){S0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!W){let N=H*$,q=N-$,G=N+$;for(let D=0;D!==$;++D){let R=Q[N+D];if(R!==Q[q+D]||R!==Q[G+D]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let N=H*$,q=K*$;for(let G=0;G!==$;++G)Q[q+G]=Q[N+G]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*$,Y=K*$,X=0;X!==$;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,n7(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function rW(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function tW(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}uJ.prototype.ValueTypeName="";uJ.prototype.TimeBufferType=Float32Array;uJ.prototype.ValueBufferType=Float32Array;uJ.prototype.DefaultInterpolation=2301;class Q8 extends uJ{constructor(J,Q,$){super(J,Q,$)}}Q8.prototype.ValueTypeName="bool";Q8.prototype.ValueBufferType=Array;Q8.prototype.DefaultInterpolation=2300;Q8.prototype.InterpolantFactoryMethodLinear=void 0;Q8.prototype.InterpolantFactoryMethodSmooth=void 0;class a$ extends uJ{constructor(J,Q,$,W){super(J,Q,$,W)}}a$.prototype.ValueTypeName="color";class r$ extends uJ{constructor(J,Q,$,W){super(J,Q,$,W)}}r$.prototype.ValueTypeName="number";class t$ extends J8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=($-Q)/(W-Q),X=J*H;for(let U=X+H;X!==U;X+=4)B9.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class I6 extends uJ{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new t$(this.times,this.values,this.getValueSize(),J)}}I6.prototype.ValueTypeName="quaternion";I6.prototype.InterpolantFactoryMethodSmooth=void 0;class $8 extends uJ{constructor(J,Q,$){super(J,Q,$)}}$8.prototype.ValueTypeName="string";$8.prototype.ValueBufferType=Array;$8.prototype.DefaultInterpolation=2300;$8.prototype.InterpolantFactoryMethodLinear=void 0;$8.prototype.InterpolantFactoryMethodSmooth=void 0;class e$ extends uJ{constructor(J,Q,$,W){super(J,Q,$,W)}}e$.prototype.ValueTypeName="vector";class JW{constructor(J,Q,$){let W=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,H);if(K===H){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,N){return X.push(U,N),this},this.removeHandler=function(U){let N=X.indexOf(U);if(N!==-1)X.splice(N,2);return this},this.getHandler=function(U){for(let N=0,q=X.length;N<q;N+=2){let G=X[N],D=X[N+1];if(G.global)G.lastIndex=0;if(G.test(U))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var AK=new JW;class QW{constructor(J){if(this.manager=J!==void 0?J:AK,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}QW.DEFAULT_MATERIAL_NAME="__DEFAULT";class b9 extends YJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new h0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class _K extends b9{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(YJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new h0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var ZQ=new i0,eW=new j,JZ=new j;class q7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new i0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new s9,this._frameExtents=new X0(1,1),this._viewportCount=1,this._viewports=[new HJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;eW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(eW),JZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(JZ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){ZQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(ZQ,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,H=W?W.w/Z.y:1,Y=W?W.x/Z.x:0,X=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(ZQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var s7=new j,i7=new B9,Q9=new j;class A6 extends YJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new i0,this.projectionMatrix=new i0,this.projectionMatrixInverse=new i0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(s7,i7,Q9),Q9.x===1&&Q9.y===1&&Q9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(s7,i7,Q9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(s7,i7,Q9),Q9.x===1&&Q9.y===1&&Q9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(s7,i7,Q9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var T9=new j,QZ=new X0,$Z=new X0;class vJ extends A6{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=n9*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(n8*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return n9*2*Math.atan(Math.tan(n8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){T9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(T9.x,T9.y).multiplyScalar(-J/T9.z),T9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(T9.x,T9.y).multiplyScalar(-J/T9.z)}getViewSize(J,Q){return this.getViewBounds(J,QZ,$Z),Q.subVectors($Z,QZ)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(n8*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*W/Y,Q-=K.offsetY*$/X,W*=K.width/Y,$*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class PK extends q7{constructor(){super(new vJ(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=n9*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if($!==Q.fov||W!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=W,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class CK extends b9{constructor(J,Q,$=0,W=Math.PI/3,Z=0,K=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(YJ.DEFAULT_UP),this.updateMatrix(),this.target=new YJ,this.distance=$,this.angle=W,this.penumbra=Z,this.decay=K,this.map=null,this.shadow=new PK}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class wK extends q7{constructor(){super(new vJ(90,1,0.5,500));this.isPointLightShadow=!0}}class TK extends b9{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new wK}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class _6 extends A6{constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,H=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class SK extends q7{constructor(){super(new _6(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class jK extends b9{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(YJ.DEFAULT_UP),this.updateMatrix(),this.target=new YJ,this.shadow=new SK}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class yK extends b9{constructor(J,Q,$=10,W=10){super(J,Q);this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=$,this.height=W}get power(){return this.intensity*this.width*this.height*Math.PI}set power(J){this.intensity=J/(this.width*this.height*Math.PI)}copy(J){return super.copy(J),this.width=J.width,this.height=J.height,this}toJSON(J){let Q=super.toJSON(J);return Q.object.width=this.width,Q.object.height=this.height,Q}}class $W{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let J=0;J<9;J++)this.coefficients.push(new j)}set(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].copy(J[Q]);return this}zero(){for(let J=0;J<9;J++)this.coefficients[J].set(0,0,0);return this}getAt(J,Q){let{x:$,y:W,z:Z}=J,K=this.coefficients;return Q.copy(K[0]).multiplyScalar(0.282095),Q.addScaledVector(K[1],0.488603*W),Q.addScaledVector(K[2],0.488603*Z),Q.addScaledVector(K[3],0.488603*$),Q.addScaledVector(K[4],1.092548*($*W)),Q.addScaledVector(K[5],1.092548*(W*Z)),Q.addScaledVector(K[6],0.315392*(3*Z*Z-1)),Q.addScaledVector(K[7],1.092548*($*Z)),Q.addScaledVector(K[8],0.546274*($*$-W*W)),Q}getIrradianceAt(J,Q){let{x:$,y:W,z:Z}=J,K=this.coefficients;return Q.copy(K[0]).multiplyScalar(0.886227),Q.addScaledVector(K[1],1.023328*W),Q.addScaledVector(K[2],1.023328*Z),Q.addScaledVector(K[3],1.023328*$),Q.addScaledVector(K[4],0.858086*$*W),Q.addScaledVector(K[5],0.858086*W*Z),Q.addScaledVector(K[6],0.743125*Z*Z-0.247708),Q.addScaledVector(K[7],0.858086*$*Z),Q.addScaledVector(K[8],0.429043*($*$-W*W)),Q}add(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].add(J.coefficients[Q]);return this}addScaledSH(J,Q){for(let $=0;$<9;$++)this.coefficients[$].addScaledVector(J.coefficients[$],Q);return this}scale(J){for(let Q=0;Q<9;Q++)this.coefficients[Q].multiplyScalar(J);return this}lerp(J,Q){for(let $=0;$<9;$++)this.coefficients[$].lerp(J.coefficients[$],Q);return this}equals(J){for(let Q=0;Q<9;Q++)if(!this.coefficients[Q].equals(J.coefficients[Q]))return!1;return!0}copy(J){return this.set(J.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(J,Q=0){let $=this.coefficients;for(let W=0;W<9;W++)$[W].fromArray(J,Q+W*3);return this}toArray(J=[],Q=0){let $=this.coefficients;for(let W=0;W<9;W++)$[W].toArray(J,Q+W*3);return J}static getBasisAt(J,Q){let{x:$,y:W,z:Z}=J;Q[0]=0.282095,Q[1]=0.488603*W,Q[2]=0.488603*Z,Q[3]=0.488603*$,Q[4]=1.092548*$*W,Q[5]=1.092548*W*Z,Q[6]=0.315392*(3*Z*Z-1),Q[7]=1.092548*$*Z,Q[8]=0.546274*($*$-W*W)}}class vK extends b9{constructor(J=new $W,Q=1){super(void 0,Q);this.isLightProbe=!0,this.type="LightProbe",this.sh=J}copy(J){return super.copy(J),this.sh.copy(J.sh),this}toJSON(J){let Q=super.toJSON(J);return Q.object.sh=this.sh.toArray(),Q}}class fK extends UJ{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(J){return super.copy(J),this.instanceCount=J.instanceCount,this}toJSON(){let J=super.toJSON();return J.instanceCount=this.instanceCount,J.isInstancedBufferGeometry=!0,J}}var k8=-90,L8=1;class F7 extends YJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new vJ(k8,L8,J,Q);W.layers=this.layers,this.add(W);let Z=new vJ(k8,L8,J,Q);Z.layers=this.layers,this.add(Z);let K=new vJ(k8,L8,J,Q);K.layers=this.layers,this.add(K);let H=new vJ(k8,L8,J,Q);H.layers=this.layers,this.add(H);let Y=new vJ(k8,L8,J,Q);Y.layers=this.layers,this.add(Y);let X=new vJ(k8,L8,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,N=J.getRenderTarget(),q=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let R=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let I=!1;if(J.isWebGLRenderer===!0)I=J.state.buffers.depth.getReversed();else I=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=R,J.setRenderTarget($,5,W),I&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(N,q,G),J.xr.enabled=D,$.texture.needsPMREMUpdate=!0}}class WW extends vJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var ZW="\\[\\]\\.:\\/",iY=new RegExp("["+ZW+"]","g"),KW="[^"+ZW+"]",oY="[^"+ZW.replace("\\.","")+"]",aY=/((?:WC+[\/:])*)/.source.replace("WC",KW),rY=/(WCOD+)?/.source.replace("WCOD",oY),tY=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",KW),eY=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",KW),JX=new RegExp("^"+aY+rY+tY+eY+"$"),QX=["material","materials","bones","map"];class hK{constructor(J,Q,$){let W=$||a0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class a0{constructor(J,Q,$){this.path=Q,this.parsedPath=$||a0.parseTrackName(Q),this.node=a0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new a0(J,Q,$);else return new a0.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(iY,"")}static parseTrackName(J){let Q=JX.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(QX.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=$(H.children);if(Y)return Y}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=a0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){C0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){S0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){S0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){S0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){S0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){S0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){S0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){S0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[W];if(K===void 0){let X=Q.nodeName;S0("PropertyBinding: Trying to update property for track: "+X+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){S0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){S0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}a0.Composite=hK;a0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};a0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};a0.prototype.GetterByBindingType=[a0.prototype._getValue_direct,a0.prototype._getValue_array,a0.prototype._getValue_arrayElement,a0.prototype._getValue_toArray];a0.prototype.SetterByBindingTypeAndVersioning=[[a0.prototype._setValue_direct,a0.prototype._setValue_direct_setNeedsUpdate,a0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_array,a0.prototype._setValue_array_setNeedsUpdate,a0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_arrayElement,a0.prototype._setValue_arrayElement_setNeedsUpdate,a0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[a0.prototype._setValue_fromArray,a0.prototype._setValue_fromArray_setNeedsUpdate,a0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c5=new Float32Array(1);var WZ=new i0;class bK{constructor(J,Q,$=0,W=1/0){this.ray=new G7(J,Q),this.near=$,this.far=W,this.camera=null,this.layers=new X7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else S0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return WZ.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(WZ),this}intersectObject(J,Q=!0,$=[]){return GQ(J,this,$,Q),$.sort(ZZ),$}intersectObjects(J,Q=!0,$=[]){for(let W=0,Z=J.length;W<Z;W++)GQ(J[W],this,$,Q);return $.sort(ZZ),$}}function ZZ(J,Q){return J.distance-Q.distance}function GQ(J,Q,$,W){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&W===!0){let K=J.children;for(let H=0,Y=K.length;H<Y;H++)GQ(K[H],Q,$,!0)}}class xK{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}var KZ=new j,o7=new j,V8=new j,B8=new j,KQ=new j,$X=new j,WX=new j;class gK{constructor(J=new j,Q=new j){this.start=J,this.end=Q}set(J,Q){return this.start.copy(J),this.end.copy(Q),this}copy(J){return this.start.copy(J.start),this.end.copy(J.end),this}getCenter(J){return J.addVectors(this.start,this.end).multiplyScalar(0.5)}delta(J){return J.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(J,Q){return this.delta(Q).multiplyScalar(J).add(this.start)}closestPointToPointParameter(J,Q){KZ.subVectors(J,this.start),o7.subVectors(this.end,this.start);let $=o7.dot(o7);if($===0)return 0;let Z=o7.dot(KZ)/$;if(Q)Z=j0(Z,0,1);return Z}closestPointToPoint(J,Q,$){let W=this.closestPointToPointParameter(J,Q);return this.delta($).multiplyScalar(W).add(this.start)}distanceSqToLine3(J,Q=$X,$=WX){let Z,K,H=this.start,Y=J.start,X=this.end,U=J.end;V8.subVectors(X,H),B8.subVectors(U,Y),KQ.subVectors(H,Y);let N=V8.dot(V8),q=B8.dot(B8),G=B8.dot(KQ);if(N<=0.00000000000000010000000000000001&&q<=0.00000000000000010000000000000001)return Q.copy(H),$.copy(Y),Q.distanceToSquared($);if(N<=0.00000000000000010000000000000001)Z=0,K=G/q,K=j0(K,0,1);else{let D=V8.dot(KQ);if(q<=0.00000000000000010000000000000001)K=0,Z=j0(-D/N,0,1);else{let R=V8.dot(B8),I=N*q-R*R;if(I!==0)Z=j0((R*G-D*q)/I,0,1);else Z=0;if(K=(R*Z+G)/q,K<0)K=0,Z=j0(-D/N,0,1);else if(K>1)K=1,Z=j0((R-D)/N,0,1)}}return Q.copy(H).addScaledVector(V8,Z),$.copy(Y).addScaledVector(B8,K),Q.distanceToSquared($)}applyMatrix4(J){return this.start.applyMatrix4(J),this.end.applyMatrix4(J),this}equals(J){return J.start.equals(this.start)&&J.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function HW(J,Q,$,W){let Z=ZX(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function ZX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)C0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function YH(){let J=null,Q=!1,$=null,W=null;function Z(K,H){W=J.requestAnimationFrame(Z),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function KX(J){let Q=new WeakMap;function $(Y,X){let{array:U,usage:N}=Y,q=U.byteLength,G=J.createBuffer();J.bindBuffer(X,G),J.bufferData(X,U,N),Y.onUploadCallback();let D;if(U instanceof Float32Array)D=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)D=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(Y.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)D=J.SHORT;else if(U instanceof Uint32Array)D=J.UNSIGNED_INT;else if(U instanceof Int32Array)D=J.INT;else if(U instanceof Int8Array)D=J.BYTE;else if(U instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:G,type:D,bytesPerElement:U.BYTES_PER_ELEMENT,version:Y.version,size:q}}function W(Y,X,U){let{array:N,updateRanges:q}=X;if(J.bindBuffer(U,Y),q.length===0)J.bufferSubData(U,0,N);else{q.sort((D,R)=>D.start-R.start);let G=0;for(let D=1;D<q.length;D++){let R=q[G],I=q[D];if(I.start<=R.start+R.count+1)R.count=Math.max(R.count,I.start+I.count-R.start);else++G,q[G]=I}q.length=G+1;for(let D=0,R=q.length;D<R;D++){let I=q[D];J.bufferSubData(U,I.start*N.BYTES_PER_ELEMENT,N,I.start,I.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function K(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function H(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let N=Q.get(Y);if(!N||N.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let U=Q.get(Y);if(U===void 0)Q.set(Y,$(Y,X));else if(U.version<Y.version){if(U.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,Y,X),U.version=Y.version}}return{get:Z,remove:K,update:H}}var HX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YX=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,XX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,NX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,EX=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FX=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,DX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,MX=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kX=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,LX=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,VX=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,BX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,AX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_X=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,CX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wX=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,TX=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,SX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fX="gl_FragColor = linearToOutputTexel( gl_FragColor );",hX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bX=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gX=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mX=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nX=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oX=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aX=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,rX=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eX=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JU=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QU=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$U=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,WU=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ZU=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,KU=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,HU=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YU=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,XU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UU=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NU=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,DU=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kU=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VU=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,BU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,IU=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,AU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_U=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,CU=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vU=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mU=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lU=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uU=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nU=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iU=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,oU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tU=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eU=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,JG=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,QG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$G=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,WG=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ZG=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,KG=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HG=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XG=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GG=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NG=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,EG=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qG=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,FG=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,DG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OG=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RG=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,MG=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kG=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,LG=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VG=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BG=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zG=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,IG=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AG=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_G=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,PG=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CG=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wG=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,TG=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SG=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jG=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yG=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vG=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fG=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hG=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bG=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xG=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,p0={alphahash_fragment:HX,alphahash_pars_fragment:YX,alphamap_fragment:XX,alphamap_pars_fragment:UX,alphatest_fragment:GX,alphatest_pars_fragment:NX,aomap_fragment:EX,aomap_pars_fragment:qX,batching_pars_vertex:FX,batching_vertex:DX,begin_vertex:OX,beginnormal_vertex:RX,bsdfs:MX,iridescence_fragment:kX,bumpmap_pars_fragment:LX,clipping_planes_fragment:VX,clipping_planes_pars_fragment:BX,clipping_planes_pars_vertex:zX,clipping_planes_vertex:IX,color_fragment:AX,color_pars_fragment:_X,color_pars_vertex:PX,color_vertex:CX,common:wX,defaultnormal_vertex:TX,displacementmap_pars_vertex:SX,displacementmap_vertex:jX,emissivemap_fragment:yX,emissivemap_pars_fragment:vX,colorspace_fragment:fX,colorspace_pars_fragment:hX,envmap_fragment:bX,envmap_common_pars_fragment:xX,envmap_pars_fragment:gX,envmap_pars_vertex:pX,envmap_physical_pars_fragment:rX,envmap_vertex:mX,fog_vertex:lX,fog_pars_vertex:dX,fog_fragment:uX,fog_pars_fragment:cX,gradientmap_pars_fragment:nX,lightmap_pars_fragment:sX,lights_lambert_fragment:iX,lights_lambert_pars_fragment:oX,lights_pars_begin:aX,lights_toon_fragment:tX,lights_toon_pars_fragment:eX,lights_phong_fragment:JU,lights_phong_pars_fragment:QU,lights_physical_fragment:$U,lights_physical_pars_fragment:WU,lights_fragment_begin:ZU,lights_fragment_maps:KU,lights_fragment_end:HU,lightprobes_pars_fragment:YU,logdepthbuf_fragment:XU,logdepthbuf_pars_fragment:UU,logdepthbuf_pars_vertex:GU,logdepthbuf_vertex:NU,map_fragment:EU,map_pars_fragment:qU,map_particle_fragment:FU,map_particle_pars_fragment:DU,metalnessmap_fragment:OU,metalnessmap_pars_fragment:RU,morphinstance_vertex:MU,morphcolor_vertex:kU,morphnormal_vertex:LU,morphtarget_pars_vertex:VU,morphtarget_vertex:BU,normal_fragment_begin:zU,normal_fragment_maps:IU,normal_pars_fragment:AU,normal_pars_vertex:_U,normal_vertex:PU,normalmap_pars_fragment:CU,clearcoat_normal_fragment_begin:wU,clearcoat_normal_fragment_maps:TU,clearcoat_pars_fragment:SU,iridescence_pars_fragment:jU,opaque_fragment:yU,packing:vU,premultiplied_alpha_fragment:fU,project_vertex:hU,dithering_fragment:bU,dithering_pars_fragment:xU,roughnessmap_fragment:gU,roughnessmap_pars_fragment:pU,shadowmap_pars_fragment:mU,shadowmap_pars_vertex:lU,shadowmap_vertex:dU,shadowmask_pars_fragment:uU,skinbase_vertex:cU,skinning_pars_vertex:nU,skinning_vertex:sU,skinnormal_vertex:iU,specularmap_fragment:oU,specularmap_pars_fragment:aU,tonemapping_fragment:rU,tonemapping_pars_fragment:tU,transmission_fragment:eU,transmission_pars_fragment:JG,uv_pars_fragment:QG,uv_pars_vertex:$G,uv_vertex:WG,worldpos_vertex:ZG,background_vert:KG,background_frag:HG,backgroundCube_vert:YG,backgroundCube_frag:XG,cube_vert:UG,cube_frag:GG,depth_vert:NG,depth_frag:EG,distance_vert:qG,distance_frag:FG,equirect_vert:DG,equirect_frag:OG,linedashed_vert:RG,linedashed_frag:MG,meshbasic_vert:kG,meshbasic_frag:LG,meshlambert_vert:VG,meshlambert_frag:BG,meshmatcap_vert:zG,meshmatcap_frag:IG,meshnormal_vert:AG,meshnormal_frag:_G,meshphong_vert:PG,meshphong_frag:CG,meshphysical_vert:wG,meshphysical_frag:TG,meshtoon_vert:SG,meshtoon_frag:jG,points_vert:yG,points_frag:vG,shadow_vert:fG,shadow_frag:hG,sprite_vert:bG,sprite_frag:xG},q0={common:{diffuse:{value:new h0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new y0},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new y0}},envmap:{envMap:{value:null},envMapRotation:{value:new y0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new y0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new y0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new y0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new y0},normalScale:{value:new X0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new y0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new y0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new y0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new y0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new h0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new h0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0},uvTransform:{value:new y0}},sprite:{diffuse:{value:new h0(16777215)},opacity:{value:1},center:{value:new X0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new y0},alphaMap:{value:null},alphaMapTransform:{value:new y0},alphaTest:{value:0}}},X9={basic:{uniforms:CJ([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.fog]),vertexShader:p0.meshbasic_vert,fragmentShader:p0.meshbasic_frag},lambert:{uniforms:CJ([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new h0(0)},envMapIntensity:{value:1}}]),vertexShader:p0.meshlambert_vert,fragmentShader:p0.meshlambert_frag},phong:{uniforms:CJ([q0.common,q0.specularmap,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,q0.lights,{emissive:{value:new h0(0)},specular:{value:new h0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:p0.meshphong_vert,fragmentShader:p0.meshphong_frag},standard:{uniforms:CJ([q0.common,q0.envmap,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.roughnessmap,q0.metalnessmap,q0.fog,q0.lights,{emissive:{value:new h0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:p0.meshphysical_vert,fragmentShader:p0.meshphysical_frag},toon:{uniforms:CJ([q0.common,q0.aomap,q0.lightmap,q0.emissivemap,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.gradientmap,q0.fog,q0.lights,{emissive:{value:new h0(0)}}]),vertexShader:p0.meshtoon_vert,fragmentShader:p0.meshtoon_frag},matcap:{uniforms:CJ([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,q0.fog,{matcap:{value:null}}]),vertexShader:p0.meshmatcap_vert,fragmentShader:p0.meshmatcap_frag},points:{uniforms:CJ([q0.points,q0.fog]),vertexShader:p0.points_vert,fragmentShader:p0.points_frag},dashed:{uniforms:CJ([q0.common,q0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:p0.linedashed_vert,fragmentShader:p0.linedashed_frag},depth:{uniforms:CJ([q0.common,q0.displacementmap]),vertexShader:p0.depth_vert,fragmentShader:p0.depth_frag},normal:{uniforms:CJ([q0.common,q0.bumpmap,q0.normalmap,q0.displacementmap,{opacity:{value:1}}]),vertexShader:p0.meshnormal_vert,fragmentShader:p0.meshnormal_frag},sprite:{uniforms:CJ([q0.sprite,q0.fog]),vertexShader:p0.sprite_vert,fragmentShader:p0.sprite_frag},background:{uniforms:{uvTransform:{value:new y0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:p0.background_vert,fragmentShader:p0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new y0}},vertexShader:p0.backgroundCube_vert,fragmentShader:p0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:p0.cube_vert,fragmentShader:p0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:p0.equirect_vert,fragmentShader:p0.equirect_frag},distance:{uniforms:CJ([q0.common,q0.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:p0.distance_vert,fragmentShader:p0.distance_frag},shadow:{uniforms:CJ([q0.lights,q0.fog,{color:{value:new h0(0)},opacity:{value:1}}]),vertexShader:p0.shadow_vert,fragmentShader:p0.shadow_frag}};X9.physical={uniforms:CJ([X9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new y0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new y0},clearcoatNormalScale:{value:new X0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new y0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new y0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new y0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new y0},sheen:{value:0},sheenColor:{value:new h0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new y0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new y0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new y0},transmissionSamplerSize:{value:new X0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new y0},attenuationDistance:{value:0},attenuationColor:{value:new h0(0)},specularColor:{value:new h0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new y0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new y0},anisotropyVector:{value:new X0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new y0}}]),vertexShader:p0.meshphysical_vert,fragmentShader:p0.meshphysical_frag};var P6={r:0,b:0,g:0},gG=new i0,XH=new y0;XH.set(-1,0,0,0,1,0,0,0,1);function pG(J,Q,$,W,Z,K){let H=new h0(0),Y=Z===!0?0:1,X,U,N=null,q=0,G=null;function D(B){let z=B.isScene===!0?B.background:null;if(z&&z.isTexture){let L=B.backgroundBlurriness>0;z=Q.get(z,L)}return z}function R(B){let z=!1,L=D(B);if(L===null)F(H,Y);else if(L&&L.isColor)F(L,1),z=!0;let A=J.xr.getEnvironmentBlendMode();if(A==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(A==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||z)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function I(B,z){let L=D(z);if(L&&L.isCubeTexture){if(U===void 0)U=new J9(new y8(1,1,1),new I9({name:"BackgroundCubeMaterial",uniforms:e9(X9.backgroundCube.uniforms),vertexShader:X9.backgroundCube.vertexShader,fragmentShader:X9.backgroundCube.fragmentShader,side:fJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(A,P,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=L,U.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(gG.makeRotationFromEuler(z.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(XH);if(U.material.toneMapped=u0.getTransfer(L.colorSpace)!==JJ,N!==L||q!==L.version||G!==J.toneMapping)U.material.needsUpdate=!0,N=L,q=L.version,G=J.toneMapping;U.layers.enableAll(),B.unshift(U,U.geometry,U.material,0,0,null)}else if(L&&L.isTexture){if(X===void 0)X=new J9(new E7(2,2),new I9({name:"BackgroundMaterial",uniforms:e9(X9.background.uniforms),vertexShader:X9.background.vertexShader,fragmentShader:X9.background.fragmentShader,side:w8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(X);if(X.material.uniforms.t2D.value=L,X.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,X.material.toneMapped=u0.getTransfer(L.colorSpace)!==JJ,L.matrixAutoUpdate===!0)L.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(L.matrix),N!==L||q!==L.version||G!==J.toneMapping)X.material.needsUpdate=!0,N=L,q=L.version,G=J.toneMapping;X.layers.enableAll(),B.unshift(X,X.geometry,X.material,0,0,null)}}function F(B,z){B.getRGB(P6,m$(J)),$.buffers.color.setClear(P6.r,P6.g,P6.b,z,K)}function E(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(B,z=1){H.set(B),Y=z,F(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(B){Y=B,F(H,Y)},render:R,addToRenderList:I,dispose:E}}function mG(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=G(null),K=Z,H=!1;function Y(S,g,i,w,c){let a=!1,x=q(S,w,i,g);if(K!==x)K=x,U(K.object);if(a=D(S,w,i,c),a)R(S,w,i,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(a||H){if(H=!1,L(S,g,i,w),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(S){return J.bindVertexArray(S)}function N(S){return J.deleteVertexArray(S)}function q(S,g,i,w){let c=w.wireframe===!0,a=W[g.id];if(a===void 0)a={},W[g.id]=a;let x=S.isInstancedMesh===!0?S.id:0,K0=a[x];if(K0===void 0)K0={},a[x]=K0;let u=K0[i.id];if(u===void 0)u={},K0[i.id]=u;let t=u[c];if(t===void 0)t=G(X()),u[c]=t;return t}function G(S){let g=[],i=[],w=[];for(let c=0;c<$;c++)g[c]=0,i[c]=0,w[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:i,attributeDivisors:w,object:S,attributes:{},index:null}}function D(S,g,i,w){let c=K.attributes,a=g.attributes,x=0,K0=i.getAttributes();for(let u in K0)if(K0[u].location>=0){let $0=c[u],B0=a[u];if(B0===void 0){if(u==="instanceMatrix"&&S.instanceMatrix)B0=S.instanceMatrix;if(u==="instanceColor"&&S.instanceColor)B0=S.instanceColor}if($0===void 0)return!0;if($0.attribute!==B0)return!0;if(B0&&$0.data!==B0.data)return!0;x++}if(K.attributesNum!==x)return!0;if(K.index!==w)return!0;return!1}function R(S,g,i,w){let c={},a=g.attributes,x=0,K0=i.getAttributes();for(let u in K0)if(K0[u].location>=0){let $0=a[u];if($0===void 0){if(u==="instanceMatrix"&&S.instanceMatrix)$0=S.instanceMatrix;if(u==="instanceColor"&&S.instanceColor)$0=S.instanceColor}let B0={};if(B0.attribute=$0,$0&&$0.data)B0.data=$0.data;c[u]=B0,x++}K.attributes=c,K.attributesNum=x,K.index=w}function I(){let S=K.newAttributes;for(let g=0,i=S.length;g<i;g++)S[g]=0}function F(S){E(S,0)}function E(S,g){let{newAttributes:i,enabledAttributes:w,attributeDivisors:c}=K;if(i[S]=1,w[S]===0)J.enableVertexAttribArray(S),w[S]=1;if(c[S]!==g)J.vertexAttribDivisor(S,g),c[S]=g}function B(){let{newAttributes:S,enabledAttributes:g}=K;for(let i=0,w=g.length;i<w;i++)if(g[i]!==S[i])J.disableVertexAttribArray(i),g[i]=0}function z(S,g,i,w,c,a,x){if(x===!0)J.vertexAttribIPointer(S,g,i,c,a);else J.vertexAttribPointer(S,g,i,w,c,a)}function L(S,g,i,w){I();let c=w.attributes,a=i.getAttributes(),x=g.defaultAttributeValues;for(let K0 in a){let u=a[K0];if(u.location>=0){let t=c[K0];if(t===void 0){if(K0==="instanceMatrix"&&S.instanceMatrix)t=S.instanceMatrix;if(K0==="instanceColor"&&S.instanceColor)t=S.instanceColor}if(t!==void 0){let{normalized:$0,itemSize:B0}=t,o=Q.get(t);if(o===void 0)continue;let{buffer:Q0,type:L0,bytesPerElement:P0}=o,w0=L0===J.INT||L0===J.UNSIGNED_INT||t.gpuType===zQ;if(t.isInterleavedBufferAttribute){let V0=t.data,o0=V0.isInterleavedBuffer===!0?V0.stride:V0.itemSize,m0=t.offset;if(V0.isInstancedInterleavedBuffer||V0.isInstancedBufferAttribute){for(let b0=0;b0<u.locationSize;b0++)E(u.location+b0,V0.meshPerAttribute);if(S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0)w._maxInstanceCount=V0.meshPerAttribute*V0.count}else for(let b0=0;b0<u.locationSize;b0++)F(u.location+b0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let b0=0;b0<u.locationSize;b0++)z(u.location+b0,B0/u.locationSize,L0,$0,o0*P0,(m0+B0/u.locationSize*b0)*P0,w0)}else{if(t.isInstancedBufferAttribute){for(let V0=0;V0<u.locationSize;V0++)E(u.location+V0,t.meshPerAttribute);if(S.isInstancedMesh!==!0&&w._maxInstanceCount===void 0)w._maxInstanceCount=t.meshPerAttribute*t.count}else for(let V0=0;V0<u.locationSize;V0++)F(u.location+V0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let V0=0;V0<u.locationSize;V0++)z(u.location+V0,B0/u.locationSize,L0,$0,B0*P0,B0/u.locationSize*V0*P0,w0)}}else if(x!==void 0){let $0=x[K0];if($0!==void 0)switch($0.length){case 2:J.vertexAttrib2fv(u.location,$0);break;case 3:J.vertexAttrib3fv(u.location,$0);break;case 4:J.vertexAttrib4fv(u.location,$0);break;default:J.vertexAttrib1fv(u.location,$0)}}}}B()}function A(){C();for(let S in W){let g=W[S];for(let i in g){let w=g[i];for(let c in w){let a=w[c];for(let x in a)N(a[x].object),delete a[x];delete w[c]}}delete W[S]}}function P(S){if(W[S.id]===void 0)return;let g=W[S.id];for(let i in g){let w=g[i];for(let c in w){let a=w[c];for(let x in a)N(a[x].object),delete a[x];delete w[c]}}delete W[S.id]}function O(S){for(let g in W){let i=W[g];for(let w in i){let c=i[w];if(c[S.id]===void 0)continue;let a=c[S.id];for(let x in a)N(a[x].object),delete a[x];delete c[S.id]}}}function V(S){for(let g in W){let i=W[g],w=S.isInstancedMesh===!0?S.id:0,c=i[w];if(c===void 0)continue;for(let a in c){let x=c[a];for(let K0 in x)N(x[K0].object),delete x[K0];delete c[a]}if(delete i[w],Object.keys(i).length===0)delete W[g]}}function C(){if(p(),H=!0,K===Z)return;K=Z,U(K.object)}function p(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:C,resetDefaultState:p,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfObject:V,releaseStatesOfProgram:O,initAttributes:I,enableAttribute:F,disableUnusedAttributes:B}}function lG(J,Q,$){let W;function Z(X){W=X}function K(X,U){J.drawArrays(W,X,U),$.update(U,W,1)}function H(X,U,N){if(N===0)return;J.drawArraysInstanced(W,X,U,N),$.update(U,W,N)}function Y(X,U,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,X,0,U,0,N);let G=0;for(let D=0;D<N;D++)G+=U[D];$.update(G,W,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function dG(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let O=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(O){if(O!==k9&&W.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(O){let V=O===H9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(O!==tJ&&O!==M9&&!V&&W.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(O){if(O==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";O="mediump"}if(O==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",N=X(U);if(N!==U)C0("WebGLRenderer:",U,"not supported, using",N,"instead."),U=N;let q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=$.logarithmicDepthBuffer===!0&&q===!1;if($.reversedDepthBuffer===!0&&q===!1)C0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&q===!0)C0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),z=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:G,reversedDepthBuffer:q,maxTextures:D,maxVertexTextures:R,maxTextureSize:I,maxCubemapSize:F,maxAttributes:E,maxVertexUniforms:B,maxVaryings:z,maxFragmentUniforms:L,maxSamples:A,samples:P}}function uG(J){let Q=this,$=null,W=0,Z=!1,K=!1,H=new $9,Y=new y0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(q,G){let D=q.length!==0||G||W!==0||Z;return Z=G,W=q.length,D},this.beginShadows=function(){K=!0,N(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(q,G){$=N(q,G,0)},this.setState=function(q,G,D){let{clippingPlanes:R,clipIntersection:I,clipShadows:F}=q,E=J.get(q);if(!Z||R===null||R.length===0||K&&!F)if(K)N(null);else U();else{let B=K?0:W,z=B*4,L=E.clippingState||null;X.value=L,L=N(R,G,z,D);for(let A=0;A!==z;++A)L[A]=$[A];E.clippingState=L,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=B}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function N(q,G,D,R){let I=q!==null?q.length:0,F=null;if(I!==0){if(F=X.value,R!==!0||F===null){let E=D+I*4,B=G.matrixWorldInverse;if(Y.getNormalMatrix(B),F===null||F.length<E)F=new Float32Array(E);for(let z=0,L=D;z!==I;++z,L+=4)H.copy(q[z]).applyMatrix4(B,Y),H.normal.toArray(F,L),F[L+3]=H.constant}X.value=F,X.needsUpdate=!0}return Q.numPlanes=I,Q.numIntersection=0,F}}class T6 extends lJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new F6(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},W=new y8(5,5,5),Z=new I9({name:"CubemapFromEquirect",uniforms:e9($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:fJ,blending:o9});Z.uniforms.tEquirect.value=Q;let K=new J9(W,Z),H=Q.minFilter;if(Q.minFilter===j9)Q.minFilter=mJ;return new F7(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}var pK=256,cG=3,nG=20,UH=256,GH=16,sG=3,iG=new j,oG=new h0;class w6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new F7(1,10,null),this._boxMesh=new J9(new y8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:H=iG}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:q,autoClearDepth:G,autoClearStencil:D}=Y,R=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,R===null)J.background=Y.getClearColor(oG);let I=new F7($,W,U);if(I.position.copy(H),I.update(Y,J),Y.autoClear=N,Y.autoClearColor=q,Y.autoClearDepth=G,Y.autoClearStencil=D,J.background=R,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=dK(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=lK(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(pK,F$(J))}_fromTexture(J,Q){if(J.mapping===Z7||J.mapping===S8)this._setSize(J.image.length===0?pK:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=mK(J,!1,!1),$=Math.log2(J)-cG;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=mK(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let W=this._boxMesh,Z=this._cubeCamera;W.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===Z7||J.mapping===S8){if(this._cubemapMaterial===null)this._cubemapMaterial=dK();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=lK();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=aG(),this._integrationMaterial=rG();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/GH);for(let K=0;K<=$;K++){let H=w6.lodToRoughness(K,$);if(K>$-sG)Z.roughness.value=H,this._renderCube(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(UH*Math.pow(H,4)))+0.5:0;W.roughness.value=H,W.lodBias.value=Y,this._renderCube(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=tG();let $=this._blurMaterial,W=$.uniforms,Z=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=Z.texture,this._renderCube(J,0,$),W.envMap.value=J.texture,this._renderCube(Z,0,$)}}function mK(J,Q,$){return new T6(J,{minFilter:j9,generateMipmaps:Q,type:H9,colorSpace:H$,depthBuffer:$})}function M7(J,Q,$){return new I9({name:J,uniforms:Q,vertexShader:p0.cube_vert,fragmentShader:$,side:fJ,blending:o9,depthTest:!1,depthWrite:!1})}function aG(){return M7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${UH}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rG(){return M7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:GH}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tG(){return M7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nG}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function lK(){return M7("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dK(){return M7("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eG(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(G,D=!1){if(G===null||G===void 0)return null;if(D)return H(G);return K(G)}function K(G){if(G&&G.isTexture){let D=G.mapping;if(D===t7||D===e7)if(Q.has(G)){let R=Q.get(G).texture;return Y(R,G.mapping)}else{let R=G.image;if(R&&R.height>0){let I=new T6(R.height);return I.fromEquirectangularTexture(J,G),Q.set(G,I),G.addEventListener("dispose",U),Y(I.texture,G.mapping)}else return null}}return G}function H(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let D=G.mapping,R=D===t7||D===e7,I=D===Z7||D===S8;if(R||I){let F=$.get(G),E=F!==void 0?F.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==E){if(W===null)W=new w6(J);return F=R?W.fromEquirectangular(G,F):W.fromCubemap(G,F),F.texture.pmremVersion=G.pmremVersion,$.set(G,F),F.texture}else if(F!==void 0)return F.texture;else{let B=G.image;if(R&&B&&B.height>0||I&&B&&X(B)){if(W===null)W=new w6(J);return F=R?W.fromEquirectangular(G):W.fromCubemap(G),F.texture.pmremVersion=G.pmremVersion,$.set(G,F),G.addEventListener("dispose",N),F.texture}else return null}}}return G}function Y(G,D){if(D===t7)G.mapping=Z7;else if(D===e7)G.mapping=S8;return G}function X(G){let D=0,R=6;for(let I=0;I<R;I++)if(G[I]!==void 0)D++;return D===R}function U(G){let D=G.target;D.removeEventListener("dispose",U);let R=Q.get(D);if(R!==void 0)Q.delete(D),R.dispose()}function N(G){let D=G.target;D.removeEventListener("dispose",N);let R=$.get(D);if(R!==void 0)$.delete(D),R.dispose()}function q(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:q}}function JN(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)c9("WebGLRenderer: "+W+" extension not supported.");return Z}}}function QN(J,Q,$,W){let Z={},K=new WeakMap,H=new FinalizationRegistry((R)=>delete Z[R]);function Y(R){X(R.target)}function X(R){if(R.index!==null)Q.remove(R.index);for(let F in R.attributes)Q.remove(R.attributes[F]);R.removeEventListener("dispose",Y),delete Z[R.id],H.unregister(R);let I=K.get(R);if(I)Q.remove(I),K.delete(R);if(W.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0)delete R._maxInstanceCount;$.memory.geometries--}function U(R,I){if(Z[I.id]!==void 0)return I;return I.addEventListener("dispose",Y),Z[I.id]=new WeakRef(I),H.register(I,I.id,I),$.memory.geometries++,I}function N(R){let I=R.attributes;for(let F in I)Q.update(I[F],J.ARRAY_BUFFER)}function q(R){let I=R.index,F=R.attributes.position,E=0;if(F===void 0)return;let B=I!==null?I.array.length:F.array.length/3-1,L=new(F.count>=65535?N6:G6)(Math.ceil(B/3)*6,1),A=L.array;if(I!==null){let O=I.array;E=I.version;for(let V=0,C=0;V<B;V+=3){let p=O[V+0],S=O[V+1],g=O[V+2];A[C++]=p,A[C++]=S,A[C++]=S,A[C++]=g,A[C++]=g,A[C++]=p}}else{E=F.version;for(let O=0,V=0;O<B;O+=3){let C=O+0,p=O+1,S=O+2;A[V++]=C,A[V++]=p,A[V++]=p,A[V++]=S,A[V++]=S,A[V++]=C}}L.version=E;let P=K.get(R);if(P)Q.remove(P);K.set(R,L)}function G(R){let I=K.get(R);if(I){let F=R.index;if(F!==null){if(I.version<F.version)q(R)}}else q(R);return K.get(R)}function D(){for(let R in Z){let I=Z[R].deref();if(I!==void 0)X(I)}}return{get:U,update:N,getWireframeAttribute:G,dispose:D}}function $N(J,Q,$){let W;function Z(q){W=q}let K,H;function Y(q){K=q.type,H=q.bytesPerElement}function X(q,G){J.drawElements(W,G,K,q*H),$.update(G,W,1)}function U(q,G,D){if(D===0)return;J.drawElementsInstanced(W,G,K,q*H,D),$.update(G,W,D)}function N(q,G,D){if(D===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,G,0,K,q,0,D);let I=0;for(let F=0;F<D;F++)I+=G[F];$.update(I,W,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=N}function WN(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(K/3);break;case J.LINES:$.lines+=Y*(K/2);break;case J.LINE_STRIP:$.lines+=Y*(K-1);break;case J.LINE_LOOP:$.lines+=Y*K;break;case J.POINTS:$.points+=Y*K;break;default:S0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function ZN(J,Q,$){let W=new WeakMap,Z=new HJ;function K(H,Y,X){let U=H.morphTargetInfluences,N=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,q=N!==void 0?N.length:0,G=W.get(Y);if(G===void 0||G.count!==q){let C=function(){O.dispose(),W.delete(Y),Y.removeEventListener("dispose",C)};if(G!==void 0)G.texture.dispose();let D=Y.morphAttributes.position!==void 0,R=Y.morphAttributes.normal!==void 0,I=Y.morphAttributes.color!==void 0,F=Y.morphAttributes.position||[],E=Y.morphAttributes.normal||[],B=Y.morphAttributes.color||[],z=0;if(D===!0)z=1;if(R===!0)z=2;if(I===!0)z=3;let L=Y.attributes.position.count*z,A=1;if(L>Q.maxTextureSize)A=Math.ceil(L/Q.maxTextureSize),L=Q.maxTextureSize;let P=new Float32Array(L*A*4*q),O=new U6(P,L,A,q);O.type=M9,O.needsUpdate=!0;let V=z*4;for(let p=0;p<q;p++){let S=F[p],g=E[p],i=B[p],w=L*A*4*p;for(let c=0;c<S.count;c++){let a=c*V;if(D===!0)Z.fromBufferAttribute(S,c),P[w+a+0]=Z.x,P[w+a+1]=Z.y,P[w+a+2]=Z.z,P[w+a+3]=0;if(R===!0)Z.fromBufferAttribute(g,c),P[w+a+4]=Z.x,P[w+a+5]=Z.y,P[w+a+6]=Z.z,P[w+a+7]=0;if(I===!0)Z.fromBufferAttribute(i,c),P[w+a+8]=Z.x,P[w+a+9]=Z.y,P[w+a+10]=Z.z,P[w+a+11]=i.itemSize===4?Z.w:1}}G={count:q,texture:O,size:new X0(L,A)},W.set(Y,G),Y.addEventListener("dispose",C)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let D=0;for(let I=0;I<U.length;I++)D+=U[I];let R=Y.morphTargetsRelative?1:1-D;X.getUniforms().setValue(J,"morphTargetBaseInfluence",R),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",G.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:K}}function KN(J,Q,$,W,Z){let K=new WeakMap;function H(U){let N=Z.render.frame,q=U.geometry,G=Q.get(U,q);if(K.get(G)!==N)Q.update(G),K.set(G,N);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==N){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,N)}}if(U.isSkinnedMesh){let D=U.skeleton;if(K.get(D)!==N)D.update(),K.set(D,N)}return G}function Y(){K=new WeakMap}function X(U){let N=U.target;if(N.removeEventListener("dispose",X),W.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:H,dispose:Y}}var HN={[OQ]:"LINEAR_TONE_MAPPING",[RQ]:"REINHARD_TONE_MAPPING",[MQ]:"CINEON_TONE_MAPPING",[kQ]:"ACES_FILMIC_TONE_MAPPING",[VQ]:"AGX_TONE_MAPPING",[BQ]:"NEUTRAL_TONE_MAPPING",[LQ]:"CUSTOM_TONE_MAPPING"};function YN(J,Q,$,W,Z,K){let H=new lJ(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,N=new UJ;N.setAttribute("position",new g0([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new g0([0,2,0,0,2,0],2));let q=new l$({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),G=new J9(N,q),D=new _6(-1,1,1,-1,0,1),R=null,I=null,F=!1,E,B=null,z=[],L=!1;this.setSize=function(A,P){if(H.setSize(A,P),Y!==null)Y.setSize(A,P);if(X!==null)X.setSize(A,P);for(let O=0;O<z.length;O++){let V=z[O];if(V.setSize)V.setSize(A,P)}},this.setEffects=function(A){z=A,L=z.length>0&&z[0].isRenderPass===!0;let{width:P,height:O}=H;if(z.length>0&&Y===null)Y=new lJ(P,O,{type:H9,depthBuffer:!1,stencilBuffer:!1}),X=new lJ(P,O,{type:H9,depthBuffer:!1,stencilBuffer:!1});let V=Z===!0&&z.some((C)=>C.needsDepthTexture===!0);if(V!==(H.depthTexture!==null)){if(V===!0&&U===null){if(U=new h9(P,O),K===!0)U.format=v9,U.type=a9}H.dispose(),H.depthTexture=V?U:null,H.resolveDepthBuffer=V,H.storeMultisampledDepthBuffer=V}for(let C=0;C<z.length;C++){let p=z[C];if(p.setSize)p.setSize(P,O);if(V&&p.needsDepthTexture===!0&&p.setDepthTexture)p.setDepthTexture(U)}},this.begin=function(A,P){if(F)return!1;if(A.toneMapping===K9&&z.length===0)return!1;if(B=P,P!==null){let{width:O,height:V}=P;if(H.width!==O||H.height!==V)this.setSize(O,V)}if(L===!1)A.setRenderTarget(H);return E=A.toneMapping,A.toneMapping=K9,!0},this.hasRenderPass=function(){return L},this.end=function(A,P){A.toneMapping=E,F=!0;let O=H,V=Y;for(let C=0;C<z.length;C++){let p=z[C];if(p.enabled===!1)continue;if(p.render(A,V,O,P),p.needsSwap!==!1)O=V,V=V===Y?X:Y}if(R!==A.outputColorSpace||I!==A.toneMapping){if(R=A.outputColorSpace,I=A.toneMapping,q.defines={},u0.getTransfer(R)===JJ)q.defines.SRGB_TRANSFER="";let C=HN[I];if(C)q.defines[C]="";q.needsUpdate=!0}q.uniforms.tDiffuse.value=O.texture,A.setRenderTarget(B),A.render(G,D),B=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();N.dispose(),q.dispose()}}var NH=new VJ,EH=new h9(1,1),qH=new D6(1),FH=new U6,DH=new k$,OH=new F6,uK=[],cK=[],nK=new Float32Array(16),sK=new Float32Array(9),iK=new Float32Array(4);function v8(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=uK[Z];if(K===void 0)K=new Float32Array(Z),uK[Z]=K;if(Q!==0){W.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=$,J[H].toArray(K,Y)}return K}function FJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function DJ(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function S6(J,Q){let $=cK[Q];if($===void 0)$=new Int32Array(Q),cK[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function XN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function UN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(FJ($,Q))return;J.uniform2fv(this.addr,Q),DJ($,Q)}}function GN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(FJ($,Q))return;J.uniform3fv(this.addr,Q),DJ($,Q)}}function NN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(FJ($,Q))return;J.uniform4fv(this.addr,Q),DJ($,Q)}}function EN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(FJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),DJ($,Q)}else{if(FJ($,W))return;iK.set(W),J.uniformMatrix2fv(this.addr,!1,iK),DJ($,W)}}function qN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(FJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),DJ($,Q)}else{if(FJ($,W))return;sK.set(W),J.uniformMatrix3fv(this.addr,!1,sK),DJ($,W)}}function FN(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(FJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),DJ($,Q)}else{if(FJ($,W))return;nK.set(W),J.uniformMatrix4fv(this.addr,!1,nK),DJ($,W)}}function DN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function ON(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(FJ($,Q))return;J.uniform2iv(this.addr,Q),DJ($,Q)}}function RN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(FJ($,Q))return;J.uniform3iv(this.addr,Q),DJ($,Q)}}function MN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(FJ($,Q))return;J.uniform4iv(this.addr,Q),DJ($,Q)}}function kN(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function LN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(FJ($,Q))return;J.uniform2uiv(this.addr,Q),DJ($,Q)}}function VN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(FJ($,Q))return;J.uniform3uiv(this.addr,Q),DJ($,Q)}}function BN(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(FJ($,Q))return;J.uniform4uiv(this.addr,Q),DJ($,Q)}}function j6(J){if(J.version===0)J.compareFunction=G$,J.needsUpdate=!0;return J}function zN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=j6(EH);else K=NH;$.setTexture2D(Q||K,Z)}function IN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||DH,Z)}function AN(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=j6(qH);else K=OH;$.setTextureCube(Q||K,Z)}function _N(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||FH,Z)}function PN(J){switch(J){case 5126:return XN;case 35664:return UN;case 35665:return GN;case 35666:return NN;case 35674:return EN;case 35675:return qN;case 35676:return FN;case 5124:case 35670:return DN;case 35667:case 35671:return ON;case 35668:case 35672:return RN;case 35669:case 35673:return MN;case 5125:return kN;case 36294:return LN;case 36295:return VN;case 36296:return BN;case 35678:case 36198:case 36298:case 36306:case 35682:return zN;case 35679:case 36299:case 36307:return IN;case 35680:case 36300:case 36308:case 36293:return AN;case 36289:case 36303:case 36311:case 36292:return _N}}function CN(J,Q){J.uniform1fv(this.addr,Q)}function wN(J,Q){let $=v8(Q,this.size,2);J.uniform2fv(this.addr,$)}function TN(J,Q){let $=v8(Q,this.size,3);J.uniform3fv(this.addr,$)}function SN(J,Q){let $=v8(Q,this.size,4);J.uniform4fv(this.addr,$)}function jN(J,Q){let $=v8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function yN(J,Q){let $=v8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function vN(J,Q){let $=v8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function fN(J,Q){J.uniform1iv(this.addr,Q)}function hN(J,Q){J.uniform2iv(this.addr,Q)}function bN(J,Q){J.uniform3iv(this.addr,Q)}function xN(J,Q){J.uniform4iv(this.addr,Q)}function gN(J,Q){J.uniform1uiv(this.addr,Q)}function pN(J,Q){J.uniform2uiv(this.addr,Q)}function mN(J,Q){J.uniform3uiv(this.addr,Q)}function lN(J,Q){J.uniform4uiv(this.addr,Q)}function dN(J,Q,$){let W=this.cache,Z=Q.length,K=S6($,Z);if(!FJ(W,K))J.uniform1iv(this.addr,K),DJ(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=j6(EH);else H=NH;for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||H,K[Y])}function uN(J,Q,$){let W=this.cache,Z=Q.length,K=S6($,Z);if(!FJ(W,K))J.uniform1iv(this.addr,K),DJ(W,K);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||DH,K[H])}function cN(J,Q,$){let W=this.cache,Z=Q.length,K=S6($,Z);if(!FJ(W,K))J.uniform1iv(this.addr,K),DJ(W,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=j6(qH);else H=OH;for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||H,K[Y])}function nN(J,Q,$){let W=this.cache,Z=Q.length,K=S6($,Z);if(!FJ(W,K))J.uniform1iv(this.addr,K),DJ(W,K);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||FH,K[H])}function sN(J){switch(J){case 5126:return CN;case 35664:return wN;case 35665:return TN;case 35666:return SN;case 35674:return jN;case 35675:return yN;case 35676:return vN;case 5124:case 35670:return fN;case 35667:case 35671:return hN;case 35668:case 35672:return bN;case 35669:case 35673:return xN;case 5125:return gN;case 36294:return pN;case 36295:return mN;case 36296:return lN;case 35678:case 36198:case 36298:case 36306:case 35682:return dN;case 35679:case 36299:case 36307:return uN;case 35680:case 36300:case 36308:case 36293:return cN;case 36289:case 36303:case 36311:case 36292:return nN}}class RH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=PN(Q.type)}}class MH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=sN(Q.type)}}class kH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let H=W[Z];H.setValue(J,Q[H.id],$)}}}var YW=/(\w+)(\])?(\[|\.)?/g;function oK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function iN(J,Q,$){let W=J.name,Z=W.length;YW.lastIndex=0;while(!0){let K=YW.exec(W),H=YW.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){oK($,U===void 0?new RH(Y,J,Q):new MH(Y,J,Q));break}else{let q=$.map[Y];if(q===void 0)q=new kH(Y),oK($,q);$=q}}}class R7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);iN(H,Y,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function aK(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var oN=37297,aN=0;function rN(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=Z;H<K;H++){let Y=H+1;W.push(`${Y===Q?">":" "} ${Y}: ${$[H]}`)}return W.join(`
`)}var rK=new y0;function tN(J){u0._getMatrix(rK,u0.workingColorSpace,J);let Q=`mat3( ${rK.elements.map(($)=>$.toFixed(4))} )`;switch(u0.getTransfer(J)){case Y$:return[Q,"LinearTransferOETF"];case JJ:return[Q,"sRGBTransferOETF"];default:return C0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function tK(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+rN(J.getShaderSource(Q),Y)}else return K}function eN(J,Q){let $=tN(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J5={[OQ]:"Linear",[RQ]:"Reinhard",[MQ]:"Cineon",[kQ]:"ACESFilmic",[VQ]:"AgX",[BQ]:"Neutral",[LQ]:"Custom"};function Q5(J,Q){let $=J5[Q];if($===void 0)return C0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var C6=new j;function $5(){u0.getLuminanceCoefficients(C6);let J=C6.x.toFixed(4),Q=C6.y.toFixed(4),$=C6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function W5(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(O7).join(`
`)}function Z5(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function K5(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return $}function O7(J){return J!==""}function eK(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function JH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var H5=/^[ \t]*#include +<([\w\d./]+)>/gm;function UW(J){return J.replace(H5,Y5)}function Y5(J,Q){let $=p0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return UW($)}var X5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function QH(J){return J.replace(X5,U5)}function U5(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function $H(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var G5={[$7]:"SHADOWMAP_TYPE_PCF",[C8]:"SHADOWMAP_TYPE_VSM"};function N5(J){return G5[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E5={[S8]:"ENVMAP_MODE_REFRACTION"};function q5(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return E5[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F5={[bZ]:"ENVMAP_BLENDING_MULTIPLY",[xZ]:"ENVMAP_BLENDING_MIX",[gZ]:"ENVMAP_BLENDING_ADD"};function D5(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return F5[J.combine]||"ENVMAP_BLENDING_NONE"}function O5(J,Q,$,W){let Z=J.getContext(),K=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=N5($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=q5($),q=D5($),G=W5($),D=Z5(K),R=Z.createProgram(),I,F,E=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(I=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(O7).join(`
`),I.length>0)I+=`
`;if(F=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D].filter(O7).join(`
`),F.length>0)F+=`
`}else I=[$H($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(O7).join(`
`),F=[$H($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,D,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+N:"",$.envMap?"#define "+q:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==K9?"#define TONE_MAPPING":"",$.toneMapping!==K9?p0.tonemapping_pars_fragment:"",$.toneMapping!==K9?Q5("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",p0.colorspace_pars_fragment,eN("linearToOutputTexel",$.outputColorSpace),$5(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(O7).join(`
`);if(H=UW(H),H=eK(H,$),H=JH(H,$),Y=UW(Y),Y=eK(Y,$),Y=JH(Y,$),H=QH(H),Y=QH(Y),$.isRawShaderMaterial!==!0)E=`#version 300 es
`,I=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,F=["#define varying in",$.glslVersion===N$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===N$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let B=E+I+H,z=E+F+Y,L=aK(Z,Z.VERTEX_SHADER,B),A=aK(Z,Z.FRAGMENT_SHADER,z);if(Z.attachShader(R,L),Z.attachShader(R,A),$.index0AttributeName!==void 0)Z.bindAttribLocation(R,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(R,0,"position");Z.linkProgram(R);function P(p){if(J.debug.checkShaderErrors){let S=Z.getProgramInfoLog(R)||"",g=Z.getShaderInfoLog(L)||"",i=Z.getShaderInfoLog(A)||"",w=S.trim(),c=g.trim(),a=i.trim(),x=!0,K0=!0;if(Z.getProgramParameter(R,Z.LINK_STATUS)===!1)if(x=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,R,L,A);else{let u=tK(Z,L,"vertex"),t=tK(Z,A,"fragment");S0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(R,Z.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+w+`
`+u+`
`+t)}else if(w!=="")C0("WebGLProgram: Program Info Log:",w);else if(c===""||a==="")K0=!1;if(K0)p.diagnostics={runnable:x,programLog:w,vertexShader:{log:c,prefix:I},fragmentShader:{log:a,prefix:F}}}Z.deleteShader(L),Z.deleteShader(A),O=new R7(Z,R),V=K5(Z,R)}let O;this.getUniforms=function(){if(O===void 0)P(this);return O};let V;this.getAttributes=function(){if(V===void 0)P(this);return V};let C=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=Z.getProgramParameter(R,oN);return C},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(R),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=aN++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=L,this.fragmentShader=A,this}var R5=0;class LH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new VH(J),Q.set(J,$);return $}}class VH{constructor(J){this.id=R5++,this.code=J,this.usedTimes=0}}function M5(J){return J===r9||J===H6||J===Y6}function k5(J,Q,$,W,Z,K){let H=new X7,Y=new LH,X=new Set,U=[],N=new Map,q=W.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(O){if(X.add(O),O===0)return"uv";return`uv${O}`}function R(O,V,C,p,S,g){let i=p.fog,w=S.geometry,c=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?p.environment:null,a=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,x=Q.get(O.envMap||c,a),K0=G[O.type],u=W.precision;if(O.precision!==null){if(u=W.getMaxPrecision(O.precision),u!==O.precision)C0("WebGLProgram.getParameters:",O.precision,"not supported, using",u,"instead.")}let t=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,$0=t!==void 0?t.length:0,B0=0;if(w.morphAttributes.position!==void 0)B0=1;if(w.morphAttributes.normal!==void 0)B0=2;if(w.morphAttributes.color!==void 0)B0=3;let o,Q0,L0,P0;if(K0){let D0=X9[K0];o=D0.vertexShader,Q0=D0.fragmentShader}else{o=O.vertexShader,Q0=O.fragmentShader;let D0=Y.getVertexShaderStage(O),t0=Y.getFragmentShaderStage(O);Y.update(O,D0,t0),L0=D0.id,P0=t0.id}let w0=J.getRenderTarget(),V0=J.state.buffers.depth.getReversed(),o0=S.isInstancedMesh===!0,m0=S.isBatchedMesh===!0,b0=!!O.map,WJ=!!O.matcap,c0=!!x,XJ=c0&&x.isPMREMTexture===!0,GJ=!!O.aoMap,SJ=!!O.lightMap,hJ=!!O.bumpMap&&O.wireframe===!1,NJ=!!O.normalMap,BJ=!!O.displacementMap,jJ=!!O.emissiveMap,yJ=!!O.metalnessMap,cJ=!!O.roughnessMap,v=O.anisotropy>0,nJ=O.clearcoat>0,r0=O.diffuseRoughness>0,OJ=O.dispersion>0,E0=O.retroreflectivity>0,QJ=O.iridescence>0,T0=O.sheen>0,v0=O.transmission>0,zJ=v&&!!O.anisotropyMap,_=nJ&&!!O.clearcoatMap,M=nJ&&!!O.clearcoatNormalMap,f=nJ&&!!O.clearcoatRoughnessMap,e=r0&&!!O.diffuseRoughnessMap,r=QJ&&!!O.iridescenceMap,Z0=QJ&&!!O.iridescenceThicknessMap,U0=T0&&!!O.sheenColorMap,l=T0&&!!O.sheenRoughnessMap,s=!!O.specularMap,H0=!!O.specularColorMap,T=!!O.specularIntensityMap,n=v0&&!!O.transmissionMap,d=v0&&!!O.thicknessMap,J0=!!O.gradientMap,W0=!!O.alphaMap,N0=O.alphaTest>0,A0=!!O.alphaHash,I0=!!O.extensions,F0=K9;if(O.toneMapped){if(w0===null||w0.isXRRenderTarget===!0)F0=J.toneMapping}let _0=XJ?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,x0={shaderID:K0,shaderType:O.type,shaderName:O.name,vertexShader:o,fragmentShader:Q0,defines:O.defines,customVertexShaderID:L0,customFragmentShaderID:P0,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:u,batching:m0,batchingColor:m0&&S._colorsTexture!==null,instancing:o0,instancingColor:o0&&S.instanceColor!==null,instancingMorph:o0&&S.morphTexture!==null,outputColorSpace:w0===null?J.outputColorSpace:w0.isXRRenderTarget===!0?w0.texture.colorSpace:u0.workingColorSpace,alphaToCoverage:!!O.alphaToCoverage,map:b0,matcap:WJ,envMap:c0,envMapMode:c0&&x.mapping,envMapPMREM:XJ,envMapMaxLod:XJ?_0.length-1:null,envMapSize:XJ?_0[0].width:null,aoMap:GJ,lightMap:SJ,bumpMap:hJ,normalMap:NJ,displacementMap:BJ,emissiveMap:jJ,normalMapObjectSpace:NJ&&O.normalMapType===aZ,normalMapTangentSpace:NJ&&O.normalMapType===K$,packedNormalMap:NJ&&O.normalMapType===K$&&M5(O.normalMap.format),metalnessMap:yJ,roughnessMap:cJ,anisotropy:v,anisotropyMap:zJ,clearcoat:nJ,clearcoatMap:_,clearcoatNormalMap:M,clearcoatRoughnessMap:f,diffuseRoughness:r0,diffuseRoughnessMap:e,dispersion:OJ,retroreflection:E0,iridescence:QJ,iridescenceMap:r,iridescenceThicknessMap:Z0,sheen:T0,sheenColorMap:U0,sheenRoughnessMap:l,specularMap:s,specularColorMap:H0,specularIntensityMap:T,transmission:v0,transmissionMap:n,thicknessMap:d,gradientMap:J0,opaque:O.transparent===!1&&O.blending===W7&&O.alphaToCoverage===!1,alphaMap:W0,alphaTest:N0,alphaHash:A0,combine:O.combine,mapUv:b0&&D(O.map.channel),aoMapUv:GJ&&D(O.aoMap.channel),lightMapUv:SJ&&D(O.lightMap.channel),bumpMapUv:hJ&&D(O.bumpMap.channel),normalMapUv:NJ&&D(O.normalMap.channel),displacementMapUv:BJ&&D(O.displacementMap.channel),emissiveMapUv:jJ&&D(O.emissiveMap.channel),metalnessMapUv:yJ&&D(O.metalnessMap.channel),roughnessMapUv:cJ&&D(O.roughnessMap.channel),anisotropyMapUv:zJ&&D(O.anisotropyMap.channel),clearcoatMapUv:_&&D(O.clearcoatMap.channel),clearcoatNormalMapUv:M&&D(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:f&&D(O.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:e&&D(O.diffuseRoughnessMap.channel),iridescenceMapUv:r&&D(O.iridescenceMap.channel),iridescenceThicknessMapUv:Z0&&D(O.iridescenceThicknessMap.channel),sheenColorMapUv:U0&&D(O.sheenColorMap.channel),sheenRoughnessMapUv:l&&D(O.sheenRoughnessMap.channel),specularMapUv:s&&D(O.specularMap.channel),specularColorMapUv:H0&&D(O.specularColorMap.channel),specularIntensityMapUv:T&&D(O.specularIntensityMap.channel),transmissionMapUv:n&&D(O.transmissionMap.channel),thicknessMapUv:d&&D(O.thicknessMap.channel),alphaMapUv:W0&&D(O.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(NJ||v),vertexNormals:!!w.attributes.normal,vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!w.attributes.uv&&(b0||W0),fog:!!i,useFog:O.fog===!0,fogExp2:!!i&&i.isFogExp2,flatShading:O.wireframe===!1&&(O.flatShading===!0||w.attributes.normal===void 0&&NJ===!1&&(O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isMeshPhysicalMaterial)),sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:q,reversedDepthBuffer:V0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:$0,morphTextureStride:B0,numSunLights:V.sun.length,numDirLights:V.directional.length,numPointLights:V.point.length,numSpotLights:V.spot.length,numSpotLightMaps:V.spotLightMap.length,numRectAreaLights:V.rectArea.length,numHemiLights:V.hemi.length,numSunLightShadows:V.sunShadowMap.length,numDirLightShadows:V.directionalShadowMap.length,numPointLightShadows:V.pointShadowMap.length,numSpotLightShadows:V.spotShadowMap.length,numSpotLightShadowsWithMaps:V.numSpotLightShadowsWithMaps,numLightProbes:V.numLightProbes,numLightProbeGrids:g.filter((D0)=>D0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:O.dithering,shadowMapEnabled:J.shadowMap.enabled&&C.length>0,shadowMapType:J.shadowMap.type,toneMapping:F0,decodeVideoTexture:b0&&O.map.isVideoTexture===!0&&u0.getTransfer(O.map.colorSpace)===JJ,decodeVideoTextureEmissive:jJ&&O.emissiveMap.isVideoTexture===!0&&u0.getTransfer(O.emissiveMap.colorSpace)===JJ,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===Z9,flipSided:O.side===fJ,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:I0&&O.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(I0&&O.extensions.multiDraw===!0||m0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return x0.vertexUv1s=X.has(1),x0.vertexUv2s=X.has(2),x0.vertexUv3s=X.has(3),X.clear(),x0}function I(O){let V=[];if(O.shaderID)V.push(O.shaderID);else V.push(O.customVertexShaderID),V.push(O.customFragmentShaderID);if(O.defines!==void 0)for(let C in O.defines)V.push(C),V.push(O.defines[C]);if(O.isRawShaderMaterial===!1)F(V,O),E(V,O),V.push(J.outputColorSpace);return V.push(O.customProgramCacheKey),V.join()}function F(O,V){O.push(V.precision),O.push(V.outputColorSpace),O.push(V.envMapMode),O.push(V.envMapPMREM),O.push(V.envMapMaxLod),O.push(V.envMapSize),O.push(V.mapUv),O.push(V.alphaMapUv),O.push(V.lightMapUv),O.push(V.aoMapUv),O.push(V.bumpMapUv),O.push(V.normalMapUv),O.push(V.displacementMapUv),O.push(V.emissiveMapUv),O.push(V.metalnessMapUv),O.push(V.roughnessMapUv),O.push(V.anisotropyMapUv),O.push(V.clearcoatMapUv),O.push(V.clearcoatNormalMapUv),O.push(V.clearcoatRoughnessMapUv),O.push(V.diffuseRoughnessMapUv),O.push(V.iridescenceMapUv),O.push(V.iridescenceThicknessMapUv),O.push(V.sheenColorMapUv),O.push(V.sheenRoughnessMapUv),O.push(V.specularMapUv),O.push(V.specularColorMapUv),O.push(V.specularIntensityMapUv),O.push(V.transmissionMapUv),O.push(V.thicknessMapUv),O.push(V.combine),O.push(V.fogExp2),O.push(V.sizeAttenuation),O.push(V.morphTargetsCount),O.push(V.numSunLights),O.push(V.numDirLights),O.push(V.numPointLights),O.push(V.numSpotLights),O.push(V.numSpotLightMaps),O.push(V.numHemiLights),O.push(V.numRectAreaLights),O.push(V.numSunLightShadows),O.push(V.numDirLightShadows),O.push(V.numPointLightShadows),O.push(V.numSpotLightShadows),O.push(V.numSpotLightShadowsWithMaps),O.push(V.numLightProbes),O.push(V.numLightProbeGrids),O.push(V.shadowMapType),O.push(V.toneMapping),O.push(V.numClippingPlanes),O.push(V.numClipIntersection),O.push(V.depthPacking)}function E(O,V){if(H.disableAll(),V.instancing)H.enable(0);if(V.instancingColor)H.enable(1);if(V.instancingMorph)H.enable(2);if(V.matcap)H.enable(3);if(V.envMap)H.enable(4);if(V.normalMapObjectSpace)H.enable(5);if(V.normalMapTangentSpace)H.enable(6);if(V.clearcoat)H.enable(7);if(V.iridescence)H.enable(8);if(V.alphaTest)H.enable(9);if(V.vertexColors)H.enable(10);if(V.vertexAlphas)H.enable(11);if(V.vertexUv1s)H.enable(12);if(V.vertexUv2s)H.enable(13);if(V.vertexUv3s)H.enable(14);if(V.vertexTangents)H.enable(15);if(V.anisotropy)H.enable(16);if(V.alphaHash)H.enable(17);if(V.batching)H.enable(18);if(V.dispersion)H.enable(19);if(V.retroreflection)H.enable(24);if(V.diffuseRoughness)H.enable(25);if(V.batchingColor)H.enable(20);if(V.gradientMap)H.enable(21);if(V.packedNormalMap)H.enable(22);if(V.vertexNormals)H.enable(23);if(O.push(H.mask),H.disableAll(),V.fog)H.enable(0);if(V.useFog)H.enable(1);if(V.flatShading)H.enable(2);if(V.logarithmicDepthBuffer)H.enable(3);if(V.reversedDepthBuffer)H.enable(4);if(V.skinning)H.enable(5);if(V.morphTargets)H.enable(6);if(V.morphNormals)H.enable(7);if(V.morphColors)H.enable(8);if(V.premultipliedAlpha)H.enable(9);if(V.shadowMapEnabled)H.enable(10);if(V.doubleSided)H.enable(11);if(V.flipSided)H.enable(12);if(V.useDepthPacking)H.enable(13);if(V.dithering)H.enable(14);if(V.transmission)H.enable(15);if(V.sheen)H.enable(16);if(V.opaque)H.enable(17);if(V.pointsUvs)H.enable(18);if(V.decodeVideoTexture)H.enable(19);if(V.decodeVideoTextureEmissive)H.enable(20);if(V.alphaToCoverage)H.enable(21);if(V.numLightProbeGrids>0)H.enable(22);if(V.hasPositionAttribute)H.enable(23);O.push(H.mask)}function B(O){let V=G[O.type],C;if(V){let p=X9[V];C=LK.clone(p.uniforms)}else C=O.uniforms;return C}function z(O,V){let C=N.get(V);if(C!==void 0)++C.usedTimes;else C=new O5(J,V,O,Z),U.push(C),N.set(V,C);return C}function L(O){if(--O.usedTimes===0){let V=U.indexOf(O);U[V]=U[U.length-1],U.pop(),N.delete(O.cacheKey),O.destroy()}}function A(O){Y.remove(O)}function P(){Y.dispose()}return{getParameters:R,getProgramCacheKey:I,getUniforms:B,acquireProgram:z,releaseProgram:L,releaseShaderCache:A,programs:U,dispose:P}}function L5(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function W(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function V5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function WH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function ZH(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function H(G){let D=0;if(G.isInstancedMesh)D+=2;if(G.isSkinnedMesh)D+=1;return D}function Y(G,D,R,I,F,E){let B=J[Q];if(B===void 0)B={id:G.id,object:G,geometry:D,material:R,materialVariant:H(G),groupOrder:I,renderOrder:G.renderOrder,z:F,group:E},J[Q]=B;else B.id=G.id,B.object=G,B.geometry=D,B.material=R,B.materialVariant=H(G),B.groupOrder=I,B.renderOrder=G.renderOrder,B.z=F,B.group=E;return Q++,B}function X(G,D,R,I,F,E,B){if(B.reversedDepth===!0)F=-F;let z=Y(G,D,R,I,F,E);if(R.transmission>0)W.push(z);else if(R.transparent===!0)Z.push(z);else $.push(z)}function U(G,D,R,I,F,E){let B=Y(G,D,R,I,F,E);if(R.transmission>0)W.unshift(B);else if(R.transparent===!0)Z.unshift(B);else $.unshift(B)}function N(G,D){if($.length>1)$.sort(G||V5);if(W.length>1)W.sort(D||WH);if(Z.length>1)Z.sort(D||WH)}function q(){for(let G=Q,D=J.length;G<D;G++){let R=J[G];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:X,unshift:U,finish:q,sort:N}}function B5(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),H;if(K===void 0)H=new ZH,J.set(W,[H]);else if(Z>=K.length)H=new ZH,K.push(H);else H=K[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function z5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new j,color:new h0};break;case"SpotLight":$={position:new j,direction:new j,color:new h0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new j,color:new h0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new j,skyColor:new h0,groundColor:new h0};break;case"RectAreaLight":$={color:new h0,position:new j,halfWidth:new j,halfHeight:new j};break}return J[Q.id]=$,$}}}function I5(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var A5=0;function _5(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function P5(J){let Q=new z5,$=I5(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new j);let Z=new j,K=new i0,H=new i0;function Y(U){let N=0,q=0,G=0;for(let g=0;g<9;g++)W.probe[g].set(0,0,0);let D=0,R=0,I=0,F=0,E=0,B=0,z=0,L=0,A=0,P=0,O=0,V=0,C=0,p=0;U.sort(_5);for(let g=0,i=U.length;g<i;g++){let w=U[g],c=w.color,a=w.intensity,x=w.distance,K0=null;if(w.shadow&&w.shadow.map)if(w.shadow.map.texture.format===r9)K0=w.shadow.map.texture;else K0=w.shadow.map.depthTexture||w.shadow.map.texture;if(w.isAmbientLight)N+=c.r*a,q+=c.g*a,G+=c.b*a;else if(w.isLightProbe){for(let u=0;u<9;u++)W.probe[u].addScaledVector(w.sh.coefficients[u],a);p++}else if(w.isSunLight){let u=Q.get(w);if(u.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let t=w.shadow,$0=$.get(w);$0.shadowIntensity=t.intensity,$0.shadowBias=t.bias,$0.shadowNormalBias=t.normalBias,$0.shadowRadius=t.radius,$0.shadowMapSize.copy(t.mapSize).multiply(t.getFrameExtents()),W.sunShadow[R]=$0,W.sunShadowMap[R]=K0;let B0=t.getViewportCount();for(let o=0;o<B0;o++)W.sunShadowMatrix[I+o]=t.getMatrix(o),W.sunShadowCascade[I+o]=t._cascadeData[o];I+=B0,R++}W.sun[D]=u,D++}else if(w.isDirectionalLight){let u=Q.get(w);if(u.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let t=w.shadow,$0=$.get(w);$0.shadowIntensity=t.intensity,$0.shadowBias=t.bias,$0.shadowNormalBias=t.normalBias,$0.shadowRadius=t.radius,$0.shadowMapSize=t.mapSize,W.directionalShadow[F]=$0,W.directionalShadowMap[F]=K0,W.directionalShadowMatrix[F]=w.shadow.matrix,A++}W.directional[F]=u,F++}else if(w.isSpotLight){let u=Q.get(w);u.position.setFromMatrixPosition(w.matrixWorld),u.color.copy(c).multiplyScalar(a),u.distance=x,u.coneCos=Math.cos(w.angle),u.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),u.decay=w.decay,W.spot[B]=u;let t=w.shadow;if(w.map){if(W.spotLightMap[V]=w.map,V++,t.updateMatrices(w),w.castShadow)C++}if(W.spotLightMatrix[B]=t.matrix,w.castShadow){let $0=$.get(w);$0.shadowIntensity=t.intensity,$0.shadowBias=t.bias,$0.shadowNormalBias=t.normalBias,$0.shadowRadius=t.radius,$0.shadowMapSize=t.mapSize,W.spotShadow[B]=$0,W.spotShadowMap[B]=K0,O++}B++}else if(w.isRectAreaLight){let u=Q.get(w);u.color.copy(c).multiplyScalar(a),u.halfWidth.set(w.width*0.5,0,0),u.halfHeight.set(0,w.height*0.5,0),W.rectArea[z]=u,z++}else if(w.isPointLight){let u=Q.get(w);if(u.color.copy(w.color).multiplyScalar(w.intensity),u.distance=w.distance,u.decay=w.decay,w.castShadow){let t=w.shadow,$0=$.get(w);$0.shadowIntensity=t.intensity,$0.shadowBias=t.bias,$0.shadowNormalBias=t.normalBias,$0.shadowRadius=t.radius,$0.shadowMapSize=t.mapSize,$0.shadowCameraNear=t.camera.near,$0.shadowCameraFar=t.camera.far,W.pointShadow[E]=$0,W.pointShadowMap[E]=K0,W.pointShadowMatrix[E]=w.shadow.matrix,P++}W.point[E]=u,E++}else if(w.isHemisphereLight){let u=Q.get(w);u.skyColor.copy(w.color).multiplyScalar(a),u.groundColor.copy(w.groundColor).multiplyScalar(a),W.hemi[L]=u,L++}}if(z>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=q0.LTC_FLOAT_1,W.rectAreaLTC2=q0.LTC_FLOAT_2;else W.rectAreaLTC1=q0.LTC_HALF_1,W.rectAreaLTC2=q0.LTC_HALF_2;W.ambient[0]=N,W.ambient[1]=q,W.ambient[2]=G;let S=W.hash;if(S.sunLength!==D||S.directionalLength!==F||S.pointLength!==E||S.spotLength!==B||S.rectAreaLength!==z||S.hemiLength!==L||S.numSunShadows!==R||S.numDirectionalShadows!==A||S.numPointShadows!==P||S.numSpotShadows!==O||S.numSpotMaps!==V||S.numLightProbes!==p)W.sun.length=D,W.directional.length=F,W.spot.length=B,W.rectArea.length=z,W.point.length=E,W.hemi.length=L,W.sunShadow.length=R,W.sunShadowMap.length=R,W.sunShadowMatrix.length=I,W.sunShadowCascade.length=I,W.directionalShadow.length=A,W.directionalShadowMap.length=A,W.directionalShadowMatrix.length=A,W.pointShadow.length=P,W.pointShadowMap.length=P,W.pointShadowMatrix.length=P,W.spotShadow.length=O,W.spotShadowMap.length=O,W.spotLightMatrix.length=O+V-C,W.spotLightMap.length=V,W.numSpotLightShadowsWithMaps=C,W.numLightProbes=p,S.sunLength=D,S.directionalLength=F,S.pointLength=E,S.spotLength=B,S.rectAreaLength=z,S.hemiLength=L,S.numSunShadows=R,S.numDirectionalShadows=A,S.numPointShadows=P,S.numSpotShadows=O,S.numSpotMaps=V,S.numLightProbes=p,W.version=A5++}function X(U,N){let q=0,G=0,D=0,R=0,I=0,F=0,E=N.matrixWorldInverse;for(let B=0,z=U.length;B<z;B++){let L=U[B];if(L.isSunLight){let A=W.sun[q];A.direction.setFromMatrixPosition(L.matrixWorld),A.direction.transformDirection(E),q++}else if(L.isDirectionalLight){let A=W.directional[G];A.direction.setFromMatrixPosition(L.matrixWorld),Z.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(Z),A.direction.transformDirection(E),G++}else if(L.isSpotLight){let A=W.spot[R];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(E),A.direction.setFromMatrixPosition(L.matrixWorld),Z.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(Z),A.direction.transformDirection(E),R++}else if(L.isRectAreaLight){let A=W.rectArea[I];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(E),H.identity(),K.copy(L.matrixWorld),K.premultiply(E),H.extractRotation(K),A.halfWidth.set(L.width*0.5,0,0),A.halfHeight.set(0,L.height*0.5,0),A.halfWidth.applyMatrix4(H),A.halfHeight.applyMatrix4(H),I++}else if(L.isPointLight){let A=W.point[D];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(E),D++}else if(L.isHemisphereLight){let A=W.hemi[F];A.direction.setFromMatrixPosition(L.matrixWorld),A.direction.transformDirection(E),F++}}}return{setup:Y,setupView:X,state:W}}function KH(J){let Q=new P5(J),$=[],W=[],Z=[];function K(q){N.camera=q,$.length=0,W.length=0,Z.length=0}function H(q){if(q.isLightProbeGrid)Z.push(q);else $.push(q)}function Y(q){W.push(q)}function X(){Q.setup($),Z.sort((q,G)=>q.priority-G.priority||q.id-G.id)}function U(q){Q.setupView($,q)}let N={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:N,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function C5(J){let Q=new WeakMap;function $(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new KH(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new KH(J),H.push(Y);else Y=H[K];return Y}function W(){Q=new WeakMap}return{get:$,dispose:W}}var w5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S5=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],j5=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],HH=new i0,D7=new j,XW=new j;function y5(J,Q,$){let W=new s9,Z=new X0,K=new X0,H=new HJ,Y=new u$,X=new c$,U={},N=$.maxTextureSize,q={[w8]:fJ,[fJ]:w8,[Z9]:Z9},G=new I9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X0},radius:{value:4}},vertexShader:w5,fragmentShader:T5}),D=G.clone();D.defines.HORIZONTAL_PASS=1;let R=new UJ;R.setAttribute("position",new rJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let I=new J9(R,G),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$7;let E=this.type;this.render=function(P,O,V){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(P.length===0)return;if(this.type===UZ)C0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$7;let C=J.getRenderTarget(),p=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),g=J.state;if(g.setBlending(o9),g.buffers.depth.getReversed()===!0)g.buffers.color.setClear(0,0,0,0);else g.buffers.color.setClear(1,1,1,1);g.buffers.depth.setTest(!0),g.setScissorTest(!1);let i=E!==this.type;if(i)O.traverse(function(w){if(w.material)if(Array.isArray(w.material))w.material.forEach((c)=>c.needsUpdate=!0);else w.material.needsUpdate=!0});for(let w=0,c=P.length;w<c;w++){let a=P[w],x=a.shadow;if(x===void 0){C0("WebGLShadowMap:",a,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;Z.copy(x.mapSize);let K0=x.getFrameExtents();if(Z.multiply(K0),K.copy(x.mapSize),Z.x>N||Z.y>N){if(Z.x>N)K.x=Math.floor(N/K0.x),Z.x=K.x*K0.x,x.mapSize.x=K.x;if(Z.y>N)K.y=Math.floor(N/K0.y),Z.y=K.y*K0.y,x.mapSize.y=K.y}let u=J.state.buffers.depth.getReversed();if(x.camera._reversedDepth=u,x.map===null||i===!0){if(x.map!==null){if(x.map.depthTexture!==null)x.map.depthTexture.dispose(),x.map.depthTexture=null;x.map.dispose()}if(this.type===C8){if(a.isPointLight){C0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new lJ(Z.x,Z.y,{format:r9,type:H9,minFilter:mJ,magFilter:mJ,generateMipmaps:!1}),x.map.texture.name=a.name+".shadowMap",x.map.depthTexture=new h9(Z.x,Z.y,M9),x.map.depthTexture.name=a.name+".shadowMapDepth",x.map.depthTexture.format=j8,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=S9,x.map.depthTexture.magFilter=S9}else{if(a.isPointLight)x.map=new T6(Z.x),x.map.depthTexture=new D6(Z.x,y9);else x.map=new lJ(Z.x,Z.y),x.map.depthTexture=new h9(Z.x,Z.y,y9);if(x.map.depthTexture.name=a.name+".shadowMap",x.map.depthTexture.format=j8,this.type===$7)x.map.depthTexture.compareFunction=u?U$:X$,x.map.depthTexture.minFilter=mJ,x.map.depthTexture.magFilter=mJ;else x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=S9,x.map.depthTexture.magFilter=S9}x.camera.updateProjectionMatrix()}if(x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==Z.x||x.map.height!==Z.y))x.map.setSize(Z.x,Z.y);let t=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();if(a.isPointLight!==!0)x.updateMatrices(a,V);let $0=(x.camera.layers.mask&4294967294)!==0?x.camera.layers:V.layers;for(let B0=0;B0<t;B0++){let o=x.getCamera(B0);if(a.isPointLight){let{camera:Q0,matrix:L0}=x,P0=a.distance||Q0.far;if(P0!==Q0.far)Q0.far=P0,Q0.updateProjectionMatrix();D7.setFromMatrixPosition(a.matrixWorld),Q0.position.copy(D7),XW.copy(Q0.position),XW.add(S5[B0]),Q0.up.copy(j5[B0]),Q0.lookAt(XW),Q0.updateMatrixWorld(),L0.makeTranslation(-D7.x,-D7.y,-D7.z),HH.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),x._frustum.setFromProjectionMatrix(HH,Q0.coordinateSystem,Q0.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)J.setRenderTarget(x.map,B0),J.clear();else{if(B0===0)J.setRenderTarget(x.map),J.clear();let Q0=x.getViewport(B0);H.set(K.x*Q0.x,K.y*Q0.y,K.x*Q0.z,K.y*Q0.w),g.viewport(H)}W=x.getFrustum(B0),L(O,V,o,a,$0,this.type)}if(x.isPointLightShadow!==!0&&this.type===C8)B(x,V);x.needsUpdate=!1}E=this.type,F.needsUpdate=!1,J.setRenderTarget(C,p,S)};function B(P,O){let V=Q.update(I);if(G.defines.VSM_SAMPLES!==P.blurSamples)G.defines.VSM_SAMPLES=P.blurSamples,D.defines.VSM_SAMPLES=P.blurSamples,G.needsUpdate=!0,D.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new lJ(Z.x,Z.y,{format:r9,type:H9});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);G.uniforms.shadow_pass.value=P.map.depthTexture,G.uniforms.resolution.value.set(P.map.width,P.map.height),G.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(O,null,V,G,I,null),D.uniforms.shadow_pass.value=P.mapPass.texture,D.uniforms.resolution.value.set(P.map.width,P.map.height),D.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(O,null,V,D,I,null)}function z(P,O,V,C){let p=null,S=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(S!==void 0)p=S;else if(p=V.isPointLight===!0?X:Y,J.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let g=p.uuid,i=O.uuid,w=U[g];if(w===void 0)w={},U[g]=w;let c=w[i];if(c===void 0)c=p.clone(),w[i]=c,O.addEventListener("dispose",A);p=c}if(p.visible=O.visible,p.wireframe=O.wireframe,C===C8)p.side=O.shadowSide!==null?O.shadowSide:O.side;else p.side=O.shadowSide!==null?O.shadowSide:q[O.side];if(p.alphaMap=O.alphaMap,p.alphaTest=O.alphaToCoverage===!0?0.5:O.alphaTest,p.map=O.map,p.clipShadows=O.clipShadows,p.clippingPlanes=O.clippingPlanes,p.clipIntersection=O.clipIntersection,p.displacementMap=O.displacementMap,p.displacementScale=O.displacementScale,p.displacementBias=O.displacementBias,p.wireframeLinewidth=O.wireframeLinewidth,p.linewidth=O.linewidth,V.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let g=J.properties.get(p);g.light=V}return p}function L(P,O,V,C,p,S){if(P.visible===!1)return;if(P.layers.test(p)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&S===C8)&&(!P.frustumCulled||P.intersectsFrustum(W))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);let w=Q.update(P),c=P.material;if(Array.isArray(c)){let a=w.groups;for(let x=0,K0=a.length;x<K0;x++){let u=a[x],t=c[u.materialIndex];if(t&&t.visible){let $0=z(P,t,C,S);P.onBeforeShadow(J,P,O,V,w,$0,u),J.renderBufferDirect(V,null,w,$0,P,u),P.onAfterShadow(J,P,O,V,w,$0,u)}}}else if(c.visible){let a=z(P,c,C,S);P.onBeforeShadow(J,P,O,V,w,a,null),J.renderBufferDirect(V,null,w,a,P,null),P.onAfterShadow(J,P,O,V,w,a,null)}}}let i=P.children;for(let w=0,c=i.length;w<c;w++)L(i[w],O,V,C,p,S)}function A(P){P.target.removeEventListener("dispose",A);for(let V in U){let C=U[V],p=P.target.uuid;if(p in C)C[p].dispose(),delete C[p]}}}function v5(J,Q){function $(){let T=!1,n=new HJ,d=null,J0=new HJ(0,0,0,0);return{setMask:function(W0){if(d!==W0&&!T)J.colorMask(W0,W0,W0,W0),d=W0},setLocked:function(W0){T=W0},setClear:function(W0,N0,A0,I0,F0){if(F0===!0)W0*=I0,N0*=I0,A0*=I0;if(n.set(W0,N0,A0,I0),J0.equals(n)===!1)J.clearColor(W0,N0,A0,I0),J0.copy(n)},reset:function(){T=!1,d=null,J0.set(-1,0,0,0)}}}function W(){let T=!1,n=!1,d=null,J0=null,W0=null;return{setReversed:function(N0){if(n!==N0){let A0=Q.get("EXT_clip_control");if(N0)A0.clipControlEXT(A0.LOWER_LEFT_EXT,A0.ZERO_TO_ONE_EXT);else A0.clipControlEXT(A0.LOWER_LEFT_EXT,A0.NEGATIVE_ONE_TO_ONE_EXT);n=N0;let I0=W0;W0=null,this.setClear(I0)}},getReversed:function(){return n},setTest:function(N0){if(N0)V0(J.DEPTH_TEST);else o0(J.DEPTH_TEST)},setMask:function(N0){if(d!==N0&&!T)J.depthMask(N0),d=N0},setFunc:function(N0){if(n)N0=HK[N0];if(J0!==N0){switch(N0){case TZ:J.depthFunc(J.NEVER);break;case SZ:J.depthFunc(J.ALWAYS);break;case jZ:J.depthFunc(J.LESS);break;case DQ:J.depthFunc(J.LEQUAL);break;case yZ:J.depthFunc(J.EQUAL);break;case vZ:J.depthFunc(J.GEQUAL);break;case fZ:J.depthFunc(J.GREATER);break;case hZ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}J0=N0}},setLocked:function(N0){T=N0},setClear:function(N0){if(W0!==N0){if(W0=N0,n)N0=1-N0;J.clearDepth(N0)}},reset:function(){T=!1,d=null,J0=null,W0=null,n=!1}}}function Z(){let T=!1,n=null,d=null,J0=null,W0=null,N0=null,A0=null,I0=null,F0=null;return{setTest:function(_0){if(!T)if(_0)V0(J.STENCIL_TEST);else o0(J.STENCIL_TEST)},setMask:function(_0){if(n!==_0&&!T)J.stencilMask(_0),n=_0},setFunc:function(_0,x0,D0){if(d!==_0||J0!==x0||W0!==D0)J.stencilFunc(_0,x0,D0),d=_0,J0=x0,W0=D0},setOp:function(_0,x0,D0){if(N0!==_0||A0!==x0||I0!==D0)J.stencilOp(_0,x0,D0),N0=_0,A0=x0,I0=D0},setLocked:function(_0){T=_0},setClear:function(_0){if(F0!==_0)J.clearStencil(_0),F0=_0},reset:function(){T=!1,n=null,d=null,J0=null,W0=null,N0=null,A0=null,I0=null,F0=null}}}let K=new $,H=new W,Y=new Z,X={},U=new WeakMap,N={},q={},G={},D=new WeakMap,R=[],I=null,F=!1,E=null,B=null,z=null,L=null,A=null,P=null,O=null,V=new h0(0,0,0),C=0,p=!1,S=null,g=null,i=null,w=null,c=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,K0=0,u=J.getParameter(J.VERSION);if(u.indexOf("WebGL")!==-1)K0=parseFloat(/^WebGL (\d)/.exec(u)[1]),x=K0>=1;else if(u.indexOf("OpenGL ES")!==-1)K0=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),x=K0>=2;let t=null,$0={},B0=J.getParameter(J.SCISSOR_BOX),o=J.getParameter(J.VIEWPORT),Q0=new HJ().fromArray(B0),L0=new HJ().fromArray(o);function P0(T,n,d,J0){let W0=new Uint8Array(4),N0=J.createTexture();J.bindTexture(T,N0),J.texParameteri(T,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(T,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let A0=0;A0<d;A0++)if(T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texImage3D(n,0,J.RGBA,1,1,J0,0,J.RGBA,J.UNSIGNED_BYTE,W0);else J.texImage2D(n+A0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,W0);return N0}let w0={};w0[J.TEXTURE_2D]=P0(J.TEXTURE_2D,J.TEXTURE_2D,1),w0[J.TEXTURE_CUBE_MAP]=P0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),w0[J.TEXTURE_2D_ARRAY]=P0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),w0[J.TEXTURE_3D]=P0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),V0(J.DEPTH_TEST),H.setFunc(DQ),hJ(!1),NJ(NQ),V0(J.CULL_FACE),GJ(o9);function V0(T){if(N[T]!==!0)J.enable(T),N[T]=!0}function o0(T){if(N[T]!==!1)J.disable(T),N[T]=!1}function m0(T,n){if(G[T]!==n){if(J.bindFramebuffer(T,n),G[T]=n,T===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=n;if(T===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=n;return!0}return!1}function b0(T,n){let d=R,J0=!1;if(T){if(d=D.get(n),d===void 0)d=[],D.set(n,d);let W0=T.textures;if(d.length!==W0.length||d[0]!==J.COLOR_ATTACHMENT0){for(let N0=0,A0=W0.length;N0<A0;N0++)d[N0]=J.COLOR_ATTACHMENT0+N0;d.length=W0.length,J0=!0}}else if(d[0]!==J.BACK)d[0]=J.BACK,J0=!0;if(J0)J.drawBuffers(d)}function WJ(T){if(I!==T)return J.useProgram(T),I=T,!0;return!1}let c0={[T8]:J.FUNC_ADD,[NZ]:J.FUNC_SUBTRACT,[EZ]:J.FUNC_REVERSE_SUBTRACT};c0[qZ]=J.MIN,c0[FZ]=J.MAX;let XJ={[DZ]:J.ZERO,[OZ]:J.ONE,[RZ]:J.SRC_COLOR,[kZ]:J.SRC_ALPHA,[AZ]:J.SRC_ALPHA_SATURATE,[zZ]:J.DST_COLOR,[VZ]:J.DST_ALPHA,[MZ]:J.ONE_MINUS_SRC_COLOR,[LZ]:J.ONE_MINUS_SRC_ALPHA,[IZ]:J.ONE_MINUS_DST_COLOR,[BZ]:J.ONE_MINUS_DST_ALPHA,[_Z]:J.CONSTANT_COLOR,[PZ]:J.ONE_MINUS_CONSTANT_COLOR,[CZ]:J.CONSTANT_ALPHA,[wZ]:J.ONE_MINUS_CONSTANT_ALPHA};function GJ(T,n,d,J0,W0,N0,A0,I0,F0,_0){if(T===o9){if(F===!0)o0(J.BLEND),F=!1;return}if(F===!1)V0(J.BLEND),F=!0;if(T!==GZ){if(T!==E||_0!==p){if(B!==T8||A!==T8)J.blendEquation(J.FUNC_ADD),B=T8,A=T8;if(_0)switch(T){case W7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case EQ:J.blendFunc(J.ONE,J.ONE);break;case qQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case FQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:S0("WebGLState: Invalid blending: ",T);break}else switch(T){case W7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case EQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case qQ:S0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case FQ:S0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:S0("WebGLState: Invalid blending: ",T);break}z=null,L=null,P=null,O=null,V.set(0,0,0),C=0,E=T,p=_0}return}if(W0=W0||n,N0=N0||d,A0=A0||J0,n!==B||W0!==A)J.blendEquationSeparate(c0[n],c0[W0]),B=n,A=W0;if(d!==z||J0!==L||N0!==P||A0!==O)J.blendFuncSeparate(XJ[d],XJ[J0],XJ[N0],XJ[A0]),z=d,L=J0,P=N0,O=A0;if(I0.equals(V)===!1||F0!==C)J.blendColor(I0.r,I0.g,I0.b,F0),V.copy(I0),C=F0;E=T,p=!1}function SJ(T,n){T.side===Z9?o0(J.CULL_FACE):V0(J.CULL_FACE);let d=T.side===fJ;if(n)d=!d;hJ(d),T.blending===W7&&T.transparent===!1?GJ(o9):GJ(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),H.setFunc(T.depthFunc),H.setTest(T.depthTest),H.setMask(T.depthWrite),K.setMask(T.colorWrite);let J0=T.stencilWrite;if(Y.setTest(J0),J0)Y.setMask(T.stencilWriteMask),Y.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),Y.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass);jJ(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?V0(J.SAMPLE_ALPHA_TO_COVERAGE):o0(J.SAMPLE_ALPHA_TO_COVERAGE)}function hJ(T){if(S!==T){if(T)J.frontFace(J.CW);else J.frontFace(J.CCW);S=T}}function NJ(T){if(T!==YZ){if(V0(J.CULL_FACE),T!==g)if(T===NQ)J.cullFace(J.BACK);else if(T===XZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else o0(J.CULL_FACE);g=T}function BJ(T){if(T!==i){if(x)J.lineWidth(T);i=T}}function jJ(T,n,d){if(T){if(V0(J.POLYGON_OFFSET_FILL),w!==n||c!==d){if(w=n,c=d,H.getReversed())n=-n,d=-d;J.polygonOffset(n,d)}}else o0(J.POLYGON_OFFSET_FILL)}function yJ(T){if(T)V0(J.SCISSOR_TEST);else o0(J.SCISSOR_TEST)}function cJ(T){if(T===void 0)T=J.TEXTURE0+a-1;if(t!==T)J.activeTexture(T),t=T}function v(T,n,d){if(d===void 0)if(t===null)d=J.TEXTURE0+a-1;else d=t;let J0=$0[d];if(J0===void 0)J0={type:void 0,texture:void 0},$0[d]=J0;if(J0.type!==T||J0.texture!==n){if(t!==d)J.activeTexture(d),t=d;J.bindTexture(T,n||w0[T]),J0.type=T,J0.texture=n}}function nJ(){let T=$0[t];if(T!==void 0&&T.type!==void 0)J.bindTexture(T.type,null),T.type=void 0,T.texture=void 0}function r0(){try{J.compressedTexImage2D(...arguments)}catch(T){S0("WebGLState:",T)}}function OJ(){try{J.compressedTexImage3D(...arguments)}catch(T){S0("WebGLState:",T)}}function E0(){try{J.texSubImage2D(...arguments)}catch(T){S0("WebGLState:",T)}}function QJ(){try{J.texSubImage3D(...arguments)}catch(T){S0("WebGLState:",T)}}function T0(){try{J.compressedTexSubImage2D(...arguments)}catch(T){S0("WebGLState:",T)}}function v0(){try{J.compressedTexSubImage3D(...arguments)}catch(T){S0("WebGLState:",T)}}function zJ(){try{J.texStorage2D(...arguments)}catch(T){S0("WebGLState:",T)}}function _(){try{J.texStorage3D(...arguments)}catch(T){S0("WebGLState:",T)}}function M(){try{J.texImage2D(...arguments)}catch(T){S0("WebGLState:",T)}}function f(){try{J.texImage3D(...arguments)}catch(T){S0("WebGLState:",T)}}function e(T){if(q[T]!==void 0)return q[T];else return J.getParameter(T)}function r(T,n){if(q[T]!==n)J.pixelStorei(T,n),q[T]=n}function Z0(T){if(Q0.equals(T)===!1)J.scissor(T.x,T.y,T.z,T.w),Q0.copy(T)}function U0(T){if(L0.equals(T)===!1)J.viewport(T.x,T.y,T.z,T.w),L0.copy(T)}function l(T,n){let d=U.get(n);if(d===void 0)d=new WeakMap,U.set(n,d);let J0=d.get(T);if(J0===void 0)J0=J.getUniformBlockIndex(n,T.name),J.uniformBlockBinding(n,J0,J0),d.set(T,J0)}function s(T,n,d){let W0=U.get(n).get(T);if(X[W0]!==d)J.bindBufferBase(J.UNIFORM_BUFFER,W0,d),X[W0]=d}function H0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},q={},t=null,$0={},G={},X={},D=new WeakMap,R=[],I=null,F=!1,E=null,B=null,z=null,L=null,A=null,P=null,O=null,V=new h0(0,0,0),C=0,p=!1,S=null,g=null,i=null,w=null,c=null,Q0.set(0,0,J.canvas.width,J.canvas.height),L0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:V0,disable:o0,bindFramebuffer:m0,drawBuffers:b0,useProgram:WJ,setBlending:GJ,setMaterial:SJ,setFlipSided:hJ,setCullFace:NJ,setLineWidth:BJ,setPolygonOffset:jJ,setScissorTest:yJ,activeTexture:cJ,bindTexture:v,unbindTexture:nJ,compressedTexImage2D:r0,compressedTexImage3D:OJ,texImage2D:M,texImage3D:f,pixelStorei:r,getParameter:e,updateUBOMapping:l,uniformBlockBinding:s,texStorage2D:zJ,texStorage3D:_,texSubImage2D:E0,texSubImage3D:QJ,compressedTexSubImage2D:T0,compressedTexSubImage3D:v0,scissor:Z0,viewport:U0,reset:H0}}function f5(J,Q,$,W,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new X0,N=new WeakMap,q=new Set,G,D=new WeakMap,R=new Set,I=new FinalizationRegistry((_)=>R.delete(_)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(_){}function E(_,M){return F?new OffscreenCanvas(_,M):a8("canvas")}function B(_,M,f){let e=1,r=zJ(_);if(r.width>f||r.height>f)e=f/Math.max(r.width,r.height);if(e<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let Z0=Math.floor(e*r.width),U0=Math.floor(e*r.height);if(G===void 0)G=E(Z0,U0);let l=M?E(Z0,U0):G;return l.width=Z0,l.height=U0,l.getContext("2d").drawImage(_,0,0,Z0,U0),C0("WebGLRenderer: Texture has been resized from ("+r.width+"x"+r.height+") to ("+Z0+"x"+U0+")."),l}else{if("data"in _)C0("WebGLRenderer: Image in DataTexture is too big ("+r.width+"x"+r.height+").");return _}return _}function z(_){return _.generateMipmaps}function L(_){J.generateMipmap(_)}function A(_){if(_.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(_.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(_,M,f,e,r,Z0=!1){if(_!==null){if(J[_]!==void 0)return J[_];C0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let U0;if(e){if(U0=Q.get("EXT_texture_norm16"),!U0)C0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let l=M;if(M===J.RED){if(f===J.FLOAT)l=J.R32F;if(f===J.HALF_FLOAT)l=J.R16F;if(f===J.UNSIGNED_BYTE)l=J.R8;if(f===J.UNSIGNED_SHORT&&U0)l=U0.R16_EXT;if(f===J.SHORT&&U0)l=U0.R16_SNORM_EXT}if(M===J.RED_INTEGER){if(f===J.UNSIGNED_BYTE)l=J.R8UI;if(f===J.UNSIGNED_SHORT)l=J.R16UI;if(f===J.UNSIGNED_INT)l=J.R32UI;if(f===J.BYTE)l=J.R8I;if(f===J.SHORT)l=J.R16I;if(f===J.INT)l=J.R32I}if(M===J.RG){if(f===J.FLOAT)l=J.RG32F;if(f===J.HALF_FLOAT)l=J.RG16F;if(f===J.UNSIGNED_BYTE)l=J.RG8;if(f===J.UNSIGNED_SHORT&&U0)l=U0.RG16_EXT;if(f===J.SHORT&&U0)l=U0.RG16_SNORM_EXT}if(M===J.RG_INTEGER){if(f===J.UNSIGNED_BYTE)l=J.RG8UI;if(f===J.UNSIGNED_SHORT)l=J.RG16UI;if(f===J.UNSIGNED_INT)l=J.RG32UI;if(f===J.BYTE)l=J.RG8I;if(f===J.SHORT)l=J.RG16I;if(f===J.INT)l=J.RG32I}if(M===J.RGB_INTEGER){if(f===J.UNSIGNED_BYTE)l=J.RGB8UI;if(f===J.UNSIGNED_SHORT)l=J.RGB16UI;if(f===J.UNSIGNED_INT)l=J.RGB32UI;if(f===J.BYTE)l=J.RGB8I;if(f===J.SHORT)l=J.RGB16I;if(f===J.INT)l=J.RGB32I}if(M===J.RGBA_INTEGER){if(f===J.UNSIGNED_BYTE)l=J.RGBA8UI;if(f===J.UNSIGNED_SHORT)l=J.RGBA16UI;if(f===J.UNSIGNED_INT)l=J.RGBA32UI;if(f===J.BYTE)l=J.RGBA8I;if(f===J.SHORT)l=J.RGBA16I;if(f===J.INT)l=J.RGBA32I}if(M===J.RGB){if(f===J.UNSIGNED_SHORT&&U0)l=U0.RGB16_EXT;if(f===J.SHORT&&U0)l=U0.RGB16_SNORM_EXT;if(f===J.UNSIGNED_INT_5_9_9_9_REV)l=J.RGB9_E5;if(f===J.UNSIGNED_INT_10F_11F_11F_REV)l=J.R11F_G11F_B10F}if(M===J.RGBA){let s=Z0?Y$:u0.getTransfer(r);if(f===J.FLOAT)l=J.RGBA32F;if(f===J.HALF_FLOAT)l=J.RGBA16F;if(f===J.UNSIGNED_BYTE)l=s===JJ?J.SRGB8_ALPHA8:J.RGBA8;if(f===J.UNSIGNED_SHORT&&U0)l=U0.RGBA16_EXT;if(f===J.SHORT&&U0)l=U0.RGBA16_SNORM_EXT;if(f===J.UNSIGNED_SHORT_4_4_4_4)l=J.RGBA4;if(f===J.UNSIGNED_SHORT_5_5_5_1)l=J.RGB5_A1}if(l===J.R16F||l===J.R32F||l===J.RG16F||l===J.RG32F||l===J.RGBA16F||l===J.RGBA32F)Q.get("EXT_color_buffer_float");return l}function O(_,M){let f;if(_){if(M===null||M===y9||M===a9)f=J.DEPTH24_STENCIL8;else if(M===M9)f=J.DEPTH32F_STENCIL8;else if(M===H7)f=J.DEPTH24_STENCIL8,C0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===y9||M===a9)f=J.DEPTH_COMPONENT24;else if(M===M9)f=J.DEPTH_COMPONENT32F;else if(M===H7)f=J.DEPTH_COMPONENT16;return f}function V(_,M){if(z(_)===!0||_.isFramebufferTexture&&_.minFilter!==S9&&_.minFilter!==mJ)return Math.log2(Math.max(M.width,M.height))+1;else if(_.mipmaps.length>0)return _.mipmaps.length;else if(_.isCompressedTexture&&Array.isArray(_.image))return M.mipmaps.length;else return 1}function C(_){let M=new WeakRef(_);W.get(_).__ref=M,R.add(M),I.register(_,M,M)}function p(_){let M=W.get(_).__ref;if(M===void 0)return;R.delete(M),I.unregister(M)}function S(_){i(_.target)}function g(_){w(_.target)}function i(_){if(_.removeEventListener("dispose",S),p(_),a(_),_.isVideoTexture)N.delete(_);if(_.isHTMLTexture)q.delete(_)}function w(_){_.removeEventListener("dispose",g),p(_),K0(_)}function c(){for(let _ of R){let M=_.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)w(M);else i(M)}R.clear(),q.clear()}function a(_){let M=W.get(_);if(M.__webglInit===void 0)return;let f=_.source,e=D.get(f);if(e){let r=e[M.__cacheKey];if(r.usedTimes--,r.usedTimes===0)x(_);if(Object.keys(e).length===0)D.delete(f)}W.remove(_)}function x(_){let M=W.get(_);J.deleteTexture(M.__webglTexture);let f=_.source,e=D.get(f);delete e[M.__cacheKey],H.memory.textures--}function K0(_){let M=W.get(_);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let f=_.depthTexture;if(f&&f.renderTarget===_)i(f);if(_.isWebGLCubeRenderTarget)for(let r=0;r<6;r++){if(Array.isArray(M.__webglFramebuffer[r]))for(let Z0=0;Z0<M.__webglFramebuffer[r].length;Z0++)J.deleteFramebuffer(M.__webglFramebuffer[r][Z0]);else J.deleteFramebuffer(M.__webglFramebuffer[r]);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer[r])}else{if(Array.isArray(M.__webglFramebuffer))for(let r=0;r<M.__webglFramebuffer.length;r++)J.deleteFramebuffer(M.__webglFramebuffer[r]);else J.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)J.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let r=0;r<M.__webglColorRenderbuffer.length;r++)if(M.__webglColorRenderbuffer[r])J.deleteRenderbuffer(M.__webglColorRenderbuffer[r])}if(M.__webglDepthRenderbuffer)J.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let e=_.textures;for(let r=0,Z0=e.length;r<Z0;r++){let U0=W.get(e[r]);if(U0.__webglTexture)J.deleteTexture(U0.__webglTexture),H.memory.textures--;W.remove(e[r])}W.remove(_)}let u=0;function t(){u=0}function $0(){return u}function B0(_){u=_}function o(){let _=u;if(_>=Z.maxTextures)C0("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+Z.maxTextures);return u+=1,_}function Q0(_){let M=[];return M.push(_.wrapS),M.push(_.wrapT),M.push(_.wrapR||0),M.push(_.magFilter),M.push(_.minFilter),M.push(_.anisotropy),M.push(_.internalFormat),M.push(_.format),M.push(_.type),M.push(_.generateMipmaps),M.push(_.mipmapsAutoUpdate),M.push(_.premultiplyAlpha),M.push(_.flipY),M.push(_.unpackAlignment),M.push(_.colorSpace),M.join()}function L0(_,M){let f=W.get(_);if(_.isVideoTexture)T0(_);if(_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&f.__version!==_.version){let e=_.image;if(e===null)C0("WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)C0("WebGLRenderer: Texture marked for update but image is incomplete");else{SJ(f,_,M);return}}else if(_.isExternalTexture)f.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,f.__webglTexture,J.TEXTURE0+M)}function P0(_,M){let f=W.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&f.__version!==_.version){SJ(f,_,M);return}else if(_.isExternalTexture)f.__webglTexture=_.sourceTexture?_.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,f.__webglTexture,J.TEXTURE0+M)}function w0(_,M){let f=W.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&f.__version!==_.version){SJ(f,_,M);return}$.bindTexture(J.TEXTURE_3D,f.__webglTexture,J.TEXTURE0+M)}function V0(_,M){let f=W.get(_);if(_.version>0&&f.__version!==_.version){hJ(f,_,M);return}$.bindTexture(J.TEXTURE_CUBE_MAP,f.__webglTexture,J.TEXTURE0+M)}let o0={[pZ]:J.REPEAT,[J6]:J.CLAMP_TO_EDGE,[mZ]:J.MIRRORED_REPEAT},m0={[S9]:J.NEAREST,[lZ]:J.NEAREST_MIPMAP_NEAREST,[K7]:J.NEAREST_MIPMAP_LINEAR,[mJ]:J.LINEAR,[Q6]:J.LINEAR_MIPMAP_NEAREST,[j9]:J.LINEAR_MIPMAP_LINEAR},b0={[tZ]:J.NEVER,[G$]:J.ALWAYS,[eZ]:J.LESS,[X$]:J.LEQUAL,[JK]:J.EQUAL,[U$]:J.GEQUAL,[QK]:J.GREATER,[$K]:J.NOTEQUAL};function WJ(_,M){if(M.type===M9&&Q.has("OES_texture_float_linear")===!1&&(M.magFilter===mJ||M.magFilter===Q6||M.magFilter===K7||M.magFilter===j9||M.minFilter===mJ||M.minFilter===Q6||M.minFilter===K7||M.minFilter===j9))C0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(_,J.TEXTURE_WRAP_S,o0[M.wrapS]),J.texParameteri(_,J.TEXTURE_WRAP_T,o0[M.wrapT]),_===J.TEXTURE_3D||_===J.TEXTURE_2D_ARRAY)J.texParameteri(_,J.TEXTURE_WRAP_R,o0[M.wrapR]);if(J.texParameteri(_,J.TEXTURE_MAG_FILTER,m0[M.magFilter]),J.texParameteri(_,J.TEXTURE_MIN_FILTER,m0[M.minFilter]),M.compareFunction)J.texParameteri(_,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(_,J.TEXTURE_COMPARE_FUNC,b0[M.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===S9)return;if(M.minFilter!==K7&&M.minFilter!==j9)return;if(M.type===M9&&Q.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||W.get(M).__currentAnisotropy){let f=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(_,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,Z.getMaxAnisotropy())),W.get(M).__currentAnisotropy=M.anisotropy}}}function c0(_,M){let f=!1;if(_.__webglInit===void 0)_.__webglInit=!0,M.addEventListener("dispose",S),C(M);let e=M.source,r=D.get(e);if(r===void 0)r={},D.set(e,r);let Z0=Q0(M);if(Z0!==_.__cacheKey){if(r[Z0]===void 0)r[Z0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,f=!0;r[Z0].usedTimes++;let U0=r[_.__cacheKey];if(U0!==void 0){if(r[_.__cacheKey].usedTimes--,U0.usedTimes===0)x(M)}_.__cacheKey=Z0,_.__webglTexture=r[Z0].texture}return f}function XJ(_,M,f){return Math.floor(Math.floor(_/f)/M)}function GJ(_,M,f,e){let Z0=_.updateRanges;if(Z0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,M.width,M.height,f,e,M.data);else{Z0.sort((T,n)=>T.start-n.start);let U0=0;for(let T=1;T<Z0.length;T++){let n=Z0[U0],d=Z0[T],J0=n.start+n.count,W0=XJ(d.start,M.width,4),N0=XJ(n.start,M.width,4);if(d.start<=J0+1&&W0===N0&&XJ(d.start+d.count-1,M.width,4)===W0)n.count=Math.max(n.count,d.start+d.count-n.start);else++U0,Z0[U0]=d}Z0.length=U0+1;let l=$.getParameter(J.UNPACK_ROW_LENGTH),s=$.getParameter(J.UNPACK_SKIP_PIXELS),H0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,M.width);for(let T=0,n=Z0.length;T<n;T++){let d=Z0[T],J0=Math.floor(d.start/4),W0=Math.ceil(d.count/4),N0=J0%M.width,A0=Math.floor(J0/M.width),I0=W0,F0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,N0),$.pixelStorei(J.UNPACK_SKIP_ROWS,A0),$.texSubImage2D(J.TEXTURE_2D,0,N0,A0,I0,1,f,e,M.data)}_.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,l),$.pixelStorei(J.UNPACK_SKIP_PIXELS,s),$.pixelStorei(J.UNPACK_SKIP_ROWS,H0)}}function SJ(_,M,f){let e=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)e=J.TEXTURE_3D;let r=c0(_,M),Z0=M.source;$.bindTexture(e,_.__webglTexture,J.TEXTURE0+f);let U0=W.get(Z0);if(Z0.version!==U0.__version||r===!0){if($.activeTexture(J.TEXTURE0+f),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let F0=u0.getPrimaries(u0.workingColorSpace),_0=M.colorSpace===t9?null:u0.getPrimaries(M.colorSpace),x0=M.colorSpace===t9||F0===_0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,x0)}$.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let s=B(M.image,!1,Z.maxTextureSize);s=v0(M,s);let H0=K.convert(M.format,M.colorSpace),T=K.convert(M.type),n=P(M.internalFormat,H0,T,M.normalized,M.colorSpace,M.isVideoTexture);WJ(e,M);let d,J0=M.mipmaps,W0=M.isVideoTexture!==!0,N0=U0.__version===void 0||r===!0,A0=Z0.dataReady,I0=V(M,s);if(M.isDepthTexture){if(n=O(M.format===v9,M.type),N0)if(W0)$.texStorage2D(J.TEXTURE_2D,1,n,s.width,s.height);else $.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,H0,T,null)}else if(M.isDataTexture)if(J0.length>0){if(W0&&N0)$.texStorage2D(J.TEXTURE_2D,I0,n,J0[0].width,J0[0].height);for(let F0=0,_0=J0.length;F0<_0;F0++)if(d=J0[F0],W0){if(A0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,d.width,d.height,H0,T,d.data)}else $.texImage2D(J.TEXTURE_2D,F0,n,d.width,d.height,0,H0,T,d.data);M.generateMipmaps=!1}else if(W0){if(N0)$.texStorage2D(J.TEXTURE_2D,I0,n,s.width,s.height);if(A0)GJ(M,s,H0,T)}else $.texImage2D(J.TEXTURE_2D,0,n,s.width,s.height,0,H0,T,s.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(W0&&N0)$.texStorage3D(J.TEXTURE_2D_ARRAY,I0,n,J0[0].width,J0[0].height,s.depth);for(let F0=0,_0=J0.length;F0<_0;F0++)if(d=J0[F0],M.format!==k9)if(H0!==null)if(W0){if(A0)if(M.layerUpdates.size>0){let x0=HW(d.width,d.height,M.format,M.type);for(let D0 of M.layerUpdates){let t0=d.data.subarray(D0*x0/d.data.BYTES_PER_ELEMENT,(D0+1)*x0/d.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,D0,d.width,d.height,1,H0,t0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,0,d.width,d.height,s.depth,H0,d.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,F0,n,d.width,d.height,s.depth,0,d.data,0,0);else C0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(A0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,F0,0,0,0,d.width,d.height,s.depth,H0,T,d.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,F0,n,d.width,d.height,s.depth,0,H0,T,d.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(W0&&N0)$.texStorage2D(J.TEXTURE_2D,I0,n,J0[0].width,J0[0].height);for(let F0=0,_0=J0.length;F0<_0;F0++)if(d=J0[F0],M.format!==k9)if(H0!==null)if(W0){if(A0)$.compressedTexSubImage2D(J.TEXTURE_2D,F0,0,0,d.width,d.height,H0,d.data)}else $.compressedTexImage2D(J.TEXTURE_2D,F0,n,d.width,d.height,0,d.data);else C0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(A0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,d.width,d.height,H0,T,d.data)}else $.texImage2D(J.TEXTURE_2D,F0,n,d.width,d.height,0,H0,T,d.data)}else if(M.isDataArrayTexture)if(W0){if(N0)$.texStorage3D(J.TEXTURE_2D_ARRAY,I0,n,s.width,s.height,s.depth);if(A0)if(M.layerUpdates.size>0){let F0=HW(s.width,s.height,M.format,M.type);for(let _0 of M.layerUpdates){let x0=s.data.subarray(_0*F0/s.data.BYTES_PER_ELEMENT,(_0+1)*F0/s.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,_0,s.width,s.height,1,H0,T,x0)}M.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,H0,T,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,n,s.width,s.height,s.depth,0,H0,T,s.data);else if(M.isData3DTexture)if(W0){if(N0)$.texStorage3D(J.TEXTURE_3D,I0,n,s.width,s.height,s.depth);if(A0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,H0,T,s.data)}else $.texImage3D(J.TEXTURE_3D,0,n,s.width,s.height,s.depth,0,H0,T,s.data);else if(M.isFramebufferTexture){if(N0)if(W0)$.texStorage2D(J.TEXTURE_2D,I0,n,s.width,s.height);else{let{width:F0,height:_0}=s;for(let x0=0;x0<I0;x0++)$.texImage2D(J.TEXTURE_2D,x0,n,F0,_0,0,H0,T,null),F0>>=1,_0>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in J){let F0=J.canvas;if(!F0.hasAttribute("layoutsubtree"))F0.setAttribute("layoutsubtree","true");if(s.parentNode!==F0){F0.appendChild(s),q.add(M),F0.onpaint=(_0)=>{let x0=_0.changedElements;for(let D0 of q)if(x0.includes(D0.image))D0.needsUpdate=!0},F0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,s);else{let{RGBA:x0,RGBA:D0,UNSIGNED_BYTE:t0}=J;J.texElementImage2D(J.TEXTURE_2D,0,x0,D0,t0,s)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(J0.length>0){if(W0&&N0){let F0=zJ(J0[0]);$.texStorage2D(J.TEXTURE_2D,I0,n,F0.width,F0.height)}for(let F0=0,_0=J0.length;F0<_0;F0++)if(d=J0[F0],W0){if(A0)$.texSubImage2D(J.TEXTURE_2D,F0,0,0,H0,T,d)}else $.texImage2D(J.TEXTURE_2D,F0,n,H0,T,d);M.generateMipmaps=!1}else if(W0){if(N0){let F0=zJ(s);$.texStorage2D(J.TEXTURE_2D,I0,n,F0.width,F0.height)}if(A0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,H0,T,s)}else $.texImage2D(J.TEXTURE_2D,0,n,H0,T,s);if(z(M)&&M.mipmapsAutoUpdate===!0)L(e);if(U0.__version=Z0.version,M.onUpdate)M.onUpdate(M)}_.__version=M.version}function hJ(_,M,f){if(M.image.length!==6)return;let e=c0(_,M),r=M.source;$.bindTexture(J.TEXTURE_CUBE_MAP,_.__webglTexture,J.TEXTURE0+f);let Z0=W.get(r);if(r.version!==Z0.__version||e===!0){$.activeTexture(J.TEXTURE0+f);let U0=u0.getPrimaries(u0.workingColorSpace),l=M.colorSpace===t9?null:u0.getPrimaries(M.colorSpace),s=M.colorSpace===t9||U0===l?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let H0=M.isCompressedTexture||M.image[0].isCompressedTexture,T=M.image[0]&&M.image[0].isDataTexture,n=[];for(let D0=0;D0<6;D0++){if(!H0&&!T)n[D0]=B(M.image[D0],!0,Z.maxCubemapSize);else n[D0]=T?M.image[D0].image:M.image[D0];n[D0]=v0(M,n[D0])}let d=n[0],J0=K.convert(M.format,M.colorSpace),W0=K.convert(M.type),N0=P(M.internalFormat,J0,W0,M.normalized,M.colorSpace),A0=M.isVideoTexture!==!0,I0=Z0.__version===void 0||e===!0,F0=r.dataReady,_0=V(M,d);WJ(J.TEXTURE_CUBE_MAP,M);let x0;if(M.isDepthTexture){if(N0=O(M.format===v9,M.type),I0)if(A0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,N0,d.width,d.height);else for(let D0=0;D0<6;D0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,N0,d.width,d.height,0,J0,W0,null)}else if(H0){if(A0&&I0)$.texStorage2D(J.TEXTURE_CUBE_MAP,_0,N0,d.width,d.height);for(let D0=0;D0<6;D0++){x0=n[D0].mipmaps;for(let t0=0;t0<x0.length;t0++){let RJ=x0[t0];if(M.format!==k9)if(J0!==null)if(A0){if(F0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,t0,0,0,RJ.width,RJ.height,J0,RJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,t0,N0,RJ.width,RJ.height,0,RJ.data);else C0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(A0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,t0,0,0,RJ.width,RJ.height,J0,W0,RJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,t0,N0,RJ.width,RJ.height,0,J0,W0,RJ.data)}}}else{if(x0=M.mipmaps,A0&&I0){if(x0.length>0)_0++;let D0=zJ(n[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,_0,N0,D0.width,D0.height)}for(let D0=0;D0<6;D0++)if(T){if(A0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,0,0,n[D0].width,n[D0].height,J0,W0,n[D0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,N0,n[D0].width,n[D0].height,0,J0,W0,n[D0].data);for(let t0=0;t0<x0.length;t0++){let U9=x0[t0].image[D0].image;if(A0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,t0+1,0,0,U9.width,U9.height,J0,W0,U9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,t0+1,N0,U9.width,U9.height,0,J0,W0,U9.data)}}else{if(A0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,0,0,J0,W0,n[D0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,N0,J0,W0,n[D0]);for(let t0=0;t0<x0.length;t0++){let RJ=x0[t0];if(A0){if(F0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,t0+1,0,0,J0,W0,RJ.image[D0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,t0+1,N0,J0,W0,RJ.image[D0])}}}if(z(M)&&M.mipmapsAutoUpdate===!0)L(J.TEXTURE_CUBE_MAP);if(Z0.__version=r.version,M.onUpdate)M.onUpdate(M)}_.__version=M.version}function NJ(_,M,f,e,r,Z0){let U0=K.convert(f.format,f.colorSpace),l=K.convert(f.type),s=P(f.internalFormat,U0,l,f.normalized,f.colorSpace),H0=W.get(M),T=W.get(f);if(T.__renderTarget=M,!H0.__hasExternalTextures){let n=Math.max(1,M.width>>Z0),d=Math.max(1,M.height>>Z0);if(r===J.TEXTURE_3D||r===J.TEXTURE_2D_ARRAY)$.texImage3D(r,Z0,s,n,d,M.depth,0,U0,l,null);else $.texImage2D(r,Z0,s,n,d,0,U0,l,null)}if($.bindFramebuffer(J.FRAMEBUFFER,_),QJ(M))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,r,T.__webglTexture,0,E0(M));else if(r===J.TEXTURE_2D||r>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&r<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,r,T.__webglTexture,Z0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function BJ(_,M,f){if(J.bindRenderbuffer(J.RENDERBUFFER,_),M.depthBuffer){let e=M.depthTexture,r=e&&e.isDepthTexture?e.type:null,Z0=O(M.stencilBuffer,r),U0=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(QJ(M))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(M),Z0,M.width,M.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(M),Z0,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,Z0,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,U0,J.RENDERBUFFER,_)}else{let e=M.textures;for(let r=0;r<e.length;r++){let Z0=e[r],U0=K.convert(Z0.format,Z0.colorSpace),l=K.convert(Z0.type),s=P(Z0.internalFormat,U0,l,Z0.normalized,Z0.colorSpace);if(QJ(M))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,E0(M),s,M.width,M.height);else if(f)J.renderbufferStorageMultisample(J.RENDERBUFFER,E0(M),s,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,s,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function jJ(_,M,f){let e=M.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,_),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let r=W.get(M.depthTexture);r.__renderTarget=M;let Z0=e?M.depthTexture.image[0]:M.depthTexture.image;if(!r.__webglTexture||Z0.width!==M.width||Z0.height!==M.height)Z0.width=M.width,Z0.height=M.height,M.depthTexture.needsUpdate=!0;if(e)V0(M.depthTexture,0);else L0(M.depthTexture,0);let U0=r.__webglTexture,l=E0(M),s=e?J.TEXTURE_CUBE_MAP_POSITIVE_X+f:J.TEXTURE_2D,H0=M.depthTexture.format===v9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(M.depthTexture.format===j8)if(QJ(M))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,s,U0,0,l);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,s,U0,0);else if(M.depthTexture.format===v9)if(QJ(M))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,s,U0,0,l);else J.framebufferTexture2D(J.FRAMEBUFFER,H0,s,U0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yJ(_){let M=W.get(_),f=_.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==_.depthTexture){let e=_.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(e){let r=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,e.removeEventListener("dispose",r)};e.addEventListener("dispose",r),M.__depthDisposeCallback=r}M.__boundDepthTexture=e}if(_.depthTexture&&!M.__autoAllocateDepthBuffer)if(f)for(let e=0;e<6;e++)jJ(M.__webglFramebuffer[e],_,e);else if(_.texture.mipmaps.length>0)jJ(M.__webglFramebuffer[0],_,0);else jJ(M.__webglFramebuffer,_,0);else if(f){M.__webglDepthbuffer=[];for(let e=0;e<6;e++)if($.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[e]),M.__webglDepthbuffer[e]===void 0)M.__webglDepthbuffer[e]=J.createRenderbuffer(),BJ(M.__webglDepthbuffer[e],_,!1);else{let r=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=M.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,Z0)}}else{if(_.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=J.createRenderbuffer(),BJ(M.__webglDepthbuffer,_,!1);else{let r=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=M.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,Z0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function cJ(_,M,f){let e=W.get(_);if(M!==void 0)NJ(e.__webglFramebuffer,_,_.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(f!==void 0)yJ(_)}function v(_){let M=_.texture,f=W.get(_),e=W.get(M);_.addEventListener("dispose",g),C(_);let r=_.textures,Z0=_.isWebGLCubeRenderTarget===!0,U0=r.length>1;if(!U0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=M.version,H.memory.textures++}if(Z0){f.__webglFramebuffer=[];for(let l=0;l<6;l++)if(M.mipmaps.length>0){f.__webglFramebuffer[l]=[];for(let s=0;s<M.mipmaps.length;s++)f.__webglFramebuffer[l][s]=J.createFramebuffer()}else f.__webglFramebuffer[l]=J.createFramebuffer()}else{if(M.mipmaps.length>0){f.__webglFramebuffer=[];for(let l=0;l<M.mipmaps.length;l++)f.__webglFramebuffer[l]=J.createFramebuffer()}else f.__webglFramebuffer=J.createFramebuffer();if(U0)for(let l=0,s=r.length;l<s;l++){let H0=W.get(r[l]);if(H0.__webglTexture===void 0)H0.__webglTexture=J.createTexture(),H.memory.textures++}if(_.samples>0&&QJ(_)===!1){f.__webglMultisampledFramebuffer=J.createFramebuffer(),f.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,f.__webglMultisampledFramebuffer);for(let l=0;l<r.length;l++){let s=r[l];f.__webglColorRenderbuffer[l]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,f.__webglColorRenderbuffer[l]);let H0=K.convert(s.format,s.colorSpace),T=K.convert(s.type),n=P(s.internalFormat,H0,T,s.normalized,s.colorSpace,_.isXRRenderTarget===!0),d=E0(_);J.renderbufferStorageMultisample(J.RENDERBUFFER,d,n,_.width,_.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+l,J.RENDERBUFFER,f.__webglColorRenderbuffer[l])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),_.depthBuffer)f.__webglDepthRenderbuffer=J.createRenderbuffer(),BJ(f.__webglDepthRenderbuffer,_,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Z0){$.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),WJ(J.TEXTURE_CUBE_MAP,M);for(let l=0;l<6;l++)if(M.mipmaps.length>0)for(let s=0;s<M.mipmaps.length;s++)NJ(f.__webglFramebuffer[l][s],_,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+l,s);else NJ(f.__webglFramebuffer[l],_,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+l,0);if(z(M))L(J.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);$.unbindTexture()}else if(U0){for(let l=0,s=r.length;l<s;l++){let H0=r[l],T=W.get(H0),n=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)n=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(n,T.__webglTexture),WJ(n,H0),NJ(f.__webglFramebuffer,_,H0,J.COLOR_ATTACHMENT0+l,n,0),z(H0))L(n)}$.unbindTexture()}else{let l=J.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)l=_.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(l,e.__webglTexture),WJ(l,M),M.mipmaps.length>0)for(let s=0;s<M.mipmaps.length;s++)NJ(f.__webglFramebuffer[s],_,M,J.COLOR_ATTACHMENT0,l,s);else NJ(f.__webglFramebuffer,_,M,J.COLOR_ATTACHMENT0,l,0);if(z(M))L(l);else if(M.mipmaps.length>0)J.texParameteri(l,J.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);$.unbindTexture()}if(_.depthBuffer)yJ(_)}function nJ(_){let M=_.textures;for(let f=0,e=M.length;f<e;f++){let r=M[f];if(z(r)&&r.mipmapsAutoUpdate===!0){let Z0=A(_),U0=W.get(r).__webglTexture;$.bindTexture(Z0,U0),L(Z0),$.unbindTexture()}}}let r0=[];function OJ(_){if(_.samples>0){if(QJ(_)===!1){let{textures:M,width:f,height:e}=_,r=J.COLOR_BUFFER_BIT,Z0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,U0=W.get(_),l=M.length>1;if(l)for(let H0=0;H0<M.length;H0++)$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,U0.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglFramebuffer);for(let H0=0;H0<M.length;H0++){if(_.resolveDepthBuffer){if(_.depthBuffer)r|=J.DEPTH_BUFFER_BIT;if(_.stencilBuffer&&_.resolveStencilBuffer)r|=J.STENCIL_BUFFER_BIT}if(l){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,U0.__webglColorRenderbuffer[H0]);let T=W.get(M[H0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,T,0)}if(J.blitFramebuffer(0,0,f,e,0,0,f,e,r,J.NEAREST),X===!0){if(r0.length=0,r0.push(J.COLOR_ATTACHMENT0+H0),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1)r0.push(Z0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,r0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),l)for(let H0=0;H0<M.length;H0++){$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.RENDERBUFFER,U0.__webglColorRenderbuffer[H0]);let T=W.get(M[H0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,U0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+H0,J.TEXTURE_2D,T,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,U0.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&X){let M=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[M])}}}function E0(_){return Math.min(Z.maxSamples,_.samples)}function QJ(_){let M=W.get(_);return _.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function T0(_){let M=H.render.frame;if(N.get(_)!==M)N.set(_,M),_.update()}function v0(_,M){let{colorSpace:f,format:e,type:r}=_;if(_.isCompressedTexture===!0||_.isVideoTexture===!0)return M;if(f!==H$&&f!==t9)if(u0.getTransfer(f)===JJ){if(e!==k9||r!==tJ)C0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else S0("WebGLTextures: Unsupported texture color space:",f);return M}function zJ(_){if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement)U.width=_.naturalWidth||_.width,U.height=_.naturalHeight||_.height;else if(typeof VideoFrame<"u"&&_ instanceof VideoFrame)U.width=_.displayWidth,U.height=_.displayHeight;else U.width=_.width,U.height=_.height;return U}this.allocateTextureUnit=o,this.resetTextureUnits=t,this.getTextureUnits=$0,this.setTextureUnits=B0,this.setTexture2D=L0,this.setTexture2DArray=P0,this.setTexture3D=w0,this.setTextureCube=V0,this.rebindTextures=cJ,this.setupRenderTarget=v,this.updateRenderTargetMipmap=nJ,this.updateMultisampleRenderTarget=OJ,this.setupDepthRenderbuffer=yJ,this.setupFrameBufferTexture=NJ,this.useMultisampledRTT=QJ,this.dispose=c}function h5(J,Q){function $(W,Z=t9){let K,H=u0.getTransfer(Z);if(W===tJ)return J.UNSIGNED_BYTE;if(W===IQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===AQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===cZ)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===nZ)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===dZ)return J.BYTE;if(W===uZ)return J.SHORT;if(W===H7)return J.UNSIGNED_SHORT;if(W===zQ)return J.INT;if(W===y9)return J.UNSIGNED_INT;if(W===M9)return J.FLOAT;if(W===H9)return J.HALF_FLOAT;if(W===sZ)return J.ALPHA;if(W===iZ)return J.RGB;if(W===k9)return J.RGBA;if(W===j8)return J.DEPTH_COMPONENT;if(W===v9)return J.DEPTH_STENCIL;if(W===oZ)return J.RED;if(W===_Q)return J.RED_INTEGER;if(W===r9)return J.RG;if(W===PQ)return J.RG_INTEGER;if(W===CQ)return J.RGBA_INTEGER;if(W===$6||W===W6||W===Z6||W===K6)if(H===JJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===$6)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===W6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===Z6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===K6)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===$6)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===W6)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===Z6)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===K6)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===wQ||W===TQ||W===SQ||W===jQ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===wQ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===TQ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===SQ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===jQ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===yQ||W===vQ||W===fQ||W===hQ||W===bQ||W===H6||W===xQ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===yQ||W===vQ)return H===JJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===fQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===hQ)return K.COMPRESSED_R11_EAC;if(W===bQ)return K.COMPRESSED_SIGNED_R11_EAC;if(W===H6)return K.COMPRESSED_RG11_EAC;if(W===xQ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===gQ||W===pQ||W===mQ||W===lQ||W===dQ||W===uQ||W===cQ||W===nQ||W===sQ||W===iQ||W===oQ||W===aQ||W===rQ||W===tQ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===gQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===pQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===mQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===lQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===dQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===uQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===cQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===nQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===sQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===iQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===oQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===aQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===rQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===tQ)return H===JJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===eQ||W===J$||W===Q$)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===eQ)return H===JJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===J$)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===Q$)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===$$||W===W$||W===Y6||W===Z$)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===$$)return K.COMPRESSED_RED_RGTC1_EXT;if(W===W$)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===Y6)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===Z$)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===a9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var b5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class BH{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new O6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new I9({vertexShader:b5,fragmentShader:x5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new J9(new E7(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zH extends L9{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,N=null,q=null,G=null,D=null,R=typeof XRWebGLBinding<"u",I=new BH,F={},E=Q.getContextAttributes(),B=null,z=null,L=[],A=[],P=new X0,O=null,V=null,C=new vJ;C.viewport=new HJ;let p=new vJ;p.viewport=new HJ;let S=[C,p],g=new WW,i=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let Q0=L[o];if(Q0===void 0)Q0=new U7,L[o]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(o){let Q0=L[o];if(Q0===void 0)Q0=new U7,L[o]=Q0;return Q0.getGripSpace()},this.getHand=function(o){let Q0=L[o];if(Q0===void 0)Q0=new U7,L[o]=Q0;return Q0.getHandSpace()};function c(o){let Q0=A.indexOf(o.inputSource);if(Q0===-1)return;let L0=L[Q0];if(L0!==void 0)L0.update(o.inputSource,o.frame,X||K),L0.dispatchEvent({type:o.type,data:o.inputSource})}function a(){W.removeEventListener("select",c),W.removeEventListener("selectstart",c),W.removeEventListener("selectend",c),W.removeEventListener("squeeze",c),W.removeEventListener("squeezestart",c),W.removeEventListener("squeezeend",c),W.removeEventListener("end",a),W.removeEventListener("inputsourceschange",x);for(let o=0;o<L.length;o++){let Q0=A[o];if(Q0===null)continue;A[o]=null,L[o].disconnect(Q0)}i=null,w=null,I.reset();for(let o in F)delete F[o];if(J.setRenderTarget(B),G=null,q=null,N=null,W=null,z=null,B0.stop(),$.isPresenting=!1,J.setPixelRatio(O),J.setSize(P.width,P.height,!1),V!==null){let o=V.camera;o.fov=V.fov,o.zoom=V.zoom,o.updateProjectionMatrix(),V=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if(Z=o,$.isPresenting===!0)C0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(H=o,$.isPresenting===!0)C0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(o){X=o},this.getBaseLayer=function(){return q!==null?q:G},this.getBinding=function(){if(N===null&&R)N=new XRWebGLBinding(W,Q);return N},this.getFrame=function(){return D},this.getSession=function(){return W},this.setSession=async function(o){if(W=o,W!==null){if(B=J.getRenderTarget(),W.addEventListener("select",c),W.addEventListener("selectstart",c),W.addEventListener("selectend",c),W.addEventListener("squeeze",c),W.addEventListener("squeezestart",c),W.addEventListener("squeezeend",c),W.addEventListener("end",a),W.addEventListener("inputsourceschange",x),E.xrCompatible!==!0)await Q.makeXRCompatible();if(O=J.getPixelRatio(),J.getSize(P),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let L0={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:Z};G=new XRWebGLLayer(W,Q,L0),W.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),z=new lJ(G.framebufferWidth,G.framebufferHeight,{format:k9,type:tJ,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let L0=null,P0=null,w0=null;if(E.depth)w0=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,L0=E.stencil?v9:j8,P0=E.stencil?a9:y9;let V0={colorFormat:Q.RGBA8,depthFormat:w0,scaleFactor:Z};N=this.getBinding(),q=N.createProjectionLayer(V0),W.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),z=new lJ(q.textureWidth,q.textureHeight,{format:k9,type:tJ,depthTexture:new h9(q.textureWidth,q.textureHeight,P0,void 0,void 0,void 0,void 0,void 0,void 0,L0),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await W.requestReferenceSpace(H),B0.setContext(W),B0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return I.getDepthTexture()};function x(o){for(let Q0=0;Q0<o.removed.length;Q0++){let L0=o.removed[Q0],P0=A.indexOf(L0);if(P0>=0)A[P0]=null,L[P0].disconnect(L0)}for(let Q0=0;Q0<o.added.length;Q0++){let L0=o.added[Q0],P0=A.indexOf(L0);if(P0===-1){for(let V0=0;V0<L.length;V0++)if(V0>=A.length){A.push(L0),P0=V0;break}else if(A[V0]===null){A[V0]=L0,P0=V0;break}if(P0===-1)break}let w0=L[P0];if(w0)w0.connect(L0)}}function K0(o,Q0){if(Q0===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(Q0.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if(W===null)return;let{near:Q0,far:L0}=o;if(I.texture!==null){if(I.depthNear>0)Q0=I.depthNear;if(I.depthFar>0)L0=I.depthFar}if(g.near=p.near=C.near=Q0,g.far=p.far=C.far=L0,i!==g.near||w!==g.far)W.updateRenderState({depthNear:g.near,depthFar:g.far}),i=g.near,w=g.far;g.layers.mask=o.layers.mask|6,C.layers.mask=g.layers.mask&-5,p.layers.mask=g.layers.mask&-3;let P0=o.parent,w0=g.cameras;K0(g,P0);for(let V0=0;V0<w0.length;V0++)K0(w0[V0],P0);if(g.projectionMatrix.copy(C.projectionMatrix),g.projectionMatrixInverse.copy(C.projectionMatrixInverse),V===null&&o.isPerspectiveCamera)V={camera:o,fov:o.fov,zoom:o.zoom};u(o,g,P0)};function u(o,Q0,L0){if(L0===null)o.matrix.copy(Q0.matrixWorld);else o.matrix.copy(L0.matrixWorld),o.matrix.invert(),o.matrix.multiply(Q0.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy(Q0.projectionMatrix),o.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=n9*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return g},this.getFoveation=function(){if(q===null&&G===null)return;return Y},this.setFoveation=function(o){if(Y=o,q!==null)q.fixedFoveation=o;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=o},this.hasDepthSensing=function(){return I.texture!==null},this.getDepthSensingMesh=function(){return I.getMesh(g)},this.getCameraTexture=function(o){return F[o]};let t=null;function $0(o,Q0){if(U=Q0.getViewerPose(X||K),D=Q0,U!==null){let L0=U.views;if(G!==null)J.setRenderTargetFramebuffer(z,G.framebuffer),J.setRenderTarget(z);let P0=!1;if(L0.length!==g.cameras.length)g.cameras.length=0,P0=!0;for(let m0=0;m0<L0.length;m0++){let b0=L0[m0],WJ=null;if(G!==null)WJ=G.getViewport(b0);else{let XJ=N.getViewSubImage(q,b0);if(WJ=XJ.viewport,m0===0)J.setRenderTargetTextures(z,XJ.colorTexture,XJ.depthStencilTexture),J.setRenderTarget(z)}let c0=S[m0];if(c0===void 0)c0=new vJ,c0.layers.enable(m0),c0.viewport=new HJ,S[m0]=c0;if(c0.matrix.fromArray(b0.transform.matrix),c0.matrix.decompose(c0.position,c0.quaternion,c0.scale),c0.projectionMatrix.fromArray(b0.projectionMatrix),c0.projectionMatrixInverse.copy(c0.projectionMatrix).invert(),c0.viewport.set(WJ.x,WJ.y,WJ.width,WJ.height),m0===0)g.matrix.copy(c0.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale);if(P0===!0)g.cameras.push(c0)}let w0=W.enabledFeatures;if(w0&&w0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&R){N=$.getBinding();let m0=N.getDepthInformation(L0[0]);if(m0&&m0.isValid&&m0.texture)I.init(m0,W.renderState)}if(w0&&w0.includes("camera-access")&&R){J.state.unbindTexture(),N=$.getBinding();for(let m0=0;m0<L0.length;m0++){let b0=L0[m0].camera;if(b0){let WJ=F[b0];if(!WJ)WJ=new O6,F[b0]=WJ;let c0=N.getCameraImage(b0);WJ.sourceTexture=c0}}}}for(let L0=0;L0<L.length;L0++){let P0=A[L0],w0=L[L0];if(P0!==null&&w0!==void 0)w0.update(P0,Q0,X||K)}if(t)t(o,Q0);if(Q0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Q0});D=null}let B0=new YH;B0.setAnimationLoop($0),this.setAnimationLoop=function(o){t=o},this.dispose=function(){}}}var g5=new i0,IH=new y0;IH.set(-1,0,0,0,1,0,0,0,1);function p5(J,Q){function $(F,E){if(F.matrixAutoUpdate===!0)F.updateMatrix();E.value.copy(F.matrix)}function W(F,E){if(E.color.getRGB(F.fogColor.value,m$(J)),E.isFog)F.fogNear.value=E.near,F.fogFar.value=E.far;else if(E.isFogExp2)F.fogDensity.value=E.density}function Z(F,E,B,z,L){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)K(F,E);else if(E.isMeshLambertMaterial){if(K(F,E),E.envMap)F.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)K(F,E),q(F,E);else if(E.isMeshPhongMaterial){if(K(F,E),N(F,E),E.envMap)F.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(K(F,E),G(F,E),E.isMeshPhysicalMaterial)D(F,E,L)}else if(E.isMeshMatcapMaterial)K(F,E),R(F,E);else if(E.isMeshDepthMaterial)K(F,E);else if(E.isMeshDistanceMaterial)K(F,E),I(F,E);else if(E.isMeshNormalMaterial)K(F,E);else if(E.isLineBasicMaterial){if(H(F,E),E.isLineDashedMaterial)Y(F,E)}else if(E.isPointsMaterial)X(F,E,B,z);else if(E.isSpriteMaterial)U(F,E);else if(E.isShadowMaterial)F.color.value.copy(E.color),F.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function K(F,E){if(F.opacity.value=E.opacity,E.color)F.diffuse.value.copy(E.color);if(E.emissive)F.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)F.map.value=E.map,$(E.map,F.mapTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.bumpMap){if(F.bumpMap.value=E.bumpMap,$(E.bumpMap,F.bumpMapTransform),F.bumpScale.value=E.bumpScale,E.side===fJ)F.bumpScale.value*=-1}if(E.normalMap){if(F.normalMap.value=E.normalMap,$(E.normalMap,F.normalMapTransform),F.normalScale.value.copy(E.normalScale),E.side===fJ)F.normalScale.value.negate()}if(E.displacementMap)F.displacementMap.value=E.displacementMap,$(E.displacementMap,F.displacementMapTransform),F.displacementScale.value=E.displacementScale,F.displacementBias.value=E.displacementBias;if(E.emissiveMap)F.emissiveMap.value=E.emissiveMap,$(E.emissiveMap,F.emissiveMapTransform);if(E.specularMap)F.specularMap.value=E.specularMap,$(E.specularMap,F.specularMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest;let B=Q.get(E),z=B.envMap,L=B.envMapRotation;if(z){if(F.envMap.value=z,F.envMapRotation.value.setFromMatrix4(g5.makeRotationFromEuler(L)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(IH);F.reflectivity.value=E.reflectivity,F.ior.value=E.ior,F.refractionRatio.value=E.refractionRatio}if(E.lightMap)F.lightMap.value=E.lightMap,F.lightMapIntensity.value=E.lightMapIntensity,$(E.lightMap,F.lightMapTransform);if(E.aoMap)F.aoMap.value=E.aoMap,F.aoMapIntensity.value=E.aoMapIntensity,$(E.aoMap,F.aoMapTransform)}function H(F,E){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,E.map)F.map.value=E.map,$(E.map,F.mapTransform)}function Y(F,E){F.dashSize.value=E.dashSize,F.totalSize.value=E.dashSize+E.gapSize,F.scale.value=E.scale}function X(F,E,B,z){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,F.size.value=E.size*B,F.scale.value=z*0.5,E.map)F.map.value=E.map,$(E.map,F.uvTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest}function U(F,E){if(F.diffuse.value.copy(E.color),F.opacity.value=E.opacity,F.rotation.value=E.rotation,E.map)F.map.value=E.map,$(E.map,F.mapTransform);if(E.alphaMap)F.alphaMap.value=E.alphaMap,$(E.alphaMap,F.alphaMapTransform);if(E.alphaTest>0)F.alphaTest.value=E.alphaTest}function N(F,E){F.specular.value.copy(E.specular),F.shininess.value=Math.max(E.shininess,0.0001)}function q(F,E){if(E.gradientMap)F.gradientMap.value=E.gradientMap}function G(F,E){if(F.metalness.value=E.metalness,E.metalnessMap)F.metalnessMap.value=E.metalnessMap,$(E.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=E.roughness,E.roughnessMap)F.roughnessMap.value=E.roughnessMap,$(E.roughnessMap,F.roughnessMapTransform);if(E.envMap)F.envMapIntensity.value=E.envMapIntensity}function D(F,E,B){if(F.ior.value=E.ior,E.diffuseRoughness>0){if(F.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)F.diffuseRoughnessMap.value=E.diffuseRoughnessMap,$(E.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(E.sheen>0){if(F.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),F.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)F.sheenColorMap.value=E.sheenColorMap,$(E.sheenColorMap,F.sheenColorMapTransform);if(E.sheenRoughnessMap)F.sheenRoughnessMap.value=E.sheenRoughnessMap,$(E.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(F.clearcoat.value=E.clearcoat,F.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)F.clearcoatMap.value=E.clearcoatMap,$(E.clearcoatMap,F.clearcoatMapTransform);if(E.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,$(E.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(F.clearcoatNormalMap.value=E.clearcoatNormalMap,$(E.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===fJ)F.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)F.dispersion.value=E.dispersion;if(E.retroreflectivity>0)F.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(F.iridescence.value=E.iridescence,F.iridescenceIOR.value=E.iridescenceIOR,F.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)F.iridescenceMap.value=E.iridescenceMap,$(E.iridescenceMap,F.iridescenceMapTransform);if(E.iridescenceThicknessMap)F.iridescenceThicknessMap.value=E.iridescenceThicknessMap,$(E.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(E.transmission>0){if(F.transmission.value=E.transmission,F.transmissionSamplerMap.value=B.texture,F.transmissionSamplerSize.value.set(B.width,B.height),E.transmissionMap)F.transmissionMap.value=E.transmissionMap,$(E.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=E.thickness,E.thicknessMap)F.thicknessMap.value=E.thicknessMap,$(E.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=E.attenuationDistance,F.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(F.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)F.anisotropyMap.value=E.anisotropyMap,$(E.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=E.specularIntensity,F.specularColor.value.copy(E.specularColor),E.specularColorMap)F.specularColorMap.value=E.specularColorMap,$(E.specularColorMap,F.specularColorMapTransform);if(E.specularIntensityMap)F.specularIntensityMap.value=E.specularIntensityMap,$(E.specularIntensityMap,F.specularIntensityMapTransform)}function R(F,E){if(E.matcap)F.matcap.value=E.matcap}function I(F,E){let B=Q.get(E).light;F.referencePosition.value.setFromMatrixPosition(B.matrixWorld),F.nearDistance.value=B.shadow.camera.near,F.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function m5(J,Q,$,W){let Z={},K={};function H(B,z){let L=z.program;W.uniformBlockBinding(B,L,Z[B.id])}function Y(B,z){let L=Z[B.id];if(L===void 0)R(B),L=X(B),Z[B.id]=L,B.addEventListener("dispose",F);let A=z.program;W.updateUBOMapping(B,A);let P=Q.render.frame;if(K[B.id]!==P)U(B),K[B.id]=P}function X(B){let z=J.createBuffer(),L=B.__size,A=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,L,A),J.bindBuffer(J.UNIFORM_BUFFER,null),z}function U(B){let z=Z[B.id],L=B.uniforms,A=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,z);for(let P=0,O=L.length;P<O;P++){let V=L[P];if(Array.isArray(V))for(let C=0,p=V.length;C<p;C++)N(V[C],P,C,A);else N(V,P,0,A)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(B,z,L,A){if(G(B,z,L,A)===!0){let{__offset:P,value:O}=B;if(Array.isArray(O)){let V=0;for(let C=0;C<O.length;C++){let p=O[C],S=I(p,!0);q(p,B.__data,V),V+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else q(O,B.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,B.__data)}}function q(B,z,L){if(typeof B==="number"||typeof B==="boolean")z[L]=B;else if(B.isMatrix3)z[L]=B.elements[0],z[L+1]=B.elements[1],z[L+2]=B.elements[2],z[L+3]=0,z[L+4]=B.elements[3],z[L+5]=B.elements[4],z[L+6]=B.elements[5],z[L+7]=0,z[L+8]=B.elements[6],z[L+9]=B.elements[7],z[L+10]=B.elements[8],z[L+11]=0;else if(ArrayBuffer.isView(B))z.set(B.subarray(0,z.length-L),L);else B.toArray(z,L)}function G(B,z,L,A){let P=B.value,O=z+"_"+L;if(Array.isArray(P)){if(A[O]===void 0)A[O]=[];let V=A[O],C=!1;for(let p=0;p<P.length;p++)if(D(P[p],V,p)===!0)C=!0;return C}return D(P,A,O)}function D(B,z,L){if(z[L]===void 0){if(typeof B==="number"||typeof B==="boolean")z[L]=B;else if(ArrayBuffer.isView(B))z[L]=B.slice();else z[L]=B.clone();return!0}else{let A=z[L];if(typeof B==="number"||typeof B==="boolean"){if(A!==B)return z[L]=B,!0}else if(ArrayBuffer.isView(B))return!0;else if(A.equals(B)===!1)return A.copy(B),!0}return!1}function R(B){let z=B.uniforms,L=0,A=16;for(let O=0,V=z.length;O<V;O++){let C=Array.isArray(z[O])?z[O]:[z[O]];for(let p=0,S=C.length;p<S;p++){let g=C[p],i=Array.isArray(g.value)?g.value:[g.value],w=Array.isArray(z[O])||Array.isArray(g.value),c=L;for(let x=0,K0=i.length;x<K0;x++){let u=i[x],t=I(u,w),$0=L%A,B0=$0%t.boundary,o=$0+B0;if(L+=B0,o!==0&&A-o<t.storage)L+=A-o;if(x===0)c=L;L+=t.storage}let a=g.type==="int"?Int32Array:g.type==="uint"?Uint32Array:Float32Array;g.__data=new a((L-c)/Float32Array.BYTES_PER_ELEMENT),g.__offset=c}}let P=L%A;if(P>0)L+=A-P;return B.__size=L,B.__cache={},this}function I(B,z){let L={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")L.boundary=4,L.storage=4;else if(B.isVector2)L.boundary=8,L.storage=8;else if(B.isVector3||B.isColor)L.boundary=16,L.storage=12;else if(B.isVector4)L.boundary=16,L.storage=16;else if(B.isMatrix3)L.boundary=16,L.storage=48;else if(B.isMatrix4)L.boundary=16,L.storage=64;else if(B.isTexture)C0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(B))L.boundary=16,L.storage=B.byteLength;else C0("WebGLRenderer: Unsupported uniform value type.",B);if(z===!0)L.boundary=16,L.storage=Math.ceil(L.storage/16)*16;return L}function F(B){let z=B.target;z.removeEventListener("dispose",F),J.deleteBuffer(Z[z.id]),delete Z[z.id],delete K[z.id]}function E(){for(let B in Z)J.deleteBuffer(Z[B]);Z={},K={}}return{bind:H,update:Y,dispose:E}}var l5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Y9=null;function d5(){if(Y9===null)Y9=new E6(l5,16,16,r9,H9),Y9.name="DFG_LUT",Y9.minFilter=mJ,Y9.magFilter=mJ,Y9.wrapS=J6,Y9.wrapT=J6,Y9.generateMipmaps=!1,Y9.needsUpdate=!0;return Y9}class u5{constructor(J={}){let{canvas:Q=WK(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:q=!1,outputBufferType:G=tJ}=J;this.isWebGLRenderer=!0;let D;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=$.getContextAttributes().alpha}else D=K;let R=G,I=new Set([CQ,PQ,_Q]),F=new Set([tJ,y9,H7,a9,IQ,AQ]),E=new Uint32Array(4),B=new Int32Array(4),z={textures:[],min:[],max:[],resolution:[]},L=null,A=null,P=[],O=[],V=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=K9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,p=!1,S=null,g=null,i=null,w=null;this._outputColorSpace=rZ;let c=0,a=0,x=null,K0=-1,u=null,t=new HJ,$0=new HJ,B0=null,o=new h0(0),Q0=0,L0=Q.width,P0=Q.height,w0=1,V0=null,o0=null,m0=new HJ(0,0,L0,P0),b0=new HJ(0,0,L0,P0),WJ=!1,c0=new s9,XJ=new q6,GJ=!1,SJ=!1,hJ=new i0,NJ=new j,BJ=new HJ,jJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yJ=!1;function cJ(){return x===null?w0:1}let v=$;function nJ(k,y){return Q.getContext(k,y)}let r0,OJ,E0,QJ,T0,v0,zJ,_,M,f,e,r,Z0,U0,l,s,H0,T,n,d,J0,W0,N0;try{let k={alpha:!0,depth:W,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${HZ}`);if(Q.addEventListener("webglcontextlost",F0,!1),Q.addEventListener("webglcontextrestored",_0,!1),Q.addEventListener("webglcontextcreationerror",x0,!1),v===null){if(v=nJ("webgl2",k),v===null)if(nJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}A0()}catch(k){throw Q.removeEventListener("webglcontextlost",F0,!1),Q.removeEventListener("webglcontextrestored",_0,!1),Q.removeEventListener("webglcontextcreationerror",x0,!1),S0("WebGLRenderer: "+k.message),k}function A0(){if(r0=new JN(v),r0.init(),J0=new h5(v,r0),OJ=new dG(v,r0,J,J0),E0=new v5(v,r0),OJ.reversedDepthBuffer&&q)E0.buffers.depth.setReversed(!0);g=v.createFramebuffer(),i=v.createFramebuffer(),w=v.createFramebuffer(),QJ=new WN(v),T0=new L5,v0=new f5(v,r0,E0,T0,OJ,J0,QJ),zJ=new eG(C),_=new KX(v),W0=new mG(v,_),M=new QN(v,_,QJ,W0),f=new KN(v,M,_,W0,QJ),T=new ZN(v,OJ,v0),l=new uG(T0),e=new k5(C,zJ,r0,OJ,W0,l),r=new p5(C,T0),Z0=new B5,U0=new C5(r0),H0=new pG(C,zJ,E0,f,D,Y),s=new y5(C,f,OJ),N0=new m5(v,QJ,OJ,E0),n=new lG(v,r0,QJ),d=new $N(v,r0,QJ),QJ.programs=e.programs,C.capabilities=OJ,C.extensions=r0,C.properties=T0,C.renderLists=Z0,C.shadowMap=s,C.state=E0,C.info=QJ}if(R!==tJ)V=new YN(R,Q.width,Q.height,H,W,Z);let I0=new zH(C,v);this.xr=I0,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let k=r0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=r0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return w0},this.setPixelRatio=function(k){if(k===void 0)return;w0=k,this.setSize(L0,P0,!1)},this.getSize=function(k){return k.set(L0,P0)},this.setSize=function(k,y,m=!0){if(I0.isPresenting){C0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(L0=k,P0=y,Q.width=Math.floor(k*w0),Q.height=Math.floor(y*w0),m===!0)Q.style.width=k+"px",Q.style.height=y+"px";if(V!==null)V.setSize(Q.width,Q.height);this.setViewport(0,0,k,y)},this.getDrawingBufferSize=function(k){return k.set(L0*w0,P0*w0).floor()},this.setDrawingBufferSize=function(k,y,m){L0=k,P0=y,w0=m,Q.width=Math.floor(k*m),Q.height=Math.floor(y*m),this.setViewport(0,0,k,y)},this.setEffects=function(k){if(R===tJ){S0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let y=0;y<k.length;y++)if(k[y].isOutputPass===!0){C0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(t)},this.getViewport=function(k){return k.copy(m0)},this.setViewport=function(k,y,m,h){if(k.isVector4)m0.set(k.x,k.y,k.z,k.w);else m0.set(k,y,m,h);E0.viewport(t.copy(m0).multiplyScalar(cJ()).round())},this.getScissor=function(k){return k.copy(b0)},this.setScissor=function(k,y,m,h){if(k.isVector4)b0.set(k.x,k.y,k.z,k.w);else b0.set(k,y,m,h);E0.scissor($0.copy(b0).multiplyScalar(cJ()).round())},this.getScissorTest=function(){return WJ},this.setScissorTest=function(k){E0.setScissorTest(WJ=k)},this.setOpaqueSort=function(k){V0=k},this.setTransparentSort=function(k){o0=k},this.getClearColor=function(k){return k.copy(H0.getClearColor())},this.setClearColor=function(){H0.setClearColor(...arguments)},this.getClearAlpha=function(){return H0.getClearAlpha()},this.setClearAlpha=function(){H0.setClearAlpha(...arguments)},this.clear=function(k=!0,y=!0,m=!0){let h=0;if(k){let b=!1;if(x!==null){let G0=x.texture.format;b=I.has(G0)}if(b){let G0=x.texture.type,R0=F.has(G0),Y0=H0.getClearColor(),O0=H0.getClearAlpha(),z0=Y0.r,f0=Y0.g,l0=Y0.b;if(R0)E[0]=z0,E[1]=f0,E[2]=l0,E[3]=O0,v.clearBufferuiv(v.COLOR,0,E);else B[0]=z0,B[1]=f0,B[2]=l0,B[3]=O0,v.clearBufferiv(v.COLOR,0,B)}else h|=v.COLOR_BUFFER_BIT}if(y)h|=v.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(m)h|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(h!==0)v.clear(h)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),S=k},this.dispose=function(){Q.removeEventListener("webglcontextlost",F0,!1),Q.removeEventListener("webglcontextrestored",_0,!1),Q.removeEventListener("webglcontextcreationerror",x0,!1),H0.dispose(),Z0.dispose(),U0.dispose(),v0.dispose(),T0.dispose(),zJ.dispose(),f.dispose(),M.dispose(),W0.dispose(),N0.dispose(),e.dispose(),I0.dispose(),I0.removeEventListener("sessionstart",GW),I0.removeEventListener("sessionend",NW),x9.stop()};function F0(k){k.preventDefault(),r8("WebGLRenderer: Context Lost."),p=!0}function _0(){r8("WebGLRenderer: Context Restored."),p=!1;let k=QJ.autoReset,y=s.enabled,m=s.autoUpdate,h=s.needsUpdate,b=s.type;A0(),QJ.autoReset=k,s.enabled=y,s.autoUpdate=m,s.needsUpdate=h,s.type=b}function x0(k){S0("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function D0(k){let y=k.target;y.removeEventListener("dispose",D0),t0(y)}function t0(k){RJ(k),T0.remove(k)}function RJ(k){let y=T0.get(k).programs;if(y!==void 0){if(y.forEach(function(m){e.releaseProgram(m)}),k.isShaderMaterial)e.releaseShaderCache(k)}}this.renderBufferDirect=function(k,y,m,h,b,G0){if(y===null)y=jJ;let R0=b.isMesh&&b.matrixWorld.determinantAffine()<0,Y0=PH(k,y,m,h,b);E0.setMaterial(h,R0);let O0=m.index,z0=1;if(h.wireframe===!0){if(O0=M.getWireframeAttribute(m),O0===void 0)return;z0=2}let f0=m.drawRange,l0=m.attributes.position,M0=f0.start*z0,d0=(f0.start+f0.count)*z0;if(G0!==null)M0=Math.max(M0,G0.start*z0),d0=Math.min(d0,(G0.start+G0.count)*z0);if(O0!==null)M0=Math.max(M0,0),d0=Math.min(d0,O0.count);else if(l0!==void 0&&l0!==null)M0=Math.max(M0,0),d0=Math.min(d0,l0.count);let EJ=d0-M0;if(EJ<0||EJ===1/0)return;W0.setup(b,h,Y0,m,O0);let $J,e0=n;if(O0!==null)$J=_.get(O0),e0=d,e0.setIndex($J);if(b.isMesh)if(h.wireframe===!0)E0.setLineWidth(h.wireframeLinewidth*cJ()),e0.setMode(v.LINES);else e0.setMode(v.TRIANGLES);else if(b.isLine){let IJ=h.linewidth;if(IJ===void 0)IJ=1;if(E0.setLineWidth(IJ*cJ()),b.isLineSegments)e0.setMode(v.LINES);else if(b.isLineLoop)e0.setMode(v.LINE_LOOP);else e0.setMode(v.LINE_STRIP)}else if(b.isPoints)e0.setMode(v.POINTS);else if(b.isSprite)e0.setMode(v.TRIANGLES);if(b.isBatchedMesh)if(!r0.get("WEBGL_multi_draw")){let{_multiDrawStarts:IJ,_multiDrawCounts:k0,_multiDrawCount:wJ}=b,s0=O0?_.get(O0).bytesPerElement:1,g9=T0.get(h).currentProgram.getUniforms();for(let AJ=0;AJ<wJ;AJ++)g9.setValue(v,"_gl_DrawID",AJ),e0.render(IJ[AJ]/s0,k0[AJ])}else e0.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else if(b.isInstancedMesh)e0.renderInstances(M0,EJ,b.count);else if(m.isInstancedBufferGeometry){let IJ=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,k0=Math.min(m.instanceCount,IJ);e0.renderInstances(M0,EJ,k0)}else e0.render(M0,EJ)};function U9(k,y,m,h){if(S!==null&&k.isNodeMaterial)S.setObject(h,k);if(GJ===!0)l.setState(k,m,!1);if(k.transparent===!0&&k.side===Z9&&k.forceSinglePass===!1)k.side=fJ,k.needsUpdate=!0,f8(k,y,h),k.side=w8,k.needsUpdate=!0,f8(k,y,h),k.side=Z9;else f8(k,y,h)}this.compile=function(k,y,m=null){if(m===null)m=k;if(S!==null)S.renderStart(k,y,m);if(A=U0.get(m),A.init(y),O.push(A),m.traverseVisible(function(b){if(b.isLight&&b.layers.test(y.layers)){if(A.pushLight(b),b.castShadow)A.pushShadow(b)}}),k!==m)k.traverseVisible(function(b){if(b.isLight&&b.layers.test(y.layers)){if(A.pushLight(b),b.castShadow)A.pushShadow(b)}});if(A.setupLights(),S!==null)S.updateLights(A.state.lightsArray);if(SJ=this.localClippingEnabled,GJ=l.init(this.clippingPlanes,SJ),GJ===!0)l.setGlobalState(this.clippingPlanes,y);if(S!==null)s.render(A.state.shadowsArray,m,y);let h=new Set;if(k.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let G0=b.material;if(G0)if(Array.isArray(G0))for(let R0=0;R0<G0.length;R0++){let Y0=G0[R0];U9(Y0,m,y,b),h.add(Y0)}else U9(G0,m,y,b),h.add(G0)}),A=O.pop(),S!==null)S.renderEnd();return h},this.compileAsync=function(k,y,m=null){let h=this.compile(k,y,m);return new Promise((b)=>{function G0(){if(h.forEach(function(R0){let O0=T0.get(R0).currentProgram;if(O0===void 0||O0.isReady())h.delete(R0)}),h.size===0){b(k);return}setTimeout(G0,10)}if(r0.get("KHR_parallel_shader_compile")!==null)G0();else setTimeout(G0,10)})};let y6=null;function AH(k){if(y6)y6(k)}function GW(){x9.stop()}function NW(){x9.start()}let x9=new YH;if(x9.setAnimationLoop(AH),typeof self<"u")x9.setContext(self);this.setAnimationLoop=function(k){y6=k,I0.setAnimationLoop(k),k===null?x9.stop():x9.start()},I0.addEventListener("sessionstart",GW),I0.addEventListener("sessionend",NW),this.render=function(k,y){if(y!==void 0&&y.isCamera!==!0){S0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;if(S!==null)S.renderStart(k,y);let m=I0.enabled===!0&&I0.isPresenting===!0,h=V!==null&&(x===null||m)&&V.begin(C,x);if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(I0.enabled===!0&&I0.isPresenting===!0&&(V===null||V.isCompositing()===!1)){if(I0.cameraAutoUpdate===!0)I0.updateCamera(y);y=I0.getCamera()}if(k.isScene===!0)k.onBeforeRender(C,k,y,x);if(A=U0.get(k,O.length),A.init(y),A.state.textureUnits=v0.getTextureUnits(),O.push(A),hJ.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera)XJ.setFromArrayCamera(y);else c0.setFromProjectionMatrix(hJ,E$,y.reversedDepth);if(SJ=this.localClippingEnabled,GJ=l.init(this.clippingPlanes,SJ),L=Z0.get(k,P.length),L.init(),P.push(L),this.info.render.frame++,I0.enabled===!0&&I0.isPresenting===!0){let R0=C.xr.getDepthSensingMesh();if(R0!==null)v6(R0,y,-1/0,C.sortObjects)}if(v6(k,y,0,C.sortObjects),L.finish(),S!==null)S.updateLights(A.state.lightsArray);if(C.sortObjects===!0)L.sort(V0,o0);if(yJ=I0.enabled===!1||I0.isPresenting===!1||I0.hasDepthSensing()===!1,yJ)H0.addToRenderList(L,k);if(this.info.autoReset===!0)this.info.reset();if(GJ===!0)l.beginShadows();let b=A.state.shadowsArray;if(s.render(b,k,y),GJ===!0)l.endShadows();if((h&&V.hasRenderPass())===!1){let{opaque:R0,transmissive:Y0}=L;if(A.setupLights(),y.isArrayCamera){let O0=y.cameras;if(Y0.length>0)for(let z0=0,f0=O0.length;z0<f0;z0++){let l0=O0[z0];qW(R0,Y0,k,l0)}if(yJ)H0.render(k);for(let z0=0,f0=O0.length;z0<f0;z0++){let l0=O0[z0];EW(L,k,l0,l0.viewport)}}else{if(Y0.length>0)qW(R0,Y0,k,y);if(yJ)H0.render(k);EW(L,k,y)}}if(x!==null&&a===0)v0.updateMultisampleRenderTarget(x),v0.updateRenderTargetMipmap(x);if(h)V.end(C);if(k.isScene===!0)k.onAfterRender(C,k,y);if(W0.resetDefaultState(),K0=-1,u=null,O.pop(),O.length>0){if(A=O[O.length-1],v0.setTextureUnits(A.state.textureUnits),GJ===!0)l.setGlobalState(C.clippingPlanes,A.state.camera)}else A=null;if(P.pop(),P.length>0)L=P[P.length-1];else L=null;if(S!==null)S.renderEnd()};function v6(k,y,m,h){if(k.visible===!1)return;if(k.layers.test(y.layers)){if(k.isGroup)m=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(y)}else if(k.isLight){if(A.pushLight(k),k.castShadow)A.pushShadow(k)}else if(k.isSprite){let R0=y.isArrayCamera?XJ:c0;if(!k.frustumCulled||k.intersectsFrustum(R0)){if(h)BJ.setFromMatrixPosition(k.matrixWorld).applyMatrix4(hJ);let Y0=f.update(k),O0=k.material;if(O0.visible)L.push(k,Y0,O0,m,BJ.z,null,y)}}else if(k.isMesh||k.isLine||k.isPoints){let R0=y.isArrayCamera?XJ:c0;if(!k.frustumCulled||k.intersectsFrustum(R0)){let Y0=f.update(k),O0=k.material;if(h){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();BJ.copy(k.boundingSphere.center)}else{if(Y0.boundingSphere===null)Y0.computeBoundingSphere();BJ.copy(Y0.boundingSphere.center)}BJ.applyMatrix4(k.matrixWorld).applyMatrix4(hJ)}if(Array.isArray(O0)){let z0=Y0.groups;for(let f0=0,l0=z0.length;f0<l0;f0++){let M0=z0[f0],d0=O0[M0.materialIndex];if(d0&&d0.visible)L.push(k,Y0,d0,m,BJ.z,M0,y)}}else if(O0.visible)L.push(k,Y0,O0,m,BJ.z,null,y)}}}let G0=k.children;for(let R0=0,Y0=G0.length;R0<Y0;R0++)v6(G0[R0],y,m,h)}function EW(k,y,m,h){let{opaque:b,transmissive:G0,transparent:R0}=k;if(A.setupLightsView(m),GJ===!0)l.setGlobalState(C.clippingPlanes,m);if(h)E0.viewport(t.copy(h));if(b.length>0)k7(b,y,m);if(G0.length>0)k7(G0,y,m);if(R0.length>0)k7(R0,y,m);E0.buffers.depth.setTest(!0),E0.buffers.depth.setMask(!0),E0.buffers.color.setMask(!0),E0.setPolygonOffset(!1)}function qW(k,y,m,h){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[h.id]===void 0){let M0=r0.has("EXT_color_buffer_half_float")||r0.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[h.id]=new lJ(1,1,{generateMipmaps:!0,type:M0?H9:tJ,minFilter:j9,samples:Math.max(4,OJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:u0.workingColorSpace})}let G0=A.state.transmissionRenderTarget[h.id],R0=h.viewport||t;G0.setSize(R0.z*C.transmissionResolutionScale,R0.w*C.transmissionResolutionScale);let Y0=C.getRenderTarget(),O0=C.getActiveCubeFace(),z0=C.getActiveMipmapLevel();if(C.setRenderTarget(G0),C.getClearColor(o),Q0=C.getClearAlpha(),Q0<1)C.setClearColor(16777215,0.5);if(C.clear(),yJ)H0.render(m);let f0=C.toneMapping;C.toneMapping=K9;let l0=h.viewport;if(h.viewport!==void 0)h.viewport=void 0;if(A.setupLightsView(h),GJ===!0)l.setGlobalState(C.clippingPlanes,h);if(k7(k,m,h),v0.updateMultisampleRenderTarget(G0),v0.updateRenderTargetMipmap(G0),r0.has("WEBGL_multisampled_render_to_texture")===!1){let M0=!1;for(let d0=0,EJ=y.length;d0<EJ;d0++){let $J=y[d0],{object:e0,geometry:IJ,material:k0,group:wJ}=$J;if(k0.side===Z9&&e0.layers.test(h.layers)){let s0=k0.side;k0.side=fJ,k0.needsUpdate=!0,FW(e0,m,h,IJ,k0,wJ),k0.side=s0,k0.needsUpdate=!0,M0=!0}}if(M0===!0)v0.updateMultisampleRenderTarget(G0),v0.updateRenderTargetMipmap(G0)}if(C.setRenderTarget(Y0,O0,z0),C.setClearColor(o,Q0),l0!==void 0)h.viewport=l0;C.toneMapping=f0}function k7(k,y,m){let h=y.isScene===!0?y.overrideMaterial:null;for(let b=0,G0=k.length;b<G0;b++){let R0=k[b],{object:Y0,geometry:O0,group:z0}=R0,f0=R0.material;if(f0.allowOverride===!0&&h!==null)f0=h;if(Y0.layers.test(m.layers))FW(Y0,y,m,O0,f0,z0)}}function FW(k,y,m,h,b,G0){if(S!==null&&b.isNodeMaterial)S.setObject(k,b);if(k.onBeforeRender(C,y,m,h,b,G0),k.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),b.onBeforeRender(C,y,m,h,k,G0),b.transparent===!0&&b.side===Z9&&b.forceSinglePass===!1)b.side=fJ,b.needsUpdate=!0,C.renderBufferDirect(m,y,h,b,k,G0),b.side=w8,b.needsUpdate=!0,C.renderBufferDirect(m,y,h,b,k,G0),b.side=Z9;else C.renderBufferDirect(m,y,h,b,k,G0);k.onAfterRender(C,y,m,h,b,G0)}function DW(k){let y=0;for(let m of k)if(m.texture!==null)y++;return y}function f8(k,y,m){if(y.isScene!==!0)y=jJ;let h=T0.get(k),b=A.state.lights,G0=A.state.shadowsArray,R0=b.state.version,Y0=e.getParameters(k,b.state,G0,y,m,A.state.lightProbeGridArray),O0=e.getProgramCacheKey(Y0),z0=h.programs;h.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?y.environment:null,h.fog=y.fog;let f0=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;if(h.envMap=zJ.get(k.envMap||h.environment,f0),h.envMapRotation=h.environment!==null&&k.envMap===null?y.environmentRotation:k.envMapRotation,z0===void 0)k.addEventListener("dispose",D0),z0=new Map,h.programs=z0,h.programVariants=new Map;let l0=z0.get(O0);if(l0!==void 0){if(h.currentProgram===l0&&h.lightsStateVersion===R0)return RW(k,Y0),l0}else{if(Y0.uniforms=e.getUniforms(k),S!==null&&k.isNodeMaterial)S.build(k,m,Y0);k.onBeforeCompile(Y0,C),l0=e.acquireProgram(Y0,O0),z0.set(O0,l0),h.uniforms=Y0.uniforms}let M0=h.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)M0.clippingPlanes=l.uniform;if(RW(k,Y0),h.needsLights=wH(k),h.lightsStateVersion=R0,h.needsLights)M0.ambientLightColor.value=b.state.ambient,M0.lightProbe.value=b.state.probe,M0.sunLights.value=b.state.sun,M0.sunLightShadows.value=b.state.sunShadow,M0.directionalLights.value=b.state.directional,M0.directionalLightShadows.value=b.state.directionalShadow,M0.spotLights.value=b.state.spot,M0.spotLightShadows.value=b.state.spotShadow,M0.rectAreaLights.value=b.state.rectArea,M0.ltc_1.value=b.state.rectAreaLTC1,M0.ltc_2.value=b.state.rectAreaLTC2,M0.pointLights.value=b.state.point,M0.pointLightShadows.value=b.state.pointShadow,M0.hemisphereLights.value=b.state.hemi,M0.sunShadowMatrix.value=b.state.sunShadowMatrix,M0.sunShadowCascade.value=b.state.sunShadowCascade,M0.directionalShadowMatrix.value=b.state.directionalShadowMatrix,M0.spotLightMatrix.value=b.state.spotLightMatrix,M0.spotLightMap.value=b.state.spotLightMap,M0.pointShadowMatrix.value=b.state.pointShadowMatrix;return h.numLightProbeGrids=DW(A.state.lightProbeGridArray),h.currentProgram=l0,h.uniformsList=null,l0}function _H(k,y,m,h,b){let G0=T0.get(k),R0=G0.currentProgram.id+","+h+","+b,Y0=G0.programVariants.get(R0);if(Y0===void 0)Y0=f8(k,y,m),G0.programVariants.set(R0,Y0);else G0.currentProgram=Y0,G0.uniformsList=null,G0.outputColorSpace=h,G0.toneMapping=b;return Y0}function OW(k){if(k.uniformsList===null){let y=k.currentProgram.getUniforms();k.uniformsList=R7.seqWithValue(y.seq,k.uniforms)}return k.uniformsList}function RW(k,y){let m=T0.get(k);m.outputColorSpace=y.outputColorSpace,m.batching=y.batching,m.batchingColor=y.batchingColor,m.instancing=y.instancing,m.instancingColor=y.instancingColor,m.instancingMorph=y.instancingMorph,m.skinning=y.skinning,m.morphTargets=y.morphTargets,m.morphNormals=y.morphNormals,m.morphColors=y.morphColors,m.morphTargetsCount=y.morphTargetsCount,m.numClippingPlanes=y.numClippingPlanes,m.numIntersection=y.numClipIntersection,m.vertexAlphas=y.vertexAlphas,m.vertexTangents=y.vertexTangents,m.toneMapping=y.toneMapping}function PH(k,y,m,h,b){if(y.isScene!==!0)y=jJ;v0.resetTextureUnits();let G0=y.fog,R0=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?y.environment:null,Y0=x===null?C.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:u0.workingColorSpace,O0=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,z0=zJ.get(h.envMap||R0,O0),f0=h.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,l0=!!m.attributes.tangent&&(!!h.normalMap||h.anisotropy>0),M0=!!m.morphAttributes.position,d0=!!m.morphAttributes.normal,EJ=!!m.morphAttributes.color,$J=K9;if(h.toneMapped){if(x===null||x.isXRRenderTarget===!0)$J=C.toneMapping}let e0=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,IJ=e0!==void 0?e0.length:0,k0=T0.get(h),wJ=A.state.lights;if(GJ===!0){if(SJ===!0||k!==u){let ZJ=k===u&&h.id===K0;l.setState(h,k,ZJ)}}let s0=!1,g9=!1;if(h.version===k0.__version){if(k0.needsLights&&k0.lightsStateVersion!==wJ.state.version)s0=!0;else if(b.isBatchedMesh&&k0.batching===!1)s0=!0;else if(!b.isBatchedMesh&&k0.batching===!0)s0=!0;else if(b.isBatchedMesh&&k0.batchingColor===!0&&b._colorsTexture===null)s0=!0;else if(b.isBatchedMesh&&k0.batchingColor===!1&&b._colorsTexture!==null)s0=!0;else if(b.isInstancedMesh&&k0.instancing===!1)s0=!0;else if(!b.isInstancedMesh&&k0.instancing===!0)s0=!0;else if(b.isSkinnedMesh&&k0.skinning===!1)s0=!0;else if(!b.isSkinnedMesh&&k0.skinning===!0)s0=!0;else if(b.isInstancedMesh&&k0.instancingColor===!0&&b.instanceColor===null)s0=!0;else if(b.isInstancedMesh&&k0.instancingColor===!1&&b.instanceColor!==null)s0=!0;else if(b.isInstancedMesh&&k0.instancingMorph===!0&&b.morphTexture===null)s0=!0;else if(b.isInstancedMesh&&k0.instancingMorph===!1&&b.morphTexture!==null)s0=!0;else if(k0.envMap!==z0)s0=!0;else if(h.fog===!0&&k0.fog!==G0)s0=!0;else if(k0.numClippingPlanes!==void 0&&(k0.numClippingPlanes!==l.numPlanes||k0.numIntersection!==l.numIntersection))s0=!0;else if(k0.vertexAlphas!==f0)s0=!0;else if(k0.vertexTangents!==l0)s0=!0;else if(k0.morphTargets!==M0)s0=!0;else if(k0.morphNormals!==d0)s0=!0;else if(k0.morphColors!==EJ)s0=!0;else if(k0.morphTargetsCount!==IJ)s0=!0;else if(k0.numLightProbeGrids!==DW(A.state.lightProbeGridArray))s0=!0;else if(k0.outputColorSpace!==Y0||k0.toneMapping!==$J)g9=!0}else s0=!0,k0.__version=h.version;let AJ=k0.currentProgram;if(s0===!0||g9===!0){if(AJ=g9===!0?_H(h,y,b,Y0,$J):f8(h,y,b),S&&h.isNodeMaterial)S.onUpdateProgram(h,AJ,k0)}let L7=!1,A9=!1,p9=!1,n0=AJ.getUniforms(),LJ=k0.uniforms;if(E0.useProgram(AJ.program))L7=!0,A9=!0,p9=!0;if(h.id!==K0)K0=h.id,A9=!0;if(L7||u!==k){if(E0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();n0.setValue(v,"projectionMatrix",k.projectionMatrix),n0.setValue(v,"viewMatrix",k.matrixWorldInverse);let MJ=n0.map.cameraPosition;if(MJ!==void 0)MJ.setValue(v,NJ.setFromMatrixPosition(k.matrixWorld));if(OJ.logarithmicDepthBuffer)n0.setValue(v,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(h.isMeshPhongMaterial||h.isMeshToonMaterial||h.isMeshLambertMaterial||h.isMeshBasicMaterial||h.isMeshStandardMaterial||h.isShaderMaterial)n0.setValue(v,"isOrthographic",k.isOrthographicCamera===!0);if(u!==k)u=k,A9=!0,p9=!0}if(k0.needsLights){if(wJ.state.sunShadowMap.length>0)n0.setValue(v,"sunShadowMap",wJ.state.sunShadowMap,v0);if(wJ.state.directionalShadowMap.length>0)n0.setValue(v,"directionalShadowMap",wJ.state.directionalShadowMap,v0);if(wJ.state.spotShadowMap.length>0)n0.setValue(v,"spotShadowMap",wJ.state.spotShadowMap,v0);if(wJ.state.pointShadowMap.length>0)n0.setValue(v,"pointShadowMap",wJ.state.pointShadowMap,v0)}if(b.isSkinnedMesh){n0.setOptional(v,b,"bindMatrix"),n0.setOptional(v,b,"bindMatrixInverse");let ZJ=b.skeleton;if(ZJ){if(ZJ.boneTexture===null)ZJ.computeBoneTexture();n0.setValue(v,"boneTexture",ZJ.boneTexture,v0)}}if(b.isBatchedMesh){if(n0.setOptional(v,b,"batchingTexture"),n0.setValue(v,"batchingTexture",b._matricesTexture,v0),n0.setOptional(v,b,"batchingIdTexture"),n0.setValue(v,"batchingIdTexture",b._indirectTexture,v0),n0.setOptional(v,b,"batchingColorTexture"),b._colorsTexture!==null)n0.setValue(v,"batchingColorTexture",b._colorsTexture,v0)}let sJ=m.morphAttributes;if(sJ.position!==void 0||sJ.normal!==void 0||sJ.color!==void 0)T.update(b,m,AJ);if(A9||k0.receiveShadow!==b.receiveShadow)k0.receiveShadow=b.receiveShadow,n0.setValue(v,"receiveShadow",b.receiveShadow);if((h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial)&&h.envMap===null&&y.environment!==null)LJ.envMapIntensity.value=y.environmentIntensity;if(LJ.dfgLUT!==void 0)LJ.dfgLUT.value=d5();if(A9){if(n0.setValue(v,"toneMappingExposure",C.toneMappingExposure),k0.needsLights)CH(LJ,p9);if(G0&&h.fog===!0)r.refreshFogUniforms(LJ,G0);if(r.refreshMaterialUniforms(LJ,h,w0,P0,A.state.transmissionRenderTarget[k.id]),k0.needsLights&&k0.numLightProbeGrids>0){let ZJ=z,MJ=0;for(let G9 of A.state.lightProbeGridArray){if(G9.texture===null)continue;ZJ.textures[MJ]=G9.texture,ZJ.min[MJ]=G9.boundingBox.min,ZJ.max[MJ]=G9.boundingBox.max,ZJ.resolution[MJ]=G9.resolution,MJ++}for(let G9 in ZJ)ZJ[G9].length=MJ;LJ.probesSH.value=ZJ.textures,LJ.probesMin.value=ZJ.min,LJ.probesMax.value=ZJ.max,LJ.probesResolution.value=ZJ.resolution}R7.upload(v,OW(k0),LJ,v0)}if(h.isShaderMaterial&&h.uniformsNeedUpdate===!0)R7.upload(v,OW(k0),LJ,v0),h.uniformsNeedUpdate=!1;if(h.isSpriteMaterial)n0.setValue(v,"center",b.center);if(n0.setValue(v,"modelViewMatrix",b.modelViewMatrix),n0.setValue(v,"normalMatrix",b.normalMatrix),n0.setValue(v,"modelMatrix",b.matrixWorld),h.uniformsGroups!==void 0){let ZJ=h.uniformsGroups;for(let MJ=0,G9=ZJ.length;MJ<G9;MJ++){let kW=ZJ[MJ];N0.update(kW,AJ),N0.bind(kW,AJ)}}return AJ}function CH(k,y){k.ambientLightColor.needsUpdate=y,k.lightProbe.needsUpdate=y,k.sunLights.needsUpdate=y,k.sunLightShadows.needsUpdate=y,k.directionalLights.needsUpdate=y,k.directionalLightShadows.needsUpdate=y,k.pointLights.needsUpdate=y,k.pointLightShadows.needsUpdate=y,k.spotLights.needsUpdate=y,k.spotLightShadows.needsUpdate=y,k.rectAreaLights.needsUpdate=y,k.hemisphereLights.needsUpdate=y}function wH(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(k,y,m){let h=T0.get(k);if(h.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,h.__autoAllocateDepthBuffer===!1)h.__useRenderToTexture=!1;T0.get(k.texture).__webglTexture=y,T0.get(k.depthTexture).__webglTexture=h.__autoAllocateDepthBuffer?void 0:m,h.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,y){let m=T0.get(k);m.__webglFramebuffer=y,m.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(k,y=0,m=0){x=k,c=y,a=m;let h=null,b=!1,G0=!1;if(k){let Y0=T0.get(k);if(Y0.__useDefaultFramebuffer!==void 0){E0.bindFramebuffer(v.FRAMEBUFFER,Y0.__webglFramebuffer),t.copy(k.viewport),$0.copy(k.scissor),B0=k.scissorTest,E0.viewport(t),E0.scissor($0),E0.setScissorTest(B0),K0=-1;return}else if(Y0.__webglFramebuffer===void 0)v0.setupRenderTarget(k);else if(Y0.__hasExternalTextures)v0.rebindTextures(k,T0.get(k.texture).__webglTexture,T0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let f0=k.depthTexture;if(Y0.__boundDepthTexture!==f0){if(f0!==null&&T0.has(f0)&&(k.width!==f0.image.width||k.height!==f0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");v0.setupDepthRenderbuffer(k)}}let O0=k.texture;if(O0.isData3DTexture||O0.isDataArrayTexture||O0.isCompressedArrayTexture)G0=!0;let z0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(z0[y]))h=z0[y][m];else h=z0[y];b=!0}else if(k.samples>0&&v0.useMultisampledRTT(k)===!1)h=T0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(z0))h=z0[m];else h=z0;t.copy(k.viewport),$0.copy(k.scissor),B0=k.scissorTest}else t.copy(m0).multiplyScalar(w0).floor(),$0.copy(b0).multiplyScalar(w0).floor(),B0=WJ;if(m!==0)h=g;if(E0.bindFramebuffer(v.FRAMEBUFFER,h))E0.drawBuffers(k,h);if(E0.viewport(t),E0.scissor($0),E0.setScissorTest(B0),b){let Y0=T0.get(k.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+y,Y0.__webglTexture,m)}else if(G0){let Y0=y;for(let O0=0;O0<k.textures.length;O0++){let z0=T0.get(k.textures[O0]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+O0,z0.__webglTexture,m,Y0)}}else if(k!==null&&m!==0){let Y0=T0.get(k.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Y0.__webglTexture,m)}K0=-1};function MW(k){let y=T0.get(k);if(y.__readFormat!==k.format||y.__readType!==k.type)y.__readFormat=k.format,y.__readType=k.type,y.__formatReadable=OJ.textureFormatReadable(k.format),y.__typeReadable=OJ.textureTypeReadable(k.type);return y}if(this.readRenderTargetPixels=function(k,y,m,h,b,G0,R0,Y0=0){if(!(k&&k.isWebGLRenderTarget)){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&R0!==void 0){if(O0=O0[R0],Array.isArray(O0))O0=O0[0]}if(O0){E0.bindFramebuffer(v.FRAMEBUFFER,O0);try{let z0=k.textures[Y0],f0=z0.format,l0=z0.type;if(k.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+Y0);let M0=MW(z0);if(M0.__formatReadable===!1){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(M0.__typeReadable===!1){S0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=k.width-h&&(m>=0&&m<=k.height-b))v.readPixels(y,m,h,b,J0.convert(f0),J0.convert(l0),G0)}finally{let z0=x!==null?T0.get(x).__webglFramebuffer:null;E0.bindFramebuffer(v.FRAMEBUFFER,z0)}}},this.readRenderTargetPixelsAsync=async function(k,y,m,h,b,G0,R0,Y0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O0=T0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&R0!==void 0){if(O0=O0[R0],Array.isArray(O0))O0=O0[0]}if(O0)if(y>=0&&y<=k.width-h&&(m>=0&&m<=k.height-b)){E0.bindFramebuffer(v.FRAMEBUFFER,O0);let z0=k.textures[Y0],f0=z0.format,l0=z0.type;if(k.textures.length>1)v.readBuffer(v.COLOR_ATTACHMENT0+Y0);let M0=MW(z0);if(M0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(M0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let d0=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,d0),v.bufferData(v.PIXEL_PACK_BUFFER,G0.byteLength,v.STREAM_READ),v.readPixels(y,m,h,b,J0.convert(f0),J0.convert(l0),0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null);let EJ=x!==null?T0.get(x).__webglFramebuffer:null;E0.bindFramebuffer(v.FRAMEBUFFER,EJ);let $J=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await KK(v,$J,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,d0),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,G0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),v.deleteBuffer(d0),v.deleteSync($J),G0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,y=null,m=0){let h=Math.pow(2,-m),b=Math.floor(k.image.width*h),G0=Math.floor(k.image.height*h),R0=y!==null?y.x:0,Y0=y!==null?y.y:0;v0.setTexture2D(k,0),v.copyTexSubImage2D(v.TEXTURE_2D,m,0,0,R0,Y0,b,G0),E0.unbindTexture()},this.copyTextureToTexture=function(k,y,m=null,h=null,b=0,G0=0){let R0,Y0,O0,z0,f0,l0,M0,d0,EJ,$J=k.isCompressedTexture?k.mipmaps[G0]:k.image;if(m!==null)R0=m.max.x-m.min.x,Y0=m.max.y-m.min.y,O0=m.isBox3?m.max.z-m.min.z:1,z0=m.min.x,f0=m.min.y,l0=m.isBox3?m.min.z:0;else{let n0=Math.pow(2,-b);if(R0=Math.floor($J.width*n0),Y0=Math.floor($J.height*n0),k.isDataArrayTexture)O0=$J.depth;else if(k.isData3DTexture)O0=Math.floor($J.depth*n0);else O0=1;z0=0,f0=0,l0=0}if(h!==null)M0=h.x,d0=h.y,EJ=h.z;else M0=0,d0=0,EJ=0;let e0=J0.convert(y.format),IJ=J0.convert(y.type),k0;if(y.isData3DTexture)v0.setTexture3D(y,0),k0=v.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)v0.setTexture2DArray(y,0),k0=v.TEXTURE_2D_ARRAY;else v0.setTexture2D(y,0),k0=v.TEXTURE_2D;E0.activeTexture(v.TEXTURE0),E0.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,y.flipY),E0.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),E0.pixelStorei(v.UNPACK_ALIGNMENT,y.unpackAlignment);let wJ=E0.getParameter(v.UNPACK_ROW_LENGTH),s0=E0.getParameter(v.UNPACK_IMAGE_HEIGHT),g9=E0.getParameter(v.UNPACK_SKIP_PIXELS),AJ=E0.getParameter(v.UNPACK_SKIP_ROWS),L7=E0.getParameter(v.UNPACK_SKIP_IMAGES);E0.pixelStorei(v.UNPACK_ROW_LENGTH,$J.width),E0.pixelStorei(v.UNPACK_IMAGE_HEIGHT,$J.height),E0.pixelStorei(v.UNPACK_SKIP_PIXELS,z0),E0.pixelStorei(v.UNPACK_SKIP_ROWS,f0),E0.pixelStorei(v.UNPACK_SKIP_IMAGES,l0);let A9=k.isDataArrayTexture||k.isData3DTexture,p9=y.isDataArrayTexture||y.isData3DTexture;if(k.isDepthTexture){let n0=T0.get(k),LJ=T0.get(y),sJ=T0.get(n0.__renderTarget),ZJ=T0.get(LJ.__renderTarget);E0.bindFramebuffer(v.READ_FRAMEBUFFER,sJ.__webglFramebuffer),E0.bindFramebuffer(v.DRAW_FRAMEBUFFER,ZJ.__webglFramebuffer);for(let MJ=0;MJ<O0;MJ++){if(A9)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,T0.get(k).__webglTexture,b,l0+MJ),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,T0.get(y).__webglTexture,G0,EJ+MJ);v.blitFramebuffer(z0,f0,z0+R0,f0+Y0,M0,d0,M0+R0,d0+Y0,v.DEPTH_BUFFER_BIT,v.NEAREST)}E0.bindFramebuffer(v.READ_FRAMEBUFFER,null),E0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(b!==0||k.isRenderTargetTexture||T0.has(k)){let n0=T0.get(k),LJ=T0.get(y);E0.bindFramebuffer(v.READ_FRAMEBUFFER,i),E0.bindFramebuffer(v.DRAW_FRAMEBUFFER,w);for(let sJ=0;sJ<O0;sJ++){if(A9)v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,n0.__webglTexture,b,l0+sJ);else v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,n0.__webglTexture,b);if(p9)v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,LJ.__webglTexture,G0,EJ+sJ);else v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,LJ.__webglTexture,G0);if(b!==0)v.blitFramebuffer(z0,f0,z0+R0,f0+Y0,M0,d0,M0+R0,d0+Y0,v.COLOR_BUFFER_BIT,v.NEAREST);else if(p9)v.copyTexSubImage3D(k0,G0,M0,d0,EJ+sJ,z0,f0,R0,Y0);else v.copyTexSubImage2D(k0,G0,M0,d0,z0,f0,R0,Y0)}E0.bindFramebuffer(v.READ_FRAMEBUFFER,null),E0.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(p9)if(k.isDataTexture||k.isData3DTexture)v.texSubImage3D(k0,G0,M0,d0,EJ,R0,Y0,O0,e0,IJ,$J.data);else if(y.isCompressedArrayTexture)v.compressedTexSubImage3D(k0,G0,M0,d0,EJ,R0,Y0,O0,e0,$J.data);else v.texSubImage3D(k0,G0,M0,d0,EJ,R0,Y0,O0,e0,IJ,$J);else if(k.isDataTexture)v.texSubImage2D(v.TEXTURE_2D,G0,M0,d0,R0,Y0,e0,IJ,$J.data);else if(k.isCompressedTexture)v.compressedTexSubImage2D(v.TEXTURE_2D,G0,M0,d0,$J.width,$J.height,e0,$J.data);else v.texSubImage2D(v.TEXTURE_2D,G0,M0,d0,R0,Y0,e0,IJ,$J);if(E0.pixelStorei(v.UNPACK_ROW_LENGTH,wJ),E0.pixelStorei(v.UNPACK_IMAGE_HEIGHT,s0),E0.pixelStorei(v.UNPACK_SKIP_PIXELS,g9),E0.pixelStorei(v.UNPACK_SKIP_ROWS,AJ),E0.pixelStorei(v.UNPACK_SKIP_IMAGES,L7),G0===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0)v.generateMipmap(k0);E0.unbindTexture()},this.initRenderTarget=function(k){if(T0.get(k).__webglFramebuffer===void 0)v0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)v0.setTextureCube(k,0);else if(k.isData3DTexture)v0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)v0.setTexture2DArray(k,0);else v0.setTexture2D(k,0);E0.unbindTexture()},this.resetState=function(){c=0,a=0,x=null,E0.reset(),W0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return E$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=u0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=u0._getUnpackColorSpace()}}
export{$7 as I,w8 as J,fJ as K,Z9 as L,o9 as M,W7 as N,EQ as O,GZ as P,T8 as Q,DZ as R,OZ as S,kZ as T,LZ as U,VZ as V,zZ as W,K9 as X,kQ as Y,TH as Z,pZ as _,J6 as $,S9 as aa,mJ as ba,j9 as ca,tJ as da,y9 as ea,M9 as fa,H9 as ga,a9 as ha,k9 as ia,j8 as ja,v9 as ka,t9 as la,rZ as ma,H$ as na,SH as oa,E$ as pa,oH as qa,X0 as ra,B9 as sa,j as ta,y0 as ua,VJ as va,HJ as wa,lJ as xa,k$ as ya,i0 as za,W9 as Aa,YJ as Ba,z8 as Ca,h0 as Da,XK as Ea,z9 as Fa,UK as Ga,rJ as Ha,g0 as Ia,f9 as Ja,UJ as Ka,$9 as La,eJ as Ma,V$ as Na,NK as Oa,B$ as Pa,J9 as Qa,E6 as Ra,a7 as Sa,EK as Ta,qK as Ua,FK as Va,h9 as Wa,y8 as Xa,I$ as Ya,A$ as Za,R6 as _a,_$ as $a,w$ as ab,r7 as bb,y$ as cb,v$ as db,f$ as eb,E7 as fb,h$ as gb,b$ as hb,x$ as ib,g$ as jb,p$ as kb,LK as lb,I9 as mb,d$ as nb,VK as ob,BK as pb,zK as qb,_K as rb,vJ as sb,CK as tb,TK as ub,_6 as vb,jK as wb,yK as xb,$W as yb,vK as zb,fK as Ab,F7 as Bb,bK as Cb,gK as Db,p0 as Eb,q0 as Fb,T6 as Gb,w6 as Hb,u5 as Ib};

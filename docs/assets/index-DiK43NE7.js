(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,O=1030,k=1031,te=1033,A=33776,ne=33777,j=33778,re=33779,M=35840,ie=35841,N=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,F=2301,st=2302,ct=2303,lt=2400,I=2401,ut=2402,L=3200,R=3201,dt=`srgb`,ft=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,z(...e))}function en(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function dn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var H=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new U,mn=new fn,W=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new W,gn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:ft,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Et(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Et(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ft]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=xt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new U,tr=class r extends nn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=sn(),this.name=``,this.source=new wn(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=new tr({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],A=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*ee+s*A+c*M,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*ee+d*A+f*M,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*ee+h*A+g*M,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*ee+y*A+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new U,lr=new sr,ur=new U(0,0,0),dr=new U(1,1,1),fr=new U,pr=new U,mr=new U,hr=new sr,gr=new fn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new U,xr=new fn,Sr=new sr,Cr=new U,wr=new U,Tr=new U,Er=new fn,ei=new U(1,0,0),ti=new U(0,1,0),ni=new U(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new _r,r=new fn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new W}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};si.DEFAULT_UP=new U(0,1,0),si.DEFAULT_MATRIX_AUTO_UPDATE=!0,si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=cn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=dt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=di[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return vn.workingToColorSpace(hi.copy(this),e),Math.round(V(hi.r*255,0,255))*65536+Math.round(V(hi.g*255,0,255))*256+Math.round(V(hi.b*255,0,255))}getHexString(e=dt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=dt){vn.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi);let n=ln(fi.h,pi.h,t),r=ln(fi.s,pi.s,t),i=ln(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new G;G.NAMES=di;var gi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_i=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new U,yi=new U,bi=new U,xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new nr,na=new nr,ra=new nr,ia=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return!ya(t,la,ua,da,ga)||(t=[1,0,0,0,1,0,0,0,1],!ya(t,la,ua,da,ga))?!1:(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ya(t,la,ua,da,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new U,new U,new U,new U,new U,new U,new U,new U],sa=new U,ca=new aa,la=new U,ua=new U,da=new U,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U;function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function xa(e){Math.abs(e)>65504&&z(`DataUtils.toHalfFloat(): Value out of range.`),e=V(e,-65504,65504),ba.floatView[0]=e;let t=ba.uint32View[0],n=t>>23&511;return ba.baseTable[n]+((t&8388607)>>ba.shiftTable[n])}function Sa(e){let t=e>>10;return ba.uint32View[0]=ba.mantissaTable[ba.offsetTable[t]+(e&1023)]+ba.exponentTable[t],ba.floatView[0]}var Ca=class{static toHalfFloat(e){return xa(e)}static fromHalfFloat(e){return Sa(e)}},wa=new U,Ta=new H,Ea=0,eo=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),r=dn(r,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new aa,io=new U,ao=new U,oo=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new sr,lo=new si,uo=new U,fo=new aa,po=new aa,mo=new U,ho=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,fo.min),this.boundingBox.expandByPoint(mo),mo.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(fo.min,po.min),fo.expandByPoint(mo),mo.addVectors(fo.max,po.max),fo.expandByPoint(mo)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=new U,_o=new U,vo=new W,yo=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=go.subVectors(n,t).cross(_o.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(go),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vo.getNormalMatrix(e),r=this.coplanarPoint(go).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bo=0,xo=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},So=new U,Co=new U,wo=new U,To=new U,Eo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,So)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=So.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(So.copy(this.origin).addScaledVector(this.direction,t),So.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Co.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(Co);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=To.dot(this.direction),s=-To.dot(wo),c=To.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Co).addScaledVector(wo,d),f}intersectSphere(e,t){if(e.radius<0)return null;So.subVectors(e.center,this.origin);let n=So.dot(this.direction),r=So.dot(So)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,So)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,te,A,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,te=_,A=v):(S=l,C=c,T=f,E=d,ee=h,O=m,te=v,A=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,te=v,A=g):(S=s,C=l,T=u,E=f,ee=p,O=h,te=g,A=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,te=g,A=_):(S=c,C=s,T=d,E=u,ee=m,O=p,te=_,A=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,N=E-re*D,ae=ee-j*k,oe=O-re*k,se=te-j*ne,ce=A-re*ne,le=se*oe-ce*ae,P=ie*ce-N*se,ue=ae*N-oe*ie;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=M*(le*D+P*k+ue*ne);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ts=new sr,ns=new Eo,rs=new oo,is=new U,as=new U,os=new U,ss=new U,cs=new U,ls=new U,us=new U,ds=new U,fs=class extends si{constructor(e=new ho,t=new es){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ls.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(cs.fromBufferAttribute(s,e),a?ls.addScaledVector(cs,r):ls.addScaledVector(cs.sub(t),r))}t.add(ls)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(i),ns.copy(e.ray).recast(e.near),rs.containsPoint(ns.origin)===!1&&(ns.intersectSphere(rs,is)===null||ns.origin.distanceToSquared(is)>(e.far-e.near)**2)||(ts.copy(i).invert(),ns.copy(e.ray).applyMatrix4(ts),(n.boundingBox===null||ns.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ms(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ms(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ms(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ms(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ps(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ds.copy(s),ds.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ds);return c<n.near||c>n.far?null:{distance:c,point:ds.clone(),object:e}}function ms(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,as),e.getVertexPosition(c,os),e.getVertexPosition(l,ss);let u=ps(e,t,n,r,as,os,ss,us);if(u){let e=new U;ia.getBarycoord(us,as,os,ss,e),i&&(u.uv=ia.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=ia.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=ia.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};ia.getNormal(as,os,ss,t.normal),u.face=t,u.barycoord=e}return u}var hs=class extends tr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gs=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new sr,vs=new sr,ys=[],bs=new aa,xs=new sr,Ss=new fs,Cs=new oo,ws=class extends fs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),bs.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(bs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Cs.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_s),vs.multiplyMatrices(n,_s),Ss.matrixWorld=vs,Ss.raycast(e,ys);for(let e=0,n=ys.length;e<n;e++){let n=ys[e];n.instanceId=i,n.object=this,t.push(n)}ys.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new oo,Es=new H(.5,.5),ec=new U,tc=class{constructor(e=new yo,t=new yo,n=new yo,r=new yo,i=new yo,a=new yo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476+Es.distanceTo(e.center),Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nc=class extends xo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rc=new sr,ic=new Eo,ac=new oo,oc=new U,sc=class extends si{constructor(e=new ho,t=new nc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),ac.radius+=i,e.ray.intersectsSphere(ac)===!1)return;rc.copy(r).invert(),ic.copy(e.ray).applyMatrix4(rc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);oc.fromBufferAttribute(l,n),cc(oc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)oc.fromBufferAttribute(l,a),cc(oc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cc(e,t,n,r,i,a,o){let s=ic.distanceSqToPoint(e);if(s<n){let n=new U;ic.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lc=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uc=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dc=class extends tr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fc=class extends dc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pc=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mc=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hc=class e extends ho{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gc=class e extends ho{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_c=class e extends gc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class e extends ho{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},yc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new sr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function bc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var xc=new U,Sc=new U,Cc=new bc,wc=new bc,Tc=new bc,Ec=class extends yc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Sc.subVectors(r[0],r[1]).add(r[0]),c=Sc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(xc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=xc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Cc.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),wc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Tc.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Cc.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),wc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Tc.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Cc.calc(s),wc.calc(s),Tc.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},el=class e extends vc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tl=class e extends ho{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},nl=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rl=class e extends ho{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},il=class e extends ho{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},al=class e extends ho{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ol(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cl(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function sl(e){let t={};for(let n=0;n<e.length;n++){let r=ol(e[n]);for(let e in r)t[e]=r[e]}return t}function cl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ll(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ul(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var dl={clone:ol,merge:sl},fl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ml=class extends xo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fl,this.fragmentShader=pl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ol(e.uniforms),this.uniformsGroups=ll(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends ml{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gl=class extends xo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=L,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sl=class extends xl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case I:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case I:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends xl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tu(n,t,g,y,r);i[p]=El(x,o,_,b,m)}return i}};function El(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=El(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yl(t,this.TimeBufferType),this.values=yl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yl(e.times,Array),values:yl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bl(e.settings)&&(n.settings={inTangents:yl(e.settings.inTangents,Array),outTangents:yl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case F:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return F;case this.InterpolantFactoryMethodSmooth:return st;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bl(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ru(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nu.prototype.ValueTypeName=``,nu.prototype.TimeBufferType=Float32Array,nu.prototype.ValueBufferType=Float32Array,nu.prototype.DefaultInterpolation=F;var iu=class extends nu{constructor(e,t,n){super(e,t,n)}};iu.prototype.ValueTypeName=`bool`,iu.prototype.ValueBufferType=Array,iu.prototype.DefaultInterpolation=ot,iu.prototype.InterpolantFactoryMethodLinear=void 0,iu.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};au.prototype.ValueTypeName=`color`;var ou=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};ou.prototype.ValueTypeName=`number`;var su=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},cu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}};cu.prototype.ValueTypeName=`quaternion`,cu.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends nu{constructor(e,t,n){super(e,t,n)}};lu.prototype.ValueTypeName=`string`,lu.prototype.ValueBufferType=Array,lu.prototype.DefaultInterpolation=ot,lu.prototype.InterpolantFactoryMethodLinear=void 0,lu.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};uu.prototype.ValueTypeName=`vector`;var du=class extends si{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fu=class extends du{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pu=new sr,mu=new U,hu=new U,gu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(mu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_u=new U,vu=new fn,yu=new U,bu=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_u,vu,yu),yu.x===1&&yu.y===1&&yu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,vu,yu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(_u,vu,yu),yu.x===1&&yu.y===1&&yu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,vu,yu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xu=new U,Su=new H,Cu=new H,wu=class extends bu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xu.x,xu.y).multiplyScalar(-e/xu.z),xu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xu.x,xu.y).multiplyScalar(-e/xu.z)}getViewSize(e,t){return this.getViewBounds(e,Su,Cu),t.subVectors(Cu,Su)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tu=class extends bu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eu=class extends gu{constructor(){super(new Tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ed=class extends du{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new Eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},td=class extends ho{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},nd=-90,rd=1,id=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wu(nd,rd,e,t);r.layers=this.layers,this.add(r);let i=new wu(nd,rd,e,t);i.layers=this.layers,this.add(i);let a=new wu(nd,rd,e,t);a.layers=this.layers,this.add(a);let o=new wu(nd,rd,e,t);o.layers=this.layers,this.add(o);let s=new wu(nd,rd,e,t);s.layers=this.layers,this.add(s);let c=new wu(nd,rd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ad=class extends wu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},od=RegExp(`[\\[\\]\\.:\\/]`,`g`),sd=`[^\\[\\]\\.:\\/]`,cd=`((?:WC+[\\/:])*)`.replace(`WC`,sd),ld=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sd),ud=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sd),dd=RegExp(`^`+cd+`([^\\[\\]:\\/]+)?`+ld+ud+`$`),fd=[`material`,`materials`,`bones`,`map`],pd=class{constructor(e,t,n){let r=n||md.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},md=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(od,``)}static parseTrackName(e){let t=dd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};md.Composite=pd,md.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},md.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},md.prototype.GetterByBindingType=[md.prototype._getValue_direct,md.prototype._getValue_array,md.prototype._getValue_arrayElement,md.prototype._getValue_toArray],md.prototype.SetterByBindingTypeAndVersioning=[[md.prototype._setValue_direct,md.prototype._setValue_direct_setNeedsUpdate,md.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[md.prototype._setValue_array,md.prototype._setValue_array_setNeedsUpdate,md.prototype._setValue_array_setMatrixWorldNeedsUpdate],[md.prototype._setValue_arrayElement,md.prototype._setValue_arrayElement_setNeedsUpdate,md.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[md.prototype._setValue_fromArray,md.prototype._setValue_fromArray_setNeedsUpdate,md.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hd=new sr,gd=class{constructor(e,t,n=0,r=1/0){this.ray=new Eo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(e,t=!0,n=[]){return vd(e,this,n,t),n.sort(_d),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)vd(e[r],this,n,t);return n.sort(_d),n}};function _d(e,t){return e.distance-t.distance}function vd(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)vd(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function yd(e,t,n,r){let i=bd(r);switch(n){case S:return e*t;case D:case ee:return e*t/i.components*i.byteLength;case O:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case A:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case ae:return Math.max(e,16)*Math.max(t,8)/4;case M:case N:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bd(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function xd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,lights_fragment_begin:`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Cd={basic:{uniforms:sl([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:sl([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:sl([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:sl([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:sl([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:sl([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:sl([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:sl([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:sl([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:sl([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:sl([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:sl([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:sl([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};Cd.physical={uniforms:sl([Cd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var wd={r:0,b:0,g:0},Td=new sr,Ed=new W;Ed.set(-1,0,0,0,1,0,0,0,1);function ef(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(wd,ul(e)),n.buffers.color.setClear(wd.r,wd.g,wd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new fs(new mc(1,1,1),new ml({name:`BackgroundCubeMaterial`,uniforms:ol(Cd.backgroundCube.uniforms),vertexShader:Cd.backgroundCube.vertexShader,fragmentShader:Cd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Td.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ed),l.material.toneMapped=vn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fs(new nl(2,2),new ml({name:`BackgroundMaterial`,uniforms:ol(Cd.background.uniforms),vertexShader:Cd.background.vertexShader,fragmentShader:Cd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function tf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function nf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function af(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yo,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var of=4,sf=6,cf=20,lf=256,uf=new Tu,df=new G,ff=null,pf=0,mf=0,hf=!1,gf=new U,_f=new U,vf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gf}=i;ff=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ff,pf,mf),this._renderer.xr.enabled=hf,e.scissorTest=!1,xf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ff=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:ft,depthBuffer:!1},r=bf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=yf(r)),this._blurMaterial=Cf(r,e,t),this._ggxMaterial=Sf(r,e,t)}return r}_compileMaterial(e){let t=new fs(new ho,e);this._renderer.compile(t,uf)}_sceneToCubeUV(e,t,n,r,i){let a=new wu(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(df),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fs(new mc,new es({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(df),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;xf(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;xf(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,uf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-of?n-d+of:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,xf(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,uf),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,xf(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,uf)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];xf(t,3*l*(r>this._lodMax-of?r-this._lodMax+of:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,uf)}};function yf(e){let t=[],n=[],r=e,i=e-of+1+sf;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?_f.set(1,r,n):e===1?_f.set(-n,1,-r):e===2?_f.set(-n,r,1):e===3?_f.set(-1,r,-n):e===4?_f.set(-n,-1,r):_f.set(n,r,-1),_f.toArray(l,(e*6+t)*3)}}let u=new ho;u.setAttribute(`position`,new eo(c,3)),u.setAttribute(`outputDirection`,new eo(l,3)),n.push(new fs(u,null)),r>of&&r--}return{lodMeshes:n,sizeLods:t}}function bf(e,t,n){let r=new ir(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function xf(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Sf(e,t,n){return new ml({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:lf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ef(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Cf(e,t,n){return new ml({name:`SphericalGaussianBlur`,defines:{SAMPLES:cf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ef(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function wf(){return new ml({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tf(){return new ml({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ef(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ep=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mc(5,5,5),i=new ml({name:`CubemapFromEquirect`,uniforms:ol(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new id(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function tp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ep(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new vf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function np(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rp(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?no:to)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function ip(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ap(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function op(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ar(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lp(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new ho;l.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let u=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fs(l,u),f=new Tu(-1,1,1,-1,0,1),p=null,m=null,h=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},vn.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=cp[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var up=new tr,dp=new dc(1,1),fp=new ar,pp=new or,mp=new lc,hp=[],gp=[],_p=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function bp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hp[i];if(a===void 0&&(a=new Float32Array(i),hp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cp(e,t){let n=gp[t];n===void 0&&(n=new Int32Array(t),gp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2fv(this.addr,t),Sp(n,t)}}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xp(n,t))return;e.uniform3fv(this.addr,t),Sp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4fv(this.addr,t),Sp(n,t)}}function tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;yp.set(r),e.uniformMatrix2fv(this.addr,!1,yp),Sp(n,r)}}function nm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;vp.set(r),e.uniformMatrix3fv(this.addr,!1,vp),Sp(n,r)}}function rm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;_p.set(r),e.uniformMatrix4fv(this.addr,!1,_p),Sp(n,r)}}function im(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2iv(this.addr,t),Sp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xp(n,t))return;e.uniform3iv(this.addr,t),Sp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4iv(this.addr,t),Sp(n,t)}}function cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2uiv(this.addr,t),Sp(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xp(n,t))return;e.uniform3uiv(this.addr,t),Sp(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4uiv(this.addr,t),Sp(n,t)}}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(dp.compareFunction=n.isReversedDepthBuffer()?518:515,a=dp):a=up,n.setTexture2D(t||a,i)}function pm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pp,i)}function mm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||mp,i)}function hm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fp,i)}function gm(e){switch(e){case 5126:return wp;case 35664:return Tp;case 35665:return Ep;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return rm;case 5124:case 35670:return im;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return sm;case 5125:return cm;case 36294:return lm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return hm}}function _m(e,t){e.uniform1fv(this.addr,t)}function vm(e,t){let n=bp(t,this.size,2);e.uniform2fv(this.addr,n)}function ym(e,t){let n=bp(t,this.size,3);e.uniform3fv(this.addr,n)}function bm(e,t){let n=bp(t,this.size,4);e.uniform4fv(this.addr,n)}function xm(e,t){let n=bp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sm(e,t){let n=bp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cm(e,t){let n=bp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wm(e,t){e.uniform1iv(this.addr,t)}function Tm(e,t){e.uniform2iv(this.addr,t)}function Em(e,t){e.uniform3iv(this.addr,t)}function eh(e,t){e.uniform4iv(this.addr,t)}function th(e,t){e.uniform1uiv(this.addr,t)}function nh(e,t){e.uniform2uiv(this.addr,t)}function rh(e,t){e.uniform3uiv(this.addr,t)}function ih(e,t){e.uniform4uiv(this.addr,t)}function ah(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i),o;xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dp:up;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function oh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pp,a[e])}function sh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||mp,a[e])}function ch(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fp,a[e])}function lh(e){switch(e){case 5126:return _m;case 35664:return vm;case 35665:return ym;case 35666:return bm;case 35674:return xm;case 35675:return Sm;case 35676:return Cm;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Em;case 35669:case 35673:return eh;case 5125:return th;case 36294:return nh;case 36295:return rh;case 36296:return ih;case 35678:case 36198:case 36298:case 36306:case 35682:return ah;case 35679:case 36299:case 36307:return oh;case 35680:case 36300:case 36308:case 36293:return sh;case 36289:case 36303:case 36311:case 36292:return ch}}var uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gm(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lh(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function mh(e,t){e.seq.push(t),e.map[t.id]=t}function hh(e,t,n){let r=e.name,i=r.length;for(ph.lastIndex=0;;){let a=ph.exec(r),o=ph.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mh(n,l===void 0?new uh(s,e,t):new dh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fh(s),mh(n,e)),n=e}}}var gh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _h(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vh=37297,yh=0;function bh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xh=new W;function Sh(e){vn._getMatrix(xh,vn.workingColorSpace,e);let t=`mat3( ${xh.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ch(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+bh(e.getShaderSource(t),r)}return i}var wh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Th=new U;function Eh(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function eg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function tg(e){return e!==``}function ng(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function ag(e){return e.replace(ig,sg)}var og=new Map;function sg(e,t){let n=q[t];if(n===void 0){let e=og.get(t);if(e!==void 0)n=q[e],z(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return ag(n)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lg(e){return e.replace(cg,ug)}function ug(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var fg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pg={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},mg={302:`ENVMAP_MODE_REFRACTION`},hg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function _g(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:pg[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:mg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hg[n.combine]||`ENVMAP_BLENDING_NONE`,f=gg(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tg).join(`
`),m=Eh(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(tg).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(tg).join(`
`)).length>0&&(_+=`
`)):(g=[dg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tg).join(`
`),_=[dg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=wh[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=Sh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(Th),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Th.x.toFixed(4)}, ${Th.y.toFixed(4)}, ${Th.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(tg).join(`
`)),o=ag(o),o=ng(o,n),o=rg(o,n),s=ag(s),s=ng(s,n),s=rg(s,n),o=lg(o),s=lg(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=_h(i,i.VERTEX_SHADER,y),S=_h(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Ch(i,x,`vertex`),n=Ch(i,S,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new gh(i,h),T=eg(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,vh)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yh++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var vg=0,yg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bg(e),t.set(e,n)),n}},bg=class{constructor(e){this.id=vg++,this.code=e,this.usedTimes=0}};function xg(e,t,n,r,i,a){let o=new vr,s=new yg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,ee,O,k,te;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=Cd[w];ee=e.vertexShader,O=e.fragmentShader}else{ee=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,te=t.id}let A=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),j=h.isInstancedMesh===!0,re=h.isBatchedMesh===!0,M=!!i.map,ie=!!i.matcap,N=!!S,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,P=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=ve&&!!i.transmissionMap,it=ve&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,F=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(lt=e.toneMapping);let I={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:re,batchingColor:re&&h._colorsTexture!==null,instancing:j,instancingColor:j&&h.instanceColor!==null,instancingMorph:j&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ie,envMap:N,envMapMode:N&&S.mapping,envMapCubeUVHeight:C,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:P,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:ve,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:F,alphaHash:st,combine:i.combine,mapUv:M&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:se&&m(i.bumpMap.channel),normalMapUv:ce&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:P&&m(i.emissiveMap.channel),metalnessMapUv:ue&&m(i.metalnessMap.channel),roughnessMapUv:de&&m(i.roughnessMap.channel),anisotropyMapUv:ye&&m(i.anisotropyMap.channel),clearcoatMapUv:be&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(i.sheenRoughnessMap.channel),specularMapUv:et&&m(i.specularMap.channel),specularColorMapUv:tt&&m(i.specularColorMap.channel),specularIntensityMapUv:nt&&m(i.specularIntensityMap.channel),transmissionMapUv:rt&&m(i.transmissionMap.channel),thicknessMapUv:it&&m(i.thicknessMap.channel),alphaMapUv:ot&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||fe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(M||ot),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(h(n,t),g(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=Cd[t];n=dl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _g(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Sg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Cg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Cg),r.length>1&&r.sort(t||wg),i.length>1&&i.sort(t||wg)}}}function Eg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Tg,e.set(t,[i])):n>=r.length?(i=new Tg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function e_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function t_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var n_=0;function r_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i_(e){let t=new e_,n=t_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new sr,o=new sr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(r_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=n_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a_(e){let t=new i_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function o_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a_(e),t.set(n,[a])):r>=i.length?(a=new a_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,l_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],u_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],d_=new sr,f_=new U,p_=new U;function m_(e,t,n){let i=new tc,a=new H,s=new H,c=new nr,l=new _l,u=new vl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new ml({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:s_,fragmentShader:c_}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new ho;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new fs(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ir(a.x,a.y,{format:O,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new dc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new ep(a.x),p.map.depthTexture=new fc(a.x,m)):(p.map=new ir(a.x,a.y),p.map.depthTexture=new dc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f_.setFromMatrixPosition(d.matrixWorld),e.position.copy(f_),p_.copy(e.position),p_.add(l_[t]),e.up.copy(u_[t]),e.lookAt(p_),e.updateMatrixWorld(),n.makeTranslation(-f_.x,-f_.y,-f_.z),d_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(d_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(a.x,a.y,{format:O,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h_(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(A)[1]),k=te>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),M=e.getParameter(e.VIEWPORT),ie=new nr().fromArray(re),N=new nr().fromArray(M);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g_(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):xt(`canvas`)}function T(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.generateMipmaps}function ee(e){l.generateMipmap(e)}function O(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?pt:vn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function A(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),re(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),ie(t)}function re(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&M(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function M(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ie(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let N=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}let se={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ce={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},le={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function P(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,se[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,se[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,se[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ce[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ce[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,le[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ue(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ae(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&M(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=de(r.start,t.width,4),c=de(n.start,t.width,4);r.start<=o+1&&s===c&&de(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function pe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ue(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=vn.getPrimaries(vn.workingColorSpace),n=t.colorSpace===``?null:vn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=Ce(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=k(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);P(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=A(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&fe(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=yd(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=yd(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=we(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=we(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&ee(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function me(e,t,n){if(t.image.length!==6)return;let r=ue(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=vn.getPrimaries(vn.workingColorSpace),o=t.colorSpace===``?null:vn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ce(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=k(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=A(t,h),C;if(P(l.TEXTURE_CUBE_MAP,t),c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=we(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&ee(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function he(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=k(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Se(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,xe(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ge(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Se(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,xe(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,xe(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=k(i.internalFormat,a,o,i.normalized,i.colorSpace);Se(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,xe(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,xe(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function _e(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,i.__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,ne)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),P(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else oe(t.depthTexture,0);let a=i.__webglTexture,o=xe(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Se(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)Se(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)_e(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?_e(t.__webglFramebuffer[0],e,0):_e(t.__webglFramebuffer,e,0)}}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ge(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ge(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}let ye=[],be=[];function xe(e){return Math.min(p.maxSamples,e.samples)}function Se(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=oe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?pe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?pe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=function(e,t){let n=f.get(e);e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version?me(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)},this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&he(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&ve(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,j);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Se(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=k(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=xe(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ge(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),P(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)he(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else he(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&ee(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),P(o,r),he(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&ee(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),P(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)he(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else he(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&ee(i),d.unbindTexture()}e.depthBuffer&&ve(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=O(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),ee(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Se(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(ye.length=0,be.length=0,ye.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(ye.push(a),be.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,be)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,ye))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Se,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function __(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,b_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ml({vertexShader:v_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fs(new nl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x_=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new b_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new H,O=null,k=null,te=new wu;te.viewport=new nr;let A=new wu;A.viewport=new nr;let ne=[te,A],j=new ad,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()};function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new dc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let oe=new U,se=new U;function ce(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=A.near=te.near=t,j.far=A.far=te.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,A.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;le(j,i);for(let e=0;e<a.length;e++)le(a[e],i);a.length===2?ce(j,te,A):j.projectionMatrix.copy(te.projectionMatrix),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),P(e,j,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ue=null,de=new xd;de.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new wu,o.layers.enable(n),o.viewport=new nr,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},S_=new sr,C_=new W;C_.set(-1,0,0,0,1,0,0,0,1);function w_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ul(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function T_(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return B(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,a);else d(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i);f(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var E_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e1=null;function t1(){return e1===null&&(e1=new hs(E_,16,16,O,g),e1.name=`DFG_LUT`,e1.minFilter=o,e1.magFilter=o,e1.wrapS=t,e1.wrapT=t,e1.generateMipmaps=!1,e1.needsUpdate=!0),e1}var n1=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([te,k,ee]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new U,O=null,A=null,ne=[],j=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,N=null,ae=null,oe=null,se=null;this._outputColorSpace=dt;let ce=0,le=0,P=null,ue=-1,de=null,fe=new nr,pe=new nr,me=null,he=new G(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new nr(0,0,_e,ve),Ce=new nr(0,0,_e,ve),we=!1,Te=new tc,Ee=!1,et=!1,tt=new sr,nt=new U,rt=new nr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return P===null?ye:1}let F=n;function st(e,n){return t.getContext(e,n)}let ct,lt,I,ut,L,R,ft,pt,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,Et,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),F===null){let t=`webgl2`;if((F=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function sn(){ct=new np(F),ct.init(),rn=new __(F,ct),lt=new rf(F,ct,e,rn),I=new h_(F,ct),lt.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),ut=new ap(F),L=new Sg,R=new g_(F,ct,I,L,lt,rn,ut),ft=new tp(M),pt=new Sd(F),an=new tf(F,pt),mt=new rp(F,pt,ut,an),ht=new sp(F,mt,pt,an,ut),Et=new op(F,lt,R),xt=new af(L),gt=new xg(M,ft,ct,lt,an,xt),_t=new w_(M,L),yt=new Eg,bt=new o_(ct),Tt=new ef(M,ft,I,ht,x,s),Ct=new m_(M,ht,lt),on=new T_(F,ut,lt,I),tn=new nf(F,ct,ut),nn=new ip(F,ct,ut),ut.programs=gt.programs,M.capabilities=lt,M.extensions=ct,M.properties=L,M.renderLists=yt,M.shadowMap=Ct,M.state=I,M.info=ut}S!==1009&&(re=new lp(S,t.width,t.height,o,r,i));let V=new x_(M,F);this.xr=V,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){V.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(ye).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(ye).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),Tt.dispose(),yt.dispose(),bt.dispose(),L.dispose(),ft.dispose(),ht.dispose(),an.dispose(),on.dispose(),gt.dispose(),V.dispose(),V.removeEventListener(`sessionstart`,pn),V.removeEventListener(`sessionend`,mn),W.stop()};function cn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),ie=!0}function ln(){wt(`WebGLRenderer: Context Restored.`),ie=!1;let e=ut.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;sn(),ut.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial&&gt.releaseShaderCache(e))})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=pt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ot()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function H(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ee===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),A=bt.get(n),A.init(t),j.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),et=this.localClippingEnabled,(Ee=xt.init(this.clippingPlanes,et))===!0&&xt.setGlobalState(this.clippingPlanes,t),N!==null&&Ct.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),A=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){W.stop()}function mn(){W.start()}let W=new xd;W.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&W.setContext(self),this.setAnimationLoop=function(e){fn=e,V.setAnimationLoop(e),e===null?W.stop():W.start()},V.addEventListener(`sessionstart`,pn),V.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;N!==null&&N.renderStart(e,t);let n=V.enabled===!0&&V.isPresenting===!0,r=re!==null&&(P===null||n)&&re.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(t),t=V.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),A=bt.get(e,j.length),A.init(t),A.state.textureUnits=R.getTextureUnits(),j.push(A),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Te.setFromProjectionMatrix(tt,vt,t.reversedDepth),et=this.localClippingEnabled,Ee=xt.init(this.clippingPlanes,et),O=yt.get(e,ne.length),O.init(),ne.push(O),V.enabled===!0&&V.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,M.sortObjects)}hn(e,t,0,M.sortObjects),O.finish(),N!==null&&N.updateLights(A.state.lightsArray),M.sortObjects===!0&&O.sort(be,xe),(at=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1)&&Tt.addToRenderList(O,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ee===!0&&xt.beginShadows();let i=A.state.shadowsArray;if(Ct.render(i,e,t),Ee===!0&&xt.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);at&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(O,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),at&&Tt.render(e),gn(O,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),an.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(A=j[j.length-1],R.setTextureUnits(A.state.textureUnits),Ee===!0&&xt.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,ne.pop(),O=ne.length>0?ne[ne.length-1]:null,N!==null&&N.renderEnd()};function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)A.pushLightProbeGrid(e);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Te)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=ht.update(e),a=e.material;a.visible&&O.push(e,i,a,n,rt.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Te))){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,rt.z,s,t)}}else a.visible&&O.push(e,i,a,n,rt.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ee===!0&&xt.setGlobalState(M.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(he),(ge=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),at&&Tt.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Ee===!0&&xt.setGlobalState(M.clippingPlanes,r),yn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(he,ge),p!==void 0&&(r.viewport=p),M.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function xn(e,t,n){t.isScene!==!0&&(t=it);let r=L.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=gt.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=A.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=it),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=A.state.lights;if(Ee===!0&&(et===!0||e!==de)){let t=e===de&&r.id===ue;xt.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=A.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=xn(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(I.useProgram(x.program)&&(w=C=S=!0),r.id!==ue&&(ue=r.id,C=!0),v.needsLights){let e=wn(A.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(F,`projectionMatrix`,e.projectionMatrix),T.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(F,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&T.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=C=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&T.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&T.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&T.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){T.setOptional(F,i,`bindMatrix`),T.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(T.setOptional(F,i,`batchingTexture`),T.setValue(F,`batchingTexture`,i._matricesTexture,R),T.setOptional(F,i,`batchingIdTexture`),T.setValue(F,`batchingIdTexture`,i._indirectTexture,R),T.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Et.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=t1()),C){if(T.setValue(F,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&En(E,w),a&&r.fog===!0&&_t.refreshFogUniforms(E,a),_t.refreshMaterialUniforms(E,r,ye,ve,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}gh.upload(F,Sn(v),E,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gh.upload(F,Sn(v),E,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(F,`center`,i.center),T.setValue(F,`modelViewMatrix`,i.modelViewMatrix),T.setValue(F,`normalMatrix`,i.normalMatrix),T.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,x),on.bind(n,x)}}return x}function En(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function er(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=er(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,rn.convert(l),rn.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await en(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,o,s,f,p,o,s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,o,s,f,p,o,s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},r1=(e={})=>({a:`fx`,fx:`petals`,r:6,life:1.6,n:40,...e}),i1=(e,t={})=>({a:`fx`,fx:`sigil`,k:e,r:6,life:1.6,...t}),a1={hwasan:{n:`화산파`,h:`백서린`,t:`매화검수`,w:`jian`,e:`blade`,col:0xf27a9c,star:2,motto:`겨울을 견딘 검만이 꽃을 피운다`,pas:[`매화 향기`,`치명타 +8%`,{crit:.08}],sk:[`plum1`,`plum2`,`plum3`]},mudang:{n:`무당파`,h:`유청하`,t:`태극의 검`,w:`jian`,e:`yin`,col:0x9fd0e0,star:2,motto:`부드러움이 굳셈을 이긴다`,pas:[`이유제강`,`받는 피해 -10%`,{guard:.1}],sk:[`tai1`,`tai2`,`tai3`]},gollyun:{n:`곤륜파`,h:`소하린`,t:`구름길 나그네`,w:`spear`,e:`blade`,col:7324910,star:1,motto:`구름보다 한 걸음 위에서`,pas:[`운룡보`,`이동 속도 +12%, 경공이 빨리 돌아온다`,{move:.12,dash:.2}],sk:[`cloud1`,`cloud2`,`cloud3`]},ami:{n:`아미파`,h:`정연`,t:`자비로운 의녀`,w:`fan`,e:`yin`,col:0xc9a6ff,star:1,motto:`살리는 손이 가장 강하다`,pas:[`자비심`,`체력이 저절로 차고 최대 체력 +8%`,{hp:.08,regen:.012}],sk:[`lotus1`,`lotus2`,`lotus3`]},hyeolgyo:{n:`혈교`,h:`사비연`,t:`무너진 성의 소교주`,w:`scythe`,e:`fire`,col:0xff3048,star:2,motto:`흘린 피는 반드시 거둔다`,pas:[`흡혈공`,`준 피해의 일부만큼 체력 회복`,{leech:.03}],sk:[`blood1`,`blood2`,`blood3`]},jeomchang:{n:`점창파`,h:`양예린`,t:`해를 겨눈 검`,w:`jian`,e:`fire`,col:0xffb63a,star:1,motto:`맞을 때까지 겨눈다`,pas:[`사일검심`,`공격 속도 +10%`,{haste:.1}],sk:[`sun1`,`sun2`,`sun3`]},gaebang:{n:`개방파`,h:`달래`,t:`밥그릇의 주인`,w:`stick`,e:`fist`,col:0xffc46a,star:0,motto:`굶어 본 자만이 천하를 먹인다`,pas:[`동냥 솜씨`,`그릇이 30% 빨리 차고 엽전을 더 줍는다`,{bowl:.3,gold:.2}],sk:[`palm`,`beg2`,`beg3`]},sorim:{n:`소림파`,h:`혜원`,t:`만두를 숨긴 속가 제자`,w:`staff`,e:`fist`,col:0xffa13a,star:1,motto:`천 가지 무공은 하나의 마음에서`,pas:[`금강불괴`,`방어력 +25%, 최대 체력 +6%`,{def:.25,hp:.06}],sk:[`monk1`,`monk2`,`monk3`]},jongnam:{n:`종남파`,h:`진소월`,t:`빚 갚는 장문 대리`,w:`great`,e:`blade`,col:9418968,star:0,motto:`무거운 검은 미루지 않는다`,pas:[`중검의 묘`,`공격력 +8%`,{atk:.08}],sk:[`heavy1`,`heavy2`,`heavy3`]},gongdong:{n:`공동파`,h:`마연`,t:`백 일의 주먹`,w:`gauntlet`,e:`fist`,col:0xff7a50,star:1,motto:`오늘 쥔 주먹은 오늘 편다`,pas:[`배수진`,`체력이 줄수록 공격력이 오른다 (최대 +30%)`,{rage:.3}],sk:[`seven1`,`seven2`,`seven3`]},cheongseong:{n:`청성파`,h:`은소소`,t:`의뢰받은 그림자`,w:`dagger`,e:`venom`,col:5234864,star:0,motto:`그림자는 약속을 지킨다`,pas:[`암살술`,`치명타 피해 +35%`,{critd:.35}],sk:[`shade1`,`shade2`,`shade3`]},hyeongsan:{n:`형산파`,h:`곡비연`,t:`소리를 잃은 악사`,w:`flute`,e:`yin`,col:9105600,star:1,motto:`가락이 닿는 곳이 전장이다`,pas:[`절대음감`,`무공 범위 +12%, 내공 회복 +25%`,{area:.12,mpr:.25}],sk:[`song1`,`song2`,`song3`]},haenam:{n:`해남파`,h:`해랑`,t:`파도를 부르는 아이`,w:`dao`,e:`blade`,col:3844351,star:0,motto:`파도는 물러난 만큼 돌아온다`,pas:[`만조`,`그릇과 기세가 20% 빨리 찬다`,{bowl:.2,rageGain:.2}],sk:[`wave1`,`wave2`,`wave3`]},jeonjin:{n:`전진교`,h:`능설화`,t:`기억을 잃는 봉인지기`,w:`whisk`,e:`yin`,col:9416959,star:2,motto:`잊어도 마음은 남는다`,pas:[`북두 강기`,`최대 내공 +20%, 무공 재사용 -8%`,{mp:.2,cdr:.08}],sk:[`star1`,`star2`,`star3`]}},o1=Object.keys(a1),s1=0xf27a9c,c1=0xff2a40,l1=0xbfe8f4,u1=0xffb03a,d1=3844351,f1=8365823,p1=9105600,m1={plum1:{n:`매화분분`,e:`blade`,c:s1,mp:12,cd:2.4,mul:3,clip:`sliceD`,d:`흩날리는 꽃잎 사이로 세 번 벤다.`,acts:[{a:`cone`,r:6.5,arc:2.2,k:.34,kb:3,n:3,gap:.12},r1({at:`front`,r:5,n:26})]},plum2:{n:`이십사수 매화검`,e:`blade`,c:s1,mp:26,cd:9,mul:5.2,clip:`spinning`,d:`스물네 줄기 검로가 둘레를 휩쓴다.`,acts:[{a:`nova`,r:6,k:.125,kb:1,up:1.5,n:8,gap:.11,f:`slash`},r1({r:7,n:70,life:2})]},plum3:{n:`만개, 설중매`,e:`blade`,c:s1,mp:46,cd:20,mul:11,clip:`raise`,d:`거대한 매화가 피어 적을 끌어모은 뒤 한꺼번에 진다.`,acts:[i1(2,{r:10,life:2.6}),r1({r:10,n:130,life:2.8}),{a:`field`,r:10,k:.05,life:1.8,tick:.2,pull:9},{a:`nova`,r:11,k:.55,kb:14,up:8,d:2},{a:`rain`,r:9,k:0,n:44,d:1.4}]},tai1:{n:`태극권풍`,e:`yin`,c:l1,mp:12,cd:2.4,mul:2.7,clip:`cross`,d:`둥근 기운으로 받아 넘기듯 밀어낸다.`,acts:[i1(0,{at:`front`,r:3.4,life:.8}),{a:`cone`,r:7,arc:1.8,k:1,kb:16,up:3,d:.14,f:`palm`}]},tai2:{n:`유운검`,e:`yin`,c:l1,mp:26,cd:10,mul:5,clip:`raise`,d:`여덟 자루 검이 몸 둘레를 돌며 다가오는 적을 벤다.`,acts:[{a:`orbit`,r:4.6,k:.07,life:4.2,tick:.3,kb:2},{a:`inv`,t:.8}]},tai3:{n:`태극혜검`,e:`yin`,c:l1,mp:46,cd:20,mul:10.5,clip:`raise`,d:`발밑에 큰 태극이 열려 적을 모으고 멈춘 뒤 되돌려 친다.`,acts:[i1(0,{r:11,life:3}),{a:`field`,r:11,k:.05,life:2,tick:.25,pull:10,f:`whirl`},{a:`nova`,r:12,k:.6,kb:12,up:6,d:2.2,st:`yin`,f:`frost`}]},cloud1:{n:`운룡창`,e:`blade`,c:8377599,mp:12,cd:2.4,mul:3,clip:`stab`,d:`구름을 꿰뚫듯 곧게 찌른다.`,acts:[{a:`beam`,len:14,w:1.5,k:1,d:.12,kb:7}]},cloud2:{n:`운룡보`,e:`blade`,c:8377599,mp:24,cd:7,mul:4.4,clip:`sliceH`,d:`용처럼 적진을 꿰뚫고 지나간다. 지나는 동안 맞지 않는다.`,acts:[{a:`dash`,len:11,r:3,k:.6,kb:5,up:5},{a:`fx`,fx:`dragon`,len:13,life:.9},{a:`nova`,r:5,k:.4,kb:8,d:.35}]},cloud3:{n:`구천운룡`,e:`blade`,c:8377599,mp:46,cd:20,mul:11,clip:`slam`,d:`하늘에서 용 세 마리가 내려와 땅을 뒤집는다.`,acts:[{a:`dragons`,n:3,gap:.4,r:6,k:.3},{a:`chain`,n:10,k:.1,d:.5},i1(1,{r:10,life:2.4})]},lotus1:{n:`난화불수`,e:`yin`,c:0xd9b8ff,mp:12,cd:2.4,mul:2.9,clip:`cast`,d:`난초 꽃잎 다섯 갈래를 부챗살로 날린다.`,acts:[{a:`qi`,n:5,spread:.24,r:1.5,k:.42,v:20,life:.6}]},lotus2:{n:`금정신공`,e:`yin`,c:0xffe08a,mp:28,cd:12,mul:3.8,clip:`raise`,d:`연꽃이 피어 체력을 채우고 둘레를 밀어낸다.`,acts:[i1(2,{r:7,life:2}),{a:`heal`,k:.24},{a:`nova`,r:7.5,k:1,kb:13,up:4,d:.25}]},lotus3:{n:`만불조종`,e:`yin`,c:0xffe08a,mp:46,cd:21,mul:10,clip:`raise`,d:`빛의 비가 쏟아지고 큰 연꽃이 적을 재운다.`,acts:[i1(2,{r:11,life:3}),{a:`rain`,r:10,k:.55,n:70},{a:`nova`,r:11,k:.45,kb:4,d:1.4,st:`yin`},{a:`heal`,k:.18}]},blood1:{n:`혈월참`,e:`fire`,c:c1,mp:12,cd:2.4,mul:3,clip:`sliceH`,d:`핏빛 초승달을 날린다. 맞힌 만큼 체력이 찬다.`,acts:[{a:`qi`,n:1,r:3,k:1,v:22,life:.7,leech:1}]},blood2:{n:`혈해`,e:`fire`,c:c1,mp:26,cd:10,mul:5,clip:`slam`,d:`피의 바다가 번져 안에 든 적의 기운을 빨아들인다.`,acts:[{a:`field`,r:7,k:.085,life:4.5,tick:.4,pull:3,f:`cloud`,leech:1},i1(5,{r:7,life:4})]},blood3:{n:`혈천하`,e:`fire`,c:c1,mp:46,cd:20,mul:11.5,clip:`spin`,d:`붉은 달이 뜨고 사방으로 칼날이 폭발한다.`,acts:[i1(5,{r:12,life:2.6}),{a:`qi`,n:12,spread:.524,r:2,k:.3,v:17,life:.9,d:.5,leech:1},{a:`nova`,r:12,k:.6,kb:16,up:8,d:1.3,leech:1}]},sun1:{n:`사일검`,e:`fire`,c:u1,mp:12,cd:2.2,mul:2.9,clip:`stab`,d:`해를 쏘는 빛줄기. 닿으면 불이 붙는다.`,acts:[{a:`beam`,len:17,w:1.1,k:1,d:.1,st:`fire`}]},sun2:{n:`아홉 해 떨구기`,e:`fire`,c:u1,mp:28,cd:9,mul:6,clip:`cast`,d:`빛화살 아홉 발을 연달아 쏜다.`,acts:[{a:`beam`,len:17,w:1.2,k:.17,n:9,gap:.11,jitter:.5,st:`fire`}]},sun3:{n:`낙일`,e:`fire`,c:u1,mp:48,cd:21,mul:12,clip:`raise`,d:`작은 해 하나를 떨어뜨려 모두 태운다.`,acts:[i1(4,{at:`target`,r:10,life:2.4}),{a:`meteor`,r:10,k:.75,d:1.2},{a:`pillars`,n:14,ring:8,r:2.4,k:.25,d:1.3}]},beg2:{n:`취보난타`,e:`fist`,c:0xffc46a,mp:24,cd:7,mul:4.8,clip:`spin`,d:`비틀거리는 걸음으로 파고들어 마구 두들긴다.`,acts:[{a:`dash`,len:7,r:3,k:.3,kb:2,up:2},{a:`nova`,r:5,k:.18,kb:2,up:2,n:4,gap:.14,d:.3,f:`slash`}]},beg3:{n:`강룡대장`,e:`fist`,c:0xffc46a,mp:46,cd:20,mul:11,clip:`slam`,d:`두 손바닥에서 황금 용이 뛰쳐나가 줄지어 선 적을 삼킨다.`,acts:[{a:`dragonshot`,len:24,r:3.4,k:.8,kb:14,up:7},{a:`cone`,r:8,arc:2,k:.25,kb:14,f:`palm`}]},monk1:{n:`나한권`,e:`fist`,c:u1,mp:12,cd:2.4,mul:2.9,clip:`jab`,d:`바른 자세로 세 번 내지른다.`,acts:[{a:`cone`,r:6,arc:1.5,k:.34,kb:5,n:3,gap:.14,f:`palm`}]},monk2:{n:`금종조`,e:`fist`,c:u1,mp:28,cd:13,mul:4,clip:`raise`,d:`금빛 종이 몸을 덮어 3초 동안 다치지 않고, 닿는 적을 튕겨 낸다.`,acts:[{a:`inv`,t:3},{a:`orbit`,r:3.6,k:.09,life:3,tick:.35,kb:10,f:`bell`}]},monk3:{n:`천수여래장`,e:`fist`,c:u1,mp:48,cd:21,mul:11,clip:`slam`,d:`하늘에서 부처의 손바닥이 쏟아진다.`,acts:[i1(3,{at:`target`,r:10,life:2.6}),{a:`palms`,r:9,n:12,gap:.12,k:.075},{a:`nova`,at:`target`,r:10,k:.3,kb:14,up:9,d:1.8}]},heavy1:{n:`태산압정`,e:`blade`,c:0xa8d0f0,mp:13,cd:2.8,mul:3.4,clip:`chop`,d:`산이 무너지듯 내리찍는다.`,acts:[{a:`nova`,at:`front`,r:4.6,k:1,kb:9,up:6,d:.2}]},heavy2:{n:`삼십육 연환검`,e:`blade`,c:0xa8d0f0,mp:28,cd:10,mul:5.4,clip:`raise`,d:`서른여섯 자루 검이 차례로 내리꽂힌다.`,acts:[{a:`rain`,r:7.5,k:1,n:36}]},heavy3:{n:`만근검`,e:`blade`,c:0xa8d0f0,mp:48,cd:21,mul:12,clip:`slam`,d:`집채만 한 검이 하늘에서 떨어진다.`,acts:[i1(1,{at:`target`,r:9,life:2}),{a:`bigsword`,r:10,k:1,d:1}]},seven1:{n:`칠상권`,e:`fist`,c:0xff6a3a,mp:8,cd:2.2,mul:3.6,clip:`cross`,hpc:.025,d:`일곱 겹 주먹. 쓸 때마다 체력이 조금 든다.`,acts:[{a:`cone`,r:6,arc:1.7,k:.145,kb:2.5,n:7,gap:.05,f:`palm`}]},seven2:{n:`붕산격`,e:`fist`,c:0xff6a3a,mp:22,cd:8,mul:5,clip:`slam`,hpc:.03,d:`땅을 쳐서 앞으로 바위 기둥을 줄줄이 터뜨린다.`,acts:[{a:`pillars`,n:8,step:2,r:2.6,k:.42,up:7,d:.15}]},seven3:{n:`칠상폭`,e:`fist`,c:0xff6a3a,mp:36,cd:19,mul:13,clip:`raise`,hpc:.08,d:`몸속 상처를 모아 한꺼번에 터뜨린다.`,acts:[i1(4,{r:11,life:1.8}),{a:`nova`,r:6,k:.08,n:4,gap:.2,grow:1.5,kb:-3},{a:`nova`,r:13,k:.68,kb:20,up:10,d:1}]},shade1:{n:`청풍비도`,e:`venom`,c:5234864,mp:11,cd:2,mul:2.8,clip:`sliceD`,d:`독 바른 비도 일곱 자루를 뿌린다.`,acts:[{a:`qi`,n:7,spread:.15,r:1,k:.36,v:28,life:.5,st:`venom`}]},shade2:{n:`그림자 습격`,e:`venom`,c:5234864,mp:26,cd:8,mul:5.2,clip:`raise`,d:`그림자 일곱이 동시에 적의 등을 찌른다.`,acts:[{a:`shades`,n:7,r:2.6,k:.32},{a:`inv`,t:.9}]},shade3:{n:`무영살`,e:`venom`,c:5234864,mp:44,cd:19,mul:11,clip:`spin`,d:`모습이 사라지고 어둠 속에서 열다섯 번 벤 뒤 독이 퍼진다.`,acts:[{a:`inv`,t:2.2},i1(5,{r:10,life:2.2}),{a:`shades`,n:15,r:2.8,k:.14},{a:`field`,r:9,k:.04,life:4,tick:.45,d:1.6,f:`cloud`,st:`venom`}]},song1:{n:`절현음`,e:`yin`,c:p1,mp:12,cd:2.5,mul:2.8,clip:`cast`,d:`끊어진 줄 소리가 고리처럼 번져 나간다.`,acts:[{a:`nova`,r:4,k:.36,n:3,gap:.16,grow:2,kb:5,f:`ring`},r1({kind:1,r:5,n:14})]},song2:{n:`회풍낙안곡`,e:`yin`,c:p1,mp:28,cd:11,mul:5,clip:`raise`,d:`바람을 부르는 곡. 회오리 두 줄기가 적을 띄운다.`,acts:[{a:`field`,r:5.4,k:.055,life:3.6,tick:.35,pull:8,up:3,f:`tornado`,at:`target`},{a:`field`,r:5.4,k:.055,life:3.6,tick:.35,pull:8,up:3,f:`tornado`,at:`front`,d:.3},r1({kind:1,r:8,n:30,life:3})]},song3:{n:`귀향곡`,e:`yin`,c:p1,mp:46,cd:21,mul:10.5,clip:`raise`,d:`다섯 가락이 차례로 울리고 마지막 음에 모두 멈춰 선다.`,acts:[i1(1,{r:12,life:3.4}),r1({kind:1,r:12,n:80,life:3.4}),{a:`nova`,r:6,k:.11,n:5,gap:.4,grow:1.5,kb:3,f:`ring`},{a:`nova`,r:13,k:.45,kb:6,d:2.2,st:`yin`}]},wave1:{n:`파랑참`,e:`blade`,c:d1,mp:12,cd:2.4,mul:3,clip:`sliceH`,d:`파도 한 줄기를 밀어 보낸다.`,acts:[{a:`wave`,len:12,w:3,k:1,kb:9}]},wave2:{n:`소용돌이`,e:`blade`,c:d1,mp:26,cd:10,mul:5,clip:`raise`,d:`바닷물이 휘돌아 적을 한곳에 모은다.`,acts:[{a:`field`,r:7,k:.05,life:2.8,tick:.28,pull:13,f:`tornado`,at:`target`},{a:`nova`,at:`target`,r:7.5,k:.5,kb:12,up:8,d:2.9}]},wave3:{n:`해룡노도`,e:`blade`,c:d1,mp:46,cd:20,mul:11,clip:`slam`,d:`세 겹 파도 뒤로 바다의 용이 덮친다.`,acts:[{a:`wave`,len:18,w:5,k:.2,n:3,gap:.35,kb:6},{a:`dragonshot`,len:24,r:4,k:.55,kb:12,up:8,d:1.1}]},star1:{n:`장심뢰`,e:`yin`,c:f1,mp:12,cd:2.4,mul:2.5,clip:`cast`,d:`손바닥에서 벼락이 뻗어 여섯 번 옮겨붙는다.`,acts:[{a:`chain`,n:6,k:1}]},star2:{n:`칠성보`,e:`yin`,c:f1,mp:26,cd:9,mul:5.4,clip:`raise`,d:`일곱 별 자리에 벼락 기둥이 솟는다.`,acts:[{a:`pillars`,n:7,dip:1,r:3,k:.4,d:.15,gap:.12},i1(1,{r:6,life:1.8})]},star3:{n:`북두천강진`,e:`yin`,c:f1,mp:48,cd:21,mul:11,clip:`raise`,d:`팔괘진이 열리고 하늘의 벼락이 빗발친다.`,acts:[i1(1,{r:12,life:3.2}),{a:`storm`,r:11,n:16,gap:.13,k:.11},{a:`nova`,r:12,k:.4,kb:8,up:6,d:2.4,st:`yin`}]}};for(let[e,t]of Object.entries(a1))t.sk.forEach((t,n)=>{m1[t]&&Object.assign(m1[t],{sect:e,tier:n+1})});var h1={fist:{n:`권`,k:`권기`,c:0xffc46a,adj:`묵직한`},blade:{n:`검`,k:`검기`,c:0x9fe4ff,adj:`예리한`},venom:{n:`독`,k:`독기`,c:9305962,adj:`쉰내 나는`},fire:{n:`화`,k:`화기`,c:0xff7a3a,adj:`불타는`},yin:{n:`음`,k:`음기`,c:0xc79bff,adj:`서늘한`}},g1=Object.keys(h1),_1=[[1,`걸인`],[3,`삼류`],[6,`이류`],[10,`일류`],[14,`절정`],[18,`초절정`],[22,`화경`],[26,`천하제일`],[32,`현경`],[40,`생사경`],[50,`조화경`],[60,`무극경`],[72,`신화경`],[85,`천외천`]],v1=[1,5,10,15,19,23],y1={palm:{n:`동냥장`,e:`fist`,mp:12,cd:2.2,mul:2.6,clip:`cross`,d:`손바닥을 내밀어 앞을 한꺼번에 밀어낸다. 스승의 첫 가르침.`},whirl:{n:`회풍검`,e:`blade`,mp:22,cd:7,mul:1.1,clip:`spinning`,d:`몸을 돌리며 둘레를 연달아 벤다. 움직이면서 쓸 수 있다.`},rain:{n:`천검우`,e:`blade`,mp:32,cd:11,mul:2.4,clip:`raise`,d:`하늘에서 검이 비처럼 쏟아진다.`},flame:{n:`염화장`,e:`fire`,mp:26,cd:8,mul:2.2,clip:`slash`,d:`앞으로 불기둥이 줄지어 솟고 적이 불탄다.`},frost:{n:`빙백장`,e:`yin`,mp:28,cd:12,mul:2,clip:`slam`,d:`둘레를 얼려 적을 3초 동안 멈춘다.`},bolt:{n:`벽력수`,e:`fist`,mp:24,cd:7,mul:2.8,clip:`cast`,d:`번개가 적에서 적으로 열 번 옮겨붙는다.`},miasma:{n:`만독연`,e:`venom`,mp:24,cd:10,mul:.6,clip:`cast`,d:`독안개를 깔아 안에 든 적을 녹인다.`},qi:{n:`참월검기`,e:`blade`,mp:18,cd:4,mul:3,clip:`sliceH`,d:`초승달 검기가 모두를 꿰뚫고 날아간다.`},storm:{n:`용권풍`,e:`yin`,mp:34,cd:14,mul:.8,clip:`raise`,d:`회오리가 적을 빨아들여 띄운다.`},shades:{n:`분신난무`,e:`yin`,mp:36,cd:18,mul:1.6,clip:`raise`,d:`그림자 분신 여섯이 튀어나가 가까운 적을 벤다.`},meteor:{n:`유성추`,e:`fire`,mp:38,cd:15,mul:6.5,clip:`slam`,d:`불타는 바위를 떨어뜨려 넓게 날려 버린다.`},...m1};Object.assign(y1.palm,{sect:`gaebang`,tier:1});var b1=e=>1+(e-1)*.22,x1=e=>1-Math.min(.3,(e-1)*.05),S1=[[`낡은`,0xb8b0a2],[`쓸 만한`,8376442],[`이름난`,6271231],[`전설의`,0xc583ff],[`천하의`,0xffb84a]],C1={stick:{n:`타구 막대`,atk:1,spd:1.12,reach:3,e:`fist`},staff:{n:`철봉`,atk:1.12,spd:.95,reach:3.5,e:`fist`},jian:{n:`장검`,atk:1.05,spd:1.15,reach:3.1,e:`blade`},dao:{n:`박도`,atk:1.2,spd:.98,reach:3,e:`fire`},spear:{n:`장창`,atk:1.1,spd:.95,reach:4.2,e:`venom`},great:{n:`참마대검`,atk:1.42,spd:.8,reach:3.9,e:`yin`},fan:{n:`철선`,atk:1,spd:1.18,reach:3.3,e:`yin`},scythe:{n:`혈겸`,atk:1.3,spd:.9,reach:4,e:`fire`},gauntlet:{n:`권갑`,atk:1.02,spd:1.3,reach:2.8,e:`fist`},dagger:{n:`비수`,atk:.94,spd:1.38,reach:2.7,e:`venom`},flute:{n:`철적`,atk:1,spd:1.2,reach:3.1,e:`yin`},whisk:{n:`불진`,atk:1.05,spd:1.1,reach:3.6,e:`yin`}},w1=[`누더기`,`무명 도포`,`가죽 갑의`,`비단 무복`,`은사 갑의`,`천잠보의`],T1=[`염주`,`옥 목걸이`,`늑대 이빨`,`비취 노리개`],E1=[`쇠가락지`,`옥가락지`,`용무늬 반지`,`해골 반지`],e0=[`헌 두건`,`대나무 삿갓`,`무인 머리띠`,`은관`,`봉황 비녀`,`천룡관`],t0=[`짚신`,`가죽신`,`경공화`,`비단 당혜`,`답설화`,`능공화`],n0={weapon:`무기`,helm:`머리`,armor:`갑의`,boots:`신발`,neck:`목걸이`,ring:`반지`},r0={crit:[`치명타`,3,8,`%`],leech:[`흡혈`,1,3,`%`],haste:[`공격 속도`,4,10,`%`],mpr:[`내공 회복`,8,20,`%`],hp:[`체력`,6,14,`%`],move:[`이동 속도`,3,7,`%`],bowl:[`동냥 솜씨`,8,20,`%`],area:[`공격 범위`,4,10,`%`]},i0=[{id:`root`,n:`백년 묵은 산삼`,d:`최대 체력이 크게 는다.`,f:{hp:.14},bad:``},{id:`snow`,n:`설련 단약`,d:`최대 내공과 회복이 는다.`,f:{mp:.18},bad:``},{id:`tiger`,n:`호골환`,d:`공격력이 는다.`,f:{atk:.09},bad:``},{id:`blood`,n:`혈영단`,d:`공격력이 크게 늘지만 체력이 준다.`,f:{atk:.17,hp:-.08},bad:`독한 약`},{id:`wind`,n:`풍신환`,d:`이동과 공격이 빨라진다.`,f:{haste:.07,move:.05},bad:``},{id:`rice`,n:`정체불명의 찬밥`,d:`먹어 봐야 안다. 무엇이든 될 수 있다.`,f:null,bad:`도박`}],a0={bandit:{n:`흑건파 여무사`,e:`blade`,hp:1,atk:1,sp:4.4,r:1.9,clip:`sliceH`},thug:{n:`흑건파 졸개`,e:`fist`,hp:1.15,atk:1.1,sp:4,r:2.1,clip:`slam`},jiangshi:{n:`강시`,e:`yin`,hp:1.3,atk:1.1,sp:3.4,r:1.7,clip:`raise`,hop:1,run:`lie`},skeleton:{n:`백골 병사`,e:`fist`,hp:.9,atk:1,sp:4.2,r:1.8,clip:`attack`},skelwar:{n:`백골 장수`,e:`blade`,hp:2,atk:1.3,sp:3.8,r:2.1,clip:`attack`},ghost:{n:`원귀`,e:`yin`,hp:.8,atk:.9,sp:4.8,r:1.7,clip:`attack`,float:.5},spider:{n:`독거미`,e:`venom`,hp:.8,atk:.9,sp:5,r:1.7,clip:`attack`},wolf:{n:`승냥이`,e:`fist`,hp:.9,atk:1.1,sp:6.2,r:1.8,clip:`attack`},dokkaebi:{n:`도깨비`,e:`fire`,hp:1.5,atk:1.2,sp:4,r:1.9,clip:`attack`},treant:{n:`목신`,e:`venom`,hp:3,atk:1.6,sp:2.6,r:2.4,clip:`attack`},fox:{n:`여우 요괴`,e:`fire`,hp:.7,atk:1,sp:6.4,r:1.7,clip:`attack`},agent:{n:`검은 양복단`,e:`fist`,hp:1,atk:1,sp:4.8,r:1.9,clip:`chop`},scifi:{n:`미래 창병`,e:`blade`,hp:1.2,atk:1.2,sp:4.6,r:2.5,clip:`stab`},soldier:{n:`특수 부대원`,e:`fire`,hp:1.2,atk:1.1,sp:4.4,r:1.9,clip:`chop`},trex:{n:`폭군룡`,e:`fire`,hp:9,atk:2.4,sp:4.6,r:3.6,clip:`attack`,big:1},cultist:{n:`마교 신도`,e:`yin`,hp:1.1,atk:1.1,sp:4.8,r:2,clip:`sliceD`},demon:{n:`적귀`,e:`fire`,hp:1.6,atk:1.3,sp:4.4,r:1.9,clip:`attack`},yeti:{n:`설인`,e:`yin`,hp:2.8,atk:1.6,sp:3.6,r:2.3,clip:`attack`},cyclops:{n:`외눈 거한`,e:`fist`,hp:2.6,atk:1.6,sp:3.4,r:2.2,clip:`attack`},dragon:{n:`새끼 이무기`,e:`venom`,hp:1.3,atk:1.2,sp:5.2,r:1.9,clip:`attack`,float:.9},assassin:{n:`살막 자객`,e:`venom`,hp:.95,atk:1.15,sp:5.6,r:1.8,clip:`stab`},bat:{n:`박쥐 요괴`,e:`yin`,hp:.7,atk:.9,sp:5.8,r:1.6,clip:`attack`,float:.8},panda:{n:`술 취한 곰`,e:`fist`,hp:2.4,atk:1.4,sp:3.6,r:2.1,clip:`attack`},raider:{n:`사막 마적`,e:`blade`,hp:1.05,atk:1.1,sp:5,r:2,clip:`sliceD`},cactus:{n:`선인장 요괴`,e:`venom`,hp:1.3,atk:1.1,sp:3.8,r:1.8,clip:`attack`},skull:{n:`모래 해골`,e:`fire`,hp:.8,atk:1.1,sp:5.2,r:1.6,clip:`attack`,float:.4},raptor:{n:`모래 비룡`,e:`fire`,hp:6.5,atk:2,sp:6,r:3,clip:`attack`,big:1},pirate:{n:`흑교 해적`,e:`blade`,hp:1.05,atk:1.1,sp:4.8,r:2,clip:`chop`},crab:{n:`집게 요괴`,e:`fist`,hp:1.5,atk:1.2,sp:4,r:1.8,clip:`attack`},alien:{n:`심해 물귀신`,e:`yin`,hp:1.4,atk:1.2,sp:4.2,r:1.9,clip:`attack`},kingcrab:{n:`바위 집게왕`,m:`crab`,e:`fist`,hp:8,atk:2.2,sp:4,r:2.6,clip:`attack`,big:1,s:2.4},terra:{n:`황릉 토용`,e:`fist`,hp:1.5,atk:1.2,sp:4,r:2.5,clip:`stab`},bloodcult:{n:`혈지 광신도`,e:`fire`,hp:1.1,atk:1.2,sp:5,r:2.3,clip:`sliceH`},warlord:{n:`마교 장수`,e:`yin`,hp:5,atk:1.7,sp:4.6,r:2.5,clip:`slam`,men:1,s:1.15},yahui:{n:`살막주 야희`,boss:1,e:`venom`,hp:290,atk:2.7,sp:6.4,r:2.6,clip:`stab`,s:1.22,moves:[`leap`,`orbs`,`leap`,`call`]},saran:{n:`사막여제 사란`,boss:1,e:`fire`,hp:330,atk:2.8,sp:5.2,r:2.8,clip:`spin`,s:1.28,moves:[`graves`,`fan`,`beam`,`call`]},heukgyo:{n:`해적 여왕 흑교`,boss:1,e:`blade`,hp:330,atk:2.8,sp:5.4,r:2.8,clip:`slash`,s:1.28,moves:[`fan`,`leap`,`graves`,`call`]},jinryeong:{n:`황릉의 여제 진령`,boss:1,e:`fist`,hp:360,atk:2.85,sp:4.8,r:3.2,clip:`spin`,s:1.32,moves:[`beam`,`graves`,`orbs`,`call`]},jeokryeon:{n:`혈마 적련`,boss:1,e:`fire`,hp:370,atk:2.9,sp:5.8,r:3.2,clip:`sliceH`,s:1.3,moves:[`orbs`,`fan`,`leap`,`graves`]},mukryeon:{n:`좌호법 묵련`,boss:1,e:`yin`,hp:420,atk:3,sp:5.8,r:3.1,clip:`slash`,s:1.3,moves:[`fan`,`beam`,`leap`,`call`]},jeokwol:{n:`흑건파 두목 적월`,boss:1,e:`fire`,hp:265,atk:2.7,sp:5.4,r:2.6,clip:`slash`,s:1.25,moves:[`fan`,`leap`,`call`]},baekgol:{n:`백골 부인`,boss:1,e:`yin`,hp:309,atk:2.7,sp:4.6,r:2.8,clip:`spin`,s:1.3,moves:[`orbs`,`graves`,`call`]},gumiho:{n:`구미호 아랑`,boss:1,e:`fire`,hp:354,atk:2.84,sp:6,r:2.8,clip:`sliceD`,s:1.25,moves:[`orbs`,`leap`,`fan`]},captain:{n:`시간 추적대장 강하나`,boss:1,e:`blade`,hp:398,atk:2.97,sp:5.6,r:3,clip:`spin`,s:1.25,moves:[`beam`,`leap`,`call`]},cheonma:{n:`천마신교 천마 설무연`,boss:1,e:`yin`,hp:575,atk:3.24,sp:5.8,r:3.2,clip:`slash`,s:1.35,moves:[`fan`,`orbs`,`graves`,`beam`,`leap`]}};a0.jincheonma={...a0.cheonma,n:`천마신교 진천마`,m:`cheonma`,e:`fire`,hp:640,atk:3.4,s:1.55};var o0={town:{n:`버들골`,sub:`강호에서 가장 가난한 마을`,lv:0,R:34,safe:1,theme:`town`},camp:{n:`흑건파 산채`,sub:`마을을 뜯어먹는 도적 떼`,lv:1,R:62,theme:`autumn`,foes:[`bandit`,`thug`],boss:`jeokwol`},grave:{n:`버려진 사당`,sub:`죽은 자가 밥을 찾는 곳`,lv:5,R:62,theme:`grave`,foes:[`skeleton`,`jiangshi`,`ghost`,`skelwar`],boss:`baekgol`},forest:{n:`여우 고개`,sub:`길손을 홀리는 요괴의 숲`,lv:10,R:64,theme:`forest`,foes:[`spider`,`wolf`,`dokkaebi`,`fox`,`treant`],boss:`gumiho`},rift:{n:`시간의 틈`,sub:`천마가 찢은 하늘 아래`,lv:15,R:62,theme:`rift`,foes:[`agent`,`soldier`,`scifi`,`trex`],boss:`captain`},peak:{n:`천마봉`,sub:`눈 덮인 천마신교의 본산`,lv:20,R:64,theme:`snow`,foes:[`cultist`,`demon`,`yeti`,`cyclops`,`dragon`],boss:`cheonma`},bamboo:{n:`청죽림`,sub:`발소리가 먼저 죽는 대숲`,lv:5,R:62,theme:`bamboo`,foes:[`assassin`,`bat`,`panda`],boss:`yahui`},desert:{n:`타클라 사막`,sub:`해가 지지 않는 모래바다`,lv:10,R:66,theme:`desert`,foes:[`raider`,`cactus`,`skull`,`raptor`],boss:`saran`},coast:{n:`귀신 항구`,sub:`물 빠진 바다의 해적 소굴`,lv:10,R:62,theme:`coast`,foes:[`pirate`,`crab`,`alien`,`kingcrab`],boss:`heukgyo`},tomb:{n:`황릉`,sub:`천 년 묵은 여제의 무덤`,lv:15,R:60,theme:`tomb`,foes:[`terra`,`skeleton`,`bat`,`skelwar`],boss:`jinryeong`},marsh:{n:`혈지`,sub:`피가 고여 늪이 된 땅`,lv:15,R:62,theme:`marsh`,foes:[`bloodcult`,`spider`,`demon`,`treant`],boss:`jeokryeon`},war:{n:`낙양벌 전장`,sub:`정파 연합과 천마신교가 맞붙은 벌판`,lv:19,R:70,theme:`war`,war:1,foes:[`cultist`,`bloodcult`,`assassin`,`cyclops`],boss:`mukryeon`}},s0=[`camp`,`bamboo`,`grave`,`forest`,`desert`,`coast`,`tomb`,`marsh`,`rift`,`war`,`peak`],c0={master:{n:`취노`,t:`술 취한 늙은 거지`,m:`master`,x:0,z:-5.5,yaw:0},smith:{n:`단야`,t:`대장장이`,m:`smith`,x:-11.5,z:-3,yaw:1.1,shop:`smith`},healer:{n:`서하`,t:`약방 주인`,m:`healer`,x:11.5,z:-3,yaw:-1.1,shop:`healer`},inn:{n:`홍련`,t:`객잔 주인`,m:`inn`,x:8.5,z:-11.5,yaw:-.5,shop:`inn`},granny:{n:`옥분`,t:`마을 어른`,m:`granny`,x:-7.5,z:-12,yaw:.6},merchant:{n:`묘월`,t:`신비상인`,m:`merchant`,x:6.8,z:11.5,yaw:-2.2,shop:`merchant`}},l0={book:[`바위틈에 낀 낡은 비급`,`벼락 맞은 나무 속 석함`,`누군가 베고 자던 책`],pill:[`이끼 덮인 약탕관`,`두루미가 품던 단약`,`신선이 두고 간 도시락`],gear:[`해골이 끌어안은 궤짝`,`거꾸로 꽂힌 채 녹슬지 않은 무기`,`폭포 뒤의 보물함`]},u0=[1,1,1,1,1,1,.9,.8,.7,.6,.5,.42,.34,.27,.2],d0=e=>1+.1*Math.min(e,9)+.2*Math.max(0,e-9),f0=e=>e.up>=15?0:Math.min(1,u0[e.up]+(e.luck||0)*.1),p0=e=>e.up<5?0:e.up-4,m0=e=>Math.round((14+e.lv*7)*(1+e.up*.75)*(1+e.q*.3)*(e.up>8?1.6:1));function h0(e,t,n){if(!t||t.up>=15)return null;let r=m0(t),i=p0(t);return e.gold<r||e.stones<i?null:(e.gold-=r,e.stones-=i,n()<f0(t)?(t.up++,t.luck=0,e.calc(),`ok`):(t.luck=(t.luck||0)+1,`fail`))}var g0=e=>200+e.up*120;function _0(e,t,n){if(!t||!n||t.slot!==n.slot||t.up-1<=n.up)return!1;let r=g0(t);return e.gold<r?!1:(e.gold-=r,n.up=t.up-1,t.up=0,e.calc(),!0)}var v0={ruby:{n:`적혈석`,c:0xff4a4a,w:[`공격력`,`atk`,.05],a:[`최대 체력`,`hp`,.05]},dia:{n:`살성석`,c:0xf4f8ff,w:[`치명타 확률`,`crit`,.03],a:[`회피`,`dodge`,.02]},ame:{n:`파천석`,c:0xb06aff,w:[`치명타 피해`,`critd`,.12],a:[`최대 내공`,`mp`,.08]},eme:{n:`만독석`,c:6283322,w:[`독 (1초마다 공격력의)`,`poison`,.2],a:[`체력 재생`,`regen`,.003]},gar:{n:`염화석`,c:0xff7a2a,w:[`화염 (1초마다 공격력의)`,`burn`,.2],a:[`가시 (맞으면 공격력의)`,`thorns`,.6]},sap:{n:`빙정석`,c:6998271,w:[`빙결 확률`,`freeze`,.025],a:[`방어력`,`def`,.08]},top:{n:`뇌전석`,c:0xffe04a,w:[`벼락 확률`,`bolt`,.05],a:[`이동 속도`,`move`,.03]},blood:{n:`혈월석`,c:0xc81a4a,w:[`흡혈`,`leech`,.006],a:[`피해 감소`,`guard`,.02]}},y0=Object.keys(v0),b0=(e,t,n)=>v0[e][n===`weapon`?`w`:`a`][2]*(1+(t-1)*.7),x0=e=>{let[t,n]=e.split(`:`);return`${n}급 ${v0[t].n}`},S0=(e,t,n=1)=>{e.gems[t]=(e.gems[t]||0)+n,e.gems[t]<=0&&delete e.gems[t]},C0=(e,t)=>y0[Math.floor(e()*y0.length)]+`:`+(1+ +(e()<t/60)+ +(e()<t/200));function w0(e,t,n){return!t||!e.gems[n]||t.gems.length>=t.sock?!1:(S0(e,n,-1),t.gems.push(n),e.calc(),!0)}function T0(e,t){let[n,r]=t.split(`:`);if((e.gems[t]||0)<3||+r>=6)return null;S0(e,t,-3);let i=`${n}:${+r+1}`;return S0(e,i),i}function E0(e){let t=0,n=!0;for(;n;){n=!1;for(let r of Object.keys(e.gems))T0(e,r)&&(t++,n=!0)}return t}var ev=e=>800*(e.sock+1)**2,tv={weapon:3,armor:3,helm:2,boots:2,neck:1,ring:1};function nv(e,t){if(!t||t.sock>=tv[t.slot])return!1;let n=ev(t);return e.gold<n?!1:(e.gold-=n,t.sock++,!0)}function rv(e,t,n=0){let r=e.hero,i=e.rng,a=Math.max(1,r.lv),o=[],s=e=>Math.round(e*(1-n)),c=e=>e[Math.floor(i()*e.length)],l=e.sectSkills(),u=Object.keys(y1).filter(e=>(r.skills[e]||0)<10&&(r.skills[e]||!y1[e].sect)),d=l.filter(e=>r.skills[e]&&r.skills[e]<10),f=new Set,p=e=>{e&&!f.has(e)&&(f.add(e),o.push({k:`book`,id:e,c:s(1200+(r.skills[e]||0)*900)}))};p(c(d)),p(c(u)),p(i()<.35?c(Object.keys(y1).filter(e=>y1[e].sect&&y1[e].tier<3&&!l.includes(e))):c(u));let m=(e,n)=>{let r=t(a,i,{slot:e,min:2,luck:.16,...n});o.push({k:`gear`,item:r,c:s((160+a*60)*(1+r.q*1.1))})};m(`weapon`,{type:e.weapon}),m(`weapon`,{type:c(Object.keys(C1))}),m(`armor`),m(c([`helm`,`boots`])),m(`neck`),m(`ring`);let h=i0.slice().sort(()=>i()-.5);for(let t of h.slice(0,3))o.push({k:`pill`,id:t.id,c:s(700+(e.fates.pills||0)*260)});for(let e=0;e<3;e++){let e=C0(i,a+12);o.push({k:`gem`,id:e,c:s(500*2.4**(e.split(`:`)[1]-1))})}return o.push({k:`stone`,n:5,c:s(900)}),o}function iv(e,t){let n=e.hero;return!t||t.sold||n.gold<t.c?!1:(n.gold-=t.c,t.sold=1,t.k===`book`?n.learn(t.id):t.k===`gear`?n.loot(t.item,!0):t.k===`pill`?(e.fates.pills=(e.fates.pills||0)+1,n.drink(i0.find(e=>e.id===t.id),e.rng)):t.k===`gem`?S0(n,t.id):n.stones+=t.n,!0)}var av=e=>Math.round(22*e**1.62+18*e),ov=e=>{let t=0;return _1.forEach(([n],r)=>{e>=n&&(t=r)}),t},sv=(e,t)=>e[Math.min(e.length-1,Math.floor(t()*e.length))],cv=1;function lv(e,t,{slot:n,min:r=0,luck:i=0,type:a,like:o}={}){n??=sv([`weapon`,`weapon`,`armor`,`armor`,`helm`,`boots`,`neck`,`ring`],t);let s=t()+i,c=Math.max(r,s>1.18?4:s>.965?3:s>.83?2:+(s>.5)),l=(1+e*.42)*(1+c*.17),u=Math.min(5,c+ +(e>14)),d={id:cv++,slot:n,q:c,lv:e,up:0,aff:{},sock:Math.min(n===`weapon`||n===`armor`?3:n===`helm`||n===`boots`?2:1,Math.max(0,c-1)+ +(t()<.4)),gems:[]};n===`weapon`?(d.type=a??(o&&t()<.6?o:sv(Object.keys(C1).slice(+(c>1)),t)),d.name=C1[d.type].n,d.atk=+(3.6*l*C1[d.type].atk).toFixed(1)):n===`armor`?(d.name=w1[u],d.hp=Math.round(16*l),d.def=+(1.6*l).toFixed(1)):n===`helm`?(d.name=e0[u],d.hp=Math.round(7*l),d.def=+(.7*l).toFixed(1)):n===`boots`?(d.name=t0[u],d.hp=Math.round(5*l),d.def=+(.8*l).toFixed(1)):n===`neck`?(d.name=sv(T1,t),d.hp=Math.round(8*l),d.mp=Math.round(4*(1+c))):(d.name=sv(E1,t),d.atk=+(1.3*l).toFixed(1));let f=Object.keys(r0);for(let e=0;e<c;e++){let e=sv(f,t),[,n,r]=r0[e];d.aff[e]=(d.aff[e]||0)+Math.round(n+(r-n)*t())}return d}var uv=e=>`${S1[e.q][0]} ${e.name}${e.up?` +`+e.up:``}`,dv=e=>((e.atk||0)*4+(e.hp||0)*.55+(e.def||0)*3+(e.mp||0)*.5)*d0(e.up)+Object.values(e.aff).reduce((e,t)=>e+t,0)*.35*(1+e.lv*.1),fv=e=>Math.round((6+e.lv*3)*(1+e.q*1.3)),pv=class e{constructor(e=`gaebang`){this.sect=e,this.lv=1,this.xp=0,this.gold=0,this.gear={},this.bag=[],this.skills={},this.slots=[],this.perm={atk:0,hp:0,mp:0,haste:0,move:0},this.potions=3,this.recipes=0,this.kills=0,this.stones=0,this.gems={},this.keep=0,this.buffs=[],this.calc(),this.hp=this.maxHp,this.mp=this.maxMp}sum(e){let t=0;for(let n of Object.values(this.gear))t+=(n[e]||0)*d0(n.up);return t}bonus(){let e={},t=(t,n)=>{e[t]=(e[t]||0)+n};for(let e of Object.values(this.gear)){for(let n in e.aff)t(n,e.aff[n]/100*(n===`leech`?.25:1));for(let n of e.gems||[]){let[r,i]=n.split(`:`);t(v0[r][e.slot===`weapon`?`w`:`a`][1],b0(r,+i,e.slot))}}for(let e of[a1[this.sect].pas[2],...this.buffs])for(let n in e)t(n,e[n]);return e}aff(e){return this.B[e]||0}calc(){let e=this.B=this.bonus(),t=t=>e[t]||0,n=ov(this.lv),r=C1[this.gear.weapon?.type]??{spd:1.05,reach:2.6,e:`fist`},i=a1[this.sect];return this.realm=n,this.own=this.gear.weapon?.type===i.w,this.atk=(7+this.lv*2.3+this.sum(`atk`))*(1+this.perm.atk+this.recipes*.006+t(`atk`))*(1+n*.05)*(this.own?1.1:1),this.maxHp=Math.round((95+this.lv*16+this.sum(`hp`))*(1+this.perm.hp+t(`hp`))),this.maxMp=Math.round((60+this.lv*3+this.sum(`mp`))*(1+this.perm.mp+t(`mp`))),this.def=(this.sum(`def`)+this.lv*.6)*(1+t(`def`)),this.reach=r.reach*(1+t(`area`))*(1+n*.03),this.area=1+t(`area`)+n*.04,this.haste=r.spd*(1+t(`haste`)+this.perm.haste),this.move=6.6*Math.min(1.7,1+t(`move`)+this.perm.move),this.crit=.08+t(`crit`),this.critd=2+t(`critd`),this.leech=Math.min(.12,t(`leech`)),this.mpr=(4.5+this.lv*.22)*(1+t(`mpr`)+this.perm.mp),this.elem=this.own?i.e:r.e,this.col=this.own?i.col:null,this.hp=Math.min(this.hp??1e9,this.maxHp),this.mp=Math.min(this.mp??1e9,this.maxMp),this.power=Math.round(this.atk*6*(1+this.crit*(this.critd-1))*this.haste+this.maxHp*.6+this.def*5+Object.values(this.skills).reduce((e,t)=>e+t*12,0)),this}gain(e){if(this.lv>=99)return 0;this.xp+=e;let t=0;for(;this.lv<99&&this.xp>=av(this.lv);)this.xp-=av(this.lv),this.lv++,t++;return t&&(this.calc(),this.hp=this.maxHp,this.mp=this.maxMp),t}wear(e){let t=this.gear[e.slot];if(t?.gems?.length)for(let n of t.gems.splice(0))e.gems.length<e.sock?e.gems.push(n):S0(this,n);return this.gear[e.slot]=e,this.calc(),t}loot(e,t=!1){let n=this.gear[e.slot];if(!n||dv(e)>dv(n)){let n=this.wear(e);return n&&this.stash(n,t),`equip`}return this.stash(e,t)}stash(e,t){if(!t&&!e.lock&&e.q<this.keep)return this.gold+=fv(e),`sold`;if(this.bag.push(e),this.bag.length>60){let t=this.bag.filter(e=>!e.lock).sort((e,t)=>dv(t)-dv(e)).pop()??e;this.bag.splice(this.bag.indexOf(t),1);for(let e of t.gems||[])S0(this,e);this.gold+=fv(t)}return`bag`}equip(e){let t=this.bag.findIndex(t=>t.id===e);if(t<0)return;let[n]=this.bag.splice(t,1),r=this.wear(n);r&&this.bag.push(r)}sell(e){let t=this.bag.findIndex(t=>t.id===e);if(t<0||this.bag[t].lock)return 0;let[n]=this.bag.splice(t,1),r=fv(n);for(let e of n.gems||[])S0(this,e);return this.gold+=r,r}upgrade(e,t=Math.random){return h0(this,this.gear[e],t)===`ok`}learn(e){this.skills[e]?this.skills[e]=Math.min(10,this.skills[e]+1):(this.skills[e]=1,this.slots.length<12&&this.slots.push(e)),this.calc()}drink(e,t){let n=e.f;if(!n){let e=t();n=e<.12?{hp:-.05}:e<.4?{hp:.2}:e<.7?{atk:.13}:{atk:.08,hp:.08,mp:.08}}for(let e in n)this.perm[e]+=n[e];return this.calc(),this.hp=this.maxHp,this.mp=this.maxMp,n}offer(e,t,n){if(e===`book`)return Object.keys(y1).filter(e=>(this.skills[e]||0)<10&&(this.skills[e]||!y1[e].sect)).map(e=>[e,+!!this.skills[e]+(t()-.5)*1.7-(y1[e].sect?.35:0)]).sort((e,t)=>e[1]-t[1]).slice(0,3).map(([t])=>({kind:e,id:t}));if(e===`pill`){let n=i0.slice(),r=[];for(;r.length<3;)r.push({kind:e,id:n.splice(Math.floor(t()*n.length),1)[0].id});return r}return[`weapon`,t()<.5?`armor`:t()<.5?`helm`:`boots`,t()<.5?`neck`:`ring`].map(r=>({kind:e,item:lv(n+2,t,{slot:r,min:2,luck:.12,like:a1[this.sect].w})}))}save(){let{sect:e,lv:t,xp:n,gold:r,gear:i,bag:a,skills:o,slots:s,perm:c,potions:l,recipes:u,kills:d,stones:f,gems:p,keep:m}=this;return{sect:e,lv:t,xp:n,gold:r,gear:i,bag:a,skills:o,slots:s,perm:c,potions:l,recipes:u,kills:d,stones:f,gems:p,keep:m}}static load(t){let n=new e(t.sect);Object.assign(n,t);for(let e of[...n.bag,...Object.values(n.gear)])cv=Math.max(cv,e.id+1),e.gems??=[],e.sock??=Math.max(0,e.q-1);for(let e in n.skills)n.slots.length<12&&!n.slots.includes(e)&&n.slots.push(e);return n.hp=n.mp=void 0,n.calc(),n.hp=n.maxHp,n.mp=n.maxMp,n}},mv={hwasan:`
1: 꽃이 피지 않는 산
## 씨앗을 먹는 그림자
# 꽃 진 자리
T granny|옥분의 화분 들여다보기
granny: 네가 맡긴 꽃눈 말이다. 피었는데, 밤새 꽃잎만 누가 먹고 갔어.
me: 벌레가 아닙니다. 이빨 자국이 사람 것이에요.
K camp|산채에 숨은 꽃도둑 쫓기
G camp|씹다 뱉은 꽃잎 모으기|씹힌 꽃잎
B camp|두목 적월과 꽃도둑 이야기하기
jeokwol: 이번엔 나 아니야! 부하 셋이 꽃을 먹고 사흘째 배가 고프다고 운다고!
>me: 먹을수록 배가 고파지는 꽃이라. 설무연 님에게서 빠져나온 것이 있군요.
# 빈 가지를 세는 사람
T master|취노에게 천마의 병 묻기
master: 배고픔이 삼십 년을 묵으면 주인보다 커진다. 주인이 밥을 먹으니 집을 나온 게야.
me: 집 나온 배고픔이라니, 그것도 거두어야 합니까?
K bamboo|대숲에 번진 굶주림 베기
C bamboo|매화검으로 연참 잇기
B bamboo|살막주 야희의 눈 뜨게 하기
yahui: 표적이 전부 먹을 것으로 보여. 나 좀 말려 줘, 매화검수.
me: 아픈 데를 베겠습니다. 숨은 참으세요.
# 화산으로 가는 수레
T inn|홍련에게 묘목 얻기
inn: 매화 묘목 백 그루? 술독 백 개는 봤어도 그건 처음 받아 보네.
me: 꽃을 먹는 것이 있다면, 먹고도 남을 만큼 심겠습니다.
K forest|여우 고개 길 열기
E forest|매화 묘목 실어 나르기|묘목 수레
B forest|묘목을 노리는 고목 위의 아랑 달래기
gumiho: 이 늙은 나무가 배고프다고 뿌리를 뽑고 걸어 다닌다. 묘목이라도 먹여야 자겠다는데, 어쩔래?
me: 물부터 주시지요. 나무는 원래 물을 먹습니다.
# 연화봉의 비무
T smith|단야에게 이은 검 받기
smith: 부러진 자리에 금을 넣어 이었어. 흉터가 제일 예쁘게 됐지.
me: 스승님이 보시면 웃으시겠습니다. 스승님은 늘 흉터를 자랑하셨거든요.
K grave|사당 뜰의 원귀 잠재우기
F grave|묻힌 매화비급 찾기
B grave:s_mudang|무당 유청하와 검 맞추기
s_mudang: 화산의 검은 화려하다 들었습니다. 원을 뚫을 수 있는지 봅시다.
>s_mudang: 뚫렸군요. 꽃잎 한 장이 들어올 틈은 막을 수가 없네요.
# 두 번째 겨울
T healer|서하에게 언 뿌리 보이기
healer: 뿌리가 살아 있어요. 다만 봄이 온 걸 모르고 있어요. 누가 겨울을 계속 들려주고 있네요.
me: 들려준다고요? 그럼 소리를 끊으면 되겠군요.
K rift|겨울을 퍼뜨리는 틈 막기
H rift|눈보라 부르는 자 잡기|눈보라 술사
B rift|추적대장 강하나와 겨울 되돌리기
captain: 이 겨울은 서른 해 전 것이다. 누군가 그날을 계속 틀어 놓고 있다.
>me: 그날은 이미 밥으로 갚았습니다. 이제 꺼 주세요.
# 꽃을 문 그림자
T master|취노에게 씨앗 하나 받기
master: 씨앗은 먹으면 한 입, 심으면 천 입이다. 그놈은 그걸 몰라.
K peak|천마봉 기슭 뒤지기
D peak|눈밭의 첫 매화 지키기|눈 속의 첫 매화
B peak:mukryeon|그림자에 물린 묵련 깨우기
mukryeon: 교주께서 내려놓은 것이... 내게 들어왔다. 배가, 배가 고프다.
me: 꽃을 드시면 안 됩니다. 대신 향기를 맡으세요. 그건 줄지 않아요.
>mukryeon: ...겨울 냄새가 아니군. 고맙다, 화산.
## 사저들의 겨울
# 돌아온 이름표
T inn|홍련에게 낯선 손님 이야기 듣기
inn: 어젯밤에 화산 옷을 입은 여자 일곱이 왔어. 밥을 일곱 그릇 시키고 한 숟갈도 안 떴지.
me: 일곱이요? 스무 해 전 천마에게 간 사저들이 일곱이었습니다.
K desert|모래 위 발자국 따르기
G desert|사저들의 이름표 찾기|매화 이름표
B desert|사막여제 사란에게 발자국 묻기
saran: 그 일곱은 그림자가 없더구나. 내 사막에서 그늘 없는 자는 처음 봤다.
# 첫째 사저의 편지
T granny|옥분과 옛 편지 읽기
granny: 글씨가 곱구나. '서린이는 아직 어리니 검 대신 꽃을 쥐여 주세요.' 이게 너냐?
me: ...저는 버려진 줄 알았습니다. 저만 두고 가셨다고요.
K coast|편지를 부친 항구로 가기
D coast|편지 상자 지키기|바랜 편지 상자
B coast|해적 여왕 흑교에게 뱃일지 받기
heukgyo: 스무 해 전 일곱 여자가 탔지. 뱃삯 대신 매화 한 가지를 두고 갔어. 아직도 안 시들었다.
# 검무를 추는 무덤
T merchant|묘월에게 검보 조각 사기
merchant: 일곱 명이 추는 검무래. 한 명이 비면 완성이 안 된다던데, 값은 깎아 줄게.
me: 여덟 번째 자리가 그려져 있네요. 발자국이... 아이 크기입니다.
K tomb|황릉 깊은 곳으로 내려가기
C tomb|칠매검진 익히기
B tomb|황릉의 여제 진령 앞에서 검무 추기
jinryeong: 짐의 침소에서 일곱이 춤을 춘다. 시끄러워 잠을 못 자니 네가 데려가라.
# 사저를 베는 법
T master|취노에게 못 베겠다고 말하기
master: 벨 필요 없다. 불러라. 이름을 불린 귀신은 귀신 노릇을 못 하는 법이다.
K marsh|혈지의 허깨비 헤치기
H marsh|사저의 탈을 쓴 허깨비 벗기기|거짓 사저
B marsh:s_jeomchang|홀린 점창 양예린 깨우기
s_jeomchang: 해다! 해가 일곱 개나 있어! 전부 쏴 버리겠습니다!
me: 양 소저, 그건 해가 아니라 제 사저들입니다!
>s_jeomchang: 어, 정말이네요. 죄송합니다! 너무 환하게 웃으셔서!
# 일곱 그릇의 밥
T inn|홍련에게 밥상 부탁하기
inn: 이번엔 다 먹더라. 숟가락이 저절로 움직이는 건 좀 무서웠지만.
me: 사저들이 웃으셨어요. 국이 짜대요.
K grave|저승길을 막는 자 치우기
E grave|사저들의 혼등 배웅하기|일곱 혼등
B grave|백골 부인에게 길 부탁하기
baekgol: 저쪽도 요즘은 밥이 나온대. 나도 언젠가 가 보려고.
# 여덟 번째 발자국
T smith|단야에게 검집 받기
smith: 검집 안쪽에 이름 일곱을 새겼어. 자리 하나 비워 뒀는데, 네 이름은 네가 새겨.
me: 아직은 비워 두겠습니다. 갈 때가 아니니까요.
W 2|매화 깃발 다시 세우기
C war|여덟 사람 몫으로 싸우기
B war:s_haenam|파도 앞에서 검진 완성하기
s_haenam: 언니 혼자인데 검이 여덟 개로 보여요! 재밌다! 한 판 더!
>me: 저도 보였습니다. 바로 옆에, 일곱 분이.
## 꽃잎 재판
# 화산을 고발합니다
T merchant|묘월에게 소환장 받기
merchant: 정파 연합이 너를 부른대. 죄목은 천마를 베지 않은 죄. 우표값은 네가 내.
me: 밥을 드린 죄라면 인정하겠습니다.
K bamboo|길목의 자객 물리치기
F bamboo|숨은 증거 찾기
B bamboo:s_cheongseong|청성 은소소의 소환 받아들이기
s_cheongseong: 산 채로 데려오라는 의뢰야. 그러니까 조금만 다쳐.
>s_cheongseong: 의뢰 취소. 네가 나보다 약속을 잘 지키게 생겼어.
# 첫 번째 증인
T healer|서하에게 증언 부탁하기
healer: 천마가 밥을 먹고 처음 한 말이 뭔지 알아요? '미안하다'였어요. 제가 들었어요.
K camp|증인을 노리는 자 막기
E camp|증인 태우고 가기|증인의 가마
B camp|두목 적월도 증언대에 세우기
jeokwol: 나도 증인 할래! 나는 나쁜 놈 전문가잖아. 그 여자는 이제 나쁜 놈 냄새가 안 나.
# 거짓 매화
T granny|옥분에게 가짜 꽃 보이기
granny: 이건 종이꽃이구나. 누가 화산 꽃이라며 시장에서 독을 발라 팔더라.
me: 저희 꽃으로 사람을 해치다니. 이건 재판보다 급합니다.
K forest|독꽃 파는 무리 쫓기
G forest|독 바른 종이꽃 거두기|독 바른 종이꽃
B forest|구미호 아랑과 진짜 꽃 가리기
gumiho: 진짜는 지더구나. 가짜는 천 년이 가도 안 져. 그래서 재미없지.
# 스승의 죄
T master|취노에게 옛 재판 듣기
master: 스무 해 전에도 재판이 있었다. 굶은 아이를 내쫓자고 손 든 사람 중에 네 스승도 있었지.
me: ...그 아이가 설무연 님이었군요. 저는 누구를 변호해야 합니까.
master: 둘 다다. 사람은 원래 둘 다인 게야.
K rift|그날의 틈으로 들어가기
D rift|재판 기록 지키기|낡은 재판 기록
B rift:s_sorim|소림 혜원과 옳고 그름 다투기
s_sorim: 살생을 안 한 게 죄라면 저도 죄인이에요! 아, 만두 드실래요?
# 꽃잎으로 쓴 판결
T smith|단야에게 무딘 검 부탁하기
smith: 재판장에 날 없는 검을 들고 간다고? 너답네.
me: 벨 것이 없는 곳이니까요.
K tomb|재판장 가는 길 뚫기
H tomb|재판을 사려는 자 잡기|매수꾼
B tomb:s_jongnam|종남 진소월의 셈 받아 내기
s_jongnam: 천마를 살린 값, 살리지 않았을 때의 값. 두 장부를 다 가져왔습니다. 싸워서 이긴 쪽을 읽죠.
>s_jongnam: 살린 쪽이 훨씬 쌉니다. 이의 있으신 분?
# 배심원 만 명
nar: 판결 날, 재판장에 온 사람은 문파 어른 열둘이 아니라 밥을 얻어먹은 백성 만 명이었다.
T master|취노에게 손 들어 달라 하기
master: 나는 원고 쪽도 피고 쪽도 아니다. 밥 쪽이지.
D war|만 명의 밥솥 지키기|만 명의 밥솥
C war|밥때를 노린 마교 잔당 베기
B war:jinryeong|판결에 불복한 여제와 겨루기
jinryeong: 짐이 만든 법에는 용서가 없었다. 그래서 나라가 짐과 함께 묻혔지.
>jinryeong: 무죄. 짐이 천 년 만에 내린 판결이다.
## 천 그루의 봄
# 꽃 없는 봄
T granny|옥분과 밭에 나가 보기
granny: 이상하구나. 날은 따뜻한데 씨가 하나도 안 텄어. 땅이 배가 고프대.
me: 이제 꽃이 아니라 땅을 먹기 시작했군요.
K desert|말라 가는 땅의 요괴 베기
G desert|싹 튼 씨앗 구하기|싹 튼 씨앗
B desert|사막여제 사란에게 물 빌리기
saran: 사막이 물을 빌려주는 날이 오다니. 이자는 꽃 한 송이로 받겠다.
# 마른 샘의 주인
T healer|서하에게 땅의 맥 듣기
healer: 땅의 맥이 한곳으로 빨려 가요. 천마봉이에요. 그런데 설무연 님은 거기 안 계세요.
me: 그럼 천마봉에 앉아 있는 것은 누구입니까.
K marsh|핏빛 샘 틀어막기
F marsh|샘 밑의 기연 찾기
B marsh|혈마 적련과 샘 되살리기
jeokryeon: 심장을 나눠 준 게 누군지 이제 알겠어. 그건 그 아이가 아니라, 그 아이의 배고픔이었어.
# 빈 의자의 천마
T inn|홍련에게 설무연 찾아 달라 하기|hero:cheonma
cheonma: 찾을 것 없다. 여기서 국수를 먹고 있었다. ...왜 다들 그런 얼굴로 보나.
me: 천마봉에 당신이 앉아 있답니다.
cheonma: 내가 두고 온 것이다. 삼십 년 먹여 키운 놈이지. 함께 가겠다.
K coast|바다까지 뻗은 그림자 끊기
D coast|피난민의 배 지키기|피난민의 배
B coast:gumiho|그림자를 삼킨 아랑 토하게 하기
gumiho: 간 대신 그림자를 먹었더니 속이 비어. 나 좀 흔들어 줘. 세게.
# 천 그루를 심는 전쟁
T smith|단야에게 삽 천 자루 받기
smith: 검은 한 자루면 되는데 삽은 천 자루라니. 내 평생 제일 큰 주문이야.
W 3|거점마다 매화 심기
nar: 정파도 마교도 삽을 들었다. 낙양벌에 묘목 천 그루가 줄지어 섰다.
E war|마지막 묘목 나르기|천 번째 묘목
B war:mukryeon|묵련과 마지막 연습하기
mukryeon: 진짜 교주를 지키려면 가짜를 베어야 한다. 네 검이 충분한지 보겠다.
# 천마봉의 두 사람
T master|취노에게 주먹밥 두 개 받기
master: 하나는 무연이 것, 하나는 그놈 것이다. 배고픔도 제 몫은 있어야지.
K peak|천마봉 오르기
H peak|진천마의 문지기 넘기|굶은 문지기
C peak|눈보라 속에서 버티기
cheonma: 저 위에 앉은 얼굴이 내 얼굴이라니. 저렇게 외로워 보였나.
me: 네. 그래서 다들 못 떠났던 겁니다.
# 삼키지 않는 봄
F peak|눈 속에 남은 사저들의 선물 찾기
K peak|마지막 계단 쓸기
B peak:jincheonma|진천마를 꽃으로 재우기
cheonma: 나는 저 아이가 버린 배고픔이다. 화산의 봄도, 네 사저도, 다 내가 먹었다. 아직 모자라다.
me: 알고 있습니다. 그래서 천 그루를 심고 왔습니다. 드세요. 드셔도, 또 핍니다.
>nar: 진천마가 천 그루의 꽃을 삼켰다. 천한 번째 꽃이 피었다. 처음으로, 남았다.
>cheonma: ...남기는 건, 이런 기분이군.
>me: 배부르다는 뜻입니다. 이제 쉬세요. 봄은 제가 지키겠습니다.
>nar: 백서린은 검집의 빈자리에 이름을 새겼다. 자기 이름이 아니라, '다음 봄'이라고.
`,mudang:`
1: 두 쪽 난 태극패
## 거울 속의 셋째
# 세 개가 된 그림자
T healer|서하에게 그림자 보이기
healer: 청하 씨, 그림자가 두 개예요. 하나는 언니 묵련 님 쪽으로 기울었는데, 다른 하나는 어디로 가죠?
me: 저희는 쌍둥이입니다. 셋째는 없습니다.
K grave|그림자가 가리키는 사당 가기
F grave|돌탑 밑의 기연 찾기
B grave|백골 부인에게 셋째 묻기
baekgol: 무덤이 또 하나 있어. 이름 자리가 비었는데, 네 언니가 매년 꽃을 놓더라.
# 언니의 거스름돈
T inn|홍련에게 언니의 외상 묻기
inn: 네 언니가 딱 한 번 셈을 틀렸어. 두 사람 밥값인데 세 사람 치를 냈지.
me: 언니는 틀리지 않습니다. 셋이 먹은 겁니다.
K camp|옛 산채 창고 조사하기
G camp|아이 옷 조각 모으기|작은 옷 조각
B camp|두목 적월에게 옛일 캐묻기
jeokwol: 우리 엄마 때 일이야. 아기 셋이 든 바구니가 산채 앞에 있었대. 엄마는 둘만 안고 산을 내려갔어.
>me: 두 팔이니까요. 두 명밖에 못 안았던 겁니다.
# 묵련의 고백
T master|취노 앞에서 언니 만나기|hero:mukryeon
mukryeon: 셋째는 내가 업고 있었다. 다섯 살이었지. 강을 건너다 놓쳤다. 말할 수 없었다.
me: 언니. 저도 다섯 살이었습니다. 왜 혼자 스무 해를 셌습니까.
K coast|강물이 닿은 바다 뒤지기
D coast|표류물 창고 지키기|표류물 창고
B coast|해적 여왕 흑교에게 옛 표류자 묻기
heukgyo: 스무 해 전에 바구니 하나를 건졌지. 살아 있었다. 눈을 뜨더니 배고프다더군. 천마가 데려갔다.
# 거울의 방
T merchant|묘월에게 깨지지 않는 거울 사기
merchant: 이 거울은 셋이 봐야 하나로 보인대. 둘이 보면 금이 가고.
me: 그럼 지금은 금이 가겠군요. 상관없습니다.
K rift|거울 조각이 떠다니는 틈 지나기
C rift|거울상보다 빠르게 치기
B rift:s_mudang|거울에서 나온 자신과 겨루기
nar: 거울에서 걸어 나온 것은 유청하의 얼굴이었다. 다만 웃는 법을 몰랐다.
me: 당신이 셋째입니까, 아니면 제 두려움입니까.
>nar: 거울이 깨지고, 얼굴 하나가 천마봉 쪽으로 달아났다.
# 이름을 지어 주는 밤
T granny|옥분과 이름 짓기
granny: 흰 패, 검은 패. 그럼 가운데 선은 무슨 색이냐?
me: 아무 색도 아닙니다. 그래서 아무도 못 봤던 거군요. 그 애 이름은 '선'으로 하겠습니다.
K forest|이름을 새긴 등불 걸기
E forest|이름 등불 나르기|이름 등불 수레
B forest|구미호 아랑에게 등불 맡기기
gumiho: 이름 없는 아이의 등불이라. 여우는 길 잃은 것을 안 홀린다. 이건 지켜 주마.
# 천마심의 그릇
T master|취노에게 천마심 듣기
master: 무연이가 내려놓은 배고픔은 새 그릇을 찾고 있다. 비어 있는 아이가 제일 좋겠지.
mukryeon: 선이가... 그 그릇이라고?
K peak|천마봉의 빈 방 찾기
H peak|아이를 가둔 간수 잡기|천마심의 간수
B peak:jinryeong|문을 지키는 여제 설득하기
jinryeong: 이 아이는 짐의 무덤처럼 비었다. 문을 열면 무엇이 나올지 짐도 모른다.
>nar: 문 안에는 거울 하나, 빈 밥그릇 하나, 그리고 셋이 손잡은 그림이 있었다.
## 부드러움을 배우는 칼
# 선이의 첫 검
T smith|단야에게 짧은 검 부탁하기
smith: 다섯 살짜리 손에 맞는 검? 네 동생은 이제 스물다섯일 텐데.
me: 다섯 살에 멈춘 아이입니다. 거기서부터 다시 자라게 하고 싶습니다.
K bamboo|대숲에서 선의 흔적 찾기
G bamboo|버려진 나무 검 줍기|나무 검
B bamboo|살막주 야희에게 선의 솜씨 듣기
yahui: 그 애? 검이 물 같더라. 막으면 돌아가고, 잡으면 새고. 무당 검인데 무당이 가르친 적은 없댔어.
# 흉내 내는 문파들
T inn|홍련에게 소문 정리하기
inn: 화산 검도 쓰고 소림 권도 쓰는 여자가 문파마다 찾아가 도장을 깨고 있대. 얼굴은 너고.
me: 배우러 다니는 겁니다. 가르쳐 준 사람이 없었으니까요.
K desert|사막 도장 가는 길 열기
F desert|모래 밑의 기연 찾기
B desert:s_gongdong|공동 마연의 오해 풀기
s_gongdong: 어제 내 도장 간판 부순 놈! 얼굴 똑똑히 봤어!
>s_gongdong: ...어제 걔는 주먹에 울음이 있었어. 넌 아니네. 미안하게 됐다.
# 가르치러 가는 길
T granny|옥분에게 회초리 대신 엿 받기
granny: 가르친다고 다그치지 말고, 엿부터 물려 줘라. 입에 단 게 있으면 못 싸운다.
K tomb|황릉 도장 자리 치우기
C tomb|스승답게 연참 보이기
D tomb|선이 두고 간 목인 지키기|손때 묻은 목인
B tomb:s_hwasan|선과 겨룬 화산 백서린 만나기
s_hwasan: 그분은 지는 법을 모르더군요. 져도 되는 줄을 모른다는 뜻입니다.
# 세 가지 수업
T healer|서하에게 숨 쉬는 법 배우기
healer: 숨을 들이쉬기만 하는 사람은 오래 못 살아요. 그분은 계속 들이쉬기만 해요.
me: 내쉬는 법. 그걸 첫 수업으로 하겠습니다.
K marsh|숨 막히는 늪 지나기
H marsh|선에게 붙은 천마심의 손 끊기|천마심의 손
B marsh|혈마 적련에게 심장 소리 듣기
jeokryeon: 그 아이 심장은 뛰다가 멈추고, 뛰다가 멈춰. 누가 이름을 부를 때만 뛰더라.
# 져 주는 싸움
T master|취노에게 지는 법 묻기
master: 이기는 건 하수도 한다. 상대가 다치지 않게 지는 건 천하에 셋도 못 해.
K rift|선이 기다리는 틈으로
C rift|부드럽게, 끊기지 않게
B rift:s_mudang|동생 선에게 져 주기
nar: 세 번째 유청하가 검을 들었다. 그 검끝이 다섯 살 아이처럼 떨렸다.
me: 잘했다. 방금 그 원, 언니보다 둥글었어.
>nar: 선은 태어나 처음으로 칭찬을 들었고, 어떻게 해야 할지 몰라 울었다.
# 셋이 드는 깃발
T inn|홍련에게 세 사람 밥 시키기
inn: 세 사람 밥, 세 사람 값. 이번엔 셈이 딱 맞네.
W 3|태극 깃발 세 개 꽂기
D war|선이 처음 맡은 진지 지키기|선의 진지
B war:s_jeonjin|전진 능설화의 의심 풀기
s_jeonjin: 수첩에 적혀 있습니다. '무당의 셋째를 조심할 것.' 그런데 필체가 제 것이 아니군요.
>s_jeonjin: 수첩을 고쳐 적었습니다. '무당의 셋째에게 엿을 줄 것.'
## 원 밖의 사람들
# 무당산이 닫히다
T merchant|묘월에게 산문 소식 듣기
merchant: 무당 장로들이 산문을 걸어 잠갔어. 마교 호법이랑 그릇 아이를 데려온 제자는 못 들인대.
me: 문이 닫혔으면 담을 두드리겠습니다. 부드럽게요.
K camp|산문 아래 도적 치우기
G camp|버려진 제자 패 모으기|무당 제자 패
B camp|두목 적월의 망치 사양하기
jeokwol: 문 부수는 건 내가 전문인데. 진짜 안 부숴? 한 방이면 되는데?
# 쫓겨난 자들의 진
T granny|옥분네 마당 빌리기
granny: 산에 못 들어가면 여기서 진법을 해라. 닭만 밟지 말고.
nar: 문파에서 쫓겨난 이들이 하나둘 마당으로 모였다. 다들 원 밖에 서 본 사람들이었다.
K forest|갈 곳 없는 이들 데려오기
E forest|쫓겨난 제자들 태우기|떠돌이 수레
B forest:s_hyeolgyo|혈교 사비연을 진에 초대하기
s_hyeolgyo: 원 안에 들어오라고? 나는 원을 태우는 쪽인데.
>s_hyeolgyo: 구석 자리면 갈게. 문에서 제일 가까운 쪽으로.
# 장로의 시험
T smith|단야에게 장로의 옛 검 보이기
smith: 이 검, 한 번도 뽑은 적이 없어. 녹이 칼집이랑 하나가 됐네.
me: 무서워서 못 뽑으신 겁니다. 아이를 두고 온 날부터요.
K grave|장로가 숨긴 무덤으로
F grave|봉해 둔 편지 찾기
B grave:s_sorim|소림 혜원과 증인 서기
s_sorim: 장로님이 매달 만두를 세 개 사서 여기 두고 가셨어요. 식은 만두는... 제가 먹었어요. 죄송해요!
# 강을 다시 건너다
T healer|서하에게 선의 악몽 듣기
healer: 매일 밤 같은 강을 건너요. 손을 놓치는 데서 깨고요.
mukryeon: 이번엔 내가 업겠다. 놓치지 않는다.
K coast|그날의 강어귀로 가기
D coast|나루터 등불 지키기|나루터 등불
C coast|물살을 거스르는 연참
B coast:s_haenam|해남 해랑의 물길 시험
s_haenam: 강을 건너려면 물이랑 친해야 해요! 자, 저를 물이라고 생각하고 덤벼 봐요!
>nar: 세 자매가 강을 건넜다. 선은 내릴 때까지 한 번도 눈을 감지 않았다.
# 뽑힌 검
T master|취노와 산문 앞에 앉기
master: 문이란 건 말이다. 밖에서 여는 게 아니라 안에서 배고플 때 열리는 거다. 고기 굽자.
K bamboo|냄새 맡고 온 요괴 쫓기
H bamboo|장로를 부추긴 자 찾기|속삭이는 자
B bamboo:s_ami|아미 정연과 장로 치료하기
s_ami: 장로님 병명은 후회예요. 약은 한 가지뿐이고, 그 약이 지금 문밖에 서 있어요.
# 하나의 산문
nar: 산문이 열렸다. 장로가 녹슨 검을 뽑아 선에게 주었다. 뽑는 데 스무 해가 걸렸다.
T granny|옥분과 잔칫상 차리기
granny: 무당 사람들이 국수를 이렇게 잘 먹는 줄 몰랐구나.
W 2|흑백 깃발을 회색으로 바꾸기
C war|원 밖에서 원을 그리기
B war:jeokryeon|문을 노린 천마심의 조각 막기
jeokryeon: 내 안에 남은 조각이 움직인다. 막아라, 무당의 아이들! 나를 봐주지 말고!
>me: 봐 드린 게 아닙니다. 감싼 겁니다.
## 셋이 그리는 원
# 비어 가는 얼굴
T healer|서하에게 선의 맥 듣기
healer: 선 씨의 얼굴이 자꾸 바뀌어요. 천마심이 부르고 있어요. 비어 있는 자리로 돌아오라고요.
me: 비어 있지 않습니다. 저희가 채웠습니다.
K rift|선을 부르는 목소리 끊기
F rift|틈에 남은 어린 날 찾기
B rift|추적대장 강하나에게 시간 벌기
captain: 기록에는 무당의 자매가 둘이다. 셋으로 고쳐 달라고? ...서류가 많아지겠군.
# 검은 반쪽의 부탁
T master|취노에게 묵련의 부탁 듣기
mukryeon: 선이 대신 내가 그릇이 되겠다. 나는 원래 검은 쪽이니까.
me: 언니. 거스름돈은 받지 않겠습니다.
K tomb|묵련이 숨은 황릉으로
D tomb|촛불 세 자루 지키기|세 자매의 촛불
B tomb:mukryeon|언니의 고집 꺾기
mukryeon: 비켜라, 청하. 이번엔 정말로 벨 수도 있다.
>mukryeon: ...졌다. 그릇은 하나가 아니라 셋이 나눠 들면 된다는 거지.
# 천마의 옛 스승
T inn|홍련의 술 들고 설무연 만나기|hero:cheonma
cheonma: 내 배고픔이 그 아이 얼굴을 쓰고 있다지. 미안하다는 말로는 모자라겠군.
me: 말 대신 길을 알려 주세요. 천마심의 방은 어디입니까.
K desert|천마심의 첫 문 열기
C desert|모래바람 가르기
B desert|사막여제 사란의 문 지나기
saran: 문은 셋이다. 셋이 함께 밀어야 열린다. 어째 너희를 기다린 것 같구나.
# 둥근 전쟁
T smith|단야에게 세 검 맞추기
smith: 흰 검, 검은 검, 녹슨 검. 균형이 엉망인데 이상하게 셋을 같이 들면 딱 맞아.
W 3|세 자매의 진으로 거점 되찾기
E war|부상병 싣고 나오기|양쪽 부상병
B war:yahui|천마심에 고용된 살막 막기
yahui: 이번 의뢰인은 돈 대신 배고픔을 줬어. 받지 말걸. 얼른 이겨 줘.
# 빈 의자 앞에서
T master|취노에게 주먹밥 나누어 받기
master: 쌀은 셋이 씻고, 불은 셋이 때고, 주먹은 셋이 쥐어라. 그럼 그놈도 셋을 못 이겨.
K peak|천마봉의 눈길 오르기
G peak|부서진 거울 조각 모으기|거울 조각
H peak|얼굴 없는 호위 물리치기|얼굴 없는 호위
nar: 거울 조각을 맞추자 얼굴 셋이 비쳤다. 어디에도 금이 없었다.
# 처음에 닿은 끝
D peak|선이 원을 그릴 동안 지키기|선이 그리는 원
C peak|멈추지 않는 태극
B peak:jincheonma|진천마를 원 안에 들이기
cheonma: 비어 있는 아이를 내놓아라. 나는 앉을 자리가 필요하다.
me: 자리는 있습니다. 다만 그 아이 안이 아니라, 그 아이 옆입니다.
>nar: 흰 검이 막고 검은 검이 밀고 녹슨 검이 가운데 선을 그었다. 진천마는 원 한가운데에 주저앉았다.
>cheonma: 아무도... 나를 베지 않는군.
>me: 무당의 검이니까요. 앉으세요. 밥은 네 그릇입니다.
>nar: 태극패는 이제 셋으로 나뉘어 있다. 맞추면 하나가 되고, 떨어뜨려도 깨지지 않는다.
`,gollyun:`
1: 사라진 산문
## 내일이 오지 않는 마을
# 사흘째 어제
T inn|홍련에게 오늘 날짜 묻기
inn: 오늘? 어제지. 어제도 어제였고. 월세를 못 받겠어, 달이 안 바뀌어서.
me: 접힌 하루를 폈더니, 이번엔 내일이 접혔나 봅니다.
K forest|돌아오지 않는 아침 찾기
G forest|멈춘 이슬 모으기|공중에 멈춘 이슬
B forest|구미호 아랑에게 내일 묻기
gumiho: 난 안 접었어! 이번 건 배고픈 게 통째로 먹었다. 내일을. 아주 맛있게.
# 시간을 먹는 입
T master|취노에게 내일 맛 묻기
master: 내일은 희망 맛이 난다. 굶는 놈이 제일 먼저 먹는 게 그거야.
me: 그럼 범인은 설무연 님이 두고 온 배고픔이군요. 배고픔이 혼자 걸어 다녀요?
K rift|시간의 틈 이빨 자국 조사하기
H rift|내일 도둑 잡기|내일 도둑
B rift|추적대장 강하나의 고장 난 시계 고치기
captain: 내 시계가 전부 오늘에서 멈췄다. 보고서를 낼 내일이 없다. 이건 재앙이야.
# 막내 사제의 숙제
T granny|옥분과 막내의 일기 읽기
granny: '내일은 사저가 온다'고 삼천 번을 썼구나. 삼천 번을 틀리고도 또 썼어.
me: 그 애한테는 제가 내일이었네요. 이번엔 제시간에 가야겠습니다.
K grave|백 년 전 일기 속 길 따르기
D grave|막내의 눈사람 지키기|백 년 된 눈사람
B grave|백골 부인과 삼천한 번째 내일 기다리기
baekgol: 난 삼백 년을 기다렸는데, 기다릴 때가 제일 배 안 고팠어.
# 길을 파는 장터
T merchant|묘월에게 지름길 사기
merchant: 내일로 가는 지름길? 있긴 한데 바가지야. 오늘 하루를 다 써야 해.
me: 저는 길치라 지름길이 제일 멉니다. 그냥 큰길로 주세요.
K desert|모래 길 걷기
E desert|길 잃은 장꾼 데려가기|장꾼들의 마차
C desert|창으로 모래폭풍 가르기
B desert:s_jeomchang|해를 기다리는 점창 양예린
s_jeomchang: 해가 안 떠서 자세를 못 풀겠어요! 사흘째 겨누는 중입니다! 부딪쳐서 풀어 주세요!
# 구름 다리 위의 창
T smith|단야에게 구름 낚는 창 받기
smith: 창끝에 갈고리를 달았어. 도망가는 내일을 걸어 당겨 봐.
K coast|수평선에 걸린 내일 쫓기
F coast|파도 밑 기연 찾기
B coast|해적 여왕 흑교와 줄다리기하기
heukgyo: 수평선이 가까워졌다! 당겨라, 곤륜! 우리 배까지 끌려가겠다!
# 내일을 토해 내라
T healer|서하에게 토하게 하는 약 받기
healer: 체했을 때 쓰는 약이에요. 시간에도 들을지는... 저도 궁금해요.
K peak|천마봉의 긴 저녁 오르기
D peak|해시계 지키기|천마봉 해시계
B peak:captain|내일을 삼킨 강하나 토하게 하기
captain: 내가... 먹었다. 내일이 너무 무서워서. 전부 내 배 속에 있다.
me: 등 두드려 드릴게요. 창으로요. 살살.
>nar: 하늘이 딸꾹질을 하더니 사흘 치 아침이 한꺼번에 밝았다.
## 삼백 명의 지각생
# 백 년 밀린 숙제
T granny|옥분네 서당 빌리기
granny: 백 년 전 사람 삼백 명한테 요즘 글을 가르친다고? 분필부터 삼백 개 사 와라.
me: 다들 은자 한 냥으로 소를 살 수 있는 줄 알아요. 큰일입니다.
K camp|사제들을 속인 도적 혼내기
G camp|사기당한 소 고삐 되찾기|소 고삐
B camp|두목 적월과 소값 따지기
jeokwol: 소를 한 냥에 팔랬더니 진짜 한 냥을 내잖아! 나도 양심이 아파서 못 자!
# 첫째 사형의 고집
T smith|단야에게 옛 창 고쳐 달라 하기
smith: 백 년 전 방식 창이네. 요즘은 이렇게 안 만들어. 더 좋은데?
me: 큰사형이 새 창은 못 믿겠대요. 새 세상도 못 믿겠다 하시고요.
K bamboo|대숲에 숨은 큰사형 찾기
C bamboo|옛 창법과 새 창법 겨루기
B bamboo:s_hyeongsan|형산 곡비연의 백 년 전 가락 듣기
s_hyeongsan: 큰사형이라는 분이 흥얼거린 노래, 우리 문파에선 끊긴 곡이에요. 들려주시면 져 드릴게요. 농담이에요.
# 무덤이 된 고향
T inn|홍련에게 사라진 마을 묻기
inn: 백 년 전 그 마을? 지금은 황릉 밑이야. 무덤이 자라서 삼켰대.
K tomb|고향 위에 선 무덤 걷기
F tomb|우물 자리의 기연 찾기
B tomb|황릉의 여제 진령에게 마을 돌려받기
jinryeong: 짐의 무덤 밑에 부뚜막이 있었다. 따뜻해서 좋았지. 남의 것인 줄은 몰랐다.
>jinryeong: 부뚜막은 두고 가라. 가끔 와서 불을 피워 다오.
# 돌아가고 싶은 사람
T healer|서하에게 셋째의 병 묻기
healer: 셋째 분은 몸은 멀쩡해요. 그냥 여기가 자기 시대가 아니래요.
me: 돌려보낼 수도 있어요. 백 년 전으로. 근데 그럼 다시 혼자 늙어요.
K rift|돌아가는 문 앞에 서기
D rift|시간의 문 지키기|백 년 전으로 가는 문
B rift|추적대장 강하나의 허가 받기
captain: 돌려보내면 규정 위반이 사라진다. 그런데 왜 내가 말리고 있지?
>nar: 셋째는 문 앞까지 갔다가 돌아섰다. '저녁 먹고 생각할게요'라고 했다.
# 지각생의 전장
nar: 삼백 명이 창을 들었다. 백 년 전에는 도망치느라 못 했던 싸움이었다.
T master|취노에게 삼백 개의 주먹밥 부탁하기
master: 삼백 개? 내가 거지냐, 숙수냐!
W 3|구름 깃발 올리기
E war|배탈 난 사제들 옮기기|배탈 난 사제들
B war|좌호법 묵련의 군량 창고 막기
mukryeon: 삼백 명이 남의 군량을 세 끼 먹었다. 갚아라. 창으로든 돈으로든.
# 출석을 부르는 밤
T granny|옥분과 출석부 만들기
granny: 이름이 삼백 개, 다 외웠니?
me: 네. 백 년 동안 못 불러 준 이름이니까, 한 번에 다 불러 볼게요.
K marsh|돌아오지 않은 한 명 찾기
H marsh|이름을 훔친 자 잡기|이름 도둑
B marsh|혈마 적련이 숨긴 막내 데려오기
jeokryeon: 길을 잃고 울길래 재워 줬을 뿐이다. 우리 비연이도 어릴 때 그랬지.
>nar: 소하린이 마지막 이름을 불렀다. 막내가 큰 소리로 대답했다. '여기 있어요!'
## 구름 위의 지도
# 하늘에 찍힌 발자국
T merchant|묘월에게 빈 지도 사기
merchant: 아무것도 안 그려진 지도야. 걸은 데만 그려져. 너한테 딱이지?
me: 와, 벌써 같은 자리를 세 바퀴 돌았다고 나와요.
K desert|지도에 없는 오아시스 찾기
F desert|발자국 끝의 기연 찾기
B desert:saran|사막여제 사란의 이름 없는 땅 적기
saran: 짐의 땅에 이름이 없는 곳이 있었구나. 네가 붙여라. 단, 짧게.
# 구름길의 옛 주인
T master|취노에게 곤륜 시조 이야기 듣기
master: 곤륜의 시조는 길을 하도 잃어서 구름 위까지 갔다더라. 거기서 문파를 차렸지.
me: 저희 문파, 길치가 세운 거예요? 마음이 편해지네요.
K forest|시조가 처음 길 잃은 숲
G forest|시조의 표식 찾기|시조의 돌표식
B forest:s_hwasan|화산 백서린과 갈림길 다투기
s_hwasan: 오른쪽이 맞습니다. ...아닌가요? 그럼 이긴 사람 길로 가죠.
# 바다를 걷는 법
T inn|홍련에게 배표 사기
inn: 구름 타고 다니면서 왜 배표를 사?
me: 구름은 방향을 안 물어봐 주거든요. 선장님은 물어봐 주시고요.
K coast|안개 낀 바닷길 열기
D coast|안개 등대 지키기|안개 등대
B coast:s_haenam|해남 해랑과 물 위에서 겨루기
s_haenam: 구름이 이기나, 파도가 이기나! 지는 쪽이 점심 사기!
# 무너지는 구름길
T smith|단야에게 구름 못 받기
smith: 구름에 박는 못이야. 말이 안 되지? 근데 네가 다녀온 데가 다 말이 안 돼.
K rift|끊어진 구름길 잇기
C rift|떨어지기 전에 건너기
H rift|길 끊는 자 막기|길 끊는 자
B rift:gumiho|구름길에 둥지 튼 아랑 달래기
gumiho: 여기가 제일 조용해서 잤을 뿐이야. 길인 줄 알았으면... 그래도 잤을 거야.
# 지도 밖의 문파
T healer|서하에게 멀미약 받기
healer: 구름 멀미약은 처음 지어 봐요. 하늘 보고 누워서 드세요.
K tomb|땅속에 비친 하늘 걷기
E tomb|별자리 판 옮기기|별자리 판
B tomb:s_gongdong|공동 마연과 끝까지 걷기
s_gongdong: 백 일 산다던 내가 여태 산다. 넌 길만 잃지 어딜 가도 도착하더라. 비결이 뭐야?
>me: 멈추지 않는 거요. 틀려도 걸으면 어디든 도착해요. 거기가 어딘지는 물어봐야 하지만.
# 모두의 길
T granny|옥분에게 완성된 지도 보이기
granny: 온 천하가 밥집에서 밥집으로 이어졌구나. 이게 무슨 지도냐?
me: 굶지 않고 다닐 수 있는 길입니다. 설무연 님께도 한 장 드릴 거예요.
W 2|전쟁터에 길 내기
D war|밥 나르는 길 지키기|밥 나르는 길
B war:heukgyo|길을 막은 흑교의 배 넘기
heukgyo: 뭍에도 바다에도 길을 냈다고? 그럼 해적은 어디서 터나! 책임져라!
## 저녁 다음의 저녁
# 지도에 생긴 구멍
T inn|홍련에게 사라진 객잔 이야기 듣기
inn: 지도에 있던 밥집이 하나씩 없어져. 처음부터 없었던 것처럼. 나도 무서워.
me: 배고픔이 길을 거꾸로 걷고 있어요. 밥집부터 먹으면서.
K camp|사라지는 길목 지키기
F camp|구멍에 떨어진 기연 건지기
B camp|두목 적월의 산채 구하기
jeokwol: 내 산채가 절반이 없어졌어! 나쁜 짓 한 벌이야? 그럼 억울하진 않은데 살려 줘!
# 없어진 이름을 부르다
T granny|옥분과 사라진 사람 떠올리기
granny: 분명히 옆집에 누가 살았는데... 얼굴이 생각이 안 나는구나.
me: 제가 출석부 만드는 데는 자신 있어요. 하나씩 적어 볼게요.
K grave|지워진 묘비 닦기
G grave|이름 조각 줍기|이름 조각
B grave:s_jeonjin|전진 능설화와 기억 지키기
s_jeonjin: 잊는 일이라면 제가 선배입니다. 적으세요. 적은 것은 못 먹습니다.
# 그날 저녁의 천마
T master|취노에게 설무연 소개받기|hero:cheonma
cheonma: 나는 그 저녁으로 돌아가려 했다. 이제 내 배고픔이 혼자 거기로 가고 있다.
me: 같이 가요. 이번엔 돌아가려는 게 아니라, 데리러 가는 거예요.
K rift|서른 해 전으로 가는 길
D rift|돌아올 길 지키기|돌아올 구름길
B rift|추적대장 강하나의 마지막 허가
captain: 서른 해 전 저녁은 출입 금지다. ...내가 화장실에 간 사이에 들어가면 모르겠지만.
# 백 년과 하루의 군대
T smith|단야에게 창 삼백 자루 갈기
smith: 삼백 자루 다 갈았어. 내 팔은 지금 백 년 전에 있다.
W 3|사라진 거점 다시 그리기
C war|끊기지 않는 구름창
E war|기억을 적은 책 나르기|이름 적은 책
B war:s_mudang|시간에 갇힌 유청하 깨우기
s_mudang: 원이 멈췄습니다. 돌지 않는 원은 그냥 구멍이더군요. 밀어 주십시오.
# 서른 해 전의 눈길
T healer|서하에게 따뜻한 물통 받기
healer: 추운 곳에 가시잖아요. 식지 않게 세 겹으로 쌌어요.
K peak|눈 내리는 옛 산길 오르기
H peak|그날의 문을 닫은 자 만나기|문 닫은 사람
nar: 서른 해 전 저녁, 문은 열세 번 닫혔다. 열네 번째 문 앞에서 아이는 두드리기를 그만두었다.
F peak|아이가 숨은 곳 찾기
# 열네 번째 문
T inn|홍련에게 문고리 빌리기
inn: 우리 객잔 문고리를 떼 가겠다고? 이상한 부탁인데, 너니까 준다.
K peak|문까지 달려가기
C peak|늦지 않게 달리기
B peak:jincheonma|진천마에게 문 열어 주기
cheonma: 열세 번 닫혔다. 그래서 내가 모든 문을 먹었다. 너희 길도, 내일도.
me: 열네 번째 문입니다. 두드리지 않으셔도 돼요. 제가 먼저 열었어요.
>nar: 소하린은 객잔 문고리를 허공에 대고 돌렸다. 그 안쪽에서 삼백 명이 저녁을 먹고 있었다.
>cheonma: 늦지... 않았나?
>me: 곤륜은 원래 늦어요. 마침 국이 막 끓었습니다.
>nar: 새 지도의 천마봉 자리에는 작은 글씨가 적혔다. '밥집. 언제나 엶.'
`},hv={ami:`
1: 검은 열병
## 이름 없는 병
# 배부른 사람이 굶는 병
T healer|서하와 이상한 환자 보기
healer: 세 그릇을 비웠는데 배가 고프다고 울어요. 위는 가득 찼고요.
me: 몸이 아니라 다른 데가 빈 겁니다. 이건 새 병이에요. 이름부터 지어야겠습니다.
K camp|환자들이 털어 간 산채 살피기
G camp|환자가 먹다 남긴 것 모으기|먹다 남은 그릇
B camp|첫 환자 적월 진찰하기
jeokwol: 의원 선생, 나 산채 기둥도 먹었어. 나무 맛이 나더라. 나 죽어?
me: 안 죽습니다. 소화는 좀 걸리겠지만요.
# 병을 옮기는 바람
T inn|홍련에게 손님 명단 받기
inn: 아픈 사람이 전부 같은 날 창가 자리에 앉았어. 그날 바람이 이상했지.
me: 침도 물도 아니고, 외로움이 옮긴 겁니다. 창가엔 늘 혼자 온 손님이 앉으니까요.
K desert|바람이 시작된 사막 찾기
H desert|바람에 병을 푸는 자 잡기|바람잡이
B desert|사막여제 사란의 불면 치료하기
saran: 잠이 안 온다. 넓은 궁에 누우면 배가 고프다. 무얼 먹어도 그렇다.
>me: 오늘은 시녀들과 한방에서 주무세요. 처방전입니다.
# 독이 되는 약
T merchant|묘월에게 가짜 약 증거 얻기
merchant: 허기를 없애 준다는 단약이 불티나게 팔려. 난 안 팔아. 먹은 사람이 웃질 않거든.
K bamboo|단약 나르는 살수 막기
D bamboo|압수한 단약 더미 지키기|압수한 단약
B bamboo|살막주 야희의 금단 증상 돌보기
yahui: 이거 먹으면 아무것도 안 느껴져서 좋았어. 그런데 네 이름도 생각이 안 나.
me: 정연입니다. 잊으시면 또 알려 드릴게요. 백 번이라도요.
# 의원도 아프다
T granny|옥분에게 이마 짚어 달라 하기
granny: 열이 펄펄 끓는구나! 남의 맥만 짚고 제 맥은 언제 짚었니?
me: 의원은 아프면 안 됩니다. ...안 되는 줄 알았습니다.
K grave|혼자 약초 캐러 간 사당
F grave|약초 바위의 기연 찾기
B grave:s_gongdong|공동 마연에게 업혀 돌아오기
s_gongdong: 도망치는 환자 잡는 건 네 특기더니, 이번엔 내가 잡는다! 얌전히 업혀!
# 병의 맥을 짚다
T master|취노에게 병의 뿌리 묻기
master: 무연이가 나았으니 병이 갈 데가 없는 게지. 의원이 병까지 불쌍해할 거냐?
me: 병도 누군가의 고통이었습니다. 진찰은 해 봐야지요.
K marsh|병이 고인 늪 걷기
C marsh|침 끝으로 연참 잇기
G marsh|맥석 모으기|뛰는 맥석
B marsh|혈마 적련과 맥 겨루기
jeokryeon: 이 병은 살아 있어. 내 심장에 대고 말하더군. '나도 낫고 싶다'고.
# 허심병이라 부르다
T healer|서하와 병 이름 짓기
healer: 허심병. 빈 마음의 병. 이름을 지으니까 덜 무섭네요.
K rift|병이 처음 생긴 날로 가기
D rift|치료 기록 지키기|허심병 기록
B rift:s_cheongseong|병 걸린 은소소의 칼 막기
s_cheongseong: 의뢰인이 없는데 계속 찌르고 싶어. 이상하지. 나 좀 멈춰 봐.
>nar: 정연은 칼을 맞으면서 은소소의 손을 잡았다. 칼이 먼저 떨어졌다.
## 두 개의 의술
# 아프지 않게 하는 의원
T inn|홍련에게 새 의원 소문 듣기
inn: 강 건너에 새 의원이 왔대. 진맥도 안 하고 그냥 안 아프게 해 준다더라. 공짜로.
me: 공짜 약이 제일 비쌉니다. 만나 봐야겠어요.
K coast|강 건너 의원 찾아가기
G coast|버려진 진료 기록 줍기|진료 기록
B coast|해적 여왕 흑교의 무뎌진 팔 고치기
heukgyo: 팔이 부러졌는데 안 아프다! 최고 아니냐? ...그런데 왜 안 움직이지?
# 사매의 이름
T granny|옥분에게 아미산 옛 그림 보이기
granny: 네 옆에 선 아이는 누구냐? 침통을 똑같이 메고 있구나.
me: 사매 하은입니다. 환자 하나를 잃고 산을 떠났어요. 저는 붙잡지 못했습니다.
K tomb|사매가 떠난 길 따르기
F tomb|두고 간 침통 찾기
B tomb|황릉의 여제 진령에게 하은 소식 듣기
jinryeong: 그 의원이 짐에게도 왔었다. 천 년의 슬픔을 지워 주겠다기에 거절했다. 그것마저 없으면 짐은 돌덩이다.
# 마지막 환자 기록
T healer|서하와 오래된 기록 풀기
healer: 하은 님이 잃은 환자요... 여덟 살이네요. 마지막 말이 '안 아프게 해 주세요'였대요.
me: 그래서 그 애는 세상 모든 사람에게 그 말을 들어주려는 겁니다.
K forest|기록에 적힌 마을 찾기
D forest|아이의 돌무덤 지키기|작은 돌무덤
B forest|구미호 아랑의 눈물 받기
gumiho: 그 의원이 내 눈물을 다 가져갔어. 이제 슬픈 이야기를 들어도 재미가 없다.
# 침과 침
T smith|단야에게 짧은 침 부탁하기
smith: 짧고 뭉툭한 침? 이걸로 뭘 해?
me: 아픈 곳을 찾는 침입니다. 아프지 않게 하는 침 말고요.
K rift|하은의 진료소 뚫기
C rift|천 번의 침놓기
B rift:s_ami|사매 하은과 의술 겨루기
nar: 하은은 정연과 똑같은 부채를 들고, 똑같은 자세로 섰다. 얼굴에 아무 표정도 없었다.
me: 하은아. 네가 제일 먼저 너한테 그 약을 썼구나.
# 다시 아픈 밤
T master|취노의 술로 잔 데우기
master: 아프다는 건 아직 안 죽었다는 소리다. 산 놈한테만 있는 특권이지.
K marsh|통증이 돌아온 마을 지키기
E marsh|한꺼번에 아픈 사람들 옮기기|들것 수레
H marsh|아픔을 되파는 장수 잡기|아픔 장수
nar: 그날 밤 마을 전체가 울었다. 미뤄 둔 눈물이 한꺼번에 왔다. 새벽에는 다들 푹 잤다.
B marsh:s_hyeongsan|형산 곡비연의 밤샘 연주 돕기
s_hyeongsan: 사흘째 자장가를 불렀더니 제가 잠들 것 같아요. 정신 차리게 한 번만 때려 주세요.
# 여덟 살의 처방
T healer|서하와 하은 맞이하기
healer: 하은 님이 물어봤어요. 그 아이를 살릴 방법이 있었냐고요.
me: 없었습니다. 그 애 곁에 있어 준 것, 그게 처방의 전부였어요. 하은이는 그걸 했습니다.
W 2|두 의원의 천막 세우기
D war|하은의 첫 진료 지키기|하은의 천막
B war|좌호법 묵련의 두통 고치기
mukryeon: 셈을 멈추면 머리가 아프다. 스무 해째다. 진료비는 얼마지?
>me: 거스름돈까지 세지 않는 날 하루. 그게 진료비입니다.
## 살릴 수 없는 사람
# 부르지 않은 손님
T granny|옥분의 기침 듣기
granny: 별것 아니다. 늙으면 다 이래. 약은 젊은 애들 주려무나.
me: 할머니. 맥이... 잠깐만 다시 짚어 볼게요.
K bamboo|귀한 약재 찾아 헤매기
G bamboo|백 년 묵은 버섯 따기|백 년 버섯
B bamboo:s_gaebang|개방 달래와 버섯 나누기
s_gaebang: 할머니 드릴 거라고? 진작 말하지! 난 끓여 먹으려고 했지! 진 사람이 업고 가기!
# 신선의 약방
T merchant|묘월에게 죽지 않는 약 묻기
merchant: 있어. 값은 다른 사람의 남은 날. 난 그 물건은 안 팔아. 팔 수 있는데, 안 팔아.
me: ...저도 사지 않겠습니다. 사고 싶었습니다. 방금, 아주 잠깐요.
K tomb|불로초의 소문 좇기
F tomb|신선의 약방 찾기
B tomb|진령에게 죽지 않는 값 듣기
jinryeong: 천 년을 안 죽어 보니, 내 이름을 불러 줄 사람이 없더라. 노인에게 그걸 주지 마라.
# 시간을 훔치러 간 의원
T master|취노에게 야단맞기
master: 옥분이가 그러더라. 네가 밥도 안 먹고 약만 찾는다고. 그 할멈 병은 네 얼굴이 야위는 게 더 큰 병이래.
K rift|그래도 틈으로 달려가기
C rift|떨리는 손으로 싸우기
B rift|추적대장 강하나에게 하루만 빌리기
captain: 하루를 늘려도 그날의 끝은 온다. 의원인 네가 제일 잘 알 텐데.
# 천마심의 제안
T inn|홍련에게 이상한 편지 받기
inn: 이거, 아무도 안 두고 갔는데 상 위에 있었어. '그릇이 되면 노인을 살려 주마.'
me: 병이 의원에게 흥정을 하는군요.
K peak|편지 온 곳 찾아가기
H peak|속삭이는 병 몰아내기|속삭이는 병
B peak:cheonma|설무연에게 야단맞기
cheonma: 나는 그 흥정을 받아 봤다. 서른 해 동안 배가 고팠다. 돌아가라. 노인이 기다린다.
# 별것 아닌 하루
T granny|옥분과 콩 고르기
granny: 약 말고, 콩이나 같이 고르자. 이런 게 제일 좋은 날이야.
me: 네. 오늘은 콩을 고르겠습니다.
K camp|콩밭 노리는 도적 쫓기
E camp|옥분의 콩 수레 나르기|콩 수레
D camp|옥분의 낮잠 지키기|평상 위의 낮잠
B camp:s_hyeolgyo|혈교 사비연의 어색한 병문안
s_hyeolgyo: 과일 사 왔어. 병문안은 처음이라 뭘 해야 할지 모르겠네. 싸우면 되나?
# 의원의 약속
T healer|서하와 약장 정리하기
healer: 할머니 열이 내렸어요. 정연 님 약이 아니라... 콩국 드시고요.
me: 언젠가는 내리지 않을 겁니다. 그날도 곁에 있겠습니다. 그게 제 약속이에요.
W 2|약속의 천막 세우기
C war|흔들리지 않는 손으로
B war:s_jeonjin|봉인에 다친 능설화 치료하기
s_jeonjin: 저를 치료한 적이 있습니까? 수첩에 정연이라는 이름이 서른 번 나옵니다. 전부 고맙다고요.
## 병을 고치는 병
# 만 명의 환자
T healer|서하와 병상 세기
healer: 어제까지 백 명, 오늘 만 명이에요. 허심병이 한꺼번에 도졌어요.
me: 진천마가 부르고 있습니다. 비어 있는 사람을 전부요. 침통을 챙기세요.
K desert|환자 행렬 지키기
E desert|병상 수레 끌기|병상 수레
B desert:s_sorim|소림 혜원의 식탐 다스리기
s_sorim: 만두를 이백 개 먹었는데 하나도 안 행복해요! 이런 병은 처음이에요! 고쳐 주세요!
# 약은 사람이다
T inn|홍련의 객잔을 병원으로 바꾸기
inn: 침상이 모자라면 상을 붙여. 외상 장부는 오늘부터 환자 명부다.
K coast|외딴섬 환자 찾기
G coast|혼자 온 환자의 이름표 모으기|환자 이름표
B coast|해적 여왕 흑교에게 배 열 척 빌리기
heukgyo: 병원선이라고? 해적 깃발은 내려야 하나? 아깝네, 어제 새로 꿰맸는데.
# 천마의 간병
T master|취노와 새 간병인 가르치기|hero:cheonma
cheonma: 죽을 먹이면 되나. 이 아이가 자꾸 웃는데, 내가 뭘 잘못했나.
me: 아주 잘하고 계십니다. 허심병은 겪어 본 사람이 제일 잘 고쳐요.
K forest|약초밭 넓히기
D forest|죽 솥 지키기|천마의 죽 솥
B forest:s_gollyun|길 잃은 소하린 데려오기
s_gollyun: 병원을 찾다가 병이 날 뻔했어요! 여기가 병원이죠? 아니면 저 울어요!
# 전쟁터의 왕진
T smith|단야에게 부러지지 않는 침 받기
smith: 별똥별 쇠로 만든 침이야. 병의 심장까지 닿을 거다.
W 3|거점마다 진료소 열기
C war|한 번에 백 명 침놓기
B war:jeokryeon|적련의 마지막 치료
jeokryeon: 내 심장의 조각을 빼면 병이 죽는다. 나도 죽을지 모르지. 해라, 의원.
>me: 조각은 뺐고, 당신은 살아 있습니다. 비연 씨에게 알리겠습니다.
# 병의 집
T granny|옥분에게 도시락 받기
granny: 산에 가는 의원은 도시락을 두 개 싸야 한다. 하나는 환자 거다.
K peak|눈 덮인 병동 오르기
F peak|얼어붙은 약방 찾기
H peak|병을 지키는 병 물리치기|병 수호자
nar: 천마봉 꼭대기에 침상 하나가 놓여 있었다. 서른 해 동안 아무도 문병 오지 않은 침상이었다.
# 완치
C peak|부채 끝의 마지막 침술
K peak|병실로 가는 복도 뚫기
B peak:jincheonma|진천마를 진찰하기
cheonma: 나는 병이다. 의원이 병을 치료한다니, 죽인다는 말을 곱게도 하는구나.
me: 아니요. 문병 왔습니다. 어디가 제일 아프세요?
>cheonma: ...아무도, 그걸 묻지 않았다. 여기가. 여기가 제일 아프다.
>me: 네. 많이 아팠겠습니다. 다 나을 때까지 여기 있을게요.
>nar: 병은 정연의 무릎을 베고 처음으로 잠들었다. 만 명의 환자가 같은 시각에 배부르다고 말했다.
>nar: 정연은 진료 기록의 마지막 줄을 썼다. 병명, 외로움. 결과, 완치. 재발하면 다시 올 것.
`,hyeolgyo:`
1: 무너진 핏빛 성
## 성을 다시 쌓다
# 벽돌 한 장
T smith|단야에게 벽돌 굽는 법 배우기
smith: 피로 붉은 게 아니라 흙이 원래 붉은 벽돌이야. 성을 다시 지을 거라며?
me: 성은 무슨. 애들 잘 데가 필요해서 그래. 벽만 있으면 돼.
K camp|벽돌 가마터 차지하기
G camp|쓸 만한 붉은 벽돌 줍기|붉은 벽돌
B camp|두목 적월과 터 흥정하기
jeokwol: 우리 뒷마당에 성을 짓겠다고? 좋아! 대신 우리 애들도 거기 놀러 간다?
# 열두 명의 저녁
T inn|홍련에게 큰 솥 빌리기
inn: 애들 몇 명이야? 열둘? 그럼 솥은 스무 명짜리로 가져가. 애들은 금방 는다.
K desert|사막에 남은 아이 찾기
E desert|늦게 찾은 아이들 데려오기|아이들 마차
B desert|사막여제 사란에게 아이 하나 더 찾기
saran: 이 아이는 내가 키우려 했다. 네 품에서 도망치면 다시 데리러 오마.
>me: 안 도망쳐. 밥이 맛있거든. 내가 한 건 아니고.
# 돌을 던지는 마을
T granny|옥분에게 이마 상처 보이기
granny: 누가 던졌니? 애들이? 아니면 어른이?
me: 어른. 애들한테 던진 걸 내가 맞은 거야. 안 피했어. 뒤에 막내가 있어서.
K grave|혈교 묘를 파헤치는 무리 쫓기
D grave|이백 명의 묘 지키기|교도들의 묘
B grave:s_sorim|소림 혜원에게 염불 부탁하기
s_sorim: 이백 명 전부요? 할게요! 근데 다 끝나면 목이 쉴 테니까, 싸움은 지금 해요!
# 피를 보지 않는 무공
T healer|서하에게 피 안 나는 급소 배우기
healer: 혈교 무공은 피를 보고 강해지잖아요. 안 보고도 강해질 수 있을까요?
me: 애들이 내 낫을 보고 울었어. 그러니까 되게 만들어야지.
K marsh|피 없이 늪 쓸기
C marsh|칼등으로 연참 잇기
F marsh|옛 교주의 비밀방 찾기
B marsh|어머니 적련에게 새 무공 보이기
jeokryeon: 혈교의 초대 교주도 피를 무서워했단다. 그래서 칼등을 갈았지. 네가 찾은 게 진짜 혈교다.
# 첫 번째 담장
T merchant|묘월에게 창문 유리 사기
merchant: 성에 창문을 이렇게 많이 내? 적이 들여다볼 텐데.
me: 애들이 내다봐야지. 우리 옛날 성엔 창이 없었거든.
K coast|유리 모래 구하기
H coast|벽돌 값 떼먹은 장사꾼 잡기|벽돌 장사꾼
B coast|해적 여왕 흑교와 창틀 맞추기
heukgyo: 배에서 뗀 둥근 창이다. 폭풍 열 번을 견뎠지. 네 성이 무너져도 이건 남는다.
# 문패를 다는 날
T master|취노에게 문패 글씨 받기
master: 혈교라고 쓸 거냐, 고아원이라고 쓸 거냐?
me: 둘 다. 피로 이어진 게 아니라 밥으로 이어진 사이, 그걸 우린 혈이라고 부르기로 했어.
K bamboo|낙성식 노리는 살수 베기
D bamboo|새 문패 지키기|혈교 새 문패
B bamboo:s_hwasan|화산 백서린의 축하 받아 내기
s_hwasan: 매화 묘목을 가져왔습니다. 정파가 사파에게 주는 것이니, 받으려면 이기셔야 합니다. 체면이 있어서요.
## 어머니의 심장
# 멈춘 자장가
T inn|홍련에게 어머니 안부 묻기
inn: 적련 언니가 요새 밥을 안 먹어. 애들 재워 놓고 혼자 늪으로 돌아가더라.
me: 또 도망치는 거야. 그 여자는 아플 때마다 멀리 가.
K marsh|늪으로 돌아간 어머니 따라가기
G marsh|어머니가 흘린 머리꽂이 줍기|붉은 머리꽂이
B marsh|어머니의 거짓말 듣기
jeokryeon: 괜찮다. 심장이 좀 느려졌을 뿐이야. 가서 애들 밥이나 먹여라.
# 남은 박동
T healer|서하에게 어머니 맥 보이기
healer: 심장이 하루에 백 번씩 느려져요. 천마심이 자기 조각을 되찾아 가고 있어요.
me: 빌려준 걸 이제 와서 내놓으라고? 이자 쳐서 돌려주지, 낫으로.
K tomb|멈춘 심장의 기록 찾기
F tomb|심장 항아리의 기연 찾기
B tomb|황릉의 여제 진령에게 심장 만드는 법 묻기
jinryeong: 짐의 가슴에도 돌이 들었다. 심장은 만드는 것이 아니라 얻는 것이더라. 누가 주어야 한다.
# 도둑맞은 심장
T merchant|묘월에게 심장 경매 소식 듣기
merchant: 뒷장에 '혈마의 심장' 예약이 걸렸어. 산 사람 심장인데 벌써 값이 붙었다니까.
K bamboo|살막의 경매장 덮치기
H bamboo|입찰자 셋 혼내기|심장 입찰자
B bamboo|살막주 야희를 우리 편으로 사기
yahui: 난 입찰 안 했어. 파는 놈 잡으려고 온 거지. 그러니까 낫 좀 치워 줄래?
# 어머니가 도망친 이유
T granny|옥분에게 옛날 어머니 이야기 듣기
granny: 네 어미가 너를 여기 맡기려 했었다. 우리 집 앞에서 세 밤을 서 있었지. 결국 못 두고 가더라.
me: ...몰랐어. 나는 버려진 쪽인 줄 알았는데.
K forest|세 밤을 지샌 숲길 걷기
D forest|어머니의 옛 짐 지키기|낡은 보따리
B forest:s_haenam|해랑에게 엄마 찾는 법 배우기
s_haenam: 엄마가 멀리 가면 크게 불러요! 바다에선 그래요! 엄마아아! 이렇게요! 자, 싸우면서 연습!
# 두 사람의 심장
T smith|단야에게 붉은 실 받기
smith: 혈교 옛 책에 있던 거야. 두 사람 심장을 실로 이으면 반씩 나눠 뛴대. 진짜인지는 몰라.
me: 반씩이면 충분해. 난 원래 화가 많아서 두 배로 뛰거든.
K rift|천마심이 숨은 틈 찢기
C rift|심장이 터지게 싸우기
B rift:captain|시간을 멈춘 강하나 재촉하기
captain: 네 어머니의 시간을 잠시 멈췄다. 길게는 못 버틴다. 뛰어라, 사비연!
# 엄마라고 부르기
T master|취노에게 말문 여는 술 얻기
master: 술은 안 준다. 맨정신으로 해라. 두 글자다.
nar: 전쟁 한복판에서 적련이 쓰러졌다. 사비연은 붉은 실의 한쪽 끝을 제 가슴에 묶었다.
W 2|어머니가 있는 곳까지 뚫기
D war|이어지는 심장 지키기|붉은 실
B war:jeokryeon|심장에 남은 천마심 뜯어내기
jeokryeon: 비연아, 놓아라! 네 심장까지 멈춘다!
me: 싫어, 엄마.
>nar: 심장 하나가 두 사람 몫으로 뛰기 시작했다. 적련은 스무 해 만에 딸에게 혼났다.
## 사파 연합
# 갈 곳 없는 깃발들
T inn|홍련에게 이상한 손님 떼 소개받기
inn: 살막, 해적, 산적이 한 상에 앉아 있어. 싸우지도 않고. 너 기다린대.
jeokwol: 우리도 성에 넣어 줘! 정파는 정파끼리 놀잖아. 나쁜 놈들도 모임이 필요해!
K coast|해적과 산적의 자리다툼 말리기
G coast|찢어진 깃발 기워 모으기|깃발 조각
B coast|해적 여왕 흑교의 가입 시험
heukgyo: 연합주는 제일 센 사람이 한다. 그게 사파의 예의다. 덤벼라!
# 규율 열 줄
T granny|옥분에게 규율 봐 달라 하기
granny: 첫째, 밥부터 먹인다. 둘째, 설거지는 진 사람이. 셋째부터는 왜 비었니?
me: 싸우다 정하려고. 사파니까.
K desert|규율 어긴 놈들 쫓기
H desert|아이를 때린 자 처벌하기|규율 어긴 자
B desert|사막여제 사란의 규율 하나 받기
saran: 넷째 줄. 밤에 우는 자에게 이유를 묻지 말고 등불을 줄 것. 내가 받고 싶었던 것이다.
# 정파의 초대장
T merchant|묘월이 전한 초대장 읽기
merchant: 정파가 회의에 부른대. 함정일 확률 반, 진짜 회의일 확률 반. 도시락은 나온다더라.
K bamboo|회의장 가는 길의 매복 뚫기
C bamboo|한 명도 죽이지 않고 뚫기
B bamboo:s_mudang|무당 유청하의 문답 받기
s_mudang: 매복은 저희가 놓은 게 아닙니다. 그러나 매복을 놓은 자가 우리 안에 있습니다.
# 악당을 만드는 사람
T healer|서하에게 매복꾼 상처 보이기
healer: 이 사람들, 정파도 사파도 아니에요. 둘이 계속 싸우길 바라는 사람들이에요.
me: 싸움이 밥벌이인 놈들. 옛날에 우리 성을 무너뜨릴 때도 뒤에서 표를 팔았겠지.
K grave|무기 장사꾼의 창고 찾기
F grave|거래 장부 찾기
B grave:s_jongnam|종남 진소월과 장부 풀기
s_jongnam: 정파에 칼 천 자루, 사파에 칼 천 자루. 같은 가게, 같은 날. 이런 장부는 태워도 됩니다. 이긴 사람이요.
# 싸움을 파는 자
T smith|단야에게 부러지는 칼 받기
smith: 놈들이 판 칼이야. 백 번 휘두르면 부러지게 만들었어. 또 사라고. 대장장이의 수치다.
K tomb|무기고 부수기
D tomb|잡은 증인 지키기|겁먹은 회계사
B tomb:s_cheongseong|같은 표적 쫓는 은소소와 다투기
s_cheongseong: 그놈은 내 표적이야. 의뢰인이 삼백 명이거든. 전부 전쟁고아.
>me: 그럼 같이 가. 우리 애들도 의뢰인으로 넣어 줘. 열두 명 추가.
# 나란히 선 깃발
nar: 낙양벌에 정파의 깃발과 사파의 깃발이 나란히 섰다. 장사꾼은 그날 칼을 한 자루도 못 팔았다.
T master|취노를 심판으로 부르기
master: 정파와 사파의 씨름이라니. 내가 살다 살다 이런 심판을 다 본다. 자, 샅바 잡아라!
W 3|장사꾼의 용병 거점 치우기
C war|등을 맞대고 싸우기
B war:s_gaebang|개방 달래와 씨름 결승
s_gaebang: 결승전 상품이 돼지 한 마리래! 미안하지만 난 돼지 앞에선 친구가 없어!
## 피보다 진한 밥
# 아이들이 사라진 아침
T granny|옥분에게 빈 신발 받기
granny: 신발이 열두 켤레 그대로 있는데 애들이 없다. 자다가 걸어 나갔어. 맨발로.
me: ...부르는 소리를 들은 거야. 나도 어릴 때 들었어. 배고픈 애들한테만 들리는 소리.
K camp|맨발 자국 따라가기
G camp|아이들이 흘린 것 줍기|작은 장난감
B camp|두목 적월과 산을 뒤지기
jeokwol: 우리 애들도 다섯이 없어졌어! 내가 그놈 잡으면 진짜 나쁜 짓 할 거야!
# 부르는 목소리
T healer|서하에게 귀마개 받기
healer: 천마심은 외로운 사람을 불러요. 당신한테도 들릴 거예요. 흔들리면 이걸 껴요.
me: 필요 없어. 난 애들 목소리만 골라 들을 줄 알거든.
K rift|목소리의 길 거슬러 오르기
C rift|귀를 막고 싸우기
B rift:s_hyeongsan|곡비연과 부르는 노래 지우기
s_hyeongsan: 저 노래는 자장가를 훔친 거예요. 제가 진짜를 불러 볼게요. 들어 주실래요? 싸우면서요.
# 원수와 한 배
T inn|홍련의 방에서 설무연 마주하기|hero:cheonma
cheonma: 너는 나를 벨 권리가 있다. 아이들을 찾은 다음에 써라. 도망치지 않겠다.
me: 외상으로 달아 둘게. 지금은 앞장서.
K desert|천마심이 지나간 길 추적하기
E desert|탈진한 아이 여섯 옮기기|아이들 들것
B desert:mukryeon|묵련의 용서 거절하기
mukryeon: 성을 무너뜨린 날 나도 거기 있었다. 셈할 수 없는 빚이다.
>me: 용서는 안 해. 대신 벽돌 날라. 삼십 년쯤.
# 피의 이름으로
T smith|단야에게 날 세운 낫 받기
smith: 칼등만 쓰더니, 이번엔 날도 세워 달라고?
me: 배고픔은 피가 안 나잖아. 마음껏 벨 거야.
W 3|아이들이 갇힌 진지 열기
D war|깨어난 아이들 지키기|깨어난 아이들
B war:jeokryeon|어머니와 나란히 연습하기
jeokryeon: 같은 심장으로 싸우는 건 처음이지. 박자를 맞춰 보자. 봐주지 마라, 딸.
# 마지막 한 명
T master|취노에게 막내 소식 묻기
master: 열한 명은 왔다. 막내는 제 발로 산에 올라갔어. 그놈이 불쌍해서 밥을 갖다준다더라.
me: 막내가 제일 혈교답네. 가자. 식기 전에.
K peak|천마봉 뛰어오르기
H peak|아이를 막아선 그림자 베기|배고픈 그림자
F peak|막내의 발자국 찾기
nar: 눈 위에 작은 발자국이 있었다. 그 옆에 주먹밥 부스러기가 한 줄로 떨어져 있었다.
# 밥 먹는 사이
C peak|막내에게 닿을 때까지
D peak|막내가 밥을 다 먹일 때까지 지키기|막내와 주먹밥
B peak:jincheonma|진천마에게 규율 읽어 주기
cheonma: 이 아이는 나를 무서워하지 않는다. 내가 네 성을 먹었는데. 네 교도를 먹었는데.
me: 알아. 난 무섭고, 밉고, 지금도 베고 싶어. 근데 우리 규율 첫 줄이 뭐냐면.
>nar: '피를 보기 전에 밥부터 먹인다.' 막내가 먼저 외웠다. 적련이 따라 외웠다. 설무연이 고개를 숙였다.
>cheonma: ...한 그릇, 더 있느냐.
>me: 있어. 대신 설거지는 진 사람이 하는 거야.
>nar: 붉은 성의 창문에 불이 켜졌다. 규율의 마지막 줄은 아직 비어 있다. 다음에 온 아이가 쓰기로 했다.
`,jeomchang:`
1: 해가 짧아진 나라
## 열 번째 해
# 하늘에 뜬 가짜
T granny|옥분과 해 두 개 세기
granny: 내 눈이 침침해서 그런가, 해가 두 개로 보이는구나.
me: 아닙니다 어르신! 진짜 두 개입니다! 우리 조상님이 아홉 개 쏘셨는데 하나가 남았나 봅니다!
K desert|펄펄 끓는 사막 달리기
F desert|그늘 속의 기연 찾기
B desert|사막여제 사란과 해의 수 세기
saran: 내가 삼킨 것도 뱉은 것도 하나뿐이다. 저건 해가 아니야. 이빨이 있다.
# 해를 무서워하는 아이들
T healer|서하와 데인 아이 돌보기
healer: 두 번째 해에 데면 화상이 아니라 배가 고파져요. 빛을 쬔 만큼 허기가 지는 거예요.
me: 해가 밥을 빼앗다니! 해는 밥을 익히라고 있는 건데요!
K camp|그늘 막사 세울 자리 마련하기
E camp|아이들 그늘로 옮기기|차양 수레
B camp|두목 적월에게 차양 빌리기
jeokwol: 우리 산채 천막 다 가져가! 난 이미 탔어! 봐, 까맣지? 멋있지?
# 맞히지 못한 화살
T smith|단야에게 부러진 활 보이기
smith: 네 가문의 활이라고? 부러진 게 아니라 일부러 꺾었네. 마지막 화살을 안 쏘려고.
me: 조상님이 안 쏘셨다고요? 겁이 나서요? 그럴 리가요!
K tomb|조상의 무덤 찾기
G tomb|꺾인 화살 모으기|꺾인 화살
B tomb|황릉의 여제 진령에게 조상 이야기 듣기
jinryeong: 그 궁수는 마지막 해를 겨눴다가 활을 꺾었다. 해 안에 누가 앉아 있다고 하더군.
# 해 안의 사람
T master|취노에게 해 속 이야기 묻기
master: 예쁜이 아냐, 불은 혼자 있으면 더 크게 탄다. 봐 달라고.
me: 제 이름은 예린입니다! 예쁜이가 아니고요! 그런데 무슨 말씀인지는 알 것 같습니다.
K coast|해가 잠기는 바다로
C coast|노을까지 이어 치기
B coast:s_haenam|해남 해랑과 수평선까지 달리기
s_haenam: 저 해, 바다에 안 들어가려고 버둥거려요! 물이 무서운가 봐요! 나처럼 헤엄을 배우면 되는데!
# 거꾸로 쏘는 법
T merchant|묘월에게 거울 화살 사기
merchant: 맞히는 화살이 아니라 비추는 화살이야. 쏘면 상대가 자기 얼굴을 봐. 제일 아픈 화살이지.
K rift|빛이 휘는 틈에서 과녁 연습하기
H rift|빛을 접는 자 맞히기|빛 접는 자
B rift|추적대장 강하나의 과녁 시험
captain: 백 발 중 아흔아홉 발이 빗나갔다. 그런데 왜 웃지?
>me: 백 발째는 맞았으니까요! 점창은 원래 그렇게 합니다!
# 열 번째를 쏘지 않다
T inn|홍련에게 사다리 빌리기
inn: 하늘까지 닿는 사다리는 없어. 대신 천마봉이 제일 높잖아.
K peak|천마봉 꼭대기로
D peak|거울 화살 시위 지키기|거울 화살
B peak:saran|해에 홀린 사란 식혀 주기
saran: 두 번째 해가 나를 불렀다. 같은 냄새가 난다고. 외로운 불의 냄새가.
>nar: 양예린은 화살을 쏘았다. 가짜 해는 제 얼굴을 보고, 부끄러운 듯 산 뒤로 숨었다.
## 해를 훔친 문파
# 돌아온 고발장
T merchant|묘월에게 고발장 읽어 달라 하기
merchant: '점창파가 해를 숨겼다.' 어젯밤 다섯 마을에 똑같은 종이가 붙었어. 글씨가 예쁘네.
me: 억울함이 또 늘었습니다! 이번 생은 억울해서 못 살겠습니다! 아니, 살겠습니다!
K bamboo|종이 붙인 자 쫓기
G bamboo|고발장 떼기|고발장
B bamboo|살막주 야희에게 글씨 주인 묻기
yahui: 그 글씨? 네 사숙이잖아. 얼마 전에 우리한테 의뢰도 넣었어. 너희 문파를 지워 달라고.
# 사숙 양무진
T granny|옥분과 사숙 이야기하기
granny: 가문의 어른이 왜 제 집에 불을 지르려 할까?
me: 사숙은... 매일 활을 쏘셨는데 평생 한 번도 못 맞히셨습니다. 전 응원만 했습니다. 너무 크게요.
K forest|사숙의 연습장 찾기
F forest|만 발의 화살이 박힌 나무 찾기
B forest|구미호 아랑에게 사숙 소식 듣기
gumiho: 그 사람은 매일 울면서 쏘더라. 네가 응원하는 소리가 들릴 때마다 더 빗나갔지.
# 빗나간 응원
T healer|서하에게 사과하는 법 묻기
healer: 상대가 듣고 싶은 말이 아니라, 상대가 겪은 일을 먼저 말해 보세요.
me: 연습하겠습니다! 사숙, 매일 힘드셨지요! ...이렇게 크게 하면 안 되겠지요?
K marsh|사숙이 간 늪 건너기
C marsh|조용히 연참 잇기
B marsh:s_gongdong|공동 마연의 서툰 위로
s_gongdong: 못 맞히는 놈 마음은 내가 안다. 난 백 일 동안 매일 졌거든. 사과할 거면 맞을 각오로 해.
# 점창산의 밤
T inn|홍련의 등불 빌리기
inn: 등불은 왜? 거긴 해의 문파잖아.
me: 사숙은 어두운 데 계실 것 같아서요. 이번엔 소리 말고 등불만 들고 가겠습니다.
K grave|점창 옛 터 오르기
D grave|꺼지지 않는 등불 지키기|작은 등불
B grave:s_jeomchang|젊은 날의 사숙 허깨비와 겨루기
nar: 어둠 속에서 젊은 궁수 하나가 끝없이 활을 당겼다. 손가락에서 피가 났다. 과녁은 하늘이었다.
# 처음 맞은 화살
T smith|단야에게 큰 과녁 부탁하기
smith: 이렇게 큰 과녁이면 눈 감고도 맞히겠다. 놀리는 거라고 생각할걸?
me: 과녁 뒤에 제가 서겠습니다. 그럼 진심인 줄 아실 겁니다!
K desert|과녁 세울 모래밭 고르기
E desert|대형 과녁 나르기|집채만 한 과녁
B desert:s_hwasan|백서린에게 과녁 맡기기
s_hwasan: 과녁 뒤는 위험합니다. ...제가 먼저 이기면 옆으로 나오시는 겁니다.
>nar: 사숙의 화살이 과녁 한가운데에 박혔다. 예순 해 만이었다. 양예린은 소리치지 않고, 그냥 울었다.
# 해의 문파
T master|취노에게 사숙 소개하기
master: 예순 해를 빗맞히고도 활을 안 놨다고? 그건 못 쏘는 게 아니라 제일 끈질긴 거다.
W 2|점창의 깃발 다시 달기
C war|사숙과 함께 쏘기
B war|좌호법 묵련에게 고발장 돌려주기
mukryeon: 고발장을 붙이라고 꼬드긴 목소리가 있었다더군. 교주의 목소리였지만, 교주는 그날 국수를 먹고 있었다.
## 밤을 지키는 사람들
# 해가 싫은 사람
T healer|서하의 밤 진료 돕기
healer: 해가 돌아왔는데 창문을 안 여는 집이 있어요. 빛이 아픈 사람도 있거든요.
me: 빛이 아프다니요? 저는 평생 생각도 못 했습니다!
K grave|밤에만 나오는 이들 만나기
G grave|깨진 창문 조각 치우기|깨진 유리
B grave|백골 부인에게 어둠 배우기
baekgol: 해 뜨면 나는 사라져. 네 문파가 해를 부를 때마다 조금 무서웠어. 말은 안 했지만.
# 달을 겨눈 검
T granny|옥분과 달구경하기
granny: 달은 제가 빛나는 게 아니란다. 받은 빛을 나눠 주는 거지. 그래서 눈이 안 아파.
K bamboo|달빛 아래 수련하기
C bamboo|소리 없는 연참
B bamboo:s_mudang|유청하에게 음의 검 배우기
s_mudang: 해의 검은 눈이 부십니다. 상대가 볼 수 있을 만큼만 비추어 보십시오.
# 반딧불 상단
T inn|홍련에게 밤길 손님 맡기
inn: 밤에만 장사하는 상단이 도적한테 털렸대. 낮에는 못 다니는 사람들이라 신고도 못 해.
me: 점창이 호위하겠습니다! 아, 작은 소리로 말하겠습니다. 점창이 호위하겠습니다.
K coast|밤 항구 순찰하기
E coast|반딧불 상단 호위하기|반딧불 상단
B coast|해적 여왕 흑교의 밤눈 시험
heukgyo: 뱃사람은 해보다 별을 더 믿는다. 낮에는 다 똑같은 물이거든.
# 그림자 문파의 부탁
T merchant|묘월에게 비밀 편지 받기
merchant: 청성에서 왔어. 불빛에 비추면 글씨가 사라지는 편지야. 넌 아마 세 번 실패할걸?
K tomb|그림자 속 길 찾기
F tomb|불을 끄고 기연 찾기
B tomb:s_cheongseong|은소소와 어둠 속에서 겨루기
s_cheongseong: 어두운 데서 싸우자고 불렀어. 넌 소리만 안 내면 꽤 강할 것 같아서.
>s_cheongseong: 다섯 번 소리 질렀어. 그래도 이겼네. 약간 억울하다.
# 두 개의 하늘
T smith|단야에게 밤하늘 색 검집 받기
smith: 해 문양 안쪽에 별을 새겼어. 겉은 그대로니까 사숙한테는 말하지 마.
K rift|낮과 밤이 붙은 곳 지나기
H rift|경계를 허무는 자 잡기|경계 허무는 자
B rift|추적대장 강하나와 시차 맞추기
captain: 이곳은 항상 새벽 네 시다. 나는 여기서 제일 일을 잘한다. 아무도 말을 안 거니까. ...외롭지는 않다.
# 밤을 지키는 봉화
nar: 낙양벌의 밤, 점창의 봉화가 처음으로 작게 타올랐다. 지키는 이들이 서로를 알아볼 만큼만.
T master|취노와 불침번 서기
master: 밤새 불 지키는 놈이 있어야 새벽이 온다. 졸지 마라, 예쁜아.
D war|새벽까지 작은 봉화 지키기|작은 봉화
W 2|밤 사이 거점 되찾기
B war:yahui|잠 못 드는 야희의 불침번 상대
yahui: 봉화가 작으니까 좋네. 옆에 앉아도 안 들켜. 잠깐 졸게, 한 판만 하고.
## 해를 품는 법
# 가짜 해의 이름
T granny|옥분과 숨은 해 찾아보기
granny: 천마봉 뒤에 숨은 해 말이다. 요새는 밤에 몰래 나와서 우리 집 부엌을 들여다보더라.
me: 배가 고픈 해라니! 그건 설무연 님이 내려놓은 배고픔 아닙니까!
K forest|해가 들여다본 집들 돌아보기
D forest|부엌 불씨 지키기|부엌 불씨
B forest:gumiho|불에 덴 아랑 식히기
gumiho: 그 해가 나한테 물었어. 꼬리가 아홉이면 안 외롭냐고. 하나도 안 외롭다고 했더니 화를 내더라.
# 화살을 모으다
T inn|홍련에게 화살 모금함 놓기
inn: 문파마다 화살 한 대씩? 이걸로 해를 쏘게?
me: 아닙니다! 화살 하나하나에 저녁 초대장을 묶을 겁니다!
K camp|초대장 화살 모으러 다니기
G camp|문파의 화살 받기|초대장 화살
B camp|두목 적월의 삐뚤빼뚤한 초대장 받기
jeokwol: 글씨 처음 써 봤어. '고기 잇슴.' 맞게 썼지?
# 천마의 화살 한 대
T master|취노의 상에서 설무연에게 화살 받기|hero:cheonma
cheonma: 내 것도 한 대 넣어 다오. 뭐라고 적어야 할지 몰라서... '나도 여기 있다'고 적었다.
me: 제일 좋은 문장입니다! 제가 본 것 중에 제일요!
K desert|바람을 읽는 연습하기
C desert|천 발의 연습
B desert|사막여제 사란에게 높이 쏘는 법 배우기
saran: 멀리 쏘려면 화내지 마라. 화난 화살은 땅으로 떨어진다. 짐이 오래 해 봐서 안다.
# 해 뜨는 쪽의 전쟁
T smith|단야에게 이은 활 받기
smith: 조상님이 꺾은 활, 내가 이었어. 천 년 만에 다시 당겨 봐.
W 3|활 쏠 언덕 되찾기
E war|초대장 화살 나르기|천 대의 화살
B war:jinryeong|천 년 전 궁수를 기억하는 여제
jinryeong: 그 궁수는 활을 꺾고 짐에게 와서 울었다. 불러 줄 이름을 몰라 못 불렀다고. 너는 아느냐?
>me: 압니다. 배고픔이요. 그리고 오늘부터는 손님이라고 부를 겁니다!
# 사숙의 백한 발째
T healer|서하에게 사숙 손 붕대 부탁하기
healer: 사숙님이 같이 가신대요. 손이 떨리시는데 말려도 안 들으세요. 누굴 닮았는지.
K peak|천마봉 활터로 오르기
F peak|조상의 마지막 발자국 찾기
H peak|햇살을 가린 자 베기|햇살 가린 자
nar: 바위 위에 천 년 전 발자국이 있었다. 양예린의 발이 꼭 맞았다. 사숙의 발은 조금 컸다.
# 해에게 보내는 저녁 초대
K peak|활시위 앞 비우기
C peak|천 대의 화살 쏘기
B peak:jincheonma|타오르는 진천마에게 닿기
cheonma: 또 쏘러 왔느냐. 천 년 전에도 너희는 나 같은 것을 아홉이나 쏘았다.
me: 죄송합니다! 이번엔 다릅니다! 읽어 주십시오! 천 대 전부, 오시라는 말입니다!
>nar: 화살은 하나도 꽂히지 않았다. 꽃처럼 내려앉아 저마다 종이를 펼쳤다. '고기 잇슴'이 제일 먼저 읽혔다.
>cheonma: ...'잇슴'은 틀렸다.
>me: 와서 고쳐 주십시오! 저녁은 해가 진 다음입니다!
>nar: 그날부터 저녁노을은 조금 더 오래 탄다. 밥 짓는 시간을 벌어 주려는 것이라고, 점창파는 믿는다.
`,gaebang:`
1: 사흘 굶은 날
## 거지들의 나라
# 방주가 된 달래
T master|취노에게 타구봉 떠맡기
master: 이 막대기는 방주의 상징이다. 나는 허리가 아파서 이만. 이제부터 네가 방주다.
me: 허리가 아픈데 왜 뛰어가세요!
K camp|새 방주를 시험하는 거지 떼 상대하기
G camp|거지들의 신분 매듭 모으기|아홉 매듭
B camp|두목 적월의 가입 신청 받기
jeokwol: 산적 그만두고 거지 할래! 거지가 더 잘 먹더라!
me: 그건 우리가 더 열심히 빌어먹어서 그래.
# 밥이 사라지는 마을
T inn|홍련의 빈 쌀독 들여다보기
inn: 도둑이 아니야. 솥에 밥이 있는데 뚜껑 열면 비어 있어. 냄새만 남고.
me: 설무연 언니가 두고 온 배고픔이네. 내가 그 언니 배 속을 좀 알거든.
K forest|밥 냄새 따라가기
D forest|마지막 밥솥 지키기|마지막 밥솥
B forest|구미호 아랑의 도시락 되찾기
gumiho: 내 도시락도 없어졌다. 유부초밥이었는데. 누구든 가만 안 둬.
# 천 개의 밥그릇
T granny|옥분에게 금 간 그릇 받기
granny: 깨진 그릇도 가져가렴. 붙이면 국은 못 담아도 떡은 담는다.
K desert|사막 거지 모으기
E desert|그릇 천 개 나르기|그릇 수레
B desert|사막여제 사란에게 동냥하기
saran: 짐에게 손을 내미는 자는 처음이다. 무엇을 주면 되느냐?
me: 뭐든요. 진짜 뭐든 돼요. 단추도 받아요.
# 왕초들의 회의
T merchant|묘월에게 회의장 빌리기
merchant: 팔도 왕초 여덟이 한자리에? 회의장 값은 안 받을게. 대신 구경은 할래.
K coast|항구 왕초의 텃세 넘기
H coast|밥값 떼먹은 왕초 셋 혼내기|버릇없는 왕초
B coast|해적 여왕 흑교를 증인으로 세우기
heukgyo: 거지 왕초가 여덟 명이나 되는데 하나같이 나보다 말이 많다. 때려서 조용히 시켜도 되나?
# 굶는 연습
T healer|서하에게 야단맞기
healer: 사흘을 또 굶었다고요? 일부러?
me: 잊어버릴 뻔했거든. 배고픈 게 어떤 건지. 방주가 그걸 잊으면 안 되잖아.
K grave|텅 빈 배로 사당 가기
C grave|배고픈 채로 연참하기
B grave|백골 부인과 굶은 이야기 나누기
baekgol: 삼백 년 굶은 나랑 사흘 굶은 너랑, 배고픈 건 똑같더라. 길이는 상관없나 봐.
# 거지의 나라가 서다
T master|취노를 다시 잡아 오기
master: 방주 노릇 할 만하냐? 난 삼십 년 했는데 하루도 안 편했다.
K tomb|왕초들과 황릉 빈터 차지하기
F tomb|솥 걸 자리 찾기
B tomb|황릉의 여제 진령과 이웃 되기
jinryeong: 짐의 능 앞에 거지의 나라라니. ...세금은 걷느냐?
>me: 네. 하루에 한 번, 옆 사람 밥 먹었는지 물어보는 거요.
## 그릇의 고향
# 그릇에 난 금
T smith|단야에게 밥그릇 보이기
smith: 이건 흙이 아니야. 하늘에서 떨어진 돌로 빚었네. 금이 간 데서 소리가 난다.
me: 배에서 나는 소리 같은데? 꼬르륵?
K rift|그릇이 가리키는 틈으로
G rift|하늘 돌 조각 줍기|하늘 돌 조각
B rift|추적대장 강하나에게 그릇 감정받기
captain: 제작 연도, 측정 불가. 용도, 불명. 냄새, 누룽지. ...이상이다.
# 첫 번째 거지
T granny|옥분에게 옛날이야기 조르기
granny: 옛날 옛적, 하늘의 부엌에서 쫓겨난 선녀가 있었단다. 밥을 퍼 주다 솥을 비웠거든.
me: 그 선녀가 우리 방파 시조구나! 어쩐지 우리가 밥 앞에서 우아하더라.
K bamboo|시조의 첫 움막 찾기
F bamboo|움막 아궁이 뒤지기
B bamboo:s_ami|아미 정연과 약밥 겨루기
s_ami: 그 선녀 이야기, 저희 문파에도 있어요. 다만 저희는 의원이었다고 하죠. 이긴 쪽이 원조입니다.
# 채워지지 않는 그릇
T inn|홍련에게 술독 빌려 부어 보기
inn: 술 열 독을 부었는데 안 차? 너 이걸로 장사하면 안 된다, 진짜.
K marsh|그릇이 우는 늪 걷기
D marsh|그릇이 말할 동안 지키기|우는 밥그릇
B marsh|혈마 적련에게 그릇 울음 풀이 듣기
jeokryeon: 이건 배고픈 게 아니다. 아기가 엄마를 찾을 때 우는 소리야. 나는 안다.
# 하늘의 부엌
T merchant|묘월에게 하늘 가는 표 사기
merchant: 하늘 부엌은 문 닫은 지 오래야. 그래도 갈래? 돌아오는 표는 네가 벌어.
K rift|구름 위 부엌 오르기
C rift|부엌 귀신들 쫓기
H rift|하늘 솥 훔친 자 잡기|솥 도둑
B rift:s_gollyun|구름길에서 헤매는 소하린 만나기
s_gollyun: 하늘 부엌요? 저 거기 세 번 지나갔어요! 그게 부엌인 줄 몰랐어요! 설거지가 쌓여 있던데!
# 시조의 설거지
T master|취노에게 설거지 배우기
master: 밥 얻어먹는 놈의 무공 중 으뜸은 설거지다. 이건 비급에도 안 적었다.
me: 스승님이 하기 싫어서 안 적은 거잖아요.
K coast|하늘 솥 씻을 물 긷기
E coast|바닷물 나르기|물독 수레
B coast:s_haenam|해랑과 솥 닦기 겨루기
s_haenam: 내가 바다로 헹굴게요! 비켜요! 파도 간다아!
# 되돌아온 온기
T granny|옥분에게 불씨 얻기
granny: 우리 집 아궁이 불씨는 백 년도 넘었다. 시집올 때 품고 왔지. 가져가렴.
K peak|차가운 산에서 불씨 지키기
D peak|하늘 솥의 불 지키기|하늘 솥
B peak:cheonma|설무연과 그릇 두 짝 맞추기
cheonma: 내 그릇과 네 그릇, 붙이니 솥이 되는군. 스승은 처음부터 둘이 같이 먹으라고 준 것이었다.
>me: 그걸 삼십 년 동안 말을 안 했다고요? 스승님 어디 갔어요!
## 배부른 자들의 전쟁
# 금으로 된 밥
T merchant|묘월에게 황금 상단 소문 듣기
merchant: 온 나라 쌀을 사들이는 상단이 있어. 값이 열 배가 되면 팔겠대. 그 전엔 창고에서 썩히고.
me: 쌀을 썩혀? 그건 도둑질보다 나쁜 거야.
K camp|쌀 창고 가는 길 뚫기
G camp|썩기 직전의 쌀자루 구하기|쌀자루
B camp|두목 적월과 옛 솜씨 살리기
jeokwol: 털어도 되는 창고라고? 진짜? 나 지금 심장이 막 뛰어!
# 배부른 얼굴
T healer|서하에게 창고 주인 병 듣기
healer: 그 사람은 하루에 열두 끼를 먹는대요. 그런데 뼈만 남았대요. 허심병이에요.
K desert|상단의 사병 물리치기
F desert|숨은 쌀 창고 찾기
B desert:s_jongnam|종남 진소월과 쌀값 매기기
s_jongnam: 쌀 한 되의 바른 값. 사는 사람도 파는 사람도 안 우는 값입니다. 계산이 끝날 때까지 놀아 드리죠.
# 줄을 서는 무공
T granny|옥분과 배급표 만들기
granny: 줄은 노인하고 애들부터. 새치기하는 놈은 내가 맡으마.
me: 할머니 지팡이가 우리 타구봉보다 빨라.
K bamboo|배급 줄 어지럽히는 자 막기
D bamboo|배급 줄 지키기|만 명의 줄
B bamboo:s_sorim|두 번 줄 선 소림 혜원 잡기
s_sorim: 저, 저는 두 번 선 게 아니라 한 번을 길게 선 거예요! 봐주세요! 만두가 너무 맛있었어요!
# 창고지기의 고백
T inn|홍련의 객잔에서 상단주 만나기
inn: 저기 구석에 앉은 말라깽이가 천하 제일 부자래. 물만 시켰어. 돈이 아깝다고.
nar: 상단주가 말했다. '어릴 때 굶었소. 그래서 다시는 안 굶으려고 모았소. 아무리 모아도 그날이 안 지워지오.'
K tomb|쌀을 노리는 도굴꾼 쫓기
C tomb|쌀자루 메고 싸우기
B tomb|여제 진령에게 창고 비우는 법 듣기
jinryeong: 짐은 쌀 만 석과 함께 묻혔다. 한 톨도 못 먹었다. 그자에게 짐의 창고를 보여 주어라.
# 만 석의 밥상
T smith|단야에게 산만 한 솥 맞추기
smith: 이 솥이면 목욕도 하겠다. 뚜껑은 네 거지들 백 명이 들어야 해.
K coast|솥 실은 배 맞이하기
E coast|산만 한 솥 굴리기|산만 한 솥
H coast|밥상에 독 타려는 자 잡기|독 타는 자
nar: 상단주가 제 손으로 창고 문을 열었다. 그날 그는 거지들 틈에서 한 그릇을 비우고, 처음으로 배부르다 했다.
B coast:s_gongdong|공동 마연과 많이 먹기 결승
s_gongdong: 백 일 산다던 사람한테 밥 겨루기를 걸다니. 후회하게 해 주지. 다섯 그릇 먼저 시작한다!
# 거지 만 명, 앞으로
T master|취노에게 방주 도장 받기
master: 도장은 감자로 팠다. 배고프면 먹어라. 다시 파면 된다.
W 3|쌀길 막은 거점 치우기
C war|밥심으로 싸우기
B war|좌호법 묵련과 군량 나누기
mukryeon: 우리 병사도 굶고 있다. 적에게 쌀을 달라는 말은... 셈에 없던 말인데.
>me: 줄 서면 준다니까요. 새치기만 하지 마요.
## 마지막 한 그릇
# 두 번째 빈 솥
T inn|홍련과 텅 빈 하늘 솥 보기
inn: 어젯밤 솥이 비었어. 만 명 치 밥이 통째로. 그리고 이게 있더라.
nar: 솥 바닥에 손톱으로 긁은 글씨가 있었다. '더.'
K forest|배고픔의 발자국 쫓기
F forest|긁힌 바위 밑 기연 찾기
B forest:s_hwasan|꽃밥 나누러 온 백서린
s_hwasan: 매화를 얹은 밥입니다. 모양만 예쁘다는 말씀은, 이긴 다음에 하십시오.
# 언니의 부탁
T master|취노와 설무연의 밥상에 끼기|hero:cheonma
cheonma: 저것은 나다. 내가 버린 나. 나는 밥을 얻었는데 저것은 아직 못 얻었다. 염치없지만, 도와 다오.
me: 염치는 거지가 제일 많아. 그래서 부탁도 잘 들어줘.
K marsh|천마심이 먹은 늪 건너기
G marsh|버려진 밥그릇 줍기|버려진 밥그릇
B marsh:jeokryeon|배고픔에 물린 적련 먹이기
jeokryeon: 물러서라! 내가 너를 먹을지도 모른다! ...그 냄새, 된장이냐?
# 만 명의 한 숟갈
T granny|옥분과 숟가락 모으기
granny: 십시일반이라고 했다. 열이면 한 그릇, 만이면 얼마냐?
me: 천 그릇이요! 그럼 그놈도 배부르겠다!
K desert|숟가락 모으러 다니기
E desert|만 명의 숟갈 밥 나르기|한 숟갈씩 모은 밥
D desert|모은 밥 지키기|만 숟갈 밥
B desert:s_hyeolgyo|혈교 사비연의 열두 숟갈 받기
s_hyeolgyo: 우리 애들이 한 숟갈씩 냈어. 흘리면 죽어. 진짜로.
# 밥그릇 앞의 결투
T smith|단야에게 숟가락 봉 받기
smith: 타구봉 끝을 숟가락으로 바꿔 달라는 놈은 네가 처음이다. 마지막이면 좋겠고.
W 3|밥 나를 길 열기
C war|숟가락으로 천하 제패하기
B war:s_jeomchang|양예린의 큰 응원 막기
s_jeomchang: 달래 방주님! 힘내십시오! 응원하겠습니다! 온 힘으로! 귀 막지 마십시오!
# 빈 그릇의 산
T healer|서하에게 체하지 않는 약 받기
healer: 삼십 년 굶은 배에 갑자기 밥을 넣으면 탈 나요. 천천히, 미음부터요.
K peak|빈 그릇이 쌓인 산길 오르기
H peak|그릇을 핥는 귀신 달래기|그릇 귀신
F peak|언니가 숨겨 둔 누룽지 찾기
nar: 천마봉에는 삼십 년 치 빈 그릇이 쌓여 있었다. 하나하나 깨끗이 핥은 자국이 있었다.
# 같이 먹자
K peak|밥상 차릴 자리 치우기
D peak|밥 뜸 들이는 동안 지키기|뜸 드는 밥
B peak:jincheonma|진천마 앞에 밥상 차리기
cheonma: 더. 더. 더. 천하를 다오. 하늘도 다오. 그래도 나는 배가 고프다.
me: 알아. 나도 사흘 굶었을 때 그랬어. 근데 있잖아, 뭘 먹느냐가 아니더라.
>me: 누구랑 먹느냐더라. 옆에 앉아. 자리 비워 놨어.
>nar: 만 명이 한 숟갈씩 뜬 밥이 진천마 앞에 놓였다. 진천마는 숟가락을 들고, 달래의 빈 그릇에 먼저 덜어 주었다.
>cheonma: ...같이.
>me: 응. 같이.
>nar: 그날 천하에서 배고프다고 말한 사람은 하나도 없었다. 다음 날은 다시 있었다. 그래서 달래는 다음 날도 밥그릇을 들고 나섰다.
`},gv={sorim:`
1: 불탄 장경각
## 백여덟 번째 계율
# 만두 반입 금지
T master|취노에게 새 계율 하소연하기
master: 만두 반입 가능 현판이 하루 만에 떼였다고? 그 절도 참 부지런하구나.
me: 새로 오신 계율원주 스님이요, 냄새만 나도 벌을 주세요! 저 지금 백팔배 하고 도망 나왔어요!
K bamboo|벌로 받은 물 긷기 길 뚫기
G bamboo|떼인 현판 조각 찾기|현판 조각
B bamboo|살막주 야희의 만두 심부름
yahui: 만두 하나에 정보 하나. 계율원주는 어릴 때 절 앞에서 만두를 팔던 애였어.
# 웃지 않는 스님
T inn|홍련에게 옛 만두집 묻기
inn: 삼십 년 전에 절 앞에 만두집이 있었지. 불이 나서 없어졌어. 딸 하나만 살아남고.
me: 그 딸이 계율원주 스님... 그래서 냄새를 못 견디시는 거구나.
K grave|만두집 옛 터 지키기
F grave|그을린 화덕 밑 살피기
B grave|백골 부인에게 화재 날 묻기
baekgol: 그날 불 속에서 누가 노래를 불렀어. 배고프다, 배고프다. 사람 목소리가 아니었지.
# 계율을 어긴 밤
T healer|서하와 불면증 스님 돌보기
healer: 계율원주 스님이 삼십 년 동안 밤에 못 주무셨대요. 불 냄새가 난다고요.
K forest|한밤의 약초 캐기
C forest|졸음 쫓는 봉술 연습
B forest:s_hyeongsan|곡비연에게 자장가 부탁하기
s_hyeongsan: 자장가요? 그런데 스님이 노래도 금지하셨다면서요. 들키면 같이 벌받는 거예요?
# 불 속의 노래
T smith|단야에게 그을린 종 고치기
smith: 만두집에 걸렸던 종이네. 안쪽에 이빨 자국이 있어. 불이 물어뜯은 것처럼.
me: 배고픈 불이라니! 설무연 님에게서 나온 그것이 삼십 년 전에도 있었던 거예요!
K marsh|타지 않는 늪 건너기
D marsh|그을린 종 지키기|만두집 종
B marsh|혈마 적련에게 불의 정체 듣기
jeokryeon: 그날 천마는 열 살이었다. 만두 하나를 훔치려다 들켰지. 불은 그 아이의 배고픔이 낸 것이다. 본인도 모르게.
# 만두 재판
T granny|옥분에게 만두 빚는 법 배우기
granny: 옛 만두집 맛은 내가 안다. 부추를 이만큼, 눈물은 요만큼 넣어라.
me: 눈물은 왜요?
granny: 양파 때문이지, 뭐겠냐.
K camp|재료 도둑 쫓기
E camp|만두 재료 나르기|만두 재료 수레
B camp|두목 적월을 시식단에 넣기
jeokwol: 스님, 이거 진짜 고기 없어요? 없는데 왜 맛있어요? 저 출가할래요!
# 백여덟 번째 줄
T master|취노에게 계율 한 줄 받아 적기
master: 계율은 백일곱 줄인데 백여덟 번째가 비었더라. 뭘 적을 거냐?
K peak|계율원주가 간 산 오르기
H peak|배고픈 불씨 끄기|배고픈 불씨
B peak:s_sorim|불 앞에 선 옛날의 자신
nar: 불길 속에서 또 하나의 혜원이 만두를 쥐고 울고 있었다. 훔친 것을 못 놓는 손이었다.
>me: 백여덟 번째 줄, 정했어요. '배고픈 사람이 만두를 훔치면, 하나 더 준다.'
>nar: 계율원주는 삼십 년 만에 만두를 먹었다. 짜다고 했다. 그리고 웃었다.
## 사라진 나한들
# 빈 자리 열여덟
T inn|홍련에게 나한 십팔 인 행방 묻기
inn: 덩치 큰 스님 열여덟 명? 한 명씩 와서 다들 같은 걸 물었어. '여기가 어디입니까.'
K desert|길 잃은 나한 찾기
G desert|염주 알 줍기|나한의 염주 알
B desert|사막여제 사란의 정원사 되찾기
saran: 저 중은 물 한 번 안 흘리고 선인장을 길렀다. 정들었는데 데려가느냐.
# 이름을 잊은 스님들
T healer|서하와 나한의 머리 살피기
healer: 머리는 멀쩡해요. 누가 스님들의 '왜'를 가져갔어요. 왜 수련하는지, 왜 참는지요.
me: 저도 가끔 왜 참는지 모르겠는데... 그건 병 아니죠?
K coast|항구에서 짐 지는 나한 데려오기
E coast|나한들 태운 배 끌기|나한들의 배
B coast|해적 여왕 흑교에게 품삯 받아 주기
heukgyo: 저 스님 셋이 우리 배를 통째로 들어 옮겼다. 돌려주기 아깝군. 품삯은 만두로 달라더라.
# 왜냐고 묻는 돌
T master|취노에게 쓸데없는 질문하기
master: 왜 사느냐고? 밥 때가 되니까 산다. 다음 질문.
K tomb|나한들이 새긴 벽 읽기
F tomb|벽 뒤의 경전 찾기
B tomb:s_gaebang|개방 달래와 선문답하기
s_gaebang: 개가 불성이 있냐고? 우리 개는 누룽지가 있어. 그게 더 중요하지 않아?
# 텅 빈 법당
T granny|옥분에게 절 청소 부탁받기
granny: 법당이 비면 먼지가 주지 노릇을 한다. 빗자루는 거기 있다.
K rift|틈에 갇힌 법당 되찾기
D rift|부처님 눈 지키기|눈 없는 불상
C rift|빗자루로 연참 잇기
B rift|추적대장 강하나와 반성문 쓰기
captain: 나도 가끔 왜 쫓는지 잊는다. 여기 앉으면 기억이 나나? 다리가 저린데.
# 열여덟 번째 나한
T smith|단야에게 몽둥이 열여덟 개 받기
smith: 열일곱 개는 새것, 하나는 네 사형 거야. 불에 타다 만 걸 살렸어.
me: 사형이... 열여덟 번째 나한이셨군요. 저한테는 그냥 책 읽어 주는 분이었는데.
K marsh|사형이 쉬는 암자 가기
H marsh|나한의 '왜'를 쥔 자 잡기|답 도둑
B marsh:s_jongnam|종남 진소월의 이유 듣기
s_jongnam: 저는 이유를 장부에 적습니다. 잊으면 펴 보면 되니까요. 소림은 왜 안 적습니까?
# 대답
nar: 낙양벌에 나한 열여덟이 다시 섰다. 저마다 다른 대답을 들고. 하나는 어머니, 하나는 고요, 하나는 그냥 만두였다.
T healer|서하에게 다친 나한 맡기기
healer: 이 스님, 배에 칼이 스쳤는데 만두 덕에 안 뚫렸어요. 옷 속에 열 개나 넣어 두셨더라고요.
W 3|나한진 세우기
C war|열아홉 번째 나한으로 싸우기
B war|좌호법 묵련의 물음에 답하기
mukryeon: 너는 왜 싸우지, 꼬마 스님. 살생도 못 하면서.
me: 밥 먹으러 갈 사람이 줄지 않게 하려고요. 저 그거 하나는 확실해요.
## 훔친 부처
# 도둑이 된 혜원
T merchant|묘월에게 도난 소식 듣기
merchant: 소림 금불상이 사라졌대. 용의자 그림이 돌아. 볼에 만두 넣은 여자. 이거 너지?
me: 저 아니에요! 볼은... 볼은 맞는데 저 아니에요!
K camp|현상금 사냥꾼 피해 다니기
G camp|찢긴 수배 전단 떼기|수배 전단
B camp:s_cheongseong|청성 은소소의 추적 받기
s_cheongseong: 의뢰받았어. 근데 넌 금불상 안 훔칠 것 같아. 먹을 수가 없잖아.
# 금불상의 무게
T smith|단야에게 금값 묻기
smith: 그 불상을 녹이면 쌀이 만 섬이야. 훔친 놈이 욕심쟁이인지 부처인지는 만나 봐야 알지.
K bamboo|금가루 흔적 따라가기
F bamboo|도둑의 은신처 찾기
B bamboo|살막주 야희의 고백 듣기
yahui: 우리가 옮겼어. 의뢰인은 너희 방장 스님. 이번엔 진짜야. 도장도 찍었어.
# 방장의 거짓말
T healer|서하에게 마을 사정 듣기
healer: 산 아래 마을에 흉년이 들었어요. 방장 스님이 불상을 녹여 쌀을 사려 하셨는데, 원주들이 막았대요.
me: 그래서 도둑맞은 척하신 거예요? 거짓말은 넷째 계율인데!
K desert|쌀 상단 마중하기
E desert|쌀 수레 지키기|방장의 쌀 수레
B desert:s_ami|아미 정연과 거짓말 처방 나누기
s_ami: 저도 환자에게 거짓말할 때가 있어요. '하나도 안 아파요' 같은 것. 계율로는 몇 번째죠?
# 부처님 자리에 앉은 것
T granny|옥분과 빈 좌대 보러 가기
granny: 불상이 없는데 절하는 사람이 더 늘었더라. 다들 뭘 보고 절하는 게냐?
K grave|좌대에 몰린 귀신 살피기
D grave|빈 좌대 지키기|빈 좌대
B grave:jinryeong|좌대에 앉은 여제 내려오게 하기
jinryeong: 앉아 보니 불편하군. 만인이 나에게 배고프다고 한다. 부처는 매일 이것을 듣느냐.
# 쌀 한 톨의 부처
T inn|홍련과 쌀죽 끓이기
inn: 금불상 팔아 쑨 죽이라니, 맛이 귀해서 남길 수가 없네.
K tomb|금불상 되찾으려는 자 막기
H tomb|불상 장사꾼 잡기|불상 장사꾼
C tomb|죽 식기 전에 끝내기
B tomb:s_jeonjin|전진 능설화와 불상 기억하기
s_jeonjin: 금불상의 얼굴을 아무도 기억 못 합니다. 저만 적어 두었습니다. '웃고 있었음. 약간 배고파 보였음.'
# 나무로 깎은 웃음
T master|취노에게 나무토막 받기
master: 불상 깎을 나무다. 내 지팡이였는데 나는 안 넘어지면 되지.
nar: 혜원은 전쟁터의 천막에서 밤새 나무를 깎았다. 볼이 불룩한 부처가 나왔다.
W 2|나무 부처 모실 자리 열기
D war|나무 부처 지키기|볼 불룩한 부처
B war:s_mudang|유청하의 절 받기
s_mudang: 이 부처님은 볼에 무엇을 넣고 계십니까? 아, 자비라고요. 고기 냄새가 나는 자비군요.
## 만두 한 개의 우주
# 배고픈 부처
T granny|옥분과 텅 빈 시주함 보기
granny: 나무 부처 앞에 둔 밥이 매일 없어진다. 쥐가 아니야. 그릇까지 씻어 놨거든.
me: 그릇을 씻는 도둑이면... 설무연 님이 버린 배고픔이 절에 다니나 봐요!
K forest|밥 가져간 자국 쫓기
G forest|씻은 그릇 되찾기|씻은 그릇
B forest|구미호 아랑과 밤손님 기다리기
gumiho: 그 녀석, 나랑 눈이 마주치니까 만두를 놓고 도망갔다. 착한 건지 겁이 많은 건지.
# 천마의 백팔배
T master|취노와 절하는 설무연 지켜보기|hero:cheonma
cheonma: 삼십 년 전 그 만두집에 절을 하러 왔다. 백팔 번으로는 모자라더군.
me: 계율원주 스님이 그랬어요. '이천 번쯤 하면 만두 준다'고요. 그게 용서래요.
K marsh|불난 날의 기억 걷기
F marsh|타다 남은 만두 틀 찾기
B marsh:mukryeon|교주의 절을 막는 묵련 달래기
mukryeon: 교주께서 무릎을 꿇으신다. 천하가 거꾸로 섰다. 나는... 나도 꿇어야 하나?
# 우주를 한 입에
T smith|단야에게 가장 큰 찜통 받기
smith: 만두 하나 찔 찜통이 집채만 해야 한다고? 만두를 얼마나 크게 만들 건데!
K coast|바다 건너 밀가루 받기
E coast|밀가루 배 끌기|밀가루 더미
B coast:s_haenam|해랑과 반죽 밟기
s_haenam: 반죽은 파도처럼 밟는 거예요! 으쌰! 으쌰! 넘어져도 안 아파요!
# 나한진, 반죽을 지켜라
T healer|서하에게 화상약 받기
healer: 찜통 김에 델 수 있어요. 약은 허리춤에, 만두는 볼에. 순서 바꾸지 마시고요.
W 3|찜통 놓을 언덕 되찾기
D war|집채만 한 만두 지키기|집채만 한 만두
C war|김이 오를 때까지
B war:s_gongdong|한 입만 달라는 마연 막기
s_gongdong: 백 일 넘게 살았더니 별걸 다 본다. 저거 한 입만. 딱 한 입만! 안 되면 주먹으로 말하자!
# 산으로 가는 만두
T inn|홍련에게 젓가락 백 벌 받기
inn: 젓가락은 백 벌 챙겼어. 혼자 먹을 거 아니라며.
K peak|눈길로 만두 굴리기
E peak|집채만 한 만두 나르기|집채만 한 만두 수레
H peak|만두를 노리는 배고픈 불씨 끄기|날뛰는 불씨
nar: 만두가 지나간 눈길에 김이 피었다. 산속 짐승들이 줄을 섰다. 아무도 새치기하지 않았다.
# 고기 냄새가 나는 해탈
F peak|옛 만두집 화덕 불 붙이기
C peak|마지막 백팔 연격
B peak:jincheonma|진천마에게 만두 하나 더 주기
cheonma: 나는 훔친 것이다. 훔친 불, 훔친 만두. 돌려줄 곳이 다 타 버렸다.
me: 백여덟 번째 계율이요! 배고픈 사람이 만두를 훔치면, 하나 더 준다!
>nar: 진천마는 집채만 한 만두 앞에서 한참 망설였다. 그리고 반으로 갈랐다. 큰 쪽을 혜원에게 밀었다.
>me: ...저, 해탈했어요. 방금.
>cheonma: 무엇을 깨달았지?
>me: 나눠 먹으면 두 배로 맛있어요. 이거 경전에 왜 없지? 제가 적을게요!
>nar: 장경각의 새 책 첫 장에는 기름 자국이 있다. 스님들은 그 장을 제일 자주 편다.
`,jongnam:`
1: 빚더미 명문
## 빚 없는 날
# 영수증 한 장
T inn|홍련에게 마지막 외상 갚기
inn: 자, 다 갚았어. 진소월, 빚 없음. 축하해. 근데 왜 안 웃어?
me: 갚을 게 없으니 내일 뭘 해야 할지 모르겠습니다. 이런 날은 장부에 뭐라고 적죠?
K camp|할 일을 찾아 산채 순찰하기
G camp|주인 잃은 돈주머니 줍기|주인 없는 돈주머니
B camp|두목 적월의 저축 상담하기
jeokwol: 나 돈 모으고 싶어! 근데 훔친 돈은 저축이 안 되는 거야?
>me: 됩니다. 다만 원래 주인 이름으로 저축하는 겁니다.
# 장부에 없는 돈
T merchant|묘월에게 이상한 입금표 보이기
merchant: 네 이름 앞으로 매달 천 냥이 들어와 있어. 스무 해째. 보낸 사람 칸은 비었고.
me: 저는 이런 돈을 받은 적이 없습니다. 받지 않은 돈은 빚보다 무섭군요.
K coast|돈이 들어온 항구 조사하기
F coast|사부의 비밀 금고 찾기
B coast|해적 여왕 흑교에게 송금인 묻기
heukgyo: 보낸 놈? 바다 밑 은행이다. 농담 같지? 진짜 있다. 이자가 이상하지.
# 바다 밑 은행
T smith|단야에게 물속 열쇠 받기
smith: 네 사부가 두 번째로 맡긴 물건이야. '빚을 다 갚으면 줄 것.' 갚을 줄 알고 있었던 거지.
K rift|물속 틈으로 내려가기
H rift|은행 문지기 넘기|은행 문지기
B rift|추적대장 강하나와 이자 계산하기
captain: 이 은행의 이자는 돈이 아니다. 시간이다. 네 스무 해가 담보로 잡혀 있다.
# 스무 해의 담보
T healer|서하에게 몸 상태 묻기
healer: 소월 씨, 스물여섯이시죠? 그런데 맥은 마흔여섯이에요. 누가 스무 해를 미리 썼어요.
me: ...사부님이 저를 담보로 잡힌 겁니까. 사막의 서른여섯 명을 살리려고.
K desert|학당에서 진실 묻기
D desert|학당 아이들의 저금통 지키기|아이들 저금통
B desert|사막여제 사란의 증언 듣기
saran: 네 사부는 자기 스무 해를 맡기려 했다. 어린 네가 대신 도장을 찍더구나. 기억 안 나느냐?
# 여섯 살의 도장
T granny|옥분에게 여섯 살 적 이야기 듣기
granny: 네가 그때도 셈이 빨랐지. '한 사람 스무 해로 서른여섯 명이면 남는 장사예요.' 그러더라.
me: 제가... 제가 그랬군요. 잘했네요. 여섯 살의 저.
K grave|도장 찍던 사당 가기
C grave|무거운 검으로 가볍게 베기
B grave:s_hwasan|백서린에게 늦은 생일 축하받기
s_hwasan: 스무 해 치 생일 떡입니다. 스무 개니까, 스무 번 겨루고 드시지요. 농담입니다. 한 번만.
# 만기일
T master|취노에게 담보 푸는 법 묻기
master: 갚는 게 아니다. 시간은 갚아지는 게 아니야. 써 버린 만큼 누가 고마워하면 그걸로 끝나는 거지.
K tomb|은행장이 사는 무덤으로
D tomb|서른여섯 장의 감사장 지키기|감사장 묶음
B tomb:jinryeong|만기 도장 받기
jinryeong: 은행장은 짐이다. 심심해서 시작했다. 고맙다는 말이 서른여섯 장이면... 만기다. 돌려주마.
>nar: 진소월은 스무 해를 돌려받았다. 그리고 그날 저녁, 처음으로 아무 이유 없이 술을 마셨다.
## 천하에서 가장 무거운 검
# 들 수 없는 의뢰
T smith|단야가 못 든 검 보기
smith: 누가 문 앞에 두고 갔어. 황소 열 마리가 못 끌어. 너는 들리냐?
me: ...들립니다. 왜 들리죠? 하나도 안 가벼운데.
K bamboo|검의 주인 찾아 나서기
G bamboo|검집 조각 모으기|돌 검집 조각
B bamboo|살막주 야희에게 두고 간 자 듣기
yahui: 앞을 못 보는 아이였어. 검을 끌면서 석 달을 걸었대. 손이 다 까졌더라.
# 검을 끌고 온 아이
T inn|홍련의 객잔에서 아이 만나기
inn: 저 애야. 이름은 돌이. 검을 가져다준 값으로 국밥 한 그릇만 달래.
nar: 아이가 말했다. '이 검은 우는 사람이 있는 쪽으로만 끌려가요. 그래서 여기까지 왔어요.'
K desert|검이 끌리는 쪽으로
E desert|돌이와 검 함께 태우기|검 실은 수레
B desert:s_jeomchang|양예린의 억울한 눈물 달래기
s_jeomchang: 울지 않았습니다! 땀입니다! 눈에서 난 땀! 그 검은 왜 자꾸 저한테 옵니까!
# 무게를 다는 저울
T merchant|묘월의 저울 빌리기
merchant: 이 저울은 쇠를 재는 게 아니야. 그 검에 얹힌 마음을 재. 봐, 눈금이 모자라잖아.
K marsh|저울이 가리킨 늪으로
F marsh|무게의 첫 주인 찾기
B marsh|혈마 적련의 무게 덜기
jeokryeon: 내 죄가 저 검에 옮겨붙었다. 가벼워졌는데, 왜 더 허전하지? 돌려다오.
# 대신 져 주는 사람
T healer|서하에게 어깨 보이기
healer: 어깨뼈에 금이 갔어요. 남의 무게까지 지고 다니니까 그렇죠. 내려놓을 줄도 알아야 해요.
me: 내려놓으면 누가 줍습니까? 아이가 주웠잖아요.
K grave|검을 묻을 곳 찾기
D grave|묻힌 검 지키기|묻은 검
B grave:s_gongdong|마연과 무게 나눠 들기
s_gongdong: 혼자 들지 마, 답답하게! 반 줘! ...으악 무거워! 이런 걸 왜 들고 다녀!
# 돌이의 눈
T granny|옥분에게 돌이 맡기기
granny: 앞이 안 보여도 콩은 기가 막히게 고르더라. 손끝으로 다 안대.
K forest|눈을 뜨게 하는 샘 찾기
H forest|샘을 파는 자 잡기|샘 장사꾼
B forest|구미호 아랑에게 샘 값 묻기
gumiho: 샘은 눈을 뜨게 하는 대신 무거운 걸 못 느끼게 한다. 아이에게 물어봐라. 어느 쪽이 좋은지.
>nar: 돌이는 고개를 저었다. '저는 우는 사람을 찾는 게 좋아요.' 진소월은 아이를 제자로 삼았다. 종남의 서른일곱 번째.
# 나눠 드는 검
T master|취노에게 돌이 절 시키기
master: 스승이 됐으니 술값도 두 배다. 축하한다.
nar: 전장의 병사들이 저마다 돌 검에 손을 얹었다. 만 명이 한 사람처럼 검을 들어 올렸다.
W 2|검을 세울 언덕 되찾기
C war|만 명이 드는 검
B war|좌호법 묵련과 무게 재기
mukryeon: 나도 손을 얹어도 되나. ...무겁군. 이상하게도, 마음이 편하다.
## 장부 밖의 사람들
# 이름 없는 손님
T merchant|묘월에게 지워진 이름 듣기
merchant: 천하 호적에서 이름이 지워지고 있어. 세금 못 낸 사람부터. 이름이 없으면 밥도 못 사.
me: 장부에 없는 사람은 없는 사람이라는 겁니까. 그런 장부는 틀린 장부입니다.
K camp|이름 잃은 사람들 데려오기
G camp|불탄 호적 줍기|불탄 호적
B camp|두목 적월의 이름 적어 주기
jeokwol: 난 원래 호적 없어! 산적이잖아! 어, 나도 적어 줘? 진짜? ...적월, 이렇게 쓰는 거구나.
# 호적 만드는 문파
T granny|옥분을 첫 증인으로 세우기
granny: 이 마을 사람 내가 다 안다. 태어난 날, 첫 걸음마, 첫 거짓말까지. 받아 적어라.
K coast|뱃사람 이름 적기
D coast|새 호적 지키기|새 호적
B coast|해적 여왕 흑교의 본명 듣기
heukgyo: 본명? 웃으면 바다에 던진다. ...순덕이다. 적었으면 싸우자!
# 숫자로 된 사람들
T inn|홍련에게 숫자 손님 이야기 듣기
inn: 자기 이름이 일천삼백이라는 사람이 왔어. 번호로 불려야 편하대. 슬프더라.
K rift|번호를 매기는 틈 부수기
F rift|이름 창고 찾기
B rift:captain|추적대 삼 번 강하나의 이름 찾기
captain: 나는 삼 번이었다. 강하나는 내가 지었다. 하나쯤은 내 것이고 싶어서. 웃지 마라.
# 이름값
T healer|서하에게 이름 잃은 병 묻기
healer: 이름이 없어지면 맥도 흐려져요. 누가 불러 주면 다시 뛰고요. 이름은 약이에요.
K bamboo|이름 장사꾼 쫓기
H bamboo|이름을 되파는 자 잡기|이름 장사꾼
C bamboo|이름 부르며 베기
B bamboo:s_sorim|소림 혜원의 법명 정하기
s_sorim: 저 아직 법명이 없어요! 속가 제자라서요! 만두 관련된 걸로 하나 지어 주세요!
# 장부를 태우는 관리
T smith|단야에게 불타지 않는 종이 받기
smith: 쇠를 두드려 편 종이야. 여기 적으면 불도 못 지워. 대신 한 장이 한 근이다.
me: 무거운 건 자신 있습니다.
K tomb|호적 태우는 곳 덮치기
E tomb|쇠 호적 나르기|쇠 호적 수레
B tomb|진령에게 이름 없는 토용 묻기
jinryeong: 짐의 토용 팔천에게는 이름이 있다. 짐이 다 외운다. 네 나라 관리는 백성 이름을 몇이나 외우느냐?
# 부르면 대답하는 군대
nar: 쇠 호적 첫 장에는 거지가, 둘째 장에는 산적이, 셋째 장에는 정승이 적혔다. 순서는 온 순서였다.
T master|취노의 진짜 이름 묻기
master: 내 이름? 적지 마라. 술 취한 늙은이면 된다. ...김복동이다. 작게 적어라.
W 3|이름 부르며 거점 되찾기
D war|만 명의 호적 지키기|만 명의 쇠 호적
B war:s_jeonjin|능설화에게 이름 불러 주기
s_jeonjin: 제 이름을 매일 아침 불러 주겠다고요? 이자는 얼마입니까. ...없다고요. 종남이 변했군요.
## 천하의 셈
# 천하가 진 빚
T merchant|묘월에게 가장 큰 차용증 보이기
merchant: 채권자, 배고픔. 채무자, 천하. 만기, 오늘. 이거 진짜야. 도장이 피야.
me: 설무연 님이 접은 빚을, 그 배고픔이 제 이름으로 다시 받으러 온 거군요.
K desert|압류당한 마을 지키기
G desert|압류 딱지 떼기|압류 딱지
B desert|사막여제 사란의 오아시스 압류 막기
saran: 물에 딱지를 붙였더구나. 물이 압류를 아느냐. 우스워서 화도 안 난다.
# 원금의 정체
T master|취노와 설무연을 보증인으로 앉히기|hero:cheonma
cheonma: 원금은 밥 한 끼였다. 서른 해 전에. 이자가 붙어 천하가 되었지. 셈은 맞다.
me: 셈은 맞는데 장부가 틀렸습니다. 그 한 끼는 빌려준 게 아니라 못 받은 거잖아요.
K forest|차용증이 태어난 숲 찾기
D forest|첫 차용증 지키기|피 묻은 차용증
B forest:s_cheongseong|은소소와 이자 끊기
s_cheongseong: 이자를 암살하라는 의뢰는 처음이야. 어디를 찌르면 되지?
# 천하의 재산 조사
T inn|홍련과 천하 살림 적기
inn: 천하 재산이라... 쌀, 소금, 술, 노래, 농담. 농담도 재산이지?
K coast|조세선 따라잡기
E coast|재산 목록 나르기|천하의 살림 장부
B coast:s_gaebang|개방 달래의 재산 적기
s_gaebang: 내 재산? 밥그릇 하나, 친구 만 명. 이 정도면 나 부자 아냐?
# 전쟁의 계산서
T smith|단야에게 군비 장부 받기
smith: 칼 만 자루 값이면 가마솥이 삼만 개야. 계산해 보니까 화가 나더라.
W 3|칼을 솥으로 바꿀 대장간 되찾기
C war|셈이 끝날 때까지 휘두르기
D war|녹여 만든 솥 지키기|칼로 만든 솥
B war:mukryeon|묵련과 마지막 검산하기
mukryeon: 다시 세어라. 천하에서 이것저것 빼면... 남는 것이 밥 한 그릇이다. 틀림없다.
# 무거운 발걸음
T granny|옥분에게 밥 한 그릇 받기
granny: 서른 해 전에 내가 문을 안 열어 줬다. 열세 집 중에 하나가 나였어. 이건 내가 갚을 밥이다.
me: ...할머니. 그 말씀을 적어도 될까요. 제일 중요한 줄이 될 것 같습니다.
K peak|천마봉 돌계단 오르기
H peak|차압꾼 물리치기|굶은 차압꾼
F peak|눈에 묻힌 차용증 찾기
nar: 열세 장의 차용증에는 열세 집의 이름이 있었다. 모두 그날 문을 닫은 집이었다.
# 잔액 없음
C peak|천하의 무게로 베기
D peak|식어 가는 밥 지키기|옥분의 밥 한 그릇
B peak:jincheonma|진천마와 천하 셈 끝내기
cheonma: 천하를 내놓아라. 서른 해의 이자다. 내 셈은 틀린 적이 없다.
me: 맞습니다. 그래서 원금을 가져왔습니다. 그날, 그 문 뒤에 있던 분이 지으신 밥입니다.
>nar: 진천마는 그릇을 받아 들고 한참을 세었다. 쌀알이 삼백이십 개였다. 한 톨도 남기지 않았다.
>cheonma: ...원금, 받았다.
>me: 이자는요?
>cheonma: 할멈이 울더군. 그걸로 됐다.
>nar: 진소월은 천하의 장부 마지막 줄에 '잔액 없음'이라고 적고, 다음 장을 폈다. 첫 줄은 '내일 할 일'이었다.
`,gongdong:`
1: 남은 날, 백 일
## 백한 번째 날부터
# 계획에 없던 아침
T healer|서하에게 진맥 다시 받기
healer: 이상해요. 다 나은 건 아닌데 안 나빠져요. 백 일이 아니라... 모르겠어요. 아주 많이요.
me: 큰일 났네. 나 백 일 치밖에 계획 안 세웠는데. 외상도 다 백 일 뒤로 해 놨고!
K camp|외상값 벌러 도적 잡기
G camp|벗어 던진 유언장 회수하기|마연의 유언장
B camp|두목 적월에게 준 유품 돌려받기
jeokwol: 네가 죽으면 준다던 권갑, 나 이미 팔았는데? 야, 때리지 마! 되사 올게!
# 내일을 사는 법
T inn|홍련의 달력 얻기
inn: 달력 처음 사 봐? 여기 동그라미 치는 거야. 하고 싶은 거 있는 날에.
me: 동그라미가... 하나도 없네. 다 비었어.
K coast|바다 보러 가기
F coast|해 뜨는 자리 찾기
B coast:s_haenam|해랑과 모래성 겨루기
s_haenam: 모래성은 무너지니까 재밌는 거예요! 내일 또 지으면 되잖아요! 언니 내일 있죠?
# 다섯 번 우는 주먹
T smith|단야에게 새 권갑 맞추기
smith: 이번엔 오래 쓸 걸로 만들었어. 안쪽에 솜도 넣고. 넌 이제 손목을 아껴야 해.
K bamboo|힘 빼고 치는 연습
C bamboo|부드럽게 백 번 치기
B bamboo|살막주 야희의 늦은 사과 받기
yahui: 곧 죽는다고 무시한 거, 미안. 오래 살 거면 원한도 오래갈 테니까 미리 사과해 둘게.
# 스승의 달력
T granny|옥분에게 스승의 달력 받기
granny: 네 스승 물건 중에 이게 나왔다. 달력에 동그라미가 하루도 안 빠지고 있더구나.
me: 전부 내 이름이야. '마연 오는 날.' 난 일 년에 한 번 갔는데. 매일... 기다렸네.
K grave|스승 무덤 풀 베기
D grave|스승의 술상 지키기|스승의 술상
B grave|백골 부인에게 스승 안부 묻기
baekgol: 네 스승? 여기 없어. 진작에 편하게 갔어. 네가 백 일을 넘긴 날에.
# 칠상권을 고쳐 쓰다
T master|취노에게 무공 고치는 법 묻기
master: 한 번 치고 일곱 번 다치는 주먹? 바보 같은 무공이지. 네가 새로 써라. 넌 살아 있으니까.
K marsh|늪에서 새 권법 찾기
H marsh|옛 권법을 훔친 자 잡기|칠상권 도둑
B marsh|혈마 적련의 심장으로 박자 잡기
jeokryeon: 치고, 숨 쉬고, 치고, 숨 쉬어라. 네 무공에는 숨 쉬는 자리가 없었어.
# 동그라미 하나
T healer|서하와 정연에게 저녁 초대하기
healer: 저녁 초대요? 마연 씨가요? 무슨 날이에요?
me: 아무 날도 아냐. 그래서 부르는 거야. 달력에 처음으로 동그라미 쳤거든.
K forest|저녁거리 사냥하기
E forest|잔칫상 나르기|저녁거리 수레
B forest:s_ami|아미 정연에게 다 나았다고 우기기
s_ami: 진맥도 안 하고 다 나았다고요? 도망가지 마세요! 의원 앞에서 뛰는 사람이 제일 아픈 사람이에요!
## 주먹을 배우러 온 아이
# 문 앞의 돌멩이
T inn|홍련에게 꼬마 손님 이야기 듣기
inn: 매일 새벽 네 방문 앞에 돌멩이가 하나씩 놓여. 어떤 애가 두고 가. 도전장이래.
K desert|돌멩이 도전자 찾기
G desert|도전 돌멩이 모으기|이름 새긴 돌
B desert|사막여제 사란에게 꼬마 사연 듣기
saran: 그 아이는 마을에서 제일 약하다더라. 그래서 제일 센 사람에게 도전하러 다닌다. 효율적이군.
# 가르칠 게 없는 스승
T granny|옥분과 꼬마 밥 먹이기
granny: 이름이 콩이란다. 너 닮았어. 먹는 속도가.
me: 난 가르칠 거 없어. 내 주먹은 나를 때리는 주먹이었다고. 이런 걸 애한테 어떻게 가르쳐.
K tomb|콩이를 따라온 빚쟁이 쫓기
C tomb|본보기 보여 주기
B tomb|진령에게 제자 두는 법 듣기
jinryeong: 짐도 제자를 두었다. 무서워서 아무것도 안 가르쳤더니 혼자 무덤을 파더라. 무엇이든 가르쳐라.
# 첫 수업은 낙법
T smith|단야에게 작은 권갑 부탁하기
smith: 이 크기면 솜으로만 만들어도 되겠다. 때려도 안 아픈 권갑. 좋네.
K bamboo|넘어질 자리 다지기
D bamboo|콩이의 낙법 연습 지키기|콩이의 멍석
B bamboo:s_sorim|소림 혜원과 넘어지기 시범
s_sorim: 저 넘어지는 거 전문이에요! 만두 안 쏟고 구르는 법도 알려 드릴게요!
# 콩이의 비밀
T healer|서하에게 콩이 멍 보이기
healer: 이 멍은 수련으로 생긴 게 아니에요. 더 오래됐어요. 집에서 맞은 거예요.
nar: 마연은 아무 말도 하지 않았다. 권갑을 끼고 조용히 문을 나섰다.
K camp|콩이네 마을 찾아가기
H camp|콩이를 때린 어른들 혼내기|주먹 센 어른
B camp:s_hyeolgyo|혈교 사비연과 갈 곳 상의하기
s_hyeolgyo: 우리 성에 자리 하나 있어. 근데 걔는 너 옆이 좋대. 부럽네. 한 대만 맞자.
# 안 때리는 주먹
T master|취노에게 스승의 마지막 주먹 배우기
master: 네 스승이 안 쓴 마지막 주먹 말이다. 그건 안 쓴 게 아니라, 펴는 거였다. 악수 말이야.
K rift|스승의 마지막 날 보러 가기
F rift|스승의 편 손 찾기
B rift|추적대장 강하나에게 그날 기록 받기
captain: 기록상 네 스승은 적의 손을 잡고 일으켜 세웠다. 그 적이 지금의 나다. ...그래. 신세를 졌다.
# 공동파의 새 간판
T merchant|묘월에게 간판 나무 사기
merchant: '공동파. 넘어지는 법부터 가르침.' 손님이 올까? ...어, 벌써 줄 섰네.
nar: 도장 문 앞에 돌멩이가 가득 쌓였다. 하나하나 이름이 적혀 있었다.
W 2|제자들 지나갈 길 열기
E war|꼬마 제자들 피난시키기|꼬마 제자들
B war:s_jongnam|진소월에게 도장 월세 깎기
s_jongnam: 도장 월세는 매달 한 냥, 진 달에는 두 냥입니다. 봐드리면 셈이 아니죠. 자, 이번 달 겨룹시다.
## 천하제일권 대회
# 초대받지 못한 문파
T merchant|묘월에게 대회 벽보 보이기
merchant: 천하제일권 대회야. 참가 명단에 공동파만 없어. '곧 문 닫을 문파는 제외'래.
me: 곧? 우리 백 일 넘겼거든! 콩아, 신발 신어. 구경 가자. 아니, 뒤집으러 가자.
K forest|대회장 가는 길 뚫기
G forest|찢긴 참가패 찾기|참가패 조각
B forest:s_hwasan|예선에서 만난 백서린
s_hwasan: 권법 대회인데 검을 들고 와도 되냐고 물었더니 된다더군요. 이상한 대회입니다. 봐드리지 않겠습니다.
# 이상한 심판
T inn|홍련에게 심판 소문 듣기
inn: 심판이 진 사람한테 단약을 한 알씩 준대. 먹으면 안 억울해진다나. 다들 눈이 멍해져서 나와.
K grave|진 선수들 찾아내기
D grave|멍해진 선수들 지키기|멍해진 선수들
B grave:s_jeomchang|멍해진 양예린 소리치게 하기
s_jeomchang: 졌습니다. 괜찮습니다. 아무렇지도 않습니다. ...
me: 큰일 났다. 얘가 조용해! 양예린! 억울하지도 않냐!
>s_jeomchang: 억울합니다아아아!
# 지는 사람의 자격
T healer|서하에게 단약 조사 맡기기
healer: 이거, 분한 마음을 빼내는 약이에요. 빠진 분함은 어디론가 모이고 있어요.
K coast|단약 배 덮치기
C coast|분한 만큼 치기
H coast|단약 나르는 자 잡기|단약 운반꾼
B coast|해적 여왕 흑교의 분함 돌려주기
heukgyo: 이상하다. 배를 뺏겼는데 화가 안 난다. 이건 해적으로서 아주 위험해. 때려 줘.
# 콩이의 첫 시합
T granny|옥분과 콩이 응원하기
granny: 콩이가 어린이부에 나갔다! 상대가 두 배는 크더라. 네 심장 소리가 여기까지 들린다.
nar: 콩이는 열두 번 넘어졌고 열세 번 일어났다. 졌다. 그런데 관중이 전부 일어나 있었다.
K desert|대회 훼방꾼 쫓기
E desert|응원단 태우기|응원단 마차
B desert:s_gaebang|준결승의 달래
s_gaebang: 우승 상금이 쌀 백 섬! 나한테는 만 명이 걸려 있다고! 미안, 전력으로 간다!
# 분함을 먹는 자
T smith|단야에게 부서진 상패 보이기
smith: 상패 속이 비었어. 여기로 분함이 모이는 거네. 우승자가 이걸 들면 터지는 거고.
K rift|대회 밑의 틈 부수기
F rift|분함이 모인 항아리 찾기
B rift:cheonma|설무연과 결승 상대 정하기
cheonma: 저 심판 자리에 앉은 것이 내 배고픔이다. 이번엔 분한 마음을 먹고 산다더군. 네가 결승에 나가라. 내가 뒤를 막겠다.
# 천하제이권
T master|취노에게 결승 전 술 얻어먹기
master: 이기면 뭐 할 거냐?
me: 몰라. 지면 뭐 할지는 정했어. 내일 다시 할 거야.
W 3|결승장 둘러싼 거점 치우기
D war|깨지려는 분함 항아리 지키기|분함 항아리
B war:s_mudang|결승, 무당 유청하
s_mudang: 저는 지지 않는 법만 배웠습니다. 당신은 지고 일어나는 법을 아는군요. 그쪽이 무섭습니다.
>nar: 마연은 졌다. 한 끗 차이로. 그리고 단약을 던지고 웃었다. 분하다고 소리치며. 항아리가 깨지고, 천하 사람들의 분함이 돌아왔다.
>me: 천하제이권 마연! 내년에 다시 온다! 달력에 동그라미 쳐!
## 천 일의 주먹
# 구백구십구 일
T granny|옥분과 달력 넘기기
granny: 백 일 산다던 애가 달력을 세 권째 쓰는구나. 오늘이 며칠째냐?
me: 구백구십구 일. 근데 할머니, 콩이가 어제부터 배고프단 소리를 안 해. 이상해.
K camp|콩이가 간 곳 뒤쫓기
G camp|콩이의 돌멩이 따라가기|콩이의 돌멩이
B camp|두목 적월에게 콩이 간 길 듣기
jeokwol: 꼬마가 산으로 갔어. '사부님 대신 아프러 간다'던데? 무슨 말이야?
# 대신 아픈 아이
T healer|서하에게 진실 듣기
healer: 당신 병이 왜 멈췄는지 알았어요. 천마심이 상처를 대신 들고 있었어요. 이제 돌려주겠대요. 콩이가 자기가 받겠다고 간 거예요.
me: ...그 바보. 내가 낙법을 가르쳤지, 대신 맞는 법을 가르쳤냐!
K marsh|콩이보다 먼저 가기
C marsh|쉬지 않고 뛰며 치기
B marsh:s_gongdong|스승 얼굴을 한 허깨비
nar: 늪 안개 속에 스승이 서 있었다. 마연과 같은 자세로, 같은 주먹을 쥐고. 하지만 달력은 들고 있지 않았다.
# 천마의 상처
T master|취노의 집에서 설무연에게 따지기|hero:cheonma
cheonma: 그것은 나쁜 뜻이 아니었을 것이다. 네가 아파 보여서 들어 준 거다. 다만 놓는 법을 모른다. 나처럼.
me: 그럼 고맙다고 해야겠네. 그리고 돌려달라고 해야지. 내 상처니까.
K desert|상처가 지나간 길 걷기
F desert|옛 맹세의 돌 찾기
B desert|사막여제 사란에게 물 얻기
saran: 사흘을 뛰었다고? 앉아라. 스승이 먼저 쓰러지면 제자가 갈 길이 두 배다.
# 도장의 아이들
T inn|홍련에게 도장 아이들 소식 듣기
inn: 네 꼬마 제자들이 전부 따라나섰어. 솜 권갑 끼고. 말려도 소용없던데. 스승이 누군지 원.
W 3|아이들 길 앞에 서기
D war|솜 권갑 부대 지키기|솜 권갑 부대
E war|넘어진 제자들 업어 나르기|넘어진 제자들
B war:jeokryeon|적련에게 부모 마음 배우기
jeokryeon: 아이가 나 대신 아프려 할 때, 화내지 마라. 안아 주고 나서 화내라. 순서가 있다.
# 일곱 상처의 산
T smith|단야에게 천 일의 권갑 받기
smith: 구백구십구 번 고친 권갑이야. 처음 쇠는 하나도 안 남았어. 그런데도 네 권갑이지.
K peak|천마봉 상처의 길 오르기
H peak|일곱 상처의 허깨비 넘기|상처의 허깨비
C peak|숨 쉬면서 치기
nar: 첫째 상처는 웃으며 넘었다. 둘째는 욕하며 넘었다. 일곱째 상처 앞에 콩이가 앉아 있었다.
# 편 손
D peak|콩이를 업고 버티기|업힌 콩이
K peak|꼭대기까지 한 걸음 더
B peak:jincheonma|진천마에게서 상처 돌려받기
cheonma: 돌려받으면 너는 아프다. 왜 달라고 하지? 나는 처음으로 좋은 일을 한 줄 알았는데.
me: 좋은 일 맞아. 천 일이나 들어 줘서 고맙다. 무거웠지? 이제 줘. 내 거니까 내가 들게.
>nar: 마연은 마지막 주먹을 쥐었다가, 폈다. 진천마가 그 손을 한참 보다가 잡았다. 악수였다.
>cheonma: ...손이 따뜻하군. 아픈 사람의 손이 왜 따뜻하지?
>me: 살아 있으니까. 야, 너도 배고프지? 우리 도장 밥 맛없는데 많아.
>nar: 천 일째 아침, 마연의 상처는 도로 아팠다. 서하가 약을 바르고 콩이가 후 불었다. 달력에는 동그라미가 끝까지 그려져 있었다.
`,cheongseong:`
1: 천마가 보낸 의뢰서
## 의뢰인 없는 의뢰
# 문틈의 백지
T inn|홍련에게 백지 의뢰서 받기
inn: 또 왔어, 의뢰서. 근데 아무것도 안 적혀 있어. 선금은 주먹밥 반쪽.
me: 반쪽을 먹고 반쪽을 냈네. 이 의뢰인, 진짜로 가진 게 그거뿐이야.
K bamboo|의뢰서 온 길 밟기
G bamboo|주먹밥 부스러기 따라가기|주먹밥 부스러기
B bamboo|살막주 야희와 의뢰서 맞춰 보기
yahui: 나도 받았어. 백지. 불에 비춰도 안 나와. 그런데 이걸 들고 있으면 누가 쳐다보는 기분이 들어.
# 표적 칸이 빈 종이
T merchant|묘월에게 종이 감정받기
merchant: 종이가 아니야. 얇게 저민 겨울이야. 네가 지난번에 지운 그 겨울. 덜 지워졌네.
K rift|남은 겨울 찾기
F rift|얼어붙은 골목 뒤지기
B rift|추적대장 강하나의 사라진 기록
captain: 그 겨울의 기록이 비었다. 네가 지웠으니까. 그런데 빈칸이 자라고 있다.
# 자라는 빈칸
T granny|옥분에게 잊은 것 묻기
granny: 어제 뭘 먹었더라. 아니, 어제가 있었나? 달력에 구멍이 나 있구나.
me: 내가 지운 자리로 뭔가 새고 있어. 청성의 실수는 청성이 치워.
K forest|빈칸이 삼킨 숲길 찾기
D forest|아직 남은 기억 지키기|기억 등잔
B forest|구미호 아랑의 사라진 꼬리 찾기
gumiho: 꼬리가 여덟 개다! 하나가 어디 갔지? 원래 여덟이었나? 아니야, 아홉이야. 분명 아홉!
# 그림자를 벤 자국
T smith|단야에게 칼날의 때 보이기
smith: 그 겨울을 벤 칼에 때가 남았어. 닦아도 안 지워져. 아이 손자국 같은데.
me: 구한 줄 알았는데, 거기 아직 있는 거야? 그 애가?
K grave|손자국의 주인 부르기
C grave|그림자 틈으로 연참하기
B grave|백골 부인에게 아이 넋 묻기
baekgol: 죽은 애가 아니야. 아직 안 태어난 것도 아니고. 두고 온 애야. 다들 데려가는데 하나만 남았어.
# 두고 온 아이
T healer|서하에게 두고 온 마음 묻기
healer: 천마 님은 밥을 드시고 나으셨죠. 그런데 배고팠던 그 아이는, 자기가 버려졌다고 느꼈을 거예요.
K coast|아이가 숨은 바닷가 찾기
H coast|아이를 꾀는 그림자 끊기|꾀는 그림자
B coast:s_haenam|해랑에게 숨은 아이 찾는 법 배우기
s_haenam: 숨바꼭질은요, 찾는 사람이 노래를 부르면 돼요! 그럼 숨은 애가 웃다가 들켜요!
# 백지의 답장
T master|취노에게 답장 쓰는 법 묻기
master: 할 말이 없는 게 아니라, 어디에 말해야 할지 모르는 게지. 네가 먼저 적어 보내라.
K peak|답장을 들고 천마봉으로
D peak|답장이 마를 동안 지키기|먹물 덜 마른 답장
B peak:s_cheongseong|빈칸에서 나온 또 하나의 나
nar: 빈칸에서 은소소의 얼굴이 나왔다. 의뢰를 한 번도 거절하지 못한 얼굴이었다.
>me: 답장 보냈어. '의뢰 접수. 표적 없음. 그냥 갈게.'
## 청성의 원죄
# 첫 번째 의뢰
T merchant|묘월에게 문파의 첫 장부 사기
merchant: 청성의 첫 의뢰 기록이야. 삼백 년 됐어. 읽고 나서 후회해도 환불은 안 돼.
me: 표적, 고아 스물넷. 의뢰인, 정파 연합. ...우리 문파, 이런 걸로 시작했어?
K grave|스물네 개의 무덤 찾기
G grave|흙 속의 이름패 줍기|고아의 이름패
B grave|백골 부인에게 스물넷 찾아 주기
baekgol: 스물넷 중에 우리 아이도 있어. 나, 그래서 여기 있었구나. 잊고 있었어.
# 장문인의 방
T smith|단야에게 문 따는 도구 받기
smith: 자기 문파 장문인 방을 따러 간다고? 잡히면 난 모르는 사이다.
K tomb|장문인의 비밀 통로 지나기
F tomb|감춘 진짜 장부 찾기
C tomb|들키지 않고 연참하기
B tomb|여제 진령과 옛 죄 이야기하기
jinryeong: 짐도 죄를 무덤에 묻었다. 묻으면 싹이 나더라. 열 배로.
# 의뢰를 받지 않는 날
T inn|홍련에게 문 닫은 청성 이야기하기
inn: 청성이 하루 쉰대? 삼백 년 만에 처음이라며. 살수들이 우리 집에 와서 윷 놀고 있어.
K desert|쉬는 날 노리는 청부업자 막기
D desert|윷판 지키기|살수들의 윷판
B desert:s_jeomchang|양예린의 시끄러운 문상 받기
s_jeomchang: 스물네 분의 명복을 빕니다! 아주 크게 빕니다! 은 소저도 같이 크게 비십시오!
# 죽은 의뢰인들
T healer|서하에게 독 해독하는 법 배우기
healer: 청성 독은 전부 해독할 수 있어요. 처음 만든 사람이 해독제를 같이 적어 놨거든요. 쓰기 싫었나 봐요.
K marsh|옛 독 창고 비우기
E marsh|해독제 나르기|해독제 궤짝
B marsh|혈마 적련과 죄의 무게 견주기
jeokryeon: 삼백 년 전 일이 왜 네 죄냐고? 그 말을 들으려고 온 게 아니지. 갚고 싶어서 온 거지.
# 스물다섯 번째 이름
T granny|옥분에게 옛 노래 듣기
granny: 스물네 명은 못 살았지만 하나는 살았단다. 그 애가 컸으면... 우리 증조할머니쯤 되겠구나.
me: 할머니. 청성이 못 죽인 스물다섯 번째 아이가, 할머니네 집이었어?
K camp|옥분의 집 지키기
H camp|남은 청부 증서 지닌 자 찾기|증서 가진 자
B camp|두목 적월에게 보초 맡기기
jeokwol: 할매를 노리는 놈이 있다고? 산적이 지키는 집이 제일 안전하지! 누가 털겠어!
# 의뢰 취소
T master|취노에게 증서 태울 불 얻기
master: 삼백 년 묵은 종이라 잘 탄다. 고구마 구울까?
nar: 은소소는 장문인 앞에서 첫 의뢰서를 태웠다. 장문인은 한참 불을 보다가 자기 장부도 던져 넣었다.
W 2|옛 청부에 묶인 거점 풀기
C war|지키려고 베기
B war:s_mudang|유청하와 새 맹세 적기
s_mudang: '청성은 이제 지키는 의뢰만 받는다.' 좋은 문장입니다. 제가 시험해 보겠습니다. 저를 지켜 보시지요.
## 지키는 그림자
# 첫 호위 의뢰
T granny|옥분의 의뢰 받기
granny: 첫 손님은 나다. 우리 집 닭 세 마리를 족제비에게서 지켜 다오. 선금은 달걀 두 개.
me: ...청성 삼백 년 역사에 제일 어려운 의뢰야. 닭은 말을 안 들어.
K forest|족제비 요괴 쫓기
D forest|닭장 지키기|옥분의 닭장
B forest|구미호 아랑에게 닭 돌려받기
gumiho: 한 마리만 빌렸다. 먹지 않았다. 같이 낮잠을 잤을 뿐이야. 깃털이 따뜻해서.
# 죽고 싶은 사람
T inn|홍련에게 어려운 손님 소개받기
inn: 저 사람, 자기를 없애 달라고 청성을 찾아왔어. 이제 그런 의뢰 안 받는다니까 울더라.
me: 안 받지. 대신 다른 의뢰를 받을게. 당신이 내일 아침밥 먹을 때까지 지키는 거.
K desert|따라오는 그림자 떼어 내기
E desert|의뢰인과 해 뜨는 데까지 가기|의뢰인의 나귀
B desert|사막여제 사란의 새벽 구경하기
saran: 짐도 한때 해가 뜨지 않기를 빌었다. 그런데 떴다. 매일 떴다. 이제는 조금 좋아한다.
# 아무도 모르게
T merchant|묘월에게 비밀 호위 의뢰 받기
merchant: 의뢰인이 비밀. 표적도 비밀. 지킬 사람한테 들키면 실패래. 표적은... 소림의 만두 스님.
K coast|혜원 뒤를 몰래 쫓기
G coast|혜원이 흘린 물건 줍기|흘린 만두 쪽지
C coast|소리 없이 적 치우기
B coast:s_sorim|들켜 버린 혜원
s_sorim: 누가 자꾸 제 만두를 하나씩 채워 놔요! 귀신이죠! 귀신이면 덤벼요! 무섭지만 덤벼요!
# 그림자의 병
T healer|서하에게 손 떨림 보이기
healer: 지키는 일이 처음이라 무서운 거예요. 죽일 때는 잃을 게 없었지만, 지킬 때는 있으니까요.
K grave|떨리는 손으로 순찰하기
H grave|의뢰인 뒤를 밟는 자 잡기|뒤밟는 자
B grave:s_gongdong|마연에게 무서움 다루는 법 배우기
s_gongdong: 손이 떨린다고? 당연하지! 난 콩이 심부름 보낼 때마다 떨어! 떨리면 더 꽉 쥐어!
# 천마를 지켜라
T master|취노의 의뢰서 읽기|hero:cheonma
master: 무연이가 요새 위험하다. 지켜 다오. 보수는... 내 술 한 병. 아껴 둔 거다.
cheonma: 나를 죽여 달라던 의뢰를 네가 거절했지. 이번엔 지켜 주겠다고. 세상 참 이상하게 도는군.
K marsh|설무연을 노리는 자 막기
D marsh|잠든 설무연 지키기|잠든 천마
B marsh:s_hwasan|복수하러 온 화산 제자 설득하기
s_hwasan: 제 사저들의 원수입니다. 그래도 비켜 달라고 하면, 비키지 않으실 거죠? ...압니다. 그냥 확인하고 싶었습니다.
# 청성의 깃발
T smith|단야에게 깃발 창대 받기
smith: 살수 문파가 깃발을 세운다고? 숨지 않겠다는 거네. 창대는 제일 튼튼한 걸로 했어.
nar: 낙양벌에 처음 보는 깃발이 섰다. 검은 천에 등불 하나. 병사들이 물었다. 저게 어느 문파냐고.
W 3|등불 깃발 세우기
D war|야전 병원 그림자 호위하기|야전 병원
B war:yahui|살막주 야희와 전직 살수의 겨루기
yahui: 나도 거기 들어갈래. 살막 그만두고. 이력서는 이 칼로 대신해도 돼?
## 그림자 없는 아이
# 백지가 도착하다
T inn|홍련에게 두 번째 백지 받기
inn: 이번엔 글씨가 있어. 딱 한 글자. '추'. 뒤는 못 썼나 봐. 추워서.
me: 답장이 왔어. 그 애가 글씨를 쓴 거야. 처음으로.
K camp|글씨가 온 산채 가기
G camp|벽에 적힌 낙서 찾기|벽의 낙서
B camp|두목 적월과 옛 창고 불 때기
jeokwol: 여기야. 그 겨울에 걔가 떨던 데. 이제 매일 불 피워. 빈 창고인데도. 바보 같지?
# 천마의 부탁
T healer|서하와 설무연의 말 듣기
cheonma: 그 아이를 데려와 다오. 내가 가면 숨는다. 나는 그 애를 두고 혼자 배불러진 사람이니까.
me: 의뢰 접수. 보수는 됐어. 이 건은 처음부터 내 거였어.
K rift|아이가 숨는 길 쫓기
F rift|아이의 비밀 기지 찾기
B rift|추적대장 강하나에게 쫓지 말라 하기
captain: 저 아이는 시간법상 존재하지 않는다. 존재하지 않는 자는 쫓을 수 없지. 그러니 나는 못 본 것이다.
# 숨바꼭질
T granny|옥분에게 숨바꼭질 규칙 배우기
granny: 술래가 '못 찾겠다' 하면 안 된단다. 그 말은 제일 외로운 말이야. 끝까지 찾아야지.
K bamboo|노래하며 찾기
C bamboo|발자국 놓치지 않기
D bamboo|아이가 두고 간 눈사람 지키기|작은 눈사람
B bamboo:s_hyeongsan|곡비연에게 술래 노래 배우기
s_hyeongsan: 술래 노래는 일부러 틀리게 불러야 해요. 그래야 숨은 아이가 고쳐 주려고 나오거든요.
# 아이의 군대
T smith|단야에게 작은 이불 받기
smith: 쇠실로 짠 이불이야. 칼도 막고 바람도 막아. 대장장이가 이불을 다 만드네.
nar: 버려진 배고픔들이 아이 곁에 모여 군대가 되었다. 아무도 데리러 오지 않은 것들의 군대였다.
W 3|두고 온 것들 사이로 길 내기
E war|이불 수레 나르기|이불 천 장
B war:mukryeon|묵련의 두고 온 것
mukryeon: 저 군대 안에 내가 있다. 강가에서 울던 나. 데려가고 싶은데 발이 안 떨어진다. 밀어 다오.
# 표적의 이름
T master|취노에게 아이 이름 묻기
master: 무연이는 내가 지은 이름이다. 그전에 뭐라고 불렸는지는 그 애만 안다. 물어봐라. 아무도 안 물었으니.
K tomb|이름이 묻힌 곳 지나기
H tomb|이름을 지우는 자 막기|지우는 자
B tomb|여제 진령에게 묻힌 이름 받기
jinryeong: 천마가 묻고 간 이름이 두 개였다. 하나는 네가 파 갔지. 남은 하나는 글씨가 작아 못 읽겠다.
# 못 찾겠다는 말
K peak|눈보라 속에서 이름 부르기
C peak|그림자끼리 손잡기
D peak|아이 앞에서 바람 막기|웅크린 아이
B peak:jincheonma|진천마 속의 아이 찾기
cheonma: 아무도 데리러 오지 않았다. 그래서 내가 커졌다. 산만큼, 하늘만큼. 이래도 안 보이느냐.
me: 보여. 처음부터 보였어. 찾았다. 자, 네 차례야. 이름이 뭐야?
>nar: 산만 한 그림자가 줄고 줄어, 떨고 있는 아이 하나가 되었다. 아이가 아주 작게 대답했다.
>cheonma: ...설이. 눈 오는 날 태어나서, 설이.
>me: 설이. 나는 소소야. 작고 작다는 뜻이래. 우리 이름 좀 비슷하다. 갈까? 이불 있어.
>nar: 청성의 장부에 새 줄이 적혔다. 의뢰인, 설이. 의뢰 내용, 찾아 주기. 결과, 찾음. 비고, 그림자 생김.
`},_v={hyeongsan:`
1: 소리를 잃은 악사
## 너무 많이 들리는 귀
# 시끄러운 고요
T healer|서하에게 귀 보이기
healer: 이제 다 들리신다면서요. 그런데 왜 귀를 막고 계세요?
me: 다 들려서요. 개미 발소리, 술잔 마르는 소리, 그리고... 산 너머에서 누가 이를 가는 소리요.
K forest|이 가는 소리 따라가기
C forest|소리마다 맞춰 치기
B forest|구미호 아랑의 콧노래 구별하기
gumiho: 이 가는 건 내가 아니야. 나는 코를 곤다. 천 년간 아무도 말을 안 해 줘서 몰랐지만.
# 배에서 나는 소리
T inn|홍련의 객잔에서 소리 고르기
inn: 손님 백 명 목소리 중에 뭘 찾는 거야?
me: 말이 아니라 배에서 나는 소리요. 백 명 모두 같은 박자로 꼬르륵거려요. 누가 지휘하고 있어요.
K camp|박자에 홀린 산채 깨우기
G camp|찢어진 악보 줍기|찢어진 악보
B camp|두목 적월과 엇박자 추기
jeokwol: 몸이 저절로 움직여! 쿵 짝 쿵 짝! 재밌는데 멈출 수가 없어! 살려 줘!
# 지휘자의 그림자
T master|취노에게 배고픈 박자 들려주기
master: 이 박자는 안다. 무연이가 자면서 이를 갈던 박자야. 그런데 요새 그 애는 잘 잔단 말이지.
K tomb|울림이 모이는 무덤 가기
F tomb|돌북 찾기
B tomb|황릉의 여제 진령의 편종 빌리기
jinryeong: 짐의 편종은 천 년간 한 번도 틀린 음을 낸 적이 없다. 어제까지는.
# 귀를 막은 마을
T granny|옥분에게 솜 얻기
granny: 온 마을이 귀에 솜을 막고 산단다. 며느리 잔소리도 안 들려서 좋다는 사람도 있어.
K marsh|솜 막은 사람들 지키기
D marsh|마을의 북 지키기|마을의 큰북
B marsh|혈마 적련과 심장 박자 바꾸기
jeokryeon: 내 심장마저 저 박자를 따라간다. 네 피리로 원래 박자를 불러 다오. 비연이를 재우던 박자로.
# 틀린 음 하나
T smith|단야에게 금 간 피리 다시 보이기
smith: 때운 자국 때문에 음 하나가 반쯤 어긋나. 고쳐 줄까?
me: 아뇨. 저 지휘자는 완벽한 박자만 부릴 줄 알아요. 틀린 음이 필요해요.
K rift|박자 사이로 빠져나가기
H rift|박자 세는 자 끊기|박자꾼
B rift|추적대장 강하나의 박자 기계 부수기
captain: 이건 시간을 재는 기계다. 이걸 부수면 나는... 아주 편해지겠군. 부숴라.
# 엇박의 노래
T merchant|묘월에게 무대 빌리기
merchant: 천마봉이 제일 큰 무대야. 관객은 하나. 근데 그 관객이 까다로워.
K peak|지휘대 오르는 길
C peak|일부러 틀리며 연참하기
B peak:s_hyeongsan|완벽한 연주를 하는 또 하나의 나
nar: 지휘대에 선 것은 곡비연의 얼굴이었다. 한 번도 틀린 적 없고, 한 번도 웃은 적 없는 얼굴.
>nar: 곡비연이 음 하나를 틀렸다. 산 아래에서 누군가 웃음을 터뜨렸다. 박자가 무너지고, 백 명이 저마다의 배고픔을 되찾았다.
## 전설의 악단
# 다섯 악기의 소문
T merchant|묘월에게 악기 지도 사기
merchant: 옛날 형산에 다섯 명짜리 악단이 있었대. 다섯이 모이면 전쟁도 멈췄다지. 지금은 피리 하나 남았고.
me: 저 말고 네 명이 더 필요하네요. 저 친구 사귀는 거... 제일 못하는데.
K desert|거문고 든 이를 찾아
G desert|끊어진 줄 줍기|거문고 줄
B desert|사막여제 사란의 거문고 듣기
saran: 밤마다 혼자 탔다. 들어 줄 이가 없어 모래에게 들려주었지. 합주라니. 어떻게 하는 것이냐?
# 북 치는 주먹
T inn|홍련에게 북잡이 소개받기
inn: 북? 우리 집 상을 두드려 부수는 여자가 하나 있는데. 박자감은 기가 막혀.
K grave|상 부순 여자 찾아가기
C grave|북소리에 맞춰 싸우기
B grave:s_gongdong|마연을 북잡이로 모시기
s_gongdong: 악단? 내가? 때리는 게 연주라고? ...그런 세상이 있었으면 진작 말했어야지!
# 노래하는 해적
T granny|옥분에게 옛 노래 부르게 하기
granny: 난 늙어서 고음이 안 나온다. 바다 쪽에 목청 좋은 애가 하나 있던데.
K coast|바닷바람 뚫고 가기
E coast|바다의 가수 태우고 오기|가수의 조각배
B coast:s_haenam|해랑의 목청 시험하기
s_haenam: 저 노래 잘해요! 들어 보세요! 와아아아아! 어때요! ...어, 언니 어디 갔어요?
# 징을 훔친 도둑
T smith|단야에게 징 부탁하기
smith: 징은 어젯밤 도둑맞았어. 도둑이 쪽지를 남겼네. '연습하고 돌려줄게. 달래.'
K camp|징 소리 쫓기
F camp|달래의 연습실 찾기
B camp:s_gaebang|달래와 징 값 흥정하기
s_gaebang: 나 엄청 연습했어! 한 번 치는 거! 언제 쳐야 하는지만 알면 되는 거지? 지금? 지금?
# 첫 합주
T healer|서하에게 두통약 다섯 봉 받기
healer: 연습 소리에 마을 사람들이... 음, 건강하네요. 소리 지르며 뛰쳐나왔으니까요.
nar: 북은 너무 크고, 노래는 너무 높고, 거문고는 너무 느리고, 징은 아무 때나 울렸다. 곡비연은 자기도 모르게 웃고 있었다.
K bamboo|화난 이웃과 요괴 달래기
D bamboo|연습실 지키기|대숲 연습실
B bamboo|살막주 야희의 관람평 듣기
yahui: 끔찍했어. 진짜로. ...내일도 해? 몇 시야?
# 전쟁터의 음악회
T master|취노를 관객석에 앉히기
master: 앞자리로 다오. 귀가 어두워서. 아니, 뒷자리로 다오. 너희 연주를 들어 봤다.
W 2|무대 세울 언덕 얻기
C war|다섯이 한 박자로
D war|무대 지키기|형산 악단 무대
B war|좌호법 묵련에게 표 팔기
mukryeon: 한 장이다. 거스름돈은 됐다. ...왜 다들 그렇게 보지?
>nar: 합주가 끝났을 때 아무도 박수를 치지 않았다. 다들 집에 편지를 쓰고 있었기 때문이다.
## 노래를 빼앗긴 나라
# 조용한 나라
T merchant|묘월에게 노래 금지령 듣기
merchant: 황제가 노래를 금지했대. 노래하다 걸리면 혀에 자물쇠를 채운대. 진짜 자물쇠.
me: 노래를 가두는 사람은 대개 노래 때문에 울어 본 사람이에요.
K bamboo|자물쇠 부대 물리치기
G bamboo|열쇠 모으기|작은 열쇠
B bamboo:s_cheongseong|소리 안 내는 은소소의 안내
s_cheongseong: 조용한 나라라니, 나는 편하던데. 근데 며칠 있으니까 내 숨소리가 무섭더라.
# 흥얼거리는 죄
T granny|옥분이 잡혀간 곳 가기
granny: 콩 까면서 흥얼거렸을 뿐인데 잡아가더라. 나이 먹으니 별일을 다 겪는구나. 여기 콩밥은 맛없다.
K tomb|노래꾼 감옥 뚫기
E tomb|잡힌 노래꾼들 빼내기|노래꾼 호송 수레
B tomb|진령에게 감옥 열쇠 받기
jinryeong: 짐의 무덤을 감옥으로 쓰더구나. 허락도 없이. 다 데려가라. 단, 할멈은 한 곡 더 하고 가라.
# 혀의 자물쇠
T smith|단야에게 자물쇠 풀기 맡기기
smith: 이건 열쇠로 안 열려. 소리로 여는 자물쇠야. 채운 사람이 제일 듣고 싶은 노래로.
K rift|황제의 어린 날 찾기
F rift|버려진 오르골 찾기
B rift|추적대장 강하나에게 황제의 기록 보기
captain: 황제는 여섯 살에 어머니를 잃었다. 어머니가 부르던 노래의 뒷부분을 잊었다. 그래서 모든 노래를 멈췄다. 이상.
# 잊은 뒷부분
T inn|홍련과 뒷부분 찾아보기
inn: 앞부분은 들어 본 적 있어. '달아 달아 밝은 달아...' 뒷부분은 동네마다 다르던데?
me: 그럼 모든 동네의 뒷부분을 모아야겠네요. 어느 게 어머니 노래인지 모르니까요.
K desert|마을마다 노래 모으러 가기
H desert|노래를 태우는 자 잡기|노래 태우는 자
C desert|노래 바꿔 가며 싸우기
B desert:s_gollyun|모든 마을에 들른 소하린
s_gollyun: 저 길 잃을 때마다 마을에서 노래 배웠어요! 쉰두 개 마을! 다 외워요! 길은 못 외워도!
# 궁궐의 음악회
T healer|서하에게 목 약 받기
healer: 쉰두 곡을 다 부르신다고요? 목이 쉬면 피리로, 피리가 쉬면 손뼉으로 하세요.
K coast|궁으로 가는 물길 열기
D coast|노래 적은 배 지키기|노래 실은 배
B coast|해적 여왕 흑교의 뱃고동 신호
heukgyo: 뱃고동으로 신호하면 쉰두 마을에서 동시에 부르는 거다. 틀리면 바다에 빠진다. 모두가.
# 쉰세 번째 노래
nar: 쉰두 번째까지 황제는 고개를 저었다. 쉰세 번째로, 콩을 까던 옥분이 흥얼거렸다. 황제의 자물쇠가 떨어졌다.
T granny|옥분에게 노래 배운 곳 묻기
granny: 그 노래? 젊을 때 궁에서 빨래하다 배웠지. 어떤 예쁜 마님이 아기 재우며 부르더라.
W 3|자물쇠 부대 해산시키기
C war|다 같이 부르며 싸우기
B war:s_jeonjin|능설화의 잊은 노래 받아 적기
s_jeonjin: 제 수첩에 음표만 남은 노래가 있습니다. 가사는 봉인이 먹었나 봅니다. 불러 주시면... 아, 이거군요.
## 여섯째 가락
# 다시 고요
T healer|서하에게 귀 다시 보이기
healer: 귀는 멀쩡해요. 세상이 조용해진 거예요. 새도, 물도, 바람도 소리를 안 내요.
me: 이번엔 제가 아니라 세상이 소리를 잃었네요. 누가 다 삼키고 있어요.
K forest|소리 없는 숲 걷기
G forest|남은 소리 병에 담기|병에 담은 소리
B forest|구미호 아랑과 손짓으로 말하기
gumiho: ......!
nar: 아랑이 뭔가 외쳤지만 들리지 않았다. 입 모양은 분명히 '배고파'였다.
# 천마의 흥얼거림
T master|취노의 집에서 설무연 찾기|hero:cheonma
cheonma: 내 콧노래만 남았더군. 그놈이 차마 이것만은 못 삼킨 모양이다. 다섯째 가락 말이다.
me: 그 노래 다음이 있어요. 여섯째 가락. 아직 아무도 안 지었어요.
K marsh|콧노래 따라 걷기
D marsh|콧노래 지키기|설무연의 콧노래
B marsh:jeokryeon|소리 없이 우는 적련 알아채기
jeokryeon: ......
nar: 소리가 없으니 우는 줄 아무도 몰랐다. 곡비연은 알아챘다. 떨리는 어깨에도 박자가 있었다.
# 손뼉의 언어
T granny|옥분에게 손뼉 치는 법 배우기
granny: 안 들려도 손바닥은 뜨겁지 않니. 그게 박수다. 소리는 덤이야.
K grave|손짓으로 신호하기
C grave|눈으로 듣고 싸우기
B grave|백골 부인에게 자장가 돌려주기
baekgol: 네가 이어 준 자장가, 소리가 없어도 나는 들려. 삼백 년 들었거든. 몸에 배었어.
# 침묵의 전쟁
T smith|단야에게 떨리는 종 받기
smith: 소리는 안 나도 떨려. 등에 지고 있으면 네 박자가 등뼈로 온다.
nar: 만 명이 싸우는데 아무 소리도 나지 않았다. 악단 다섯은 발을 굴러 땅을 울렸다. 땅은 소리를 삼키지 못하게 했다.
W 3|땅을 울려 길 알리기
E war|떨리는 종 나르기|떨리는 큰종
B war:s_gongdong|마연의 북으로 땅 흔들기
s_gongdong: 안 들려도 된다고! 가슴으로 치면 가슴이 듣는다! 자, 네 피리도 가슴으로 불어!
# 빈 악보
T inn|홍련에게 빈 악보 받기
inn: 손님들이 한 줄씩 적었어. 음표는 몰라서 그림으로. 이건 웃는 거, 이건 국 끓는 거.
K rift|삼켜진 소리의 창고 찾기
F rift|첫 울음소리 찾기
B rift:captain|강하나의 줄 채우기
captain: 나도 한 줄 적었다. 퇴근하는 발소리다. 세상에서 제일 좋은 소리라고 생각한다.
# 모두가 지은 노래
K peak|소리 없는 산 오르기
H peak|침묵을 지키는 자 넘기|침묵 수호자
D peak|악보 완성될 때까지 지키기|모두의 악보
B peak:jincheonma|진천마에게 여섯째 가락 들려주기
cheonma: 노래를 다 삼켰는데 하나도 기억나지 않는다. 배 속이 이렇게 시끄러운데, 왜 외롭지.
me: 노래는 삼키는 게 아니라 주고받는 거예요. 제가 한 마디 불면, 다음은 당신이에요.
>nar: 곡비연이 불고, 기다렸다. 아무 소리도 나지 않았다. 그래도 기다렸다. 아주 오래.
>cheonma: ...흠, 흠흠.
>me: 네, 그거예요. 방금 그게 여섯째 가락이에요.
>nar: 소리가 돌아왔다. 새도, 물도, 옥분의 콧노래도. 여섯째 가락은 부를 때마다 다르다. 다음 사람이 이어 부르게 되어 있다.
`,haenam:`
1: 물 빠진 바다
## 바다가 보낸 편지
# 병 속의 쪽지
T granny|옥분에게 쪽지 읽어 달라 하기
granny: 유리병에 든 쪽지구나. '바다가 이상해요. 구해 주세요. 해랑에게.' 보낸 이가... 해랑?
me: 저요? 제가 저한테 보냈다고요? 저 글씨 이렇게 예쁘게 못 쓰는데!
K coast|병이 떠내려온 바닷가 뒤지기
G coast|다른 병 줍기|유리병 쪽지
B coast|해적 여왕 흑교와 쪽지 순서 맞추기
heukgyo: 백 통이 넘는군. 날짜가 전부 내일이다. 해랑, 넌 내일의 네게서 편지를 받은 거야.
# 내일의 해랑
T healer|서하에게 어지럼 보이기
healer: 바닷물에서 시간 냄새가 나요. 병 속에 담겼을 때 시간이랑 섞였나 봐요.
K rift|물이 새는 틈 찾기
D rift|흘러드는 편지 지키기|편지 웅덩이
B rift|추적대장 강하나와 물 퍼내기
captain: 틈에 바닷물이 허리까지 찼다. 규정에 수영은 없었다. 살려 다오.
# 배고픈 파도
T inn|홍련에게 이상한 생선 보이기
inn: 이 생선, 배를 갈라 보니 속이 텅 비었어. 요새 잡히는 게 다 그래. 바다가 굶나?
me: 바다가 굶어요? 안 돼요! 바다한테 뭘 먹이지? 물?
K marsh|파도가 할퀸 늪 보기
F marsh|굶은 파도의 집 찾기
B marsh|혈마 적련에게 바다 맛보게 하기
jeokryeon: 이건 천마심의 맛이다. 병에서 바다가 나올 때 같이 나온 게지. 네 바다에 무언가 숨었어.
# 해녀 할머니의 숨
T granny|옥분에게 해녀 친구 소개받기
granny: 내 친구가 해녀였다. 숨을 백까지 참았지. 비결이 뭐냐니까, 물 밖에 보고 싶은 사람을 하나 정하라더라.
K coast|숨 참고 잠수하기
C coast|물속에서 연참 잇기
B coast:s_jeomchang|양예린과 숨 참기 겨루기
s_jeomchang: 숨 참기! 자신 있습니다! 하나! 둘! 셋! ...세느라 숨을 다 썼습니다!
# 가라앉은 등불
T smith|단야에게 물속 등불 받기
smith: 물에 넣어도 안 꺼지는 등불이야. 고래기름 말고 반딧불로 만들었어.
K tomb|바다 밑 무덤 걷기
E tomb|가라앉은 배 끌어 올리기|침몰한 돛배
B tomb|황릉의 여제 진령의 바닷속 별장
jinryeong: 짐의 여름 별장이 바다 밑에 있었는데 잊고 있었다. 물고기들이 세를 내고 살더구나. 착하다.
# 내일에게 쓰는 답장
T merchant|묘월에게 안 젖는 종이 사기
merchant: 답장은 뭐라고 쓸 거야?
me: '받았어요! 갈게요! 밥 챙겨 먹고 있어요!' 이렇게요!
K peak|눈 녹은 물길 거슬러 가기
H peak|파도를 삼키는 자 잡기|파도 먹는 자
B peak:s_haenam|내일에서 온 해랑과 만나기
s_haenam: 진짜 왔네! 나 바보! 고마워! 근데 진짜 나인지 확인해야 하니까 싸우자!
>nar: 두 해랑은 똑같이 이기고 똑같이 웃었다. 내일의 해랑이 말했다. '바다 제일 깊은 데로 가. 거기 애가 하나 있어.'
## 섬들의 왕
# 움직이는 섬
T inn|홍련에게 섬 소문 듣기
inn: 섬이 걸어 다닌대. 어제는 동쪽, 오늘은 우리 집 뒤뜰 앞 바다. 방값 안 내고 구경하고 갔대.
K coast|움직이는 섬에 오르기
F coast|섬의 눈 찾기
B coast:s_gollyun|섬에 사는 소하린 구하기
s_gollyun: 저는 가만히 있었는데 섬이 길을 잃었어요! 이번엔 진짜 제 잘못 아니에요!
# 거북이 할아버지
T healer|서하에게 섬의 맥 재 달라 하기
healer: 섬이 살아 있어요. 거북이예요. 맥이 한 시진에 한 번 뛰어요. 그리고 많이 배고파해요.
me: 할아버지! 뭐 드시고 싶으세요! ...해초요? 산더미만큼요? 알겠어요!
K bamboo|대숲만 한 해초 숲 베기
G bamboo|바다 상추 따기|바다 상추
B bamboo|살막주 야희에게 등딱지 긁어 달라 하기
yahui: 살수 십 년에 거북이 등 긁기는 처음이야. ...눈을 감네. 기분 좋은가 봐. 나도 좀.
# 등에 진 나라
T granny|옥분과 섬사람들 만나기
granny: 등딱지 위에 마을이 셋이나 있구나. 자기들이 거북이 위에 사는 줄도 모르더라.
K desert|섬이 가려는 길 살피기
D desert|거북의 알 지키기|거북의 알
B desert|사막여제 사란에게 모래사장 빌리기
saran: 거북이가 알을 낳으러 내 사막까지 왔다고? 모래는 많다. 쓰라고 해라. 따뜻한 쪽으로.
# 왕을 자처한 자
T merchant|묘월에게 섬의 왕 이야기 듣기
merchant: 어떤 남자가 자기가 섬들의 왕이래. 거북이 목에 쇠사슬을 걸었어. 통행세도 받고.
K camp|왕의 병졸 물리치기
H camp|쇠사슬 쥔 자 잡기|사슬지기
C camp|사슬 끊을 때까지
B camp|두목 적월에게 왕 흉내 비웃게 하기
jeokwol: 왕? 나도 어릴 때 했어, 왕놀이. 그거 옆에 아무도 없으면 되게 심심한데.
# 외로운 왕
T smith|단야에게 사슬 자르는 가위 받기
smith: 바다 쇠로 만든 가위다. 자르는 건 쉬워. 그 왕이 왜 사슬을 걸었는지 묻는 게 어렵지.
nar: 왕은 배가 난파해 스무 해를 혼자 섬에서 산 뱃사람이었다. 거북이가 떠날까 봐 사슬을 걸었다고 했다.
K grave|난파선의 무덤 치우기
E grave|왕의 짐 옮기기|왕의 이삿짐
B grave:s_hyeolgyo|사비연에게 외로운 사람 맡기기
s_hyeolgyo: 우리 성에 뱃사람은 없었는데. 애들한테 매듭 묶는 법 가르칠 수 있대? 그럼 합격.
# 거북이 등의 해전
T master|취노를 거북이에 태우기
master: 평생 말은 타 봤어도 섬은 처음 탄다! 멀미 난다! 술은 안 흘렸다!
nar: 해남의 배 열두 척과 거북이 한 마리가 전장에 닿았다. 마교의 병사들은 산이 걸어온다고 소리쳤다.
W 3|거북이 앉을 자리 만들기
C war|거북이 등에서 싸우기
B war:s_jongnam|진소월에게 거북이 세금 면제받기
s_jongnam: 거북이도 재산세 대상입니다만... 알을 키운다고요. 육아 중이면 면제입니다. 대신 증명해 보시죠.
## 하늘을 나는 물고기
# 비가 거꾸로 오는 날
T granny|옥분과 거꾸로 오는 비 맞기
granny: 비가 땅에서 하늘로 올라가는구나. 빨래는 어디에 널어야 하나.
me: 바다가 하늘로 이사 가고 있어요! 구름에 고래 지느러미가 보였어요!
K forest|거꾸로 비 내리는 숲 가기
G forest|떠오르는 물고기 붙잡기|떠오르는 물고기
B forest|구미호 아랑의 젖은 꼬리 말리기
gumiho: 밑에서 비가 오니 꼬리 안쪽이 젖는다! 천 년 살면서 제일 불쾌한 날이다!
# 구름 어부
T smith|단야에게 구름 그물 받기
smith: 그물코를 바람으로 엮었어. 진짜야. 만드는 나도 안 믿겨.
K desert|구름 끝자락 타기
D desert|구름 닻 지키기|구름 닻
B desert:s_mudang|유청하에게 하늘에서 균형 잡기
s_mudang: 위가 아래가 되고 아래가 위가 되면, 그냥 태극입니다. 떨어지지만 않으면요.
# 고래의 노래
T inn|홍련과 고래 소리 듣기
inn: 밤마다 하늘에서 웅웅거려. 손님들은 무섭다는데, 나는 왠지 졸리더라.
K rift|고래가 헤엄치는 하늘 오르기
F rift|고래의 노래 조각 찾기
B rift:s_hyeongsan|곡비연에게 고래 노래 통역 부탁하기
s_hyeongsan: 고래가 이렇게 말해요. '아래에 있는 아이가 울어서, 무서워서 위로 왔다'고요.
# 바다 밑의 아이
T healer|서하에게 깊은 물 견디는 약 받기
healer: 귀가 아프면 꿀꺽 삼키세요. 무서우면 노래하시고요. 저는 물이 무서워서 여기서 기다릴게요.
me: 괜찮아요! 바다는 무서운 게 아니라 큰 거예요! 큰 거랑 무서운 거는 달라요!
K tomb|바다 밑 계단 내려가기
C tomb|숨이 다할 때까지
B tomb|진령에게 심해 이야기 듣기
jinryeong: 짐의 별장 아래에 더 깊은 곳이 있다. 짐도 안 간다. 거기서는 배고프다는 소리만 들린다.
# 돌아오지 않는 비
T merchant|묘월에게 하늘 짐배 빌리기
merchant: 하늘로 간 바다를 다시 옮기려면 비가 될 이유가 있어야 해. 구름은 땅이 그리울 때 비가 되거든.
K camp|메마른 논 지키기
E camp|고향 흙 하늘로 보내기|고향 흙 수레
H camp|비를 병에 담아 파는 자 잡기|비 장수
B camp:s_gaebang|달래와 기우제 지내기
s_gaebang: 기우제엔 떡이 필요해! 하늘에 하나, 나 하나, 하늘에 하나, 나 둘! 불만 있으면 덤벼!
# 내리는 바다
nar: 땅이 한목소리로 바다를 불렀다. 구름이 울컥하더니, 천하에 짠비가 내렸다. 물고기도 같이 내렸다.
T master|취노와 물고기 주워 담기
master: 안주가 하늘에서 떨어진다! 내가 착하게 살았구나!
W 2|물고기 내린 전장 정리하기
D war|갓 돌아온 고래 지키기|뭍에 내린 고래
B war|좌호법 묵련과 고래 밀기
mukryeon: 고래의 무게를 계산해 봤다. 셋이 밀면 안 되고, 만 명이면 된다. 우리 병사도 빌려주마.
## 가장 깊은 곳
# 부르는 물결
T granny|옥분의 배웅 받기
granny: 제일 깊은 데로 간다고? 숨 참는 비결 기억하지. 보고 싶은 사람은 정했니?
me: 한 명만요? 너무 많은데! 할머니랑, 흑교 선장님이랑, 아버지랑, 밥이랑!
K coast|깊은 바다의 문 찾기
F coast|아버지의 잠수종 찾기
B coast|해적 여왕 흑교에게 밧줄 맡기기
heukgyo: 이 밧줄 끝은 내가 잡는다. 세 번 당기면 끌어 올린다. 당길 힘이 없으면... 내가 내려간다.
# 천마의 바다
T master|취노의 상에서 설무연 데려가기|hero:cheonma
cheonma: 바다를 마신 날, 나는 바다 밑에 무언가를 떨어뜨렸다. 아마도 나 자신이었을 것이다.
me: 떨어뜨린 건 주우면 돼요! 해남에선 그게 직업이에요!
K marsh|가라앉은 늪길 지나기
C marsh|물살을 거꾸로 타기
B marsh:mukryeon|수영 못 하는 묵련 띄우기
mukryeon: 나는 물이 무섭다. 동생을 놓친 뒤로. ...튜브라고? 이 오리 모양을 허리에 끼라고?
# 아버지의 항로
T smith|단야에게 아버지 배 고쳐 받기
smith: 이십 년 연착한 배, 다시 뜬다. 돛의 물고기 그림은 안 고쳤어. 손대면 안 될 것 같아서.
K rift|아버지의 항해 일지 따라가기
E rift|아버지의 배 끌고 나가기|물고기 돛배
B rift|추적대장 강하나의 출항 허가
captain: 도착 예정, 미정. 귀항 예정, 저녁 식사 전. 이렇게 적는 게 맞나? ...맞다. 다녀와라.
# 바다의 군대
T healer|서하에게 소금물 약 받기
healer: 울면 이걸 마셔요. 바다에서는 울어도 티가 안 나지만, 목은 마르거든요.
nar: 해남의 배, 해적의 배, 거북이, 고래, 날던 물고기가 한 줄로 섰다. 해랑이 노를 들었다.
W 3|바다로 가는 길목 되찾기
D war|출항하는 배들 지키기|천 척의 배
B war:heukgyo|선장이 되는 시험
heukgyo: 마지막 시험이다. 나를 이기면 내 모자를 주마. 바다에서 선장은 하나다. 자, 해랑 선장.
# 빛이 닿지 않는 곳
T inn|홍련에게 도시락 받기
inn: 물속에서도 안 젖는 도시락이래. 열어 보니 그냥 기름종이를 열 겹 쌌더라. 다녀와.
K tomb|어둠 속 더듬어 가기
H tomb|심해의 이빨 물리치기|심해의 이빨
C tomb|노래하며 싸우기
nar: 가장 깊은 곳에서 해랑은 노를 멈췄다. 아무것도 보이지 않는데, 누가 훌쩍이는 소리가 들렸다.
# 풍덩
K peak|바다 밑의 천마봉 오르기
D peak|밧줄이 버틸 동안 지키기|흑교의 밧줄
B peak:jincheonma|물속의 진천마에게 헤엄 가르치기
cheonma: 저 아이가 나를 바다에 버렸다. 나는 헤엄을 모른다. 그래서 물을 다 마셨다. 가라앉지 않으려고.
me: 헤엄 몰라요? 그럼 가르쳐 줄게요! 제일 먼저, 몸에 힘을 빼요! 저 잡아요!
>nar: 진천마는 산만 한 팔로 해랑의 손가락 하나를 잡았다. 그리고 힘을 뺐다. 몸이 떠올랐다. 아주 천천히.
>cheonma: ...떠 있다. 가라앉지 않는다.
>me: 바다가 들어 주는 거예요! 힘만 빼면 다 들어 줘요! 자, 밧줄 세 번 당길게요! 저녁밥 시간이에요!
>nar: 밧줄이 세 번 당겨졌다. 흑교는 욕을 하면서 울었다. 해남의 바다는 그날부터 파도 소리가 조금 더 부드럽다.
`,jeonjin:`
1: 하루에 하나씩
## 돌아오는 기억들
# 넘치는 수첩
T healer|서하에게 두통 말하기
healer: 이번엔 잊어버려서가 아니라 너무 많이 떠올라서 아프시다고요?
me: 어제는 다섯 살 때 먹은 떡이, 오늘은 떡을 준 사람이 생각났습니다. 그런데 그 사람 얼굴만 비어 있습니다.
K grave|기억이 묻힌 봉인석 살피기
G grave|깨진 봉인석 조각 줍기|봉인석 조각
B grave|백골 부인에게 사과한 이유 찾기
baekgol: 네가 왜 사과했는지 나도 알아냈어. 넌 언니를 살리려고 이 사당 봉인을 헐어다 썼대. 그래서 내가 깨어난 거고.
# 떡을 준 사람
T granny|옥분에게 떡 맛 확인하기
granny: 쑥 냄새가 나고 팥이 짰다고? 그건 우리 집 떡이 아니다. 산 너머 봉이네 떡이지.
K forest|봉이네 떡집 찾아가기
D forest|떡집 간판 지키기|봉이네 떡집 간판
B forest|구미호 아랑의 거울 조각 받기
gumiho: 네가 깬 거울 말이다. 조각마다 다른 날이 비친다. 하나 주마. 떡이 비치는 조각이다.
# 봉인의 이웃
T merchant|묘월에게 옛 봉인지기 명단 사기
merchant: 봉인지기는 대대로 있었어. 너는 열두 번째. 앞의 열한 명은... 자기 이름을 잊고 끝났대.
me: 제가 그분들 이름을 찾아 드려야겠습니다. 저는 수첩이 있으니까요.
K tomb|봉인지기의 납골당 찾기
F tomb|열한 개의 수첩 찾기
B tomb|황릉의 여제 진령에게 약속 하나 더 하기
jinryeong: 백한 번째 만남이다. 이번엔 네가 먼저 알아보는구나. 절은 됐다. 앉아라.
# 열한 명의 저녁
T inn|홍련에게 열두 사람 자리 부탁하기
inn: 또 빈자리에 밥상이야? 요새 유행이네. 그래도 상은 제대로 차려 줄게.
K desert|첫째 봉인지기의 고향 가기
E desert|열한 개의 위패 모시기|봉인지기 위패
B desert|사막여제 사란에게 셋째의 소식 듣기
saran: 셋째 봉인지기는 내 유모였다. 매일 내 이름을 물었지. 매일 대답했다. 그게 좋았다.
# 언니의 거짓말
T master|취노에게 어린 날 묻기
master: 주먹밥을 반으로 나누면 무연이는 늘 작은 쪽을 먹었다. 그리고 너한테 배부르다고 했지. 거짓말이었어.
me: 저는 그걸 믿고 큰 쪽을 다 먹었습니다. 언니의 배고픔은... 제가 만든 겁니까?
K rift|그날의 주먹밥 보러 가기
C rift|기억이 흩어지기 전에
B rift:s_jeonjin|봉인을 풀지 말라는 또 하나의 나
nar: 잊는 편이 편하다고, 능설화의 얼굴을 한 그림자가 말했다. 수첩을 덮으라고 했다.
# 작은 쪽
T smith|단야에게 새 수첩 받기
smith: 표지는 쇠로 했어. 물에도 불에도 안 젖고 안 타. 잊어버릴 순 있지만 잃어버리진 못해.
K peak|언니가 사는 산으로
H peak|기억을 막는 봉인 풀기|굳은 봉인
B peak:cheonma|언니에게 큰 쪽 돌려주기
cheonma: 그걸 아직도 마음에 두었느냐. 배부르다는 말은 거짓이었지만, 네가 먹는 걸 보는 게 좋다는 건 참말이었다.
>me: 수첩 새 장에 적겠습니다. '오늘은 언니가 큰 쪽을 먹었다.'
## 시간 속의 약속
# 미래에서 온 글씨
T inn|홍련에게 수첩 뒷장 보이기
inn: 아직 안 쓴 장에 글씨가 있는데? '삼월 초사흘, 봉인이 깨진다. 도망칠 것.' 네 글씨잖아.
K bamboo|경고가 가리킨 곳 가기
G bamboo|찢겨 날린 뒷장 줍기|미래의 수첩 장
B bamboo|살막주 야희에게 필체 감정 맡기기
yahui: 네 글씨 맞아. 그런데 손을 떨면서 썼어. 네가 떨 일이 뭐가 있지?
# 초사흘까지 이레
T healer|서하와 이레 계획 세우기
healer: 이레 뒤에 무슨 일이 일어나는데 수첩엔 '도망'이라고만 있네요. 도망치실 거예요?
me: 아니요. 적은 사람은 저를 잘 모르는군요. 저는 늘 문턱에 걸려 넘어지는 사람이라, 도망은 못 칩니다.
K coast|봉인의 물길 확인하기
D coast|물 봉인 지키기|바다 봉인문
B coast:s_haenam|내일을 아는 해랑에게 묻기
s_haenam: 저도 내일의 저한테 편지 받아 봤어요! 근데 안 믿어도 돼요! 내일의 저는 겁쟁이더라고요!
# 깨질 봉인
T master|취노에게 봉인 안 듣기
master: 네 봉인에 갇힌 건 무연이의 힘만이 아니다. 네가 잊은 날들이 전부 거기 있어. 깨지면 다 쏟아진다.
K marsh|봉인의 뿌리 살피기
C marsh|이레 치 수련 하루에 하기
B marsh|혈마 적련에게 쏟아지는 법 배우기
jeokryeon: 한꺼번에 쏟아지는 건 무섭지 않아. 혼자 맞는 게 무섭지. 그날 누가 옆에 있을지나 정해라.
# 삼백예순 날의 친구들
T granny|옥분에게 이름 적힌 사람들 부르기
granny: 수첩에 '고마운 사람'이 삼백예순 명이구나. 다 부르면 마당이 모자란데.
me: 저는 얼굴을 다 못 외웁니다. 이름표를 달아 달라고 해야겠습니다. 실례가 될까요?
K camp|잔치 자리 만들기
E camp|손님 태워 오기|손님 마차
B camp|두목 적월의 이름표 달아 주기
jeokwol: 나도 고마운 사람이야? 나 너 털었는데? ...길 알려 줬다고? 그걸 적어 놨어? 우와.
# 초이틀 밤
T merchant|묘월에게 마지막 초 사기
merchant: 내일 해 뜰 때까지 타는 초야. 값은 안 받아. 나도 수첩에 있더라. '웃는 게 예쁨.' 진짜야?
K rift|미래의 자신을 찾아서
H rift|경고를 바꾸는 자 잡기|글씨 바꾸는 자
B rift|추적대장 강하나에게 답 듣기
captain: 미래의 너는 그날 도망쳤다. 그래서 혼자 남았다. 그래서 편지를 썼다. '도망칠 것' 뒤에 글씨가 지워졌더군. '...지 말 것'이었다.
# 초사흘
T healer|서하와 손잡고 기다리기
healer: 삼백예순 명이 다 왔어요. 다들 이름표를 달고요. 준비됐어요?
nar: 봉인이 깨졌다. 스무 해가 한꺼번에 쏟아졌다. 능설화는 울고, 웃고, 넘어졌다. 삼백예순 개의 손이 받쳤다.
W 2|쏟아진 기억이 만든 허깨비 치우기
D war|깨진 봉인 지키기|깨진 봉인
B war:s_mudang|유청하의 부탁 갚기
s_mudang: '잊으면 데려가 달라'고 하셨지요. 이제 안 잊으시니 제 일은 끝입니다. ...섭섭하군요. 마지막으로 한 수.
## 전진의 별
# 떨어진 별 하나
T granny|옥분과 북두칠성 세기
granny: 하나, 둘, 셋... 여섯. 별이 하나 없구나. 내 눈이 이상한 게냐?
me: 아닙니다. 어젯밤 떨어졌습니다. 전진의 일곱째 별, 요광입니다.
K desert|별 떨어진 자리 찾기
F desert|별똥 구덩이 뒤지기
B desert:s_jeomchang|별을 쏜 줄 아는 양예린
s_jeomchang: 제가 안 쐈습니다! 정말입니다! 연습은 했지만 닿을 줄은 몰랐습니다! ...안 닿았지요?
# 여섯 사저
T inn|홍련의 객잔에서 사저들 만나기
inn: 도사 여섯이 왔어. 다들 네 이름 부르면서 울던데. 넌 저 사람들 기억나?
me: ...이제 납니다. 첫째 사저는 웃을 때 코를 찡긋합니다. 제가 여섯 번이나 처음 뵙겠다고 인사한 분들입니다.
K tomb|사저들과 별자리 맞추기
C tomb|북두진의 걸음 익히기
B tomb:s_gongdong|마연에게 일곱 걸음 배우기
s_gongdong: 일곱 번 다치는 주먹이랑 일곱 별 걷는 걸음이랑, 비슷하네. 넘어지는 것까지. 같이 넘어져 보자!
# 별을 주운 아이
T smith|단야에게 별 조각 묻기
smith: 별쇠를 팔러 온 애가 있었어. 안 팔겠대. 춥다고 안고 있으면 따뜻하대서.
K coast|별 안은 아이 찾기
G coast|별가루 따라가기|별가루
B coast|해적 여왕 흑교의 별 볼 줄 아는 눈
heukgyo: 북두칠성이 여섯이면 뱃길을 못 잡는다. 빨리 고쳐라. 어제 우리 배가 산으로 갔다. 진짜 산으로.
# 하늘로 못 가는 별
T master|취노와 아이 재우기
master: 별을 빼앗으면 하늘은 온전해지고 애는 춥다. 둘 중 뭘 고를 거냐?
me: 고르지 않겠습니다. 저는 두 가지를 다 적는 사람입니다.
K forest|겨울 숲에 집 짓기
D forest|아이의 집 지키기|아이의 오두막
B forest|구미호 아랑에게 꼬리 하나 빌리기
gumiho: 아이가 따뜻하면 별은 하늘로 가도 된다는 거지? ...좋다. 꼬리 이불이다. 하룻밤만이다. 이틀까지만.
# 별을 올리는 사다리
T healer|서하에게 고소공포 약 받기
healer: 높은 데가 무서우시다고요? 산에 사시면서요?
me: 최근에 기억났습니다. 여섯 살 때 지붕에서 떨어졌더군요. 모르고 살 때가 용감했습니다.
K rift|하늘 끝까지 오르기
E rift|별 옮기기|요광 별
H rift|별을 노리는 자 막기|별 도둑
B rift:s_gollyun|구름길 길잡이 소하린
s_gollyun: 별자리요? 저는 북두칠성 보고 걷다가 세 번 바다에 빠졌어요! 따라오세요!
# 일곱 자리
nar: 별이 제자리에 걸렸다. 북두진의 일곱째 자리에 능설화가 섰다. 스무 해 동안 비어 있던 자리였다.
T granny|옥분과 별 다시 세기
granny: 일곱이다! 근데 저 일곱째가 좀 깜빡깜빡하는구나.
me: 저를 닮아서 그렇습니다.
W 3|북두진으로 거점 되찾기
C war|일곱 걸음 이어 걷기
B war|좌호법 묵련에게 별자리 가르치기
mukryeon: 별이 일곱이면 짝이 안 맞는다. 하나가 남는다. ...남는 별이 길잡이라고? 그건 몰랐다.
## 아무것도 잊지 않는 법
# 언니가 나를 잊다
T master|취노에게 다급한 소식 듣기
master: 무연이가 오늘 아침 나한테 누구냐고 묻더라. 농담인 줄 알고 웃었다. 농담이 아니었어.
me: 봉인이 깨졌으니 값을 치를 사람이 바뀐 겁니다. 배고픔이 이번엔 언니의 기억을 먹고 있어요.
K grave|언니가 헤매는 사당 찾기
G grave|언니가 흘린 기억 줍기|언니의 기억
B grave:cheonma|나를 모르는 언니
cheonma: 너는 누구지. 처음 보는 얼굴인데, 왜 네가 다치는 게 싫을까.
# 처음 뵙겠습니다
T inn|홍련의 방에서 언니에게 인사하기|hero:cheonma
cheonma: 이 수첩은 무엇이지. '오늘은 언니가 큰 쪽을 먹었다.' 언니가 나인가?
me: 처음 뵙겠습니다. 동생 능설화입니다. 내일도, 모레도 처음 뵙겠습니다. 저 그거 잘합니다.
K forest|언니와 걷던 길 다시 걷기
D forest|언니의 그네 지키기|낡은 그네
B forest|구미호 아랑에게 첫 기억 다시 보기
gumiho: 이번엔 언니 쪽 기억을 보여 주마. 작은 쪽을 먹으면서, 하나도 안 억울해하는 아이다.
# 기억을 옮겨 적다
T merchant|묘월에게 천 권의 수첩 사기
merchant: 천 권? 무슨 책방 차려? ...언니 기억을 전부 적어 준다고? 반값에 줄게. 아니, 그냥 가져가.
K desert|언니를 아는 사람 찾아다니기
E desert|기억 적은 수첩 나르기|천 권의 수첩
B desert|사막여제 사란의 천마 이야기 적기
saran: 천마는 내게 해를 맡기며 '식기 전에 돌려받겠다'고 했다. 농담이었던 것 같다. 지금 생각하니 우습군.
# 나쁜 기억도
T smith|단야에게 지우개 부탁하기
smith: 언니가 저지른 나쁜 일은 지워 달라고? 진심이야?
me: ...아니요. 취소하겠습니다. 다 적겠습니다. 전부 언니니까요.
K marsh|언니가 태운 마을 찾아가기
H marsh|기억을 고쳐 파는 자 잡기|기억 위조꾼
B marsh:s_hyeolgyo|사비연의 기억 받아 적기
s_hyeolgyo: 적어. 우리 성이 무너진 날, 비가 왔어. 그 여자는 울고 있었어. 난 그것도 기억해. 전부 적어.
# 삼백예순한 번째 친구
T healer|서하에게 언니의 맥 듣기
healer: 낮에는 잊으셔도 밤에는 잠꼬대로 이름을 부르세요. '설화야, 문턱 조심.' 매일요.
W 3|언니에게 가는 길 열기
C war|잊어도 손은 기억하는 검
D war|수첩을 읽는 언니 지키기|수첩 읽는 언니
B war:captain|강하나가 연 기록실
captain: 규정상 열람만 가능하다. ...규정을 고쳤다. 대출 가능. 반납 기한, 없음. 언니에게 갖다줘라.
# 잊어도 남는 것
K peak|북두칠성을 이고 오르기
F peak|어린 둘이 숨던 곳 찾기
C peak|둘이서 한 걸음처럼
B peak:jincheonma|진천마에게 수첩 읽어 주기
cheonma: 기억을 다 먹었다. 저 아이의 것도, 네 것도. 그런데 맛이 없다. 이름도, 얼굴도, 아무 맛이 안 난다.
me: 기억은 혼자 먹으면 맛이 없습니다. 읽어 드리겠습니다. 첫 장입니다. '문턱 조심.'
>nar: 능설화는 천 권을 읽었다. 밤이 가고 별이 돌았다. 삼백 권째에 진천마가 웃었고, 칠백 권째에 울었다.
>cheonma: 마지막 장이... 비어 있다.
>me: 네. 오늘 밤에 같이 쓸 겁니다. 당신도 있는 이야기로요.
>nar: 이튿날 아침, 설무연이 물었다. '너는 누구지?' 능설화는 웃으며 주먹밥을 반으로 갈랐다. 설무연의 손이, 저도 모르게 작은 쪽으로 갔다.
>me: 처음 뵙겠습니다, 언니. 큰 쪽은 언니 겁니다.
`},vv={...mv,...hv,...gv,..._v},yv={hwasan:`
# 꽃이 피지 않는 산
T master|취노에게 꽃소식 묻기|s1
nar: 화산에 봄이 왔지만 매화가 한 송이도 피지 않았다. 나무뿌리에서 기운이 통째로 뽑혀 나간 탓이다.
me: 화산파 백서린입니다. 이 마을 거지 어르신이 천하 소문을 다 주우신다기에.
master: 소문은 줍는 게 아니라 빌어먹는 거다. 매화 기운이라면 산채 도적들이 자루에 담아 나르더구나.
me: 꽃을 자루에요?
master: 이 그릇을 가져가라. 쓰러뜨린 놈의 기운이 고이면 휘저어 던지면 된다. 꽃도 결국 기운이니라.
K camp 110|꽃 도둑 흑건파 쓸어내기
G camp 6|흩어진 매화 꽃눈 줍기|매화 꽃눈
B camp|두목 적월에게 꽃값 받기
jeokwol: 꽃눈 한 자루에 금 백 냥이다. 사는 쪽이 누군지는 안 물었지.
me: 묻지 않은 값까지 받아 가겠습니다.
>jeokwol: 살막이다... 살막의 야희가 사 갔다. 꽃은 싫어하는 여자던데.
# 대숲의 꽃무덤
T granny|옥분에게 꽃눈 맡기기|s2,hero:seolha
granny: 꽃눈이 숨은 쉬는구나. 내가 화분에 심어 보마.
seolha: 빙설문의 설하예요. 살막을 쫓고 있어요. 그 여자가 제 사저를 데려갔거든요.
me: 같이 가시죠. 화산은 손님에게 길을 양보합니다.
K bamboo 150|청죽림 살수 걷어내기
H bamboo 3|살막의 세 그림자 잡기|살막 그림자
B bamboo|살막주 야희 쓰러뜨리기
yahui: 매화는 지는 순간이 제일 비싸. 그래서 지게 해 줬지.
me: 저희는 피는 순간을 위해 겨울을 견딥니다.
>yahui: 황릉으로 가 봐. 네 산의 봄이 죽은 여자 머리맡에 꽂혀 있을 테니.
# 봄을 훔친 무덤
T smith|단야에게 부러진 검 맡기기
smith: 검날에 꽃무늬가 있네. 선대가 누구야?
me: 스무 해 전 천마에게 진 분입니다. 이 검도 그때 부러졌지요.
smith: 잘 부러졌어. 부러진 자리가 붙으면 거기가 제일 단단해.
K tomb 180|황릉의 토용 부수기
F tomb 1|무덤 속 기연 찾기
B tomb|황릉의 여제 진령 깨우기
jinryeong: 짐의 머리맡에 봄을 두었더니 천 년 만에 꿈을 꾸었다. 돌려 달라 하지 마라.
me: 꿈은 깨어나야 꿈입니다, 폐하.
# 여우가 기르는 정원
T inn|홍련에게 꽃값 갚기|s3
inn: 여우 고개에 한겨울 매화가 만발했대. 구경꾼은 한 명도 안 돌아왔고.
me: 그건 저희 꽃입니다.
inn: 알아. 그러니까 술값은 네가 내.
K forest 220|홀린 길손들 구해 내기
E forest|꽃수레 호위하기|매화 수레
B forest|구미호 아랑에게서 뿌리 되찾기
gumiho: 천마가 뿌리를 맡기며 그러더구나. 화산에 봄이 오면 자기가 진다고.
me: 그럼 이기는 법은 알았네요. 꽃을 피우면 됩니다.
# 낙양벌의 매화 깃발
W 3|마교의 거점 세 곳 빼앗기
nar: 정파 연합이 낙양벌에 모였다. 화산의 깃발만 꽃이 없어 비어 있다.
me: 빈 깃발은 적을 벤 뒤에 채우겠습니다. 화산, 앞으로!
B war|좌호법 묵련 꺾기
mukryeon: 꽃 따위로 전쟁을 하느냐.
me: 꽃 때문에 하는 겁니다.
# 천마봉에 핀 꽃
T master|취노에게 마지막 인사하기
master: 네 산의 봄을 가져간 아이는 내 첫 제자다. 굶던 아이였지.
me: 그분도 꽃을 기다린 적이 있을까요?
master: 밥을 기다렸다. 꽃은 배부른 뒤에 보이는 거다. 이 주먹밥을 전해 다오.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마와 결판내기
cheonma: 화산의 봄을 삼켰는데도 내 속은 겨울이다. 왜지?
me: 봄은 삼키는 게 아니라 기다리는 거니까요.
>cheonma: 졌다. ...저 나무에, 꽃이 피는군.
>me: 화산의 첫 꽃입니다. 드시지 말고 보세요. 밥은 여기 있습니다.
>nar: 그해 화산의 매화는 서른 해 만에 가장 늦게, 가장 오래 피었다.
`,mudang:`
# 두 쪽 난 태극패
T master|취노에게 깨진 패 보이기|s1
nar: 무당의 태극패가 둘로 쪼개졌다. 흰 쪽은 유청하의 손에, 검은 쪽은 사라진 쌍둥이 언니의 손에 있다.
me: 살생을 금하는 검으로 사람을 찾아야 합니다.
master: 안 죽이고 이기려면 두 배로 세야 한다. 그릇 하나 더 들고 가거라.
K bamboo 110|청죽림의 매복 걷어내기
D bamboo 45|약초 짐 지키기|무당의 약초 짐
B bamboo|살막주 야희에게 언니 소식 묻기
yahui: 네 얼굴을 한 여자를 봤지. 눈빛은 정반대였지만.
me: 어디서 보셨습니까.
yahui: 이기면 말해 줄게. 살려 두는 버릇은 고치는 게 좋겠어.
>yahui: 버려진 사당. 거기서 자기 무덤을 파고 있더라.
# 언니의 무덤
T healer|서하에게 언니의 약 묻기|s2,hero:yeonhwa
healer: 그분이라면 약을 지으러 왔었어요. 기억을 지우는 약을요.
yeonhwa: 사당에 봉인이 하나 있어요. 도사 연화가 외상으로 풀어 드리죠.
me: 무당은 외상을 하지 않습니다.
yeonhwa: 그럼 선물로 해요. 나중에 이자만 받을게요.
K grave 160|사당의 망자 잠재우기
G grave 5|찢어진 편지 조각 모으기|언니의 편지
B grave|백골 부인에게 무덤 주인 묻기
baekgol: 이 무덤은 비었어. 산 여자가 자기 이름을 묻고 갔거든.
me: 이름을 버렸다면, 제가 불러 드리면 됩니다.
# 바다로 간 검은 패
T inn|홍련에게 뱃길 묻기
inn: 검은 옷 입은 네 얼굴이 해적 항구에서 배를 샀어. 셈은 정확하더라.
me: 언니는 늘 거스름돈까지 세었습니다.
K coast 190|귀신 항구의 해적 막기
F coast 2|바닷가 기연 두 곳 찾기
B coast|해적 여왕 흑교 제압하기
heukgyo: 그 여자는 이제 배 안 타. 마교에서 제일 높은 자리 바로 옆에 앉았거든.
me: 호법이 되었다는 말입니까.
# 찢어진 시간의 거울
T master|취노에게 음과 양 배우기|s3
master: 흰 것이 검은 것을 이기려 들면 태극이 아니라 그냥 싸움이지.
me: 언니를 이기지 말라는 말씀입니까?
master: 이기되, 없애지는 말라는 말이다.
K rift 220|시간의 틈 메우기
H rift 3|시간 도둑 셋 붙잡기|시간 도둑
B rift|추적대장 강하나 설득하기
captain: 기록에 따르면 무당의 쌍둥이는 서로를 벤다. 바꿀 셈인가?
me: 기록이 틀릴 때까지 하겠습니다.
# 자매의 전장
D war 60|무당의 진 지키기|태극 깃발
nar: 마교의 선봉에 유청하와 같은 얼굴이 섰다. 이름은 묵련, 천마신교의 좌호법.
W 2|마교의 거점 두 곳 빼앗기
B war|언니 묵련을 멈춰 세우기
mukryeon: 비켜라. 나는 사부가 죽인 셈 친 아이다.
me: 저는 한 번도 그런 셈을 한 적이 없습니다.
>mukryeon: ...거스름돈이다. 가져가라.
>nar: 언니가 던진 검은 패가 흰 패에 붙어 하나가 되었다.
# 하나가 된 원
T master|취노의 주먹밥 받기
master: 천마도 누군가의 반쪽이다. 밥 주는 놈이 없어서 반쪽으로 굳었지.
me: 채우러 가겠습니다.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마와 결판내기
cheonma: 묵련을 살려 보냈다고? 무당의 검은 무르구나.
me: 무른 물이 산을 깎습니다.
>cheonma: 베지 않는군. 끝까지.
>me: 원을 그리면 끝이 처음에 닿습니다. 처음엔 배가 고프셨지요?
>cheonma: ...그 주먹밥, 이리 다오.
`,gollyun:`
# 사라진 산문
T master|취노에게 빈 산 이야기하기|s1
nar: 심부름에서 돌아온 소하린을 맞은 것은 텅 빈 곤륜산이었다. 밥상은 아직 따뜻했다.
me: 삼백 명이 밥을 먹다 사라졌습니다. 국이 식지도 않았어요.
master: 국이 안 식었으면 시간이 멈춘 게다. 서역 바람에 모래시계 소리가 난다더라.
K desert 110|모래바람 길 뚫기
G desert 6|깨진 모래시계 조각 줍기|모래시계 조각
B desert|사막여제 사란에게 길 묻기
saran: 내 사막에서 길을 묻는 자는 둘 중 하나다. 바보거나, 곤륜이거나.
me: 둘 다입니다. 길 좀 알려 주세요.
>saran: 하늘이 찢긴 곳을 찾아라. 네 사문은 죽은 게 아니라 늦어지고 있다.
# 늦어지는 사람들
T granny|옥분에게 낡은 일기 보이기|s2,hero:s_jeonjin
granny: 이 글씨, 우리 할머니가 어릴 때 본 도사님 글씨구나. 백 년은 됐지.
me: 어제 헤어진 막내 사제 글씨입니다.
s_jeonjin: 전진의 능설화입니다. 시간에 관한 봉인이라면 저희 사당에 있습니다. 다만 제가 자꾸 잊어버려서요.
K grave 160|봉인 사당의 망자 치우기
F grave 2|사당의 기연 두 곳 찾기
B grave|백골 부인에게 백 년 전 묻기
baekgol: 백 년 전에도 네 냄새가 났어. 눈 냄새. 매일 같은 시각에 울더라.
me: 막내가 울보입니다. 데리러 가야겠어요.
# 여우의 하루
T inn|홍련에게 되풀이되는 하루 듣기
inn: 여우 고개에선 아침이 세 번씩 온대. 월세를 세 번 받을 수 있나 고민 중이야.
me: 시간이 새는 구멍이 거기 있군요.
K forest 190|세 번 오는 아침 끊기
D forest 50|시간 봉인석 지키기|시간 봉인석
B forest|구미호 아랑 깨우기
gumiho: 천마가 하루를 접어 내게 줬다. 난 영원히 젊고, 네 사문은 영원히 저녁밥이지.
me: 밥은 식기 전에 먹어야죠. 접힌 하루, 펴 드리겠습니다.
# 구름 너머의 식탁
T smith|단야에게 창끝 갈기|s3
smith: 시간을 찌를 창이라고? 그건 못 만들어. 대신 안 멈추는 창은 만들 수 있지.
me: 그거면 됩니다. 저도 안 멈춥니다.
K rift 230|시간의 틈으로 뛰어들기
E rift|사제들 데리고 나오기|곤륜의 피난 수레
B rift|추적대장 강하나와 시간 다투기
captain: 삼백 명을 되돌리면 역사가 삼백 군데 틀어진다.
me: 삼백 명이 저녁을 먹는 것도 역사입니다.
>captain: ...보고서에는 저녁 식사로 적어 두지.
# 곤륜, 전장에 서다
W 3|마교의 거점 세 곳 빼앗기
nar: 백 년 늦은 제자 삼백 명이 낙양벌에 도착했다. 다들 배가 불렀다.
B war|좌호법 묵련 꺾기
mukryeon: 죽은 문파가 어떻게 싸우지?
me: 늦었을 뿐이라니까요.
# 멈춘 시계의 주인
T master|취노에게 시간의 주인 듣기
master: 천마가 시간을 멈추려 한 건 굶던 그 저녁으로 돌아가고 싶어서다.
me: 돌아가서 뭘 하려고요?
master: 밥을 먹으려고. 자, 식기 전에 갖다줘라.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마와 결판내기
cheonma: 하루만 더 있으면 그 저녁에 닿는다. 방해하지 마라.
me: 그 저녁은 지나갔어요. 다음 저녁이 있잖아요.
>cheonma: 다음 저녁이라... 생각해 본 적이 없군.
>me: 곤륜은 자리가 많습니다. 삼백 명 밥에 한 숟갈 더 얹는 건 일도 아니에요.
`,ami:`
# 검은 열병
T healer|서하와 환자 돌보기|s1
nar: 아미산 아래 마을에 검은 열병이 돌았다. 의녀 정연은 침통 하나를 들고 산을 내려왔다.
healer: 맥이 거꾸로 뛰어요. 이런 병은 본 적이 없어요.
me: 병이 아니라 독입니다. 누군가 샘에 풀었어요. 해독초는 여우 고개에 있습니다.
K forest 110|약초 길의 요괴 쫓기
G forest 7|은빛 해독초 캐기|은빛 해독초
B forest|구미호 아랑 진맥하기
gumiho: 의원이 여우를 치료하러 왔느냐, 잡으러 왔느냐?
me: 맥부터 짚고 정하겠습니다. 가만히 계세요.
>gumiho: ...나도 그 샘물을 마셨다. 핏빛 늪에서 흘러온 물이야.
# 핏빛 늪의 우물
T master|취노에게 해독탕 먹이기|s2,hero:s_hyeongsan
master: 쓰다! 술보다 쓴 건 처음이다.
s_hyeongsan: 형산의 곡비연입니다. 환자들이 잠들지 못한다기에 자장가를 들고 왔어요.
me: 약보다 나은 게 잠입니다. 고맙습니다.
K marsh 160|혈지의 독기 걷어내기
D marsh 50|해독 가마솥 지키기|해독 가마솥
B marsh|혈마 적련의 독 끊기
jeokryeon: 독이 아니야. 천마께서 만드신 약이지. 고통을 못 느끼게 하는 약.
me: 고통을 못 느끼면 상처도 못 봅니다. 그건 약이 아닙니다.
# 죽은 자의 처방전
T healer|서하와 처방 맞춰 보기
healer: 재료 하나가 비어요. 삼백 년 전에 끊긴 약재예요.
me: 삼백 년 전 사람에게 물으면 되겠네요. 사당에 한 분 계시죠.
K grave 190|사당의 병자들 재우기
F grave 2|옛 약방의 기연 두 곳 찾기
B grave|백골 부인에게 처방 묻기
baekgol: 산 사람이 나한테 어디 아프냐고 물은 건 처음이야.
me: 삼백 년 굶으셨으면 속부터 달래야 합니다. 미음부터요.
# 바다에 푼 약
T inn|홍련에게 약배 빌리기|s3
inn: 약을 나르는 배는 해적도 안 턴댔는데, 요샌 약만 턴대.
me: 약이 필요한 해적이 있다는 뜻이군요.
K coast 220|약배 길 열기
E coast|해독약 수레 나르기|해독약 수레
B coast|해적 여왕 흑교 치료하기
heukgyo: 약을 내놔. 내 선원 절반이 앓고 있다!
me: 털지 않아도 드렸을 겁니다. 줄을 서시면요.
# 전장의 붉은 천막
D war 70|의료 천막 지키기|아미의 의료 천막
nar: 정연은 정파의 천막과 마교의 천막 사이에 자기 천막을 쳤다.
me: 다친 사람은 다 이쪽으로 오세요. 옷 색은 안 봅니다.
H war 4|독을 푼 장수 넷 베기|독 푸는 장수
B war|좌호법 묵련 막기
mukryeon: 우리 병사까지 살리다니, 제정신이냐.
me: 제정신이니까 살리는 겁니다.
# 마지막 환자
T master|취노에게 천마의 병 묻기
master: 그 아이 병은 네가 이름을 알 거다.
me: 굶주림. 가장 오래된 병이지요.
master: 약은 이거다. 식기 전에 먹여라.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마 진맥하기
cheonma: 나는 아프지 않다. 아무것도 느껴지지 않는다.
me: 그게 제일 위중한 증세입니다. 치료를 시작하겠습니다.
>cheonma: ...아프다. 여기가.
>me: 다행입니다. 아프면 낫습니다. 자, 한 술 뜨세요.
`,hyeolgyo:`
# 무너진 핏빛 성
T master|취노에게 이름 숨기기|s1
nar: 천마신교가 혈교를 하룻밤에 지웠다. 살아남은 것은 소교주 사비연 하나였다.
me: 지나가던 사람입니다. 밥 한 그릇만.
master: 지나가던 사람 옷에 혈교 문장이 있구나. 밥은 준다. 대신 그릇은 네가 씻어라.
me: ...보통은 도망가던데요.
K grave 110|교도들의 무덤 지키기
G grave 6|혈교의 명패 거두기|혈교 명패
B grave|백골 부인에게 교도들 부탁하기
baekgol: 네 교도 이백 명, 다 여기 누웠어. 배고프다고 울더라.
me: 그 울음 값은 천마에게 받겠다. 비켜라.
# 배신자의 산채
T smith|단야에게 낫 맡기기|s2,hero:jeokwol
smith: 피 냄새가 밴 낫이네. 닦아 줄까, 갈아 줄까?
me: 둘 다. 이제 다른 걸 벨 거니까.
jeokwol: 야, 소교주! 우리 산채에도 배신자가 숨어들었다. 이번만 같은 편 해 줄게.
K camp 160|산채에 숨은 첩자 쓸어내기
H camp 3|배신한 세 장로 처단하기|배신한 장로
B camp|가짜 두목 쓰러뜨리기
jeokwol: 저건 내 얼굴을 한 가짜야! 진짜 나는 네 옆에 있잖아!
me: 둘 다 시끄러운 건 똑같네.
# 서역으로 팔린 아이들
T granny|옥분에게 아이들 이야기 듣기
granny: 네 교의 아이들이 사막으로 끌려갔다더라. 혈교라고 다 나쁜 놈은 아니었지.
me: 나쁜 놈 맞습니다. 그래도 애들은 데려와야죠.
K desert 190|노예 상단 부수기
E desert|혈교 아이들 데려오기|아이들이 탄 수레
B desert|사막여제 사란에게서 문서 빼앗기
saran: 혈교가 아이를 구하러 오다니, 사막에 눈이 오겠구나.
me: 그 입에 모래나 물고 있어.
# 어머니의 늪
T inn|홍련에게 어머니 소식 듣기|s3
inn: 핏빛 늪에 붉은 머리 여자가 있대. 네 얘기를 자주 한다더라.
me: ...어머니는 죽었어. 내 눈앞에서.
K marsh 220|혈지로 들어가기
D marsh 50|아이들의 천막 지키기|아이들의 천막
B marsh|혈마 적련, 어머니와 마주하기
jeokryeon: 비연아. 천마에게 심장을 주고 살아났다. 너도 이리 오렴.
me: 어머니라면 도망치라고 했을 거야. 그날처럼.
>jeokryeon: ...그래. 도망쳐라, 이번엔 앞으로.
# 피 대신 흘릴 것
W 3|마교의 거점 세 곳 빼앗기
nar: 정파 연합이 혈교의 깃발을 보고 웅성거렸다. 사비연은 맨 앞에 섰다.
me: 뒤에서 찌를 거면 지금 찔러. 아니면 따라와.
B war|좌호법 묵련 꺾기
mukryeon: 사파가 정파 앞에 서다니. 우스운 꼴이다.
me: 앞에 서면 등이 잘 보이거든. 아무도 안 찌르네.
# 두 마녀
T master|취노의 주먹밥 받기
master: 복수냐, 심부름이냐?
me: 가면서 정할게요.
master: 주먹밥이 식기 전에 정해라.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마에게 빚 받기
cheonma: 살아남은 아이가 칼을 들고 오는 것, 그건 내가 만든 버릇이지.
me: 그 버릇, 여기서 끊을 거야.
>cheonma: 왜 베지 않지? 나는 네 모든 것을 앗았다.
>me: 널 베면 네 애들이 나를 찾아오겠지. 지겨워. 먹어, 이거나.
>nar: 혈교의 새 규율 첫 줄. 피를 보기 전에 밥부터 먹인다.
`,jeomchang:`
# 해가 짧아진 나라
T granny|옥분에게 짧은 낮 이야기 듣기|s1
nar: 낮이 하루에 한 뼘씩 짧아졌다. 해를 쏘았다는 검을 이은 점창파에게 세상의 눈길이 쏠렸다.
granny: 너희 조상이 해를 하나 더 쏜 게 아니냐?
me: 억울해 죽겠습니다. 저 양예린이 범인을 잡아 오겠습니다!
K camp 110|햇볕 도둑의 산채 치기
G camp 6|햇살 구슬 되찾기|햇살 구슬
B camp|두목 적월에게 햇볕 돌려받기
jeokwol: 햇볕을 구슬에 담으면 겨울에 비싸게 팔린다더라.
me: 그걸 사 가는 게 누군데요!
>jeokwol: 서역의 여제. 거긴 해가 너무 많은데 왜 사는지 몰라.
# 해가 지지 않는 사막
T smith|단야에게 화살 같은 검 부탁하기|s2,hero:s_jongnam
smith: 해를 쏜 검이라니, 허풍도 가문의 재산이지.
s_jongnam: 종남의 진소월입니다. 허풍에 이자를 붙여 드릴까요? 사막 가는 길이면 합승합시다.
me: 삯은 해가 뜨면 드릴게요!
K desert 160|타는 사막 건너기
F desert 2|신기루 속 기연 두 곳 찾기
B desert|사막여제 사란의 해 거두기
saran: 이 땅에 밤을 한 번이라도 내려 보아라. 다시는 해를 원치 않을 테니.
me: 해는 나눠 써야 해입니다!
# 바다로 가라앉은 해
T inn|홍련에게 노을 이야기 듣기
inn: 해적들이 바다 밑에서 해를 건져 올린대. 뜨거워서 못 만진다던데.
me: 가라앉은 해라니, 시인이 다 됐네요.
K coast 190|노을 항구의 해적 쫓기
D coast 50|등대 지키기|꺼져 가는 등대
B coast|해적 여왕 흑교에게서 해 건지기
heukgyo: 천마가 바다에 던진 해 하나, 이제 내 등불이다.
me: 등불치고 너무 크지 않아요?
# 무덤 속의 태양
T master|취노에게 해 쏘는 법 묻기|s3
master: 네 조상은 해를 맞힌 게 아니다. 해가 뜰 때까지 활을 안 내린 거지.
me: 그게 다예요?
master: 그게 제일 어렵다.
K tomb 220|황릉의 어둠 헤치기
H tomb 3|해를 묻은 세 제관 찾기|검은 제관
B tomb|황릉의 여제 진령과 해 다투기
jinryeong: 짐의 무덤에 태양 하나 없겠느냐. 이것이 마지막 아홉째다.
me: 여덟 개 값은 치렀으니 덤으로 주세요!
# 새벽 전투
D war 60|새벽까지 진지 지키기|점창의 봉화
nar: 낙양벌에 해가 뜨지 않았다. 양예린이 검을 겨눈 채 봉화 옆에 섰다.
me: 해 뜰 때까지 안 내립니다!
W 2|마교의 거점 두 곳 빼앗기
B war|좌호법 묵련 꺾기
mukryeon: 밤은 우리 편이다. 해는 오지 않는다.
me: 조금 늦는 거예요. 저도 자주 늦거든요!
# 해를 삼킨 사람
T master|취노의 주먹밥 받기
master: 굶던 아이는 추웠다. 그래서 해를 다 끌어안은 게야.
me: 추우면 말을 하지!
K peak 260|어둠에 잠긴 본산 오르기
B peak|천마신교 천마에게서 낮 되찾기
cheonma: 아홉 해를 삼켰는데 손끝이 차다.
me: 혼자 쬐니까 그렇죠. 비켜 봐요, 창문 엽니다!
>cheonma: ...눈부시군.
>me: 아침이에요. 아침엔 아침밥!
>nar: 이튿날 해는 제시간에 떴다. 점창파는 그날을 늦잠 자는 날로 정했다.
`,gaebang:`
# 사흘 굶은 날
T master|술 취한 거지에게 말 걸기|s1
master: 끄윽. 너, 사흘은 굶은 얼굴이구나.
me: 어르신도 거지면서요.
master: 허허, 나는 다르지. 나는 무공도 빌어먹는 거지다.
master: 이 그릇을 가져라. 쓰러뜨린 놈들의 기운이 여기 고인다. 셋이 고이면 휘저어 던져라. 그것이 잡탕무공이다.
me: 밥그릇으로 싸우라고요?
master: 밥그릇 걸고 싸우는 놈이 제일 무서운 법이다. 마침 산채 도적놈들이 마을 쌀을 털어 갔구나.
K camp 120|흑건파 쓸어버리기
F camp 1|산채에 숨은 기연 찾기
B camp|두목 적월 쓰러뜨리기
jeokwol: 거지 하나가 내 산채를 비웠다고?
jeokwol: 좋다, 네 밥그릇까지 털어 주마!
# 굶은 귀신
T granny|옥분에게 쌀 돌려주기|s2,hero:seolha
granny: 아이고, 쌀이 돌아왔구나! 네가 거지 중의 상거지다!
me: 칭찬이죠?
seolha: 산채를 혼자 비운 사람이 당신인가요? 저는 빙설문의 설하입니다.
seolha: 사문의 원수가 버려진 사당에 숨었어요. 함께 싸우게 해 주세요.
me: 밥값은 각자 내는 겁니다.
K grave 200|일어난 시체들 잠재우기
F grave 2|사당의 기연 두 곳 찾기
B grave|백골 부인 쓰러뜨리기
baekgol: 배고파라. 삼백 년을 굶었어.
baekgol: 네 그릇에 든 것, 그걸 다오.
# 그릇의 짝
T master|스승에게 사당 이야기 전하기|hero:yeonhwa
me: 백골 부인이 그릇을 알아보던데요.
master: ...그 그릇에는 본래 짝이 있었다. 내 첫 제자가 들고 나갔지.
yeonhwa: 그 짝을 든 사람이 여우 고개의 봉인을 풀었어요. 저는 도사 연화, 부적값은 외상으로 받습니다.
me: 거지한테 외상을 준다고요?
K forest 230|여우 고개의 요괴 퇴치
F forest 2|숲속 기연 두 곳 찾기
B forest|구미호 아랑 쓰러뜨리기
gumiho: 사람의 간 백 개보다 그 그릇 하나가 탐나는구나.
gumiho: 홀려 줄 테니 스스로 바치렴.
# 찢어진 하늘
T inn|홍련에게 소문 듣기|s3
inn: 큰일 났어! 하늘이 찢어지고 이상한 옷 입은 사람들이 쏟아져!
inn: 쇠 막대기를 들고 "여기가 몇 년도냐"고 묻더라니까.
me: 뭐라고 답했어요?
inn: 외상값부터 갚으라고 했지.
K rift 250|시간의 틈에서 온 자들 막기
F rift 2|틈새의 기연 두 곳 찾기
B rift|추적대장 강하나 쓰러뜨리기
captain: 시간 추적대 강하나다. 그 그릇은 압수한다.
captain: 저항하면 과거째로 지운다.
# 거지들의 전쟁
T master|스승에게 진실 듣기
master: 이제 말하마. 천마 설무연, 그 아이가 내 첫 제자다.
master: 너처럼 굶던 아이였다. 나는 무공만 주고 밥을 주지 않았지.
me: 그래서 천하를 통째로 먹으려 드는 거군요.
master: 가서 이겨라. 그리고... 이걸 전해 다오.
me: 주먹밥이요?
master: 서른 해 늦은 밥이다.
W 3|마교의 거점 세 곳 빼앗기
nar: 낙양벌에 천하의 거지가 다 모였다. 무기는 제각각, 밥그릇은 똑같았다.
me: 오늘 밥값 합시다!
B war|좌호법 묵련 꺾기
mukryeon: 거지 떼로 성전을 막겠다고?
me: 우리는 원래 줄 서는 데 익숙해요. 차례로 패 드릴게요.
# 서른 해 늦은 밥
K peak 260|천마봉 오르기
F peak 2|눈 속의 기연 두 곳 찾기
B peak|천마신교 천마 설무연과 결판내기
cheonma: 스승이 보낸 새 거지냐. 그 그릇은 내 것과 한 짝이지.
me: 밥 가져왔는데요.
cheonma: ...늦었다. 천하를 다 삼켜도 배가 고프다. 너도 삼켜 주마!
>cheonma: 졌다. 그런데 왜 숨통을 끊지 않지?
>me: 먹으면서 싸우는 거 아니랬어요. 자, 주먹밥.
>cheonma: ...식었구나.
>cheonma: ...맛있구나.
>me: 다 먹었으면 설거지는 선배가 하세요.
`,sorim:`
# 불탄 장경각
T master|취노에게 고기만두 들키기|s1
nar: 장경각이 불탔다. 야간 당번이던 속가 제자 혜원은 그날 몰래 만두를 먹으러 나가 있었다.
master: 소림 제자가 고기만두를 먹는구나.
me: 이, 이건 버섯입니다. 아무튼! 훔쳐 간 비급 네 권을 찾아야 산에 돌아갈 수 있습니다.
K camp 110|비급 장물아비 산채 치기
G camp 5|불탄 비급 책장 줍기|비급 책장
B camp|두목 적월에게서 첫째 권 찾기
jeokwol: 글씨가 너무 많아서 불쏘시개로 쓰려던 참이다.
me: 책을 태우면 만두 열 개짜리 업보입니다!
# 첫째 계율
T inn|홍련에게 만두 외상 갚기|s2,hero:s_gaebang
inn: 네 사형이라는 사람이 와서 네 외상을 갚고 갔어. 슬픈 얼굴로.
me: 사형은... 장경각에서 죽었다고 들었는데요.
s_gaebang: 개방의 달래야. 만두 냄새 따라왔는데, 사건 냄새가 더 나네?
K bamboo 160|청죽림의 자객 물리치기
H bamboo 3|사형의 흔적을 쫓는 셋 잡기|복면 승려
B bamboo|살막주 야희에게서 둘째 권 찾기
yahui: 의뢰인은 스님이었어. 자기 절을 태워 달라더군.
me: 거짓말! 사형이 그럴 리가 없어요.
# 자비의 무게
T healer|서하에게 사형의 상처 듣기
healer: 그분, 온몸이 화상이었어요. 불을 지른 사람이 아니라 끈 사람의 상처예요.
me: 사형이... 책을 지키려고 들고 나온 거군요.
K grave 190|사당의 망자 달래기
D grave 50|사형의 위패 지키기|이름 없는 위패
B grave|백골 부인에게서 셋째 권 찾기
baekgol: 그 스님이 매일 와서 나한테 책을 읽어 줬어. 잠이 잘 오더라.
me: 저도 사형이 읽어 주면 늘 잤습니다.
# 핏빛 늪의 사형
T master|취노와 계율 이야기하기|s3
master: 계율은 울타리다. 양을 지키라고 있지, 울타리를 지키라고 있는 게 아니야.
me: 그럼 만두는요?
master: 그건 그냥 먹어라.
K marsh 220|혈지의 마인 막기
E marsh|다친 사형 데리고 나오기|사형이 탄 수레
B marsh|혈마 적련에게서 넷째 권 찾기
jeokryeon: 그 중의 심장을 반쯤 물들였지. 책 대신 자기를 내놓더군.
me: 소림의 분노는 삼 년에 한 번입니다. 오늘이 그날이에요.
# 백팔나한, 전장으로
W 3|마교의 거점 세 곳 빼앗기
nar: 산문이 열리고 백팔나한이 걸어 나왔다. 혜원의 소매에는 만두 다섯 개가 들어 있었다.
B war|좌호법 묵련 꺾기
mukryeon: 살생을 금한다는 자들이 전쟁터에 왔구나.
me: 재우러 왔습니다. 푹 주무세요!
# 마지막 공양
T master|취노의 주먹밥 받기
master: 천마에게 전해라. 공양이다.
me: 저, 하나 먹어 봐도 돼요?
master: 안 된다.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마에게 공양 올리기
cheonma: 소림의 비급 네 권을 다 읽었지만 배부른 구절은 없었다.
me: 그럴 땐 책을 덮고 밥을 먹는 겁니다!
>cheonma: 네 소매에서 고기 냄새가 난다.
>me: ...버섯입니다.
>cheonma: 하나 다오.
>nar: 장경각은 다시 섰다. 새 현판 옆에 작은 글씨로 '만두 반입 가능'이라 적혔다.
`,jongnam:`
# 빚더미 명문
T inn|홍련에게 외상 사정하기|s1
nar: 한때 천하제일이던 종남파의 곳간에는 쥐도 이사를 갔다. 장문 대리 진소월에게 남은 것은 빚 문서 한 상자.
inn: 이자까지 삼천 냥. 오늘까지야.
me: 도적을 잡으면 현상금이 나오죠? 그걸로 갚겠습니다. 영수증은 꼭 주세요.
K camp 110|현상금 붙은 도적 잡기
H camp 3|현상 수배범 셋 잡기|현상 수배범
B camp|두목 적월, 현상금 천 냥
jeokwol: 내 목이 고작 천 냥이라고?
me: 세금 떼면 팔백입니다. 협조 부탁드려요.
# 바다 건너온 문서
T merchant|신비상인 묘월에게 빚 문서 보이기|s2,hero:s_haenam
merchant: 이 문서, 위조야. 진짜 채권자는 바다 건너 해적이란다.
me: 위조한 빚을 이자까지 갚았다고요? 삼 년을?
s_haenam: 해남의 해랑! 해적이라면 내가 안내할게. 뱃삯은 웃는 얼굴로 받아!
K coast 160|위조범의 항구 덮치기
G coast 6|빚 문서 원본 찾기|빚 문서 원본
B coast|해적 여왕 흑교와 셈하기
heukgyo: 종남의 도장이 찍혀 있다. 네 사부가 직접 찍었지.
me: 사부님이... 돈을 빌려 어디에 쓰셨죠?
>heukgyo: 서역에 보냈다. 매달, 같은 곳으로.
# 사막의 학당
T granny|옥분에게 사부의 옛일 듣기
granny: 네 사부는 난리 통에 고아가 된 애들을 못 지나쳤어. 그 애들이 어디 있겠니.
me: 빚이 아니라... 월사금이었군요.
K desert 190|학당 가는 길 열기
D desert 50|종남 학당 지키기|사막의 종남 학당
B desert|사막여제 사란에게 땅값 치르기
saran: 삼십육 명의 아이가 내 땅에서 검을 배운다. 셋돈이 밀렸다.
me: 외상 장부 하나 더 만드시죠. 저 그거 잘 갚습니다.
# 여제의 장부
T smith|단야에게 무거운 검 찾기|s3
smith: 네 사부가 맡긴 검이야. 제일 무거울 때 찾으러 온다 했어.
me: 지금이네요. 어깨가 제일 무겁습니다.
K tomb 220|황릉의 재물 지키는 토용 부수기
F tomb 2|황릉의 기연 두 곳 찾기
B tomb|황릉의 여제 진령에게 빚 청산하기
jinryeong: 죽은 자에게도 빚을 받으러 오느냐.
me: 상속은 부채까지 포함입니다, 폐하.
# 서른여섯 자루의 검
W 3|마교의 거점 세 곳 빼앗기
nar: 사막에서 서른여섯 명이 걸어왔다. 저마다 무거운 검을 한 자루씩 메고.
me: 다들 월사금 값은 해야 해요!
B war|좌호법 묵련 꺾기
mukryeon: 망한 문파의 검이 왜 이리 무겁지?
me: 빚이 얹혀 있어서요.
# 마지막 셈
T master|취노와 셈 맞추기
master: 천마는 세상에 받을 빚이 있다고 여긴다. 틀린 말은 아니야.
me: 얼마인데요?
master: 밥 한 끼.
me: ...그건 제가 갚을 수 있겠네요.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마와 셈 끝내기
cheonma: 세상은 내게 빚졌다. 천하를 담보로 받아 가겠다.
me: 이자가 과하십니다. 원금만 드리죠.
>cheonma: 원금이라는 게, 이 주먹밥이냐.
>me: 영수증에 서명 부탁드려요. 여기, '잘 먹었음'이라고요.
>cheonma: ...서명했다.
`,gongdong:`
# 남은 날, 백 일
T healer|서하에게 진맥받기|s1
nar: 칠상권은 적을 한 번 치고 자기를 일곱 번 친다. 마연에게 남은 날은 백 일이었다.
healer: 더 쓰면 안 돼요. 주먹을 놓으면 나을 수 있어요.
me: 놓을 거였으면 쥐지도 않았어. 백 일이면 천마까지 갈 수 있지?
K bamboo 110|청죽림의 살수 두들기기
H bamboo 3|비열한 독침꾼 셋 잡기|독침꾼
B bamboo|살막주 야희와 주먹 섞기
yahui: 네 목에는 값이 없던데. 어차피 곧 죽는다고.
me: 공짜라니 기분 나쁜데. 비싸게 만들어 주지.
# 여우의 간
T healer|서하에게 약방문 받기|s2,hero:s_ami
healer: 여우의 눈물이 있으면 한 달은 더 벌어요.
s_ami: 아미의 정연입니다. 환자가 도망 다닌다기에 쫓아왔어요.
me: 의원은 귀신보다 끈질기다니까.
K forest 160|여우 고개 오르기
G forest 6|맺힌 이슬 모으기|여우 이슬
B forest|구미호 아랑 울리기
gumiho: 눈물? 나는 천 년간 운 적이 없다.
me: 그럼 웃겨 주지. 웃다가도 눈물은 나.
>gumiho: ...백 일 남은 것이 천 년 산 나보다 시끄럽구나. 가져가라.
# 스승의 주먹
T granny|옥분에게 스승의 끝 듣기
granny: 네 스승은 마지막 주먹을 안 썼다더라. 때릴 사람이 없어서가 아니라, 안 때리려고.
me: 스승이 진 게 아니라 참은 거라고?
K marsh 190|혈지 뚫기
D marsh 55|스승의 비석 지키기|스승의 비석
B marsh|혈마 적련과 피를 걸고 싸우기
jeokryeon: 죽어 가는구나. 심장을 주면 영원히 싸우게 해 주마.
me: 끝이 있어야 주먹이 맵지.
# 타는 모래, 타는 목숨
T smith|단야에게 권갑 맞추기|s3
smith: 네 주먹이 받는 충격을 이게 반은 먹어 줄 거야. 반은 네가 먹고.
me: 반이나 덜어 주다니, 눈물 나네.
K desert 220|사막의 강자들 넘기
F desert 2|사막의 기연 두 곳 찾기
B desert|사막여제 사란과 정면 승부
saran: 기세가 해처럼 뜨겁구나. 그러나 해도 진다.
me: 져도 내일 또 뜨잖아. 난 내일이 없으니 오늘 다 태운다!
# 일곱 번째 상처
H war 5|마교의 장수 다섯 꺾기|마교 장수
nar: 열흘 남았다. 마연은 붕대를 새로 감았다. 전쟁터 한복판에서 정연이 등 뒤를 지켰다.
W 2|마교의 거점 두 곳 빼앗기
B war|좌호법 묵련 꺾기
mukryeon: 하루살이가 불에 뛰어드는구나.
me: 하루살이도 하루는 주인공이야.
# 백 번째 날
T master|취노에게 유언 남기기
master: 유언은 무슨. 심부름이나 해라. 이 주먹밥 두 개, 하나는 네 거다.
me: 내 건 왜?
master: 먹을 사람은 못 죽는다. 갚아야 하니까.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마와 마지막 주먹
cheonma: 너도 곧 비겠구나. 나처럼.
me: 난 꽉 찼어. 백 일을 꽉꽉 채웠거든!
>cheonma: 마지막 주먹을 왜 거두었지?
>me: 스승 흉내. 해 보니까 이게 더 세네.
>nar: 백한 번째 날 아침, 마연은 주먹밥 냄새에 눈을 떴다. 정연이 맥을 짚다가 웃었다.
`,cheongseong:`
# 천마가 보낸 의뢰서
T inn|홍련에게 의뢰서 받기|s1
nar: 청성의 그림자 은소소에게 의뢰서가 왔다. 표적은 천마. 보낸 이도 천마.
inn: 이거 장난 아니야? 자기를 죽여 달라는 의뢰잖아.
me: 선금은 진짜네. 장난이라도 청성은 받은 일은 한다.
K bamboo 110|의뢰를 막는 살막 뚫기
G bamboo 5|찢긴 의뢰서 조각 찾기|의뢰서 조각
B bamboo|살막주 야희와 그림자 다투기
yahui: 같은 의뢰서를 나도 받았어. 난 거절했지. 너무 슬퍼 보여서.
me: 의뢰인을 봤어? 어디서.
>yahui: 하늘 찢어진 데서. 거기선 과거의 자기를 볼 수 있대.
# 과거를 보는 틈
T merchant|신비상인 묘월에게 길값 주기|s2,hero:yahui
merchant: 시간의 틈은 표가 비싸. 하지만 너는 이미 값을 냈네. 미래의 네가.
me: ...미래의 내가 뭘 샀는데?
merchant: 주먹밥 하나.
K rift 160|시간의 틈 숨어들기
F rift 2|틈새의 기연 두 곳 찾기
B rift|추적대장 강하나 따돌리기
captain: 천마의 어린 시절을 보러 온 암살자. 기록에 있다.
me: 그럼 결과도 알겠네. 말하지 마. 재미없으니까.
# 굶은 아이를 본 날
T granny|옥분에게 서른 해 전 묻기
granny: 그 겨울에 산채 앞에서 떨던 계집애가 있었지. 밥을 준 사람은 없었어.
me: 봤어. 나도 손이 안 닿더라.
K camp 190|산채의 옛 창고 뒤지기
H camp 4|그날의 쌀 도둑 넷 찾기|늙은 쌀 도둑
B camp|두목 적월에게 창고 열쇠 받기
jeokwol: 우리 어머니가 그러더라. 그 겨울 일은 평생 후회했다고.
me: 후회는 이월이 안 돼. 이자는 붙지만.
# 이름을 지운 무덤
T smith|단야에게 소리 안 나는 칼 받기|s3
smith: 천마를 벨 칼이야? 아니면 뭔가를 자를 칼이야?
me: 아직 몰라. 일단 잘 들게 해 줘.
K tomb 220|황릉 잠입하기
D tomb 50|기억의 촛불 지키기|기억의 촛불
B tomb|황릉의 여제 진령 속이기
jinryeong: 천마는 짐의 무덤에 제 이름을 묻었다. 이름이 없으면 배도 안 고프다더군.
me: 그 이름, 도로 파 갈게. 설무연이랬지.
# 그림자의 전쟁
H war 5|마교 장수 다섯 암살하기|마교 장수
nar: 전투가 시작되기 전에 마교의 장수 다섯이 사라졌다. 청성의 방식이었다.
W 2|마교의 거점 두 곳 빼앗기
B war|좌호법 묵련 꺾기
mukryeon: 교주께서 너를 부르셨다고? 거짓말 마라!
me: 의뢰서 보여 줄까? 글씨 되게 못 쓰더라.
# 의뢰 완료
T master|취노에게 대금 대신 밥 받기
master: 그 애를 죽여 달라는 게 아니다. 그 겨울을 죽여 달라는 게지.
me: 알아. 그래서 이거 하나 얻으러 왔어.
K peak 260|천마신교 본산 숨어들기
B peak|천마신교 천마, 의뢰를 완수하기
cheonma: 늦었구나, 청성의 그림자. 어서 끝내 다오.
me: 끝내 줄게. 그 겨울 말이야.
>me: 표적 확인. 서른 해 전 겨울, 굶던 아이. 제거 방법, 주먹밥.
>cheonma: ...의뢰를, 완수했구나.
>me: 잔금은 됐어. 이미 받았거든. 미래에서.
`,hyeongsan:`
# 소리를 잃은 악사
T master|취노에게 글로 인사하기|s1
nar: 형산의 악사 곡비연은 어느 날 자기 연주만 듣지 못하게 되었다. 잃어버린 노래의 이름은 귀향곡.
master: 귀향곡이라. 천마가 다섯 가락으로 찢어 버린 노래구나.
me: 한 번 들으면 누구나 집에 가고 싶어지는 노래예요. 그래서 군대에겐 위험했지요.
K forest 110|노래에 홀린 숲 깨우기
G forest 5|첫째 가락의 음표 모으기|빛나는 음표
B forest|구미호 아랑에게서 첫 가락 찾기
gumiho: 이 노래를 들으면 굴이 그립다. 천 년 전에 무너진 굴인데도.
me: 돌려주시면, 완성해서 다시 들려 드릴게요.
# 뱃노래
T inn|홍련에게 뱃노래 배우기|s2,hero:s_gollyun
inn: 해적들이 요새 밤마다 울면서 노래한대. 음정도 박자도 엉망이라 더 슬프대.
s_gollyun: 곤륜의 소하린이에요! 길 안내는 제가 할게요. 길은 몰라요!
me: ...소리보다 먼저 길을 잃겠네요.
K coast 160|우는 항구로 들어가기
F coast 1|파도에 실려 온 기연 찾기
B coast|해적 여왕 흑교에게서 둘째 가락 찾기
heukgyo: 이 노래 때문에 선원 절반이 고향으로 돌아갔다! 돌려줄 수 없어.
me: 선장님도 돌아가고 싶으신 거잖아요.
# 자장가
T granny|옥분에게 옛 자장가 듣기
granny: 자장자장, 우리 아기. 그다음이 기억이 안 나네.
me: 그다음을 찾으러 가요. 사당에서 누가 매일 부른대요.
K grave 190|자장가 들리는 사당 가기
D grave 50|우는 아이 넋 지키기|아이의 등불
B grave|백골 부인에게서 셋째 가락 찾기
baekgol: 내 아이에게 불러 주던 노래야. 아이는 없고 노래만 삼백 년 남았어.
me: 그 노래, 제가 끝까지 이어 갈게요. 약속합니다.
# 소리 없는 숲
T smith|단야에게 철적 고치기|s3
smith: 금 간 피리네. 때우면 소리가 달라질 텐데.
me: 괜찮아요. 달라진 것도 제 소리니까.
K bamboo 220|소리를 먹는 대숲 지나기
H bamboo 4|소리 도둑 넷 찾기|소리 도둑
B bamboo|살막주 야희에게서 넷째 가락 찾기
yahui: 살수는 소리를 안 내. 그런데 이 노래를 들은 날, 내 발소리가 났어.
me: 발소리가 난다는 건 살아 있다는 거예요.
# 전장의 독주
D war 70|연주하는 동안 버티기|형산의 악기대
nar: 곡비연이 전장 한가운데서 피리를 들었다. 네 가락이 울리자 양쪽 병사들이 하나둘 고개를 들었다.
W 2|마교의 거점 두 곳 빼앗기
B war|좌호법 묵련 꺾기
mukryeon: 그 노래를 멈춰라! 병사들이 집으로 간다!
me: 그러라고 부는 거예요.
# 다섯째 가락
T master|취노에게 마지막 가락 묻기
master: 마지막 가락은 그 아이가 갖고 있다. 내가 불러 준 노래거든. 밥 짓는 노래.
me: 밥 냄새가 나는 노래였군요.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마의 마지막 가락 듣기
cheonma: 나는 돌아갈 집이 없다. 그러니 노래도 없어야 한다.
me: 집은 밥 짓는 소리가 나는 곳이에요.
>cheonma: ...그 노래, 그다음이 이거였지.
>nar: 천마가 낮게 다섯째 가락을 흥얼거렸다. 그 순간 곡비연은 처음으로 자기 피리 소리를 들었다.
>me: 들려요. 이제 다 들려요.
`,haenam:`
# 물 빠진 바다
T granny|옥분에게 바다 소식 전하기|s1
nar: 해남의 바다가 하룻밤 새 십 리를 물러났다. 배들이 모래 위에 누웠다. 해랑은 노를 메고 뭍으로 걸어 나왔다.
me: 바다를 찾습니다! 엄청 크고, 짜고, 파란데 혹시 보셨어요?
granny: 아가, 그건 잃어버리기도 힘든 건데.
K coast 110|마른 항구의 해적 혼내기
G coast 6|마른 조개 속 물방울 모으기|바다 물방울
B coast|해적 여왕 흑교 선장님 깨우기
heukgyo: 해랑, 네 아버지 배는 이제 내 거다. 바다도 없는데 배가 무슨 소용이냐.
me: 선장님이 그랬잖아요. 배는 바다가 올 때까지 기다리는 거라고!
>heukgyo: ...천마가 바다를 병에 담아 갔다. 늪으로 가 봐라.
# 바다를 마신 늪
T healer|서하에게 물길 진맥받기|s2,hero:heukgyo
healer: 땅에도 맥이 있어요. 물이 핏빛 늪으로 몰리고 있네요.
heukgyo: 나도 간다. 바다 돌려받으면 배는... 반만 돌려주지.
me: 선장님, 셈이 이상해요!
K marsh 160|혈지의 물길 트기
D marsh 50|수문 지키기|바다의 수문
B marsh|혈마 적련의 둑 무너뜨리기
jeokryeon: 짠 피든 짠 물이든, 다 같은 맛이야.
me: 바다한테 사과해요!
# 대숲에 이는 파도
T inn|홍련에게 파도 소리 듣기
inn: 청죽림에서 파도 소리가 난대. 대나무 흔들리는 소리겠지?
me: 아뇨. 바다는 자기 소리를 잊지 않거든요.
K bamboo 190|파도 소리 따라가기
F bamboo 2|대숲의 기연 두 곳 찾기
B bamboo|살막주 야희에게서 파도 찾기
yahui: 이 소리를 들으면 잠이 와. 처음으로 악몽을 안 꿨어.
me: 그럼 바닷가에 살면 되잖아요! 방 있어요!
# 시간 밖의 배
T smith|단야에게 닻 벼리기|s3
smith: 하늘 틈에 배가 끼어 있다던데. 돛에 물고기 그림이 있대.
me: 그거 우리 아버지 배예요. 아버지, 그림 진짜 못 그리거든요.
K rift 220|하늘 틈으로 닻 던지기
E rift|아버지의 배 끌어내기|아버지의 배
B rift|추적대장 강하나와 닻줄 당기기
captain: 저 배는 이십 년 전에 침몰했다고 기록되어 있다.
me: 그래서 이십 년 동안 마중 나왔는데요!
>captain: ...기록을 고치겠다. 연착.
# 땅 위의 해전
W 3|마교의 거점 세 곳 빼앗기
nar: 낙양벌에 돛이 올랐다. 해남의 배 열두 척이 바퀴를 달고 왔다.
me: 땅에서도 노는 저을 수 있어요! 영차!
B war|좌호법 묵련 꺾기
mukryeon: 배가 왜 땅에 있지?
me: 바다가 없어서요! 누구 때문인데요!
# 병 속의 바다
T master|취노의 주먹밥 받기
master: 목이 말라 바다를 마신 게지. 마실수록 더 마르는 걸 모르고.
me: 짠 거 먹고 물 마시면 안 되는데.
master: 그러니 이걸 먹여라. 간은 안 했다.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마에게서 바다 되찾기
cheonma: 바다를 다 마셨는데 아직 목이 탄다.
me: 바다는 마시는 게 아니라 헤엄치는 거예요! 들어가요, 풍덩!
>cheonma: ...차갑다. 이상하군, 시원해.
>me: 헤엄친 다음에 먹는 주먹밥이 제일 맛있어요!
>nar: 바다는 제자리로 돌아왔다. 해변에 못 보던 여자 하나가 발을 담그고 앉아 있었다.
`,jeonjin:`
# 하루에 하나씩
T master|취노에게 어제 일 묻기|s1
nar: 전진의 능설화는 천마의 힘을 가둔 봉인지기다. 봉인은 매일 기억을 하나씩 먹는다.
me: 실례지만, 우리 어제도 만났습니까?
master: 만났지. 그제도, 그끄제도. 넌 늘 같은 데서 넘어지더라.
me: 그럼 이것도 수첩에 적겠습니다. '문턱 조심.'
K grave 110|봉인 사당의 망자 물리기
D grave 45|첫째 봉인석 지키기|첫째 봉인석
B grave|백골 부인에게 잊은 것 묻기
baekgol: 너, 올 때마다 나한테 사과하더라. 이유는 매번 까먹으면서.
me: 이유는 몰라도 미안한 마음은 남아 있군요. 신기합니다.
# 수첩의 빈 장
T healer|서하에게 수첩 맡기기|s2,hero:s_mudang
healer: 수첩에 이런 게 적혀 있어요. '황릉에 약속 있음. 상대 모름.'
s_mudang: 무당의 유청하입니다. 당신이 제게 부탁했어요. 잊으면 데려가 달라고.
me: 과거의 저는 사람 보는 눈이 있었네요.
K tomb 160|약속 장소로 가기
G tomb 5|흩어진 수첩 장 줍기|수첩 한 장
B tomb|황릉의 여제 진령과 약속 지키기
jinryeong: 백 번째 만남이구나. 그대는 매번 처음 온 얼굴로 짐에게 절을 하지.
me: 백 번 다 진심이었을 겁니다.
# 여우의 거울
T granny|옥분에게 자기 이야기 듣기
granny: 네가 어릴 때 이 마을에 살았던 건 기억하니?
me: ...아니요. 하지만 이 집 냄새는 좋습니다.
K forest 190|기억을 비추는 숲 걷기
F forest 2|숲의 기연 두 곳 찾기
B forest|구미호 아랑의 거울 깨기
gumiho: 네 첫 기억을 보여 줄까? 둘이서 주먹밥 하나를 나눠 먹던 아이들.
me: 저 옆의 아이는... 누구입니까.
>gumiho: 지금은 천마라고 부르더구나.
# 봉인의 값
T master|취노에게 둘째 제자 이야기 듣기|s3
master: 내 첫 제자가 설무연, 둘째가 너다. 너는 언니를 막으려고 스스로 봉인이 되었지.
me: 제가... 언니를 가뒀군요. 매일 하나씩 잊으면서.
K rift 220|시간의 틈에서 기억 찾기
H rift 4|기억을 먹는 자 넷 물리치기|기억 도둑
B rift|추적대장 강하나에게 기록 받기
captain: 네 기억은 우리 기록실에 있다. 규정상 열람만 가능하다.
me: 한 번만 읽으면 됩니다. 이번엔 안 잊겠습니다.
# 북두칠성 아래
D war 60|북두진 지키기|북두 천강 깃발
nar: 능설화는 수첩을 덮었다. 이제 적지 않아도 되었다.
W 2|마교의 거점 두 곳 빼앗기
B war|좌호법 묵련 꺾기
mukryeon: 봉인지기가 봉인을 풀고 나왔다고? 미쳤군.
me: 문은 잠그라고도 있지만, 열라고도 있는 겁니다.
# 둘이서 하나
T master|취노에게서 주먹밥 하나 받기
me: 스승님, 하나면 됩니다.
master: 둘이 먹을 텐데?
me: 예. 그러니까 하나요. 반으로 나눌 겁니다.
K peak 260|천마신교 본산 오르기
B peak|천마신교 천마, 언니를 만나기
cheonma: 봉인지기. 매일 나를 잊는 기분은 어떻더냐.
me: 매일 새로 보고 싶었습니다, 언니.
>cheonma: ...바보 같은 것. 그 큰 쪽은 네가 먹어라.
>me: 언니는 늘 작은 쪽을 가져갔지요. 기억났습니다.
>nar: 능설화의 수첩 마지막 장. '오늘은 아무것도 잊지 않았다.'
`},bv=/^(>?)([a-z_0-9]+): (.+)$/,xv={T:`talk`,K:`kill`,F:`fate`,G:`gather`,H:`hunt`,D:`guard`,E:`escort`,W:`flags`,B:`boss`,C:`combo`},Sv={T:25,K:95,F:70,G:75,H:95,D:85,E:95,W:120,B:240,C:80},Cv=e=>v1[e]??Math.round(24+(e-5)*2.2),wv=(e,t)=>Math.round(e<6?Sv[t]*(1+e*1.55)*(1+e*.45):Sv[t]/95*av(Cv(e))*.12),Tv=(e,t)=>({K:170+t*5,F:2,G:6,H:3+(t>17),D:45+t,C:150+t*12})[e];function Ev(e){let t=[],n=[],r=-1,i=-1,a=``,o=null;for(let s of e.trim().split(`
`)){let e=s.trim();if(!e)continue;if(e.startsWith(`## `)){o&&(o.last=1),i++,n.push(e.slice(3));continue}if(e[0]===`#`){r++,a=e.slice(2);continue}let c=bv.exec(e);if(c){(c[1]?o.end??=[]:o.say??=[]).push([c[2],c[3]]);continue}let l=e[0],[u,d,f]=e.slice(2).split(`|`),[p,m]=u.split(` `),[h,g]=p.split(`:`);if(!xv[l]||!d)throw Error(`읽을 수 없는 줄: `+e);let _={t:xv[l],n:d,ch:r,act:i,title:a,xp:wv(r,l)};if(l===`T`){_.npc=h;for(let e of(f||``).split(`,`).filter(Boolean))e[0]===`s`&&e.length===2?(_.give??={}).s=+e[1]:_.hero=e.split(`:`)[1]}else if(l===`W`)_.zone=`war`,_.c=+h;else{_.zone=h;let e=+m||(l===`C`&&h===`war`?90+r*4:Tv(l,r));e&&(_.c=e),g&&(_.boss=g),f&&(_.what=f),l===`E`&&(_.c=100)}r===0&&l===`T`&&(_.start=1),t.push(_),o=_}return o.last=o.final=1,t.push({t:`free`,n:`천하제일. 자유롭게 강호 누비기`,ch:r,act:i,title:`강호 유람`,xp:0}),[t,n]}var ey=Object.fromEntries(Object.entries(yv).map(([e,t])=>{let[,n,r]=/^\s*1: (.+)\n([\s\S]*)$/.exec(vv[e])??[0,`1부`,``];return[e,Ev(`## ${n}
${t}
${r}`)]})),ty=Object.fromEntries(Object.entries(ey).map(([e,[t]])=>[e,t])),ny=Object.fromEntries(Object.entries(ey).map(([e,[,t]])=>[e,t])),ry=Object.fromEntries(Object.entries(ty).map(([e,t])=>[e,[...new Set(t.map(e=>e.zone).filter(Boolean))]])),iy={를:`을`,가:`이`,는:`은`,와:`과`,로:`으로`,예:`이에`,니:`이니`,라:`이라`,야:`이야`},ay=[/언니(?:(를|가|는|와|로|예|니|라|야))?/g,(e,t)=>`누님`+(t?iy[t]:``)],oy={hwasan:{h:`백서준`,say:[[/서린/g,`서준`],[/언니/g,`오라버니`]]},mudang:{h:`유청우`,say:[[/청하/g,`청우`],ay,[/자매/g,`남매`],[/도 쓰는 여자가/g,`도 쓰는 사내가`]]},gollyun:{h:`소하진`,say:[[/하린/g,`하진`],[/사저가/g,`사형이`]]},ami:{h:`정한`,t:`자비로운 의원`,say:[[/정연/g,`정한`],[/의녀/g,`의원`]]},hyeolgyo:{h:`사비현`,say:[[/(?<!곡)비연/g,`비현`],[/딸(?!꾹)/g,`아들`]]},jeomchang:{h:`양예준`,say:[[/예린/g,`예준`]]},gaebang:{h:`돌배`,say:[[/달래(?!기)/g,`돌배`],ay]},sorim:{h:`혜천`,say:[[/혜원/g,`혜천`],[/만두 넣은 여자/g,`만두 넣은 사내`]]},jongnam:{h:`진한결`,say:[[/소월/g,`한결`]]},gongdong:{h:`마건`,say:[[/마연/g,`마건`],[/언니/g,`오라버니`]]},cheongseong:{h:`은시우`,say:[[/나는 소소야\. 작고 작다는 뜻이래\. 우리 이름 좀 비슷하다\./g,`나는 시우야. 때맞춰 오는 비라는 뜻이래. 눈이랑 비니까 우리 이름 좀 비슷하다.`],[/은소소/g,`은시우`],[/은 소저/g,`은 공자`],[/계집애가/g,`꼬마가`]]},hyeongsan:{h:`곡하온`,say:[[/곡비연/g,`곡하온`],[/언니/g,`오라버니`]]},haenam:{h:`해강`,say:[[/해랑/g,`해강`]]},jeonjin:{h:`능설후`,say:[[/설화/g,`설후`],ay]}},sy=(e,t)=>t?oy[e].h:a1[e].h,cy=(e,t)=>t&&oy[e].t||a1[e].t,ly=(e,t)=>e+(t?`:m`:``),uy=e=>({sect:e.split(`:`)[0],man:e.endsWith(`:m`)}),dy={},fy=(e,t)=>oy[e].say.reduce((e,[t,n])=>e.replace(t,n),t),py=(e,t)=>t===`s_`+e&&e!==`ami`?`m_`+e:t;function my(e,t){if(!t)return ty[e];if(dy[e])return dy[e];let n=t=>fy(e,t),r=t=>t.map(([t,r])=>[py(e,t),n(r)]);return dy[e]=ty[e].map(t=>{let i={...t,n:n(t.n),title:n(t.title)};return t.what&&(i.what=n(t.what)),t.boss&&(i.boss=py(e,t.boss)),t.say&&(i.say=r(t.say)),t.end&&(i.end=r(t.end)),i})}var hy=(e,t)=>t?ny[e].map(t=>fy(e,t)):ny[e],gy={fist:[`파산권`,`burst`],blade:[`백검난무`,`swords`],venom:[`만독진`,`cloud`],fire:[`염왕무`,`pillars`],yin:[`귀곡성`,`vortex`]},_y=[`이름 없는 찌개`,`장터 비빔밥`,`남은 반찬 모둠`,`객잔 꿀꿀이죽`,`제삿밥 볶음`,`새벽 해장국`,`도깨비 전골`,`개밥그릇 만찬`,`나그네 주먹밥`,`스승의 안주`],vy=e=>[...e].sort((e,t)=>g1.indexOf(e)-g1.indexOf(t)).join(`+`),yy=(()=>{let e=[];for(let t=0;t<5;t++)for(let n=t;n<5;n++)for(let r=n;r<5;r++)e.push([g1[t],g1[n],g1[r]]);return e})(),by=yy.filter(e=>new Set(e).size===3).map(vy);function xy(e){let t={};for(let n of e)t[n]=(t[n]||0)+1;let n=Object.entries(t).sort((e,t)=>t[1]-e[1]);if(n.length===1){let t=n[0][0];return{id:vy(e),name:`순정 ${gy[t][0]}`,parts:[{e:t,shape:gy[t][1],mul:9,size:1.45}],status:[t],pure:!0,desc:`${h1[t].k}만 세 숟갈. 가장 세고 넓다.`}}if(n.length===2){let[t,r]=[n[0][0],n[1][0]];return{id:vy(e),name:`${h1[r].adj} ${gy[t][0]}`,parts:[{e:t,shape:gy[t][1],mul:6.2,size:1.1}],status:[t,r],desc:`${h1[t].k} 두 숟갈에 ${h1[r].k} 한 숟갈. ${Sy[r]}`}}return{id:vy(e),name:`잡탕 「${_y[by.indexOf(vy(e))]}」`,parts:e.map(e=>({e,shape:gy[e][1],mul:2.7,size:.85})),status:e.slice(),desc:`서로 다른 세 가지가 한꺼번에 터진다.`}}var Sy={fist:`맞은 적이 멀리 날아간다.`,blade:`상처를 한 번 더 벤다.`,venom:`중독되어 서서히 녹는다.`,fire:`불이 붙어 타오른다.`,yin:`얼어붙어 움직이지 못한다.`},Cy=class{constructor(){this.slots=[],this.count={},this.known=new Set}feed(e,t=1){return this.count[e]=(this.count[e]||0)+t,this.count[e]<6?null:(this.count[e]-=6,this.slots.push(e),this.slots.length>3&&this.slots.shift(),e)}get full(){return this.slots.length===3}use(){if(!this.full)return null;let e=xy(this.slots);return e.fresh=!this.known.has(e.id),this.known.add(e.id),this.slots=[],e}},wy=e=>({cone:{r:2.8},far:{r:11,ranged:1}})[e],Ty={fan:`far`,flute:`far`,whisk:`far`},Ey=7.4,e2={};for(let[e,t]of Object.entries(a1))e2[`s_`+e]={n:t.h,t:`${t.n} ${t.t}`,m:e===`gaebang`?`hero1`:`s_`+e,e:t.e,c:t.col,star:3+t.star,sect:e,sk:t.sk[t.star||e===`gaebang`?1:0],...wy(Ty[t.w]||`cone`),clip:Ty[t.w]?[`cast`]:t.w===`gauntlet`?[`jab`,`cross`,`kick`]:[`sliceD`,`sliceH`,`spin`],sp:Ey,d:t.motto};var t2=(e,t,n,r,i,a,o,s,c,l)=>{e2[e]={n:t,t:n,m:r,e:i,c:a,star:o,sk:s,...wy(c?`far`:`cone`),clip:c?[`cast`]:[`sliceD`,`sliceH`,`spin`],sp:Ey,d:l}};t2(`seolha`,`설하`,`빙설문의 검객`,`seolha`,`blade`,9425151,3,`heavy2`,0,`찬 눈 아래 뜨거운 의리`),t2(`yeonhwa`,`연화`,`떠돌이 도사`,`yeonhwa`,`fire`,0xc08aff,3,`sun2`,1,`부적값은 언제나 외상`),t2(`jeokwol`,`적월`,`흑건파 두목`,`jeokwol`,`fire`,0xff6a3a,3,`blood1`,0,`털 게 없으면 친구`),t2(`yahui`,`야희`,`살막주`,`yahui`,`venom`,0xb07aff,4,`shade2`,0,`발소리가 나기 시작한 살수`),t2(`gumiho`,`아랑`,`구미호`,`gumiho`,`fire`,0xff8ab0,4,`lotus1`,1,`천 년 만에 웃은 여우`),t2(`heukgyo`,`흑교`,`해적 여왕`,`heukgyo`,`blade`,4889343,4,`wave2`,0,`바다가 올 때까지 기다린 선장`),t2(`captain`,`강하나`,`시간 추적대장`,`captain`,`blade`,0xff5a8a,4,`cloud1`,0,`보고서는 늘 하루 늦는다`),t2(`saran`,`사란`,`사막여제`,`saran`,`fire`,0xffc04a,4,`sun3`,0,`밤을 그리워한 여제`),t2(`baekgol`,`백골 부인`,`삼백 년 굶은 넋`,`baekgol`,`yin`,0xc8a8ff,4,`song2`,1,`이제는 배부른 귀신`),t2(`jinryeong`,`진령`,`황릉의 여제`,`jinryeong`,`fist`,0xffd25a,5,`monk3`,0,`천 년 만에 깬 꿈`),t2(`jeokryeon`,`적련`,`혈마`,`jeokryeon`,`fire`,0xff3a4a,5,`blood3`,0,`심장 대신 딸을 기억한 사람`),t2(`mukryeon`,`묵련`,`천마신교 좌호법`,`mukryeon`,`yin`,0xb8b0ff,5,`tai3`,0,`거스름돈까지 세는 언니`),t2(`cheonma`,`설무연`,`천마신교 교주`,`cheonma`,`yin`,0xff4a7a,5,`blood3`,0,`밥을 먹기 시작한 천마`);var n2={fan:[`orbs`,`fan`,`beam`],flute:[`orbs`,`beam`,`graves`],whisk:[`orbs`,`graves`,`fan`],gauntlet:[`leap`,`graves`,`fan`]};for(let[e,t]of Object.entries(a1))a0[`s_`+e]={n:`${t.n} ${t.h}`,boss:1,m:e2[`s_`+e].m,e:t.e,hp:330,atk:2.75,sp:5.8,r:2.8,clip:e2[`s_`+e].clip[0]===`cast`?`spin`:`slash`,s:1.18,moves:n2[t.w]??[`fan`,`leap`,`beam`]};for(let[e,t]of Object.entries(oy))a0[`m_`+e]={...a0[`s_`+e],n:`${a1[e].n} ${t.h}`,m:e===`gaebang`?`mhero1`:`m_`+e};var r2={baekho:{n:`백호`,star:5,e:`blade`,c:0xbfe4ff,b:{atk:.12,crit:.05},sk:`heavy1`,d:`서쪽 하늘을 지키는 흰 범`},cheongryong:{n:`청룡`,star:5,e:`yin`,c:6285528,fly:1.3,b:{area:.12,mpr:.3},sk:`cloud3`,d:`비를 부르는 푸른 용`},jujak:{n:`주작`,star:5,e:`fire`,c:0xff7a3a,fly:1.4,b:{atk:.08,haste:.08,burn:.12},sk:`sun3`,d:`스스로 타올라 되살아나는 새`},hyeonmu:{n:`현무`,star:5,e:`fist`,c:7332016,b:{hp:.18,guard:.1},sk:`monk2`,s:.9,d:`거북 등에 뱀을 업은 북쪽의 신`},girin:{n:`기린`,star:4,e:`fist`,c:0xffd25a,b:{hp:.08,gold:.3},sk:`lotus2`,s:.85,d:`어진 이 앞에만 나타난다`},haetae:{n:`해태`,star:4,e:`fire`,c:6273256,b:{def:.25,thorns:1.2},sk:`seven2`,d:`옳고 그름을 뿔로 가린다`},gumiho:{n:`아기 구미호`,star:4,e:`fire`,c:0xff9ac0,b:{crit:.08,leech:.01},sk:`lotus1`,d:`꼬리 아홉, 겁도 아홉`},samjoko:{n:`삼족오`,star:4,e:`fire`,c:0xffc23a,fly:1.3,b:{critd:.25,bolt:.1},sk:`sun1`,d:`해 속에 사는 세 발 까마귀`},yongma:{n:`용마`,star:3,e:`blade`,c:8366335,b:{move:.12},sk:`cloud1`,s:.85,d:`강에서 솟은 날개 달린 말`},bulgasari:{n:`불가사리`,star:3,e:`fist`,c:0xff8a3a,b:{def:.15,atk:.04},sk:`heavy1`,s:.85,d:`쇠를 먹고 자라는 짐승`},baekrok:{n:`백록`,star:3,e:`venom`,c:0x9fe8b0,b:{regen:.01,hp:.05},sk:`lotus2`,s:.9,d:`신선이 타고 다니는 흰 사슴`},jukung:{n:`죽웅`,star:3,e:`fist`,c:0xd8d8d8,b:{bowl:.15,hp:.05},sk:`seven1`,d:`대나무만 주면 얌전한 곰`}},i2={one:2e3,ten:18e3,pity:40},a2={5:.03,4:.17,3:.8},o2=(e,t)=>({3:.7,4:.88,5:1.1})[e]*(1+t*.18),s2=e=>1+e*.2,c2=(e,t)=>Object.entries(e===`pet`?r2:e2).filter(([,n])=>e===`pet`||n.sect!==t);function l2(e,t,n=3){let r=e.pity[t]=(e.pity[t]||0)+1,i=e.rng(),a=r>=i2.pity||i<a2[5]?5:i<a2[5]+a2[4]?4:3;(a=Math.max(a,n))===5&&(e.pity[t]=0);let o=c2(t,e.sect).filter(([,e])=>e.star===a),[s,c]=o[Math.floor(e.rng()*o.length)];return{id:s,d:c,kind:t,...u2(e,t,s)}}function u2(e,t,n){let r=t===`pet`?e.pets:e.heroes;if(r[n]===void 0){if(r[n]=0,t===`pet`)e.pet??=n;else{let t=e.team.indexOf(null);t>=0&&(e.team[t]=n)}return e.fit(),{fresh:!0,up:0}}return r[n]<5?(r[n]++,e.fit(),{up:r[n]}):(e.hero.stones+=5,{up:5,stones:5})}function d2(e,t){let n=[];for(let r=0;r<10;r++)n.push(l2(e,t,r===9&&!n.some(e=>e.d.star>3)?4:3));return n}function f2(e,t,n){let r=n&&e.free[t],i=r?0:n?i2.ten:i2.one;return e.hero.gold<i?null:(e.hero.gold-=i,r&&(e.free[t]=0),n?d2(e,t):[l2(e,t)])}var p2=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},m2=1e5,h2={pick:1,potion:.4,pour:1,burst:1,story:1,boss:1,off:[]},g2=class e{constructor(e=Date.now()%1e9,t=`gaebang`,n=!1){this.man=!!n,this.rng=p2(e),this.sect=t,this.hero=new pv(t),this.hero.gold=m2,this.bowl=new Cy,this.quest=0,this.count=0,this.heroes={},this.team=[null,null],this.pets={},this.pet=null,this.pity={},this.free={hero:1,pet:1},this.fates={},this.beaten={},this.time=0,this.tier=0,this.shelf=null,this.shelfAt=0,this.auto={...h2,off:[]}}get quests(){return my(this.sect,this.man)}get slot(){return ly(this.sect,this.man)}get q(){return this.quests[this.quest]}get route(){return ry[this.sect]}get weapon(){return a1[this.sect].w}get done(){return this.q.t===`free`}sectSkills(){return a1[this.sect].sk}zoneLv(e){if(this.done)return Math.max(Cv(this.q.ch),this.hero.lv-3)+this.tier*4;let t=this.q;return t.act?Math.max(Cv(t.ch),this.hero.lv-4):v1[this.route.indexOf(e)]??v1[5]}get act(){return this.q.act}opened(){if(this.done||this.q.act)return null;let e=new Set;for(let t=0;t<=this.quest;t++)this.quests[t].zone&&e.add(this.quests[t].zone);return e}can(e){let t=this.opened();return!t||t.has(e)}fit(){let e=[];for(let t of this.team)if(t){let n=e2[t];e.push({atk:.02*(n.star-2)*(1+(this.heroes[t]||0)*.2)})}if(this.pet){let t=s2(this.pets[this.pet]||0),n=r2[this.pet].b,r={};for(let e in n)r[e]=n[e]*t;e.push(r)}e.push({atk:.004*Object.keys(this.heroes).length,hp:.006*Object.keys(this.pets).length}),this.hero.buffs=e,this.hero.calc()}setTeam(e,t){if(t&&this.heroes[t]===void 0)return;let n=this.team.indexOf(t);t&&n>=0&&(this.team[n]=this.team[e]),this.team[e]=t,this.fit()}setPet(e){e&&this.pets[e]===void 0||(this.pet=e,this.fit())}wares(e){return(e||!this.shelf||this.time-this.shelfAt>300)&&(this.shelf=rv(this,lv),this.shelfAt=this.time),this.shelf}reroll(){return this.hero.gold<400?!1:(this.hero.gold-=400,this.wares(!0),!0)}save(){let{sect:e,man:t,quest:n,count:r,heroes:i,team:a,pets:o,pet:s,pity:c,free:l,fates:u,beaten:d,tier:f,shelf:p,shelfAt:m,auto:h}=this;return JSON.stringify({v:2,seed:m2,sect:e,man:t,hero:this.hero.save(),quest:n,count:r,heroes:i,team:a,pets:o,pet:s,pity:c,free:l,fates:u,beaten:d,tier:f,shelf:p,shelfAt:m,auto:h,known:[...this.bowl.known],time:Math.round(this.time)})}static load(t){let n=JSON.parse(t);if(n.v===1&&(n=_2(n)),n.v!==2||!a1[n.sect])return null;let r=new e(void 0,n.sect,n.man);r.hero=pv.load({...n.hero,sect:n.sect}),n.seed||(r.hero.gold+=m2);for(let e of[`quest`,`count`,`heroes`,`team`,`pets`,`pet`,`pity`,`free`,`fates`,`beaten`,`tier`,`shelf`,`shelfAt`,`time`])n[e]!==void 0&&(r[e]=n[e]);return Object.assign(r.auto,n.auto),r.quest=Math.min(r.quest,r.quests.length-1),r.bowl.known=new Set(n.known),r.fit(),r}complete(e){let t=this.q,n=this.hero;t.give?.s&&n.learn(this.sectSkills()[t.give.s-1]),t.start&&n.loot(lv(1,()=>0,{slot:`weapon`,type:this.weapon,min:1}),!0);let r=null;t.hero&&(r=t.hero,u2(this,`hero`,r));let i=n.gain(t.xp),a=Math.round(t.xp*1.6+(t.t===`talk`?0:60));n.gold+=a,t.t!==`talk`&&(n.stones+=t.t===`boss`?6:2),this.quest=Math.min(this.quests.length-1,this.quest+1),this.count=0,this.done&&(this.shelf=null),t.last&&(this.tier=0,this.free.hero=(this.free.hero||0)+1,this.free.pet=(this.free.pet||0)+1,n.stones+=30,n.loot(lv(Cv(t.ch)+4,this.rng,{slot:`weapon`,type:this.weapon,min:4})),n.loot(lv(Cv(t.ch)+4,this.rng,{slot:`armor`,min:3})),e.push({k:`act`,n:t.act+1})),e.push({k:`quest`,done:t,next:this.q,up:i,pay:a,join:r}),i&&e.push({k:`level`,up:i})}};function _2(e){let t={};for(let n of e.allies||[])t[n]=0;let n=[...e.allies||[],null,null].slice(0,2);return{...e,v:2,sect:`gaebang`,quest:e.quest>=17?e.quest+2:e.quest,count:0,heroes:t,team:n}}var v2=Math.PI*2,y2=Math.hypot,b2=[[0,3],[1.8,5],[3.8,6],[6,7.4],[6.6,10],[9.4,10.6],[9.2,7.6]],x2={perform(e,t,n,r,i=`s`){let a=i!==`a`,o=this.g.rng,s=Math.sin(t.yaw),c=Math.cos(t.yaw),l=e.c??e.e,u=(a?this.crowded(13,5):this.pick(t,13))||{x:t.x+s*5,z:t.z+c*5},d={x:u.x,z:u.z},f=(e,n=`me`)=>{let r=e.at||n;return r===`target`?d:r===`front`?{x:t.x+s*(e.r||3)*.8,z:t.z+c*(e.r||3)*.8}:{x:t.x,z:t.z}},p=(e,t)=>this.emit(`fx`,{fx:e,e:l,...t}),m=(e,t)=>this.area({mul:n*t.k,kb:t.kb??3,up:t.up??0,e:l,status:t.st,leech:t.leech,src:i,...e});for(let u of e.acts){let e=u.n||1,h=u.d||0,g=(u.r||3)*r;for(let n=0;n<([`cone`,`nova`,`beam`,`wave`].includes(u.a)?e:1);n++){let i=h+n*(u.gap||0),a=n===e-1;if(u.a===`cone`)m({shape:`cone`,x:t.x,z:t.z,yaw:t.yaw,r:g,arc:u.arc,delay:i+.08},u),u.f===`palm`?p(`palm`,{x:t.x,z:t.z,yaw:t.yaw+(e>1?(o()-.5)*.5:0),r:g,delay:i+.05}):p(`slash`,{x:t.x,z:t.z,yaw:t.yaw,r:g,arc:u.arc,delay:i+.04,tilt:(n%3-1)*.6});else if(u.a===`nova`){let e=f(u),t=g+n*(u.grow||0)*r;m({...e,r:t,delay:i},u),u.f===`slash`?p(`slash`,{...e,yaw:n*2.1,r:t,arc:5.2,delay:i,tilt:(n%3-1)*.3}):p(u.f===`ring`?`ring`:u.f===`frost`?`frost`:`burst`,{...e,r:t,delay:i})}else if(u.a===`beam`){let e=t.yaw+(u.jitter?(o()-.5)*u.jitter:0);m({shape:`line`,x:t.x,z:t.z,yaw:e,r:u.w*r,len:u.len*r,delay:i},u),p(`beam`,{x:t.x,z:t.z,yaw:e,len:u.len*r,r:u.w*r,delay:i})}else{let e=u.len*r/15;m({x:t.x+s,z:t.z+c,r:u.w*r,life:e,tick:.01,hit:new Set,vx:s*15,vz:c*15,up:a?4:1,delay:i+.1},u),p(`wave`,{x:t.x+s,z:t.z+c,yaw:t.yaw,r:u.w*r,v:15,life:e,delay:i+.1})}}if(u.a===`rain`){let e=f(u,`target`);if(p(`rain`,{...e,r:g,n:u.n,delay:h}),u.k)for(let t=0;t<5;t++)this.area({...e,r:g,mul:n*u.k/5,kb:1.5,up:t===4?5:0,e:l,src:i,delay:h+.35+t*.17})}else if(u.a===`pillars`)for(let n=0;n<e;n++){let i,a,o=h;if(u.step)i=t.x+s*(2+n*u.step)*r,a=t.z+c*(2+n*u.step)*r,o+=n*.07;else if(u.ring){let t=n/e*v2;i=d.x+Math.sin(t)*u.ring*r,a=d.z+Math.cos(t)*u.ring*r,o+=n%4*.06}else{let[e,r]=b2[n%7];i=t.x+s*(r-5)+c*(e-4.5),a=t.z+c*(r-5)-s*(e-4.5),o+=n*(u.gap||.1),p(`strike`,{x:i,z:a,delay:o})}m({x:i,z:a,r:g,delay:o},{up:5,kb:4,...u}),p(`pillar`,{x:i,z:a,r:g*.8,delay:o})}else if(u.a===`qi`)for(let n=0;n<e;n++){let r=t.yaw+(n-(e-1)/2)*(u.spread||0),i=Math.sin(r),a=Math.cos(r);m({x:t.x+i,z:t.z+a,r:g,life:u.life,tick:.01,hit:new Set,vx:i*u.v,vz:a*u.v,delay:h+.08},{kb:5,up:2,...u}),p(`qi`,{x:t.x+i,z:t.z+a,yaw:r,r:g,v:u.v,life:u.life,delay:h+.08,small:e>3})}else if(u.a===`field`){let e=f(u);m({...e,r:g,life:u.life,tick:u.tick,pull:u.pull,kb:0,delay:h},{...u,kb:u.pull?-2:0}),u.f&&p(u.f===`whirl`?`tornado`:u.f,{...e,r:u.f===`tornado`?g*.8:g,life:u.life,delay:h,low:u.f===`whirl`})}else if(u.a===`chain`)this.lightning(t,e,n*u.k,l,i,h);else if(u.a===`orbit`)m({x:t.x,z:t.z,r:g,life:u.life,tick:u.tick,follow:t},u),p(u.f||`orbit`,{x:t.x,z:t.z,follow:t,r:g,life:u.life});else if(u.a===`dash`){let e=u.len;m({shape:`line`,x:t.x,z:t.z,yaw:t.yaw,r:g,len:e+1,delay:.12},u),a?(t.dash=.24,t.dsp=e/.24,t.dx=s,t.dz=c,t.st=`dash`,t.t=0,t.inv=Math.max(t.inv,.5)):(t.x+=s*Math.min(e,6),t.z+=c*Math.min(e,6),this.bound(t)),p(`slash`,{x:t.x+s*3,z:t.z+c*3,yaw:t.yaw,r:g*1.3,arc:3,delay:.1})}else if(u.a===`shades`){let n=this.foes.filter(e=>e.st!==`dead`&&y2(e.x-t.x,e.z-t.z)<14).sort((e,t)=>t.boss-e.boss||o()-.5);for(let r=0;r<e&&n.length;r++){let i=n[r%n.length],a=i.x,o=i.z,s=h+.2+r*Math.min(.12,1.4/e);m({x:a,z:o,r:g,delay:s+.1},{kb:4,up:3,...u}),p(`shade`,{x0:t.x,z0:t.z,x:a,z:o,r:g,delay:s})}}else if(u.a===`meteor`)m({...d,r:g,delay:h},{kb:13,up:8,st:`fire`,...u}),p(`meteor`,{...d,r:g,delay:h});else if(u.a===`heal`){let e=this.g.hero;e.hp=Math.min(e.maxHp,e.hp+e.maxHp*u.k*(a?1:.35)),this.emit(`heal`,{})}else if(u.a===`inv`)a&&(t.inv=Math.max(t.inv,u.t));else if(u.a===`dragons`)for(let t=0;t<e;t++){let n=t/e*v2,r=d.x+(t?Math.sin(n)*4:0),i=d.z+(t?Math.cos(n)*4:0),a=h+.55+t*u.gap;m({x:r,z:i,r:g,delay:a},{kb:9,up:8,...u}),p(`dragonfall`,{x:r,z:i,r:g,delay:a})}else if(u.a===`dragonshot`){let e=u.len/26;m({x:t.x+s,z:t.z+c,r:g,life:e,tick:.01,hit:new Set,vx:s*26,vz:c*26,delay:h+.2},u),p(`dragon`,{x:t.x,z:t.z,yaw:t.yaw,len:u.len,r:g,life:e+.4,delay:h+.15})}else if(u.a===`palms`)for(let t=0;t<e;t++){let e=o()*v2,n=Math.sqrt(o())*g*.8,r=d.x+Math.sin(e)*n,i=d.z+Math.cos(e)*n,a=h+.4+t*u.gap;m({x:r,z:i,r:g*.55,delay:a},{kb:3,up:3,...u}),p(`palmfall`,{x:r,z:i,r:g*.4,delay:a})}else if(u.a===`bigsword`)m({...d,r:g,delay:h},{kb:14,up:9,...u}),p(`bigsword`,{...d,r:g,delay:h});else if(u.a===`storm`)for(let n=0;n<e;n++){let e=this.foes.filter(e=>e.st!==`dead`&&y2(e.x-t.x,e.z-t.z)<g),i=e.length&&o()<.7?e[Math.floor(o()*e.length)]:{x:t.x+(o()-.5)*g*1.6,z:t.z+(o()-.5)*g*1.6},a=h+.3+n*u.gap;m({x:i.x,z:i.z,r:3*r,delay:a},{kb:4,up:4,...u}),p(`strike`,{x:i.x,z:i.z,delay:a})}else u.a===`fx`&&p(u.fx,{...f(u),yaw:t.yaw,r:g,life:u.life,kind:u.k??u.kind??0,n:u.n,len:u.len,delay:h})}},lightning(e,t,n,r,i,a=0){let o=this.pick(e,13),s={x:e.x,z:e.z},c=new Set,l=[[e.x,e.z]];for(let e=0;e<t&&o;e++){c.add(o.id);let t=o,u=s;l.push([t.x,t.z]),this.pending.push({t:a+.1+e*.05,f:()=>{t.st!==`dead`&&this.hurt(t,n*.94**e,{kb:3,up:3,x:u.x,z:u.z,e:r,src:i})}}),s=t,o=this.pick(t,7,c)}l.length>1&&this.emit(`fx`,{fx:`bolt`,pts:l,e:r,delay:a})},pick(e,t,n){let r=null,i=t;for(let t of this.foes)if(t.st!==`dead`&&!n?.has(t.id)){let n=y2(t.x-e.x,t.z-e.z);n<i&&(i=n,r=t)}return r}},S2=Math.PI*2,C2=Math.hypot,w2=e=>(e=(e+Math.PI)%S2)<0?e+Math.PI:e-Math.PI,T2={syncQuest(){let e=this.g,t=e.q;if(t.zone!==this.id){this.ward=null,this.items=[],this.marks=[],this.qid=-1;return}if(t.t===`fate`){let n=this.fates.filter(e=>e.open).length;if(this.fates.every(e=>e.open))return e.complete(this.ev),this.syncQuest();n<this.fates.length&&(e.count=Math.min(e.count,t.c-1))}if(this.qid===e.quest)return;this.qid=e.quest,this.items=[],this.marks=[],this.ward=null;let n=this.z.R,r=e.rng;if(t.say&&t.t!==`boss`&&this.emit(`say`,{lines:t.say}),t.t===`combo`&&(this.hits=0,this.hitT=0),t.t===`gather`)for(let i=e.count;i<t.c;i++){let e=i/t.c*S2+r()*.6,a=15+r()*(n-28);this.items.push({x:Math.sin(e)*a,z:Math.cos(e)*a})}else if(t.t===`hunt`||t.t===`flags`)(t.t===`flags`?this.flags.filter(e=>!e.ours).slice(0,t.c-e.count):this.camps.slice().sort(()=>r()-.5).slice(0,t.c-e.count)).forEach((n,r)=>{let i=this.spawn(t.t===`flags`?`warlord`:a0[this.z.foes.at(-1)].big?this.z.foes[0]:this.z.foes[r%2],n.x,n.z,{named:t.t===`flags`?`마교 장수`:`${t.what} ${[`갑`,`을`,`병`,`정`,`무`][e.count+r]}`,flag:t.t===`flags`?n:null});this.marks.push(i)});else if(t.t===`guard`)this.setWard({x:0,z:-6,n:t.what});else if(t.t===`escort`){let i=r()*S2,a=n-14;this.path=[0,1,2,3].map(e=>({x:Math.sin(i+e*.8-1.2)*(e===0||e===3?a:a*.4)*(e>1?-1:1),z:Math.cos(i+e*.8-1.2)*(e===0||e===3?a:a*.4)*(e>1?-1:1)})),this.setWard({...this.path[0],n:t.what,cart:1}),this.moveCart(e.count/100),this.P.x=this.ward.x+2.5,this.P.z=this.ward.z+2.5,this.muster()}},setWard(e){let t=60+this.g.hero.maxHp*(this.g.act?2:1.3);this.ward={yaw:0,hp:t,max:t,rad:1.4,wave:2.5,down:0,sp:0,...e}},moveCart(e){let t=this.path,n=this.ward,r=0,i=[];for(let e=1;e<t.length;e++)i.push(C2(t[e].x-t[e-1].x,t[e].z-t[e-1].z)),r+=i.at(-1);this.pathL=r;let a=Math.min(1,e)*r;for(let e=0;e<i.length;e++){if(a<=i[e]||e===i.length-1){let r=a/i[e];n.x=t[e].x+(t[e+1].x-t[e].x)*r,n.z=t[e].z+(t[e+1].z-t[e].z)*r,n.yaw=Math.atan2(t[e+1].x-t[e].x,t[e+1].z-t[e].z);return}a-=i[e]}},wave(e,t){for(let n=0;n<t&&this.foes.length<this.max+20;n++){let t=this.g.rng()*S2,r=13+this.g.rng()*5,i=this.spawn(this.kind(),e.x+Math.sin(t)*r,e.z+Math.cos(t)*r,{aggro:!0,elite:n===0&&this.g.rng()<.4});n%5<2&&(i.tg=this.ward)}},stepTask(e){let t=this.g,n=t.q,r=this.P;if(n.zone!==this.id||r.dead)return;if(n.t===`combo`){t.count=Math.max(t.count,Math.min(n.c,this.hits)),this.hits>=n.c&&t.complete(this.ev);return}if(n.t===`gather`){for(let e=this.items.length-1;e>=0;e--)if(C2(this.items[e].x-r.x,this.items[e].z-r.z)<1.8){let[r]=this.items.splice(e,1);t.count++,this.emit(`gather`,{x:r.x,z:r.z,n:t.count,c:n.c,what:n.what}),t.count>=n.c&&t.complete(this.ev);return}}let i=this.ward;if(i){if(i.down>0)(i.down-=e)<=0&&(i.hp=i.max,i.wave=3);else if(i.hp<=0){i.down=3,t.count=n.t===`guard`?0:Math.max(0,t.count-20),this.emit(`fail`,{n:i.n});for(let e of this.foes)e.tg===i&&(e.tg=null)}else if((i.wave-=e)<=0&&(i.wave=n.t===`guard`?6:7,this.wave(i,8+Math.round(this.lv*.25))),n.t===`guard`)t.count+=e,t.count>=n.c&&this.endWard();else{let n=C2(r.x-i.x,r.z-i.z)<15,a=this.foes.some(e=>e.st!==`dead`&&e.tg===i&&C2(e.x-i.x,e.z-i.z)<3.4);i.sp=n&&!a?2.6:0,i.sp&&(t.count+=i.sp*e/this.pathL*100,this.moveCart(t.count/100)),t.count>=100&&this.endWard()}}},endWard(){for(let e of this.foes)e.tg=null;this.ward=null,this.g.complete(this.ev)},initWar(){let e=this.z.R;this.flags=[0,1,2].map(t=>{let n=Math.PI+(t-1)*1.15;return{x:Math.sin(n)*(e-24),z:Math.cos(n)*(e-24),ours:!!this.g.done,i:t}}),this.morale=50,this.troops=[];for(let e=0;e<18;e++)this.troops.push(this.recruit({i:e},!0))},recruit(e,t){let n=this.flags.filter(e=>e.ours),r=!t&&n.length?n[e.i%n.length]:{x:0,z:14};return Object.assign(e,{x:r.x+(this.g.rng()-.5)*12,z:r.z+(this.g.rng()-.5)*7,yaw:Math.PI,hp:3,act:0,cd:this.g.rng(),sp:0,down:0,rad:.5,troop:1,tg:null,seek:0})},cheer(e){let t=this.morale;this.morale=Math.max(0,Math.min(100,t+e)),t<80&&this.morale>=80?this.emit(`morale`,{up:1}):t>20&&this.morale<=20&&this.emit(`morale`,{up:0})},stepWar(e){let t=this.P;this.cheer((50-this.morale)*.004*e);for(let n of this.troops){if(n.down>0){(n.down-=e)<=0&&this.recruit(n);continue}if(n.hp<=0){n.down=7,this.cheer(-1.5),this.emit(`fallen`,{x:n.x,z:n.z});continue}if(n.cd-=e,n.act>0){n.act-=e,n.sp=0;continue}((n.seek-=e)<=0||!n.tg||n.tg.st===`dead`)&&(n.seek=.6,n.tg=this.pick(n,15),C2(n.x-t.x,n.z-t.z)>32&&(n.tg=null));let r=n.tg,i,a,o=1.7;if(r)i=r.x,a=r.z,o=1.5+r.rad;else{let e=n.i*2.4,r=5+n.i%5*1.3;i=t.x+Math.sin(e)*r,a=t.z+Math.cos(e)*r,o=1}let s=i-n.x,c=a-n.z,l=C2(s,c);if(l>.01&&(n.yaw+=w2(Math.atan2(s,c)-n.yaw)*Math.min(1,e*8)),l>o){let t=Math.min(5.6,l*3);n.x+=s/l*t*e,n.z+=c/l*t*e,n.sp=t,this.bound(n)}else n.sp=0,r&&n.cd<=0&&(n.cd=1+this.g.rng()*.6,n.act=.5,this.emit(`troop`,{i:n.i}),this.area({shape:`cone`,x:n.x,z:n.z,yaw:n.yaw,r:2.8,arc:1.8,mul:this.morale>=80?.5:.28,kb:2,delay:.2,src:`t`,e:`blade`}))}}},E2=Math.PI*2,e4=e=>(e=(e+Math.PI)%E2)<0?e+Math.PI:e-Math.PI,t4=Math.hypot,n4=e=>19*(1+e*.3)**1.64,r4=e=>11.5*(1+e*.3)**1.28,i4=e=>1.8+e*1.2,a4=1.6,o4=[[],[`ghost`,`skelwar`],[`agent`,`soldier`],[`bloodcult`,`jiangshi`],[`cultist`,`demon`]],s4=class{constructor(e,t,{max:n=170}={}){this.g=e,this.id=t,this.z=o0[t],this.lv=this.z.safe?0:e.zoneLv(t),this.mood=e.act,this.kinds=this.z.safe?[]:[...this.z.foes.slice(0,-1),...o4[this.mood].filter(e=>!this.z.foes.includes(e)),this.z.foes.at(-1)],this.max=n,this.items=[],this.marks=[],this.ward=null,this.troops=[],this.flags=[],this.qid=-1,this.vendor=null,this.lines=[],this.ev=[],this.t=0,this.foes=[],this.areas=[],this.drops=[],this.pending=[],this.uid=1,this.hits=0,this.hitT=0,this.best=0,this.zoneKills=0,this.raidAt=70,this.over=!1,this.slow=0,this.P={x:0,z:this.z.safe?14:0,y:0,yaw:Math.PI,sp:0,st:`idle`,t:0,combo:0,comboT:0,inv:1,dash:0,dsp:21,dcd:0,dx:0,dz:1,cd:{},gauge:this.g.gauge??0,burst:0,stun:0,whirl:0,buf:0,regen:0,dead:!1,swing:null,potcd:0};let r=this.r=p2(t.length*977+t.charCodeAt(0)*31+t.charCodeAt(1));if(this.camps=[],this.fates=[],!this.z.safe){let e=this.z.R;for(let t=0;t<8;t++){let n=t/8*E2+.35+(r()-.5)*.4,i=17+(t%2?1:0)*(e-34)+r()*6;this.camps.push({x:Math.sin(n)*i,z:Math.cos(n)*i,alive:0,back:0,wave:0,i:t})}[`book`,`gear`,`pill`].forEach((n,i)=>{let a=i/3*E2+1+r()*.6,o=e-13;this.fates.push({i,kind:n,x:Math.sin(a)*o,z:Math.cos(a)*o,open:!!this.g.fates[t+i]})}),this.z.war&&this.initWar();for(let e of this.camps)this.fill(e);for(let e of this.fates)if(!e.open)for(let t=0;t<2;t++)this.spawn(this.kind(),e.x+(t?2.6:-2.6),e.z+1.5,{elite:!0})}this.friends=[],this.portal=this.z.safe?{x:0,z:27}:{x:0,z:9.8},this.muster()}muster(){let e=this.g,t=this.P,n=[];e.team.forEach((t,r)=>{t&&n.push({id:t,d:e2[t],i:r,m:o2(e2[t].star,e.heroes[t]||0)})}),e.pet&&n.push({id:e.pet,d:r2[e.pet],i:2,pet:1,m:s2(e.pets[e.pet]||0)*{3:.45,4:.6,5:.8}[r2[e.pet].star]}),this.friends=n.map(e=>({x:t.x+[-2,2,0][e.i],z:t.z+(e.pet?3:2),yaw:t.yaw,t:0,cd:1+e.i*.4,sk:4+e.i*2,sp:0,act:0,...e}))}kind(){let e=this.kinds,t=this.g.rng();if(this.lv<5||e.length<3)return e[t<.55?0:1];let n=e[e.length-1];return t<.07?n:e[Math.floor((t-.07)/.93*(e.length-1))]??e[0]}fill(e,t=0){let n=15+Math.round(this.lv*.35),r=this.kind();for(let t=0;t<n&&this.foes.length<this.max;t++){let n=this.g.rng()*E2,i=1+Math.sqrt(this.g.rng())*6.5,a=this.g.rng()<.7&&!a0[r].big?r:this.kind();this.spawn(a,e.x+Math.sin(n)*i,e.z+Math.cos(n)*i,{camp:e,elite:t===0&&this.g.rng()<.5})}}spawn(e,t,n,r={}){let i=a0[e],a=this.lv+(r.lv||0),o=!!r.named,s=(r.elite||o)&&!i.boss&&!i.big,c=n4(a)*i.hp*(o?i.hp>3?7:16:s?5:1)*(i.boss&&a>23?1+Math.min(1,(a-23)*.02):1),l={id:this.uid++,type:e,d:i,x:t,z:n,y:0,vy:0,ldx:0,ldz:0,yaw:this.g.rng()*E2,hp:c,max:c,atk:r4(a)*i.atk*(s?1.35:1),xp:i4(a)*(s?5:i.big?8:1)*(i.boss?40:1),st:`idle`,t:this.g.rng()*3,kx:0,kz:0,flash:0,elite:s,boss:!!i.boss,camp:r.camp||null,cd:.6+this.g.rng()*1.6,s:(i.s||1)*(o?1.5:s?1.32:1)*(.94+this.g.rng()*.12),aggro:!!r.aggro,burn:0,burnD:0,poison:0,poisD:0,frozen:0,fade:0,sp:0,hitN:0,rad:i.big?1.4:(i.s||1)*(s?1.25:1)*.5,move:0,born:0,hx:t,hz:n,named:r.named||null,flag:r.flag||null,tg:null};return l.camp&&l.camp.alive++,this.foes.push(l),l}emit(e,t){this.ev.push({k:e,...t})}hurt(e,t,{kb:n=0,up:r=0,x:i=this.P.x,z:a=this.P.z,e:o=null,status:s=null,crit:c=0,src:l=`p`,quiet:u=!1,leech:d=0}={}){if(e.st===`dead`)return;let f=this.g.hero,p=this.g.rng()<f.crit+c,m=f.atk*t*(.9+this.g.rng()*.2)*(p?f.critd:1),h=l===`p`||l===`s`;h&&f.aff(`rage`)&&(m*=1+f.aff(`rage`)*(1-f.hp/f.maxHp)),this.z.war&&this.morale>=80&&(m*=1.15),e.frozen>0&&(m*=1.25),e.hp-=m,e.flash=1,e.aggro=!0,e.camp&&(e.camp.woke=!0),l!==`dot`&&(this.hits++,this.hitT=2.6,this.hits>this.best&&(this.best=this.hits),this.P.gauge=Math.min(100,this.P.gauge+(l===`p`?.55:l===`t`?0:.2)*(1+f.aff(`rageGain`))),h&&(f.leech||d)&&(f.hp=Math.min(f.maxHp,f.hp+Math.min(f.maxHp*.012,m*(f.leech*.2+d*.012)))),h&&this.soul(e,f));let g=e.boss?.06:e.d.big?.12:e.elite?.4:1,_=Math.atan2(e.x-i,e.z-a);if(e.kx+=Math.sin(_)*n*g,e.kz+=Math.cos(_)*n*g,r&&!e.boss&&!e.d.big&&(e.vy=Math.max(e.vy,r*(e.elite?.5:1))),!e.boss&&!(e.elite&&n<6&&!r)&&!e.d.big&&l!==`dot`&&e.frozen<=0&&(e.st=e.y>.05||r?`air`:`hit`,e.t=0),s)for(let n of[].concat(s))this.afflict(e,n,t);this.emit(`hit`,{id:e.id,x:e.x,y:e.y+e.d.hp*0+1.1*e.s,z:e.z,dmg:Math.round(m),crit:p,e:o,quiet:u,src:l,big:e.boss||e.elite}),e.hp<=0&&this.kill(e,i,a,n)}soul(e,t){let n=t.atk,r=t.aff(`poison`),i=t.aff(`burn`),a=this.g.rng;r&&(e.poison=4,e.poisD=Math.max(e.poisD,n*r)),i&&(e.burn=3,e.burnD=Math.max(e.burnD,n*i)),t.aff(`freeze`)&&e.frozen<=0&&a()<t.aff(`freeze`)&&(e.frozen=e.boss?.3:1.6),t.aff(`bolt`)&&!(this.boltT>this.t)&&a()<t.aff(`bolt`)&&(this.boltT=this.t+.12,this.lightning({x:e.x,z:e.z},3,.6,0xffe04a,`gem`))}afflict(e,t,n){let r=this.g.hero.atk;if(t===`fire`)e.burn=3,e.burnD=Math.max(e.burnD,r*.35);else if(t===`venom`)e.poison=5,e.poisD=Math.max(e.poisD,r*.3);else if(t===`yin`)e.frozen=Math.max(e.frozen,e.boss?.5:e.elite?1.4:2.6);else if(t===`fist`){let t=Math.atan2(e.x-this.P.x,e.z-this.P.z),n=e.boss?.1:1;e.kx+=Math.sin(t)*13*n,e.kz+=Math.cos(t)*13*n}else t===`blade`&&this.pending.push({t:.28,f:()=>{e.st!==`dead`&&this.hurt(e,n*.4,{src:`dot`,e:`blade`})}})}kill(e,t,n,r){let i=this.g,a=i.hero;e.st=`dead`,e.t=0,e.frozen=0;let o=Math.atan2(e.x-t,e.z-n);if(!e.boss&&!e.d.big){let t=5+Math.min(12,r);e.kx=Math.sin(o)*t,e.kz=Math.cos(o)*t,e.vy=Math.max(e.vy,3+i.rng()*4)}e.camp&&(e.camp.alive--,e.camp.alive<=0&&(e.camp.back=this.t+14)),a.kills++,this.zoneKills++,a.gold+=Math.ceil(3.5*(1+this.lv*.35)*(e.elite||e.d.big?6:1)*(.6+i.rng())*(1+a.aff(`gold`))),this.z.war&&this.cheer(e.named?18:.12),e.named&&this.named(e),this.P.burst||(this.P.gauge=Math.min(100,this.P.gauge+.7));let s=a.gain(e.xp*(i.act?.5:1));s&&(this.emit(`level`,{up:s}),this.area({x:this.P.x,z:this.P.z,r:9,mul:3,kb:14,up:6,e:`fist`}));let c=i.bowl.feed(e.d.e,(e.elite||e.boss?4:1)*(1+a.aff(`bowl`)));if(c&&this.emit(`scoop`,{e:c,x:e.x,z:e.z}),this.emit(`kill`,{id:e.id,x:e.x,z:e.z,y:e.y,e:e.d.e,boss:e.boss,elite:e.elite,type:e.type}),e.boss){for(let t=0;t<3;t++)this.drop(e,lv(this.lv+3,i.rng,{min:t===0?3:2,luck:.15}));for(let t=0;t<3;t++)this.toss(e,`gem`,{gem:C0(i.rng,this.lv+15)});this.toss(e,`stone`,{n:5}),this.toss(e,`gold`,{n:400+this.lv*90}),a.potions+=2,i.done&&e.type===`cheonma`&&(i.tier++,this.emit(`tier`,{n:i.tier})),i.beaten[this.id]=!0,this.slow=1.6,this.emit(`bossdown`,{type:e.type,x:e.x,z:e.z}),this.boss=null;for(let t of this.foes)t!==e&&t.st!==`dead`&&t4(t.x-e.x,t.z-e.z)<40&&this.pending.push({t:.3+i.rng(),f:()=>{t.st!==`dead`&&(t.camp=t.camp||null,this.kill(t,e.x,e.z,8))}});i.q.t===`boss`&&i.q.zone===this.id&&i.complete(this.ev)}else i.rng()<(e.elite||e.d.big?.55:.022)&&this.drop(e,lv(Math.max(1,this.lv+Math.round(i.rng()*3)),i.rng,{min:+!!e.elite,luck:e.elite?.12:0,like:i.weapon}));if(!e.boss){let t=e.elite||e.d.big,n=i.rng();n<(t?.3:.006)?this.toss(e,`gem`,{gem:C0(i.rng,this.lv)}):n<(t?.75:.014)&&this.toss(e,`stone`,{n:t?2:1}),t&&i.rng()<.5&&this.toss(e,`gold`,{n:Math.round(40+this.lv*14)})}if(i.rng()<.02&&this.drops.push({id:this.uid++,kind:`rice`,x:e.x,z:e.z,t:0}),i.q.t===`kill`&&i.q.zone===this.id&&(i.count++,i.count>=i.q.c&&i.complete(this.ev)),!this.vendor&&this.zoneKills===60&&i.rng()<.35){let e=i.rng()*E2;this.vendor={x:Math.sin(e)*7,z:Math.cos(e)*7+4,yaw:e+Math.PI,off:.3},this.emit(`vendor`,{})}this.zoneKills>=this.raidAt&&!this.boss&&!this.ward&&(this.raidAt+=110,this.raid())}named(e){let t=this.g;e.flag&&(e.flag.ours=!0,this.emit(`flag`,{x:e.flag.x,z:e.flag.z})),(t.q.t===`hunt`||t.q.t===`flags`)&&t.q.zone===this.id&&this.marks.includes(e)&&(this.marks.splice(this.marks.indexOf(e),1),t.count++,t.count>=t.q.c&&t.complete(this.ev))}toss(e,t,n){this.drops.push({id:this.uid++,kind:t,...n,x:e.x+(this.g.rng()-.5)*3,z:e.z+(this.g.rng()-.5)*3,t:0})}drop(e,t){this.drops.push({id:this.uid++,kind:`item`,item:t,x:e.x+(this.g.rng()-.5)*2,z:e.z+(this.g.rng()-.5)*2,t:0})}raid(){this.emit(`raid`,{});for(let e=0;e<46&&this.foes.length<this.max+20;e++){let t=this.g.rng()*E2,n=17+this.g.rng()*6,r=this.P.x+Math.sin(t)*n,i=this.P.z+Math.cos(t)*n;t4(r,i)<this.z.R-2&&this.spawn(this.kind(),r,i,{aggro:!0,elite:e<2})}}get bossType(){let e=this.g.q;return e.t===`boss`&&e.zone===this.id&&e.boss||this.z.boss}callBoss(){if(this.boss||this.z.safe)return;let e=Math.atan2(-this.P.x,-this.P.z)||0,t=this.spawn(this.bossType,this.P.x+Math.sin(e)*13,this.P.z+Math.cos(e)*13,{aggro:!0,lv:1});t.yaw=e+Math.PI,t.cd=2.2,t.born=1,this.boss=t;let n=this.g.q;this.emit(`boss`,{type:t.type,id:t.id,say:n.t===`boss`&&n.zone===this.id?n.say:null})}hurtP(e,t,n,r){let i=this.P,a=this.g.hero;if(i.inv>0||i.dash>0||i.burst>0||i.dead)return!1;if(a.aff(`dodge`)&&this.g.rng()<a.aff(`dodge`))return i.inv=.4,this.emit(`dodge`,{}),!1;if(e*=100/(100+a.def*2.2)*(1-Math.min(.6,a.aff(`guard`))),a.hp-=e,i.inv=r?.75:.42,i.regen=4,this.P.gauge=Math.min(100,i.gauge+2),this.emit(`ouch`,{dmg:Math.round(e),heavy:r}),r||e>a.maxHp*.14){i.stun=.32,i.st=`stun`,i.t=0,i.swing=null,i.whirl=0;let e=Math.atan2(i.x-t,i.z-n);i.kx=Math.sin(e)*9,i.kz=Math.cos(e)*9}return a.hp<=0&&(a.hp=0,i.dead=!0,i.st=`dead`,i.t=0,this.emit(`dead`,{})),!0}area(e){this.areas.push({t:0,delay:0,life:0,tick:0,next:0,r:3,mul:1,kb:3,up:0,team:`p`,shape:`circle`,hit:null,vx:0,vz:0,src:`s`,...e})}inside(e,t,n,r){let i=t-e.x,a=n-e.z;if(e.shape===`cone`){let t=t4(i,a);return t<e.r+r&&(t<1.1||Math.abs(e4(Math.atan2(i,a)-e.yaw))<e.arc/2+r/Math.max(1,t))}if(e.shape===`line`){let t=Math.sin(e.yaw),n=Math.cos(e.yaw),o=i*t+a*n,s=i*n-a*t;return o>-r&&o<e.len+r&&Math.abs(s)<e.r+r}return i*i+a*a<(e.r+r)*(e.r+r)}fire(e){if(e.team===`p`)for(let t of this.foes)t.st===`dead`||t.born>0&&t.boss||e.hit&&e.hit.has(t.id)||this.inside(e,t.x,t.z,t.rad)&&(e.hit&&e.hit.add(t.id),this.hurt(t,e.mul,{kb:e.kb,up:e.up,x:e.kx??e.x,z:e.kz??e.z,e:e.e,status:e.status,src:e.src,quiet:e.life>0||e.src===`t`,leech:+!!e.leech}));else{if(e.hit?.has(0))return;this.inside(e,this.P.x,this.P.z,.35)&&this.hurtP(e.dmg,e.x,e.z,e.heavy)&&e.hit?.add(0)}}aim(e=13){let t=null,n=e;for(let e of this.foes){if(e.st===`dead`)continue;let r=t4(e.x-this.P.x,e.z-this.P.z)-(e.boss?2:0)+Math.abs(e4(Math.atan2(e.x-this.P.x,e.z-this.P.z)-this.P.yaw))*1.8;r<n&&(n=r,t=e)}return t}crowded(e=12,t=4){let n=null,r=0,i=0;for(let a of this.foes){if(a.st===`dead`||t4(a.x-this.P.x,a.z-this.P.z)>e||i++%3)continue;let o=a.boss?8:0;for(let e of this.foes)e.st!==`dead`&&(e.x-a.x)**2+(e.z-a.z)**2<t*t&&o++;o>r&&(r=o,n=a)}return n}cast(e){let t=this.P,n=this.g.hero,r=y1[e],i=n.skills[e];if(!i||t.stun>0||t.burst>0)return!1;if((t.cd[e]||0)>0)return this.emit(`no`,{why:`cd`}),!1;if(n.mp<r.mp)return this.emit(`no`,{why:`mp`}),!1;n.mp-=r.mp,t.cd[e]=r.cd*x1(i)*(1-n.aff(`cdr`)),r.hpc&&(n.hp=Math.max(1,n.hp-n.maxHp*r.hpc));let a=r.mul*b1(i),o=n.area,s=r.e,c=this.aim(12);c&&(t.yaw=Math.atan2(c.x-t.x,c.z-t.z));let l=Math.sin(t.yaw),u=Math.cos(t.yaw);if(t.swing=null,t.combo=0,e!==`whirl`&&(t.st=`cast`,t.t=0,t.castT=.42),this.emit(`cast`,{id:e,clip:r.clip,e:s,x:t.x,z:t.z,yaw:t.yaw,name:r.n,c:r.c}),r.acts)return t.castT=r.tier===3?.62:.42,r.tier===3&&(t.inv=Math.max(t.inv,.7),this.emit(`ult`,{id:e,c:r.c})),this.perform(r,t,a,o,`s`),!0;if(e===`palm`)this.area({shape:`cone`,x:t.x,z:t.z,yaw:t.yaw,r:7.5*o,arc:1.5,mul:a,kb:15,up:3.5,e:s,delay:.16}),this.emit(`fx`,{fx:`palm`,x:t.x,z:t.z,yaw:t.yaw,r:7.5*o,e:s,delay:.14});else if(e===`whirl`)t.whirl=2.2+i*.2,t.whirlM=a,this.emit(`fx`,{fx:`whirl`,follow:1,r:4*o,e:s,life:t.whirl});else if(e===`rain`){let e=this.crowded(13,5)||{x:t.x+l*5,z:t.z+u*5},n=6.2*o;this.emit(`fx`,{fx:`rain`,x:e.x,z:e.z,r:n,e:s,n:26+i*4});for(let t=0;t<5;t++)this.area({x:e.x,z:e.z,r:n,mul:a*.34,kb:1.5,up:t===4?5:0,e:s,delay:.35+t*.16})}else if(e===`flame`)for(let e=0;e<6;e++){let n=2.4+e*2.1,r=t.x+l*n,i=t.z+u*n;this.area({x:r,z:i,r:2.3*o,mul:a*.75,kb:4,up:5,e:s,status:`fire`,delay:.14+e*.075,src:`s`}),this.emit(`fx`,{fx:`pillar`,x:r,z:i,r:1.9*o,e:s,delay:.14+e*.075})}else if(e===`frost`)this.area({x:t.x,z:t.z,r:8*o,mul:a,kb:2,e:s,status:`yin`,delay:.26}),this.emit(`fx`,{fx:`frost`,x:t.x,z:t.z,r:8*o,e:s,delay:.24});else if(e===`bolt`){let e=c,n={x:t.x,z:t.z},r=new Set,o=[[t.x,t.z]];for(let t=0;t<9+i&&e;t++){r.add(e.id);let i=e,c=n;o.push([i.x,i.z]),this.pending.push({t:.1+t*.05,f:()=>{i.st!==`dead`&&this.hurt(i,a*.94**t,{kb:3,up:3,x:c.x,z:c.z,e:s,src:`s`})}}),n=i;let l=null,u=7;for(let e of this.foes)if(e.st!==`dead`&&!r.has(e.id)){let t=t4(e.x-i.x,e.z-i.z);t<u&&(u=t,l=e)}e=l}this.emit(`fx`,{fx:`bolt`,pts:o,e:s})}else if(e===`miasma`){let e=this.crowded(11,5)||{x:t.x+l*4,z:t.z+u*4};this.area({x:e.x,z:e.z,r:5.4*o,mul:a*.55,kb:0,e:s,status:`venom`,life:5,tick:.5}),this.emit(`fx`,{fx:`cloud`,x:e.x,z:e.z,r:5.4*o,e:s,life:5})}else if(e===`qi`)this.area({x:t.x+l,z:t.z+u,r:2.5*o,mul:a,kb:6,up:2.5,e:s,life:.85,tick:.01,hit:new Set,vx:l*24,vz:u*24,delay:.1}),this.emit(`fx`,{fx:`qi`,x:t.x+l,z:t.z+u,yaw:t.yaw,r:2.7*o,e:s,life:.85,v:24,delay:.1});else if(e===`storm`){let e=this.crowded(10,5)||{x:t.x+l*5,z:t.z+u*5};this.area({x:e.x,z:e.z,r:5.5*o,mul:a*.5,kb:-5,up:3.2,e:s,life:4,tick:.32,pull:8,vx:l*1.2,vz:u*1.2}),this.emit(`fx`,{fx:`tornado`,x:e.x,z:e.z,r:4.6*o,e:s,life:4,vx:l*1.2,vz:u*1.2})}else if(e===`shades`){let e=this.foes.filter(e=>e.st!==`dead`&&t4(e.x-t.x,e.z-t.z)<14).sort((e,t)=>t.boss-e.boss||this.g.rng()-.5);for(let n=0;n<6+i;n++){let r=e[n%Math.max(1,e.length)];if(!r)break;let i=r.x,c=r.z;this.area({x:i,z:c,r:2.7*o,mul:a,kb:6,up:4,e:s,delay:.25+n*.12}),this.emit(`fx`,{fx:`shade`,x0:t.x,z0:t.z,x:i,z:c,r:2.7*o,e:s,delay:.1+n*.12})}}else if(e===`meteor`){let e=this.crowded(13,6)||{x:t.x+l*6,z:t.z+u*6};this.area({x:e.x,z:e.z,r:7*o,mul:a,kb:13,up:8,e:s,status:`fire`,delay:.85}),this.emit(`fx`,{fx:`meteor`,x:e.x,z:e.z,r:7*o,e:s,delay:.85})}return!0}pour(){let e=this.P,t=this.g.hero;if(e.stun>0||e.burst>0)return null;let n=this.g.bowl.use();if(!n)return this.emit(`no`,{why:`bowl`}),null;n.fresh&&(t.recipes++,t.calc());let r=t.area;e.st=`cast`,e.t=0,e.castT=.5,e.inv=Math.max(e.inv,.6),e.swing=null;let i=this.crowded(12,6)||this.aim(12)||{x:e.x+Math.sin(e.yaw)*5,z:e.z+Math.cos(e.yaw)*5};return(i.x!==e.x||i.z!==e.z)&&(e.yaw=Math.atan2(i.x-e.x,i.z-e.z)),this.emit(`pour`,{cook:n,x:e.x,z:e.z,yaw:e.yaw}),n.parts.forEach((t,a)=>{let o=t.e,s=n.status,c=.25+a*.22,l=t.size*r,u=Math.sin(e.yaw),d=Math.cos(e.yaw);if(t.shape===`burst`)for(let n=0;n<3;n++)this.area({x:e.x,z:e.z,r:(5+n*3)*l,mul:t.mul*.36,kb:13,up:6,e:o,status:s,delay:c+n*.16}),this.emit(`fx`,{fx:`burst`,x:e.x,z:e.z,r:(5+n*3)*l,e:o,delay:c+n*.16});else if(t.shape===`swords`){let e=8*l;this.emit(`fx`,{fx:`rain`,x:i.x,z:i.z,r:e,e:o,n:n.pure?70:42,delay:c-.2});for(let n=0;n<6;n++)this.area({x:i.x,z:i.z,r:e,mul:t.mul*.18,kb:2,up:n===5?7:1,e:o,status:n===5?s:null,delay:c+.2+n*.14})}else if(t.shape===`cloud`)this.area({x:i.x,z:i.z,r:7.5*l,mul:t.mul*.09,kb:0,e:o,status:s,life:6,tick:.45,delay:c}),this.emit(`fx`,{fx:`cloud`,x:i.x,z:i.z,r:7.5*l,e:o,life:6,delay:c});else if(t.shape===`pillars`)for(let n=0;n<14;n++){let r=n*2.4,i=1.6+n*.62*l,a=e.x+Math.sin(r)*i+u*2.5,f=e.z+Math.cos(r)*i+d*2.5;this.area({x:a,z:f,r:3*l,mul:t.mul*.24,kb:6,up:6,e:o,status:s,delay:c+n*.07}),this.emit(`fx`,{fx:`pillar`,x:a,z:f,r:2.4*l,e:o,delay:c+n*.07})}else this.area({x:i.x,z:i.z,r:8*l,mul:t.mul*.12,kb:-6,up:3,e:o,status:null,life:2.4,tick:.3,pull:12,delay:c}),this.area({x:i.x,z:i.z,r:8*l,mul:t.mul*.4,kb:14,up:7,e:o,status:s,delay:c+2.5}),this.emit(`fx`,{fx:`tornado`,x:i.x,z:i.z,r:6.5*l,e:o,life:2.5,vx:0,vz:0,delay:c}),this.emit(`fx`,{fx:`burst`,x:i.x,z:i.z,r:8*l,e:o,delay:c+2.5})}),n}burst(){let e=this.P,t=this.g.hero;if(e.gauge<100||e.burst>0||e.stun>0)return!1;e.gauge=0,e.burst=3.6,e.whirl=0,e.swing=null,e.st=`burst`,e.t=0,this.emit(`burst`,{x:e.x,z:e.z});let n=t.area;for(let r=0;r<9;r++)this.pending.push({t:.35+r*.3,f:()=>{this.area({x:e.x,z:e.z,r:7.5*n,mul:1.5,kb:-2,up:2.5,e:t.elem}),this.emit(`fx`,{fx:`slash`,x:e.x,z:e.z,yaw:r*2.1,r:7.5*n,arc:5.2,e:t.elem,tilt:(r%3-1)*.35})}});return this.pending.push({t:3.2,f:()=>{this.area({x:e.x,z:e.z,r:14*n,mul:7,kb:20,up:10,e:t.elem}),this.emit(`fx`,{fx:`burst`,x:e.x,z:e.z,r:14*n,e:t.elem}),this.emit(`fx`,{fx:`rain`,x:e.x,z:e.z,r:12*n,e:t.elem,n:60})}}),!0}drink(){let e=this.g.hero,t=this.P;return e.potions<1||t.potcd>0||e.hp>=e.maxHp||t.dead?!1:(e.potions--,t.potcd=6,e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.45),e.mp=Math.min(e.maxMp,e.mp+e.maxMp*.3),this.emit(`heal`,{}),!0)}near(){let e=this.P,t=null,n=3.2,r=(e,r,i)=>{r<i&&r<n&&(n=r,t=e)};if(this.z.safe)for(let[t,n]of Object.entries(c0))r({t:`npc`,id:t,n},t4(e.x-n.x,e.z-n.z),3);this.vendor&&r({t:`npc`,id:`merchant`,n:c0.merchant,off:this.vendor.off},t4(e.x-this.vendor.x,e.z-this.vendor.z),3);for(let t of this.fates)t.open||r({t:`fate`,f:t},t4(e.x-t.x,e.z-t.z),3);return r({t:`portal`},t4(e.x-this.portal.x,e.z-this.portal.z),2.6),t}openFate(e){if(e.open)return null;e.open=!0;let t=this.g;t.fates[this.id+e.i]=1;let n=t.hero.offer(e.kind,t.rng,this.lv+1);return t.q.t===`fate`&&t.q.zone===this.id&&(t.count++,t.count>=t.q.c&&t.complete(this.ev)),n}take(e){let t=this.g.hero;e.kind===`book`?t.learn(e.id):e.kind===`gear`&&(t.loot(e.item),t.calc()),t.hp=t.maxHp,t.mp=t.maxMp}step(e,t={}){this.slow>0&&(this.slow-=e,e*=.3),this.t+=e;let n=this.P,r=this.g,i=r.hero;r.time+=e,n.t+=e,this.hitT>0&&(this.hitT-=e)<=0&&(this.hits>=30&&this.emit(`chain`,{n:this.hits}),this.hits=0);for(let t in n.cd)n.cd[t]>0&&(n.cd[t]-=e);n.inv-=e,n.dcd-=e,n.potcd-=e,n.regen-=e,i.mp=Math.min(i.maxMp,i.mp+i.mpr*e),n.regen<=0&&!n.dead&&(i.hp=Math.min(i.maxHp,i.hp+i.maxHp*(this.z.safe?.2:.018)*e)),!n.dead&&i.aff(`regen`)&&(i.hp=Math.min(i.maxHp,i.hp+i.maxHp*i.aff(`regen`)*e));for(let t=this.pending.length-1;t>=0;t--)if((this.pending[t].t-=e)<=0){let e=this.pending[t];this.pending.splice(t,1),e.f()}this.player(e,t),this.stepAreas(e),this.grid(),this.stepFoes(e),this.stepFriends(e),this.stepDrops(e),this.z.safe||(this.respawn(),this.z.war&&this.stepWar(e),this.stepTask(e)),r.gauge=n.gauge}player(e,t){let n=this.P,r=this.g.hero;if(n.dead){n.sp=0;return}let i=Math.min(1,t4(t.mx||0,t.mz||0)),a=i>.12?Math.atan2(t.mx,t.mz):null;if(n.kx||n.kz){n.x+=n.kx*e,n.z+=n.kz*e;let t=Math.exp(-8*e);n.kx*=t,n.kz*=t,Math.abs(n.kx)+Math.abs(n.kz)<.2&&(n.kx=n.kz=0)}if(t.atk?n.buf=.22:n.buf-=e,t.potion&&this.drink(),n.stun>0)n.stun-=e,n.sp=0,this.bound(n);else{if(t.dash&&n.dcd<=0&&!(n.burst>0)){n.dash=.26,n.dsp=21,n.dcd=.75*(1-r.aff(`dash`));let e=a??n.yaw;n.dx=Math.sin(e),n.dz=Math.cos(e),n.yaw=e,n.st=`dash`,n.t=0,n.swing=null,n.combo=0,this.emit(`dash`,{x:n.x,z:n.z,yaw:e})}if(n.dash>0)n.dash-=e,n.x+=n.dx*n.dsp*e,n.z+=n.dz*n.dsp*e,n.sp=n.dsp,this.bound(n),n.dash<=0&&(n.st=`idle`);else if(t.burst&&this.burst(),t.pour&&this.pour(),t.skill!==void 0&&t.skill!==null&&t.skill>=0&&r.slots[t.skill]&&this.cast(r.slots[t.skill]),n.burst>0)n.burst-=e,a!==null&&(n.x+=Math.sin(a)*5*e,n.z+=Math.cos(a)*5*e,n.yaw=a),n.sp=a===null?0:5,n.burst<=0&&(n.st=`idle`,n.inv=.8),this.bound(n);else if(n.whirl>0){n.whirl-=e,n.wt=(n.wt||0)-e,n.wt<=0&&(n.wt=.24/r.haste,this.area({x:n.x,z:n.z,r:4*r.area,mul:n.whirlM,kb:4,up:1.6,e:`blade`})),n.st=`whirl`;let t=r.move*.85*i;a!==null&&(n.x+=Math.sin(a)*t*e,n.z+=Math.cos(a)*t*e,n.yaw=a),n.sp=t,n.whirl<=0&&(n.st=`idle`),this.bound(n)}else{if(n.st===`cast`){if(n.sp=0,n.t>n.castT)n.st=`idle`;else{this.bound(n);return}}if(n.swing){let t=n.swing;if(!t.hit&&n.t>=t.at){t.hit=!0;let e=t.n,i=r.reach*(e===3?1.35:e===2?1.15:1),a=[1,1.05,1.2,2.1][e];this.area({shape:e>=2?`circle`:`cone`,x:n.x+(e===3?Math.sin(n.yaw)*1.5:0),z:n.z+(e===3?Math.cos(n.yaw)*1.5:0),yaw:n.yaw,r:i+.4,arc:2.6,mul:a,kb:[3,3,5,13][e],up:e===3?7:0,e:r.elem,src:`p`}),this.emit(`swing`,{n:e,x:n.x,z:n.z,yaw:n.yaw,r:i+.4,e:r.elem})}if(n.t<t.d*.5&&(n.x+=Math.sin(n.yaw)*t.l*e,n.z+=Math.cos(n.yaw)*t.l*e),n.t>=t.d)n.swing=null,n.comboT=.45,n.st=`idle`;else if(n.sp=0,n.buf>0&&n.t>t.d*.72)n.swing=null,n.comboT=.45;else{this.bound(n);return}}if(n.comboT-=e,n.buf>0&&!this.z.safe){let e=n.comboT>0?n.combo:0;n.combo=(e+1)%4;let t=[.36,.36,.42,.58][e]/r.haste,i=this.aim(7),o=3.2;if(i){n.yaw=Math.atan2(i.x-n.x,i.z-n.z);let e=t4(i.x-n.x,i.z-n.z);o=e<1.8?.4:Math.min(15,(e-1.5)/(t*.5))}else a!==null&&(n.yaw=a);n.swing={n:e,d:t,at:t*.32,l:o,hit:!1},n.st=`swing`,n.t=0,n.buf=0,this.emit(`attack`,{n:e,d:t})}else{if(a!==null){let t=r.move*i*(this.z.safe?1.1:1);n.yaw+=e4(a-n.yaw)*Math.min(1,e*16),n.x+=Math.sin(a)*t*e,n.z+=Math.cos(a)*t*e,n.sp+=(t-n.sp)*Math.min(1,e*14),n.st=`run`}else n.sp*=Math.exp(-14*e),n.sp<.3&&(n.sp=0),n.st=`idle`;this.bound(n)}}}}bound(e,t=0){let n=this.z.R-1.5-t,r=t4(e.x,e.z);if(r>n&&(e.x*=n/r,e.z*=n/r),this.solids)for(let t of this.solids){let n=e.x-t[0],r=e.z-t[1],i=n*n+r*r,a=t[2]+.4;if(i<a*a&&i>1e-6){let o=a/Math.sqrt(i);e.x=t[0]+n*o,e.z=t[1]+r*o}}}stepAreas(e){for(let t=this.areas.length-1;t>=0;t--){let n=this.areas[t];if(!(n.delay>0&&(n.delay-=e,n.delay>0))){if(n.t+=e,n.follow&&(n.x=n.follow.x,n.z=n.follow.z),n.x+=n.vx*e,n.z+=n.vz*e,n.pull){for(let t of this.foes)if(t.st!==`dead`&&!t.boss&&!t.d.big){let r=n.x-t.x,i=n.z-t.z,a=t4(r,i);if(a<n.r*1.5&&a>.8){let o=n.pull*e*(t.elite?.4:1)/a;t.x+=r*o,t.z+=i*o}}}n.life>0?(n.next-=e,n.next<=0&&(n.next=n.tick,this.fire(n)),n.t>=n.life&&this.areas.splice(t,1)):(this.fire(n),this.areas.splice(t,1))}}}grid(){let e=this.cells??=new Map;e.clear();for(let t of this.foes){if(t.st===`dead`)continue;let n=(Math.floor(t.x/a4)+500)*1e3+Math.floor(t.z/a4)+500,r=e.get(n);r?r.push(t):e.set(n,[t])}}stepFoes(e){let t=this.P,n=this.foes,r=0,i=this.z.war;for(let e of n)e.st===`wind`&&r++;let a=5+Math.floor(this.lv/5);this.slot=(this.slot||0)+1;for(let o=n.length-1;o>=0;o--){let s=n[o];s.t+=e,s.flash=Math.max(0,s.flash-e*7);let c=Math.exp(-5.5*e);if(s.x+=s.kx*e,s.z+=s.kz*e,s.kx*=c,s.kz*=c,(s.y>0||s.vy>0)&&(s.vy-=21*e,s.y+=s.vy*e,s.y<=0&&(s.y=0,s.vy<-6&&s.st===`dead`&&this.emit(`thud`,{x:s.x,z:s.z}),s.vy=0,s.st===`air`&&(s.st=`down`,s.t=0))),s.st===`dead`){let e=s.boss?3.5:.9;s.t>e&&(s.fade=Math.min(1,(s.t-e)/.6)),s.fade>=1&&n.splice(o,1);continue}if(this.bound(s),s.burn>0){if(s.burn-=e,s.bt=(s.bt||0)-e,s.bt<=0&&(s.bt=.5,this.dot(s,s.burnD*.5,`fire`),s.st===`dead`))continue;s.burn<=0&&(s.burnD=0)}if(s.poison>0){if(s.poison-=e,s.pt=(s.pt||0)-e,s.pt<=0&&(s.pt=.6,this.dot(s,s.poisD*.6,`venom`),s.st===`dead`))continue;s.poison<=0&&(s.poisD=0)}if(s.frozen>0){s.frozen-=e,s.sp=0;continue}if(s.born>0){s.born-=e;continue}if(s.tg&&!(s.tg.hp>0)&&(s.tg=null),i&&!s.boss&&(s.id+this.slot)%40==0){let e=this.troops[Math.floor(this.g.rng()*this.troops.length)],n=t4(e.x-s.x,e.z-s.z);s.tg=e.hp>0&&n<11&&n<t4(t.x-s.x,t.z-s.z)?e:null,s.tg&&(s.aggro=!0)}let l=s.tg||t,u=l.x-s.x,d=l.z-s.z,f=t4(u,d)-(s.tg?s.tg.rad:0);if(s.st===`air`){s.sp=0;continue}if(s.st===`hit`){s.sp=0,s.t>.34&&(s.st=`chase`,s.t=0);continue}if(s.st===`down`){s.sp=0,s.t>.75&&(s.st=`chase`,s.t=0);continue}if(!s.aggro){if(s.sp=0,(f<12||s.camp?.woke)&&(s.aggro=!t.dead),!s.aggro){(s.id+this.slot)%90==0&&(s.yaw+=(this.g.rng()-.5)*1.5);continue}s.camp&&(s.camp.woke=!0),s.st=`chase`,s.cd=.5+this.g.rng()*1.4}if(t.dead&&!s.tg){s.sp=0,s.st=`chase`;continue}if(s.cd-=e,s.st===`wind`){if(s.sp=0,s.t>s.wt){if(f<s.d.r*s.s+.9){if(s.tg)s.tg.hp-=s.tg.troop?1:s.atk,this.emit(`wardhit`,{x:s.tg.x,z:s.tg.z,troop:s.tg.troop});else if(this.hurtP(s.atk,s.x,s.z,s.boss||s.d.big)&&this.g.hero.aff(`thorns`)&&(this.hurt(s,this.g.hero.aff(`thorns`),{kb:6,src:`gem`}),s.st===`dead`))continue}s.st=`rest`,s.t=0,this.emit(`foehit`,{id:s.id})}continue}if(s.st===`rest`){s.sp=0,s.t>.55&&(s.st=`chase`);continue}if(s.st===`act`){s.sp=0,s.dashT>0&&(s.dashT-=e,s.x+=s.ldx*e,s.z+=s.ldz*e),s.t>s.wt&&(s.st=`chase`,s.t=0);continue}let p=s.d.r*s.s*.85,m=0,h=0;if(s.yaw+=e4(Math.atan2(u,d)-s.yaw)*Math.min(1,e*9),s.boss&&s.cd<=0){this.bossMove(s,f);continue}if(f>45&&!s.boss&&!s.elite){s.aggro=!1,s.st=`idle`,s.camp&&(s.camp.woke=!1);continue}if(f>p)m=u/f,h=d/f;else if(s.cd<=0&&(r<a||s.boss||s.d.big||s.tg)){s.tg||r++,s.st=`wind`,s.t=0,s.wt=s.boss?.5:s.d.big?.75:.55,s.cd=(s.boss?1.1:2.1)+this.g.rng()*1.8,this.emit(`foeatk`,{id:s.id,wt:s.wt});continue}let g=Math.floor(s.x/a4),_=Math.floor(s.z/a4),v=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=this.cells.get((g+e+500)*1e3+_+t+500);if(n){for(let e of n)if(e!==s){let t=s.x-e.x,n=s.z-e.z,r=t*t+n*n,i=s.rad+e.rad+.28;if(r<i*i&&r>1e-5&&v<6){let e=Math.sqrt(r),a=(i-e)/i*2.2;m+=t/e*a,h+=n/e*a,v++}}}}let y=t4(m,h);if(y>.08){let t=s.d.sp*Math.min(1,y)*(f>14?1.25:1)*(s.boss?1:.92+s.id%7*.03);s.x+=m/y*t*e,s.z+=h/y*t*e,s.sp+=(t-s.sp)*Math.min(1,e*8)}else s.sp*=Math.exp(-10*e);s.st=`chase`}}dot(e,t,n){e.hp-=t,this.emit(`dot`,{x:e.x,y:1.1*e.s,z:e.z,dmg:Math.round(t),e:n}),e.hp<=0&&this.kill(e,this.P.x,this.P.z,2)}foeArea(e,t,n=!0){this.area({team:`f`,src:`f`,dmg:e.atk*(t.mul||1),heavy:!0,...t}),n&&this.emit(`warn`,{x:t.x,z:t.z,r:t.r,shape:t.shape||`circle`,yaw:t.yaw||0,arc:t.arc,len:t.len,t:t.delay})}bossMove(e,t){let n=this.P,r=this.g.rng,i=e.hp<e.max*.5,a=e.d.moves[Math.floor(r()*e.d.moves.length)];e.st=`act`,e.t=0,e.dashT=0,e.cd=(i?1.6:2.6)+r()*1.2;let o=Math.atan2(n.x-e.x,n.z-e.z);if(e.yaw=o,this.emit(`bossmove`,{id:e.id,mv:a,e:e.d.e}),a===`fan`){e.wt=1.2;for(let t=0;t<(i?3:2);t++){let n=o+(t-(i?1:.5))*.9;this.foeArea(e,{shape:`cone`,x:e.x,z:e.z,yaw:n,r:9,arc:.8,delay:.85+t*.18,mul:1.2}),this.emit(`fx`,{fx:`palm`,x:e.x,z:e.z,yaw:n,r:9,e:e.d.e,delay:.85+t*.18,foe:1})}}else if(a===`leap`){e.wt=1.1;let t=n.x,r=n.z;e.dashT=0,this.pending.push({t:.6,f:()=>{if(e.st===`dead`)return;e.dashT=.25;let n=Math.max(0,t4(t-e.x,r-e.z)-1.2),i=Math.atan2(t-e.x,r-e.z);e.ldx=Math.sin(i)*n/.25,e.ldz=Math.cos(i)*n/.25}}),this.foeArea(e,{x:t,z:r,r:4.6,delay:.88,mul:1.5}),this.emit(`fx`,{fx:`burst`,x:t,z:r,r:5,e:e.d.e,delay:.88,foe:1})}else if(a===`orbs`){e.wt=1;let t=i?14:10;for(let n=0;n<t;n++){let r=o+n/t*E2,i=Math.sin(r),a=Math.cos(r);this.area({team:`f`,src:`f`,dmg:e.atk*.8,heavy:!1,x:e.x+i,z:e.z+a,r:.65,life:2.6,tick:.01,vx:i*8,vz:a*8,delay:.5,hit:new Set}),this.emit(`fx`,{fx:`orb`,x:e.x+i,z:e.z+a,vx:i*8,vz:a*8,r:.6,e:e.d.e,life:2.6,delay:.5,foe:1})}}else if(a===`graves`){e.wt=.9;for(let t=0;t<(i?9:6);t++){let i=r()*E2,a=t?r()*8:0,o=n.x+Math.sin(i)*a,s=n.z+Math.cos(i)*a;this.foeArea(e,{x:o,z:s,r:2.5,delay:.9+t*.12,mul:1.1}),this.emit(`fx`,{fx:`pillar`,x:o,z:s,r:2,e:e.d.e,delay:.9+t*.12,foe:1})}}else if(a===`beam`){e.wt=1.5;for(let t=0;t<(i?3:1);t++){let n=o+(t===1?.5:t===2?-.5:0);this.foeArea(e,{shape:`line`,x:e.x,z:e.z,yaw:n,r:1.3,len:26,delay:1,mul:1.6}),this.emit(`fx`,{fx:`beam`,x:e.x,z:e.z,yaw:n,len:26,r:1.3,e:e.d.e,delay:1,foe:1})}}else{e.wt=1;for(let t=0;t<12&&this.foes.length<this.max+20;t++){let t=r()*E2;this.spawn(this.kind(),e.x+Math.sin(t)*5,e.z+Math.cos(t)*5,{aggro:!0})}this.emit(`raid`,{small:1})}}stepFriends(e){let t=this.P,n=this.g.rng;for(let r of this.friends){r.cd-=e,r.sk-=e,r.t+=e;let i=[-3,3,0][r.i],a=r.pet?2.6:.6,o=t.x+i*Math.cos(t.yaw)-Math.sin(t.yaw)*a,s=t.z-i*Math.sin(t.yaw)-Math.cos(t.yaw)*a,c=o,l=s,u=null;if(t4(r.x-t.x,r.z-t.z)>26&&(r.x=o,r.z=s),r.act>0){r.act-=e,r.sp=0;continue}let d=13;for(let e of this.foes)if(e.st!==`dead`&&e.aggro){let n=t4(e.x-r.x,e.z-r.z),i=t4(e.x-t.x,e.z-t.z);n<d&&i<15&&(d=n,u=e)}if(u){let e=d,t=r.pet?3:r.d.r;if(r.sk<=0&&e<10){r.sk=(r.pet?11:9)-(r.d.star-3),r.act=.7,r.yaw=Math.atan2(u.x-r.x,u.z-r.z);let e=m1[r.d.sk];this.emit(`ally`,{id:r.id,clip:r.pet?`attack`:e.clip,x:r.x,z:r.z,yaw:r.yaw,e:r.d.c,skill:e.n,pet:r.pet}),this.perform({...e,c:r.d.c},r,e.mul*r.m*.75,.9,`a`);continue}if(e<t+u.rad){if(r.yaw=Math.atan2(u.x-r.x,u.z-r.z),r.cd<=0){let e=r.d.ranged;r.cd=e?1.4:r.pet?1.1:.8,r.act=.45;let t=r.pet?`attack`:r.d.clip[Math.floor(n()*r.d.clip.length)];this.emit(`ally`,{id:r.id,clip:t,x:r.x,z:r.z,yaw:r.yaw,e:r.d.c,pet:r.pet}),e?(this.area({x:u.x,z:u.z,r:2.6,mul:+r.m,kb:5,up:4,e:r.d.c,delay:.35,src:`a`}),this.emit(`fx`,{fx:`pillar`,x:u.x,z:u.z,r:1.8,e:r.d.c,delay:.35})):(this.area({shape:`cone`,x:r.x,z:r.z,yaw:r.yaw,r:3.4,arc:2.8,mul:.75*r.m,kb:4,e:r.d.c,delay:.18,src:`a`}),this.emit(`fx`,{fx:`slash`,x:r.x,z:r.z,yaw:r.yaw,r:3.4,arc:2.6,e:r.d.c,delay:.16,tilt:n()-.5}))}r.sp=0;continue}c=u.x,l=u.z}let f=c-r.x,p=l-r.z,m=t4(f,p);if(m>+!u){let t=Math.min((r.d.sp||7.6)*(m>8?1.5:1),m*4);r.x+=f/m*t*e,r.z+=p/m*t*e,r.yaw+=e4(Math.atan2(f,p)-r.yaw)*Math.min(1,e*10),r.sp=t}else r.sp=0;this.bound(r)}}stepDrops(e){let t=this.P,n=this.g.hero,r=this.g.auto.pick;for(let i=this.drops.length-1;i>=0;i--){let a=this.drops[i];a.t+=e;let o=t4(t.x-a.x,t.z-a.z);if(a.t>.7&&(r||o<3)&&!t.dead){a.v=Math.min(34,(a.v||7)+30*e);let n=Math.min(o,a.v*e);o>.001&&(a.x+=(t.x-a.x)/o*n,a.z+=(t.z-a.z)/o*n)}a.t>.7&&o<1&&!t.dead?(this.drops.splice(i,1),this.grab(a,n)):!r&&a.t>60&&this.drops.splice(i,1)}}grab(e,t){e.kind===`rice`?(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.12),this.emit(`rice`,{})):e.kind===`gem`?(S0(t,e.gem),this.emit(`got`,{t:x0(e.gem),gem:e.gem})):e.kind===`stone`?(t.stones+=e.n,this.emit(`got`,{t:`강화석 ${e.n}개`})):e.kind===`gold`?(t.gold+=e.n,this.emit(`got`,{t:`엽전 ${e.n.toLocaleString()}냥`})):this.emit(`loot`,{item:e.item,how:t.loot(e.item)})}respawn(){let e=this.P,t=this.g.q;for(let n of this.camps){if(n.alive>0)continue;let r=t4(n.x-e.x,n.z-e.z);this.t>n.back&&(r>17||t.t===`kill`&&this.t>n.back+6)&&!this.boss&&!(this.ward&&this.foes.length>60)&&(n.woke=!1,this.fill(n))}}revive(){let e=this.g.hero,t=this.P;t.dead=!1,t.st=`idle`,e.hp=e.maxHp,e.mp=e.maxMp,t.inv=2,e.gold-=Math.min(500,Math.ceil(e.gold*.1))}};Object.assign(s4.prototype,x2,T2);var c4=Math.hypot;function l4(e,t={}){let n=e.P,r=e.g,i=r.hero,a=t.set||r.auto,o={mx:0,mz:0},s=(e,t,r=0)=>{let i=e-n.x,a=t-n.z,s=c4(i,a);return s>r&&(o.mx=i/s,o.mz=a/s),s},c=e.areas.find(t=>t.team===`f`&&t.delay>0&&t.delay<.45&&e.inside(t,n.x,n.z,.5));if(c&&n.dcd<=0&&(t.skill??.7)>r.rng()){o.dash=!0;let e=Math.atan2(n.x-c.x,n.z-c.z)+(c.shape===`circle`?0:1.5);return o.mx=Math.sin(e),o.mz=Math.cos(e),o}let l=r.q,u=a.story&&l.zone===e.id,d=0,f=null,p=60;for(let t of e.foes)if(t.st!==`dead`){let r=c4(t.x-n.x,t.z-n.z);r<8&&d++;let i=r-(t.boss?6:0)-(u&&e.ward&&t.tg===e.ward?5:0);i<p&&(p=i,f=t)}i.hp<i.maxHp*a.potion&&(o.potion=!0);let m=e=>e.reduce((e,t)=>!e||c4(t.x-n.x,t.z-n.z)<c4(e.x-n.x,e.z-n.z)?t:e,null);if(u){if(l.t===`fate`&&p>5){let t=m(e.fates.filter(e=>!e.open));if(t)return s(t.x,t.z,1.5)<2.4&&(o.use=!0),o}if(l.t===`gather`&&d<9){let t=m(e.items);if(t)return s(t.x,t.z),d&&(o.atk=!1),u4(e,o,d,null,a)}if((l.t===`hunt`||l.t===`flags`)&&e.marks.length){let t=m(e.marks);if(c4(t.x-n.x,t.z-n.z)>9&&p>3)return s(t.x,t.z),u4(e,o,d,f,a);c4(t.x-n.x,t.z-n.z)<=9&&(f=t)}if(e.ward){let t=c4(e.ward.x-n.x,e.ward.z-n.z);if(t>11||!f||p>14)return t>3&&s(e.ward.x,e.ward.z),u4(e,o,d,null,a)}}return f&&s(f.x,f.z,i.reach*.7)<i.reach+1.2&&(o.atk=!0),u4(e,o,d,f,a)}function u4(e,t,n,r,i){let a=e.P,o=e.g,s=o.hero;if(n>5||r&&(r.boss||r.named)&&c4(r.x-a.x,r.z-a.z)<9){let e=e=>e&&s.skills[e]&&!i.off.includes(e)&&!(a.cd[e]>0);for(let n=s.slots.length-1;n>=0;n--)if(e(s.slots[n])&&s.mp>52-n*2){t.skill=n;break}i.pour&&o.bowl.full&&(t.pour=!0),i.burst&&a.gauge>=100&&(t.burst=!0)}return t}var d4=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),f4=class{constructor(){this.clear()}clear(){this.to=this.foe=this.goal=null,this.stuck=0,this.hunt=!1}get active(){return!!(this.to||this.foe||this.goal)}pick(e,t,n=1.6){let r=null,i=1e9;for(let a of e.foes){if(a.st===`dead`)continue;let e=d4(a,t)-a.rad;e<n&&e<i&&(i=e,r=a)}return r}spot(e,t,n){return[...e.z.safe?Object.entries(c0).map(([e,t])=>({t:`npc`,id:e,x:t.x,z:t.z})):[],...e.fates.filter(e=>!e.open).map(e=>({t:`fate`,f:e,x:e.x,z:e.z})),{t:`portal`,...e.portal}].filter(e=>d4(e,t)<n).sort((e,n)=>d4(e,t)-d4(n,t))[0]??null}press(e,t){return this.clear(),(this.foe=this.pick(e,t))?(this.hunt=!0,`foe`):(this.goal=this.spot(e,t,1.7),this.goal?`goal`:(this.to={x:t.x,z:t.z},`move`))}drag(e,t){if(this.goal||this.foe&&this.foe.st!==`dead`)return;let n=this.pick(e,t,this.hunt?5:1.2);n?(this.hunt=!0,this.foe=n,this.to=null):(this.foe=null,this.to={x:t.x,z:t.z})}input(e,t){let n=e.P,r={mx:0,mz:0};this.foe&&(this.foe.st===`dead`||!e.foes.includes(this.foe))&&(this.foe=null);let i=this.foe||this.goal||this.to;if(!i)return r;let a=d4(i,n);if(this.foe){if(a-this.foe.rad<e.g.hero.reach+.6)return r.atk=!0,this.stuck=0,r}else if(this.goal){let t=e.near();if(t&&t.t===this.goal.t&&t.id===this.goal.id&&t.f===this.goal.f)return r.use=t,this.clear(),r}else if(a<.35)return this.clear(),r;r.mx=(i.x-n.x)/a,r.mz=(i.z-n.z)/a,!this.foe&&a<1&&(r.mx*=Math.max(.35,a),r.mz*=Math.max(.35,a));let o=this.last??n;return(n.st===`run`||n.st===`idle`)&&Math.hypot(n.x-o.x,n.z-o.z)<t*.8?(this.stuck+=t)>.7&&this.clear():this.stuck=0,this.last={x:n.x,z:n.z},r}},p4=`dongnyang-musou`,m4=()=>[...o1,...o1.map(e=>e+`:m`)],h4=class{constructor(e){this.s=e;let t=this.old();if(t&&!this.get(t.id)){let n=e.get(p4+`-last`);this.put(t.id,t.raw),n&&(e.set(p4+`-last`,n),this.on=null)}}old(){let e=this.s.get(p4);if(!e)return null;try{let t=JSON.parse(e),n=t.v===1?`gaebang`:ly(t.sect,t.man);return a1[uy(n).sect]?{id:n,raw:e}:null}catch{return null}}key(e){return`${p4}:${e}`}get(e){return this.s.get(this.key(e))}put(e,t){this.s.set(this.key(e),t),this.on!==e&&(this.on=e,this.s.set(p4+`-last`,e))}del(e){this.s.del(this.key(e))}get last(){let e=this.s.get(p4+`-last`);return e&&this.get(e)?e:m4().find(e=>this.get(e))??null}list(){let e=this.last;return m4().filter(e=>this.info(e)).sort((t,n)=>(n===e)-(t===e)).map(e=>({id:e,...this.info(e)}))}fresh(e){let t=this.get(e);t&&this.s.set(this.key(e)+`~`,t)}lost(){let e=this.old(),t=m4().map(e=>({id:e,raw:this.s.get(this.key(e)+`~`)})).filter(e=>e.raw);return e&&t.push(e),t.map(e=>({...e,...this.info(e.id,e.raw)})).filter(e=>{let t=this.info(e.id);return e.lv&&(!t||e.quest>t.quest||e.quest===t.quest&&e.lv>t.lv)})}restore({id:e,raw:t}){this.fresh(e),this.put(e,t)}info(e,t=this.get(e)){try{let n=JSON.parse(t);if(!n)return null;let{sect:r,man:i}=uy(e),a=my(r,i),o=a[Math.min(n.quest||0,a.length-1)];return{quest:n.quest||0,lv:n.hero?.lv??1,act:o.act+1,title:o.title,done:o.t===`free`,pct:Math.floor((n.quest||0)/(a.length-1)*100)}}catch{return null}}},g4={Float32Array,Int8Array,Uint8Array,Uint16Array},_4={value:0};function v4(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r={};for(let[i,[a,o,s]]of Object.entries(n.a)){let n=g4[s];r[i]=new n(e.slice(4+t+a,4+t+a+o*n.BYTES_PER_ELEMENT))}return{head:n,a:r}}var y4=class{constructor({head:e,a:t}){this.nb=e.bones.length,this.bones=e.bones,this.clips=e.clips,this.frames=e.frames,this.data=t.anim;let n=this.nb*3,i=this.tex=new hs(t.anim,n,this.frames,w,g);i.minFilter=i.magFilter=r,i.generateMipmaps=!1,i.needsUpdate=!0}bone(e,t,n,r,i){let a=this.data,o=Ca.fromHalfFloat,s=(n*this.nb+t)*12,c=(r*this.nb+t)*12,l=e.elements;for(let e=0;e<3;e++)for(let t=0;t<4;t++){let n=e*4+t,r=o(a[s+n]);l[e+t*4]=r+(o(a[c+n])-r)*i}return l[3]=l[7]=l[11]=0,l[15]=1,e}},b4=class e{constructor(e){this.anim=e,this.clip=null,this.t=0,this.speed=1,this.prev=null,this.pt=0,this.blend=1,this.bs=8,this.o=new Float32Array(8)}play(e,{speed:t=1,restart:n=!1,fade:r=.12,at:i=0}={}){let a=this.anim.clips[e];return!a||(this.speed=t,this.clip===a&&!n)||(this.prev=this.clip,this.pt=this.t,this.clip=a,this.name=e,this.t=i,this.blend=this.prev&&r>0?0:1,this.bs=1/Math.max(.01,r)),this}get done(){return!this.clip.loop&&this.t>=this.clip.d}update(e){this.t+=e*this.speed,this.blend<1&&(this.blend=Math.min(1,this.blend+e*this.bs))}static fr(e,t,n,r){let i=e.n;if(i<=1){n[r]=n[r+1]=e.f,n[r+2]=0;return}let a=e.loop?(t/e.d%1+1)%1*i:Math.min(1,Math.max(0,t/e.d))*(i-1),o=Math.min(i-1,a|0);n[r]=e.f+o,n[r+1]=e.f+(e.loop?(o+1)%i:Math.min(i-1,o+1)),n[r+2]=a-o}sample(){let t=this.o;return e.fr(this.clip,this.t,t,0),t[3]=this.blend,this.prev&&this.blend<1?e.fr(this.prev,this.pt,t,4):(t[4]=t[0],t[5]=t[1],t[6]=t[2]),t}},x4=`
attribute vec4 aSkin; attribute vec4 aW; attribute vec4 aCol;
attribute vec4 iPos; attribute vec4 iA; attribute vec4 iB; attribute vec4 iFx; attribute vec4 iTint;
uniform sampler2D uBones; uniform float uTime; varying vec4 vC; varying vec4 vFx; varying vec3 vTint; varying vec3 vWN; varying vec3 vWP2; varying float vH;
mat4 rowm(int b, int f){ vec4 a=texelFetch(uBones,ivec2(b*3,f),0),c=texelFetch(uBones,ivec2(b*3+1,f),0),d=texelFetch(uBones,ivec2(b*3+2,f),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 boneAt(float bf){ int b=int(bf+.5); mat4 m=rowm(b,int(iA.x+.5))*(1.-iA.z)+rowm(b,int(iA.y+.5))*iA.z; if(iA.w<.999){ mat4 q=rowm(b,int(iB.x+.5))*(1.-iB.z)+rowm(b,int(iB.y+.5))*iB.z; m=q*(1.-iA.w)+m*iA.w; } return m; }
mat4 skinM(){ mat4 m=boneAt(aSkin.x)*aW.x; if(aW.y>.01) m+=boneAt(aSkin.y)*aW.y; if(aW.z>.01) m+=boneAt(aSkin.z)*aW.z; if(aW.w>.01) m+=boneAt(aSkin.w)*aW.w; return m; }
mat3 instR(){ float c=cos(iPos.w),s=sin(iPos.w); float cp=cos(iB.w),sp=sin(iB.w); return mat3(c,0.,-s, 0.,1.,0., s,0.,c)*mat3(1.,0.,0., 0.,cp,sp, 0.,-sp,cp); }
`,S4=`
  mat4 sk=skinM(); mat3 R=instR(); vec3 lp=(sk*vec4(position,1.)).xyz; float fl=aCol.a;
  vec3 transformed=R*(lp*iFx.x)+iPos.xyz;
  if(fl>.01){ float ph=iPos.x*1.7+iPos.z*2.3; float sp2=iFx.w; vec3 back=-(R*vec3(0.,0.,1.)); transformed+=(back*(sp2*.055)+vec3(0.,sp2*.012,0.))*fl*fl*iFx.x*1.6; transformed+=vec3(sin(uTime*2.3+ph+lp.y*4.),0.,cos(uTime*1.9+ph+lp.y*3.))*fl*(.022+sp2*.006)*iFx.x; }
`;function C4(e,{depth:t=!1}={}){let n=t?new _l({depthPacking:R}):new gl;return n.onBeforeCompile=n=>{n.uniforms.uBones={value:e},n.uniforms.uTime=_4,n.vertexShader=x4+n.vertexShader,t?n.vertexShader=n.vertexShader.replace(`#include <begin_vertex>`,S4):(n.vertexShader=n.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=instR()*(mat3(skinM())*normal);`).replace(`#include <begin_vertex>`,S4+`vC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vFx=iFx; vTint=iTint.rgb; vWN=objectNormal; vWP2=transformed; vH=lp.y;`),n.fragmentShader=`varying vec4 vC; varying vec4 vFx; varying vec3 vTint; varying vec3 vWN; varying vec3 vWP2; varying float vH;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`+n.fragmentShader.replace(`#include <color_fragment>`,`if(vFx.z>.001 && h21(floor(gl_FragCoord.xy*.5))<vFx.z) discard; diffuseColor.rgb=vC.rgb*vTint;`).replace(`#include <opaque_fragment>`,`vec3 V2=normalize(cameraPosition-vWP2); float rim=pow(1.-clamp(dot(normalize(vWN),V2),0.,1.),3.); outgoingLight+=diffuseColor.rgb*.16; outgoingLight+=rim*vec3(.55,.62,.75)*(.25+.35*diffuseColor.rgb); outgoingLight=mix(outgoingLight,vec3(1.6,1.45,1.2),clamp(vFx.y,0.,1.)*.75);
#include <opaque_fragment>`))},n.customProgramCacheKey=()=>`crowd`+t,n}var w4=(e,t)=>{let n=new gs(new Float32Array(e*t),t);return n.setUsage(_t),n},T4=class{constructor(e,t,n){this.max=n,this.anim=t;let r=this.geo=new td;r.index=e.index;for(let t in e.attributes)r.setAttribute(t,e.attributes[t]);this.P=w4(n,4),this.A=w4(n,4),this.B=w4(n,4),this.F=w4(n,4),this.T=w4(n,4),r.setAttribute(`iPos`,this.P),r.setAttribute(`iA`,this.A),r.setAttribute(`iB`,this.B),r.setAttribute(`iFx`,this.F),r.setAttribute(`iTint`,this.T),r.instanceCount=0,this.mesh=new fs(r,C4(t.tex)),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.customDepthMaterial=C4(t.tex,{depth:!0}),this.n=0}begin(){this.n=0}add(e,t,n,r,i,a=1,o=0,s=0,c=0,l=E4,u=0){let d=this.n;if(d>=this.max)return;this.n++;let f=i.sample(),p=d*4;this.P.array[p]=e,this.P.array[p+1]=t,this.P.array[p+2]=n,this.P.array[p+3]=r,this.A.array.set(f.subarray(0,4),p),this.B.array.set(f.subarray(4,7),p),this.B.array[p+3]=u,this.F.array[p]=a,this.F.array[p+1]=o,this.F.array[p+2]=s,this.F.array[p+3]=c,this.T.array[p]=l[0],this.T.array[p+1]=l[1],this.T.array[p+2]=l[2]}end(){this.geo.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.P,this.A,this.B,this.F,this.T])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}dispose(){this.geo.dispose(),this.mesh.material.dispose(),this.mesh.customDepthMaterial.dispose()}},E4=[1,1,1];function e3(e){let t=new ho;return t.setIndex(new eo(e.idx,1)),t.setAttribute(`position`,new eo(e.pos,3)),t.setAttribute(`normal`,new eo(e.nor,4,!0)),t.setAttribute(`aCol`,new eo(e.col,4,!0)),t.setAttribute(`aSkin`,new eo(e.si,4)),t.setAttribute(`aW`,new eo(e.sw,4,!0)),t}var t3=new G,n3=class{constructor(){this.p=[],this.c=[],this.i=[],this.m=new sr,this.st=[]}push(e=0,t=0,n=0,r=0,i=1,a=0,o=0){return this.st.push(this.m.clone()),this.m.multiply(new sr().compose(new U(e,t,n),new fn().setFromEuler(new _r(a,r,o)),new U(i,i,i))),this}pop(){return this.m=this.st.pop(),this}geo(e,t,n=0){let r=this.p.length/3,i=e.attributes.position,a=new U;t3.set(t);for(let e=0;e<i.count;e++){a.fromBufferAttribute(i,e).applyMatrix4(this.m),this.p.push(a.x,a.y,a.z);let t=1+Math.sin(e*12.9+i.count)*.5*n;this.c.push(t3.r*t,t3.g*t,t3.b*t)}let o=e.index;if(o)for(let e=0;e<o.count;e++)this.i.push(r+o.getX(e));else for(let e=0;e<i.count;e++)this.i.push(r+e);return this}box(e,t,n,r,i,a,o,s=0){return this.push(e,t,n,s).geo(new mc(r,i,a),o).pop()}cyl(e,t,n,r,i,a,o,s=10){return this.push(e,t,n).geo(new gc(i,r,a,s),o).pop()}ball(e,t,n,r,i,a=1){let o=new il(r,12,8);return o.scale(1,a,1),this.push(e,t,n).geo(o,i).pop()}lathe(e,t,n,r,i,a=16){return this.push(e,t,n).geo(new tl(r.map(([e,t])=>new H(e,t)),a),i).pop()}roof(e,t,n,r,i,a,o=.5){for(let s of[1,-1]){let c=[],l=[];for(let i=0;i<=12;i++)for(let a=0;a<=6;a++){let l=i/12*2-1,u=a/6,d=1-.13*(1-u);c.push(l*t/2*d,e+r*(1-u)**1.55+o*Math.abs(l)**3*u,s*u*n/2*(1+.06*Math.abs(l)**3))}for(let e=0;e<12;e++)for(let t=0;t<6;t++){let n=e*7+t,r=n+6+1;s>0?l.push(n,n+1,r,r,n+1,r+1):l.push(n,r,n+1,r,r+1,n+1)}let u=new ho;u.setAttribute(`position`,new K(c,3)),u.setIndex(l),this.geo(u,i,.1);let d=u.clone();d.translate(0,-.13,0);let f=d.index.array;for(let e=0;e<f.length;e+=3){let t=f[e];f[e]=f[e+1],f[e+1]=t}this.geo(d,5913128);for(let i=1;i<14;i++){let c=i/14*2-1;for(let i=0;i<4;i++){let l=i/4,u=(i+1)/4,d=i=>new U(c*t/2*(1-.13*(1-i)),e+r*(1-i)**1.55+o*Math.abs(c)**3*i+.05,s*i*n/2*(1+.06*Math.abs(c)**3)),f=d(l),p=d(u),m=f.distanceTo(p),h=f.clone().add(p).multiplyScalar(.5);this.push(h.x,h.y,h.z,0,1,Math.atan2(-(p.y-f.y),(p.z-f.z)*1)).geo(new mc(.09,.07,m),a).pop()}}}this.box(0,e+r+.08,0,t*.88,.26,.3,a);for(let n of[1,-1])this.box(n*t*.44,e+r+.22,0,.22,.42,.34,a);return this}hanok(e=7,t=5.4,{wall:n=0xe9dfc9,wood:r=7159592,tile:i=4937056,ridge:a=3818060,h:o=2.6,sign:s,door:c=0xf3ead2}={}){this.box(0,.22,0,e+.9,.44,t+.9,0x9a948a),this.box(0,o/2+.44,0,e-.4,o,t-.4,n);let l=Math.round(e/2.2);for(let n=0;n<=l;n++)for(let i of[1,-1])this.cyl(-e/2+n*e/l,o/2+.44,i*t/2,.15,.14,o,r,8);for(let n of[1,-1])this.box(0,o+.38,n*t/2,e+.3,.24,.2,r),this.box(0,.62,n*t/2,e,.14,.12,r);for(let n of[1,-1])this.box(n*e/2,o+.38,0,.2,.24,t+.3,r);let u=e/l;for(let n=0;n<l;n++){let i=-e/2+(n+.5)*u;this.box(i,1.55,t/2-.17,u*.72,1.7,.06,c);for(let e=-2;e<=2;e++)this.box(i+e*u*.14,1.55,t/2-.13,.04,1.7,.04,r);for(let e=0;e<4;e++)this.box(i,.85+e*.46,t/2-.13,u*.72,.04,.04,r)}return this.roof(o+.48,e+2.3,t+2.4,1.7,i,a),s&&this.box(0,o+.2,t/2+.18,1.6,.5,.08,s),this}choga(e=5,t=4){this.box(0,.15,0,e+.5,.3,t+.5,9406330),this.box(0,1.25,0,e-.3,2,t-.3,0xcbb48c);for(let n of[-1,1])for(let r of[-1,1])this.cyl(n*e/2,1.25,r*t/2,.12,.11,2.1,6965808,7);this.box(0,1.1,t/2-.13,1.1,1.6,.06,0xefe4c6);let n=new il(1,16,7,0,6.2832,0,Math.PI/2);n.scale(e/2+.9,1.5,t/2+.9),this.push(0,2.15,0).geo(n,0xc9a765,.16).pop();for(let n=-2;n<=2;n++){let r=new al(1,.03,4,14,Math.PI);r.scale(1,1,1),this.push(n*e/6,2.17,0,Math.PI/2).push(0,0,0).geo(r.scale(t/2+.88,1.5*Math.sqrt(1-(n*e/6/(e/2+.9))**2),1),9401152).pop().pop()}return this}gate(e=6,t=4.4,n=9187108,r=4608090){for(let r of[1,-1])this.cyl(r*e/2,t/2,0,.26,.23,t,n),this.cyl(r*e/2,.25,0,.4,.36,.5,9078140);return this.box(0,t-.3,0,e+1,.34,.34,n),this.box(0,t-1,0,e,.24,.24,n),this.box(0,t-.65,0,1.9,.62,.14,2827810),this.box(0,t-.65,.08,1.6,.42,.04,0xd9b04a),this.roof(t,e+2.6,2.6,1,r,3423301,.55),this}lantern(e=2.3){return this.cyl(0,e/2,0,.06,.05,e,4861730,6),this.box(.24,e,0,.55,.06,.06,4861730),this.lathe(.45,e-.62,0,[[.02,0],[.15,.05],[.22,.24],[.15,.44],[.02,.49]],0xff5a35,10),this.box(.45,e-.72,0,.03,.2,.03,0xe0b040),this}stoneLamp(){return this.lathe(0,0,0,[[.42,0],[.42,.18],[.16,.3],[.14,1.1],[.36,1.25],[.36,1.35]],9277836,8),this.box(0,1.6,0,.42,.42,.42,0xffc46a),this.lathe(0,1.82,0,[[.58,0],[.5,.08],[.12,.38],[.08,.52],[0,.56]],8225148,8),this}pagoda(e=5){let t=0;this.box(0,.25,0,2.2,.5,2.2,9409422),t=.5;for(let n=0;n<e;n++){let e=1.5*(1-n*.13);this.box(0,t+.4*e,0,e,.8*e,e,0xa7aaa2),t+=.8*e,this.box(0,t+.08,0,e*1.55,.16,e*1.55,8817284),this.box(0,t+.2,0,e*1.25,.1,e*1.25,9935764),t+=.25}return this.lathe(0,t,0,[[.2,0],[.06,.3],[.14,.4],[0,.9]],0xc9a24a,8),this}jangseung(e){let t=e?9062954:6967864;this.cyl(0,1.3,0,.27,.23,2.6,t,9),this.lathe(0,2.55,0,[[.36,0],[.34,.1],[.2,.16],[.18,.42],[0,.44]],2893346,9);for(let e of[1,-1])this.ball(e*.1,2.12,.22,.085,0xf5ead0),this.ball(e*.1,2.12,.3,.035,1709330);return this.ball(0,1.95,.26,.08,t),this.box(0,1.74,.23,.3,.12,.06,0xf5ead0),this.box(0,1,.25,.24,1,.04,0xe8d9b0),this}grave(){let e=new il(1.25,12,6,0,6.2832,0,Math.PI/2);return e.scale(1,.8,1),this.geo(e,6122312,.25),this.box(0,.6,1.5,.7,1.2,.18,9080200),this.box(0,.08,1.6,1.1,.16,.6,8027512),this}crystal(e=6746367){for(let[t,n,r,i,a]of[[0,0,3.4,.45,.1],[.6,.2,2.1,.3,-.4],[-.55,.1,1.7,.28,.45],[.1,-.5,1.3,.24,.1]])this.push(t,0,n,t*3,1,a*.4,-a).geo(new tl([[i*.7,0],[i,r*.65],[0,r]].map(e=>new H(...e)),6),e,.3).pop();return this}car(e=0xc23a3a){this.box(0,.62,0,1.8,.55,4.1,e),this.box(0,1.1,-.2,1.55,.55,2.1,2240572),this.box(0,1.4,-.2,1.45,.08,1.8,e);for(let e of[-.85,.85])for(let t of[-1.3,1.3])this.push(e,.34,t,0,1,0,Math.PI/2).geo(new gc(.34,.34,.24,10),1710620).pop();return this.box(.6,.7,2.06,.35,.16,.05,0xfff2c0),this.box(-.6,.7,2.06,.35,.16,.05,0xfff2c0),this}signal(){return this.cyl(0,2.2,0,.1,.08,4.4,5922920,8),this.box(.9,4.2,0,1.8,.1,.1,5922920),this.box(1.7,3.8,0,.36,1,.3,2237994),[0xff4a3a,0xffc83a,4915066].forEach((e,t)=>this.ball(1.7,4.12-t*.32,.16,.11,e)),this}tent(e=8010284){let t=new _c(2.3,2.7,8,1,!0);return this.push(0,1.35,0).geo(t,e,.12).pop(),this.cyl(0,1.6,0,.06,.06,3.2,4863012,6),this.push(0,.85,1.72,0,1,-.7).geo(new mc(1,1.6,.06),2890262).pop(),this}flag(e=1841696,t=0xb02a24){return this.cyl(0,2.4,0,.06,.05,4.8,4863012,6),this.box(.62,3.7,0,1.2,1.7,.04,e),this.box(.62,3.75,0,.6,.6,.06,t,0),this}palisade(e=4){for(let t=0;t<e/.42;t++)this.push(-e/2+t*.42,0,0,0,1,0,Math.sin(t*7)*.03).geo(new tl([[.2,0],[.19,2.2+Math.sin(t*3.1)*.2],[0,2.7+Math.sin(t*3.1)*.2]].map(e=>new H(...e)),6),t%2?6966322:6045737).pop();return this}bamboo(e){for(let t=0;t<6;t++){let n=t*2.4,r=t?.35+e()*.7:0,i=Math.sin(n)*r,a=Math.cos(n)*r,o=7+e()*4,s=(e()-.5)*.14,c=(e()-.5)*.14,l=[6265404,7515464,5212730][t%3];this.push(i,0,a,0,1,s,c),this.cyl(0,o/2,0,.1,.05,o,l,6);for(let e=.9;e<o;e+=1.15)this.cyl(0,e,0,.115-e*.004,.115-e*.004,.07,4155948,6);for(let t=0;t<11;t++){let t=o*(.42+.58*e()),n=e()*6.28,r=.7+e()*.9;this.push(Math.sin(n)*r*.4,t,Math.cos(n)*r*.4,n,1,.35+e()*.6).geo(new _c(.17,r*1.5,3).rotateX(Math.PI/2).scale(1,.18,1),e()<.5?8173642:6068798).pop()}this.pop()}return this}ship(){let e=3810328;for(let e=0;e<9;e++){let t=-4+e,n=2.5*Math.sin((e+1.2)/10.4*Math.PI)**.55;for(let r of[1,-1])this.push(r*n*.62,1,t,0,1,0,r*-.42).geo(new mc(.16,2.3,1.02),e%2?5913126:6767664).pop();this.box(0,1.75,t,n*1.55,.12,1,8017464)}this.box(0,.25,0,.5,.5,9.4,e),this.cyl(0,4.6,.2,.17,.1,6.4,e,7),this.box(0,6.3,.2,4.4,.12,.12,e);let t=new nl(3.8,3.4,6,6),n=t.attributes.position;for(let e=0;e<n.count;e++)n.setZ(e,Math.sin((n.getX(e)+2)*.8)*.5);return this.push(0,4.6,.45).geo(t,2763312,.25).pop(),this.push(0,4.6,.43,Math.PI).geo(t.clone(),2763312,.25).pop(),this.ball(0,4.8,.98,.42,0xe8e0cc),this.box(0,2.6,-3.5,2.3,1.5,1.6,6964528),this.roof(3.3,3.2,2.6,.7,3814464,2761772,.3),this}statue(e=0xa8896a){return this.box(0,.25,0,1.3,.5,1.3,7235164),this.lathe(0,.5,0,[[.5,0],[.42,.4],[.34,1.1],[.42,1.6],[.36,1.95],[.14,2.1]],e,10),this.ball(0,2.85,0,.27,e),this.lathe(0,2.98,0,[[.3,0],[.22,.2],[.1,.42],[0,.46]],8020552,8),this.cyl(.52,1.7,.2,.04,.04,3.6,5916212,6),this.lathe(.52,3.5,.2,[[.09,0],[.05,.3],[0,.55]],0xb8a070,5),this}pillar(e=5.5,t=8156264){this.box(0,.2,0,1.5,.4,1.5,6182734),this.cyl(0,e/2,0,.52,.46,e,t,12),this.box(0,e,0,1.4,.35,1.4,6182734);for(let t of[1,e-.8])this.cyl(0,t,0,.58,.58,.18,0xb8904a,12);return this}torch(){return this.cyl(0,.9,0,.09,.06,1.8,4864040,6),this.lathe(0,1.75,0,[[.08,0],[.3,.2],[.34,.32]],9071162,8),this.lathe(0,1.95,0,[[.2,0],[.26,.2],[.12,.55],[0,.95]],0xffa030,7),this}ram(){this.box(0,1,0,1.7,.25,3.6,5914410);for(let e of[-.95,.95])for(let t of[-1.2,1.2])this.push(e,.5,t,0,1,0,Math.PI/2).geo(new gc(.5,.5,.18,12),4863012).pop();for(let e of[-.75,.75])for(let t of[-1.4,1.4])this.cyl(e,2,t,.08,.08,2,5914410,6);return this.push(0,1.7,.4,0,1,Math.PI/2).geo(new gc(.26,.3,4.6,10),6965808).pop(),this.ball(0,1.7,2.8,.4,3816e3),this.roof(3,2.3,4,.6,6044202,3810328,.1),this}spikes(){for(let e=-2;e<=2;e++)for(let t of[1,-1])this.push(e*.7,.55,0,0,1,t*.8).geo(new gc(.02,.09,2.1,6),6966322).pop();return this.push(0,.55,0,0,1,0,Math.PI/2).geo(new gc(.08,.08,3.6,6),5914410).pop(),this}done(){let e=new ho;e.setAttribute(`position`,new K(this.p,3)),e.setAttribute(`color`,new K(this.c,3)),e.setIndex(this.i);let t=e.toNonIndexed();return t.computeVertexNormals(),t}},r3={town:{sky:[8369372,0xf6dfb8],fog:0xe6d6b8,fd:[38,120],sun:0xffe9c0,si:3,amb:[0xcfe4ff,0xa89a80,1.7],g:[8823638,0x9fb56a,0xb99f72],grass:9416274,trees:[`willow1`,`willow2`,`oak1`,`oak2`],small:[`bush1`,`bushB`,`flowers`,`plant1`],rocks:[`rock1`,`rockM2`],hill:8362594,bloom:0},autumn:{sky:[7115704,0xf5c890],fog:0xeac79a,fd:[34,105],sun:0xffd9a0,si:3.2,amb:[0xdce6f4,0xa88a68,1.7],g:[0xa88a4c,0xc0803c,0x9a7a50],grass:0xc08a3a,trees:[`oakA1`,`oakA2`,`oakA3`,`birchA1`,`birchA2`],small:[`bush1`,`plant2`,`stump`],rocks:[`rock1`,`rock2`,`rock3`],hill:0xb07a42},grave:{sky:[1778752,6056588],fog:4872310,fd:[20,80],sun:0xa8c4ff,si:2.3,amb:[0xa8b8dc,6974072,2.3],g:[6713946,7897188,7432806],grass:8820858,trees:[`dead1`,`dead2`,`dead3`,`willowD1`,`willowD2`],small:[`stump`,`plant2`],rocks:[`rockM1`,`rockM3`],hill:3819104,stars:1},forest:{sky:[4881036,0xe8b8c8],fog:0xc79fb4,fd:[24,88],sun:0xffc8d0,si:2.7,amb:[0xd8e4ec,8030832,1.8],g:[5143112,6195788,7236170],grass:6266962,trees:[`pine1`,`pine2`,`pine3`,`oak2`,`oak3`],small:[`bush1`,`bushB`,`plant1`,`plant2`,`flowers`],rocks:[`rockM1`,`rockM2`,`rockM3`],hill:5601896},rift:{sky:[2363466,0xff7a6a],fog:9063032,fd:[26,95],sun:0xffd0b8,si:2.6,amb:[0xd8c4f4,0x9a7a78,1.9],g:[8747640,9865852,7103600],grass:0xb09c80,trees:[`dead1`,`dead3`,`willowD1`],small:[`stump`,`plant2`],rocks:[`rock1`,`rock2`,`rock3`],hill:5913192,rift:1,stars:1},snow:{sky:[4876948,0xdfe8f4],fog:0xcfdcea,fd:[26,92],sun:0xfff2e0,si:2.8,amb:[0xd8e8ff,9083056,1.45],g:[0xe6edf4,0xf6f9fc,0xb8c4d2],grass:0xc4d2dc,trees:[`pineS1`,`pineS2`,`pineS3`,`deadS1`,`deadS2`],small:[`bushS`],rocks:[`rockS1`,`rockS2`,`rockS3`],hill:0xc8d6e6,snow:1},bamboo:{sky:[4160114,0xd6ecc0],fog:0xb4d2a4,fd:[22,84],sun:0xf2ffcc,si:2.8,amb:[0xd8f0e0,7375448,1.8],g:[6064712,7643732,9076308],grass:7647310,trees:[`bamboo`,`bamboo`,`bamboo2`],small:[`bush1`,`bushB2`,`plant1`,`plant2`],rocks:[`rockM1`,`rockM2`],hill:5935208,fall:0xb8e07a,thick:60},desert:{sky:[4885704,0xffdca0],fog:0xf0cf98,fd:[40,130],sun:0xfff0c8,si:3.5,amb:[0xe4ecf8,0xc89a60,1.6],g:[0xd8ae6c,0xe6c184,0xc09050],grass:0xb89a54,few:.12,trees:[`cact1`,`cact2`,`cact3`,`palm1`,`palm2`],small:[`plant2`,`cact3`,`rock1`],rocks:[`rock1`,`rock2`,`rock3`],hill:0xe0b070,fall:0xf4d8a0},coast:{sky:[3108008,0xffc8a0],fog:0xd8c4b4,fd:[34,125],sun:0xffd8b0,si:3.1,amb:[0xd4e6f8,0xa89478,1.7],g:[0xd2b888,0xe0ca9c,0x9aa090],grass:0xa8b070,few:.2,trees:[`palm1`,`palm2`,`palm3`],small:[`plant1`,`bushB2`,`rock1`],rocks:[`rock1`,`rock2`,`rockM3`],hill:8364216,sea:[2058900,5947592],low:.16,fall:0xffffff},tomb:{sky:[789012,3811888],fog:3023920,fd:[16,66],sun:0xffc890,si:2,amb:[0xb8a8c8,8018504,2.3],g:[7102548,8154716,9206360],grass:8024144,few:.08,trees:[`pillarT`,`pillarT`,`statueT`],small:[`stump`,`rock1`],rocks:[`rock1`,`rockM1`,`rock3`],hill:2760744,tile:1,up:0xffc46a},marsh:{sky:[2755092,0xc84a3a],fog:8006704,fd:[22,82],sun:0xffb090,si:2.5,amb:[0xe0a8a8,6965320,2],g:[6175288,7227456,9054764],grass:9062972,trees:[`dead1`,`dead2`,`dead3`,`willowD1`,`willowD2`],small:[`stump`,`plant2`,`bush1`],rocks:[`rockM1`,`rockM3`,`rock2`],hill:5249570,pools:[7997972,0xd83a30],up:0xff5a4a,stars:1},war:{sky:[3820140,0xff9a5a],fog:0xc88a68,fd:[34,118],sun:0xffc890,si:3,amb:[0xd8d0e0,0xa07858,1.8],g:[9074768,0x9a8a58,8019010],grass:0xa09050,few:.6,trees:[`willowA1`,`willowA2`,`dead2`,`dead3`],small:[`stump`,`plant2`,`rock1`],rocks:[`rock1`,`rock2`],hill:9067088,up:0xffa050,open:1}},i3={bamboo:e=>new n3().bamboo(e).done(),bamboo2:e=>new n3().bamboo(e).done(),pillarT:()=>new n3().pillar(6.5).done(),statueT:()=>new n3().statue().done()};function a3(e,t){let n=e.a,r=new ho;r.setAttribute(`position`,new eo(n[t+`.p`],3)),r.setAttribute(`normal`,new eo(n[t+`.n`],4,!0));let i=n[t+`.c`],a=new Float32Array(i.length/4*3);for(let e=0,t=0;e<i.length;e+=4)for(let n=0;n<3;n++)a[t++]=(i[e+n]/255)**2.2;return r.setAttribute(`color`,new eo(a,3)),r.setIndex(new eo(n[t+`.i`],1)),r}var o3=e=>e.replace(`#include <color_fragment>`,`#include <color_fragment>
 { float nd=length(vViewPosition); vec2 np=mod(gl_FragCoord.xy,4.); float th=fract((np.x*3.+np.y*7.+floor(np.x*.5)*5.)/16.+.03); if(nd<8. && th>smoothstep(4.,8.,nd)+.12) discard; }`),s3=e=>{let t=new gl({vertexColors:!0});return t.onBeforeCompile=t=>{t.uniforms.uTime=_4,t.fragmentShader=o3(t.fragmentShader),t.vertexShader=`uniform float uTime;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 float hh=max(0.,transformed.y); float pp=instanceMatrix[3][0]*.7+instanceMatrix[3][2]; transformed.x+=sin(uTime*1.4+pp)*hh*hh*${e.toFixed(4)}; transformed.z+=cos(uTime*1.1+pp)*hh*hh*${e.toFixed(4)};`)},t.customProgramCacheKey=()=>`sway`+e,t},c3=[null,{sky:[726068,3824274],sun:0xb4ccff,amb:[0xa8c0ff,4871288,2.1],k:.62,si:.8,stars:1,up:0xbfe0ff},{sky:[5924980,0xaab8bc],sun:0xe0ecf0,amb:[0xd0dce4,7370864,2],k:.5,si:.75,near:.8,fall:0xd8ecff},{sky:[3805220,0xff7a4a],sun:0xffa878,amb:[0xf0b8b0,8014416,1.9],k:.55,si:.95,up:0xff7a4a},{sky:[4876968,0xffd8d0],sun:0xffe8e0,amb:[0xe4e8ff,0x9a90a8,1.8],k:.45,si:.95,fall:0xffffff}];function l3(e,t){let n=c3[t||0];if(!n)return e;let r=(e,t,r=n.k)=>new G(e).lerp(new G(t),r).getHex(),i=e.tile?.35:1;return{...e,sky:e.sky.map((e,t)=>r(e,n.sky[t],(n.k+.25)*i)),fog:r(e.fog,n.sky[1],n.k*i),fd:e.fd.map(e=>e*(n.near??1)),sun:r(e.sun,n.sun),si:e.si*n.si,amb:[r(e.amb[0],n.amb[0]),r(e.amb[1],n.amb[1]),Math.max(e.amb[2],n.amb[2])],hill:r(e.hill,n.sky[1],n.k*.6*i),stars:n.stars??e.stars,up:n.up??(n.fall?void 0:e.up),fall:n.fall??e.fall,mood:t}}var u3=class{constructor(e,t,n,{grass:r=7e3,shadows:i=!0}={}){this.root=new ci,e.add(this.root);let a=this.T=l3(r3[n.z.theme],n.z.safe?0:n.mood),o=n.z.R,s=p2(n.id.charCodeAt(0)*91+n.id.length),c=n.solids=[];this.pack=t,this.world=n,this.dis=[],e.fog=new gi(a.fog,a.fd[0],a.fd[1]),e.background=new G(a.fog);let l=new fu(a.amb[0],a.amb[1],a.amb[2]),u=this.sun=new ed(a.sun,a.si);if(u.position.set(-14,24,12),this.root.add(l,u,u.target),u.castShadow=i,i){u.shadow.mapSize.set(1536,1536);let e=u.shadow.camera;e.left=e.bottom=-21,e.right=e.top=21,e.near=1,e.far=70,u.shadow.bias=-.0012,u.shadow.normalBias=.05}this.sky(a),this.ground(a,o,s,n);let d=new n3,f=(e,t,n,r,i=0,a=1)=>{d.push(e,0,t,n,a),r(d),d.pop(),i&&c.push([e,t,i])};this.inst={};let p=(e,t,n,r=1,i=s()*6.28,a=0)=>{(this.inst[e]??=[]).push([t,n,r,i]),a&&c.push([t,n,a])};this.layout(n,s,f,p);let m=(e,t,r)=>c.some(n=>(n[0]-e)**2+(n[1]-t)**2<(n[2]+r)**2)||n.fates.some(n=>(n.x-e)**2+(n.z-t)**2<20)||Math.hypot(e,t)<9||n.z.safe&&(Math.abs(e)<5.5||Math.hypot(e,t)<22&&r>1);for(let e=0;e<110;e++){let e=s()*6.283,t=o+.5+s()*15;p(a.trees[Math.floor(s()*a.trees.length)],Math.sin(e)*t,Math.cos(e)*t,.75+s()*.65)}if(!n.z.safe)for(let e=0;e<(a.thick??(a.open?8:30));e++){let e=s()*6.283,t=12+s()*(o-16),r=Math.sin(e)*t,i=Math.cos(e)*t;!m(r,i,3)&&!n.camps.some(e=>Math.hypot(e.x-r,e.z-i)<5)&&p(a.trees[Math.floor(s()*a.trees.length)],r,i,.7+s()*.4,s()*6.28,.5)}for(let e=0;e<26;e++){let e=s()*6.283,t=o*(.25+.75*s()),n=Math.sin(e)*t,r=Math.cos(e)*t,i=.6+s()*1.4;m(n,r,2)||p(a.rocks[Math.floor(s()*a.rocks.length)],n,r,i,s()*6.28,i*.6)}for(let e=0;e<130;e++){let e=s()*6.283,t=Math.sqrt(s())*(o+8),n=Math.sin(e)*t,r=Math.cos(e)*t;m(n,r,.6)||p(a.small[Math.floor(s()*a.small.length)],n,r,.6+s()*.8)}let h=d.done(),g=new gl({vertexColors:!0});g.onBeforeCompile=e=>{e.fragmentShader=o3(e.fragmentShader)},g.customProgramCacheKey=()=>`near`;let _=new fs(h,g);_.castShadow=_.receiveShadow=!0,this.root.add(_);let v=new sr,y=new fn,b=new U(0,1,0),x=s3(.0018);for(let[e,n]of Object.entries(this.inst)){if(!t.head.m[e]&&!i3[e]){console.warn(`없는 소품`,e);continue}let r=new ws(i3[e]?i3[e](s):a3(t,e),x,n.length);n.forEach(([e,t,n,i],a)=>r.setMatrixAt(a,v.compose(new U(e,0,t),y.setFromAxisAngle(b,i),new U(n,n,n)))),r.castShadow=!0,r.receiveShadow=!0,r.computeBoundingSphere(),this.root.add(r)}this.grass(a,o,s,Math.round(r*(a.few??1)),c),this.water(a,o,s,n),(a.snow||n.z.theme!==`town`)&&this.fall(a,n.z.theme)}sky(e){let t=new il(180,24,14),n=new ml({side:1,depthWrite:!1,fog:!1,uniforms:{a:{value:new G(e.sky[0])},b:{value:new G(e.sky[1])},f:{value:new G(e.fog)},uTime:_4,st:{value:e.stars||0},ri:{value:e.rift||0}},vertexShader:`varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 d; uniform vec3 a,b,f; uniform float uTime,st,ri; float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);} float fb(vec2 p){return n(p)*.5+n(p*2.1)*.27+n(p*4.3)*.15+n(p*8.7)*.08;}
      void main(){ vec3 q=normalize(d); float y=max(q.y,0.); vec3 c=mix(b,a,smoothstep(.02,.55,y)); vec2 p=q.xz/(y+.18); float cl=smoothstep(.45,.8,fb(p*1.1+uTime*.012)); c=mix(c,mix(b*1.25,vec3(1.),.35),cl*.55*(1.-st*.55)*smoothstep(.02,.2,y)); if(st>.5){ vec2 s=floor(q.xz/(y+.3)*70.); c+=step(.988,h(s))*.8*smoothstep(.1,.4,y)*(.6+.4*sin(uTime*2.+h(s)*40.)); vec3 md=normalize(vec3(-.45,.5,-.7)); float mm=smoothstep(.9965,.9972,dot(q,md)); c=mix(c,vec3(1.,.97,.86),mm*(1.-ri)); c+=pow(max(dot(q,md),0.),60.)*.35*(1.-ri); } if(ri>.5){ float x=q.x*1.2+sin(q.y*9.+uTime*.3)*.05+fb(q.yy*6.)*.12; float cr=exp(-abs(x-.02)*(7.+26.*y))*step(q.z,0.); c+=cr*vec3(1.4,.7,1.6)+pow(cr,5.)*vec3(1.); } c=mix(f,c,smoothstep(-.02,.14,q.y)); gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`});this.skyM=new fs(t,n),this.skyM.frustumCulled=!1,this.skyM.renderOrder=-10,this.root.add(this.skyM)}ground(e,t,n,r){let i=1024,a=document.createElement(`canvas`);a.width=a.height=i;let o=a.getContext(`2d`),s=(t+26)*2,c=e=>(e/s+.5)*i,l=e=>`#`+e.toString(16).padStart(6,`0`);o.fillStyle=l(e.g[0]),o.fillRect(0,0,i,i);for(let t=0;t<1500;t++){let t=n()*i,r=n()*i,a=8+n()*46,s=o.createRadialGradient(t,r,0,t,r,a),c=l(e.g[+(n()<.55)]);s.addColorStop(0,c+`55`),s.addColorStop(1,c+`00`),o.fillStyle=s,o.fillRect(t-a,r-a,a*2,a*2)}o.strokeStyle=l(e.g[2]),o.lineCap=`round`;let u=(e,t)=>{for(let[n,r]of[[1.5,.25],[1.2,.35],[.95,.75]])o.globalAlpha=r,o.lineWidth=t*n/s*i,o.beginPath(),e.forEach(([t,n],r)=>{if(!r)o.moveTo(c(t),c(n));else{let[i,a]=e[r-1];o.quadraticCurveTo(c((i+t)/2+Math.sin(r*5)*2.5),c((a+n)/2+Math.cos(r*4)*2.5),c(t),c(n))}}),o.stroke();o.globalAlpha=1};if(r.z.safe)u([[0,34],[0,12],[0,-14]],6),u([[-16,-3],[0,0],[16,-3]],5),u([[0,0],[9,-12]],4),u([[0,0],[-8,-12]],4),o.fillStyle=l(e.g[2]),o.globalAlpha=.6,o.beginPath(),o.arc(c(0),c(0),9/s*i,0,7),o.fill(),o.globalAlpha=1;else{for(let e=0;e<r.camps.length;e+=2){let t=r.camps[e],n=r.camps[e+1];u([[0,0],[t.x,t.z],[n?.x??t.x,n?.z??t.z]],3.4)}for(let t of r.camps){let n=o.createRadialGradient(c(t.x),c(t.z),0,c(t.x),c(t.z),8/s*i);n.addColorStop(0,l(e.g[2])+`cc`),n.addColorStop(1,l(e.g[2])+`00`),o.fillStyle=n,o.beginPath(),o.arc(c(t.x),c(t.z),8/s*i,0,7),o.fill()}}if(e.tile){o.strokeStyle=`#00000038`,o.lineWidth=2;let e=2.4/s*i;for(let t=0;t<i;t+=e)o.beginPath(),o.moveTo(t,0),o.lineTo(t,i),o.moveTo(0,t),o.lineTo(i,t),o.stroke()}for(let e=0;e<9e3;e++)o.fillStyle=n()<.5?`#00000014`:`#ffffff12`,o.fillRect(n()*i,n()*i,1+n()*2,1+n()*2);let d=new uc(a);d.colorSpace=dt,d.anisotropy=4;let f=new nl(s,s);f.rotateX(-Math.PI/2);let p=new fs(f,new gl({map:d}));p.receiveShadow=!0,this.root.add(p),this.dis.push(d);let m=new gc(t+95,t+22,1,72,5,!0),h=m.attributes.position,g=[],_=new G(e.hill),v=new G(e.fog);for(let t=0;t<h.count;t++){let n=Math.atan2(h.getX(t),h.getZ(t)),r=h.getY(t)+.5,i=.5+.5*Math.sin(n*5+1.3)*Math.cos(n*3)+.35*Math.sin(n*13)+.18*Math.sin(n*29),a=(.35+.65*Math.max(0,i))*46*(e.low??1)*r**1.25;h.setY(t,a-.5);let o=_.clone().lerp(v,.25+.6*r*(1-i*.3));e.snow&&r>.5&&o.lerp(new G(0xffffff),.5),g.push(o.r,o.g,o.b)}m.setAttribute(`color`,new K(g,3));let y=m.toNonIndexed();y.computeVertexNormals(),this.root.add(new fs(y,new gl({vertexColors:!0,side:1})));let b=new fs(new rl(t+18,t+100,48),new gl({color:e.g[0]}));b.rotation.x=-Math.PI/2,b.position.y=-.06,this.root.add(b)}layout(e,t,n,r){let i=e.z.theme;if(i===`town`){n(0,-18,0,e=>e.hanok(10,6.5,{sign:2827810,wood:9058856}),6),n(-16.5,-5,1.1,e=>e.hanok(6.6,5,{tile:5525580,sign:3810326}),4.2),n(16.5,-5,-1.1,e=>e.hanok(6.6,5,{tile:5005400,sign:2906684}),4.2),n(13,-16,-.55,e=>e.hanok(8,5.6,{tile:5914696,wood:0xa03a2c,sign:0xb23a3a}),5),n(-13,-17,.55,e=>e.choga(6,4.6),3.8),n(-20,9,1.7,e=>e.choga(5,4),3.4),n(20,9,-1.7,e=>e.choga(5.4,4),3.4),n(-15,19,2.3,e=>e.choga(4.6,3.8),3),n(15.5,20,-2.3,e=>e.choga(5,4),3.2),n(0,24,0,e=>e.gate(7,4.8));for(let t of[1,-1])e.solids.push([t*3.5,24,.5]),n(t*5.4,22.2,Math.PI,e=>e.jangseung(t>0),.4);for(let[e,r]of[[-4.5,8],[4.5,8],[-5,-9],[5,-9],[-9,2],[9,2],[3.5,17],[-3.5,17]])n(e,r,t()*.6,e=>e.lantern());r(`well`,-5.5,3.5,1,.4,1.2),r(`stand1`,9.5,6.5,1,-1.9,1.6),r(`stand2`,-10,7.5,1,1.9,1.6),r(`cart`,-12,2.4,1,.7,1.2),r(`bonfire`,2.2,-4,.8,0),r(`cauldron`,-13.2,.6,1,0,.7);for(let[e,n,i]of[[`barrel`,-13,-.6],[`barrel`,-13.9,1.6],[`crate`,13.4,0],[`crate`,14.2,.7],[`hay`,-17,5],[`hay`,17,5.4],[`bags`,8.3,8.4],[`barrel`,11.2,8],[`crate`,-8.4,9.3]])r(e,n,i,1,t()*6,.5);n(-2.8,-6.8,.6,e=>e.box(0,.05,0,1.7,.1,1.1,0xb89a5c))}else{e.z.R,n(0,11.6,0,e=>e.gate(5,4.2,i===`snow`?3811900:9187108));for(let t of[1,-1])e.solids.push([t*2.5,11.6,.4]);e.camps.forEach((e,a)=>{let o=Math.atan2(e.x,e.z),s=(t,n)=>[e.x+Math.sin(o+n)*t,e.z+Math.cos(o+n)*t];if(i===`autumn`){let[t,i]=s(8,.5);n(t,i,o+3.1+.4,e=>e.tent(a%2?8010284:5917242),2);let[c,l]=s(7.6,-.9);n(c,l,o,e=>e.flag(),.3),r(`bonfire`,e.x,e.z,1.1,0);let[u,d]=s(9.5,0);n(u,d,o,e=>e.palisade(5),1.2),r(`crate`,...s(7,1.4),1,0,.6),r(`barrel`,...s(7.6,1.6),1,0,.6)}else if(i===`grave`){for(let e=0;e<4;e++){let[r,i]=s(6+e%2*3,-1.2+e*.8);n(r,i,o+3.14+t()*.5,e=>e.grave(),1.2,.8+t()*.4)}let[e,r]=s(5,2.6);if(n(e,r,0,e=>e.stoneLamp(),.5),a%4==0){let[e,t]=s(11,.2);n(e,t,o+3.14,e=>e.hanok(7,5,{wall:9077362,wood:4864564,tile:3094080,ridge:2304048,door:6972502}),4.2)}if(a%4==2){let[e,t]=s(9,.1);n(e,t,o,e=>e.pagoda(5),1.5)}}else if(i===`forest`){let[e,t]=s(7.5,.7);if(n(e,t,o+3.14,e=>e.jangseung(a%2),.5),a%3==0){let[e,t]=s(9,-.4);n(e,t,o+3.14,e=>e.choga(4.6,3.8),3)}if(a%3==1){let[e,t]=s(8,-.3);n(e,t,0,e=>e.pagoda(3),1.4)}let[r,i]=s(6,2.2);n(r,i,0,e=>e.stoneLamp(),.5)}else if(i===`rift`){let[e,r]=s(7,.7);n(e,r,t()*6,e=>e.car([0xc23a3a,3828418,0xe0b040,0xe8e8ec][a%4]),1.9);let[i,c]=s(8,-.6);if(n(i,c,t()*6,e=>e.crystal(a%2?6746367:0xff7ae0),1),a%2){let[e,r]=s(6.5,1.9);n(e,r,t()*6,e=>e.signal(),.4)}if(a%4==0){let[e,t]=s(12,.1);n(e,t,o+3.14,e=>e.hanok(6.6,5,{wall:0xb0a0a0}),4)}}else if(i===`bamboo`){for(let e=0;e<3;e++)r(`bamboo`,...s(8+e,.8+e*.5),.9+t()*.3,t()*6,.9);let[e,i]=s(6.5,-1);if(n(e,i,0,e=>e.stoneLamp(),.5),a%3==0){let[e,t]=s(10,.1);n(e,t,o+3.14,e=>e.hanok(6.4,4.8,{wall:4867136,wood:2761760,tile:2896944,ridge:1844256,door:9071280}),4)}if(a%3==1){let[e,t]=s(8,-.3);n(e,t,o,e=>e.flag(1841700,9067216),.3)}}else if(i===`desert`){let[t,i]=s(8,.5);n(t,i,o+3.4,e=>e.tent([0xc05a3a,0xd8a04a,4881034][a%3]),2);let[c,l]=s(7.4,-.9);if(n(c,l,o,e=>e.flag(0xb8742a,0xf6e2b0),.3),r(`bonfire`,e.x,e.z,1,0),r(`palm`+(1+a%3),...s(9.5,1.5),.9,1,.6),r(`crate`,...s(6.6,1.2),1,0,.6),a%4==0){let[e,t]=s(12,0);n(e,t,o,e=>e.statue(0xc89a5c),1,1.6)}if(a%4==2){let[e,t]=s(11,0);n(e,t,o,e=>e.pagoda(4),1.6,1.2)}}else if(i===`coast`){if(a%2==0){let[e,r]=s(11,.1);n(e,r,o+1.2+t(),e=>{e.push(0,-.2,0,0,1,0,.16),e.ship(),e.pop()},3.4)}r(`palm`+(1+a%3),...s(7.5,1),1,1,.6),r(`barrel`,...s(6.5,-1.1),1,0,.6),r(`crate`,...s(7.2,-1.3),1,0,.6),r(`crate`,...s(7,-1.7),.9,1,.6);let[e,i]=s(7.8,.45);n(e,i,o,e=>e.flag(1447966,0xf0ead8),.3)}else if(i===`tomb`){for(let e=0;e<4;e++){let[t,r]=s(8.5,-1.5+e);n(t,r,o+3.14,t=>e%2?t.torch():t.statue(0xa08262),.8)}if(a%4==0){let[e,t]=s(12,0);n(e,t,o+3.14,e=>e.hanok(8,5.6,{wall:6964276,wood:9054748,tile:3813416,ridge:0xd8a83a,door:0xe8c060}),5)}if(a%4==2){let[e,t]=s(11,0);n(e,t,0,e=>e.pagoda(6),1.6)}}else if(i===`marsh`){let[e,r]=s(7.5,.7);n(e,r,o,e=>e.flag(3803664,0xff4a3a),.3);let[i,c]=s(7,-1.2);n(i,c,t()*6,e=>e.crystal(0xff3040),1);let[l,u]=s(6.6,2);if(n(l,u,0,e=>e.torch(),.4),a%3==0){let[e,t]=s(12,.1);n(e,t,o+3.14,e=>e.hanok(7.4,5.2,{wall:4858918,wood:2756112,tile:2362384,ridge:0xc02a2a,door:0xe85a4a}),4.4)}}else if(i===`war`){let[t,i]=s(8,.6);n(t,i,o+3.3,e=>e.tent(a%2?3810368:5909040),2);let[c,l]=s(6.8,-.7);n(c,l,o+1.57,e=>e.spikes(),1);let[u,d]=s(7,1.7);if(n(u,d,o,e=>e.flag(2756656,0xe02a4a),.3),a%3==1){let[e,t]=s(9.5,0);n(e,t,o+3.14,e=>e.ram(),1.8)}if(a%3==0){let[e,t]=s(10.5,0);n(e,t,o,e=>e.palisade(6),1.6)}if(r(`bonfire`,e.x,e.z,1.2,0),r(`cart`,...s(9,2.4),1,1,1.1),a===0)for(let e=0;e<7;e++)n(-12+e*4,16.5,0,e=>e.flag(0xf0e6cc,2775712),.3),e%2&&n(-12+e*4,19.5,0,e=>e.tent(0xd8ccb0),2)}else{let[e,t]=s(7.5,.7);n(e,t,o,e=>e.flag(2756656,0xe02a4a),.3);let[r,i]=s(6.5,-1.4);if(n(r,i,0,e=>e.stoneLamp(),.5),a%3==0){let[e,t]=s(11,.1);n(e,t,o+3.14,e=>e.hanok(8,5.4,{wall:5523036,wood:2759212,tile:2761780,ridge:0xb01432,door:0xd8506a}),4.6)}if(a%3==1){let[e,t]=s(9,0);n(e,t,0,e=>e.pagoda(7),1.5)}}})}}water(e,t,n,r){let i=(t,[n,r],i)=>{let a=new fs(t.rotateX(-Math.PI/2),new ml({transparent:!0,depthWrite:!1,uniforms:{uTime:_4,a:{value:new G(n)},b:{value:new G(r)},f:{value:new G(e.fog)},fd:{value:new H(...e.fd)}},vertexShader:`varying vec3 w; varying vec2 u; void main(){ u=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`varying vec3 w; varying vec2 u; uniform float uTime; uniform vec3 a,b,f; uniform vec2 fd; float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);} void main(){ vec2 p=w.xz*.45; float v=n(p+uTime*.3)+n(p*2.3-uTime*.42)*.5; float l=smoothstep(.93,1.02,v)*.7; vec3 c=mix(a,b,v*.55); float e=${e.sea?`1.`:`smoothstep(1.,.86,length(u-.5)*2.+.12*n(w.xz*1.4))`}; c+=l*b; float d=distance(cameraPosition,w); c=mix(c,f,smoothstep(fd.x,fd.y,d)); gl_FragColor=vec4(c,.86*e);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}));return a.position.y=i,a.renderOrder=1,this.root.add(a),a};if(e.sea&&i(new rl(t+5,175,64,1),e.sea,.05),e.pools)for(let r=0;r<16;r++){let a=n()*6.283,o=12+n()*(t-16),s=i(new hc(3+n()*4,28),e.pools,.03+r*.002);s.position.x=Math.sin(a)*o,s.position.z=Math.cos(a)*o,s.scale.z=.6+n()*.5}if(e.sea)for(let r=0;r<9;r++){let a=n()*6.283,o=14+n()*(t-20),s=i(new hc(2.5+n()*3,24),e.sea,.03+r*.002);s.position.x=Math.sin(a)*o,s.position.z=Math.cos(a)*o}}grass(e,t,n,r,i){if(!r)return;let a=new ho,o=[],s=[],c=new G(e.grass),l=new G(e.g[0]).multiplyScalar(.8);for(let e=0;e<6;e++){let t=e*.8,n=Math.sin(t)*.035,r=Math.cos(t)*.035,i=Math.sin(e*2.2)*.17,a=Math.cos(e*1.7)*.17,u=.2+e%3*.08;o.push(i-n,0,a-r,i+n,0,a+r,i+Math.sin(e*3)*.12,u,a+Math.cos(e*3)*.12),s.push(l.r,l.g,l.b,l.r,l.g,l.b,c.r,c.g,c.b)}a.setAttribute(`position`,new K(o,3)),a.setAttribute(`color`,new K(s,3)),a.setAttribute(`normal`,new K(o.map((e,t)=>+(t%3==1)),3));let u=[];for(let e=0;e<o.length/3;e+=3)u.push(e,e+1,e+2,e,e+2,e+1);a.setIndex(u);let d=new ws(a,s3(.6),r),f=new sr,p=new fn,m=new U(0,1,0),h=new G;for(let e=0;e<r;e++){let r,i,a=0;do{let e=n()*6.283,o=Math.sqrt(n())*(t+4);r=Math.sin(e)*o,i=Math.cos(e)*o,a++}while(a<5&&(Math.sin(r*.21+1)*Math.cos(i*.19)<-.15||this.world.z.safe&&Math.abs(r)<4));let o=.8+n()*.9;d.setMatrixAt(e,f.compose(new U(r,0,i),p.setFromAxisAngle(m,n()*6.28),new U(o,o,o)));let s=.8+n()*.4;d.setColorAt(e,h.setRGB(s,s,s*.95))}d.receiveShadow=!0,this.grassM=d,d.frustumCulled=!1,this.root.add(d)}fall(e,t){let n=t===`snow`?1400:420,r=new ho,i=new Float32Array(n*3);for(let e=0;e<n*3;e++)i[e]=Math.random();r.setAttribute(`position`,new eo(i,3));let a=(e.mood?e.up??e.fall:void 0)??{snow:0xffffff,autumn:0xf0903a,forest:0xffb0d0,grave:0x9ad8ff,rift:0xff9af0}[t]??e.fall??e.up;this.fm=new ml({transparent:!0,depthWrite:!1,blending:t===`grave`||t===`rift`||e.up?2:1,uniforms:{uTime:_4,c:{value:new G(a)},o:{value:new U},up:{value:t===`grave`||t===`rift`||e.up?-.35:1},sz:{value:t===`snow`?70:90}},vertexShader:`uniform float uTime,up,sz; uniform vec3 o; varying float a; void main(){ vec3 p=position; vec3 v=vec3(p.x*44.,p.y*14.,p.z*44.); v.y=mod(v.y-uTime*(1.+p.x)*1.3*up,14.); v.x+=sin(uTime*.8+p.z*30.)*1.2; v.xz=mod(v.xz-o.xz+22.,44.)-22.+o.xz; vec4 m=viewMatrix*vec4(v,1.); gl_Position=projectionMatrix*m; gl_PointSize=sz*(.4+p.z)/-m.z; a=smoothstep(0.,1.5,v.y)*(1.-smoothstep(11.,14.,v.y)); }`,fragmentShader:`uniform vec3 c; varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c,a*smoothstep(.5,.15,d)*.85); }`});let o=new sc(r,this.fm);o.frustumCulled=!1,this.root.add(o)}update(e,t){this.sun.position.set(e.x-14,24,e.z+12),this.sun.target.position.set(e.x,0,e.z),this.skyM.position.set(t.position.x,0,t.position.z),this.fm&&this.fm.uniforms.o.value.set(e.x,0,e.z)}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.(),e.isInstancedMesh&&e.dispose()}),this.sun.shadow?.map?.dispose(),this.dis.forEach(e=>e.dispose())}},d3={sigil:[.42,`float r=length(vL.xz); float a0=atan(vL.x,vL.z), an=a0+uTime*.45, K=vT.z; vec2 p=r*vec2(sin(an),cos(an)); float ln=smoothstep(.022,.0,abs(r-.965))+smoothstep(.012,.0,abs(r-.9))*.8; float fi=0.,wh=0.; vec2 b=r*vec2(sin(a0-uTime*.3),cos(a0-uTime*.3)); float ba=atan(b.x,b.y);
    if(K<.5){ vec2 q=p/.86; float R=length(q); float u=length(q-vec2(0.,.5)),v=length(q+vec2(0.,.5)); float s=u<.5?1.:(v<.5?0.:step(0.,q.x)); if(u<.14) s=0.; if(v<.14) s=1.; float in1=step(R,1.); fi=in1*(.2+.75*s); wh=s*in1; }
    else if(K<1.5){ float sec=floor((ba+3.14159)/.7854),lo=mod(ba+3.14159,.7854)-.3927; float x=sin(lo)*r,y=cos(lo)*r; for(int i=0;i<3;i++){ float yy=.62+.085*float(i); float bit=mod(floor(sec/exp2(float(i))),2.); float br=smoothstep(.03,.022,abs(y-yy))*step(abs(x),.17)*mix(1.,step(.03,abs(x)),bit); fi+=br; } float oc=cos(lo)*r; ln+=smoothstep(.014,.0,abs(oc-.55))+smoothstep(.014,.0,abs(oc-.86)); vec2 q=p/.42; float R=length(q); if(R<1.){ float u=length(q-vec2(0.,.5)),v=length(q+vec2(0.,.5)); float s=u<.5?1.:(v<.5?0.:step(0.,q.x)); fi+=.15+.6*s; } wh=fi*.6; }
    else if(K<2.5){ for(int i=0;i<3;i++){ float f=float(i); float m=abs(cos(an*(4.)+f*.785*2.)); float R=(.36+.2*f)+.18*(1.-pow(1.-m,1.6)); float e=R-r; fi+=smoothstep(0.,.03,e)*(.16+.35*smoothstep(.22,.0,e)); ln+=smoothstep(.02,.0,abs(e))*.9; } wh=smoothstep(.2,.05,r)+ln*.4; }
    else if(K<3.5){ float sp=abs(fract(an/.7854)-.5)*.7854*r; fi=smoothstep(.45,.4,abs(r-.45)+.0)*step(.16,r)*smoothstep(.035,.02,abs(sp-.3927*r))*1.; ln+=smoothstep(.03,.0,abs(r-.78))+smoothstep(.03,.0,abs(r-.2)); fi+=smoothstep(.2,.17,r)*.5+.12*step(r,.95); wh=ln*.6; }
    else if(K<4.5){ float tr=abs(fract(an*12./6.28318)-.5)*2.; float R=.5+.36*tr; fi=smoothstep(R,R-.05,r)*(.35+.4*step(.5,r))+smoothstep(.45,.0,r)*.5; ln+=smoothstep(.02,.0,abs(r-.47)); wh=smoothstep(.4,.0,r); }
    else { float d1=length(b),d2=length(b-vec2(.27,.12)); fi=smoothstep(.8,.77,d1)*smoothstep(.62,.66,d2)*.95+smoothstep(.8,.7,d1)*.15; float jag=abs(fract(an*18./6.28318)-.5)*2.; ln+=smoothstep(.03,.0,abs(r-.86-.08*jag)); wh=0.; }
    A=(ln*.95+fi*.62)*(.8+.25*n(vL.xz*9.+uTime))*smoothstep(0.,.12,t)*(1.-smoothstep(.78,1.,t)); c=mix(vC.rgb,vec3(1.),clamp(wh*.55+ln*.25,0.,.8));`],petal:[.95,`vec2 u=vU*2.-1.; float K=vT.z; if(K<.5){ float w=.62*sqrt(max(0.,1.-u.y*u.y))*(1.-.25*u.y); float e=w-abs(u.x); float no=length(u-vec2(0.,1.))-.22; e=min(e,no); if(e<0.) discard; c=mix(vC.rgb*1.05,vec3(1.,.95,.96),smoothstep(-.6,1.,u.y)*.75); A=.95; } else { float hd=length((u-vec2(-.28,-.62))*mat2(.9,.35,-.35,.9)*vec2(1.,1.45)); float g=step(hd,.33)+step(abs(u.x-.02),.055)*step(-.62,u.y)*step(u.y,.86)+step(abs(u.y-.86+.6*(u.x)),.13)*step(.0,u.x)*step(u.x,.6); if(g<.5) discard; c=mix(vC.rgb,vec3(1.),.45); A=.95; } A*=smoothstep(0.,.1,t)*(1.-smoothstep(.7,1.,t));`],bell:[.35,`float y=vU.y; float rim=pow(1.-vF,1.6); float bd=smoothstep(.02,.0,abs(y-.12))+smoothstep(.02,.0,abs(y-.2))+smoothstep(.02,.0,abs(y-.72)); float pn=abs(fract(vU.x*8.)-.5); bd+=smoothstep(.03,.0,abs(pn-.38))*step(.24,y)*step(y,.68); float wv=smoothstep(.12,.0,abs(fract(y-uTime*.8)-.5)-.0)*.0; A=(rim*.85+bd*.6+.10+wv)*smoothstep(0.,.08,t)*(1.-smoothstep(.88,1.,t)); c=mix(vC.rgb,vec3(1.,.97,.85),bd*.5+rim*.35);`],wave:[.88,`float y=vU.y,x=vU.x*2.-1.; float nn=fb(vec2(x*4.+vT.y,y*5.-uTime*4.)); float ln=smoothstep(.5,.75,fb(vec2(x*9.+vT.y,y*3.-uTime*3.))); float fo=smoothstep(.72,.95,y+nn*.22)+smoothstep(.86,1.,abs(x)+nn*.1)*.6; c=mix(vC.rgb*vec3(.35,.6,.85),vC.rgb*1.25,y*.8+ln*.35); c=mix(c,vec3(.94,.99,1.),clamp(fo,0.,1.)); A=(.82+.18*fo)*smoothstep(1.02,.9,abs(x)+nn*.06)*smoothstep(0.,.08,t)*(1.-smoothstep(.75,1.,t));`]},f3=[[-1,0],[-.62,.22],[-.3,.56],[-.04,.86],[.26,1],[.5,.93],[.6,.72]];function p3(){let e=new Ec(f3.map(([e,t])=>new U(0,t,e))),t=[],n=[],r=[];for(let r=0;r<=24;r++)for(let i=0;i<=10;i++){let a=r/24*2-1,o=e.getPoint(i/10),s=1-a*a*.45;t.push(a,o.y*s,o.z*s-a*a*.5),n.push(r/24,i/10)}for(let e=0;e<24;e++)for(let t=0;t<10;t++){let n=e*11+t,i=n+10+1;r.push(n,i,n+1,n+1,i,i+1)}let i=new ho;i.setAttribute(`position`,new K(t,3)),i.setAttribute(`uv`,new K(n,2)),i.setIndex(r),i.computeVertexNormals();let a=new tl([[1.08,0],[1,.06],[.94,.3],[.86,.62],[.7,.84],[.4,.97],[.04,1]].map(e=>new H(...e)),32),o=new nl(1,1);o.rotateX(-Math.PI/2);let s=new n3;{let e=new il(.5,10,7);e.scale(1,1,1.25),s.geo(e,0xd8e4ee,.2);let t=new il(.42,8,6);t.scale(.9,.5,1.3),s.push(0,-.22,0).geo(t,0xffffff).pop(),s.push(0,.55,-.12,0,1,-.5).geo(new _c(.16,.62,4),0xffe6b0).pop()}let c=new n3;{let e=new il(.62,12,9);e.scale(1,.85,1.05),c.geo(e,0xd8e4ee,.12),c.push(0,-.02,.78,0,1,.08).geo(new gc(.3,.46,.95,8).rotateX(Math.PI/2),0xe6eef6).pop(),c.push(0,-.4,.62,0,1,.42).geo(new gc(.2,.34,.9,8).rotateX(Math.PI/2),0xffffff).pop(),c.ball(0,.14,1.22,.2,0xffffff);for(let e of[1,-1]){c.ball(e*.36,.3,.42,.15,0xffffff),c.ball(e*.42,.32,.5,.09,3149840),c.push(e*.28,.5,-.2,0,1,-1,-e*.28).geo(new gc(.02,.09,1.3,6).translate(0,.6,0),0xffe0a0).pop(),c.push(e*.42,.98,-.66,0,1,-.2,-e*.8).geo(new _c(.05,.5,5).translate(0,.2,0),0xffe0a0).pop(),c.push(e*.3,-.05,1.05,e*.9,1,.3).geo(new gc(.015,.035,1.5,5).rotateX(-Math.PI/2).translate(0,0,-.6),0xffe6b0).pop();for(let t=0;t<4;t++)c.push(e*.55,.1+t*.16,-.35,0,1,-1.7+t*.12,-e*(.75-t*.18)).geo(new _c(.13,.85,4).translate(0,.35,0),0xffd890).pop();for(let t=0;t<3;t++)c.push(e*(.3-t*.03),-.2,.72+t*.2,0,1,Math.PI).geo(new _c(.05,.2,4),0xffffff).pop()}}return{wave:i,bell:a,flat:o,seg:s.done(),head:c.done()}}var m3=()=>{let e=new gl({vertexColors:!0});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vColor.rgb*.16;`)},e.customProgramCacheKey=()=>`dragon`,e};function h3(e,t,n,r,i,a,o=0){let s=Math.max(...a,.01),c=a.map(e=>(e/s)**2.4*.78+.02),l=.44*i;r=Math.min(r,Math.max(6,Math.ceil((n-o)/l)));for(let s=0;s<r;s++){let u=n-s*l;if(u<o)break;let d=t(u),f=t(u-.3),p=d[0]-f[0],m=d[1]-f[1],h=d[2]-f[2],g=-Math.asin(m/(Math.hypot(p,m,h)||1)),_=Math.atan2(p,h),v=s/r,y=(.62+.5*Math.sin(Math.min(1,v*2.2)*1.8))*(1-v**1.8*.88);s===0?e.solid(e.dhead,d[0],d[1],d[2],g,_,0,i*1.15,c):e.solid(e.dseg,d[0],d[1],d[2],g,_,0,i*y,c),s%5==0&&e.B.glow.add(d[0],d[1],d[2],0,3.4*i*(1-v*.6),3.4*i*(1-v*.6),0,0,a,.2,0)}}function g3(e,t,n){let r=e.col(t.e),i=t.delay||0,a=e.B,{x:o,z:s,r:c}=t,l=Math.random()*20,u=t.follow;switch(t.fx){case`ring`:e.ring(o,s,c,r,{life:.55,delay:i}),e.ring(o,s,c*.8,r,{life:.5,delay:i+.05,y:.9,a:.8}),e.run(.02,()=>0,i,()=>e.shake2(.15));break;case`strike`:e.run(.3,e=>{a.bolt.add(o+1.5,12,s-1,2.6,o,.1,s,0,r,1.4,e,l,9),a.bolt.add(o+1.5,12,s-1,1.4,o,.1,s,0,[1,1,1],.8,e,l+4,9)},i,()=>{e.ring(o,s,3,r,{life:.4}),e.flash(o,.8,s,5,r,{life:.24}),e.sparks(o,.3,s,9,r,{sp:7,up:6}),e.shake2(.22)});break;case`sigil`:e.run(t.life,n=>{let i=1-(1-Math.min(1,n*t.life/.35))**3;if(a.sigil.add(o,.11,s,0,c*i,1,c*i,0,r,1,n,l,t.kind),n>.1&&n<.85&&a.ring.add(o,.09,s,0,c*i,1,c*i,0,r,.35,.42+.06*Math.sin(e.now*6),l),Math.random()<.5){let t=Math.random()*6.28;e.sparks(o+Math.sin(t)*c*.94,.1,s+Math.cos(t)*c*.94,1,r,{sp:.4,up:5,g:-1,life:1,size:.22})}},i,()=>e.ring(o,s,c,r,{life:.5}));break;case`petals`:{let n=Math.min(110,t.n||30),l=[];for(let e=0;e<n;e++)l.push([Math.random()*6.28,Math.sqrt(Math.random())*c,Math.random()*4,.6+Math.random()*.9,Math.random()*6,.22+Math.random()*.2]);e.run(t.life,e=>{let n=e*t.life;for(let[i,c,u,d,f,p]of l){let l=i+n*d*1.5,m=c*(.35+.65*Math.min(1,e*3)),h=t.kind===1?.4+u*.4+n*d*1.4:Math.max(.12,.8+u*Math.min(1,e*4)-n*d*.8+Math.sin(n*3+f)*.3);a.petal.add(o+Math.sin(l)*m,h,s+Math.cos(l)*m,0,p*(t.kind===1?2.1:1)*(t.kind===1?1:.35+.65*Math.abs(Math.cos(n*4+f))),p*(t.kind===1?2.1:1.25),0,t.kind===1?Math.sin(n*3+f)*.3:f+n*2.5,r,1,e,f,t.kind)}},i);break}case`orbit`:e.run(t.life,t=>{let n=Math.min(1,t*6)*Math.min(1,(1-t)*6);for(let t=0;t<8;t++){let i=e.now*4.6+t/8*6.283,o=u.x+Math.sin(i)*c*n*.86,s=u.z+Math.cos(i)*c*n*.86;e.solid(e.swords,o,1.15+Math.sin(e.now*5+t)*.15,s,Math.PI/2-.35,i+Math.PI/2,0,1.25*n,r);for(let e=1;e<3;e++){let t=i-e*.22,o=i-(e-1)*.22;a.trail.add(u.x+Math.sin(t)*c*n*.86,1.1,u.z+Math.cos(t)*c*n*.86,.7,u.x+Math.sin(o)*c*n*.86,1.1,u.z+Math.cos(o)*c*n*.86,0,r,.7/e,0)}}a.ring.add(u.x,.09,u.z,0,c,1,c,0,r,.5,.42,l)},i);break;case`bell`:e.run(t.life,t=>{let n=Math.min(1,t*8),i=1+.03*Math.sin(e.now*14);a.bell.add(u.x,.02,u.z,e.now*.7,c*.72*i,3.3*n,c*.72*i,0,r,1.1,t,l),a.sigil.add(u.x,.1,u.z,0,c,1,c,0,r,.8,.4,l,3)},i,()=>{e.shake2(.4),e.ring(o,s,c*1.6,r,{life:.6}),e.flash(o,1.5,s,9,r)});for(let n=1;n<t.life/.7;n++)e.run(.02,()=>0,n*.7,()=>e.ring(u.x,u.z,c*1.3,r,{life:.5,a:.7}));break;case`wave`:{let n=Math.sin(t.yaw),u=Math.cos(t.yaw);e.run(t.life+.25,i=>{let d=Math.min(1,i*(t.life+.25)/t.life)*t.v*t.life,f=Math.min(1,i*6);a.wave.add(o+n*d,0,s+u*d,t.yaw,c*1.25,(1.2+c*.42)*f*(i>.8?(1-i)*5:1),c*.8,0,r,1,i,l),a.wave.add(o+n*(d-c*.5),0,s+u*(d-c*.5),t.yaw,c*1.05,(.8+c*.22)*f*(i>.7?(1-i)*3.3:1),c*.7,0,r,.8,i,l+5);for(let t=0;t<2;t++){let t=(Math.random()*2-1)*c;e.sparks(o+n*(d+c*.5)+u*t,.6+Math.random()*c*.3,s+u*(d+c*.5)-n*t,2,[.8,.95,1],{sp:3,up:4,life:.6,size:.26})}},i,()=>e.shake2(.35));break}case`dragon`:{let n=t.len,u=Math.min(1.5,.35*(c||3)+.1),d=Math.sin(t.yaw),f=Math.cos(t.yaw),p=e=>{let t=Math.min(1,Math.max(0,e)/5),n=Math.sin(e*.62+l)*1.25*t*u;return[o+d*e+f*n,1.35*u+Math.cos(e*.5+l)*.55*u+(1-t)*.2,s+f*e-d*n]};e.run(t.life+.5,i=>{let o=i*(t.life+.5)/t.life*n*1.02;h3(e,p,Math.min(o,n+6),38,u,r,Math.max(0,o-17*u));let s=p(Math.min(o,n+6));o<n+6&&(a.glow.add(s[0],s[1],s[2],0,6*u,6*u,0,0,r,.9,0),e.sparks(s[0],s[1]*.6,s[2],3,r,{sp:5,up:4,size:.24}))},i,()=>{e.shake2(.6),e.ring(o,s,5,r,{life:.5})});break}case`dragonfall`:{let u=Math.max(.8,c*.19),d=.55,f=e=>{let t=1-e,n=15*Math.max(0,t)-(e>1?(e-1)*6:0),r=t*5+l,i=Math.min(3.4,Math.max(0,t)*6);return[o+Math.sin(r)*i,n+.4,s+Math.cos(r)*i]},p=e=>f(e/17);e.run(1.1,t=>{h3(e,p,t*1.1/d*17,32,u,r,-9)},i-d,null),e.run(d,e=>a.warn.add(o,.09,s,0,c,1,c,0,r,.4,e,0,0,0),i-d),e.run(.02,()=>0,i,()=>{e.shake2(.8),e.flash(o,1.4,s,c*2.2,r,{life:.3}),e.ring(o,s,c*1.4,r,{life:.7}),e.sparks(o,.4,s,46,r,{sp:11,up:9,life:1,size:.28,r:2}),e.spawn({fx:`pillar`,x:o,z:s,r:c*.5,e:t.e},n)});break}case`palmfall`:e.run(.62,e=>{let n=Math.min(1,e/.4),i=9*(1-n)**1.5+.18,u=e>.4?1:.8;a.palmH.add(o,i,s,t.yw??l,c*2.5,1,c*2.8,0,r,u,e<.4?.3:.3+(e-.4)*1.1,l),n<1&&a.beam.add(o,0,s,0,c*.8,i+2,c*.8,0,r,.6,.2,l,.7)},i-.25),e.run(.02,()=>0,i,()=>{e.shake2(.28),e.ring(o,s,c*1.7,r,{life:.4}),e.sparks(o,.2,s,8,r,{sp:7,up:4})});break;case`bigsword`:{let l=c*.95,u=.86*l;e.run(i+1.5,t=>{let n=t*(i+1.5),d=Math.min(1,n/i),f=(1-d**3)*22,p=n>i+1.1?1-(n-i-1.1)/.4:1;e.solid(e.swords,o,u*.94+f,s,Math.PI/2,.5,0,l*Math.max(.01,p)*Math.min(1,n*5),[r[0]*.8+.3,r[1]*.8+.3,r[2]*.8+.3]),a.glow.add(o,f+u,s,0,l*1.6,l*2.6,0,0,r,.6*p,0),d<1&&a.warn.add(o,.09,s,0,c,1,c,0,r,.45,d,0,0,0)}),e.run(.02,()=>0,i,()=>{e.shake2(1.1),e.flash(o,1.5,s,c*2.6,r,{life:.4});for(let t=0;t<3;t++)e.ring(o,s,c*(.9+t*.35),r,{life:.7,delay:t*.08});e.sparks(o,.4,s,70,r,{sp:14,up:9,life:1.1,size:.3,r:2}),e.spawn({fx:`pillar`,x:o,z:s,r:c*.35,e:t.e},n)})}}}var _3=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);} float fb(vec2 p){return n(p)*.55+n(p*2.1+3.)*.28+n(p*4.3+7.)*.17;}
`,v3=`attribute vec4 iP,iS,iC,iT; uniform float uTime; varying vec2 vU; varying vec4 vC,vT; varying vec3 vL; varying float vF;
void main(){ vU=uv; vC=iC; vT=iT; vL=position; vec3 p=position*iS.xyz; float cr=cos(iS.w),sr=sin(iS.w); p.xy=mat2(cr,sr,-sr,cr)*p.xy; float c=cos(iP.w),s=sin(iP.w); p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z); p+=iP.xyz; vec2 vd=normalize(cameraPosition.xz-p.xz),nr=vec2(c*normal.x+s*normal.z,-s*normal.x+c*normal.z); vC.a*=mix(.12,1.,smoothstep(2.5,8.5,distance(cameraPosition,p))); vF=abs(dot(vd,normalize(nr+1e-5))); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,y3=`attribute vec4 iP,iS,iC,iT; uniform float uTime; varying vec2 vU; varying vec4 vC,vT; varying vec3 vL;
void main(){ vU=uv; vC=iC; vT=iT; vL=position; vec4 m=viewMatrix*vec4(iP.xyz,1.); float c=cos(iS.w),s=sin(iS.w); vec2 q=position.xy*iS.xy; m.xy+=mat2(c,s,-s,c)*q+vec2(iS.z,0.); m.z+=min(iS.y*.55,5.); gl_Position=projectionMatrix*m; }`,b3=`attribute vec4 iP,iS,iC,iT; uniform float uTime; varying vec2 vU; varying vec4 vC,vT; varying vec3 vL;
void main(){ vU=uv; vC=iC; vT=iT; vL=position; vec3 a=iP.xyz,b=iS.xyz; vec3 p=mix(a,b,uv.x); vec3 d=normalize(b-a),v=normalize(cameraPosition-p); vec3 s=normalize(cross(d,v)); p+=s*(uv.y-.5)*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,x3={slash:[.55,`float r=vU.x,a=vU.y; float head=smoothstep(0.,.55,t)*1.25; float d=head-a; float body=smoothstep(0.,.07,d)*exp(-d*(2.2+t*3.))*smoothstep(1.,.86,a)*smoothstep(0.,.16,a); float edge=smoothstep(0.,.12,r)*pow(smoothstep(1.,.86,r),.6); float core=smoothstep(.72,.95,r)*smoothstep(1.,.96,r); float st=.55+.6*n(vec2(r*14.,a*3.+vT.y)); float al=body*edge*st*(1.-smoothstep(.6,1.,t)); c=mix(vC.rgb,vec3(1.),core*.9); A=al*(.2+.8*smoothstep(.2,.9,r));`],ring:[.5,`float r=length(vL.xz); float R=1.-pow(1.-t,2.6); float w=.05+.13*(1.-t); float x=(R-r)/w; float ring=step(0.,x)*exp(-x*.9)+exp(-abs(x)*5.); float an=atan(vL.x,vL.z); float st=.55+.75*n(vec2(an*7.,r*3.-t*4.+vT.y)); c=mix(vC.rgb,vec3(1.),exp(-abs(x)*4.)*.7); A=(min(1.,ring*st*.8)+.16*smoothstep(R,0.,r)*(1.-t))*(1.-smoothstep(.45,1.,t));`],flame:[.82,`float y=vU.y; float u=vU.x*5.; float nn=fb(vec2(u+vT.y*7.,y*1.9-uTime*3.2)); float grow=smoothstep(0.,.2,t); float die=smoothstep(.45,1.,t); float f=nn*1.5-y*(.95+.5*(1.-grow))-die*.9+.02; float al=smoothstep(.16,.42,f); vec3 hot=mix(vC.rgb,vec3(1.,.96,.82),.75); c=mix(vC.rgb*vec3(.85,.6,.55),vC.rgb,smoothstep(.2,.5,f)); c=mix(c,hot,smoothstep(.55,.95,f)); A=al*.68*smoothstep(0.,.45,vF);`],beam:[.3,`float y=vU.y; float s=.6+.4*sin(vU.x*25.1+uTime*2.+vT.y); float al=pow(1.-y,1.5)*(.35+.45*s)*smoothstep(0.,.02,y+.02); c=mix(vC.rgb,vec3(1.),.2*(1.-y)); A=al*vT.z*.8*min(1.,(1.-t)*5.)*vF*vF;`],cloud:[.7,`float r=length(vL.xz); float an=atan(vL.x,vL.z); float f=fb(vL.xz*3.4+vec2(sin(uTime*.5+vT.y),uTime*.35)); float g=fb(vL.xz*7.-uTime*.5); float al=smoothstep(1.,.45,r+(f-.5)*.7)*(.35+.8*f); al*=smoothstep(0.,.12,t)*(1.-smoothstep(.82,1.,t)); c=mix(vC.rgb*.35,vC.rgb*1.15,smoothstep(.3,.75,g)); A=al*.75;`],frost:[.75,`float r=length(vL.xz); float an=atan(vL.x,vL.z); float R=smoothstep(0.,.18,t)*1.02; vec2 q=vL.xz*9.; float cr=min(abs(n(q)-.5),abs(n(q*1.7+4.)-.5)); float ln=smoothstep(.07,.0,cr); float al=smoothstep(R,R-.06,r+.05*n(vec2(an*9.,1.)))*(.33+ln*.9+smoothstep(R-.12,R,r)*.6); al*=1.-smoothstep(.7,1.,t); c=mix(vC.rgb,vec3(.93,.97,1.),.45+ln*.5); A=al;`],warn:[.65,`float r,e; float k=vT.z; if(k<.5){ r=length(vL.xz); e=1.-r; } else if(k<1.5){ r=length(vL.xz); float a=abs(atan(vL.x,vL.z)); float m=vT.w*.5; e=min(1.-r,(m-a)*r); } else { r=vL.z*.5+.5; e=min(min(1.-abs(vL.x),1.-r)*.25,r); } if(e<0.) discard; float ed=smoothstep(.035,.0,e); float fill=smoothstep(t+.01,t-.01,r); A=(.16+.22*fill+.75*ed)*(1.-smoothstep(.96,1.,t)*.4); c=mix(vec3(1.,.16,.1),vec3(1.,.75,.4),ed*.6+fill*.12);`],whirl:[.72,`float y=vU.y; float a=vU.x*3.; float f=fb(vec2(a*2.-uTime*vT.z,y*3.+a+vT.y)); float ln=smoothstep(.5,.78,f); float al=ln*smoothstep(0.,.15,y)*smoothstep(1.,.6,y)*smoothstep(0.,.08,t)*(1.-smoothstep(.85,1.,t)); c=mix(vC.rgb,vec3(1.),smoothstep(.66,.86,f)); A=al*vT.w*smoothstep(0.,.45,vF);`],palm:[.7,`vec2 u=vU; float m=texture2D(uTex,u).r; float g=texture2D(uTex,u).g; float f=.7+.5*fb(u*7.+vec2(0.,-uTime*2.)+vT.y); float al=(m*.95*f+g*.8)*smoothstep(0.,.12,t)*(1.-smoothstep(.55,1.,t)); c=mix(vC.rgb,vec3(1.,.98,.9),m*.55*f); A=al;`],crescent:[.6,`vec2 u=vU*2.-1.; float d=length(u*vec2(1.,1.)-vec2(0.,-.25)); float d2=length(u*vec2(.92,1.)-vec2(0.,-.72)); float m=smoothstep(1.,.9,d)*smoothstep(1.12,1.32,d2); float ed=smoothstep(.72,.97,d)*m; c=mix(vC.rgb,vec3(1.),ed); A=(m*.8+ed)*smoothstep(0.,.1,t)*(1.-smoothstep(.8,1.,t));`],glow:[.45,`float d=length(vU-.5)*2.; float g=pow(max(0.,1.-d),2.2); c=mix(vC.rgb,vec3(1.),smoothstep(.7,1.05,1.-d)); A=g*(1.-smoothstep(.6,1.,t))*.8;`],star:[.35,`vec2 u=abs(vU-.5)*2.; float s=max(0.,1.-u.x)*exp(-u.y*16.)+max(0.,1.-u.y)*exp(-u.x*16.); float g=pow(max(0.,1.-length(u)),3.); c=mix(vC.rgb,vec3(1.),clamp(s,0.,1.)); A=(s*.9+g*.8)*(1.-t);`],bolt:[.5,`float x=vU.x*vT.z; float o=(n(vec2(x*1.6+vT.y,floor(uTime*26.)*3.1))-.5)*.62+(n(vec2(x*5.+vT.y,floor(uTime*26.)*7.))-.5)*.25; o*=smoothstep(0.,.12,vU.x)*smoothstep(1.,.88,vU.x); float d=abs(vU.y-.5-o*.8); A=(exp(-d*46.)*1.6+exp(-d*9.)*.42)*(1.-t); c=mix(vC.rgb,vec3(1.),exp(-d*42.));`],ray:[.6,`float d=abs(vU.y-.5)*2.; float w=1.-smoothstep(.35,1.,t); float f=.75+.5*n(vec2(vU.x*18.-uTime*16.,vU.y*4.)); A=(smoothstep(.45*w,.0,d)*1.3+smoothstep(1.*w,.0,d)*.5*f)*step(vU.x,t*7.)*step(t,.98); c=mix(vC.rgb,vec3(1.),smoothstep(.4*w,.0,d));`],trail:[.4,`float d=abs(vU.y-.5)*2.; A=pow(1.-d,1.5)*vU.x*(1.-t)*1.1; c=mix(vC.rgb,vec3(1.),(1.-d)*vU.x*.7);`]};Object.assign(x3,d3);var S3=(e,t,n={})=>{let[r,i]=x3[e];return new ml({vertexShader:t,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:205,uniforms:{uTime:o6.time,...n},fragmentShader:`varying vec2 vU; varying vec4 vC,vT; varying vec3 vL; ${t===v3?`varying float vF;`:``} uniform float uTime; uniform sampler2D uTex;
${_3}void main(){ float t=clamp(vT.x,0.,1.); vec3 c=vec3(1.); float A=0.; ${i} A=clamp(A*vC.a,0.,1.); if(A<.004) discard; gl_FragColor=vec4(c*A,min(1.,A)*${r.toFixed(2)}); }`})},C3=(e,t)=>{let n={};for(let[r,i]of[[`iP`,4],[`iS`,4],[`iC`,4],[`iT`,4]]){let a=new gs(new Float32Array(t*i),i);a.setUsage(_t),e.setAttribute(r,a),n[r]=a}return n},w3=class{constructor(e,t,n,r=5){let i=this.g=new td;i.index=e.index;for(let t of[`position`,`uv`,`normal`,`color`])e.attributes[t]&&i.setAttribute(t,e.attributes[t]);this.at=C3(i,n),this.max=n,this.n=0,this.mesh=new fs(i,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r}add(e,t,n,r,i,a,o,s,c,l,u,d=0,f=0,p=0){if(this.n>=this.max)return;let m=this.n++*4,h=this.at,g=h.iP.array;g[m]=e,g[m+1]=t,g[m+2]=n,g[m+3]=r,g=h.iS.array,g[m]=i,g[m+1]=a,g[m+2]=o,g[m+3]=s,g=h.iC.array,g[m]=c[0],g[m+1]=c[1],g[m+2]=c[2],g[m+3]=l,g=h.iT.array,g[m]=u,g[m+1]=d,g[m+2]=f,g[m+3]=p}end(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e in this.at){let t=this.at[e];t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}this.n=0}},T3=(e=40)=>{let t=[],n=[],r=[];for(let r=0;r<=e;r++)for(let i=0;i<=4;i++){let a=(r/e-.5)*Math.PI*1.5,o=.38+.62*i/4;t.push(Math.sin(a)*o,0,Math.cos(a)*o),n.push(i/4,r/e)}for(let t=0;t<e;t++)for(let e=0;e<4;e++){let n=t*5+e;r.push(n,n+1,n+5,n+5,n+1,n+6)}let i=new ho;return i.setAttribute(`position`,new K(t,3)),i.setAttribute(`uv`,new K(n,2)),i.setIndex(r),i},E3=()=>{let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=(e,n,r)=>{t.save(),t.globalCompositeOperation=`lighter`,t.filter=r?`blur(${r}px)`:`none`,t.strokeStyle=t.fillStyle=e,t.lineCap=t.lineJoin=`round`,t.beginPath(),t.ellipse(128,168,46+n,48+n,0,0,7),t.fill();for(let[e,r,i,a,o]of[[94,140,74,62,22],[116,128,108,34,23],[140,128,146,36,23],[162,138,182,62,20],[88,182,42,138,24]])t.lineWidth=o+n*2,t.beginPath(),t.moveTo(e,r),t.lineTo(i,a),t.stroke();t.restore()};t.fillStyle=`#000`,t.fillRect(0,0,256,256),n(`#0f0`,10,12),n(`#f00`,0,2),t.globalCompositeOperation=`multiply`,t.strokeStyle=`#6f0`,t.lineWidth=5;for(let[e,n,r,i,a,o]of[[88,150,130,165,166,146],[96,172,130,190,164,168],[110,140,100,180,120,208]])t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(r,i,a,o),t.stroke();return new uc(e)},e6=`0123456789,!`,t6=()=>{let e=document.createElement(`canvas`);e.width=576,e.height=72;let t=e.getContext(`2d`);return t.font=`62px "Black Han Sans", "Arial Black", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`,[...e6].forEach((e,n)=>{t.lineWidth=10,t.strokeStyle=`#f00`,t.strokeText(e,n*48+24,40,40),t.globalCompositeOperation=`source-over`,t.fillStyle=`#ff0`,t.fillText(e,n*48+24,40,40)}),new uc(e)},n6={vertexShader:`attribute vec4 iP,iS,iC,iT; varying vec2 vU; varying vec4 vC; void main(){ vU=vec2((uv.x+iT.x)/12.,uv.y); vC=iC; vec4 m=viewMatrix*vec4(iP.xyz,1.); float k=clamp(-m.z/10.5,.3,1.5)*.82; m.xy+=vec2(position.x*iS.x+iS.z,position.y*iS.y)*k; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec2 vU; varying vec4 vC; uniform sampler2D uTex; void main(){ vec4 q=texture2D(uTex,vU); float a=q.a*vC.a; if(a<.02) discard; vec3 c=mix(vec3(.08,.04,.03),mix(vC.rgb,vec3(1.),smoothstep(.45,.95,vU.y)*.55),q.g); gl_FragColor=vec4(c,a); }`},r6=2600,i6=`attribute vec3 v; attribute vec4 q; attribute vec4 k; uniform float now,px; varying vec4 vC; void main(){ float a=(now-q.x)/q.y; if(a<0.||a>1.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=0.; return; } float t=(now-q.x); vec3 p=position+v*(1.-exp(-t*2.4))/2.4*1.6; p.y=max(.04,p.y-q.z*t*t*.5); vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(80.,q.w*(1.-a*.7)*px/-m.z); vC=vec4(k.rgb,(1.-a*a)*k.a); }`,a6={fist:0xffa630,blade:4175103,venom:6283322,fire:0xff6420,yin:0x9a5cff},o6=class e{static time={value:0};constructor(e,{sword:t}={}){this.root=new ci,e.add(this.root),this.list=[],this.now=0,this.shake=0,this.shades=[],this.lights=0;let n=new nl(1,1),r=new hc(1,40),i=new nl(2,2);r.rotateX(-Math.PI/2),i.rotateX(-Math.PI/2);let a=new gc(1,1,1,24,6,!0);a.translate(0,.5,0);let o=new gc(1,.28,1,24,8,!0);o.translate(0,.5,0);let s=new nl(1,1,8,1),c={uTex:{value:E3()}},l=p3(),u=this.B={cloud:new w3(r,S3(`cloud`,v3),24,2),frost:new w3(r,S3(`frost`,v3),8,2),warn:new w3(i,S3(`warn`,v3),60,3),ring:new w3(r,S3(`ring`,v3),90,4),slash:new w3(T3(),S3(`slash`,v3),110,6),flame:new w3(a,S3(`flame`,v3),120,6),beam:new w3(a,S3(`beam`,v3),40,5),whirl:new w3(o,S3(`whirl`,v3),30,6),palm:new w3(n,S3(`palm`,v3,c),20,7),crescent:new w3(n,S3(`crescent`,v3),12,7),bolt:new w3(s,S3(`bolt`,b3),60,8),ray:new w3(s,S3(`ray`,b3),24,8),trail:new w3(s,S3(`trail`,b3),340,6),glow:new w3(n,S3(`glow`,y3),300,8),star:new w3(n,S3(`star`,y3),160,9),sigil:new w3(r,S3(`sigil`,v3),10,3),petal:new w3(n,S3(`petal`,y3),420,7),bell:new w3(l.bell,S3(`bell`,v3),4,7),wave:new w3(l.wave,S3(`wave`,v3),14,6),palmH:new w3(l.flat,S3(`palm`,v3,c),20,7)};this.digits=new w3(n,new ml({...n6,uniforms:{uTex:{value:t6()}},transparent:!0,depthTest:!1,depthWrite:!1}),700,20),this.nums=[];let d=(e,t,n)=>{let r=new ws(e,new gl({vertexColors:!!e.attributes.color,emissive:n,emissiveIntensity:.55}),t);return r.frustumCulled=!1,r.count=0,r.userData.k=0,this.root.add(r),r};this.swords=d(t,200,7325951);let f=new _c(.34,1,5);f.translate(0,.5,0),this.ice=d(f,90,0x9a8cff),this.ice.material.transparent=!0,this.ice.material.opacity=.82,this.rock=d(new el(1,1),4,0xff5a1a),this.rock.material.color.set(5909018);for(let[e,t,n]of[[`dseg`,l.seg,320],[`dhead`,l.head,9]])this[e]=d(t,n,0),this[e].material.dispose(),this[e].material=m3();this.M=new sr,this.Q=new fn,this.E=new _r,this.V=new U,this.S=new U,this.C=new G;for(let e of Object.values(u))this.root.add(e.mesh);this.root.add(this.digits.mesh);let p=new ho;this.pa={};for(let[e,t]of[[`position`,3],[`v`,3],[`q`,4],[`k`,4]]){let n=new eo(new Float32Array(r6*t),t);n.setUsage(_t),p.setAttribute(e,n),this.pa[e]=n}this.pa.q.array.fill(-99),this.pm=new ml({vertexShader:i6,fragmentShader:`varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=pow(max(0.,1.-d),1.4)*vC.a; gl_FragColor=vec4(mix(vC.rgb,vec3(1.),smoothstep(.45,.0,d))*a*1.4,a*.25); }`,uniforms:{now:{value:0},px:{value:500}},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205});let m=new sc(p,this.pm);m.frustumCulled=!1,m.renderOrder=8,this.root.add(m),this.pi=0,this.pd=!1,this.cols={}}col(e){return this.cols[e]??=Array.isArray(e)?e:(()=>{let t=typeof e==`number`?e:a6[e]??0xffffff;return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]})()}sparks(e,t,n,r,i,{sp:a=6,up:o=3,life:s=.6,g:c=9,size:l=.16,r:u=.2}={}){let d=this.pa;for(let f=0;f<r;f++){let r=this.pi++%r6,f=Math.random()*6.283,p=a*(.3+Math.random()*.9),m=Math.random()*u;d.position.array.set([e+Math.sin(f)*m,t+Math.random()*.4,n+Math.cos(f)*m],r*3),d.v.array.set([Math.sin(f)*p,o*(.4+Math.random()),Math.cos(f)*p],r*3),d.q.array.set([this.now,s*(.6+Math.random()*.7),c,l*(.6+Math.random()*.8)],r*4),d.k.array.set([i[0],i[1],i[2],1],r*4)}this.pd=!0}number(e,t,n,r,{crit:i=!1,c:a=null,big:o=1}={}){this.nums.length>26&&!i&&Math.random()<.6||(this.nums.length>70&&this.nums.shift(),this.nums.push({x:e+(Math.random()-.5)*.7,y:t+.5+Math.random()*.3,z:n,s:String(r)+(i?`!`:``),t:0,crit:i,c:a||(i?[1,.72,.2]:[1,.95,.85]),big:o,vx:(Math.random()-.5)*1.4}))}run(e,t,n=0,r){this.list.push({t:-n,life:e,f:t,start:r})}ring(e,t,n,r,{life:i=.5,delay:a=0,y:o=.08,a:s=1}={}){let c=Math.random()*9;this.run(i,i=>this.B.ring.add(e,o,t,0,n,1,n,0,r,s,i,c),a)}flash(e,t,n,r,i,{life:a=.22,delay:o=0}={}){this.run(a,a=>this.B.glow.add(e,t,n,0,r*(.7+a),r*(.7+a),0,0,i,1,a),o)}slash(e,t,n,r,i,a,{tilt:o=0,life:s=.3,delay:c=0,flip:l=1,arc:u=1,a:d=1}={}){let f=Math.random()*9;this.run(s,s=>this.B.slash.add(e,t+.02,n,r,i*l*u,i,i,o,a,d,s,f),c)}shake2(e){this.shake=Math.min(1.1,Math.max(this.shake,e))}spawn(e,t){let n=this.col(e.e),r=e.delay||0,i=this.B,{x:a,z:o,r:s}=e,c=Math.random()*20;switch(e.fx){case`palm`:{let t=Math.sin(e.yaw),l=Math.cos(e.yaw);this.run(.62,r=>{let u=1-(1-r)**3;for(let d=0;d<3;d++){let f=Math.max(0,u-d*.13),p=1+f*(s-1.2),m=1.6+f*s*.42;i.palm.add(a+t*p,.25+m*.5,o+l*p,e.yaw,m*1.05,m*1.15,1,0,n,d?.35/d:1,r,c+d)}},r,()=>{this.shake2(e.foe?.25:.4),this.ring(a+t*1.2,o+l*1.2,3.2,n,{life:.35});for(let e=1;e<6;e++)this.sparks(a+t*e*s/6,.5,o+l*e*s/6,5,n,{sp:5,up:4})}),this.run(.4,e=>i.ring.add(a+t*s*.85,.09,o+l*s*.85,0,s*.5,1,s*.5,0,n,.9,e,c),r+.3);break}case`slash`:e.tilt=(e.tilt||0)*Math.min(1,3.4/s)*.8,this.slash(a,1.05,o,e.yaw,s,n,{tilt:e.tilt,delay:r,life:.34,flip:Math.random()<.5?1:-1}),e.arc>5&&this.slash(a,1.2,o,e.yaw+3.1,s,n,{tilt:-(e.tilt||0),delay:r+.05,life:.34});break;case`whirl`:this.run(e.life,(e,r)=>{let a=t.P;for(let e=0;e<2;e++)i.slash.add(a.x,.75+e*.6,a.z,this.now*14+e*2.6,s,s,s,.08-e*.16,n,.95,.28+.1*Math.sin(this.now*20+e),c+e);i.whirl.add(a.x,.05,a.z,0,s*.95,2.6,s*.95,0,n,.7,e,c,3,.8),Math.random()<.5&&this.sparks(a.x,.4,a.z,2,n,{sp:9,up:2,r:s})},r);break;case`rain`:{let t=Math.min(80,e.n);for(let e=0;e<t;e++){let t=Math.random()*6.283,c=Math.sqrt(Math.random())*s,l=a+Math.sin(t)*c,u=o+Math.cos(t)*c,d=r+.12+Math.random()*.85,f=Math.random()*6.28,p=1.1+Math.random()*.7;this.run(.95,e=>{let t=Math.min(1,e/.24),r=13*(1-t)**1.2+.25;this.solid(this.swords,l+(1-t)*2.2,r+.85*p,u-(1-t)*1.2,Math.PI/2+.14,f*.15,0,p*(e>.8?1-(e-.8)*5:1),n),t<1&&i.trail.add(l+(1-t)*2.2+.7,r+5,u-(1-t)*1.2-.4,.34,l+(1-t)*2.2,r+.8,u-(1-t)*1.2,0,n,.9,0)},d),e%3==0&&this.run(.3,t=>i.ring.add(l,.08,u,0,1.3,1,1.3,0,n,.8,t,e),d+.23,()=>this.sparks(l,.1,u,4,n,{sp:4,up:4}))}this.run(1.5,e=>i.ring.add(a,.07,o,0,s*1.05,1,s*1.05,0,n,.6,.35+e*.6,c),r),this.run(.02,()=>0,r+.4,()=>this.shake2(.3));break}case`pillar`:this.run(.75,e=>{let t=.7+.4*Math.min(1,e*5);i.flame.add(a,0,o,c,s*t,2.4+s*1.3,s*t,0,n,1,e,c),i.flame.add(a,0,o,c+2,s*.5*t,3.6+s*1.6,s*.5*t,0,n,1,e,c+5),i.glow.add(a,.8,o,0,s*3,s*3,0,0,n,.35,e)},r,()=>{this.ring(a,o,s*1.7,n,{life:.4}),this.sparks(a,.3,o,10,n,{sp:3.5,up:8,life:.8,r:s}),this.shake2(.16)});break;case`frost`:{this.run(2.4,e=>i.frost.add(a,.07,o,0,s,1,s,0,n,1,e,c),r);let e=[];for(let t=0;t<34;t++){let n=t*2.4,r=s*(.2+.78*Math.sqrt(t/34));e.push([Math.sin(n)*r,Math.cos(n)*r,.7+Math.random()*1.5*(.5+r/s),n,(Math.random()-.5)*.7,r/s])}this.run(2.3,t=>{for(let[n,r,i,s,c,l]of e){let e=Math.min(1,Math.max(0,(t*2.3-l*.22)/.12))*(t>.84?(1-t)/.16:1);e>.01&&this.solid(this.ice,a+n,0,o+r,c,s,c*.7,i*e,[.75,.86,1])}},r),this.ring(a,o,s*1.15,n,{delay:r,life:.6}),this.run(.02,()=>0,r,()=>{this.shake2(.4),this.sparks(a,.6,o,40,[.85,.93,1],{sp:11,up:4,r:2})});break}case`bolt`:for(let t=1;t<e.pts.length;t++){let[a,o]=e.pts[t-1],[s,l]=e.pts[t],u=Math.hypot(s-a,l-o);this.run(.34,e=>{i.bolt.add(a,1.2,o,1.5,s,1.1,l,0,n,1.2,e,c+t,u),t%2&&i.bolt.add(s,9,l,1.9,s,.1,l,0,n,1,e,c+t*3,9)},r+.05+t*.05,()=>{this.flash(s,1.1,l,3,n),this.sparks(s,.9,l,6,n,{sp:7})})}this.shake2(.25);break;case`cloud`:this.run(e.life,e=>{for(let t=0;t<4;t++)i.cloud.add(a,.1+t*.36,o,t*1.9+this.now*.1*(t%2?1:-1),s*(1.08-t*.1),1,s*(1.08-t*.1),0,n,.8-t*.1,e,c+t*3);Math.random()<.35&&this.sparks(a+(Math.random()-.5)*s,.2,o+(Math.random()-.5)*s,1,n,{sp:.5,up:2,g:-1,life:1.3,size:.3})},r);break;default:g3(this,e,t);break;case`qi`:{let t=Math.sin(e.yaw),l=Math.cos(e.yaw);this.run(e.life,r=>{let u=e.v*e.life*r;for(let d=0;d<(e.small?1:3);d++)i.slash.add(a+t*(u-d*1.1),.9,o+l*(u-d*1.1),e.yaw,s*1.35,s,s*1.25,.25-d*.05,n,d?.4:1.3,.55+r*.12,c);i.glow.add(a+t*u,1,o+l*u,0,s*2.4,s*1.6,0,0,n,.6,0),Math.random()<(e.small?.25:.8)&&this.sparks(a+t*u,.3,o+l*u,3,n,{sp:4,up:3,r:s})},r,()=>this.shake2(.25));break}case`tornado`:this.run(e.life,t=>{let r=t*e.life,l=a+(e.vx||0)*r,u=o+(e.vz||0)*r,d=e.low?1.9:7.5;i.whirl.add(l,0,u,0,s,d,s,.06*Math.sin(this.now*3),n,1.2,t,c,3.4,1.2),i.whirl.add(l,0,u,2,s*.6,d*.87,s*.6,.08*Math.cos(this.now*4),n,1,t,c+4,5,1.2),i.ring.add(l,.08,u,0,s*1.2,1,s*1.2,0,n,.5,.35+.2*Math.sin(this.now*9),c),Math.random()<.7&&this.sparks(l,.3,u,2,n,{sp:5,up:9,r:s,life:.9})},r);break;case`shade`:this.shades.push({t:-r,x0:e.x0,z0:e.z0,x:a,z:o,yaw:Math.atan2(a-e.x0,o-e.z0),n:this.shades.length}),this.slash(a,1,o,c,s,n,{delay:r+.18,tilt:Math.random()-.5,life:.3}),this.slash(a,1.1,o,c+3,s,n,{delay:r+.24,tilt:Math.random()-.5,life:.3});break;case`meteor`:this.run(r,e=>{let t=1-e,r=a+t*9,c=.6+t*20,l=o-t*6;this.solid(this.rock,r,c,l,this.now*5,this.now*3,0,1.5,[1,.55,.3]),i.trail.add(r+5,c+11,l-3.4,3.4,r,c,l,0,n,1.3,0),i.glow.add(r,c,l,0,7,7,0,0,n,1,0),i.warn.add(a,.09,o,0,s,1,s,0,n,.45,e,0,0,0),Math.random()<.8&&this.sparks(r,c,l,2,n,{sp:2,up:1,life:.6,size:.3})}),this.run(.02,()=>0,r,()=>{this.shake2(1),this.flash(a,1.5,o,s*2.4,n,{life:.35}),this.ring(a,o,s*1.4,n,{life:.7}),this.ring(a,o,s*.8,n,{life:.5,delay:.08}),this.sparks(a,.4,o,70,n,{sp:13,up:10,life:1,size:.3,r:2});for(let n=0;n<7;n++){let r=n*.9;this.spawn({fx:`pillar`,x:a+Math.sin(r)*s*.5,z:o+Math.cos(r)*s*.5,r:1.3,e:e.e,delay:.03*n},t)}});break;case`burst`:this.run(.02,()=>0,r,()=>{this.shake2(e.foe?.35:.65),this.ring(a,o,s*1.2,n,{life:.6}),this.ring(a,o,s*.8,n,{life:.45,delay:.06}),this.flash(a,1,o,s*1.2,n,{life:.3}),this.sparks(a,.4,o,36,n,{sp:12,up:6,r:1.4}),this.run(.5,e=>i.flame.add(a,0,o,0,s*(.25+e*.7),2.4,s*(.25+e*.7),0,n,.8,.2+e*.8,c))});break;case`orb`:this.run(e.life,(t,r,s)=>{let c=t*e.life,l=a+e.vx*c,u=o+e.vz*c;i.glow.add(l,.9,u,0,2.1,2.1,0,0,n,1.4,0),i.glow.add(l,.9,u,0,.9,.9,0,0,[1,.9,.9],1.2,0),i.trail.add(l-e.vx*.22,.9,u-e.vz*.22,.8,l,.9,u,0,n,.8,0),i.ring.add(l,.07,u,0,.8,1,.8,0,[1,.25,.2],.7,.4,1)},r);break;case`beam`:{let t=Math.sin(e.yaw),s=Math.cos(e.yaw);this.run(.5,r=>{i.ray.add(a+t,1.1,o+s,e.r*2.6,a+t*e.len,1.1,o+s*e.len,0,n,1.3,r,c),i.glow.add(a+t,1.2,o+s,0,4,4,0,0,n,1,r)},r,()=>{this.shake2(.45);for(let e=1;e<9;e++)this.sparks(a+t*e*2.8,.3,o+s*e*2.8,5,n,{sp:5,up:5})})}}}warn(e){let t={circle:0,cone:1,line:2}[e.shape],n=[1,.2,.1];if(t===2){let t=e.x+Math.sin(e.yaw)*e.len/2,r=e.z+Math.cos(e.yaw)*e.len/2;this.run(e.t,i=>this.B.warn.add(t,.1,r,e.yaw,e.r,1,e.len/2,0,n,1,i,0,2,0))}else this.run(e.t,r=>this.B.warn.add(e.x,.1,e.z,e.yaw,e.r,1,e.r,0,n,1,r,0,t,e.arc||0))}solid(e,t,n,r,i,a,o,s,c){let l=e.userData.k;l>=e.instanceMatrix.count||(e.userData.k++,e.setMatrixAt(l,this.M.compose(this.V.set(t,n,r),this.Q.setFromEuler(this.E.set(i,a,o,`YXZ`)),this.S.setScalar(s))),e.setColorAt(l,this.C.setRGB(...c)))}tick(t,n=t){this.now+=t,e.time.value=this.now,this.pm.uniforms.now.value=this.now,this.shake*=Math.exp(-7*n);for(let e=this.list.length-1;e>=0;e--){let n=this.list[e],r=n.t;if(n.t+=t,!(n.t<0)){if(r<=0&&n.start){let e=n.start;n.start=null,e()}n.t>=n.life?(this.list[e]=this.list[this.list.length-1],this.list.pop()):n.f(n.t/n.life,t,n)}}for(let e=this.nums.length-1;e>=0;e--){let t=this.nums[e];t.t+=n;let r=t.crit?.95:.7;if(t.t>r){this.nums.splice(e,1);continue}let i=t.t/r,a=t.t<.1?1.7-t.t*7:1,o=(t.crit?.66:.42)*t.big*a,s=t.y+1.5*(1-(1-i)**2.2),c=i>.6?(1-i)/.4:1;for(let e=0;e<t.s.length;e++)this.digits.add(t.x+t.vx*t.t,s,t.z,0,o,o*1.5,(e-(t.s.length-1)/2)*o*.62,0,t.c,c,e6.indexOf(t.s[e]))}for(let e=this.shades.length-1;e>=0;e--)(this.shades[e].t+=t)>.6&&this.shades.splice(e,1);for(let e in this.B)this.B[e].end();this.digits.end();for(let e of[this.swords,this.ice,this.rock,this.dseg,this.dhead])e.count=e.userData.k,e.visible=e.count>0,e.userData.k=0,e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0));if(this.pd){for(let e in this.pa)this.pa[e].needsUpdate=!0;this.pd=!1}}clear(){this.list.length=this.nums.length=this.shades.length=0}},s6=e=>e2[e]?.m??`p_`+e,c6=new Map,l6=e=>{let t=c6.get(e);return t||(t=fetch(new URL(`m/${e}.bin`,document.baseURI)).then(t=>{if(!t.ok)throw Error(e+` `+t.status);return t.arrayBuffer()}).then(v4),c6.set(e,t),t.catch(()=>c6.delete(e))),t},u6={stick:`w_stick`,staff:`w_staff`,jian:`w_jian`,dao:`w_dao`,spear:`w_spear`,great:`w_great`,fan:`w_fan`,scythe:`w_scythe`,gauntlet:`w_gauntlet`,dagger:`w_dagger`,flute:`w_flute`,whisk:`w_whisk`},d6=[[`sliceD`,1,.36],[`sliceH`,1.067,.36],[`chop`,1.067,.42],[`spin`,2.4,.5]],f6=[[`jab`,.8],[`cross`,.9],[`jab`,.8],[`slam`,1.2]],p6=e=>{let t=[e.z.boss],n=e.g.quests;for(let r=e.g.quest;r<n.length&&r<e.g.quest+8;r++)n[r].zone===e.id&&n[r].boss&&t.push(n[r].boss);return t},m6=(e,t,n)=>e===`gaebang`?(n?`m`:``)+(t>=18?`hero2`:t>=6?`hero1`:`hero0`):(n?`m_`:`s_`)+e,h6=e=>{let t=new ho;t.setAttribute(`position`,new eo(e.pos,3)),t.setAttribute(`normal`,new eo(e.nor,4,!0));let n=new Float32Array(e.col.length/4*3);for(let t=0,r=0;t<e.col.length;t+=4)for(let i=0;i<3;i++)n[r++]=(e.col[t+i]/255)**2.2;return t.setAttribute(`color`,new eo(n,3)),t.setIndex(new eo(e.idx,1)),t},g6=[.55,.8,1.5],_6=[1.5,.8,.55],v6=[.75,1.35,.6],y6=[1.25,1.08,.8],b6=[.6,.35,1.5],x6=[1,1,1],S6=[.75,.9,1.6],C6=class{constructor(e){let t=this.r=new n1({canvas:e,antialias:!0,powerPreference:`high-performance`});t.toneMapping=4,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=1,this.scene=new _i,this.cam=new wu(52,1,.3,260),this.yaw=0,this.pitch=.46,this.dist=9.6,this.look=new U,this.crowds={},this.poses=new Map,this.q={px:1,shadow:!0,grass:7e3},this.wm={},this.stop=0,this.zoom=0,this.tmp=new sr,this.tw=new sr,this.trail=0}async boot(){let[e,t,n,r]=await Promise.all([`anim_w`,`anim_m`,`props`,`w_jian`].map(l6));this.rigs={anim_w:new y4(e),anim_m:new y4(t)},this.hand={anim_w:e.head.hand,anim_m:t.head.hand},this.props=n,this.fx=new o6(this.scene,{sword:h6(r.a)})}heroModel(e=this.w.g){return m6(e.sect,e.hero.lv,e.man)}async crowd(e,t,n){if(this.crowds[e])return this.crowds[e];let r=await l6(t),i=r.head.rig?this.rigs[r.head.rig]:r.anim??=new y4(r),a=new T4(r.geo??=e3(r.a),i,n);return a.rig=r.head.rig,a.h=r.head.h||1.8,this.crowds[e]=a,this.scene.add(a.mesh),a.mesh.castShadow=this.q.shadow,a}async weapon(e){let t=u6[e];if(!t||this.wm[t])return;let n=h6((await l6(t)).a);if(this.wm[t]=new fs(n,this.wmat??=new gl({vertexColors:!0})),this.wm[t].matrixAutoUpdate=!1,this.wm[t].castShadow=this.q.shadow,this.wm[t].visible=!1,this.wm[t].frustumCulled=!1,this.scene.add(this.wm[t]),e===`gauntlet`){let e=this.wm[t+`L`]=this.wm[t].clone();e.matrixAutoUpdate=!1,e.frustumCulled=!1,this.scene.add(e)}}async enter(e,t=()=>{}){let n=this.crowds,r=e.z.safe?Object.entries(c0).map(([e,t])=>[`npc_`+e,t.m,1]):[...new Set([...e.kinds,...e.z.war?[`warlord`]:[],...p6(e)])].map(e=>[e,a0[e].m??e,a0[e].boss?1:a0[e].big?40:200]);for(let t of e.friends)r.push([`ally_`+t.id,s6(t.id),1]);for(let t of new Set([1,6,18].map(t=>m6(e.g.sect,t,e.g.man))))r.push([t,t,14]);e.z.war&&r.push([`troop`,e.g.sect===`hyeolgyo`?`bloodcult`:`guard`,20]);let i=0;await Promise.all(r.map(([,e])=>l6(e).then(()=>t(++i/r.length)))),await Promise.all(Object.values(e.g.hero.gear).filter(e=>e.type).map(e=>this.weapon(e.type)));for(let[e,t]of Object.entries(n))r.some(t=>t[0]===e)||(this.scene.remove(t.mesh),t.dispose(),delete this.crowds[e]);for(let[e,t,n]of r)await this.crowd(e,t,n);this.stage?.dispose(),this.stage=new u3(this.scene,this.props,e,{grass:this.q.grass,shadows:this.q.shadow}),this.fx.clear(),this.poses.clear(),this.hp=null,this.w=e;let a=e.P;e.bound(a),this.yaw=0,this.look.set(a.x,1.2,a.z),this.r.compile(this.scene,this.cam)}async ally(e){await this.crowd(`ally_`+e,s6(e),1)}thing(e,t){let n=this.things??={};return n[e]||(n[e]=new fs(a3(this.props,t),new gl({vertexColors:!0})),n[e].castShadow=!0,this.scene.add(n[e])),n[e].userData.on=!0,n[e].visible=!0,n[e]}quality(e){Object.assign(this.q,e),this.r.shadowMap.enabled=this.q.shadow;for(let e of Object.values(this.crowds))e.mesh.castShadow=this.q.shadow;this.stage&&(this.stage.sun.castShadow=this.q.shadow,this.stage.grassM&&(this.stage.grassM.count=Math.min(this.stage.grassM.instanceMatrix.count,this.q.grass)),this.scene.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})),this.size()}size(){let e=innerWidth,t=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio,2)*this.q.px),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.fov=e<t?66:52,this.cam.updateProjectionMatrix(),this.fx.pm.uniforms.px.value=t*Math.min(devicePixelRatio,2)*this.q.px/1.1}pose(e,t,n=`idle`){let r=this.poses.get(e);return r&&r.anim===t||(r=new b4(t).play(n,{at:Math.random()*2}),this.poses.set(e,r)),r}event(e){let t=this.fx,n=this.w,r=n.P;switch(e.k){case`hit`:{let n=t.col(e.e||`fist`);if(!e.quiet||Math.random()<.5){if(t.number(e.x,e.y+.3,e.z,e.dmg,{crit:e.crit,big:e.big?1.25:1}),t.B.star.n<60){let r=1.5+Math.random()+(e.crit?1.2:0),i=Math.random()*3;t.run(.16,a=>t.B.star.add(e.x,e.y,e.z,0,r,r,0,i,n,1,a))}t.sparks(e.x,e.y,e.z,e.crit?7:3,n,{sp:6,up:3,life:.4})}e.src===`p`&&(this.stop=Math.max(this.stop,e.crit||e.big?.045:.022),t.shake2(e.crit?.2:.09));break}case`dot`:Math.random()<.6&&t.number(e.x,e.y,e.z,e.dmg,{c:t.col(e.e),big:.7});break;case`kill`:{let n=t.col(e.e);t.sparks(e.x,.9,e.z,e.elite?16:6,n,{sp:7,up:5});let i=e.x,a=e.z;t.run(.7,e=>{let o=e*e,s=i+(r.x-i)*o,c=a+(r.z-a)*o,l=1+Math.sin(e*3.1)*1.8;t.B.glow.add(s,l,c,0,.7,.7,0,0,n,1,0)},.25);break}case`fx`:t.spawn(e,n);break;case`warn`:t.warn(e);break;case`swing`:{let n=t.col(e.e),r=e.n;r===3?(t.slash(e.x,1.1,e.z,e.yaw,e.r,n,{life:.34,tilt:.15}),t.slash(e.x,.9,e.z,e.yaw+3.1,e.r,n,{life:.36,delay:.04,tilt:-.1}),t.ring(e.x+Math.sin(e.yaw)*1.5,e.z+Math.cos(e.yaw)*1.5,e.r,n,{life:.4}),t.shake2(.3)):t.slash(e.x,1.05,e.z,e.yaw,e.r,n,{tilt:[.5,-.35,.12][r],flip:r===1?-1:1,life:.26});break}case`attack`:{let t=(n.g.hero.gear.weapon?.type===`gauntlet`?f6:d6)[e.n][0],r=this.hp?this.hp.anim.clips[t].d:1;this.hp?.play(t,{speed:r*.86/e.d,restart:!0,fade:.05,at:r*.12});break}case`cast`:this.hp?.play(e.clip,{speed:this.hp.anim.clips[e.clip].d/.62,restart:!0,fade:.06,at:.1}),t.ring(e.x,e.z,2.6,t.col(e.c??e.e),{life:.4,a:.8});break;case`ult`:{let n=t.col(e.c);this.cut=1,t.flash(r.x,1.3,r.z,9,n,{life:.35}),t.run(.9,e=>{t.B.beam.add(r.x,0,r.z,0,2.2*(1-e*.5),14,2.2*(1-e*.5),0,n,1.3,e,0,1)}),t.sparks(r.x,.2,r.z,40,n,{sp:5,up:10,life:1,g:4,r:1.4,size:.24}),t.shake2(.5);break}case`pour`:this.hp?.play(`raise`,{speed:3.6,restart:!0,fade:.06,at:.2}),e.cook.parts.forEach((e,n)=>{let i=t.col(e.e);for(let e=0;e<3;e++)t.run(.5,a=>{let o=a*9+(n*3+e)*.7;t.B.glow.add(r.x+Math.sin(o)*(1.6-a),1+a*2.4,r.z+Math.cos(o)*(1.6-a),0,1.3,1.3,0,0,i,1,0)})}),t.ring(e.x,e.z,4,t.col(e.cook.parts[0].e),{life:.5}),t.shake2(.35);break;case`burst`:this.hp?.play(`spinning`,{speed:1.5}),t.flash(e.x,1.2,e.z,12,[1,.85,.5],{life:.4}),t.ring(e.x,e.z,12,[1,.8,.4],{life:.7}),t.run(3.4,e=>{t.B.beam.add(r.x,0,r.z,t.now,1.7,9,1.7,0,[1,.75,.3],1,e,0,.9),t.B.whirl.add(r.x,0,r.z,0,2.6,3.4,2.6,0,[1,.8,.45],1,e,2,4,.9)}),t.shake2(.8);break;case`dash`:this.hp?.play(`roll`,{speed:3.6,restart:!0,fade:.05,at:.15});for(let n=0;n<4;n++)t.run(.3,r=>t.B.ring.add(e.x+Math.sin(e.yaw)*n*1.3,.08,e.z+Math.cos(e.yaw)*n*1.3,0,.9,1,.9,0,[.85,.9,1],.5,r,n),n*.05);break;case`level`:t.ring(r.x,r.z,9,[1,.85,.4],{life:.8}),t.run(1.6,e=>{t.B.beam.add(r.x,0,r.z,0,1.4,11,1.4,0,[1,.8,.35],1.2,e,0,1)}),t.sparks(r.x,.4,r.z,50,[1,.85,.4],{sp:4,up:9,life:1.2,g:5,r:1});break;case`ouch`:this.hp?.play(`hit`,{restart:!0,fade:.05}),t.shake2(e.heavy?.6:.3),t.number(r.x,1.9,r.z,e.dmg,{c:[1,.3,.25]}),this.hurt=1;break;case`gather`:case`got`:{let n=e.k===`gather`?[1,.85,.5]:e.gem?t.col(v0[e.gem.split(`:`)[0]].c):[1,.86,.45];t.sparks(r.x,.8,r.z,12,n,{sp:2.4,up:4,g:3,life:.7}),e.k===`gather`&&t.ring(r.x,r.z,2,n,{life:.4});break}case`flag`:t.ring(e.x,e.z,14,[.5,.75,1],{life:1}),t.run(2,n=>t.B.beam.add(e.x,0,e.z,0,2,16,2,0,[.5,.75,1],1.4,n,0,1)),t.shake2(.5);break;case`wardhit`:t.sparks(e.x,1,e.z,e.troop?2:6,[1,.7,.4],{sp:4});break;case`fallen`:t.ring(e.x,e.z,1.4,[.8,.8,.9],{life:.4,a:.5});break;case`dodge`:t.number(r.x,1.9,r.z,0,{c:[.6,.9,1]});break;case`troop`:this.poses.get(`t_`+e.i)?.play(Math.random()<.5?`sliceD`:`stab`,{restart:!0,fade:.06,speed:1.9});break;case`vendor`:this.crowd(`npc_merchant`,`merchant`,1);break;case`heal`:case`rice`:t.sparks(r.x,.4,r.z,16,[.6,1,.55],{sp:1.5,up:5,g:1,life:1});break;case`thud`:t.ring(e.x,e.z,1.1,[.8,.72,.6],{life:.3,a:.5});break;case`foeatk`:{let r=this.poses.get(e.id),i=n.foes.find(t=>t.id===e.id);if(r&&i){let n=r.anim.clips[i.d.clip];r.play(i.d.clip,{speed:n.d*.5/e.wt,restart:!0,fade:.08}),i.boss||i.d.big?t.warn({x:i.x,z:i.z,r:i.d.r*i.s+.9,shape:`circle`,yaw:0,t:e.wt}):t.run(e.wt,e=>t.B.star.add(i.x,i.y+1.9*i.s,i.z,0,.9,.9,0,e*2,[1,.35,.2],e,0))}break}case`bossmove`:{let t=this.poses.get(e.id),n={fan:`slash`,leap:`slam`,orbs:`raise`,graves:`slam`,beam:`raise`,call:`raise`}[e.mv];t?.play(n,{restart:!0,fade:.1,speed:1.3});break}case`ally`:if(this.poses.get(`a_`+e.id)?.play(e.clip,{restart:!0,fade:.06,speed:e.pet?1.3:1.9}),e.skill){let n=t.col(e.e);t.ring(e.x,e.z,3.4,n,{life:.5}),t.flash(e.x,1.2,e.z,5,n)}break;case`boss`:t.shake2(.6),t.ring(this.w.boss.x,this.w.boss.z,10,[1,.3,.2],{life:.9});break;case`bossdown`:t.flash(e.x,1.5,e.z,22,[1,.9,.7],{life:.7});for(let n=0;n<4;n++)t.ring(e.x,e.z,10+n*5,[1,.8,.5],{life:.9,delay:n*.12});t.sparks(e.x,1,e.z,120,[1,.8,.4],{sp:14,up:10,life:1.4,size:.3}),t.shake2(1.1),this.stop=.12;break;case`dead`:this.hp?.play(`death`,{restart:!0,fade:.1})}}frame(e,t=e,n=!0){let r=this.w,i=r.P,a=this.fx,o=this.crowds;_4.value+=t;for(let e of Object.values(o))e.begin();let s=o[this.heroModel(r.g)];this.hp&&this.hp.anim===s.anim||(this.hp=new b4(s.anim).play(`idle`));let c=this.hp;i.st===`run`&&i.sp>.6?c.play(`sprint`,{speed:i.sp/8.2,fade:.1}):i.st===`idle`&&(c.clip.loop||c.t>c.clip.d*.55||i.t>.25)?c.play(r.z.safe?`idle`:`guard`,{fade:.18}):i.st===`whirl`&&c.play(`spinning`,{speed:1.25,fade:.08}),c.update(e),i.st===`whirl`||i.burst;let l=i.burst>0?Math.min(1.1,i.burst*1.4)*.7:0,u=this.pyaw=i.yaw;s.add(i.x,l,i.z,u,c,1,0,0,i.sp+(i.st===`dash`?6:0)),this.shadow(i.x,i.z,.62);let d=r.g.hero.gear.weapon,f=d?.type,p=u6[f];p&&!this.wm[p]&&this.weapon(f);for(let[e,t]of Object.entries(this.wm))t.visible=e===p||e===p+`L`;let m=c.sample(),h=this.hand[s.rig],g=(e,t,n)=>{if(!e)return;let r=e.matrix;s.anim.bone(this.tmp,t,m[0],m[1],m[2]),r.makeRotationY(u).setPosition(i.x,l,i.z).multiply(this.tmp),this.tw.makeTranslation(n*(h[0]-.085),h[1]-.035,h[2]),r.multiply(this.tw),e.matrixWorldNeedsUpdate=!0};if(p&&(g(this.wm[p],13,1),g(this.wm[p+`L`],9,-1),this.wm[p]&&this.aura(d,this.wm[p].matrix,i,e)),i.st===`dash`)for(let e=1;e<4;e++)s.add(i.x-i.dx*e*.9,0,i.z-i.dz*e*.9,u,c,1,0,.45+e*.14,8,[.8,1,1.5]);for(let e of a.shades){if(e.t<0)continue;let t=Math.min(1,e.t/.16),n=this.pose(`sh`+e.n%8,s.anim);n.play(`sliceH`,{fade:0}),n.t=.2+e.t*1.2,s.add(e.x0+(e.x-e.x0)*t-Math.sin(e.yaw)*1.2,0,e.z0+(e.z-e.z0)*t-Math.cos(e.yaw)*1.2,e.yaw,n,1,0,.25+e.t,6,b6)}this.cam;for(let t of r.foes){let n=o[t.type];if(!n)continue;let i=this.pose(t.id,n.anim),s=i.anim.clips,c=t.d;t.st===`dead`?i.play(`death`,{fade:.08,speed:1.7}):t.st===`air`?i.play(s.air&&!n.rig?`air`:s.hit?`hit`:`idle`,{fade:.05}):t.st===`hit`?t.t<.03&&s.hit&&i.play(`hit`,{fade:.04,restart:i.t>.1}):t.st===`down`?i.play(s.hit?`hit`:`idle`):(t.st===`chase`||t.st===`idle`)&&(t.sp>.6?c.hop?(i.play(`cast`,{speed:0}),i.t=.42):i.play(`run`,{speed:Math.max(.6,t.sp/(n.rig?5:4.4)),fade:.15}):(i.name!==c.clip||i.done)&&i.play(s.guard&&t.aggro&&!c.hop?`guard`:`idle`,{fade:.2})),t.frozen<=0&&i.update(e);let l=t.st!==`dead`,u=c.hop&&t.sp>.6&&l?Math.abs(Math.sin(r.t*7+t.id))*.45:0,d=c.float&&l?c.float+Math.sin(r.t*2.4+t.id)*.15:0,f=t.frozen>0?g6:t.burn>0?_6:t.poison>0?v6:t.elite?y6:x6,p=t.st===`air`||t.st===`dead`&&t.y>.3?-Math.min(1.35,t.y*.75):t.st===`down`&&n.rig?-1.35*Math.max(0,1-t.t*1.5):0,m=t.born>0?t.born:0;n.add(t.x,t.y+u+d,t.z,t.yaw,i,t.s,t.flash*.32,Math.max(t.fade,m*.9),t.sp,f,p),t.fade<.5&&this.shadow(t.x,t.z,(t.d.big?1.9:.55)*t.s/(1+t.y*.4)),t.burn>0&&Math.random()<e*6&&a.sparks(t.x,.8,t.z,1,a.col(`fire`),{sp:.6,up:4,g:-2,size:.28}),t.elite&&l&&a.B.ring.add(t.x,.07,t.z,0,+t.s,1,+t.s,0,[1,.72,.2],.55,.45,t.id)}if(this.poses.size>420){let e=new Set(r.foes.map(e=>e.id));for(let t of this.poses.keys())typeof t==`number`&&!e.has(t)&&this.poses.delete(t)}for(let t of r.friends){let n=o[`ally_`+t.id];if(!n)continue;let i=this.pose(`a_`+t.id,n.anim);if(t.pet){t.act<=0&&i.play(t.sp>.6?`run`:`idle`,{fade:.15,speed:t.sp>.6?Math.max(.7,t.sp/6):1}),i.update(e);let o=t.d.fly?t.d.fly+Math.sin(r.t*2.2)*.2:0;n.add(t.x,o,t.z,t.yaw,i,t.d.s||1,0,0,t.sp),this.shadow(t.x,t.z,.8);let s=a.col(t.d.c);a.B.ring.add(t.x,.07,t.z,0,1.2,1,1.2,0,s,.5,.4,2),Math.random()<e*5&&a.sparks(t.x,o+.4,t.z,1,s,{sp:.8,up:1.6,g:-.5,life:1,size:.2})}else t.act<=0&&(t.sp>.6?i.play(`sprint`,{speed:t.sp/8,fade:.12}):(i.clip.loop||i.done||i.t>i.clip.d*.6)&&i.play(r.z.safe?`idle`:`guard`,{fade:.2})),i.update(e),n.add(t.x,0,t.z,t.yaw,i,1,0,0,t.sp),this.shadow(t.x,t.z,.6)}if(r.z.safe)for(let[e,n]of Object.entries(c0)){let r=o[`npc_`+e],a=this.pose(`n_`+e,r.anim),s=Math.hypot(i.x-n.x,i.z-n.z);a.play(s<4?`talk`:e===`master`?`sit`:`idle`,{fade:.4}),a.update(t);let c=s<5?Math.atan2(i.x-n.x,i.z-n.z):n.yaw;n.y2=n.y2===void 0?n.yaw:n.y2+Math.atan2(Math.sin(c-n.y2),Math.cos(c-n.y2))*Math.min(1,t*6),r.add(n.x,0,n.z,n.y2,a,1,0,0,0),this.shadow(n.x,n.z,.62)}if(o.troop)for(let t of r.troops){if(t.down>0)continue;let n=this.pose(`t_`+t.i,o.troop.anim);t.act<=0&&(t.sp>.6?n.play(`run`,{speed:t.sp/5,fade:.12}):(n.clip.loop||n.done)&&n.play(`guard`,{fade:.2})),n.update(e),o.troop.add(t.x,0,t.z,t.yaw,n,1,0,0,t.sp,r.g.sect===`hyeolgyo`?S6:x6),this.shadow(t.x,t.z,.55),a.B.ring.add(t.x,.07,t.z,0,.7,1,.7,0,[.4,.7,1],.5,.42,t.i)}if(r.vendor&&o.npc_merchant){let e=r.vendor,n=this.pose(`n_vendor`,o.npc_merchant.anim);n.play(Math.hypot(i.x-e.x,i.z-e.z)<4?`talk`:`idle`,{fade:.4}),n.update(t),o.npc_merchant.add(e.x,0,e.z,Math.atan2(i.x-e.x,i.z-e.z),n,1,0,0,0),this.shadow(e.x,e.z,.6),a.B.beam.add(e.x,0,e.z,0,1.2,12,1.2,0,[.8,.55,1],1.1,0,4,1),a.B.ring.add(e.x,.08,e.z,0,2,1,2,0,[.8,.55,1],.8,.4,3)}for(let e of Object.values(o))e.end();for(let e in this.things)this.things[e].visible=!1;if(r.items.forEach((e,t)=>{let n=this.thing(`it`+t,`bags`);n.position.set(e.x,.35+Math.sin(a.now*2+t)*.12,e.z),n.rotation.y=a.now;let r=[1,.82,.42];a.B.beam.add(e.x,0,e.z,0,.6,9,.6,0,r,1.4,0,t,1),a.B.ring.add(e.x,.08,e.z,0,1.6,1,1.6,0,r,.8,.4,t),a.B.glow.add(e.x,.7,e.z,0,1.6,1.6,0,0,r,.8,0)}),r.ward){let e=r.ward,t=this.thing(`ward`,e.cart?`cart`:`crate`);t.position.set(e.x,0,e.z),t.rotation.set(0,e.yaw,e.down>0?.35:0),t.scale.setScalar(e.cart?1.25:1.7);let n=e.hp/e.max>.35?[.45,.8,1]:[1,.35,.25];a.B.ring.add(e.x,.08,e.z,0,3,1,3,0,n,1,.4+.05*Math.sin(a.now*4),1),a.B.beam.add(e.x,0,e.z,0,1.4,10,1.4,0,n,.9,0,2,1)}for(let e of r.flags){let t=e.ours?[.35,.65,1]:[1,.25,.3];a.B.beam.add(e.x,0,e.z,0,1.6,18,1.6,0,t,1.3,0,e.i,1),a.B.sigil.add(e.x,.1,e.z,0,4,1,4,0,t,.6,.4,e.i,1)}for(let e of r.marks)e.st!==`dead`&&(a.B.beam.add(e.x,0,e.z,0,.7,14,.7,0,[1,.3,.2],1.3,0,e.id,1),a.B.sigil.add(e.x,.09,e.z,0,1.9,1,1.9,0,[1,.3,.2],.8,.4,e.id,4));for(let e of r.fates)if(!e.open){let t=e.kind===`book`?[.55,.8,1]:e.kind===`pill`?[.6,1,.55]:[1,.78,.35];a.B.beam.add(e.x,0,e.z,0,.9,20,.9,0,t,1.5,0,e.i,1),a.B.beam.add(e.x,0,e.z,0,1.6,9,1.6,0,t,.8,0,e.i+2,1),a.B.ring.add(e.x,.08,e.z,0,2.2,1,2.2,0,t,.9,.35+.15*Math.sin(a.now*2),e.i),a.B.glow.add(e.x,1.1+Math.sin(a.now*2)*.15,e.z,0,2.2,2.2,0,0,t,1,0)}for(let e of r.drops){let t=e.item?a.col(S1[e.item.q][1]):e.gem?a.col(v0[e.gem.split(`:`)[0]].c):{rice:[.95,1,.9],stone:[.55,.8,1],gold:[1,.8,.3]}[e.kind],n=.5+Math.abs(Math.sin(e.t*3))*.25;if(e.v>9){let r=Math.atan2(i.x-e.x,i.z-e.z),o=Math.min(2.4,e.v*.08);a.B.trail.add(e.x-Math.sin(r)*o,n,e.z-Math.cos(r)*o,.5,e.x,n,e.z,0,t,1,0)}e.kind===`item`&&e.item.q>0&&a.B.beam.add(e.x,0,e.z,0,.22,2+e.item.q*1.6,.22,0,t,1.4,0,0,1),a.B.glow.add(e.x,n,e.z,0,1.1,1.1,0,0,t,1.1,0),a.B.star.add(e.x,n,e.z,0,.9,.9,0,a.now*2,t,1,0)}{let e=r.portal,t=[.55,.75,1];a.B.ring.add(e.x,.08,e.z,0,1.7,1,1.7,0,t,.9,.38+.12*Math.sin(a.now*1.7),1),a.B.beam.add(e.x,0,e.z,a.now*.3,1.2,2.6,1.2,0,t,.8,0,3,1)}a.tick(e,t),this.camera(t,i),this.stage.update(i,this.cam),n&&this.r.render(this.scene,this.cam)}aura(e,t,n,r){if(e.up<7)return;let i=this.fx,a=e.up>=13?[1,.35,.3]:e.up>=10?[1,.78,.3]:[.45,.75,1],o=e.up>=13?1.25:e.up>=10?1:.75,s=this.av??=new U,c={gauntlet:.15,dagger:.5,great:1.35,spear:1.3,staff:1,scythe:1}[e.type]??.95;for(let e=0;e<5;e++)s.set(0,0,.12+(c-.12)*e/4).applyMatrix4(t),i.B.glow.add(s.x,s.y,s.z,0,.62*o,.62*o,0,0,a,.8+.2*Math.sin(i.now*6+e),0),e>2&&Math.random()<r*9*o&&i.sparks(s.x,s.y-.2,s.z,1,a,{sp:.7,up:1.4,g:-.5,life:.7,size:.16*o})}shadow(e,t,n){this.q.shadow||(this.blob??=this.mkBlob(),this.blob.add(e,.05,t,0,n,1,n,0,[0,0,0],1,0))}mkBlob(){let e=new this.fx.B.ring.constructor(this.fx.B.ring.g,new ml({vertexShader:this.fx.B.ring.mesh.material.vertexShader,fragmentShader:`varying vec3 vL; void main(){ gl_FragColor=vec4(0.,0.,0.,smoothstep(1.,.2,length(vL.xz))*.42); }`,transparent:!0,depthWrite:!1,uniforms:{uTime:o6.time}}),260,1);return this.scene.add(e.mesh),e}camera(e,t){this.blob&&this.blob.end();let n=1-Math.exp(-e*9),r=this.look;r.x+=(t.x-r.x)*n,r.z+=(t.z-r.z)*n,r.y=1.55,this.cut=Math.max(0,(this.cut||0)-e*1.6);let i=(this.dist+(t.burst>0?2.5:0)+Math.sin(this.cut*3.14)*2.2+(this.w.boss?1.2:0))*(this.zoomK??1)*(this.cam.aspect<1?1.15:1);this.cd=this.cd===void 0?i:this.cd+(i-this.cd)*Math.min(1,e*3);let a=Math.cos(this.pitch),o=this.fx.shake*.32,s=()=>(Math.random()-.5)*o;this.cam.position.set(r.x-Math.sin(this.yaw+Math.PI)*a*this.cd+s(),r.y+Math.sin(this.pitch)*this.cd+s(),r.z-Math.cos(this.yaw+Math.PI)*a*this.cd+s()),this.cam.lookAt(r.x,r.y,r.z)}},w6=e=>`#`+e.toString(16).padStart(6,`0`),T6={fist:`#ffae3a`,blade:`#5cc4ff`,venom:`#78e04a`,fire:`#ff6a2a`,yin:`#a56cff`},E6={palm:`<path d="M22 46V28a3 3 0 0 1 6 0V18a3 3 0 0 1 6 0v-2a3 3 0 0 1 6 0v3a3 3 0 0 1 6 0v18c0 10-5 15-12 15s-9-3-12-6l-8-11c-2-4 3-6 5-3z" fill="@"/>`,whirl:`<path d="M12 34C14 18 34 10 46 22 36 18 24 22 22 32zM52 30C50 46 30 54 18 42c10 4 22 0 24-10z" fill="@"/>`,rain:`<path d="M18 10l5 26-4 8-3-9zM33 14l5 30-4 9-4-10zM47 9l4 23-4 7-3-8z" fill="@"/>`,flame:`<path d="M32 8c3 12 16 16 15 30-1 11-8 17-15 17s-15-6-15-16c0-8 6-11 7-19 4 3 5 6 5 10 3-5 5-12 3-22z" fill="@"/>`,frost:`<path d="M32 8v48M11 20l42 24M53 20L11 44M26 13l6 6 6-6M26 51l6-6 6 6" stroke="@" stroke-width="5" fill="none"/>`,bolt:`<path d="M37 7L16 36h13l-5 22 24-31H34z" fill="@"/>`,miasma:`<path d="M14 42c-6-10 4-18 10-14 2-12 20-12 22 0 10-2 12 14 2 16H20c-3 0-5-1-6-2z" fill="@"/><circle cx="26" cy="36" r="3"/><circle cx="38" cy="36" r="3"/>`,qi:`<path d="M10 44C16 20 36 10 54 14 40 20 28 32 26 52 22 46 16 44 10 44z" fill="@"/>`,storm:`<path d="M10 14h44l-6 7H16zM18 25h30l-6 7H23zM25 36h18l-5 7h-9zM31 47h8l-6 10z" fill="@"/>`,shades:`<path d="M18 52l6-26 5 26zM32 54l7-38 7 38z" fill="@"/><circle cx="24" cy="20" r="5" fill="@"/><circle cx="39" cy="11" r="5" fill="@"/>`,meteor:`<path d="M54 8L30 28M56 20L38 34M44 6L24 24" stroke="@" stroke-width="4"/><circle cx="22" cy="42" r="13" fill="@"/>`,flower:((e,t,n)=>Array.from({length:e},(r,i)=>`<ellipse cx="32" cy="19" rx="${n}" ry="${t*.72}" fill="@" transform="rotate(${i*360/e} 32 32)"/>`).join(``))(5,13,8)+`<circle cx="32" cy="32" r="5" fill="#ffe9a0"/>`,taiji:`<circle cx="32" cy="32" r="22" fill="#10141c" stroke="@" stroke-width="3"/><path d="M32 10a22 22 0 0 1 0 44 11 11 0 0 1 0-22 11 11 0 0 0 0-22z" fill="@"/><circle cx="32" cy="21" r="3.5" fill="@"/><circle cx="32" cy="43" r="3.5" fill="#10141c"/>`,spear:`<path d="M10 54L44 20" stroke="@" stroke-width="5"/><path d="M56 8L50 28 36 14z" fill="@"/><path d="M14 30c10-2 16-8 18-18M34 50c2-10 8-16 18-18" stroke="@" stroke-width="2.5" fill="none"/>`,dragon:`<path d="M12 50c-4-14 10-18 18-14s14-2 10-9-16-2-14-9 18-10 26-2l4 7-9 1c4 10-2 19-13 19s-12 3-10 7H14z" fill="@"/><circle cx="46" cy="18" r="2.2" fill="#1a0f0c"/>`,lotus:`<path d="M32 12c7 9 7 21 0 32-7-11-7-23 0-32zM15 22c10 2 15 10 16 23C19 42 14 33 15 22zM49 22c1 11-4 20-16 23 1-13 6-21 16-23zM7 38c9-2 17 1 24 9-11 5-20 1-24-9zM57 38c-4 10-13 14-24 9 7-8 15-11 24-9z" fill="@"/>`,moon:`<path d="M40 8a24 24 0 1 0 14 34A20 20 0 1 1 40 8z" fill="@"/>`,drop:`<path d="M32 8c10 15 15 22 15 31a15 15 0 0 1-30 0c0-9 5-16 15-31z" fill="@"/><path d="M8 54c8-5 14 4 24 0s16-4 24 0" stroke="@" stroke-width="4" fill="none"/>`,sun:`<circle cx="32" cy="32" r="11" fill="@"/>`+Array.from({length:9},(e,t)=>`<path d="M32 5l4 12h-8z" fill="@" transform="rotate(${t*40} 32 32)"/>`).join(``),ray:`<path d="M6 40L58 16 12 50z" fill="@"/><circle cx="13" cy="44" r="7" fill="@"/>`,drunk:`<path d="M26 8h12v9c10 5 12 14 12 21 0 11-8 18-18 18s-18-7-18-18c0-7 2-16 12-21z" fill="@"/><path d="M20 40c8 5 16-5 24 0" stroke="#1a0f0c" stroke-width="3" fill="none"/>`,fist:`<path d="M16 26a5 5 0 0 1 9-3 5 5 0 0 1 9-1 5 5 0 0 1 9 1 5 5 0 0 1 8 4v12c0 9-7 16-17 16s-18-6-18-15z" fill="@"/><path d="M25 24v11M34 22v13M43 24v11" stroke="#1a0f0c" stroke-width="2"/>`,bell:`<path d="M32 8c4 0 6 3 6 6 9 4 10 14 10 24l6 10H10l6-10c0-10 1-20 10-24 0-3 2-6 6-6z" fill="@"/><path d="M26 51a6 6 0 0 0 12 0z" fill="@"/>`,hill:`<path d="M32 6v22M24 20l8 10 8-10" stroke="@" stroke-width="5" fill="none"/><path d="M6 56l16-22 8 10 8-12 20 24z" fill="@"/>`,bigsword:`<path d="M32 60l-9-12V8h18v40z" fill="@"/><path d="M14 14h36v6H14z" fill="@"/><path d="M32 12v40" stroke="#1a0f0c" stroke-width="2"/>`,burst:`<path d="M32 4l5 17 16-9-9 16 17 5-17 5 9 16-16-9-5 17-5-17-16 9 9-16-17-5 17-5-9-16 16 9z" fill="@"/>`,knife:`<path d="M8 40L40 12l4 4-28 32zM22 54L52 26l4 4-26 30zM6 24L24 6l4 4L12 30z" fill="@"/>`,eye:`<path d="M4 32c12-18 44-18 56 0-12 18-44 18-56 0z" fill="@"/><circle cx="32" cy="32" r="8" fill="#1a0f0c"/>`,note:`<path d="M24 46V14l26-6v30" stroke="@" stroke-width="4" fill="none"/><ellipse cx="18" cy="47" rx="8" ry="6" fill="@"/><ellipse cx="44" cy="39" rx="8" ry="6" fill="@"/>`,wave:`<path d="M4 48c10 0 12-28 30-32 12-2 20 6 18 14-5-7-14-5-15 2-1 9 9 16 23 16z" fill="@"/><path d="M4 56h56" stroke="@" stroke-width="4"/>`,dipper:`<path d="M8 14l12 6 9 9 9 8 16-2 4 16-17 4-3-18" stroke="@" stroke-width="2.5" fill="none"/>`+[[8,14],[20,20],[29,29],[38,37],[54,35],[58,51],[41,55]].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="4" fill="@"/>`).join(``)},eb={plum1:`flower`,plum2:`whirl`,plum3:`flower`,tai1:`palm`,tai2:`rain`,tai3:`taiji`,cloud1:`spear`,cloud2:`storm`,cloud3:`dragon`,lotus1:`qi`,lotus2:`lotus`,lotus3:`lotus`,blood1:`moon`,blood2:`drop`,blood3:`moon`,sun1:`ray`,sun2:`meteor`,sun3:`sun`,beg2:`drunk`,beg3:`dragon`,monk1:`fist`,monk2:`bell`,monk3:`palm`,heavy1:`hill`,heavy2:`rain`,heavy3:`bigsword`,seven1:`fist`,seven2:`hill`,seven3:`burst`,shade1:`knife`,shade2:`shades`,shade3:`eye`,song1:`note`,song2:`storm`,song3:`note`,wave1:`wave`,wave2:`whirl`,wave3:`dragon`,star1:`bolt`,star2:`dipper`,star3:`dipper`},tb=e=>{let t=y1[e];return t.c?w6(t.c):T6[t.e]},nb=(e,t,n=``)=>`<svg class="${n}" viewBox="0 0 64 64" style="background:radial-gradient(circle at 50% 40%,${e}66,#1a0f0c 78%)">${t.replaceAll(`@`,e)}</svg>`,rb=e=>{let t=y1[e],n=tb(e);return nb(n,E6[eb[e]??e]+(t.tier===3?`<circle cx="32" cy="32" r="29" fill="none" stroke="${n}" stroke-width="2" stroke-dasharray="6 4"/>`:``))},ib={stick:`<path d="M12 54L50 10l5 4-38 44z" fill="#c89a5a"/><path d="M44 12l9 8" stroke="#5a8a3a" stroke-width="4"/>`,staff:`<path d="M10 54L54 10" stroke="#8a4a2a" stroke-width="7"/><path d="M8 56l9-9M47 17l9-9" stroke="#e8b84a" stroke-width="8"/>`,jian:`<path d="M56 6L26 42l-4-4z" fill="#dfeaf4"/><path d="M16 34l14 14" stroke="#e8b84a" stroke-width="5"/><path d="M22 42L10 54" stroke="#7a3a2a" stroke-width="6"/>`,dao:`<path d="M56 6c2 14-10 28-26 38l-6-6C36 26 44 14 56 6z" fill="#dfeaf4"/><path d="M18 34l12 12" stroke="#e8b84a" stroke-width="5"/><path d="M22 42L10 54" stroke="#2a3a5a" stroke-width="6"/>`,spear:`<path d="M8 56L44 20" stroke="#8a5a34" stroke-width="5"/><path d="M58 6l-6 20-14-14z" fill="#dfeaf4"/><path d="M38 20l8 8-7 4-5-5z" fill="#d03a3a"/>`,great:`<path d="M58 6L34 44 20 30z" fill="#cfdcea"/><path d="M12 32l20 20" stroke="#b8843a" stroke-width="7"/><path d="M20 44L8 56" stroke="#3a2a22" stroke-width="8"/>`,fan:`<path d="M32 54L6 24A38 38 0 0 1 58 24z" fill="#e8dcc0" stroke="#8a5ad0" stroke-width="3"/><path d="M32 54L17 16M32 54V12M32 54l15-38" stroke="#5a4a6a" stroke-width="2"/>`,scythe:`<path d="M16 58L40 12" stroke="#4a2420" stroke-width="5"/><path d="M42 10C24 6 10 14 6 30 16 20 28 18 42 20z" fill="#e85a5a"/>`,gauntlet:`<path d="M18 56h26l4-26c2-10-6-8-7-2-1-14-8-12-9-2-1-12-9-11-9 0-3-9-10-6-8 4z" fill="#9a7a5e"/><path d="M16 46h31" stroke="#e8b84a" stroke-width="5"/>`,dagger:`<path d="M50 10L30 40l-6-6z" fill="#cfe8e2"/><path d="M18 32l14 14" stroke="#8fd6be" stroke-width="5"/><path d="M24 40L14 50" stroke="#1c4a40" stroke-width="7"/>`,flute:`<path d="M8 50L52 10l5 6-44 40z" fill="#3f8a6a"/><circle cx="24" cy="40" r="2"/><circle cx="32" cy="33" r="2"/><circle cx="40" cy="26" r="2"/>`,whisk:`<path d="M8 56l22-22" stroke="#6a4024" stroke-width="5"/><path d="M28 36C36 20 46 10 58 8 54 20 46 32 32 40z" fill="#f6f6fc"/>`},ab={armor:`<path d="M20 8l12 7 12-7 14 10-6 13-6-3 3 28H15l3-28-6 3L6 18z" fill="@"/><path d="M32 15v41M22 34h20" stroke="#1a0f0c" stroke-width="2.5"/>`,helm:`<path d="M8 42C8 18 22 10 32 10s24 8 24 32l-10 4H18z" fill="@"/><path d="M14 44h36" stroke="#ffe2a0" stroke-width="5"/><circle cx="32" cy="30" r="5" fill="#ffe2a0"/>`,boots:`<path d="M14 8h14v26c10 2 18 6 20 16H14zM34 14h10v16c8 2 12 5 14 12" fill="@"/><path d="M12 54h38" stroke="#1a0f0c" stroke-width="5"/>`,neck:`<path d="M10 8c0 26 12 32 22 34 10-2 22-8 22-34" stroke="@" stroke-width="5" fill="none"/><path d="M32 38l9 9-9 11-9-11z" fill="@"/>`,ring:`<circle cx="32" cy="40" r="16" fill="none" stroke="@" stroke-width="6"/><path d="M32 6l10 9-10 11-10-11z" fill="@"/>`},ob=[`#9a9284`,`#5fc060`,`#4aa0ff`,`#b868ff`,`#ffab2e`],sb=e=>nb(ob[e.q],e.slot===`weapon`?ib[e.type]:ab[e.slot]),cb=e=>nb(`#6a5a48`,e===`weapon`?ib.jian.replaceAll(/#[0-9a-f]{6}/g,`#6a5a48`):ab[e],`dimi`),lb=e=>{let[t,n]=e.split(`:`),r=w6(v0[t].c);return`<svg viewBox="0 0 64 64" style="background:radial-gradient(circle at 50% 45%,${r}55,#150c0a 75%)"><path d="M32 6l20 14v22L32 58 12 42V20z" fill="${r}"/><path d="M32 6l9 18H23zM12 20l11 4 9 34M52 20l-11 4-9 34M23 24h18" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" fill="none"/><text x="54" y="61" text-anchor="end" font-size="19" font-family="Black Han Sans" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">${n}</text></svg>`},ub=(e=`#ffce6a`)=>nb(e,`<path d="M24 8h16v8c8 4 10 12 10 20 0 12-8 20-18 20S14 48 14 36c0-8 2-16 10-20z" fill="@"/><path d="M22 6h20v7H22z" fill="#b5342a"/><circle cx="32" cy="38" r="8" fill="#fff" fill-opacity=".5"/>`),db=()=>nb(`#8fc8ff`,`<path d="M10 42l10-26 20-6 14 18-6 24-24 6z" fill="@"/><path d="M20 16l12 14 22-2M32 30l-8 28" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/>`),fb=e=>Math.floor(e).toLocaleString(`ko-KR`)+`냥`,pb=(e,t=0)=>(e*100).toFixed(t).replace(/\.0+$/,``)+`%`,mb=(e,t=document)=>t.querySelector(e),hb={hp:`최대 체력`,mp:`최대 내공`,atk:`공격력`,haste:`공격 속도`,move:`이동 속도`,crit:`치명타`,critd:`치명타 피해`,guard:`피해 감소`,regen:`초당 회복`,leech:`흡혈`,gold:`엽전`,def:`방어력`,area:`범위`,mpr:`내공 회복`,bowl:`동냥 솜씨`,thorns:`가시`,burn:`화염`,bolt:`벼락`,cdr:`재사용`},gb=(e,t=1)=>Object.entries(e).map(([e,n])=>`${hb[e]} ${n>=0?`+`:``}${pb(n*t,+(Math.abs(n*t)<.1))}`).join(`, `),_b=e=>{let t=d0(e.up);return[e.atk&&[`공격`,(e.atk*t).toFixed(1)],e.def&&[`방어`,(e.def*t).toFixed(1)],e.hp&&[`체력`,Math.round(e.hp*t)],e.mp&&[`내공`,Math.round(e.mp*t)]].filter(Boolean)},vb=e=>`★`.repeat(e),yb=e=>`<span class="wk">${`◆`.repeat(e)}${`◇`.repeat(5-e)}</span>`,bb=(e,t)=>`p/${e===`pet`?`p_`+t:e2[t].m}.webp`,xb=(e,t,n)=>`<button class="cell q${e.q}b ${n?`sel`:``}" data-m="${t}" aria-label="${uv(e)}">${sb(e)}${e.up?`<b class="u">+${e.up}</b>`:``}${e.lock?`<b class="lk">잠금</b>`:``}${e.sock?`<span class="so">${Array.from({length:e.sock},(t,n)=>`<i style="background:${e.gems[n]?w6(v0[e.gems[n].split(`:`)[0]].c):`#0006`}"></i>`).join(``)}</span>`:``}</button>`,Sb=(e,t)=>{let[n,r]=e.split(`:`);return`${v0[n][t===`weapon`?`w`:`a`][0]} +${pb(b0(n,+r,t),1)}`},Cb=(e,t,n=!0)=>{let r=t.gear[e.slot],i=r&&r!==e&&n?Object.fromEntries(_b(r)):null;return`<div class="ih"><span class="big q${e.q}b">${sb(e)}</span><div><b class="q${e.q}">${uv(e)}</b><small>${n0[e.slot]} · ${S1[e.q][0]} · ${e.lv}단${e.type?` · ${h1[C1[e.type].e].k}`:``}</small>${e.type===a1[t.sect].w?`<small class="up">문파 무기: 공격력 +10%, 문파 기운으로 벤다</small>`:``}</div></div><div class="sl">${_b(e).map(([e,t])=>{let n=i?t-(i[e]||0):0;return`<span>${e}<b>${t}${i&&Math.abs(n)>.05?`<em class="${n>0?`up`:`dn`}">${n>0?`▲`:`▼`}${Math.abs(n).toFixed(n%1?1:0)}</em>`:``}</b></span>`}).join(``)}${Object.entries(e.aff).map(([e,t])=>`<span>${r0[e][0]}<b>+${t}%</b></span>`).join(``)}</div>${e.sock?`<div class="gs">${Array.from({length:e.sock},(t,n)=>e.gems[n]?`<span><i class="gi">${lb(e.gems[n])}</i>${Sb(e.gems[n],e.slot)}</span>`:`<span class="no">빈 구멍</span>`).join(``)}</div>`:``}`},wb=(e,t)=>`<div class="tabs">${e.map(([e,n])=>`<button class="${e===t?`on`:``}" data-m="${e}">${n}</button>`).join(``)}</div>`,Tb=e=>`엽전 ${fb(e.gold)} · 강화석 ${e.stones}개`,Eb={sects(e,t){let n=this.sectOn||`gaebang`,r=!!this.manOn,i=this.e.tt,a=()=>{this.sectOn=n,this.manOn=r;let e=a1[n],t=sy(n,r),a=this.slots?.info(ly(n,r));i.className=`pe pick`,i.innerHTML=`<div class="pg"><h2>어느 문파의 제자인가</h2><div class="gr">${o1.map(e=>`<button data-t="${e}" class="${e===n?`on`:``}" style="--c:${w6(a1[e].col)}"><img src="p/${m6(e,10,r)}.webp" alt=""><b>${a1[e].n}</b>${[0,1].map(t=>[t,this.slots?.info(ly(e,t))]).filter(e=>e[1]).map(([e,t])=>`<i class="lvb">${e?`남`:`여`} ${t.lv}단</i>`).join(``)}</button>`).join(``)}</div></div><div class="pd" style="--c:${w6(e.col)}"><img src="p/${m6(n,10,r)}.webp" alt=""><div class="in"><h3>${e.n}</h3><div class="sx" role="group" aria-label="주인공 성별">${[0,1].map(e=>`<button data-sx="${e}" aria-pressed="${!!e===r}" class="${!!e===r?`on`:``}">${e?`남자`:`여자`}<small>${sy(n,e)}</small></button>`).join(``)}</div><p class="mo">"${e.motto}"</p><p><b>${t}</b> · ${cy(n,r)}<br>${C1[e.w].n}, ${h1[e.e].k}</p><p class="ps"><b>${e.pas[0]}</b> ${e.pas[1]}</p><div class="s3">${e.sk.map(e=>`<div>${rb(e)}<b>${y1[e].n}</b><small>${y1[e].d}</small></div>`).join(``)}</div><p class="ch"><b>이야기</b> ${hy(n,r).map((e,t)=>`${t+1}부 ${e}`).join(` · `)}</p><div class="r">${a?`<button data-go="load">이어서 하기<small>${a.lv}단 · ${a.act}부 ${a.title}</small></button><button class="g" data-go="new">처음부터</button>`:`<button data-go="new">${t}${(e=>e&&e!==8?`으로`:`로`)((t.charCodeAt(t.length-1)-44032)%28)} 시작</button>`}<button class="g" data-back="1">뒤로</button></div></div></div>`};a(),i.onclick=o=>{let s=o.target.closest(`button`);if(s){if(this.cb.snd(`ui`),s.dataset.t){n=s.dataset.t,!this.slots?.info(ly(n,r))&&this.slots?.info(ly(n,!r))&&(r=!r);let e=mb(`.gr`,i).scrollTop;a(),mb(`.gr`,i).scrollTop=e}else if(s.dataset.sx){r=s.dataset.sx===`1`;let e=mb(`.gr`,i).scrollTop;a(),mb(`.gr`,i).scrollTop=e}else if(s.dataset.back)t();else if(s.dataset.go){if(s.dataset.go===`new`&&this.slots?.info(ly(n,r))&&!s.dataset.ok){s.dataset.ok=1,s.textContent=`${a1[n].n} ${sy(n,r)} 처음부터 (지금 것은 첫 화면에서 되살릴 수 있음)`;return}i.className=`hide`,this.e.hud.classList.remove(`hide`),e(s.dataset.go,ly(n,r))}}}},bag(e,t=this.bs??={tab:`all`,id:null,sell:0}){let n=e.hero,r=()=>{this.cb.save(),this.bag(e,t)},i=[...n.bag,...Object.values(n.gear)].find(e=>e.id===t.id);!i&&t.tab!==`mat`&&(i=n.gear.weapon||n.bag[0],t.id=i?.id);let a=i&&n.gear[i.slot]===i,o=n.bag.filter(e=>t.tab===`all`||(t.tab===`acc`?[`neck`,`ring`].includes(e.slot):t.tab===`arm`?[`armor`,`helm`,`boots`].includes(e.slot):e.slot===t.tab)).sort((e,t)=>t.q-e.q||dv(t)-dv(e)),s=n.bag.filter(e=>!e.lock&&e.q<=t.sell&&!e.gems.length),c=e=>n.gear[e]?xb(n.gear[e],`i`+n.gear[e].id,n.gear[e].id===t.id):`<span class="cell none">${cb(e)}<small>${n0[e]}</small></span>`,l=t.tab===`mat`,u=Object.keys(n.gems).sort((e,t)=>t.split(`:`)[1]-e.split(`:`)[1]);this.modal(`가방`,`${Tb(n)}. 더 좋은 장비는 저절로 갈아입고, 박은 보석도 따라갑니다.`,`<div class="bagw"><div class="doll"><div class="dl">${c(`weapon`)}${c(`helm`)}${c(`armor`)}</div><div class="dp"><img src="p/${m6(e.sect,n.lv,e.man)}.webp" alt=""><b>전투력 ${n.power.toLocaleString()}</b></div><div class="dl">${c(`boots`)}${c(`neck`)}${c(`ring`)}</div><div class="st"><span>공격력<b>${n.atk.toFixed(0)}</b></span><span>방어력<b>${n.def.toFixed(0)}</b></span><span>체력<b>${n.maxHp}</b></span><span>내공<b>${n.maxMp}</b></span><span>치명타<b>${pb(n.crit)}</b></span><span>치명타 피해<b>${pb(n.critd)}</b></span><span>공격 속도<b>${pb(n.haste)}</b></span><span>쓰러뜨린 적<b>${n.kills.toLocaleString()}</b></span></div></div>
      <div class="inv">${wb([[`tall`,`전체`],[`tweapon`,`무기`],[`tarm`,`방어구`],[`tacc`,`장신구`],[`tmat`,`보석`]],`t`+t.tab)}<div class="cells">${l?u.map(e=>`<button class="cell ${t.gem===e?`sel`:``}" data-m="g${e}">${lb(e)}<b class="u">${n.gems[e]}</b></button>`).join(``)||`<p>보석이 없습니다. 정예와 두목이 떨굽니다.</p>`:o.map(e=>xb(e,`i`+e.id,e.id===t.id)).join(``)+Array.from({length:Math.max(0,Math.min(60-n.bag.length,30-o.length))},()=>`<span class="cell none"></span>`).join(``)}</div><div class="row ft">${l?`<button class="btn g" data-m="fa">셋씩 모두 합치기</button><button class="btn g" data-m="ff">보석 박으러 가기</button>`:`<span>${n.bag.length}/60칸</span><button class="btn g" data-m="q">${S1[t.sell][0]} 것까지</button><button class="btn" data-m="all" ${s.length?``:`disabled`}>${s.length}개 팔기 (${fb(s.reduce((e,t)=>e+fv(t),0))})</button>`}</div></div>
      <div class="det">${l?t.gem&&n.gems[t.gem]?`<div class="ih"><span class="big">${lb(t.gem)}</span><div><b>${x0(t.gem)}</b><small>${n.gems[t.gem]}개</small></div></div><p>무기에 박으면: ${Sb(t.gem,`weapon`)}</p><p>방어구와 장신구에 박으면: ${Sb(t.gem,`armor`)}</p><button class="btn" data-m="f1" ${n.gems[t.gem]>2&&+t.gem.split(`:`)[1]<6?``:`disabled`}>셋을 합쳐 한 급 올리기</button>`:`<p>보석을 고르세요. 셋을 합치면 한 급 위 보석이 됩니다.</p>`:i?Cb(i,n)+`<div class="row">${a?`<button class="btn g" data-m="fg">강화하러 가기</button>`:`<button class="btn" data-m="e">착용</button><button class="btn g" data-m="l">${i.lock?`잠금 풀기`:`잠그기`}</button><button class="btn g" data-m="s" ${i.lock?`disabled`:``}>팔기 ${fb(fv(i))}</button>`}</div>`:`<p>비어 있습니다.</p>`}</div></div>`,a=>{if(a[0]===`t`)t.tab=a.slice(1);else if(a[0]===`i`)t.id=+a.slice(1);else if(a[0]===`g`)t.gem=a.slice(1);else if(a===`e`)n.equip(i.id),this.cb.snd(`loot`),this.cb.gear?.();else if(a===`l`)i.lock=!i.lock;else if(a===`s`)n.sell(i.id),t.id=null;else if(a===`q`)t.sell=(t.sell+1)%4;else if(a===`all`){for(let e of s)n.sell(e.id);t.id=null,this.cb.snd(`loot`)}else if(a===`f1`)t.gem=T0(n,t.gem)||t.gem,this.cb.snd(`level`);else if(a===`fa`)E0(n)&&this.cb.snd(`level`);else if(a===`ff`)return this.smithy(e,{tab:`gem`,slot:`weapon`});else if(a===`fg`)return this.smithy(e,{tab:`up`,slot:i.slot});r()},{w:1080})},skills(e,t=this.ks??={}){let n=e.hero,r=e.sectSkills(),i=t.id&&n.skills[t.id]?t.id:t.id=n.slots[0]||r[0],a=e=>{let t=y1[e],r=n.skills[e],a=n.slots.indexOf(e);return`<button class="skc ${i===e?`sel`:``} ${r?``:`un`}" data-m="k${e}">${rb(e)}<b>${t.n}</b><small>${r?`${r}성${a>=0?` · ${a+1}번`:``}`:`모름`}</small></button>`},o=y1[i],s=n.skills[i]||0,c=Math.max(1,s),l=e.auto.off.includes(i),u=Object.keys(y1).filter(e=>!r.includes(e)&&(!y1[e].sect||n.skills[e])),d=e=>Math.round(o.mul*b1(e)*100);this.modal(`무공`,`같은 비급을 또 얻으면 한 성 오릅니다. 두목, 기연, 신비상인에게서 얻습니다.`,`<div class="skw"><div><p class="sub">${a1[e.sect].n} 고유 무공</p><div class="skg">${r.map(a).join(``)}</div><p class="sub">강호 무공</p><div class="skg">${u.map(a).join(``)}</div></div><div class="det"><div class="ih"><span class="big">${rb(i)}</span><div><b>${o.n}</b><small>${o.sect?a1[o.sect].n:`강호`} · ${h1[o.e].k}${o.tier?` · ${[`입문`,`중급`,`절기`][o.tier-1]}`:``}</small></div></div><p>${o.d}</p>${s?`<div class="mst">${Array.from({length:10},(e,t)=>`<i class="${t<s?`on`:``}" style="--c:${tb(i)}"></i>`).join(``)}</div><div class="sl"><span>경지<b>${s}성 / 10성</b></span><span>위력<b>공격력의 ${d(c)}%${s<10?`<em class="up">▲${d(c+1)-d(c)}%</em>`:``}</b></span><span>재사용<b>${(e=>(o.cd*x1(e)*(1-n.aff(`cdr`))).toFixed(1))(c)}초</b></span><span>내공<b>${o.mp}</b></span>${o.hpc?`<span>드는 체력<b>${pb(o.hpc,1)}</b></span>`:``}</div><p class="sub">단축 칸에 넣기</p><div class="row slots">${Array.from({length:12},(e,t)=>`<button class="cell ${n.slots[t]===i?`sel`:``}" data-m="s${t}">${n.slots[t]?rb(n.slots[t]):``}<b class="u">${t+1}</b></button>`).join(``)}</div><button class="btn ${l?`g`:``}" data-m="o">자동 사냥에서 ${l?`쓰지 않음`:`씀`}</button>`:`<p>${r.includes(i)?`이야기를 따라가면 배웁니다.`:`하늘색 빛기둥, 두목, 신비상인에게서 배웁니다.`}</p>`}</div></div>`,r=>{if(r[0]===`k`)t.id=r.slice(1);else if(r===`o`){let t=e.auto.off,n=t.indexOf(i);n>=0?t.splice(n,1):t.push(i)}else{let e=+r.slice(1),t=n.slots.indexOf(i);t>=0&&(n.slots[t]=n.slots[e]),n.slots[e]=i,n.slots=n.slots.filter(Boolean)}if(t.id&&!n.skills[t.id]){let n=t.id;return this.cb.save(),this.peek(e,t,n)}this.cb.save(),this.skills(e,t)},{w:980})},peek(e,t,n){let r=y1[n];this.skills(e,{id:null});let i=mb(`.det`,this.e.mod);i.innerHTML=`<div class="ih"><span class="big">${rb(n)}</span><div><b>${r.n}</b><small>${h1[r.e].k} · 아직 모르는 무공</small></div></div><p>${r.d}</p><p>${e.sectSkills().includes(n)?`이야기를 따라가면 배웁니다.`:`하늘색 빛기둥, 두목, 신비상인에게서 배웁니다.`}</p>`},recipes(e,t=`mix`){let n=e.bowl,r=e.hero;this.modal(`비급`,`잡탕 비급 ${n.known.size}/${yy.length} · 문파 비급 ${o1.flatMap(e=>a1[e].sk).filter(e=>r.skills[e]).length}/42`,wb([[`mix`,`잡탕 비급`],[`book`,`문파 비급첩`]],t)+(t===`mix`?`<p>쓰러뜨린 적의 기운이 그릇에 고입니다. 셋이 차면 휘저어 던지세요. 처음 만든 맛마다 공격력이 0.6% 영원히 오릅니다.</p><p>${g1.map(e=>`<span class="dot" style="background:${T6[e]}"></span>${h1[e].k}: ${Sy[e]}`).join(` `)}</p><div class="rec">${yy.map(e=>{let t=xy(e),r=n.known.has(t.id);return`<div class="${r?``:`u`}">${e.map(e=>`<span class="dot" style="background:${T6[e]}"></span>`).join(``)} ${r?t.name:`아직 모르는 맛`}<small>${r?t.desc:``}</small></div>`}).join(``)}</div>`:`<p>다른 문파의 비급도 가끔 신비상인의 보따리에서 나옵니다.</p>${o1.map(e=>{let t=a1[e];return`<p class="sub" style="color:${w6(t.col)};filter:brightness(.62)">${t.n}</p><div class="s3">${t.sk.map(e=>`<div class="${r.skills[e]?``:`u`}">${rb(e)}<b>${y1[e].n}${r.skills[e]?` ${r.skills[e]}성`:``}</b><small>${y1[e].d}</small></div>`).join(``)}</div>`}).join(``)}`),t=>this.recipes(e,t),{w:940})},crew(e,t=this.cs??={tab:`hero`,id:null}){let n=e.hero,r=t.tab===`pet`,i=r?r2:e2,a=r?e.pets:e.heroes,o=()=>{this.cb.crew(),this.cb.save(),this.crew(e,t)},s=t.tab===`pull`,c=()=>{let n=Object.keys(i).filter(t=>r||i[t].sect!==e.sect).sort((e,t)=>(a[t]!==void 0)-(a[e]!==void 0)||i[t].star-i[e].star),o=t.id&&i[t.id]?t.id:t.id=n[0],s=i[o],c=a[o]!==void 0,l=a[o]||0,u=y1[s.sk],d=n=>{let a=r?e.pet:e.team[n];return`<button class="ts" data-m="x${n}">${a?`<img src="${bb(t.tab,a)}" alt=""><b>${i[a].n}</b><small>누르면 쉬게 하기</small>`:`<b>빈자리</b>`}</button>`};return`<div class="crw"><div><div class="tm">${r?d(0):d(0)+d(1)}</div><div class="hg">${n.map(e=>`<button class="hc s${i[e].star} ${e===o?`sel`:``} ${a[e]===void 0?`un`:``}" data-m="h${e}"><img src="${bb(t.tab,e)}" loading="lazy" alt=""><i>${vb(i[e].star)}</i><b>${i[e].n}</b></button>`).join(``)}</div></div><div class="det"><img class="pt" src="${bb(t.tab,o)}" alt=""><h3>${s.n} <span class="s${s.star}t">${vb(s.star)}</span></h3><small>${s.t||`신수`}</small><p>"${s.d}"</p><p><b>${u.n}</b> ${u.d}</p>${r?`<p>함께 다니면: ${gb(s.b,1+l*.2)}</p>`:`<p>함께 다니면: 공격력 +${pb(.02*(s.star-2)*(1+l*.2),1)}</p>`}${c?`<p>각성 ${yb(l)}</p><div class="row">${r?`<button class="btn" data-m="p" ${e.pet===o?`disabled`:``}>${e.pet===o?`함께 다니는 중`:`데리고 다니기`}</button>`:[0,1].map(t=>`<button class="btn" data-m="t${t}" ${e.team[t]===o?`disabled`:``}>${t+1}번 자리</button>`).join(``)}</div>`:`<p>아직 만나지 못했습니다.</p>`}</div></div>`},l=t.pk||`hero`,u=e.free[l]?`공짜`:fb(i2.ten),d=i2.pity-(e.pity[l]||0);this.modal(`영웅과 신수`,`${Tb(n)} · 영웅 ${Object.keys(e.heroes).length}/${Object.keys(e2).length-1} · 신수 ${Object.keys(e.pets).length}/${Object.keys(r2).length}`,wb([[`hero`,`영웅`],[`pet`,`신수`],[`pull`,`뽑기`]],t.tab)+(s?`<div class="pu ${l}"><div class="pk"><button class="${l===`hero`?`on`:``}" data-m="ph">영웅 초빙</button><button class="${l===`pet`?`on`:``}" data-m="pp">신수 부르기</button></div><div class="fan">${Object.entries(l===`pet`?r2:e2).filter(([,t])=>t.star===5&&(l===`pet`||t.sect!==e.sect)).slice(0,7).map(([e,t])=>`<figure><img src="${bb(l,e)}" alt=""><figcaption>${t.n}</figcaption></figure>`).join(``)}</div><p>${vb(5)} ${pb(a2[5])} · ${vb(4)} ${pb(a2[4])} · ${vb(3)} ${pb(a2[3])}. 앞으로 ${d}번 안에 ${vb(5)}이 반드시 나옵니다. 열 번 뽑으면 ${vb(4)} 이상이 꼭 하나 나옵니다.</p><div class="row ce"><button class="btn" data-m="1" ${n.gold<i2.one?`disabled`:``}>한 번 (${fb(i2.one)})</button><button class="btn on" data-m="10" ${!e.free[l]&&n.gold<i2.ten?`disabled`:``}>열 번 (${u})</button></div><p class="fine">게임에서 번 엽전으로만 뽑습니다. 같은 이가 또 나오면 각성하고, 끝까지 각성한 뒤에는 강화석 5개를 받습니다.</p></div>`:c()),n=>{if([`hero`,`pet`,`pull`].includes(n))t.tab=n,t.id=null;else if(n===`ph`||n===`pp`)t.pk=n===`pp`?`pet`:`hero`;else if(n===`1`||n===`10`){let r=f2(e,l,n===`10`);if(r)return this.cb.crew(),this.cb.save(),this.reveal(r,()=>this.crew(e,t))}else n[0]===`h`?t.id=n.slice(1):n[0]===`t`?e.setTeam(+n[1],t.id):n===`p`?e.setPet(t.id):n[0]===`x`&&(r?e.setPet(null):e.setTeam(+n[1],null));o()},{w:1020})},reveal(e,t){let n=Math.max(...e.map(e=>e.d.star));this.cb.snd(n===5?`burst`:`level`),this.modal(`새 인연`,n===5?`전설이 부름에 답했다!`:`강호에 소문이 퍼졌습니다.`,`<div class="rv ${e.length===1?`one`:``} t${n}">${e.map((e,t)=>`<div class="rc s${e.d.star}" style="animation-delay:${t*.12}s"><img src="${bb(e.kind,e.id)}" alt=""><i>${vb(e.d.star)}</i><b>${e.d.n}</b><small>${e.fresh?`새로 만남`:e.stones?`강화석 5개`:`각성 ${e.up}단계`}</small></div>`).join(``)}</div><div class="row ce"><button class="btn" data-m="ok">좋다</button></div>`,()=>t(),{w:900,close:!1})},smithy(e,t=this.fs??={tab:`up`,slot:`weapon`}){this.fs=t;let n=e.hero,r=n.gear[t.slot],i=()=>{this.cb.save(),this.smithy(e,t)},a=`<div class="fp">${Object.keys(n0).map(e=>n.gear[e]?xb(n.gear[e],`z`+e,e===t.slot):`<span class="cell none">${cb(e)}</span>`).join(``)}</div>`,o=`<p>이 자리에 입은 장비가 없습니다.</p>`;if(r&&t.tab===`up`){let e=r.up>=15,i=f0(r),a=m0(r),s=p0(r),c=d0(r.up+1)/d0(r.up);o=`<div class="fu"><div class="anv ${t.fx||``}"><span class="big q${r.q}b">${sb(r)}</span><b>+${r.up}${e?``:`<em>→</em>+${r.up+1}`}</b></div><div class="det">${Cb(r,n,!1)}${e?`<p>끝까지 벼렸습니다.</p>`:`<div class="sl"><span>성공률<b>${pb(i)}${r.luck?` (정성 +${r.luck*10}%)`:``}</b></span><span>오르는 힘<b class="up">+${pb(c-1,1)}</b></span><span>값<b class="${n.gold<a?`dn`:``}">${fb(a)}</b></span><span>강화석<b class="${n.stones<s?`dn`:``}">${s?`${s}개 (가진 것 ${n.stones})`:`필요 없음`}</b></span></div><p class="fine">실패해도 단계는 내려가지 않고 부서지지 않습니다. 실패할 때마다 성공률이 10% 오릅니다. 7단, 10단, 13단에서 무기가 빛납니다.</p><div class="row"><button class="btn" data-m="go" ${n.gold<a||n.stones<s?`disabled`:``}>강화하기</button><button class="btn g" data-m="run" ${n.gold<a||n.stones<s?`disabled`:``}>성공할 때까지</button></div>`}</div></div>`}else if(r&&t.tab===`gem`){let e=Object.keys(n.gems).sort((e,t)=>t.split(`:`)[1]-e.split(`:`)[1]),t=ev(r);o=`<div class="fu"><div><div class="sk3">${Array.from({length:tv[r.slot]},(e,t)=>t>=r.sock?`<span class="hole shut">막힘</span>`:r.gems[t]?`<button class="hole" data-m="r${t}">${lb(r.gems[t])}<small>${Sb(r.gems[t],r.slot)}</small></button>`:`<span class="hole">빈 구멍</span>`).join(``)}</div><p class="fine">박은 보석을 누르면 다시 뺍니다. 빼는 데 돈이 들지 않습니다.</p>${r.sock<tv[r.slot]?`<button class="btn g" data-m="dr" ${n.gold<t?`disabled`:``}>구멍 하나 더 뚫기 (${fb(t)})</button>`:``}</div><div class="det"><p class="sub">${r.slot===`weapon`?`무기`:`방어구와 장신구`}에 박을 보석</p><div class="gl">${e.map(e=>`<button class="it" data-m="s${e}" ${r.gems.length>=r.sock?`disabled`:``}><i class="gi">${lb(e)}</i><b>${x0(e)} <small>${n.gems[e]}개</small></b><small>${Sb(e,r.slot)}</small></button>`).join(``)||`<p>가진 보석이 없습니다. 정예와 두목이 떨구고, 신비상인이 팝니다.</p>`}</div><button class="btn g" data-m="fa">셋씩 모두 합치기</button></div></div>`}else if(r){let e=n.bag.filter(e=>e.slot===t.slot&&r.up-1>e.up),i=n.bag.filter(e=>e.slot===t.slot&&e.up-1>r.up);o=`<p>강화 단계를 다른 장비로 옮깁니다. 옮길 때 한 단계 줄어듭니다.</p>${i.map(e=>`<button class="it" data-m="b${e.id}" ${n.gold<g0(e)?`disabled`:``}><b class="q${e.q}">${uv(e)}</b><small>${fb(g0(e))}</small><small>이것의 +${e.up}을 입은 장비에 +${e.up-1}로</small></button>`).join(``)}${e.map(e=>`<button class="it" data-m="a${e.id}" ${n.gold<g0(r)?`disabled`:``}><b class="q${e.q}">${uv(e)}</b><small>${fb(g0(r))}</small><small>입은 장비의 +${r.up}을 이것에 +${r.up-1}로</small></button>`).join(``)}${e.length+i.length?``:`<p>같은 자리의 장비가 가방에 없거나, 옮길 단계가 없습니다.</p>`}`}this.modal(`대장간`,Tb(n),wb([[`tup`,`강화`],[`tgem`,`소울 보석`],[`tinh`,`계승`]],`t`+t.tab)+a+o,a=>{if(t.fx=``,/^t(up|gem|inh)$/.test(a))t.tab=a.slice(1);else if(a[0]===`z`)t.slot=a.slice(1);else if(a===`go`||a===`run`){let i;for(let t=0;t<(a===`run`?40:1);t++){let t=h0(n,r,e.rng);if(!t||(i=t,t===`ok`))break}t.fx=i===`ok`?`ok`:`bad`,this.cb.snd(i===`ok`?`forge`:`ouch`),i===`ok`&&r.up>=10&&this.log(`${uv(r)} 강화 성공!`,`#ffd070`)}else if(a[0]===`s`)w0(n,r,a.slice(1))&&this.cb.snd(`loot`);else if(a===`dr`)nv(n,r)&&this.cb.snd(`forge`);else if(a[0]===`r`)(function(e,t,n){let r=t?.gems[n];return r?(t.gems.splice(n,1),S0(e,r),e.calc(),!0):!1})(n,r,+a[1]);else if(a===`fa`)E0(n)&&this.cb.snd(`level`);else{let e=n.bag.find(e=>e.id===+a.slice(1));(a[0]===`a`?_0(n,r,e):_0(n,e,r))&&this.cb.snd(`forge`)}i()},{w:900})},market(e,t=0){let n=e.hero,r=e.wares(),i=Math.max(0,300-(e.time-e.shelfAt)),a={book:`무공 비급`,pill:`단약`,gem:`소울 보석`,stone:`재료`};this.modal(`신비상인 묘월`,`"어디서 났냐고? 묻지 않는 게 값에 들어 있어." ${Tb(n)}`,`<div class="row"><img class="mp" src="p/merchant.webp" alt=""><p>${t?`길에서 만난 인연이라 모두 30% 깎아 줍니다. `:``}물건은 ${Math.ceil(i/60)}분 뒤에 저절로 바뀝니다.</p><button class="btn g" data-m="re" ${n.gold<400?`disabled`:``}>보따리 다시 풀기 (${fb(400)})</button></div><div class="mks">${r.map((e,r)=>{let i=Math.round(e.c*(1-t)),o,s,c;if(e.k===`book`){let t=y1[e.id],r=n.skills[e.id]||0;o=rb(e.id),s=t.n,c=`${t.sect?a1[t.sect].n+` 비급. `:``}${r?`${r}성에서 ${r+1}성으로`:`새로 배움`}. ${t.d}`}else if(e.k===`gear`){let t=n.gear[e.item.slot],r=dv(e.item)>(t?dv(t):0);o=sb(e.item),s=`<span class="q${e.item.q}">${uv(e.item)}</span>`,c=`<span class="${r?`up`:`dn`}">${r?`지금 것보다 좋음`:`지금 것보다 약함`}</span> ${_b(e.item).map(e=>e.join(` `)).join(`, `)}${e.item.sock?`, 구멍 ${e.item.sock}개`:``}, ${Object.entries(e.item.aff).map(([e,t])=>`${r0[e][0]} +${t}%`).join(`, `)}`}else if(e.k===`pill`){let t=i0.find(t=>t.id===e.id);o=ub(),s=t.n,c=`${t.d} ${t.f?gb(t.f):``}`}else e.k===`gem`?(o=lb(e.id),s=x0(e.id),c=`무기: ${Sb(e.id,`weapon`)} / 방어구: ${Sb(e.id,`armor`)}`):(o=db(),s=`강화석 ${e.n}개`,c=`6단부터 강화할 때 듭니다.`);return`<div class="mk ${e.sold?`out`:``}"><span class="big">${o}</span><div><small>${e.k===`gear`?n0[e.item.slot]:a[e.k]}</small><b>${s}</b><p>${c}</p></div><button class="btn" data-m="${r}" ${e.sold||n.gold<i?`disabled`:``}>${e.sold?`팔림`:fb(i)}</button></div>`}).join(``)}</div>`,n=>{if(n===`re`)e.reroll();else{let i=r[+n],a=i.c;i.c=Math.round(a*(1-t)),iv(e,i)&&(this.cb.snd(i.k===`pill`?`heal`:`loot`),this.cb.gear?.()),i.c=a}this.cb.save(),this.market(e,t)},{w:980})},autos(e,t){let n=e.auto,r=e.hero,i=(e,t,r)=>`<button class="tg ${n[e]?`on`:``}" data-m="${e}"><i></i><b>${t}</b><small>${r}</small></button>`;this.modal(`자동 사냥`,`사냥하는 동안 대신 해 줄 일을 고르세요.`,`<div class="row"><button class="btn ${t?`on`:``}" data-m="go">${t?`자동 사냥 멈추기`:`자동 사냥 시작`}</button></div><div class="tgs">${i(`pick`,`자동 줍기`,`떨어진 것이 어디 있든 날아옵니다`)}${i(`story`,`할 일 따라가기`,`줍기, 호위, 두목, 다음 장소까지 알아서 갑니다`)}${i(`pour`,`그릇 던지기`,`숟갈 셋이 차면 바로 던집니다`)}${i(`burst`,`무쌍난무`,`기세가 차면 바로 씁니다`)}${i(`boss`,`두목 부르기`,`결말 뒤 사냥터에서 두목을 거듭 부릅니다`)}</div><p class="sub">금창약 쓰는 때</p><div class="row">${[0,.25,.4,.6].map(e=>`<button class="btn ${n.potion===e?`on`:`g`}" data-m="v${e}">${e?`체력 ${e*100}% 아래`:`쓰지 않음`}</button>`).join(``)}</div><p class="sub">주울 때 바로 팔기</p><div class="row">${[`팔지 않음`,`낡은 것`,`쓸 만한 것까지`,`이름난 것까지`].map((e,t)=>`<button class="btn ${r.keep===t?`on`:`g`}" data-m="s${t}">${e}</button>`).join(``)}</div><p class="sub">자동으로 쓸 무공</p><div class="row">${r.slots.map(e=>`<button class="skc ${n.off.includes(e)?`un`:`sel`}" data-m="k${e}">${rb(e)}<b>${y1[e].n}</b><small>${n.off.includes(e)?`안 씀`:`씀`}</small></button>`).join(``)}</div>`,i=>{if(i===`go`)return this.shut(),this.cb.act(`auto`);if(i[0]===`v`)n.potion=+i.slice(1);else if(/^s\d$/.test(i))r.keep=+i[1];else if(i[0]===`k`){let e=i.slice(1),t=n.off.indexOf(e);t>=0?n.off.splice(t,1):n.off.push(e)}else n[i]=+!n[i];this.cb.save(),this.autos(e,t)},{w:820})},travel(e,t,n){let r=e.q,i={town:`#8fae52`,camp:`#c08a3a`,bamboo:`#74b04e`,grave:`#4a5876`,forest:`#c79fb4`,desert:`#e6c184`,coast:`#5ac0c8`,tomb:`#8c7a58`,marsh:`#8a2a2c`,rift:`#8a4a78`,war:`#c88a68`,peak:`#dfe8f4`},a=e.done?s0:e.route;this.modal(`길 떠나기`,e.done?`결말 뒤의 강호. 천마 환생 ${e.tier}번째, 모든 곳의 세기 ${e.zoneLv(`peak`)}단.`:`${a1[e.sect].n}의 이야기를 따라 길이 열립니다.`,`<div class="zn">${[`town`,...a].map((n,a)=>{let o=o0[n],s=a&&!e.can(n);return`<button data-m="${n}" ${s||n===t?`disabled`:``}><span class="sw" style="background:${i[n]}"></span><span><b>${s?`아직 갈 수 없는 곳`:o.n}</b><small>${s?`앞의 이야기를 먼저 끝내세요.`:`${o.sub}${a?`. ${o.foes.map(e=>a0[e].n).join(`, `)}`:``}`}</small></span><small>${n===t?`지금 여기`:r.zone===n||r.t===`talk`&&n===`town`?`<span class="dn">할 일이 있는 곳</span>`:a&&!s?`세기 ${e.zoneLv(n)}단`:``}</small></button>`}).join(``)}</div>`,e=>{this.shut(),n(e)},{w:700})}},e8=[...`1234567890-=`],t8=e=>({14:`열네`,17:`열일곱`})[e]??e+`개`,n8=(e,t=document)=>t.querySelector(e),r8=e=>[e.atk&&`공격 ${e.atk}`,e.def&&`방어 ${e.def}`,e.hp&&`체력 ${e.hp}`,e.mp&&`내공 ${e.mp}`,e.sock&&`구멍 ${e.sock}개`,...Object.keys(e.aff).length?[`옵션 ${Object.keys(e.aff).length}개`]:[]].filter(Boolean).join(` · `),i8=class{constructor(e,t){this.touch=document.body.classList.contains(`touch`),this.r=e,this.cb=t,e.innerHTML=`<div id="red"></div><div id="tags"></div><div id="hud" class="hide">
    <div id="me"><div class="pt"></div><div class="nm d sh"><span></span><small></small></div><div class="bar hp"><i></i><b></b></div><div class="bar mp"><i></i><b></b></div><div class="bar xp"><i></i></div></div><div id="purse" class="sh"></div>
    <div id="menu"><button data-a="bag">가방<kbd>I</kbd></button><button data-a="skills">무공<kbd>K</kbd></button><button data-a="recipes">비급<kbd>L</kbd></button><button data-a="crew">영웅<kbd>H</kbd></button><button data-a="forge">강화<kbd>U</kbd></button><button data-a="autos">자동 설정</button><button data-a="help">설정<kbd>Esc</kbd></button><button data-a="save">저장·나가기</button></div><button id="auto" data-a="auto">자동<kbd>G</kbd></button><div id="crew"></div>
    <canvas id="map" width="296" height="296"></canvas><div id="zone" class="sh"><b class="d"></b><span></span></div><div id="quest"><div class="t"></div><div class="n"></div><div class="p"><i></i></div><div class="h"></div><button data-a="boss" class="hide">두목 부르기</button></div><div id="task" class="hide sh"><b></b><div class="bar"><i></i></div></div><div id="ult"></div>
    <div id="boss" class="hide sh"><b class="d"></b><div class="bar"><i></i></div></div><div id="combo" class="hide"><b></b><span class="d sh">연참</span></div><div id="log" class="sh"></div>
    <button id="ask" class="hide" data-a="use"></button><div id="rage"><span class="sh"></span><div class="bar"><i></i></div></div>
    <div id="bar">${Array.from({length:12},(e,t)=>`<button class="sk ${t>5?`p2`:`p1`}" style="--x:${t%6+1+(t%6>2)}" data-s="${t}"></button>`).join(``)}<button id="bowl" data-a="pour"></button><button class="sk sm rg" data-a="burst"></button><button id="flip" aria-label="무공 칸 넘기기">1 / 2</button></div>
    <div id="stick"><i></i></div><div id="tb"><button class="a" data-h="atk">공격</button><button class="j" data-a="dash">경공</button><button class="q" data-a="potion">약</button></div></div>
    <div id="ban"></div><div id="dlg" class="hide pe"></div><div id="mod" class="hide pe"></div><div id="dead" class="hide pe"><b>쓰러졌다</b><span>엽전 한 줌을 흘렸습니다. 그릇은 멀쩡합니다.</span><button data-a="revive">다시 일어나기</button></div><div id="tt" class="hide pe"></div><div id="ld"><b>천하무쌍</b><div class="bar"><i></i></div><span>밥그릇 닦는 중</span></div>`,e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-a],[data-m]`);n&&!n.disabled&&(n.dataset.m?this.mod?.(n.dataset.m,n):e.detail!==0&&n.closest(`#tb,#bar`)||t.act(n.dataset.a))}),e.addEventListener(`pointerdown`,e=>{let n=e.target.closest(`#tb [data-a],#bar [data-a],#bar [data-s]`);n&&(e.preventDefault(),n.dataset.s?t.act(`skill`,+n.dataset.s):t.act(n.dataset.a))}),n8(`#flip`).addEventListener(`pointerdown`,e=>{e.preventDefault();let t=n8(`#bar`).classList.toggle(`two`);n8(`#flip`).textContent=t?`2 / 2`:`1 / 2`}),this.e={};for(let e of`hud.me.purse.map.zone.quest.boss.combo.log.ask.rage.bar.bowl.ban.dlg.mod.dead.tt.ld.red.tags.menu.stick.auto.crew.task.ult`.split(`.`))this.e[e]=n8(`#`+e);this.cx=this.e.map.getContext(`2d`),this.sk=[...e.querySelectorAll(`[data-s]`)],this.rg=n8(`.rg`),this.c={},this.tags=new Map,this.e.dlg.addEventListener(`click`,e=>{e.target.closest(`.sk2`)&&(this.lines.length=1),this.next()})}get open(){return!!this.lines||!this.e.mod.classList.contains(`hide`)||!this.e.tt.classList.contains(`hide`)||!this.e.dead.classList.contains(`hide`)||!this.e.ld.classList.contains(`hide`)}set(e,t,n,r){this.c[e]!==r&&(this.c[e]=r,n===`w`?t.style.transform=`scaleX(${r})`:t[n]=r)}load(e,t){this.e.ld.classList.toggle(`hide`,e>=1),n8(`i`,this.e.ld).style.transform=`scaleX(${Math.min(1,e)})`,t&&(n8(`span`,this.e.ld).textContent=t)}log(e,t){let n=document.createElement(`div`);for(n.innerHTML=e,t&&(n.style.color=t),this.e.log.append(n);this.e.log.children.length>6;)this.e.log.firstChild.remove();setTimeout(()=>n.remove(),6e3)}banner(e,t=``,n=`#ffe2a0`){this.e.ban.innerHTML=`<div class="sh"><b style="color:${n}">${e}</b><span>${t}</span></div>`,clearTimeout(this.bt),this.bt=setTimeout(()=>{this.e.ban.innerHTML=``},2500)}talk(e,t){this.lines?this.queue=[...this.queue||[],[e,t]]:(this.lines=e.slice(),this.done=t,this.at=0,this.line())}who(e){return a1[this.sect],e===`me`?[sy(this.sect,this.man),cy(this.sect,this.man),m6(this.sect,this.lv||1,this.man)]:c0[e]?[c0[e].n,c0[e].t,c0[e].m]:e2[e]?[e2[e].n,e2[e].t,e2[e].m]:[a0[e].n,``,a0[e].m??e]}line(){let[e,t]=this.lines[0],n=e===`me`,r=this.e.dlg;if(this.at=0,e===`nar`){r.className=`pe nar`,r.innerHTML=`<div class="b"><p>${t}</p><span class="g">눌러서 계속${this.touch?``:` (F)`}</span><button class="sk2">건너뛰기</button></div>`;return}let i=this.who(e);r.className=`pe`+(n?` r`:``),r.innerHTML=`<img src="p/${i[2]}.webp" alt=""><div class="b"><span class="w d">${i[0]}<small>${i[1]}</small></span><p>${t}</p><span class="g">눌러서 계속${this.touch?``:` (F)`}</span><button class="sk2">건너뛰기</button></div>`}next(){if(!this.lines)return;if(this.cb.snd(`ui`),this.lines.shift(),this.lines.length)return this.line();this.lines=null,this.e.dlg.className=`hide`;let e=this.done;this.done=null,e?.(),!this.lines&&this.queue?.length&&this.talk(...this.queue.shift())}modal(e,t,n,r,{w:i=760,close:a=!0}={}){let o=this.e.mod,s=o.dataset.t===e?n8(`.c`,o)?.scrollTop:0;o.dataset.t=e,o.className=`pe`,o.style.setProperty(`--w`,i+`px`),o.innerHTML=`<div class="w" role="dialog" aria-label="${e}"><header><h2>${e}</h2><p>${t}</p>${a?`<button class="x" data-m="close" aria-label="닫기">✕</button>`:``}</header><div class="c">${n}</div></div>`,s&&(n8(`.c`,o).scrollTop=s),this.canClose=a,this.mod=(e,t)=>{this.cb.snd(`ui`),e===`close`?this.close():r?.(e,t)}}close(){return this.canClose!==!1&&(this.shut(),!0)}shut(){this.e.mod.className=`hide`,this.e.mod.dataset.t=``,this.mod=null,this.canClose=!0}fate(e,t,n,r,i){let a={book:`무공 비급`,pill:`영약`,gear:`보물`}[e];this.modal(`기연: `+a,`${l0[e][t%3]}. 셋 가운데 하나만 고를 수 있습니다.`,`<div class="cards">${n.map((e,t)=>{if(e.kind===`book`){let n=y1[e.id],i=r.skills[e.id]||0;return`<button class="card" data-m="${t}"><span class="ic">${rb(e.id)}</span><b>${n.n}</b><small>${h1[n.e].k} · ${i?`${i}성에서 ${i+1}성으로`:`새 무공`}</small><p>${n.d}</p><span class="go">익힌다</span></button>`}if(e.kind===`pill`){let n=i0.find(t=>t.id===e.id);return`<button class="card" data-m="${t}"><span class="ic">${ub(n.f?`#ffce6a`:`#c8a0ff`)}</span><b>${n.n}</b><small>${n.bad||`영약`}</small><p>${n.d}</p><p>${n.f?gb(n.f):`운에 맡긴다`}</p><span class="go">삼킨다</span></button>`}let n=r.gear[e.item.slot],i=dv(e.item)-(n?dv(n):0);return`<button class="card" data-m="${t}"><span class="ic">${sb(e.item)}</span><small>${n0[e.item.slot]}</small><b class="q${e.item.q}">${uv(e.item)}</b><p>${r8(e.item)}</p><small>${i>0?`지금 것보다 좋습니다`:`지금 것보다 약합니다`}</small><span class="go">챙긴다</span></button>`}).join(``)}</div>`,e=>{this.shut(),i(n[+e])},{w:860,close:!1})}shop(e,t,n=0){let r=t.hero,i=Object.values(c0).find(t=>t.shop===e),a=()=>{this.cb.save(),this.shop(e,t)};if(e===`smith`)return this.smithy(t);if(e===`merchant`)return this.market(t,n);if(e===`healer`){let e=t.fates.bought||0,n=Math.round(150*1.45**e),o=20-r.potions;this.modal(`약방`,`${i.n}: "외상은 안 돼요. 손목은 봐 드릴게요." 엽전 ${fb(r.gold)}`,`<div class="it"><b>금창약 (가진 것 ${r.potions}개)</b><span class="row"><button class="btn" data-m="p" ${r.gold<12||o<1?`disabled`:``}>12냥</button><button class="btn g" data-m="P" ${r.gold<12*o||o<1?`disabled`:``}>스무 개 채우기</button></span><small>체력 45%와 내공 30%를 바로 채운다.</small></div>${i0.filter(e=>e.f&&!e.bad).map(e=>`<div class="it"><b>${e.n}</b><button class="btn" data-m="e${e.id}" ${r.gold<n?`disabled`:``}>${fb(n)}</button><small>영원히 ${gb(e.f)}. 살 때마다 값이 오른다.</small></div>`).join(``)}`,i=>{i===`p`?(r.gold-=12,r.potions++):i===`P`?(r.gold-=12*o,r.potions=20):(r.gold-=n,t.fates.bought=e+1,r.drink(i0.find(e=>e.id===i.slice(1)),t.rng),this.cb.snd(`heal`)),a()},{w:660})}else{let e=(t.done?s0:t.route).filter(e=>t.can(e));this.modal(`객잔`,`${i.n}: "소문은 비싸. 특히 맞는 소문은." 엽전 ${fb(r.gold)}`,`<p>소문을 사면 그 사냥터에 새 기연 세 곳이 다시 나타납니다.</p>${e.map(e=>{let n=180+t.zoneLv(e)*30,i=[0,1,2].filter(n=>t.fates[e+n]).length;return`<div class="it"><b>${o0[e].n}의 소문</b><button class="btn" data-m="${e}" ${r.gold<n||!i?`disabled`:``}>${i?fb(n):`새 소문 없음`}</button><small>찾은 기연 ${i}/3</small></div>`}).join(``)||`<p>아직 다녀온 사냥터가 없습니다.</p>`}`,e=>{r.gold-=180+t.zoneLv(e)*30;for(let n=0;n<3;n++)delete t.fates[e+n];this.cb.snd(`loot`),a()},{w:660})}}help(e,t){this.modal(`설정과 조작`,`진행은 문파마다 따로, 이 기기에 저절로 저장됩니다.`,`<div class="two"><div><p class="sub">조작</p><div class="keys"><b>왼쪽 누르기</b><span>땅은 걷기, 적은 공격, 사람과 기연은 말 걸기. 누르고 있으면 이어집니다</span><b>Shift + 왼쪽</b><span>제자리에서 공격</span><b>WASD, J</b><span>키보드로 움직이기, 공격</span><b>1 ~ 6</b><span>무공</span><b>E</b><span>그릇 휘젓기 (숟갈 셋)</span><b>R</b><span>무쌍난무 (기세가 가득 찼을 때)</span><b>Space</b><span>경공. 피하는 동안 맞지 않습니다</span><b>Q</b><span>금창약</span><b>F</b><span>말 걸기, 기연 열기</span><b>G</b><span>자동 사냥</span><b>I K L H U</b><span>가방, 무공, 비급, 영웅과 신수, 강화</span><b>오른쪽 끌기</b><span>둘러보기</span></div></div><div><p class="sub">소리</p><div class="row"><label>크기 <input type="range" min="0" max="1" step="0.05" value="${e.vol}" id="vol"></label><button class="btn ${e.music?`on`:`g`}" data-m="music">음악 ${e.music?`켜짐`:`꺼짐`}</button></div><p class="sub">화질</p><div class="row">${[`자동`,`높음`,`보통`,`낮음`,`아주 낮음`].map((t,n)=>`<button class="btn ${e.q===n-1?`on`:`g`}" data-m="q${n-1}">${t}</button>`).join(``)}</div><p class="sub">그 밖에</p><div class="row"><button class="btn g" data-m="title">저장하고 나가기</button></div><p style="font-size:13px;color:#6a5140">모델: Quaternius, Kay Lousberg (CC0). 무협 의상과 이펙트, 소리는 이 게임을 위해 새로 만들었습니다.</p></div></div>`,n=>{n===`title`?(this.shut(),this.cb.act(`title`)):(t(n),this.help(e,t))},{w:820}),n8(`#vol`).addEventListener(`input`,e=>t(`vol`,+e.target.value))}title(e,t){let n=this.e.tt,r=this.slots.list(),i=this.slots.lost(),a=e=>{let{sect:t,man:n}=uy(e);return{n:a1[t].n,me:sy(t,n),img:`p/${m6(t,this.slots.info(e)?.lv??10,n)}.webp`,c:`#`+a1[t].col.toString(16).padStart(6,`0`)}},o=(e,r)=>{n.className=`hide`,this.e.hud.classList.remove(`hide`),t(e,r)};n.className=`pe`,this.e.hud.classList.add(`hide`),n.innerHTML=`<h1>천하<em>무쌍</em></h1>${r.length?`<h2>내 캐릭터 ${r.length}명</h2><div class="my">${r.map(e=>{let t=a(e.id);return`<button data-t="load" data-id="${e.id}" style="--c:${t.c}"><img src="${t.img}" alt=""><span><b>${t.n} ${t.me}</b><small>${e.lv}단 · ${e.done?`이야기 끝`:`${e.act}부 ${e.title}`}</small></span></button>`}).join(``)}</div>`:`<p>${t8(o1.length)} 문파, 저마다 다른 고향과 원수의 이야기. 고수와 신수를 거느리고 강호의 꼭대기에 서라.</p>`}<div class="r"><button data-t="new">${r.length?`새 캐릭터 만들기`:`문파 고르기`}</button></div>${i.length?`<div class="lost"><b>되살릴 수 있는 저장</b>${i.map((e,t)=>`<button data-t="back" data-id="${t}">${a(e.id).n} ${a(e.id).me} ${e.lv}단 되살리기</button>`).join(``)}</div>`:``}<span class="n">캐릭터마다 이 브라우저에 따로 저장됩니다.</span>`,n.onclick=n=>{let r=n.target.closest(`[data-t]`);r&&(r.dataset.t===`new`?this.sects(o,()=>this.title(e,t)):r.dataset.t===`back`?(this.slots.restore(i[+r.dataset.id]),this.title(e,t)):o(`load`,r.dataset.id))}}saved(e,t,n){let r=i=>{let a=this.slots.info(e.slot);this.modal(`저장과 나가기`,i,`<div class="sv"><img src="p/${m6(e.sect,e.hero.lv,e.man)}.webp" alt=""><div><b class="d">${a1[e.sect].n} ${sy(e.sect,e.man)}</b><p>${a.lv}단 · ${a.done?`이야기 끝`:`${a.act}부 ${a.title}`} · 이야기 ${a.pct}%</p><p>${t?`창을 그냥 닫아도 여기서부터 이어집니다. 15초마다 저절로 저장됩니다.`:`이 브라우저가 저장을 막고 있습니다. 창을 닫으면 진행이 사라집니다. 시크릿 창이라면 보통 창에서 열어 주세요.`}</p><div class="row"><button class="btn" data-m="title">저장하고 나가기</button><button class="btn g" data-m="again">지금 저장</button><button class="btn g" data-m="x">계속 하기</button></div></div></div>`,e=>{e===`title`?(this.shut(),this.cb.act(`title`)):e===`again`?(t=n(),r(t?`방금 저장했습니다.`:`저장하지 못했습니다.`)):this.close()})};r(t?`저장했습니다.`:`저장하지 못했습니다.`)}hud(e,t,n){let r=e.g,i=r.hero,a=e.P,o=this.set.bind(this),s=this.e;this.realm=i.realm,this.sect=r.sect,this.man=r.man,this.lv=i.lv;let c=t.heroModel(r);this.c.pt!==c&&(this.c.pt=c,n8(`.pt`,s.me).style.backgroundImage=`url(p/${c}.webp)`),o(`rl`,n8(`.nm span`),`textContent`,_1[i.realm][1]),o(`lv`,n8(`.nm small`),`textContent`,`${a1[r.sect].n} ${i.lv}단`),o(`hpw`,n8(`.hp i`),`w`,(i.hp/i.maxHp).toFixed(3)),o(`hpt`,n8(`.hp b`),`textContent`,`${Math.ceil(i.hp)} / ${i.maxHp}`),o(`mpw`,n8(`.mp i`),`w`,(i.mp/i.maxMp).toFixed(3)),o(`mpt`,n8(`.mp b`),`textContent`,`${Math.floor(i.mp)}`),o(`xpw`,n8(`.xp i`),`w`,(i.lv>=99?1:i.xp/av(i.lv)).toFixed(3)),o(`gold`,s.purse,`innerHTML`,`엽전 <b>${fb(i.gold)}</b> <span>금창약 <b>${i.potions}</b>개${this.touch?``:` (Q)`}</span>`),o(`auto`,s.auto,`className`,n?`on`:``),this.friends(e),o(`zn`,n8(`b`,s.zone),`textContent`,e.z.n),o(`zs`,n8(`span`,s.zone),`textContent`,e.z.sub);let l=r.q,u={kill:`명`,fate:`곳`,gather:`개`,hunt:`명`,guard:`초`,flags:`곳`,escort:`%`,combo:`연참`}[l.t],d=u&&(l.zone===e.id||r.count)?[Math.floor(r.count),l.c]:null;o(`qt`,n8(`.t`,s.quest),`textContent`,l.t===`free`?`강호 유람`:`${l.act+1}부 ${l.ch%6+1}장 ${l.title} · ${l.zone?o0[l.zone].n:`버들골`}`),o(`qn`,n8(`.n`,s.quest),`textContent`,l.n+(d?` ${d[0]}/${d[1]}${u}`:``)),o(`qp`,n8(`.p i`,s.quest),`w`,d?Math.min(1,d[0]/d[1]):0),o(`qh`,n8(`.h`,s.quest),`textContent`,l.t===`escort`&&l.zone===e.id?`수레 곁에 있어야 움직입니다.`:l.t===`free`?`천마 환생 ${r.tier}번째. 두목을 불러 겨루세요.`:l.zone&&l.zone!==e.id?`푸른 문에서 길을 떠나세요.`:l.t===`talk`&&!e.z.safe?`푸른 문으로 마을에 돌아가세요.`:``),o(`qb`,n8(`button`,s.quest),`className`,l.t===`free`&&!e.z.safe&&!e.boss?``:`hide`);let f=e.ward?[e.ward.down>0?`${e.ward.n} 수리 중`:e.ward.n,e.ward.hp/e.ward.max,`ward`]:e.z.war?[e.morale>=80?`사기 드높음: 모두의 공격력 +15%`:`정파 연합의 사기`,e.morale/100,`war`]:null;o(`tks`,s.task,`className`,f&&!e.boss?`sh `+f[2]:`hide`),f&&(o(`tkn`,n8(`b`,s.task),`textContent`,f[0]),o(`tkw`,n8(`i`,s.task),`w`,Math.max(0,f[1]).toFixed(3)));let p=e.boss;o(`bs`,s.boss,`className`,p?`sh`:`hide`),p&&(o(`bn`,n8(`b`,s.boss),`textContent`,a0[p.type].n),o(`bw`,n8(`i`,s.boss),`w`,Math.max(0,p.hp/p.max).toFixed(3))),o(`cb`,s.combo,`className`,e.hits>4?``:`hide`),e.hits>4&&this.c.cn!==e.hits?(this.c.cn=e.hits,n8(`b`,s.combo).textContent=e.hits,s.combo.style.transform=`scale(${1.12+Math.random()*.1}) rotate(-4deg)`):s.combo.style.transform=`rotate(-4deg)`,o(`rw`,n8(`i`,s.rage),`w`,(a.gauge/100).toFixed(2)),o(`rt`,n8(`span`,s.rage),`textContent`,a.gauge>=100?`무쌍난무 준비됨`:`기세`),o(`rgc`,this.rg,`className`,`sk sm rg`+(a.gauge>=100?``:` no`)),o(`rgh`,this.rg,`innerHTML`,`<svg viewBox="0 0 64 64" style="background:radial-gradient(#ffb03a,#7a1c10 75%)"><text x="32" y="43" text-anchor="middle" font-size="30" font-family="Black Han Sans" fill="#fff2cc">무쌍</text></svg><span class="k">R</span>`),this.sk.forEach((e,t)=>{let n=i.slots[t];this.c[`s`+t]!==(n||`-`)&&(this.c[`s`+t]=n||`-`,e.innerHTML=(n?rb(n)+`<span class="cd" style="transform:scaleY(0)"></span><span class="s sh"></span><span class="n">${y1[n].n}</span>`:``)+`<span class="k">${e8[t]}</span>`);let r=t>5?` p2`:` p1`;if(!n)return o(`sc`+t,e,`className`,`sk no`+r);let s=Math.max(0,a.cd[n]||0),c=y1[n];o(`sw`+t,e.children[1],`w2`,0),e.children[1].style.transform=`scaleY(${Math.min(1,s/(c.cd*x1(i.skills[n])*(1-i.aff(`cdr`)))).toFixed(2)})`,o(`st`+t,e.children[2],`textContent`,s>.05?s<1?s.toFixed(1):Math.ceil(s):``),o(`sc`+t,e,`className`,`sk`+r+(i.mp<c.mp?` low`:``))});let m=r.bowl,h=m.slots.join()+g1.map(e=>m.count[e]|0).join();if(this.c.bk!==h){this.c.bk=h;let e=m.full?xy(m.slots):null;s.bowl.className=m.full?`full`:``,s.bowl.setAttribute(`aria-label`,`그릇 휘젓기`),s.bowl.innerHTML=`${e?`<span class="nm sh">${m.known.has(e.id)?e.name:`새로운 맛!`}</span>`:``}<svg viewBox="0 0 108 92"><ellipse cx="54" cy="34" rx="48" ry="15" fill="#3a1f14"/>${[0,1,2].map(e=>{let t=m.slots[e],n=28+e*26;return`<circle cx="${n}" cy="${e===1?26:30}" r="13" fill="${t?T6[t]:`rgba(255,255,255,.08)`}" stroke="${t?`#fff6dc`:`rgba(255,255,255,.25)`}" stroke-width="2"/>${t?`<text x="${n}" y="${e===1?31:35}" font-size="14" font-family="Black Han Sans" text-anchor="middle" fill="#1d1008">${h1[t].n}</text>`:``}`}).join(``)}<path d="M5 36c14 14 84 14 98 0-1 28-18 48-34 50H39C23 84 6 64 5 36z" fill="#8a4a26" stroke="#4a2210" stroke-width="2"/><path d="M12 48c20 12 64 12 84 0" stroke="#c98a4a" stroke-width="3" fill="none"/><path d="M82 46l-5 12 6 8-4 9" stroke="#3a1a0c" stroke-width="2" fill="none"/>${g1.map((e,t)=>{let n=Math.min(1,(m.count[e]||0)/6);return`<rect x="${30+t*10}" y="59" width="7" height="12" fill="#3a1a0c"/><rect x="${30+t*10}" y="${71-12*n}" width="7" height="${12*n}" fill="${T6[e]}"/>`}).join(``)}</svg><span class="k sh">E</span>`}}friends(e){let t=e.friends.map(e=>e.id).join();this.c.fr!==t&&(this.c.fr=t,this.e.crew.innerHTML=e.friends.map(e=>`<button data-a="crew" title="${e.d.n}"><img src="p/${e.pet?`p_`+e.id:e.d.m}.webp" alt="${e.d.n}"><i></i></button>`).join(``)),e.friends.forEach((e,t)=>{let n=this.e.crew.children[t]?.lastChild;n&&this.set(`fc`+t,n,`w`,(1-Math.max(0,Math.min(1,e.sk/11))).toFixed(1))})}cutin(e,t,n){let r=this.e.ult;r.innerHTML=`<div style="--c:${w6(t)}"><img src="p/${n}.webp" alt=""><b>${e}</b></div>`,clearTimeout(this.ut),this.ut=setTimeout(()=>{r.innerHTML=``},1e3)}ask(e){let t=this.e.ask;this.c.ask!==e&&(this.c.ask=e,t.className=e?``:`hide`,e&&(t.innerHTML=`<kbd>F</kbd>${e}`))}minimap(e,t){let n=this.cx,r=e.z.R,i=148/Math.min(r,46),a=e.P,o=t.yaw;n.clearRect(0,0,296,296),n.save(),n.beginPath(),n.arc(148,148,146,0,7),n.clip(),n.translate(148,148),n.rotate(o),n.translate(-a.x*i,-a.z*i),n.strokeStyle=`#e2ac4a88`,n.lineWidth=4,n.beginPath(),n.arc(0,0,r*i,0,7),n.stroke();let s=(e,t,r,a)=>{n.fillStyle=a,n.beginPath(),n.arc(e*i,t*i,r,0,7),n.fill()};for(let t of e.foes)t.st!==`dead`&&!t.boss&&s(t.x,t.z,t.elite?6:3.5,t.elite?`#ffb02e`:`#e0564a`);for(let t of e.fates)if(!t.open){let e=Math.hypot(t.x-a.x,t.z-a.z),n=Math.min(1,132/i/e);s(a.x+(t.x-a.x)*n,a.z+(t.z-a.z)*n,9,{book:`#7ad0ff`,pill:`#8aff7a`,gear:`#ffd25a`}[t.kind])}let c=e.portal,l=Math.hypot(c.x-a.x,c.z-a.z)||1,u=Math.min(1,132/i/l);if(s(a.x+(c.x-a.x)*u,a.z+(c.z-a.z)*u,8,`#8ab4ff`),e.z.safe)for(let[t,n]of Object.entries(c0))s(n.x,n.z,7,e.g.q.npc===t?`#ffd23c`:`#f1e4c6`);for(let t of e.troops)t.down>0||s(t.x,t.z,3.5,`#6ab0ff`);for(let t of e.friends)s(t.x,t.z,5,`#9affc0`);let d=(e,t,n)=>{let r=Math.hypot(e.x-a.x,e.z-a.z)||1,o=Math.min(1,132/i/r);s(a.x+(e.x-a.x)*o,a.z+(e.z-a.z)*o,t,n)};for(let t of e.items)d(t,7,`#ffe27a`);for(let t of e.flags)d(t,9,t.ours?`#5aa0ff`:`#ff4a5a`);for(let t of e.marks)t.st!==`dead`&&d(t,9,`#ff6a2a`);e.ward&&d(e.ward,10,`#8fe0ff`),e.vendor&&d(e.vendor,9,`#d8a0ff`),e.boss&&s(e.boss.x,e.boss.z,12,`#ff3020`),n.restore(),n.save(),n.translate(148,148),n.rotate(o-a.yaw+Math.PI),n.fillStyle=`#fff`,n.beginPath(),n.moveTo(0,-13),n.lineTo(9,10),n.lineTo(0,5),n.lineTo(-9,10),n.fill(),n.restore()}labels(e){let t=new Set;for(let n of e){let e=this.tags.get(n.id);e||(e=document.createElement(`div`),this.e.tags.append(e),this.tags.set(n.id,e)),t.add(n.id);let r=`${n.n}<small>${n.s||``}</small>`;e._h!==r&&(e.innerHTML=e._h=r),e.className=`tag sh`+(n.q?` q`:``),e.style.transform=`translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px) translate(-50%,-100%)`}for(let[e,n]of this.tags)t.has(e)||(n.remove(),this.tags.delete(e))}};Object.assign(i8.prototype,Eb);var a8=class{constructor(){this.vol=.7,this.music=!0,this.last={},this.mood=`town`,this.step=0}start(){if(this.c){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext),t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=6,this.out=e.createGain(),this.out.gain.value=this.vol,this.out.connect(t).connect(e.destination),this.mg=e.createGain(),this.mg.gain.value=this.music?.34:0,this.mg.connect(this.out);let n=(this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate)).getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=this.dl=e.createDelay(1),i=e.createGain();r.delayTime.value=.31,i.gain.value=.32,r.connect(i).connect(r),r.connect(this.mg),this.next=e.currentTime+.1,this.tm=setInterval(()=>this.sched(),90)}set(e,t){this.vol=e,this.music=t,this.c&&(this.out.gain.value=e,this.mg.gain.value=t?.34:0)}gate(e,t){let n=performance.now();return n-(this.last[e]||0)<t?!1:(this.last[e]=n,!!this.c&&this.c.state===`running`)}noise(e,t,n,r,i,a=1,o=`bandpass`){let s=this.c,c=s.createBufferSource(),l=s.createBiquadFilter(),u=s.createGain();c.buffer=this.nb,l.type=o,l.Q.value=a,l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(Math.max(30,r),e+t),u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(i,e+t*.12),u.gain.exponentialRampToValueAtTime(8e-4,e+t),c.connect(l).connect(u).connect(this.out),c.start(e,Math.random()*.5),c.stop(e+t+.02)}tone(e,t,n,r,i,a=`sine`,o=this.out){let s=this.c,c=s.createOscillator(),l=s.createGain();c.type=a,c.frequency.setValueAtTime(n,e),c.frequency.exponentialRampToValueAtTime(Math.max(20,r),e+t),l.gain.setValueAtTime(i,e),l.gain.exponentialRampToValueAtTime(8e-4,e+t),c.connect(l).connect(o),c.start(e),c.stop(e+t+.02)}play(e,t){if(!this.gate(e,e===`hit`?45:e===`kill`?60:e===`fx`?70:90))return;let n=this.c.currentTime,r=.9+Math.random()*.2;switch(e){case`swing`:this.noise(n,.16,900*r,3200,.16,1.2);break;case`hit`:this.noise(n,.09,2400*r,500,.34,.8),this.tone(n,.1,190*r,60,.34);break;case`crit`:this.noise(n,.16,5200,900,.32,1),this.tone(n,.2,260,45,.5);break;case`kill`:this.tone(n,.16,130*r,40,.35,`triangle`);break;case`cast`:this.noise(n,.35,300,2600,.24,1.6),this.tone(n,.3,{fire:160,yin:520,blade:760,venom:210,fist:120}[t]||200,{fire:60,yin:780,blade:1500,venom:90,fist:50}[t]||90,.18,`triangle`);break;case`fx`:if(t===`burst`||t===`meteor`)this.noise(n,.7,700,60,.6,.5,`lowpass`),this.tone(n,.6,95,28,.7);else if(t===`strike`)this.noise(n,.35,6e3,400,.4,.6),this.tone(n,.25,700,50,.2,`sawtooth`);else if(t===`wave`)this.noise(n,1.1,300,1700,.5,.6);else if(t===`dragon`||t===`dragonfall`)this.tone(n,.9,110,300,.4,`sawtooth`),this.tone(n+.1,.8,74,200,.4,`square`),this.noise(n,.9,200,1500,.4,.7);else if(t===`bell`)this.gong(n,.9),this.tone(n,2,330,326,.2);else if(t===`palmfall`)this.noise(n,.3,900,90,.5,.6,`lowpass`),this.tone(n,.3,130,40,.5);else if(t===`bigsword`)this.noise(n,.8,900,50,.7,.5,`lowpass`),this.gong(n,.8);else if(t===`ring`)this.pluck(n,660,.5,this.out);else if(t===`sigil`)[1,1.5,2].forEach((e,t)=>this.tone(n+t*.05,.7,300*e,306*e,.09));else if(t===`petals`)for(let e=0;e<4;e++)this.pluck(n+e*.08,880*[1,1.125,1.333,1.5][e],.25,this.out);else if(t===`pillar`)this.noise(n,.4,260,1100,.22,.7);else if(t===`frost`)for(let e=0;e<5;e++)this.tone(n+e*.035,.4,1500+e*380,1400+e*380,.07);else if(t===`bolt`)this.noise(n,.3,6500,700,.4,.6),this.tone(n,.2,900,60,.16,`sawtooth`);else if(t===`rain`)for(let e=0;e<7;e++)this.noise(n+.2+e*.09,.12,5200*(.8+Math.random()*.4),2400,.12,5);else t===`tornado`?this.noise(n,1.4,260,900,.3,1.5):t===`beam`?(this.tone(n,.5,1300,90,.2,`sawtooth`),this.noise(n,.5,3e3,300,.25,.7)):t===`palm`&&(this.noise(n,.4,1200,110,.5,.6,`lowpass`),this.tone(n,.35,150,38,.5));break;case`ult`:this.gong(n,.7),this.drum(n,.9),this.noise(n,.6,400,5200,.35,.8);break;case`forge`:for(let[e,t]of[[0,.5],[.16,.6]])this.noise(n+e,.08,6e3,2600,t,3),this.tone(n+e,.5,1900,1860,.16);this.pluck(n+.32,1046,.5,this.out);break;case`scoop`:this.pluck(n,587*[1,1.125,1.333,1.5,1.687][Math.floor(Math.random()*5)],.5,this.out);break;case`pour`:this.gong(n,.45),this.noise(n,.8,200,3400,.3,.8);break;case`burst`:this.gong(n,.8),this.noise(n,1.1,120,5200,.4,.7);break;case`level`:[0,2,4,5,7].forEach((e,t)=>this.pluck(n+t*.075,440*[1,1.125,1.333,1.5,2][t],.6,this.out)),this.gong(n,.3);break;case`ouch`:this.noise(n,.16,700,160,.5,.8),this.tone(n,.18,170,60,.4,`square`);break;case`dash`:this.noise(n,.24,500,2600,.22,.8);break;case`loot`:this.pluck(n,880,.4,this.out),this.pluck(n+.07,1318,.4,this.out);break;case`heal`:for(let e=0;e<4;e++)this.tone(n+e*.06,.3,520+e*130,560+e*130,.09);break;case`ui`:this.tone(n,.07,640,420,.12,`triangle`);break;case`warn`:this.tone(n,.25,330,300,.12,`square`);break;case`raid`:case`boss`:for(let e=0;e<5;e++)this.drum(n+e*.15,.7);this.gong(n+.75,.7);break;case`dead`:this.gong(n,.7),this.tone(n,1.4,220,55,.3,`triangle`);break;case`quest`:this.gong(n,.35),[1,1.333,1.5,2].forEach((e,t)=>this.pluck(n+.1+t*.12,392*e,.55,this.out))}}gong(e,t){for(let[n,r]of[[98,1],[147,.6],[233,.4],[311,.3],[497,.16]])this.tone(e,2.2*r+.5,n*1.02,n,t*r*.5)}drum(e,t,n){this.tone(e,.22,130,46,t,`sine`,n),this.noise(e,.04,1400,500,t*.12,.8)}pluck(e,t,n,r=this.mg){let i=this.c,a=i.createOscillator(),o=i.createOscillator(),s=i.createGain(),c=i.createBiquadFilter();a.type=`sawtooth`,o.type=`triangle`,a.frequency.setValueAtTime(t*1.018,e),a.frequency.exponentialRampToValueAtTime(t,e+.05),o.frequency.value=t*2.003,c.type=`lowpass`,c.frequency.setValueAtTime(Math.min(9e3,t*8),e),c.frequency.exponentialRampToValueAtTime(t*1.3,e+.45),s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(n*.32,e+.004),s.gain.exponentialRampToValueAtTime(7e-4,e+1.1),a.connect(c),o.connect(c),c.connect(s).connect(r),r===this.mg&&s.connect(this.dl),a.start(e),o.start(e),a.stop(e+1.15),o.stop(e+1.15)}sched(){let e=this.c;if(e.state!==`running`)return;this.next<e.currentTime-.5&&(this.next=e.currentTime+.05);let t={town:[.29,293.66,[0,2,4,7,9]],field:[.165,220,[0,3,5,7,10]],boss:[.135,196,[0,3,5,7,10]]}[this.mood];for(;this.next<e.currentTime+.25;){let[e,n,r]=t,i=this.step++,a=this.next,o=Math.floor(i/16),s=i%16;if(this.music){let e=Math.sin(o%4*37.7+s*12.9+(this.mood===`boss`?5:0))*43758.5,t=e-Math.floor(e);if(s%2==0?t<.72:t<(this.mood===`town`?.12:.34)){let e=Math.floor((Math.sin(i*.21+o)*.5+.5)*7+t*3),s=r[e%5]+12*Math.floor(e/5);this.pluck(a,n*2**(s/12),.5+t*.3)}(s===0||s===8&&o%2)&&this.pluck(a,n/2*2**(r[[0,0,3,2][o%4]]/12),.9),this.mood===`town`?s===0&&this.drum(a,.3,this.mg):([0,6,8,11,14].includes(s)&&this.drum(a,s===0?.75:.42,this.mg),this.mood===`boss`&&s%2&&this.drum(a,.25,this.mg))}this.next+=e}}},o8=`dongnyang-musou`,s8=new URLSearchParams(location.search),c8=s8.has(`test`),l8={},u8={ok:!0,get(e){try{return localStorage.getItem(e)??l8[e]??null}catch{return l8[e]??null}},set(e,t){try{localStorage.setItem(e,t),delete l8[e],this.ok=!0}catch{l8[e]=t,this.ok=!1}},del(e){delete l8[e];try{localStorage.removeItem(e)}catch{}}},d8=new h4(u8),f8=document.getElementById(`c`),Y=new a8,p8=matchMedia(`(pointer: coarse)`).matches||s8.has(`touch`);p8&&document.body.classList.add(`touch`);var m8=Object.assign({vol:.7,music:!0,q:-1},JSON.parse(u8.get(o8+`-opt`)||`{}`));Y.vol=m8.vol,Y.music=m8.music;var h8=[{px:1,shadow:!0,grass:7e3,foes:170},{px:.8,shadow:!0,grass:4500,foes:150},{px:.72,shadow:!1,grass:2500,foes:120},{px:.55,shadow:!1,grass:900,foes:85}],g8=0,_8=0,v8=0,y8=0,b8=m8.q>=0?m8.q:p8?2:0,X,Z,Q,x8=!1,S8=!1,C8=!1,w8=0,T8=0,E8=0,ex=0,tx={},nx=new Set,rx={x:0,z:0,id:null},ix={id:null,x:0,y:0},ax=new f4,ox={x:0,y:0,down:!1,shift:!1},sx=!1,$=new i8(document.getElementById(`ui`),{act:fx,save:lx,snd:e=>Y.play(e),crew:()=>cx(),gear:()=>{let e=X.hero.gear.weapon?.type;e&&Q.weapon(e)}});async function cx(){Z.muster();let e=Z.friends;for(let t of e)try{await Q.ally(t.id)}catch(e){console.warn(`동료 모델을 받지 못함`,e)}}function lx(){return X&&S8&&Z?.g===X&&d8.put(X.slot,X.save()),u8.ok}function ux(){let e=h8[b8];Q.quality(e),Z&&(Z.max=e.foes)}async function dx(e){if(C8)return;C8=!0;let t=x8;x8=!1,ax.clear(),ox.down=!1,$.load(.02,`${o0[e].n}(으)로 가는 중`),Y.play(`dash`),await new Promise(e=>setTimeout(e,30));let n=new s4(X,e,{max:h8[b8].foes});try{await Q.enter(n,e=>$.load(e*.95))}catch(e){$.load(1),$.banner(`길이 막혔다`,`파일을 받지 못했습니다. 잠시 뒤 다시 해 보세요.`,`#ff9a80`),C8=!1,console.error(e);return}Z=n,S8&&Z.syncQuest(),ux(),x8=t&&!!X.auto.story,w8=g8=0,Y.mood=Z.z.safe?`town`:`field`,$.load(1),C8=!1,lx(),S8&&$.banner(Z.z.n,Z.z.sub)}function fx(e,t){e===`skill`?tx.skill=t:e===`title`?o5():e===`save`?Z&&S8&&(Y.play(`ui`),$.saved(X,lx(),()=>lx())):e===`revive`?($.e.dead.className=`hide`,Z.revive(),Q.hp?.play(`raise`,{restart:!0})):!Z||!S8||(e===`bag`?$.bag(X):e===`skills`?$.skills(X):e===`recipes`?$.recipes(X):e===`crew`?$.crew(X):e===`forge`?$.smithy(X):e===`autos`?$.autos(X,x8):e===`help`?$.help(m8,px):e===`auto`?Z.z.safe&&!X.auto.story?$.log(`자동 사냥은 사냥터에서 쓸 수 있습니다.`):(x8=!x8,g8=0,$.log(x8?X.auto.story?`자동 사냥을 시작합니다. 할 일을 따라 이야기도 이어 갑니다.`:`자동 사냥을 시작합니다. 움직이면 잠시 직접 조작합니다.`:`자동 사냥을 멈췄습니다.`)):e===`boss`?Z.callBoss():e===`use`?mx():tx[e]=!0)}function px(e,t){e===`vol`?m8.vol=t:e===`music`?m8.music=!m8.music:e[0]===`q`&&(m8.q=+e.slice(1),b8=m8.q>=0?m8.q:p8?2:0,ex=0,ux()),Y.set(m8.vol,m8.music),u8.set(o8+`-opt`,JSON.stringify(m8))}function mx(){let e=Z.near();e&&!$.open&&(Y.play(`ui`),e.t===`portal`?$.travel(X,Z.id,dx):e.t===`fate`?_x(e.f):gx(e.id,e.n,e.off))}var hx={master:[`밥은 먹고 다니냐? 나는 술만 마시고 다닌다.`,`그릇이 비었으면 채우고, 찼으면 던져라. 인생이 그렇다.`,`기연은 빛나는 곳에 있다. 안 보이면 더 헤매라.`],granny:[`우리 마을에 거지가 난 건 처음이 아니지만, 자랑은 네가 처음이다.`,`도적놈들이 없으니 밤에 문을 안 잠가도 되는구나.`]};function gx(e,t,n){let r=X.q;if(r.t===`talk`&&r.npc===e&&Z.z.safe)$.talk(r.say||[[e,`왔구나.`]],()=>{X.complete(Z.ev),cx(),Q.weapon(X.hero.gear.weapon?.type),lx()});else if(t.shop)$.shop(t.shop,X,n);else{let t=hx[e];$.talk([[e,t[Math.floor(Math.random()*t.length)]]])}}function _x(e){let t=Z.openFate(e);t&&(Y.play(`level`),$.fate(e.kind,e.i,t,X.hero,e=>{if(e.kind===`pill`){let t=i0.find(t=>t.id===e.id),n=X.hero.drink(t,X.rng);$.banner(t.n,gb(n)),Y.play(`heal`)}else Z.take(e),$.banner(e.kind===`book`?y1[e.id].n:uv(e.item),e.kind===`book`?`${X.hero.skills[e.id]}성. 무공 창에서 칸을 바꿀 수 있습니다.`:`새 장비를 얻었다`),Y.play(`quest`);Z.emit(`level`,{up:0}),lx()}))}function vx(){for(let e of Z.ev)switch(Q.event(e),e.k){case`hit`:Y.play(e.crit?`crit`:`hit`);break;case`kill`:Y.play(`kill`);break;case`attack`:Y.play(`swing`);break;case`cast`:Y.play(`cast`,e.e);break;case`ult`:$.cutin(y1[e.id].n,e.c,Q.heroModel(X)),Y.play(`ult`);break;case`ally`:e.skill&&(Y.play(`cast`,`blade`),$.log(`${e.pet?`신수`:e2[e.id].n}의 ${e.skill}`,`#d8c8ff`));break;case`got`:Y.play(`scoop`),$.log(`${e.t} 획득`,`#ffe9a8`);break;case`gather`:Y.play(`loot`),$.log(`${e.what} ${e.n}/${e.c}`,`#ffe08a`);break;case`say`:$.talk(e.lines);break;case`fail`:Y.play(`dead`),$.banner(`${e.n}이(가) 부서졌다`,`곧 고쳐서 다시 시작합니다.`,`#ff9a80`);break;case`flag`:Y.play(`raid`),$.banner(`거점을 빼앗았다`,`아군의 깃발이 올랐습니다.`,`#9ac8ff`);break;case`morale`:$.banner(e.up?`아군의 사기가 하늘을 찌른다`:`아군이 밀리고 있다`,e.up?`모두의 공격력이 15% 오릅니다.`:`적을 더 베어 사기를 올리세요.`,e.up?`#9ac8ff`:`#ff9a80`);break;case`vendor`:$.banner(`신비상인의 등불`,`보랏빛 기둥 아래 묘월이 보따리를 풀었습니다. 30% 싸게 팝니다.`,`#d8b0ff`),Y.play(`level`);break;case`tier`:$.banner(`천마 환생 ${e.n}번째`,`강호의 모든 적이 강해지고 전리품도 좋아집니다.`,`#ff9a80`);break;case`dodge`:$.log(`피했다!`,`#a8e8ff`);break;case`fx`:!e.delay||e.delay<.1?Y.play(`fx`,e.fx):setTimeout(()=>Y.play(`fx`,e.fx),e.delay*1e3);break;case`scoop`:Y.play(`scoop`);break;case`dash`:case`burst`:case`ouch`:case`heal`:case`warn`:Y.play(e.k);break;case`rice`:$.log(`주먹밥을 주워 먹었습니다. 체력이 찹니다.`,`#c8f0a8`);break;case`pour`:Y.play(`pour`),$.banner(e.cook.name,e.cook.fresh?`새 비급 발견 ${X.bowl.known.size}/35. 공격력이 영원히 오릅니다.`:e.cook.desc,`#ffd070`);break;case`level`:if(!e.up)break;Y.play(`level`);{let t=_1.findIndex(([t])=>t>X.hero.lv-e.up),n=X.hero.realm;t>=0&&n>=t?($.banner(_1[n][1]+` 경지`,`무공의 범위와 힘이 커졌습니다.`),Q.hp&&X.sect===`gaebang`&&(Q.hp=null)):$.log(`${X.hero.lv}단이 되었습니다.`,`#ffe08a`)}break;case`loot`:Y.play(`loot`),$.log(`${uv(e.item)} ${{equip:`착용`,sold:`바로 팔았음`}[e.how]??`획득`}`,`#`+S1[e.item.q][1].toString(16)),e.how===`equip`&&e.item.type&&Q.weapon(e.item.type);break;case`chain`:e.n>=60&&$.banner(`${e.n} 연참`,e.n>=300?`강호가 숨을 죽였다`:e.n>=150?`바람이 길을 비킨다`:`손이 멈추지 않는다`);break;case`raid`:Y.play(`raid`),$.banner(e.small?`부하들이 몰려온다`:`떼로 몰려온다!`,e.small?``:`무공을 아끼지 마세요.`,`#ff9a80`);break;case`boss`:Y.play(`boss`),Y.mood=`boss`,$.banner(a0[e.type].n,`두목 등장`,`#ff8a70`),e.say&&$.talk(e.say);break;case`bossdown`:Y.mood=`field`,Y.play(`burst`);break;case`quest`:Y.play(`quest`),$.log(`끝낸 일: ${e.done.n}`,`#ffe08a`),g8=w8=0;{let t=e.done,n=()=>{if(t.final?$.banner(`천하제일`,`${a1[X.sect].n} ${sy(X.sect,X.man)}의 이야기가 끝났습니다. 다른 문파의 이야기도 기다립니다.`):t.last?$.banner(`${t.act+2}부 ${hy(X.sect,X.man)[t.act+1]}`,`새 부가 열렸습니다. 전설 장비와 공짜 열 번 뽑기를 받았습니다.`,`#ffd070`):e.next!==t&&$.banner(e.next.title===t.title?`다음 할 일`:e.next.title,e.next.n),e.join&&$.banner(e2[e.join].n+` 합류`,`${e2[e.join].t}. 영웅 창에서 자리를 바꿀 수 있습니다.`),t.give?.s){let e=X.sectSkills()[t.give.s-1];$.log(`${y1[e].n}을(를) 배웠습니다.`,`#ffe08a`)}t.t===`boss`&&!t.final&&(y8=2),Z.syncQuest()},r=v8;setTimeout(()=>r===v8?t.end?$.talk(t.end,n):n():0,c8?0:t.t===`boss`?2600:0)}lx();break;case`dead`:Y.play(`dead`),x8=!1,setTimeout(()=>{$.e.dead.className=`pe`},c8?0:1100);break;case`no`:e.why===`mp`?$.log(`내공이 모자랍니다.`,`#9ad0ff`):e.why===`bowl`&&$.log(`그릇에 숟갈이 셋 모여야 합니다.`,`#ffcf9a`)}Z.ev.length=0}var yx=[...`1234567890`].map(e=>`Digit`+e).concat(`Minus`,`Equal`),bx={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};addEventListener(`keydown`,e=>{if(e.repeat){(bx[e.code]||e.code===`Space`)&&e.preventDefault();return}if(Y.start(),nx.add(e.code),e.code===`Escape`&&S8){if($.lines)return;$.mod?$.close():$.open||fx(`help`);return}if($.lines){[`KeyF`,`Space`,`Enter`].includes(e.code)&&(e.preventDefault(),$.next());return}if(!S8)return;let t={KeyI:`bag`,KeyB:`bag`,KeyK:`skills`,KeyL:`recipes`,KeyH:`crew`,KeyU:`forge`};if(t[e.code]){let n={bag:`가방`,skills:`무공`,recipes:`비급`,crew:`영웅과 신수`,forge:`대장간`}[t[e.code]];$.e.mod.dataset.t===n?$.close():$.open||fx(t[e.code]);return}if($.open)return;(bx[e.code]||e.code===`Space`)&&e.preventDefault();let n={Space:`dash`,KeyE:`pour`,KeyR:`burst`,KeyQ:`potion`,KeyF:`use`,KeyG:`auto`}[e.code];n&&fx(n);let r=yx.indexOf(e.code);r>=0&&fx(`skill`,r)}),addEventListener(`keyup`,e=>nx.delete(e.code)),addEventListener(`blur`,()=>{nx.clear(),ax.clear(),ox.down=sx=!1,ix.id=null}),addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`visibilitychange`,()=>{document.hidden?(lx(),Y.c?.suspend()):Y.c?.resume()}),f8.addEventListener(`pointerdown`,e=>{if(Y.start(),S8){if(e.pointerType===`mouse`&&e.button===0){if(ox.x=e.clientX,ox.y=e.clientY,ox.down=!0,ox.shift=e.shiftKey,!$.open&&!ox.shift){let e=e5();e&&ax.press(Z,e)===`move`&&Q.fx.ring(e.x,e.z,1.1,[1,.85,.45],{life:.45})}}else ix.id===null&&(ix.id=e.pointerId,ix.x=e.clientX,ix.y=e.clientY,f8.setPointerCapture(e.pointerId))}}),addEventListener(`pointerdown`,()=>Y.start(),{capture:!0}),addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(ox.x=e.clientX,ox.y=e.clientY),e.pointerId===ix.id&&(Q.yaw-=(e.clientX-ix.x)*.006,Q.pitch=Math.min(1.15,Math.max(.16,Q.pitch+(e.clientY-ix.y)*.004)),ix.x=e.clientX,ix.y=e.clientY),e.pointerId===rx.id&&Sx(e)});var xx=e=>{e.pointerId===ix.id&&(ix.id=null),e.pointerId===rx.id&&(rx.id=null,rx.x=rx.z=0,$.e.stick.firstChild.style.transform=``),e.pointerType===`mouse`&&(ox.down=!1),e.pointerId===sx&&(sx=!1)};addEventListener(`pointerup`,xx),addEventListener(`pointercancel`,xx),addEventListener(`wheel`,e=>{Q&&!$.open&&(Q.dist=Math.min(15,Math.max(6,Q.dist+Math.sign(e.deltaY)*.7)))},{passive:!0}),$.e.stick.classList.add(`pe`),$.e.stick.addEventListener(`pointerdown`,e=>{rx.id=e.pointerId,Sx(e)});function Sx(e){let t=$.e.stick.getBoundingClientRect(),n=(e.clientX-t.left-t.width/2)/(t.width/2),r=(e.clientY-t.top-t.height/2)/(t.height/2),i=Math.hypot(n,r);i>1&&(n/=i,r/=i),rx.x=n,rx.z=-r,$.e.stick.firstChild.style.transform=`translate(${n*44}px,${r*44}px)`}document.querySelector(`#tb .a`).addEventListener(`pointerdown`,e=>{sx=e.pointerId,e.preventDefault()}),addEventListener(`resize`,()=>Q?.size());var Cx=new gd,wx=new H,Tx=new yo(new U(0,1,0),0),Ex=new U;function e5(){wx.set(ox.x/innerWidth*2-1,1-ox.y/innerHeight*2),Cx.setFromCamera(wx,Q.cam);for(let e of[2.4,1.7,.9,0]){Tx.constant=-e;let t=Cx.ray.intersectPlane(Tx,Ex);if(!t||Math.hypot(t.x-Z.P.x,t.z-Z.P.z)>60)return null;let n=e&&ax.spot(Z,t,.9);if(n)return{x:n.x,z:n.z};if(!e||e<2&&ax.pick(Z,t,.6))return{x:t.x,z:t.z}}}function t5(e){let t=rx.x,n=rx.z;for(let e of nx)bx[e]&&(t+=bx[e][0],n+=bx[e][1]);let r=Q.yaw+Math.PI,i=Math.sin(r),a=Math.cos(r),o={mx:i*n-a*t,mz:a*n+i*t,atk:nx.has(`KeyJ`)||ox.down&&ox.shift||sx!==!1,...tx};tx.skill===void 0&&delete o.skill;let s=Math.hypot(t,n)>.1;if(s||Z.P.dead)ax.clear();else{if(ox.down&&!ox.shift){let e=e5();e&&ax.drag(Z,e)}if(ax.active){let t=ax.input(Z,e);t.use&&mx(),o.mx=t.mx,o.mz=t.mz,o.atk||=!!t.atk,s=!0}}if(x8&&!Z.P.dead){let e=l4(Z,{skill:.35});e.use&&mx(),Z.z.safe&&(e.atk=!1,e.mx=e.mz=0),o=s?{...e,mx:o.mx,mz:o.mz,atk:o.atk||e.atk}:{...e,...Object.fromEntries(Object.entries(tx))}}return tx={},p8&&s&&ix.id===null&&(Q.yaw-=rx.x*.012),o}var n5=new U;function r5(){let e=[],t=innerWidth,n=innerHeight,r=Z.P,i=(r,i,a,o,s,c,l)=>{n5.set(o,s,c).project(Q.cam),n5.z<1&&Math.abs(n5.x)<1.05&&Math.abs(n5.y)<1.05&&e.push({id:r,n:i,s:a,q:l,x:(n5.x*.5+.5)*t,y:(.5-n5.y*.5)*n})};if(!$.open){if(Z.z.safe)for(let[e,t]of Object.entries(c0))Math.hypot(t.x-r.x,t.z-r.z)<26&&i(e,t.n,t.t,t.x,2.15,t.z,X.q.t===`talk`&&X.q.npc===e);for(let e of Z.fates)!e.open&&Math.hypot(e.x-r.x,e.z-r.z)<22&&i(`f`+e.i,{book:`비급`,pill:`영약`,gear:`보물`}[e.kind],`기연`,e.x,2.4,e.z);Math.hypot(Z.portal.x-r.x,Z.portal.z-r.z)<16&&i(`pt`,Z.z.safe?`길 떠나기`:`마을로, 다른 곳으로`,``,Z.portal.x,2.7,Z.portal.z);for(let e of Z.friends)Math.hypot(e.x-r.x,e.z-r.z)<12&&i(`al`+e.id,e.d.n,``,e.x,e.pet?1.9+(e.d.fly||0):2.05,e.z);for(let e of Z.marks)e.st!==`dead`&&i(`mk`+e.id,e.named,`${Math.ceil(e.hp/e.max*100)}%`,e.x,2.3*e.s,e.z);Z.vendor&&i(`vd`,`묘월`,`신비상인, 30% 싸게`,Z.vendor.x,2.2,Z.vendor.z),Z.ward&&i(`wd`,Z.ward.n,Z.ward.cart?`곁을 지키면 움직입니다`:`지켜야 할 것`,Z.ward.x,2.6,Z.ward.z),Z.items.forEach((e,t)=>{Math.hypot(e.x-r.x,e.z-r.z)<18&&i(`im`+t,X.q.what||``,``,e.x,1.7,e.z)}),Z.flags.forEach(e=>{Math.hypot(e.x-r.x,e.z-r.z)<34&&i(`fl`+e.i,e.ours?`아군 거점`:`마교 거점`,``,e.x,5,e.z)})}$.labels(e)}function i5(e,t=!0){let n=$.open||C8,r=n?0:Math.min(e,.1);if(Q.stop>0&&(Q.stop-=e,r*=.12),S8&&x8&&X.auto.story&&!C8&&a5(e),!n&&S8){let t=t5(r),n=Math.max(1,Math.ceil(r/.034));for(let e=0;e<n;e++)Z.step(r/n,e?{mx:t.mx,mz:t.mz,atk:t.atk}:t);let i=X.q;(i.t===`boss`&&i.zone===Z.id||X.done&&x8&&X.auto.boss&&!Z.z.safe)&&!Z.boss&&!Z.P.dead&&(w8+=r)>3&&(w8=0,Z.callBoss()),y8>0&&(y8-=r)<=0&&(Y.play(`level`),$.fate(`book`,0,X.hero.offer(`book`,X.rng,Z.lv),X.hero,e=>{Z.take(e),$.banner(y1[e.id].n,`두목이 지니던 비급. ${X.hero.skills[e.id]}성.`),Y.play(`quest`),lx()})),(T8+=e)>15&&(T8=0,lx())}if(vx(),S8||(Q.yaw+=e*.05),Q.frame(r*(Z.slow>0?.3:1),e,t),Q.hurt>0)Q.hurt=Math.max(0,Q.hurt-e*2.4),$.e.red.style.opacity=Q.hurt*.7;else{let e=S8&&X.hero.hp<X.hero.maxHp*.28?.35+.15*Math.sin(performance.now()/180):0;$.e.red.style.opacity=e}if(S8){$.hud(Z,Q,x8),(E8-=e)<=0&&(E8=.06,$.minimap(Z,Q));let t=$.open?null:Z.near();$.ask(t?t.t===`npc`?`${t.n.n}에게 말 걸기`:t.t===`fate`?`기연 살펴보기`:`길 떠나기`:``),r5()}}function a5(e){if($.lines){($.at+=e)>3.2&&$.next();return}if($.e.mod.dataset.t?.startsWith(`기연`)){(_8+=e)>5&&(_8=0,$.mod?.(`0`));return}if(_8=0,$.open||y8>0||X.done||Z.drops.length&&X.auto.pick)return;let t=X.q,n=t.zone||`town`;if(n!==Z.id)(g8+=e)>2.2&&(g8=0,dx(n));else if(t.t===`talk`){let n=c0[t.npc];ax.active||(g8+=e)>.8&&(g8=0,ax.goal={t:`npc`,id:t.npc,x:n.x,z:n.z})}}async function o5(){for(;C8;)await new Promise(e=>setTimeout(e,50));lx(),x8=S8=!1,v8++,y8=0,w8=g8=0,$.e.hud.classList.add(`hide`),$.labels([]),X=new g2(void 0,Object.keys(a1)[Math.floor(Math.random()*14)]),c8&&(X=new g2(1,`hwasan`)),X.hero.lv=12,X.heroes={s_mudang:0,cheonma:0},X.team=[`s_mudang`,`cheonma`],X.pets={baekho:0},X.pet=`baekho`,await dx(`town`),Z.P.x=0,Z.P.z=3,Z.P.yaw=.4,Q.look.set(-3.2,1.2,3),Q.yaw=.5,Q.pitch=.2,$.slots=d8,$.title(d8.last,s5)}async function s5(e,t){Y.start();let n=null;if(e===`load`)try{n=g2.load(d8.get(t))}catch(e){console.warn(`저장 파일을 읽지 못함`,e)}if(e===`load`&&!n)$.sects(s5,o5);else{if(n)X=n;else{d8.fresh(t);let{sect:e,man:n}=uy(t);X=new g2(void 0,e,n)}for(S8=!0,x8=!1,Q.pitch=.46,Q.hp=null,y8=0,v8++;C8;)await new Promise(e=>setTimeout(e,50));await dx(`town`),Z.g===X?($.sect=X.sect,$.man=X.man,n||($.banner(a1[X.sect].n,sy(X.sect,X.man)),$.log(p8?`왼쪽 동그라미로 움직이고, 느낌표가 뜬 사람 곁에서 단추를 누르세요.`:`땅을 누르면 걸어갑니다. 느낌표가 뜬 사람을 눌러 말을 거세요.`),$.log(`영웅 창에서 영웅과 신수를 열 번씩 공짜로 뽑을 수 있습니다.`,`#ffe08a`))):(S8=!1,$.log(`파일을 받지 못했습니다. 다시 골라 주세요.`),$.title(d8.last,s5))}}var c5=0,l5=0,u5=0,d5=0;function f5(e){requestAnimationFrame(f5);let t=Math.min(.2,(e-c5)/1e3||.016);if(c5=e,!C8){if(i5(t),document.hidden||$.open)d5=l5=u5=0;else if(!((d5+=t)<2)&&(l5+=t,++u5>=90)){let e=l5/u5*1e3;l5=u5=0,m8.q<0&&e>24&&b8<3?++ex>=2&&(ex=0,b8++,d5=0,ux()):ex=0}}}(async()=>{try{document.fonts?.load(`60px "Black Han Sans"`,`0123456789`).catch(()=>{}),await Promise.race([Promise.all([document.fonts?.load(`60px "Black Han Sans"`,`0123456789!`),document.fonts?.load(`60px "East Sea Dokdo"`,`천하무쌍`)]).catch(()=>{}),new Promise(e=>setTimeout(e,2500))]),$.load(.1),await(Q=new C6(f8)).boot(),$.load(.4),Q.quality(h8[b8]),await o5(),c8?window.T={get w(){return Z},get g(){return X},v:Q,ui:$,act:fx,tick:i5,travel:dx,begin:s5,held:nx,openFate:_x,setAuto:e=>{x8=e},setPlay:()=>{S8=!0},get auto(){return x8},level:()=>b8}:requestAnimationFrame(f5),c8&&(i5(.033),window.__ready=1)}catch(e){console.error(e),$.load(.5,`3D 화면을 열지 못했습니다. 크롬, 엣지, 사파리 최신판에서 다시 열어 주세요.`)}})();
var ps=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)ps(n,r,{get:e[r],enumerable:!0});return t&1||ps(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},ml=`attached`,hl=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,ee=1027,k=1028,te=1029,ne=1030,A=1031,re=1033,j=33776,ie=33777,ae=33778,oe=33779,M=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2300,N=2301,ft=2302,pt=2303,mt=2400,P=2401,ht=2402,F=3200,gt=`srgb`,I=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3;function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in wt||(wt[t]=!0,L(...e))}var tn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t,n){return(1-n)*e+n*t}function ln(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function un(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var B=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new V,pn=new dn,H=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new H,hn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return en(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return en(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=Ct(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new V,er=class e extends nn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=sn(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hl:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case hl:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var U=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new U(0,0,e,t),this.scissorTest=!1,this.viewport=new U(0,0,e,t),this.textures=[];let r=new er({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ar=class extends nr{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ir(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},W=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],re=r[7],j=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*re,i[8]=a*C+o*D+s*te+c*j,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*re,i[9]=l*C+u*D+d*te+f*j,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*re,i[10]=p*C+m*D+h*te+g*j,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*re,i[11]=_*C+v*D+y*te+b*j,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new V,sr=new W,cr=new V(0,0,0),lr=new V(1,1,1),ur=new V,dr=new V,fr=new V,pr=new W,mr=new dn,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new V,yr=new dn,br=new W,xr=new V,Sr=new V,Cr=new V,wr=new dn,Tr=new V(1,0,0),Er=new V(0,1,0),ei=new V(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new hr,r=new dn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new H}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};ai.DEFAULT_UP=new V(0,1,0),ai.DEFAULT_MATRIX_AUTO_UPDATE=!0,ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=class extends ai{constructor(){super(),this.isGroup=!0,this.type=`Group`}},si={type:`move`},ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(si)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},li={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ui={h:0,s:0,l:0},di={h:0,s:0,l:0};function fi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fi(i,r,e+1/3),this.g=fi(i,r,e),this.b=fi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=li[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return _n.workingToColorSpace(pi.copy(this),e),Math.round(z(pi.r*255,0,255))*65536+Math.round(z(pi.g*255,0,255))*256+Math.round(z(pi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(pi.copy(this),t);let n=pi.r,r=pi.g,i=pi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(pi.copy(this),t),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=gt){_n.workingToColorSpace(pi.copy(this),e);let t=pi.r,n=pi.g,r=pi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(di);let n=cn(ui.h,di.h,t),r=cn(ui.s,di.s,t),i=cn(ui.l,di.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new G;G.NAMES=li;var mi=class extends ai{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new V,gi=new V,_i=new V,vi=new V,yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new U,Ei=new U,ea=new U,ta=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hi.subVectors(e,t),r.cross(hi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){hi.subVectors(r,t),gi.subVectors(n,t),_i.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(gi),s=hi.dot(_i),c=gi.dot(gi),l=gi.dot(_i),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vi)!==null&&vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,vi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,vi.x),s.addScaledVector(a,vi.y),s.addScaledVector(o,vi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ti.setScalar(0),Ei.setScalar(0),ea.setScalar(0),Ti.fromBufferAttribute(e,t),Ei.fromBufferAttribute(e,n),ea.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ti,i.x),a.addScaledVector(Ei,i.y),a.addScaledVector(ea,i.z),a}static isFrontFacing(e,t,n,r){return hi.subVectors(n,t),gi.subVectors(e,t),hi.cross(gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),hi.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;yi.subVectors(r,n),bi.subVectors(i,n),Si.subVectors(e,n);let s=yi.dot(Si),c=bi.dot(Si);if(s<=0&&c<=0)return t.copy(n);Ci.subVectors(e,r);let l=yi.dot(Ci),u=bi.dot(Ci);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(yi,a);wi.subVectors(e,i);let f=yi.dot(wi),p=bi.dot(wi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(bi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return xi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(xi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(yi,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},na=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ia.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ia.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ia.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ia):ia.fromBufferAttribute(r,t),ia.applyMatrix4(e.matrixWorld),this.expandByPoint(ia);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ia),ia.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),pa.subVectors(this.max,fa),oa.subVectors(e.a,fa),sa.subVectors(e.b,fa),ca.subVectors(e.c,fa),la.subVectors(sa,oa),ua.subVectors(ca,sa),da.subVectors(oa,ca);let t=[0,-la.z,la.y,0,-ua.z,ua.y,0,-da.z,da.y,la.z,0,-la.x,ua.z,0,-ua.x,da.z,0,-da.x,-la.y,la.x,0,-ua.y,ua.x,0,-da.y,da.x,0];return!ga(t,oa,sa,ca,pa)||(t=[1,0,0,0,1,0,0,0,1],!ga(t,oa,sa,ca,pa))?!1:(ma.crossVectors(la,ua),t=[ma.x,ma.y,ma.z],ga(t,oa,sa,ca,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ia).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ia).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ra[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ra[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ra[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ra[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ra[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ra[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ra[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ra[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ra)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ra=[new V,new V,new V,new V,new V,new V,new V,new V],ia=new V,aa=new na,oa=new V,sa=new V,ca=new V,la=new V,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=new V;function ga(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ha.fromArray(e,a);let o=i.x*Math.abs(ha.x)+i.y*Math.abs(ha.y)+i.z*Math.abs(ha.z),s=t.dot(ha),c=n.dot(ha),l=r.dot(ha);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _a=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),va=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&L(`DataUtils.toHalfFloat(): Value out of range.`),e=z(e,-65504,65504),_a.floatView[0]=e;let t=_a.uint32View[0],n=t>>23&511;return _a.baseTable[n]+((t&8388607)>>_a.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return _a.uint32View[0]=_a.mantissaTable[_a.offsetTable[t]+(e&1023)]+_a.exponentTable[t],_a.floatView[0]}(e)}},ya=new V,ba=new B,xa=0,Sa=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=v,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix4(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyNormalMatrix(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.transformDirection(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},Ca=class extends Sa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wa=class extends Sa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ta=class extends Sa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ea=new na,eo=new V,to=new V,no=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ea.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(eo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(to)),this.expandByPoint(eo.copy(e.center).sub(to)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ro=0,io=new W,ao=new ai,oo=new V,so=new na,co=new na,lo=new V,uo=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?wa:Ca)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return io.makeRotationFromQuaternion(e),this.applyMatrix4(io),this}rotateX(e){return io.makeRotationX(e),this.applyMatrix4(io),this}rotateY(e){return io.makeRotationY(e),this.applyMatrix4(io),this}rotateZ(e){return io.makeRotationZ(e),this.applyMatrix4(io),this}translate(e,t,n){return io.makeTranslation(e,t,n),this.applyMatrix4(io),this}scale(e,t,n){return io.makeScale(e,t,n),this.applyMatrix4(io),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ta(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(lo.addVectors(this.boundingBox.min,so.min),this.boundingBox.expandByPoint(lo),lo.addVectors(this.boundingBox.max,so.max),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(so.min),this.boundingBox.expandByPoint(so.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(so.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(lo.addVectors(so.min,co.min),so.expandByPoint(lo),lo.addVectors(so.max,co.max),so.expandByPoint(lo)):(so.expandByPoint(co.min),so.expandByPoint(co.max))}so.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lo.fromBufferAttribute(a,t),o&&(oo.fromBufferAttribute(e,t),lo.add(oo)),r=Math.max(r,n.distanceToSquared(lo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new B,f=new B,p=new B,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lo.fromBufferAttribute(e,t),lo.normalize(),e.setXYZ(t,lo.x,lo.y,lo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sa(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},po=new V,mo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix4(e),this.setXYZ(t,po.x,po.y,po.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyNormalMatrix(e),this.setXYZ(t,po.x,po.y,po.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.transformDirection(e),this.setXYZ(t,po.x,po.y,po.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array),i=un(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Sa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ho=0,go=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_o=class extends go{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vo,yo=new V,bo=new V,xo=new V,So=new B,Co=new B,wo=new W,To=new V,Eo=new V,es=new V,ts=new B,ns=new B,rs=new B,is=class extends ai{constructor(e=new _o){if(super(),this.isSprite=!0,this.type=`Sprite`,vo===void 0){vo=new uo;let e=new fo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute(`position`,new mo(e,3,0,!1)),vo.setAttribute(`uv`,new mo(e,2,3,!1))}this.geometry=vo,this.material=e,this.center=new B(.5,.5),this.count=1}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),bo.setFromMatrixScale(this.matrixWorld),wo.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bo.multiplyScalar(-xo.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;as(To.set(-.5,-.5,0),xo,a,bo,r,i),as(Eo.set(.5,-.5,0),xo,a,bo,r,i),as(es.set(.5,.5,0),xo,a,bo,r,i),ts.set(0,0),ns.set(1,0),rs.set(1,1);let o=e.ray.intersectTriangle(To,Eo,es,!1,yo);if(o===null&&(as(Eo.set(-.5,.5,0),xo,a,bo,r,i),ns.set(0,1),(o=e.ray.intersectTriangle(To,es,Eo,!1,yo))===null))return;let s=e.ray.origin.distanceTo(yo);s<e.near||s>e.far||t.push({distance:s,point:yo.clone(),uv:ta.getInterpolation(yo,To,Eo,es,ts,ns,rs,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function as(e,t,n,r,i,a){So.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Co.copy(So):(Co.x=a*So.x-i*So.y,Co.y=i*So.x+a*So.y),e.copy(t),e.x+=Co.x,e.y+=Co.y,e.applyMatrix4(wo)}var os=new V,ss=new V,cs=new V,ls=new V,us=new V,ds=new V,fs=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){us.subVectors(t,e),ds.subVectors(n,e),fs.crossVectors(us,ds);let a=this.direction.dot(fs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ls.subVectors(this.origin,e);let s=o*this.direction.dot(ds.crossVectors(ls,ds));if(s<0)return null;let c=o*this.direction.dot(us.cross(ls));if(c<0||s+c>a)return null;let l=-o*ls.dot(fs);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hs=new W,gs=new t,_s=new no,vs=new V,ys=new V,bs=new V,xs=new V,Ss=new V,Cs=new V,ws=new V,Ts=new V,K=class extends ai{constructor(e=new uo,t=new ms){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Cs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ss.fromBufferAttribute(s,e),a?Cs.addScaledVector(Ss,r):Cs.addScaledVector(Ss.sub(t),r))}t.add(Cs)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(i),gs.copy(e.ray).recast(e.near),_s.containsPoint(gs.origin)===!1&&(gs.intersectSphere(_s,vs)===null||gs.origin.distanceToSquared(vs)>(e.far-e.near)**2)||(hs.copy(i).invert(),gs.copy(e.ray).applyMatrix4(hs),(n.boundingBox===null||gs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Es(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Es(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Es(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Es(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Es(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ys),e.getVertexPosition(c,bs),e.getVertexPosition(l,xs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ts.copy(s),Ts.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ts);return c<n.near||c>n.far?null:{distance:c,point:Ts.clone(),object:e}}(e,t,n,r,ys,bs,xs,ws);if(u){let e=new V;ta.getBarycoord(ws,ys,bs,xs,e),i&&(u.uv=ta.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=ta.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=ta.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};ta.getNormal(ys,bs,xs,t.normal),u.face=t,u.barycoord=e}return u}var ec=new U,tc=new U,nc=new U,rc=new U,ic=new W,ac=new V,oc=new no,sc=new W,cc=new t,lc=class extends K{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ml,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new na),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new no),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(r),e.ray.intersectsSphere(oc)!==!1&&(sc.copy(r).invert(),cc.copy(e.ray).applyMatrix4(sc),this.boundingBox===null||cc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new U,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;tc.fromBufferAttribute(r.attributes.skinIndex,e),nc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ec.copy(t),t.set(0,0,0,0)):(ec.set(...t,1),t.set(0,0,0)),ec.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nc.getComponent(e);if(r!==0){let i=tc.getComponent(e);ic.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(rc.copy(ec).applyMatrix4(ic),r)}}return t.isVector4&&(t.w=ec.w),t.applyMatrix4(this.bindMatrixInverse)}},uc=class extends ai{constructor(){super(),this.isBone=!0,this.type=`Bone`}},dc=class extends er{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fc=new W,pc=new W,mc=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:pc;fc.multiplyMatrices(i,t[r]),fc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dc(t,e,e,D,v);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new uc),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hc=class extends Sa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gc=new W,_c=new W,vc=[],yc=new na,bc=new W,xc=new K,Sc=new no,Cc=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new na),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),yc.copy(e.boundingBox).applyMatrix4(gc),this.boundingBox.union(yc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new no),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),Sc.copy(e.boundingSphere).applyMatrix4(gc),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xc.geometry=this.geometry,xc.material=this.material,xc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(n),e.ray.intersectsSphere(Sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gc),_c.multiplyMatrices(n,gc),xc.matrixWorld=_c,xc.raycast(e,vc);for(let e=0,n=vc.length;e<n;e++){let n=vc[e];n.instanceId=i,n.object=this,t.push(n)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(r*this.count),r,this.count,k,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wc=new V,Tc=new V,Ec=new H,el=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wc.subVectors(n,t).cross(Tc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ec.getNormalMatrix(e),r=this.coplanarPoint(wc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tl=new no,nl=new B(.5,.5),rl=new V,il=class{constructor(e=new el,t=new el,n=new el,r=new el,i=new el,a=new el){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tl)}intersectsSprite(e){return tl.center.set(0,0,0),tl.radius=.7071067811865476+nl.distanceTo(e.center),tl.applyMatrix4(e.matrixWorld),this.intersectsSphere(tl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},al=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ol=class extends er{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sl=class extends er{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cl=class extends sl{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ll=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ul=class e extends uo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ta(c,3)),this.setAttribute(`normal`,new Ta(l,3)),this.setAttribute(`uv`,new Ta(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dl=class e extends uo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ta(u,3)),this.setAttribute(`normal`,new Ta(d,3)),this.setAttribute(`uv`,new Ta(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pl=class extends fl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends pl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var gl=new V,_l=new V,vl=new r,yl=new r,bl=new r,xl=class extends fl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(_l.subVectors(n[0],n[1]).add(n[0]),s=_l);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(gl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=gl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),vl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),yl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),bl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(vl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),yl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),bl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(vl.calc(o),yl.calc(o),bl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Cl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function wl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Tl=class extends fl{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wl(e,n.x,r.x,i.x,a.x),wl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends fl{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wl(e,n.x,r.x,i.x,a.x),wl(e,n.y,r.y,i.y,a.y),wl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eu=class extends fl{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends fl{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends fl{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(Cl(e,n.x,r.x,i.x),Cl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends fl{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(Cl(e,n.x,r.x,i.x),Cl(e,n.y,r.y,i.y),Cl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends fl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Sl(a,o.x,s.x,c.x,l.x),Sl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},au=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:xl,CubicBezierCurve:Tl,CubicBezierCurve3:El,EllipseCurve:pl,LineCurve:eu,LineCurve3:tu,QuadraticBezierCurve:nu,QuadraticBezierCurve3:ru,SplineCurve:iu}),ou=class extends fl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new au[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new au[n.type]().fromJSON(n))}return this}},su=class extends ou{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eu(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new nu(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Tl(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new iu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cu=class extends su{constructor(e){super(e),this.uuid=sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new su().fromJSON(n))}return this}};function lu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=uu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=uu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(xu(o))}i.sort(_u);for(let e=0;e<i.length;e++)n=vu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fu(a,o,n,s,c,l,0),o}function uu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ad(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ad(i/r|0,e[i],e[i+1],a);return a&&Eu(a,a.next)&&(od(a),a=a.next),a}function du(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Eu(n,n.next)||Tu(n.prev,n,n.next)===0)){if(od(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=bu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?mu(e,r,i,a):pu(e))t.push(c.i,e.i,l.i),od(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=hu(du(e),t),fu(e,t,n,r,i,a,2)):o===2&&gu(e,t,n,r,i,a):fu(du(e),t,n,r,i,a,1);break}}}function pu(e){let t=e.prev,n=e.next;if(Tu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Cu(r,o,i,s,a,c,p.x,p.y)&&Tu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mu(e,t,n,r){let i=e.prev,a=e.next;if(Tu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=bu(f,p,t,n,r),_=bu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cu(o,l,s,u,c,d,v.x,v.y)&&Tu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cu(o,l,s,u,c,d,y.x,y.y)&&Tu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cu(o,l,s,u,c,d,v.x,v.y)&&Tu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cu(o,l,s,u,c,d,y.x,y.y)&&Tu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Eu(r,i)&&ed(r,n,n.next,i)&&rd(r,i)&&rd(i,r)&&(t.push(r.i,n.i,i.i),od(n),od(n.next),n=e=i),n=n.next}while(n!==e);return du(n)}function gu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&wu(o,e)){let s=id(o,e);o=du(o,o.next),s=du(s,s.next),fu(o,t,n,r,i,a,0),fu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _u(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function vu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Eu(e,n))return n;do{if(Eu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Su(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);rd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&yu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=id(n,e);return du(r,r.next),du(n,n.next)}function yu(e,t){return Tu(e.prev,e,t.prev)<0&&Tu(t.next,e,e.next)<0}function bu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function xu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Su(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Cu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Su(e,t,n,r,i,a,o,s)}function wu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ed(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(rd(e,t)&&rd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Tu(e.prev,e,t.prev)||Tu(e,t.prev,t))||Eu(e,t)&&Tu(e.prev,e,e.next)>0&&Tu(t.prev,t,t.next)>0)}function Tu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Eu(e,t){return e.x===t.x&&e.y===t.y}function ed(e,t,n,r){let i=nd(Tu(e,t,n)),a=nd(Tu(e,t,r)),o=nd(Tu(n,r,e)),s=nd(Tu(n,r,t));return!!(i!==a&&o!==s||i===0&&td(e,n,t)||a===0&&td(e,r,t)||o===0&&td(n,e,r)||s===0&&td(n,t,r))}function td(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function nd(e){return e>0?1:e<0?-1:0}function rd(e,t){return Tu(e.prev,e,e.next)<0?Tu(e,t,e.next)>=0&&Tu(e,e.prev,t)>=0:Tu(e,t,e.prev)<0||Tu(e,e.next,t)<0}function id(e,t){let n=sd(e.i,e.x,e.y),r=sd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ad(e,t,n,r){let i=sd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function od(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var cd=class{static triangulate(e,t,n=2){return lu(e,t,n)}},ld=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ud(e),dd(n,e);let a=e.length;t.forEach(ud);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,dd(n,t[e]);let o=cd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ud(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function dd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var fd=class e extends uo{constructor(e=new cu([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Ta(r,3)),this.setAttribute(`uv`,new Ta(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?pd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ld.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ld.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],A,re=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),re=re.concat(A)}let j;if(p===0)j=ld.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);M(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];A=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],A[e],a);M(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}j=ld.triangulateShape(e,t)}let ie=j.length,ae=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],re[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),M(x.x,x.y,x.z)):M(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],re[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),M(x.x,x.y,x.z)):M(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);M(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],A[e],r);_?M(i.x,i.y+g[s-1].y,g[s-1].x+n):M(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ie;e++){let n=j[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ie;e++){let n=j[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=j[e];se(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=j[e];se(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function M(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new au[i.type]().fromJSON(i)),new e(r,t.options)}},pd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},md=class e extends uo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ta(p,3)),this.setAttribute(`normal`,new Ta(m,3)),this.setAttribute(`uv`,new Ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hd=class e extends uo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ta(p,3)),this.setAttribute(`normal`,new Ta(m,3)),this.setAttribute(`uv`,new Ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vd(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _d(e){let t={};for(let n=0;n<e.length;n++){let r=gd(e[n]);for(let e in r)t[e]=r[e]}return t}function vd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var bd={clone:gd,merge:_d},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cd=class extends go{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wd=class extends Cd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Td=class extends go{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ed=class extends go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ef=class extends go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var nf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rf=class extends nf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case P:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case P:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},af=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},of=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sf=class extends nf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},cf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=tf(t,this.TimeBufferType),this.values=tf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tf(e.times,Array),values:tf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case N:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return N;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};cf.prototype.ValueTypeName=``,cf.prototype.TimeBufferType=Float32Array,cf.prototype.ValueBufferType=Float32Array,cf.prototype.DefaultInterpolation=N;var lf=class extends cf{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`bool`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=dt,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`color`;var df=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}};df.prototype.ValueTypeName=`number`;var ff=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},pf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}};pf.prototype.ValueTypeName=`quaternion`,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends cf{constructor(e,t,n){super(e,t,n)}};mf.prototype.ValueTypeName=`string`,mf.prototype.ValueBufferType=Array,mf.prototype.DefaultInterpolation=dt,mf.prototype.InterpolantFactoryMethodLinear=void 0,mf.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`vector`;var gf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_f(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_f(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _f(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var vf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},yf=class{constructor(e){this.manager=e===void 0?vf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var bf=new WeakMap,xf=class extends yf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=bf.get(a);e===void 0&&(e=[],bf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ct(`img`);function s(){l(),t&&t(this);let n=bf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}bf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),gf.remove(`image:${e}`);let n=bf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}bf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gf.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},Sf=class extends yf{constructor(e){super(e)}load(e,t,n,r){let i=new er,a=new xf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Cf=class extends ai{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wf=new W,Tf=new V,Ef=new V,ep=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new U(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),Ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ef),t.updateMatrixWorld(),wf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tp=new V,np=new dn,rp=new V,ip=class extends ai{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tp,np,rp),rp.x===1&&rp.y===1&&rp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tp,np,rp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tp,np,rp),rp.x===1&&rp.y===1&&rp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tp,np,rp.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ap=new V,op=new B,sp=new B,cp=class extends ip{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ap.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ap.x,ap.y).multiplyScalar(-e/ap.z),ap.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ap.x,ap.y).multiplyScalar(-e/ap.z)}getViewSize(e,t){return this.getViewBounds(e,op,sp),t.subVectors(sp,op)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lp=class extends ep{constructor(){super(new cp(90,1,.5,500)),this.isPointLightShadow=!0}},up=class extends Cf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new lp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dp=class extends ip{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fp=class extends uo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pp=-90,mp=1,hp=class extends ai{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cp(pp,mp,e,t);r.layers=this.layers,this.add(r);let i=new cp(pp,mp,e,t);i.layers=this.layers,this.add(i);let a=new cp(pp,mp,e,t);a.layers=this.layers,this.add(a);let o=new cp(pp,mp,e,t);o.layers=this.layers,this.add(o);let s=new cp(pp,mp,e,t);s.layers=this.layers,this.add(s);let c=new cp(pp,mp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gp=class extends cp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},_p=RegExp(`[\\[\\]\\.:\\/]`,`g`),vp=`[^\\[\\]\\.:\\/]`,yp=`((?:WC+[\\/:])*)`.replace(`WC`,vp),bp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vp),xp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vp),Sp=RegExp(`^`+yp+`([^\\[\\]:\\/]+)?`+bp+xp+`$`),Cp=[`material`,`materials`,`bones`,`map`],wp=class{constructor(e,t,n){let r=n||Tp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_p,``)}static parseTrackName(e){let t=Sp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Ep(e,t,n,r){let i=function(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case T:return e*t;case k:case te:return e*t/i.components*i.byteLength;case ne:case A:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case re:return e*t*4/i.components*i.byteLength;case j:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case M:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}Tp.Composite=wp,Tp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tp.prototype.GetterByBindingType=[Tp.prototype._getValue_direct,Tp.prototype._getValue_array,Tp.prototype._getValue_arrayElement,Tp.prototype._getValue_toArray],Tp.prototype.SetterByBindingTypeAndVersioning=[[Tp.prototype._setValue_direct,Tp.prototype._setValue_direct_setNeedsUpdate,Tp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tp.prototype._setValue_array,Tp.prototype._setValue_array_setNeedsUpdate,Tp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tp.prototype._setValue_arrayElement,Tp.prototype._setValue_arrayElement_setNeedsUpdate,Tp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tp.prototype._setValue_fromArray,Tp.prototype._setValue_fromArray_setNeedsUpdate,Tp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);function em(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function tm(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
}`},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},nm={basic:{uniforms:_d([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:_d([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:_d([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:_d([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:_d([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:_d([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:_d([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:_d([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:_d([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:_d([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:_d([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:_d([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:_d([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};nm.physical={uniforms:_d([nm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var rm={r:0,b:0,g:0},im=new W,am=new H;am.set(-1,0,0,0,1,0,0,0,1);function om(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(rm,yd(e)),n.buffers.color.setClear(rm.r,rm.g,rm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new K(new ul(1,1,1),new Cd({name:`BackgroundCubeMaterial`,uniforms:gd(nm.backgroundCube.uniforms),vertexShader:nm.backgroundCube.vertexShader,fragmentShader:nm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(am),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new md(2,2),new Cd({name:`BackgroundMaterial`,uniforms:gd(nm.background.uniforms),vertexShader:nm.background.vertexShader,fragmentShader:nm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function sm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function um(e){let t=this,n=null,r=0,i=!1,a=!1,o=new el,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dm=4,fm=[.125,.215,.35,.446,.526,.582],pm=20,mm=256,hm=new dp,gm=new G,_m=null,vm=0,ym=0,bm=!1,xm=new V,Sm=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xm}=i;_m=this._renderer.getRenderTarget(),vm=this._renderer.getActiveCubeFace(),ym=this._renderer.getActiveMipmapLevel(),bm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(_m,vm,ym),this._renderer.xr.enabled=bm,e.scissorTest=!1,wm(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_m=this._renderer.getRenderTarget(),vm=this._renderer.getActiveCubeFace(),ym=this._renderer.getActiveMipmapLevel(),bm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:l,minFilter:l,generateMipmaps:!1,type:y,format:D,colorSpace:I,depthBuffer:!1},r=Cm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-dm+1+fm.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-dm?s=fm[o-e+dm-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new uo;h.setAttribute(`position`,new Sa(f,3)),h.setAttribute(`uv`,new Sa(p,2)),h.setAttribute(`faceIndex`,new Sa(m,1)),r.push(new K(h,null)),i>dm&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(pm),i=new V(0,1,0);return new Cd({name:`SphericalGaussianBlur`,defines:{n:pm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new Cd({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:mm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:eh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new K(new uo,e);this._renderer.compile(t,hm)}_sceneToCubeUV(e,t,n,r,i){let a=new cp(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(gm),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new K(new ul,new ms({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(gm),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;wm(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tm());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;wm(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,hm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-dm?n-d+dm:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,wm(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,hm),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,wm(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,hm)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&R(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):pm;m>pm&&L(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pm}`);let h=[],g=0;for(let e=0;e<pm;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];wm(t,3*v*(r>_-dm?r-_+dm:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,hm)}};function Cm(e,t,n){let r=new nr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function wm(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Tm(){return new Cd({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Em(){return new Cd({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function eh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var th=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ul(5,5,5),i=new Cd({name:`CubemapFromEquirect`,uniforms:gd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new hp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function nh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Sm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new th(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ih(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?wa:Ca)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function ah(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function oh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function sh(e,t,n){let r=new WeakMap,i=new U;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new rr(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ch(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uh(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new sl(t,n):void 0}),s=new nr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new uo;c.setAttribute(`position`,new Ta([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new Ta([0,2,0,0,2,0],2));let l=new wd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new K(c,l),d=new dp(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,g=null,_=[],v=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&_.length===0)return!1;if(g=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},_n.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=lh[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(g),e.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var dh=new er,fh=new sl(1,1),ph=new rr,mh=new ir,hh=new al,gh=[],_h=[],vh=new Float32Array(16),yh=new Float32Array(9),bh=new Float32Array(4);function xh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gh[i];if(a===void 0&&(a=new Float32Array(i),gh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Sh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ch(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wh(e,t){let n=_h[t];n===void 0&&(n=new Int32Array(t),_h[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Th(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2fv(this.addr,t),Ch(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sh(n,t))return;e.uniform3fv(this.addr,t),Ch(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4fv(this.addr,t),Ch(n,t)}}function ng(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;bh.set(r),e.uniformMatrix2fv(this.addr,!1,bh),Ch(n,r)}}function rg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;yh.set(r),e.uniformMatrix3fv(this.addr,!1,yh),Ch(n,r)}}function ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ch(n,t)}else{if(Sh(n,r))return;vh.set(r),e.uniformMatrix4fv(this.addr,!1,vh),Ch(n,r)}}function ag(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2iv(this.addr,t),Ch(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sh(n,t))return;e.uniform3iv(this.addr,t),Ch(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4iv(this.addr,t),Ch(n,t)}}function lg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sh(n,t))return;e.uniform2uiv(this.addr,t),Ch(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sh(n,t))return;e.uniform3uiv(this.addr,t),Ch(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sh(n,t))return;e.uniform4uiv(this.addr,t),Ch(n,t)}}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(fh.compareFunction=n.isReversedDepthBuffer()?518:515,a=fh):a=dh,n.setTexture2D(t||a,i)}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mh,i)}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||hh,i)}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ph,i)}function _g(e,t){e.uniform1fv(this.addr,t)}function vg(e,t){let n=xh(t,this.size,2);e.uniform2fv(this.addr,n)}function yg(e,t){let n=xh(t,this.size,3);e.uniform3fv(this.addr,n)}function bg(e,t){let n=xh(t,this.size,4);e.uniform4fv(this.addr,n)}function xg(e,t){let n=xh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sg(e,t){let n=xh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cg(e,t){let n=xh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wg(e,t){e.uniform1iv(this.addr,t)}function Tg(e,t){e.uniform2iv(this.addr,t)}function Eg(e,t){e.uniform3iv(this.addr,t)}function e_(e,t){e.uniform4iv(this.addr,t)}function t_(e,t){e.uniform1uiv(this.addr,t)}function n_(e,t){e.uniform2uiv(this.addr,t)}function r_(e,t){e.uniform3uiv(this.addr,t)}function i_(e,t){e.uniform4uiv(this.addr,t)}function a_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i),o;Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?fh:dh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function o_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i);Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mh,a[e])}function s_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i);Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||hh,a[e])}function c_(e,t,n){let r=this.cache,i=t.length,a=wh(n,i);Sh(r,a)||(e.uniform1iv(this.addr,a),Ch(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ph,a[e])}var l_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Th;case 35664:return Eh;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return rg;case 35676:return ig;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return sg;case 35669:case 35673:return cg;case 5125:return lg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return gg}}(t.type)}},u_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return bg;case 35674:return xg;case 35675:return Sg;case 35676:return Cg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return r_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return c_}}(t.type)}},d_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},f_=/(\w+)(\])?(\[|\.)?/g;function p_(e,t){e.seq.push(t),e.map[t.id]=t}function m_(e,t,n){let r=e.name,i=r.length;for(f_.lastIndex=0;;){let a=f_.exec(r),o=f_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){p_(n,l===void 0?new l_(s,e,t):new u_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new d_(s),p_(n,e)),n=e}}}var h_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);m_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function g_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var __=37297,v_=0,y_=new H;function b_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var x_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},S_=new V;function C_(e){return e!==``}function w_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function T_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function e1(e){return e.replace(E_,n1)}var t1=new Map;function n1(e,t){let n=q[t];if(n===void 0){let e=t1.get(t);if(e!==void 0)n=q[e],L(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return e1(n)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i1(e){return e.replace(r1,a1)}function a1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c1={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},l1={302:`ENVMAP_MODE_REFRACTION`},u1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:c1[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u1[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(C_).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(C_).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(C_).join(`
`)).length>0&&(_+=`
`)):(g=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(C_).join(`
`),_=[o1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=x_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(y_,_n.workingColorSpace,e);let t=`mat3( ${y_.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(S_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${S_.x.toFixed(4)}, ${S_.y.toFixed(4)}, ${S_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(C_).join(`
`)),o=e1(o),o=w_(o,n),o=T_(o,n),s=e1(s),s=w_(s,n),s=T_(s,n),o=i1(o),s=i1(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=g_(i,i.VERTEX_SHADER,y),S=g_(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=b_(i,x,`vertex`),n=b_(i,S,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new h_(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,__)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var f1=0,p1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m1(e),t.set(e,n)),n}},m1=class{constructor(e){this.id=f1++,this.code=e,this.usedTimes=0}};function h1(e,t,n,r,i,a){let o=new gr,s=new p1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,ee,k,te;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=nm[w];O=e.vertexShader,ee=e.fragmentShader}else{O=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,te=t.id}let ne=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),re=h.isInstancedMesh===!0,j=h.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!S,M=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.dispersion>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=me&&!!i.anisotropyMap,xe=he&&!!i.clearcoatMap,Se=he&&!!i.clearcoatNormalMap,Ce=he&&!!i.clearcoatRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,et=ve&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ye&&!!i.transmissionMap,at=ye&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(dt=e.toneMapping);let N={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:ee,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:j,batchingColor:j&&h._colorsTexture!==null,instancing:re,instancingColor:re&&h.instanceColor!==null,instancingMorph:re&&h.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&S.mapping,envMapCubeUVHeight:C,aoMap:M,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:be,clearcoat:he,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,dispersion:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ye,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ie&&m(i.map.channel),aoMapUv:M&&m(i.aoMap.channel),lightMapUv:se&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:le&&m(i.normalMap.channel),displacementMapUv:ue&&m(i.displacementMap.channel),emissiveMapUv:de&&m(i.emissiveMap.channel),metalnessMapUv:fe&&m(i.metalnessMap.channel),roughnessMapUv:pe&&m(i.roughnessMap.channel),anisotropyMapUv:be&&m(i.anisotropyMap.channel),clearcoatMapUv:xe&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&m(i.sheenRoughnessMap.channel),specularMapUv:tt&&m(i.specularMap.channel),specularColorMapUv:nt&&m(i.specularColorMap.channel),specularIntensityMapUv:rt&&m(i.specularIntensityMap.channel),transmissionMapUv:it&&m(i.transmissionMap.channel),thicknessMapUv:at&&m(i.thicknessMap.channel),alphaMapUv:st&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(le||me),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(ie||st),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return N.vertexUv1s=c.has(1),N.vertexUv2s=c.has(2),N.vertexUv3s=c.has(3),c.clear(),N},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=nm[t];n=bd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t,a){n.length>1&&n.sort(e||_1),r.length>1&&r.sort(t||v1),i.length>1&&i.sort(t||v1),a&&(n.reverse(),r.reverse(),i.reverse())}}}function b1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y1,e.set(t,[i])):n>=r.length?(i=new y1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new G};break;case`SpotLight`:n={position:new V,direction:new V,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var S1=0;function C1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w1(e){let t=new x1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(C1);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=S1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function T1(e){let t=new w1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function E1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T1(e),t.set(n,[a])):r>=i.length?(a=new T1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`,n0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],r0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],i0=new W,a0=new V,o0=new V;function s0(e,t,n){let r=new il,i=new B,a=new B,s=new U,c=new Ed,u=new ef,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new uo;g.setAttribute(`position`,new Sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new K(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new nr(i.x,i.y,{format:ne,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new sl(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new th(i.x),p.map.depthTexture=new cl(i.x,_)):(p.map=new nr(i.x,i.y),p.map.depthTexture=new sl(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}let x=p.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<x;t++){if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a0.setFromMatrixPosition(d.matrixWorld),e.position.copy(a0),o0.copy(e.position),o0.add(n0[t]),e.up.copy(r0[t]),e.lookAt(o0),e.updateMatrixWorld(),n.makeTranslation(-a0.x,-a0.y,-a0.z),i0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(i0,e.coordinateSystem,e.reversedDepth)}else p.updateMatrices(d);r=p.getFrustum(),T(n,c,p.camera,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new nr(i.x,i.y,{format:ne,type:y})),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value=n.mapSize,h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c0(e,t){let n=new function(){let t=!1,n=new U,r=null,i=new U(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,re={},j=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new U().fromArray(j),oe=new U().fromArray(ie);function M(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=M(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=M(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=M(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=M(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,re={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l0(e,t,n,r,f,p,m){let h=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),_=new B,v=new WeakMap,y=new Set,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):Ct(`canvas`)}function w(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function te(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=e.target;t.removeEventListener(`dispose`,ne),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}(t),t.isVideoTexture&&v.delete(t),t.isHTMLTexture&&y.delete(t)}function A(t){let n=t.target;n.removeEventListener(`dispose`,A),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),m.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],m.memory.textures--}let j=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=m.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ae={[hl]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},oe={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},M={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,M[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,f.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},m.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ce(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=w(i.image,!1,f.maxTextureSize);t=ye(i,t);let r=p.convert(i.format,i.colorSpace),u=p.convert(i.type),d=O(i.internalFormat,r,u,i.normalized,i.colorSpace,i.isVideoTexture);se(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,_=l.__version===void 0||s===!0,v=c.dataReady,b=te(i,t);if(i.isDepthTexture)d=k(i.format===ee,i.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,d,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,r,u,null));else if(i.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,b,d,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,d,m.width,m.height,0,r,u,m.data);i.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,b,d,t.width,t.height),v&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,u)):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,r,u,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,d,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(v){if(i.layerUpdates.size>0){let t=Ep(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}i.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,d,m.width,m.height,t.depth,0,m.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,u,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,d,m.width,m.height,t.depth,0,r,u,m.data)}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,b,d,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,d,m.width,m.height,0,r,u,m.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,d,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,d,t.width,t.height,t.depth),v){if(i.layerUpdates.size>0){let a=Ep(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,u,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,d,t.width,t.height,t.depth,0,r,u,t.data)}else if(i.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,b,d,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,d,t.width,t.height,t.depth,0,r,u,t.data);else if(i.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,b,d,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,d,i,a,0,r,u,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),y.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=be(h[0]);n.texStorage2D(e.TEXTURE_2D,b,d,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,u,m):n.texImage2D(e.TEXTURE_2D,t,d,r,u,m);i.generateMipmaps=!1}else if(g){if(_){let r=be(t);n.texStorage2D(e.TEXTURE_2D,b,d,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,u,t)}else n.texImage2D(e.TEXTURE_2D,0,d,r,u,t);T(i)&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function de(t,i,a,o,s,c){let l=p.convert(a.format,a.colorSpace),u=p.convert(a.type),d=O(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),m=r.get(a);if(m.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,m.__webglTexture,0,_e(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,m.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=p.convert(a.format,a.colorSpace),s=p.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ve(n)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);if(s.__renderTarget=i,s.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),o){if(s.__webglInit===void 0&&(s.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,ne)),s.__webglTexture===void 0){s.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),se(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=p.convert(i.depthTexture.format),r=p.convert(i.depthTexture.type),a;i.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,i.width,i.height,0,t,r,null)}}else ie(i.depthTexture,0);let c=s.__webglTexture,l=_e(i),u=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,d=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(i.depthTexture.format===1027)ve(i)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[],ge=[];function _e(e){return Math.min(f.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(_.width=e.naturalWidth||e.width,_.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(_.width=e.displayWidth,_.height=e.displayHeight):(_.width=e.width,_.height=e.height),_}this.allocateTextureUnit=function(){let e=j;return e>=f.maxTextures&&L(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+f.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ce(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!d?m[e]=w(i.image[e],!0,f.maxCubemapSize):m[e]=d?i.image[e].image:i.image[e],m[e]=ye(i,m[e]);let h=m[0],g=p.convert(i.format,i.colorSpace),_=p.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=te(i,h),C;if(se(e.TEXTURE_CUBE_MAP,i),u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,m.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),m.memory.textures++)}if(t.samples>0&&ve(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=p.convert(r.format,r.colorSpace),o=p.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)&&E(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),se(l,o),de(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),se(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)&&E(r),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),g===!0&&(he.length=0,ge.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(he.push(c),ge.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&g){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function u0(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`,p0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cd({vertexShader:d0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new md(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m0=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new p0,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new B,E=null,k=new cp;k.viewport=new U;let te=new cp;te.viewport=new U;let ne=[k,te],A=new gp,re=null,j=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,j=null,g.reset();for(let e in v)delete v[e];e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ee:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new nr(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new sl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new nr(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let M=new V,se=new V;function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=te.near=k.near=t,A.far=te.far=k.far=n,(re!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),re=A.near,j=A.far),A.layers.mask=e.layers.mask|6,k.layers.mask=A.layers.mask&-5,te.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?function(e,t,n){M.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=M.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(A,k,te):A.projectionMatrix.copy(k.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new em;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ne[n];o===void 0&&(o=new cp,o.layers.enable(n),o.viewport=new U,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ll,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},h0=new W,g0=new H;g0.set(-1,0,0,0,1,0,0,0,1);function _0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function v0(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return R(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b0=null,x0=class{constructor(e={}){let{canvas:t=function(){let e=Ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:v=f}=e;this.isWebGLRenderer=!0;let C;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);C=n.getContextAttributes().alpha}else C=o;let w=v,T=new Set([re,A,te]),E=new Set([f,_,h,S,b,x]),D=new Uint32Array(4),O=new Int32Array(4),ee=new V,k=null,j=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=gt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new U,ve=new U,ye=null,be=new G(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new U(0,0,Se,Ce),tt=new U(0,0,Se,Ce),nt=!1,rt=new il,it=!1,at=!1,ot=new W,st=new V,ct=new U,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return me===null?we:1}let N=n;function ft(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw R(`WebGLRenderer: `+e.message),e}let pt,mt,P,ht,F,I,_t,vt,yt,bt,xt,wt,Et,en,tn,nn,rn,an,on,sn,z,cn,ln;function un(){pt=new rh(N),pt.init(),z=new u0(N,pt),mt=new lm(N,pt,e,z),P=new c0(N,pt),mt.reversedDepthBuffer&&g&&P.buffers.depth.setReversed(!0),le=N.createFramebuffer(),ue=N.createFramebuffer(),de=N.createFramebuffer(),ht=new oh(N),F=new g1,I=new l0(N,pt,P,F,mt,z,ht),_t=new nh(M),vt=new tm(N),cn=new sm(N,vt),yt=new ih(N,vt,ht,cn),bt=new ch(N,yt,vt,cn,ht),an=new sh(N,mt,I),tn=new um(F),xt=new h1(M,_t,pt,mt,cn,tn),wt=new _0(M,F),Et=new b1,en=new E1(pt),rn=new om(M,_t,P,bt,C,c),nn=new s0(M,bt,mt),ln=new v0(N,ht,mt,P),on=new cm(N,pt,ht),sn=new ah(N,pt,ht),ht.programs=xt.programs,M.capabilities=mt,M.extensions=pt,M.properties=F,M.renderLists=Et,M.shadowMap=nn,M.state=P,M.info=ht}un(),w!==1009&&(oe=new uh(w,t.width,t.height,s,r,a));let B=new m0(M,N);function dn(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),se=!0}function fn(){Tt(`WebGLRenderer: Context Restored.`),se=!1;let e=ht.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),ht.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function pn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function H(e){let t=e.target;t.removeEventListener(`dispose`,H),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial&&xt.releaseShaderCache(e))})(e),F.remove(e)}(t)}function mn(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,n),e.side=0,e.needsUpdate=!0,Tn(e,t,n),e.side=2):Tn(e,t,n)}this.xr=B,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){B.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(w===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.viewport(_e.copy(et).multiplyScalar(we).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),P.scissor(ve.copy(tt).multiplyScalar(we).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){P.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=T.has(t)}if(e){let e=me.texture.type,t=E.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferuiv(N.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,N.clearBufferiv(N.COLOR,0,O))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),rn.dispose(),Et.dispose(),en.dispose(),F.dispose(),_t.dispose(),bt.dispose(),cn.dispose(),ln.dispose(),xt.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,gn),B.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,a,o){t===null&&(t=lt);let s=a.isMesh&&a.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,a){t.isScene!==!0&&(t=lt),I.resetTextureUnits();let o=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?M.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:_n.workingColorSpace,u=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,d=_t.get(r.envMap||s,u),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,b=v===void 0?0:v.length,x=F.get(r),S=j.state.lights;if(it===!0&&(at===!0||e!==ge)){let t=e===ge&&r.id===he;tn.setState(r,e,t)}let C=!1;r.version===x.__version?x.needsLights&&x.lightsStateVersion!==S.state.version?C=!0:x.outputColorSpace===c?a.isBatchedMesh&&x.batching===!1||!a.isBatchedMesh&&x.batching===!0||a.isBatchedMesh&&x.batchingColor===!0&&a.colorTexture===null||a.isBatchedMesh&&x.batchingColor===!1&&a.colorTexture!==null||a.isInstancedMesh&&x.instancing===!1||!a.isInstancedMesh&&x.instancing===!0||a.isSkinnedMesh&&x.skinning===!1||!a.isSkinnedMesh&&x.skinning===!0||a.isInstancedMesh&&x.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&x.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&x.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&x.instancingMorph===!1&&a.morphTexture!==null?C=!0:x.envMap===d?r.fog===!0&&x.fog!==o||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==tn.numPlanes||x.numIntersection!==tn.numIntersection)?C=!0:x.vertexAlphas===f&&x.vertexTangents===p&&x.morphTargets===m&&x.morphNormals===h&&x.morphColors===g&&x.toneMapping===_&&x.morphTargetsCount===b?!!x.lightProbeGrid!=j.state.lightProbeGridArray.length>0&&(C=!0):C=!0:C=!0:C=!0:(C=!0,x.__version=r.version);let w=x.currentProgram;C===!0&&(w=Tn(r,t,a),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,w,x));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=x.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==he&&(he=r.id,E=!0),x.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];ee.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(ee))return n}return null}(j.state.lightProbeGridArray,a);x.lightProbeGrid!==e&&(x.lightProbeGrid=e,E=!0)}if(T||ge!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,D=E=!0)}if(x.needsLights&&(S.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,S.state.directionalShadowMap,I),S.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,S.state.spotShadowMap,I),S.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,S.state.pointShadowMap,I)),a.isSkinnedMesh){O.setOptional(N,a,`bindMatrix`),O.setOptional(N,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,I))}a.isBatchedMesh&&(O.setOptional(N,a,`batchingTexture`),O.setValue(N,`batchingTexture`,a._matricesTexture,I),O.setOptional(N,a,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,a._indirectTexture,I),O.setOptional(N,a,`batchingColorTexture`),a._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,a._colorsTexture,I));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(a,n,w),(E||x.receiveShadow!==a.receiveShadow)&&(x.receiveShadow=a.receiveShadow,O.setValue(N,`receiveShadow`,a.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(b0===null&&(b0=new dc(y0,16,16,ne,y),b0.name=`DFG_LUT`,b0.minFilter=l,b0.magFilter=l,b0.wrapS=i,b0.wrapT=i,b0.generateMipmaps=!1,b0.needsUpdate=!0),b0)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),x.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),o&&r.fog===!0&&wt.refreshFogUniforms(k,o),wt.refreshMaterialUniforms(k,r,we,Ce,j.state.transmissionRenderTarget[e.id]),x.needsLights&&x.lightProbeGrid){let e=x.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}h_.upload(N,En(x),k,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(h_.upload(N,En(x),k,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,a.center),O.setValue(N,`modelViewMatrix`,a.modelViewMatrix),O.setValue(N,`normalMatrix`,a.normalMatrix),O.setValue(N,`modelMatrix`,a.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,a);P.setMaterial(r,s);let u=n.index,d=1;if(r.wireframe===!0){if((u=yt.getWireframeAttribute(n))===void 0)return;d=2}let f=n.drawRange,p=n.attributes.position,m=f.start*d,h=(f.start+f.count)*d;o!==null&&(m=Math.max(m,o.start*d),h=Math.min(h,(o.start+o.count)*d)),u===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,u.count));let g=h-m;if(g<0||g===1/0)return;cn.setup(a,r,c,n,u);let _,v=on;if(u!==null&&(_=vt.get(u),(v=sn).setIndex(_)),a.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(a.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),a.isLineSegments?v.setMode(N.LINES):a.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else a.isPoints?v.setMode(N.POINTS):a.isSprite&&v.setMode(N.TRIANGLES);if(a.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(a._multiDrawStarts,a._multiDrawCounts,a._multiDrawCount);else{let e=a._multiDrawStarts,t=a._multiDrawCounts,n=a._multiDrawCount,i=u?vt.get(u).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/i,t[r])}}else if(a.isInstancedMesh)v.renderInstances(m,g,a.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),j=en.get(n),j.init(t),ae.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];mn(a,n,e),r.add(a)}else mn(t,n,e),r.add(t)}}),j=ae.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){yn.stop()}function vn(){yn.start()}let yn=new em;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)j.pushLightProbeGrid(e);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||rt.intersectsSprite(e)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let t=bt.update(e),i=e.material;i.visible&&k.push(e,t,i,n,ct.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||rt.intersectsObject(e))){let t=bt.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ct.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&k.push(e,t,s,n,ct.z,o)}}else i.visible&&k.push(e,t,i,n,ct.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&tn.setGlobalState(M.clippingPlanes,n),r&&P.viewport(_e.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,mt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let i=j.state.transmissionRenderTarget[r.id],o=r.viewport||_e;i.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(i),M.getClearColor(be),(xe=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&rn.render(n);let u=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&tn.setGlobalState(M.clippingPlanes,r),Cn(e,n,r),I.updateMultisampleRenderTarget(i),I.updateRenderTargetMipmap(i),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(i),I.updateRenderTargetMipmap(i))}M.setRenderTarget(s,c,l),M.setClearColor(be,xe),p!==void 0&&(r.viewport=p),M.toneMapping=u}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Tn(e,t,n){t.isScene!==!0&&(t=lt);let r=F.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,H),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=xt.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,M),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=j.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=h_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}yn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){hn=e,B.setAnimationLoop(e),e===null?yn.stop():yn.start()},B.addEventListener(`sessionstart`,gn),B.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(M,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,me),j=en.get(e,ae.length),j.init(t),j.state.textureUnits=I.getTextureUnits(),ae.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),rt.setFromProjectionMatrix(ot,St,t.reversedDepth),at=this.localClippingEnabled,it=tn.init(this.clippingPlanes,at),k=Et.get(e,ie.length),k.init(),ie.push(k),B.enabled===!0&&B.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,M.sortObjects)}bn(e,t,0,M.sortObjects),k.finish(),M.sortObjects===!0&&k.sort(Te,Ee,t.reversedDepth),(ut=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1)&&rn.addToRenderList(k,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),it===!0&&tn.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),it===!0&&tn.endShadows(),(r&&oe.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ut&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(k,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ut&&rn.render(e),xn(k,e,t)}me!==null&&pe===0&&(I.updateMultisampleRenderTarget(me),I.updateRenderTargetMipmap(me)),r&&oe.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),cn.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(j=ae[ae.length-1],I.setTextureUnits(j.state.textureUnits),it===!0&&tn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,ie.pop(),k=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,P.viewport(_e),P.scissor(ve),P.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).floor(),ve.copy(tt).multiplyScalar(we).floor(),ye=nt;if(n!==0&&(r=le),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(_e),P.scissor(ve),P.setScissorTest(ye),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),!mt.textureFormatReadable(c)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!mt.textureTypeReadable(l)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,z.convert(c),z.convert(l),a)}finally{let e=me===null?null:F.get(me).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),!mt.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!mt.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,z.convert(l),z.convert(u),0);let f=me===null?null:F.get(me).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=z.convert(t.format),_=z.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ue),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,P.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}},S0=`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,C0=(e,t)=>new Cd({vertexShader:S0,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1}),w0=[[1,4],[.9,4],[.8,4],[.71,4],[.63,4],[.56,4],[.5,4],[.5,2],[.5,0],[.42,0]],T0=1440,E0=w0.map(([e,t])=>.9+e*e*(1.6+t*.37)),ev=(e,t)=>{let n=E0[e]*15.5/(t>24?t*.72:t),r=e+1;for(;r<w0.length-1&&E0[r]>n;)r++;return Math.min(r,w0.length-1)},tv=class{constructor(e,t=0){this.r=e,this.kam=new dp(-1,1,1,-1,0,1),this.ruta=new K(new md(2,2)),this.steg=Math.min(w0.length-1,Math.max(0,t|0)),this.tider=[],this.val={};let n={type:y,minFilter:l,magFilter:l,depthBuffer:!1};this.bild=new nr(4,4,{type:y,samples:4}),this.ner=[0,1,2,3,4].map(()=>new nr(4,4,n)),this.upp=[0,1,2,3].map(()=>new nr(4,4,n)),this.mNer=C0(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float forst; vec3 h(vec2 o){ vec3 c = texture2D(t, v + o * px).rgb; return forst > 0.5 ? min(c, vec3(24.0)) / (1.0 + max(c.r, max(c.g, c.b)) * 0.06) : c; }
      void main(){ vec3 c = h(vec2(0.0)) * 0.25 + (h(vec2(-1,-1)) + h(vec2(1,-1)) + h(vec2(-1,1)) + h(vec2(1,1))) * 0.125 + (h(vec2(-2,0)) + h(vec2(2,0)) + h(vec2(0,-2)) + h(vec2(0,2))) * 0.0625; if (forst > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(0.55, 2.4, l); } gl_FragColor = vec4(c, 1.0); }`,{t:{value:null},px:{value:new B},forst:{value:0}}),this.mUpp=C0(`varying vec2 v; uniform sampler2D t; uniform sampler2D u; uniform vec2 px; void main(){ vec3 c = texture2D(u, v).rgb * 0.25; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) c += texture2D(u, v + vec2(i, j) * px).rgb * (i == 0 && j == 0 ? 0.0 : i == 0 || j == 0 ? 0.125 : 0.0625); gl_FragColor = vec4(texture2D(t, v).rgb + c, 1.0); }`,{t:{value:null},u:{value:null},px:{value:new B}}),this.slut=C0(`varying vec2 v; uniform sampler2D t; uniform sampler2D g; uniform float ljus, tid, ont, glimt, ute, vin, klar; uniform vec3 lyft, varm;
      vec3 agxk(vec3 x){ vec3 a = x * x, b = a * a; return 15.5 * b * a - 40.14 * b * x + 31.96 * b - 6.868 * a * x + 0.4298 * a + 0.1191 * x - 0.00232; }
      vec3 agx(vec3 c){ const mat3 inn = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104); const mat3 utm = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
        c = inn * max(c, vec3(1e-10)); c = clamp((log2(c) + 12.47393) / 16.5, 0.0, 1.0); c = agxk(c); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = pow(max(c * vec3(1.0, 1.0, 1.0), 0.0), vec3(1.32)); l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = l + 1.18 * (c - l); c = utm * c; return pow(max(c, 0.0), vec3(1.0 / 1.0)); }
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){ vec2 m = v - 0.5; vec3 c = texture2D(t, v).rgb; c += texture2D(g, v).rgb * 0.16; c *= 1.0 - dot(m, m) * vin; { float vi = max(0.0, min(c.r, c.b) - c.g) * ute; c.r -= vi * 0.75; c.g += vi * 0.25; float g0 = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(c, mix(vec3(g0), c, 0.80) * vec3(0.90, 1.04, 1.02), ute); } c = agx(c * ljus); float l = dot(c, vec3(0.3, 0.59, 0.11)); c = max(vec3(0.0), l + (c - l) * klar) * mix(vec3(1.0), varm, smoothstep(0.15, 0.75, l)); c += lyft * (1.0 - l) * (1.0 - l); float kant = smoothstep(0.22, 0.72, length(m * vec2(1.0, 0.86))); c = mix(c, vec3(l * 0.5 + 0.16, l * 0.16, l * 0.13), ont * kant * 0.85); c = mix(c, vec3(l), ont * 0.35); c += glimt * vec3(1.0, 0.95, 0.85); c += (h(gl_FragCoord.xy + fract(tid) * 311.0) - 0.5) * 0.022; gl_FragColor = vec4(c, 1.0); }`,{t:{value:null},g:{value:null},ljus:{value:2.2},tid:{value:0},ont:{value:0},glimt:{value:0},ute:{value:1},lyft:{value:new V(0,.004,.01)},vin:{value:.62},klar:{value:1},varm:{value:new V(1,1,1)}})}farger(e={}){let t=this.slut.uniforms;t.vin.value=e.vin??.62,t.klar.value=e.klar??1,t.varm.value.set(...e.varm??[1,1,1]),t.lyft.value.set(...e.skugga??[0,.004,.01])}storlek(e,t){this.b=e,this.h=t,this.r.setPixelRatio(1);let n=Math.min(window.devicePixelRatio,T0/t)*w0[this.steg][0],r=w0[this.steg][1];this.bild.samples!==r&&(this.bild.dispose(),this.bild.samples=r);let i=Math.round(e*n),a=Math.round(t*n);this.r.setSize(i,a,!1),this.bild.setSize(i,a);let o=i,s=a;for(let[e,t]of this.ner.entries())o=Math.max(2,o>>1),s=Math.max(2,s>>1),t.setSize(o,s),this.upp[e]?.setSize(o,s);this.punkter=[i,a]}matt(e){if(e>2e3)return;this.tider.push(e);let t=this.tider.length;if(t<45&&(t<6||this.tider.reduce((e,t)=>e+t)<1500))return;let n=[...this.tider].sort((e,t)=>e-t)[Math.floor(t*.67)];this.tider.length=0;let r=((e,t,n)=>n<=18.8?(e.fran=void 0,t):e.klar?t:e.fran!==void 0&&E0[t]<.45*E0[e.fran]&&n>.85*e.ms?(e.klar=!0,e.fran):t>=w0.length-1?t:(e.fran===void 0&&(e.fran=t,e.ms=n),ev(t,n)))(this.val,this.steg,n);r!==this.steg&&(this.steg=r,this.storlek(this.b,this.h),this.bytt?.(this.steg))}pass(e,t){this.ruta.material=e,this.r.setRenderTarget(t),this.r.render(this.ruta,this.kam)}rita(e,t){let n=this.r;n.setRenderTarget(this.bild),n.clear(),e();let r=this.bild;for(let[e,t]of this.ner.entries()){let n=this.mNer.uniforms;n.t.value=r.texture,n.px.value.set(1/r.width,1/r.height),n.forst.value=+!e,this.pass(this.mNer,t),r=t}for(let e=3;e>=0;e--){let t=this.mUpp.uniforms;t.t.value=this.ner[e].texture,t.u.value=r.texture,t.px.value.set(1/r.width,1/r.height),this.pass(this.mUpp,this.upp[e]),r=this.upp[e]}let i=this.slut.uniforms;i.t.value=this.bild.texture,i.g.value=r.texture,i.tid.value=t,this.pass(this.slut,null)}},nv=null,rv=null,iv=null,av=null,ov=0,sv=null,cv=null,lv=null,uv=0,dv=0,fv=0,pv=null,mv=0,hv=new V,gv=new V,_v=new U,vv=new U,yv=1,bv=class extends ai{constructor(e=1,t=1,n=1,r,i,a){super(),this.isLightProbeGrid=!0,this.width=e,this.height=t,this.depth=n,this.resolution=new V(r===void 0?Math.max(2,Math.round(e)+1):r,i===void 0?Math.max(2,Math.round(t)+1):i,a===void 0?Math.max(2,Math.round(n)+1):a),this.boundingBox=new na,this.texture=null,this._renderTarget=null,this.updateBoundingBox()}getProbePosition(e,t,n,r){let i=this.position,a=this.resolution,o=this.width,s=this.height,c=this.depth;return r.set(a.x>1?i.x-o/2+e*o/(a.x-1):i.x,a.y>1?i.y-s/2+t*s/(a.y-1):i.y,a.z>1?i.z-c/2+n*c/(a.z-1):i.z),r}updateBoundingBox(){gv.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,gv)}bake(e,t,n={}){let{bounces:r=0}=n,{cubeRenderTarget:i,cubeCamera:a}=function(e){let{cubemapSize:t=8,near:n=.1,far:r=100}=e;return(cv===null||t!==uv||n!==dv||r!==fv)&&(cv!==null&&cv.dispose(),cv=new th(t,{type:y}),lv=new hp(n,r,cv),uv=t,dv=n,fv=r),function(e){xv(),e!==ov&&(av!==null&&av.dispose(),av=new Cd({precision:`highp`,defines:{CUBEMAP_SIZE:e},uniforms:{envMap:{value:null}},vertexShader:`
				void main() {
					gl_Position = vec4( position.xy, 0.0, 1.0 );
				}
			`,fragmentShader:`
				#include <common>

				uniform samplerCube envMap;

				void main() {

					int coefIndex = int( gl_FragCoord.x );

					vec3 accum0 = vec3( 0.0 );
					vec3 accum1 = vec3( 0.0 );
					vec3 accum2 = vec3( 0.0 );
					vec3 accum3 = vec3( 0.0 );
					vec3 accum4 = vec3( 0.0 );
					vec3 accum5 = vec3( 0.0 );
					vec3 accum6 = vec3( 0.0 );
					vec3 accum7 = vec3( 0.0 );
					vec3 accum8 = vec3( 0.0 );
					float totalWeight = 0.0;
					float pixelSize = 2.0 / float( CUBEMAP_SIZE );

					for ( int face = 0; face < 6; face ++ ) {

						for ( int iy = 0; iy < CUBEMAP_SIZE; iy ++ ) {

							for ( int ix = 0; ix < CUBEMAP_SIZE; ix ++ ) {

								// WebGL cubemaps have a left-handed orientation (flip = -1)
								float col = ( float( ix ) + 0.5 ) * pixelSize - 1.0;
								float row = 1.0 - ( float( iy ) + 0.5 ) * pixelSize;

								vec3 coord;

								if ( face == 0 ) coord = vec3( 1.0, row, -col );
								else if ( face == 1 ) coord = vec3( -1.0, row, col );
								else if ( face == 2 ) coord = vec3( col, 1.0, -row );
								else if ( face == 3 ) coord = vec3( col, -1.0, row );
								else if ( face == 4 ) coord = vec3( col, row, 1.0 );
								else coord = vec3( -col, row, -1.0 );

								float lengthSq = dot( coord, coord );
								float weight = 4.0 / ( sqrt( lengthSq ) * lengthSq );
								totalWeight += weight;

								vec3 dir = normalize( coord );
								vec3 cw = textureCube( envMap, coord ).rgb * weight;

								// band 0
								accum0 += cw * 0.282095;

								// band 1
								accum1 += cw * ( 0.488603 * dir.y );
								accum2 += cw * ( 0.488603 * dir.z );
								accum3 += cw * ( 0.488603 * dir.x );

								// band 2
								accum4 += cw * ( 1.092548 * ( dir.x * dir.y ) );
								accum5 += cw * ( 1.092548 * ( dir.y * dir.z ) );
								accum6 += cw * ( 0.315392 * ( 3.0 * dir.z * dir.z - 1.0 ) );
								accum7 += cw * ( 1.092548 * ( dir.x * dir.z ) );
								accum8 += cw * ( 0.546274 * ( dir.x * dir.x - dir.y * dir.y ) );

							}

						}

					}

					float norm = 4.0 * PI / totalWeight;

					vec3 accum;
					if ( coefIndex == 0 ) accum = accum0;
					else if ( coefIndex == 1 ) accum = accum1;
					else if ( coefIndex == 2 ) accum = accum2;
					else if ( coefIndex == 3 ) accum = accum3;
					else if ( coefIndex == 4 ) accum = accum4;
					else if ( coefIndex == 5 ) accum = accum5;
					else if ( coefIndex == 6 ) accum = accum6;
					else if ( coefIndex == 7 ) accum = accum7;
					else accum = accum8;

					gl_FragColor = vec4( accum * norm, 1.0 );

				}
			`}),ov=e)}(t),{cubeRenderTarget:cv,cubeCamera:lv}}(n);this._ensureTextures(),this.updateBoundingBox();let s=this.resolution,c=s.x*s.y*s.z,l=((pv===null||mv!==c)&&(pv!==null&&pv.dispose(),pv=new nr(9,c,{type:v,minFilter:o,magFilter:o,depthBuffer:!1}),mv=c),pv),u=e.getRenderTarget();e.getViewport(_v),e.getScissor(vv);let d=e.getScissorTest(),f=t.matrixWorldAutoUpdate;f===!0&&(t.updateMatrixWorld(!0),t.matrixWorldAutoUpdate=!1);let p=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,function(){if(sv===null){xv(),sv=[];for(let e=0;e<7;e++)sv[e]=new Cd({precision:`highp`,defines:{TEXTURE_INDEX:e},uniforms:{batchTexture:{value:null},resolution:{value:new V},sliceZ:{value:0}},vertexShader:`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`,fragmentShader:`
				uniform sampler2D batchTexture;
				uniform vec3 resolution;
				uniform int sliceZ;

				void main() {

					int ix = int( gl_FragCoord.x );
					int iy = int( gl_FragCoord.y );
					int iz = sliceZ;

					int probeIndex = ix + iy * int( resolution.x ) + iz * int( resolution.x ) * int( resolution.y );

					// Read 9 SH coefficients from the batch texture row
					vec4 c0 = texelFetch( batchTexture, ivec2( 0, probeIndex ), 0 );
					vec4 c1 = texelFetch( batchTexture, ivec2( 1, probeIndex ), 0 );
					vec4 c2 = texelFetch( batchTexture, ivec2( 2, probeIndex ), 0 );
					vec4 c3 = texelFetch( batchTexture, ivec2( 3, probeIndex ), 0 );
					vec4 c4 = texelFetch( batchTexture, ivec2( 4, probeIndex ), 0 );
					vec4 c5 = texelFetch( batchTexture, ivec2( 5, probeIndex ), 0 );
					vec4 c6 = texelFetch( batchTexture, ivec2( 6, probeIndex ), 0 );
					vec4 c7 = texelFetch( batchTexture, ivec2( 7, probeIndex ), 0 );
					vec4 c8 = texelFetch( batchTexture, ivec2( 8, probeIndex ), 0 );

					// Pack into the output format for this texture index
					#if TEXTURE_INDEX == 0
						gl_FragColor = vec4( c0.rgb, c1.r );
					#elif TEXTURE_INDEX == 1
						gl_FragColor = vec4( c1.gb, c2.rg );
					#elif TEXTURE_INDEX == 2
						gl_FragColor = vec4( c2.b, c3.rgb );
					#elif TEXTURE_INDEX == 3
						gl_FragColor = vec4( c4.rgb, c5.r );
					#elif TEXTURE_INDEX == 4
						gl_FragColor = vec4( c5.gb, c6.rg );
					#elif TEXTURE_INDEX == 5
						gl_FragColor = vec4( c6.b, c7.rgb );
					#else
						gl_FragColor = vec4( c8.rgb, 0.0 );
					#endif

				}
			`})}}();let m=s.z+2,h=this._renderTarget;for(let n=0;n<=r;n++){this.visible=n>0,l.scissorTest=!1,l.viewport.set(0,0,9,c),e.setRenderTarget(l),e.clear(),l.scissorTest=!0;for(let n=0;n<s.z;n++)for(let r=0;r<s.y;r++)for(let o=0;o<s.x;o++){let c=o+r*s.x+n*s.x*s.y;this.getProbePosition(o,r,n,hv),a.position.copy(hv),a.update(e,t),av.uniforms.envMap.value=i.texture,iv.material=av,l.viewport.set(0,c,9,1),l.scissor.set(0,c,9,1),e.setRenderTarget(l),e.render(nv,rv)}h.scissorTest=!1,h.viewport.set(0,0,s.x,s.y);for(let t=0;t<7;t++){sv[t].uniforms.batchTexture.value=l.texture,sv[t].uniforms.resolution.value.copy(s);for(let n=0;n<s.z;n++)sv[t].uniforms.sliceZ.value=n,iv.material=sv[t],e.setRenderTarget(h,t*m+yv+n),e.render(nv,rv);sv[t].uniforms.sliceZ.value=0,iv.material=sv[t],e.setRenderTarget(h,t*m),e.render(nv,rv),sv[t].uniforms.sliceZ.value=s.z-1,iv.material=sv[t],e.setRenderTarget(h,t*m+yv+s.z),e.render(nv,rv)}}e.shadowMap.autoUpdate=p,e.setRenderTarget(u),e.setViewport(_v),e.setScissor(vv),e.setScissorTest(d),t.matrixWorldAutoUpdate=f,this.visible=!0}_ensureTextures(){if(this._renderTarget!==null)return;let e=this.resolution,t=new ar(e.x,e.y,7*(e.z+2),{format:D,type:v,minFilter:l,magFilter:l,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=t,this.texture=t.texture}dispose(){this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null)}};function xv(){nv===null&&(rv=new dp(-1,1,1,-1,0,1),iv=new K(new md(2,2)),(nv=new mi).add(iv))}async function Sv(e){let t=await new Response(e.body.pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer(),n=new DataView(t).getUint32(0,!0);return{huvud:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),b:new Uint8Array(t,4+n)}}function Cv(e,t){let{n,k:r,vid:i}=t,a=t.typ.endsWith(`16`)?16:8,o=a===16?new Uint16Array(n*r):t.typ===`int8`?new Int8Array(n*r):new Uint8Array(n*r),s=a===16?o:new Uint8Array(o.buffer),c=a===16?65535:255,l=i;for(let t=0;t<r;t++){let i=0;for(let o=0;o<n;o++){let u=a===16?e[l+o]|e[l+n+o]<<8:e[l+o];i=i+(u>>>1^-(u&1))&c,s[o*r+t]=i}l+=a===16?2*n:n}return o}var wv={p:`position`,n:`normal`,uv:`uv`,uv1:`uv1`,la:`ljusA`,lb:`ljusB`,bi:`skinIndex`,bw:`skinWeight`,c:`farg`,pi:`pal`,ii:`inst`};function Tv(e,t){let n=new uo,r=0;for(let[i,a]of Object.entries(t.attr)){let t=Cv(e.b,a);if(r=a.n,a.lo){let e=new Float32Array(t.length);for(let n=0;n<t.length;n++)e[n]=a.lo[n%a.k]+t[n]*a.sk[n%a.k];n.setAttribute(wv[i],new Sa(e,a.k))}else n.setAttribute(wv[i],new Sa(t,a.k,![`bi`,`pi`,`ii`].includes(i)))}return n.setIndex(new Sa(function(e,t,n){let{n:r,vid:i}=t,a=n>65535?new Uint32Array(r):new Uint16Array(r),o=0;for(let t=0;t<r;t++){let n=(e[i+t]|e[i+r+t]<<8|e[i+2*r+t]<<16|e[i+3*r+t]<<24)>>>0;o+=n>>>1^-(n&1),a[t]=o}return a}(e.b,t.ix,r),1)),n.computeBoundingBox(),n.boundingSphere=new no,n.boundingBox.getCenter(n.boundingSphere.center),n.boundingSphere.radius=n.boundingBox.getSize(new V).length()/2,n}function Ev(e,t){let n=Cv(e.b,t),r=new Float32Array(n.length);for(let e=0;e<n.length;e++)r[e]=t.lo[e%t.k]+n[e]*t.sk[e%t.k];return r}var ey={betong:[`concrete_wall_006`,.34,[.78,.8,.82],.35,1.25,{smuts:.75,snotackt:1}],vagg:[`concrete_wall_008`,.4,[.8,.84,.82],.4,1,{smuts:.5,malad:1}],golv:[`concrete_floor_painted`,.5,[.62,.66,.66],.45,1,{strav:.66,smuts:.25}],innertak:[`concrete_wall_004`,.3,[.72,.75,.75],.3,1,{smuts:.4}],dorr:[`green_metal_rust`,.8,[.55,.62,.58],.6,1,{metall:.4,smuts:.4,djup:.7}],container:[`green_metal_rust`,.6,[.62,.66,.6],.7,1,{metall:.3,smuts:.5,snotackt:1}],karm:[`green_metal_rust`,1.3,[.62,.66,.66],.1,1,{metall:.4,smuts:.5,djup:.6}],stal:[`rusty_metal_02`,1.4,[.5,.5,.5],.35,1,{plus:.25}],maststal:[`rusty_metal_02`,.9,[.75,.77,.78],.3,1,{plus:.4}],galler:[`rusty_metal_02`,1.2,[.45,.46,.47],.2,1,{plus:.4}],racke:[`green_metal_rust`,2,[1.5,1.05,.35],0,2.2,{metall:.2}],korr:[`green_metal_rust`,.7,[.7,.76,.76],.1,1,{metall:.4,djup:.4,snotackt:.6}],ror:[`green_metal_rust`,1,[.9,.95,.94],.1,1,{metall:.4,djup:.5}],ror_rod:[`green_metal_rust`,1,[.7,.1,.07],0,2,{metall:.2,djup:.4}],rost:[`rusty_metal_02`,1,[.8,.7,.6],1,1,{}],skap:[`green_metal_rust`,.5,[1,1.12,1.08],.1,1.7,{metall:.15,smuts:.3,djup:.4}],rackplat:[`painted_concrete`,.6,[.08,.085,.09],0,1,{plus:.35,strav:.8,djup:.1}],modul_mork:[`painted_concrete`,1,[.05,.052,.055],0,1,{plus:.3,strav:.7,djup:.1}],modul_ljus:[`painted_concrete`,1,[.42,.44,.42],0,1,{plus:.1,strav:.8,djup:.1}],pult:[`green_metal_rust`,.7,[.8,.9,.86],.15,1.4,{metall:.2,smuts:.3,djup:.3}],pultpanel:[`painted_concrete`,1.2,[.11,.12,.12],0,1,{plus:.3,djup:.1,strav:.8}],element:[`green_metal_rust`,.8,[1.1,1.1,1.02],.1,1.5,{metall:.1,djup:.3}],bordsskiva:[`painted_concrete`,.8,[.3,.31,.29],0,1,{strav:.7,djup:.1}],sno:[`snow_02`,.42,[.84,.9,.98],.6,1.12,{strav:1,sno:1,djup:1.1}],plat:[`green_metal_rust`,.6,[.55,.58,.6],.3,1,{plus:.2,snotackt:1}]},ty={svart:[[.018,.019,.02],.6,0],blank:[[.55,.56,.56],.28,1],kabel_gra:[[.2,.21,.21],.55,0],papper:[[.7,.69,.62],.9,0],ventil:[[.42,.03,.02],.4,.1],knapp_gra:[[.3,.31,.29],.5,0],knapp_gul:[[.55,.32,.03],.45,0,[1,.55,.08],.16],knapp_rod:[[.35,.03,.02],.45,0,[1,.08,.04],.2],diod_gron:[[.02,.1,.03],.4,0,[.15,1,.3],1.6],diod_gul:[[.1,.06,0],.4,0,[1,.6,.08],1.6],diod_rod:[[.1,0,0],.4,0,[1,.05,.03],1.6],siffror:[[.02,0,0],.3,0,[1,.2,.05],.5],madrass:[[.42,.41,.36],.95,0],orngott:[[.55,.55,.52],.95,0],filt:[[.1,.115,.085],1,0],kupol:[[.72,.75,.78],.5,0],karta:[[.5,.5,.45],.7,0],varningsljus:[[.3,0,0],.3,0,[1,.05,.02],7]},ny=`varying vec3 vPl; varying vec3 vNo;
#ifdef I_HORN
attribute vec3 ljusA; attribute vec3 ljusB; varying vec3 vLa; varying vec3 vLb;
#else
attribute vec2 uv1; varying vec2 vLj;
#endif`,ry=`vPl = position; vNo = normal;
#ifdef I_HORN
vLa = ljusA; vLb = ljusB;
#else
vLj = uv1;
#endif`,iy=`uniform float skuggniva;
float figurskugga() { // figurernas skugga: ett djup uppifrån, mjukare ju högre upp kroppen är
  vec2 u = (vVarld.xz - skuggyta.xy) * skuggyta.zw; if (u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0) return 0.0;
  float s = 0.0; float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832;
  for (int i = 0; i < 10; i++) { float r = sqrt((float(i) + 0.5) / 10.0); float t = a + float(i) * 2.39996; vec4 d = texture2D(skuggbild, u + vec2(cos(t), sin(t)) * r * 0.30 * skuggyta.zw); float h = d.r * 4.0 - 1.0 - (vVarld.y - skuggniva); s += d.a * smoothstep(0.02, 0.10, h) * smoothstep(1.9, 0.1, h) * step(vVarld.y - skuggniva, 2.0); }
  return s / 10.0;
}
`,ay=`varying vec3 vPl; varying vec3 vNo; uniform sampler2D brusbild; uniform sampler2D skuggbild; uniform vec4 skuggyta; uniform float skuggstyrka; uniform vec4 dis; uniform float hogst; uniform vec3 rumMitt; uniform vec3 rumLo; uniform vec3 rumHi; uniform float glans;
#ifdef I_HORN
varying vec3 vLa; varying vec3 vLb;
#else
varying vec2 vLj; uniform sampler2D ljusbild; uniform sampler2D riktbild;
#endif
#ifdef SKANNAT
uniform sampler2D yFarg; uniform sampler2D yNorm; uniform sampler2D yArm; uniform float skala; uniform vec3 ton; uniform vec4 inst; uniform vec4 inst2; uniform vec2 inst3;
#endif
vec3 ytN; vec3 ytArm; float ytSno = 0.0;
vec3 avkoda(vec3 a) { return a * a * hogst; }
${iy}`,oy=`
  vec3 n0 = normalize(vNo); if (!gl_FrontFacing) n0 = -n0; ytN = n0; ytArm = vec3(1.0, roughness, metalness);
#ifdef SKANNAT
  { vec3 an = abs(n0); vec3 q = vec3(vPl.x, -vPl.y, vPl.z) * skala; vec3 gx = dFdx(q), gy = dFdy(q); vec2 u, dx, dy; int ax = an.y > an.x && an.y > an.z ? 1 : (an.x > an.z ? 0 : 2);
    if (ax == 1) { u = q.xz; dx = gx.xz; dy = gy.xz; } else if (ax == 0) { u = q.zy; dx = gx.zy; dy = gy.zy; } else { u = q.xy; dx = gx.xy; dy = gy.xy; }
    vec3 c = textureGrad(yFarg, u, dx, dy).rgb; vec3 a = textureGrad(yArm, u, dx, dy).rgb; vec3 m = textureGrad(yNorm, u, dx, dy).xyz * 2.0 - 1.0;
    float b1 = texture2D(brusbild, (ax == 1 ? vPl.xz : ax == 0 ? vPl.zy : vPl.xy) * 0.11).r, b2 = texture2D(brusbild, (ax == 1 ? vPl.xz : ax == 0 ? vPl.zy : vPl.xy) * 0.43 + 0.37).r;
#ifdef SNO
    { float b = texture2D(brusbild, vPl.xz * 0.13 + 0.3).r; vec2 u2 = mat2(0.83, -0.56, 0.56, 0.83) * u * 0.63 + 0.4; float bl = smoothstep(0.4, 0.6, b); c = mix(c, texture2D(yFarg, u2).rgb, bl); m = mix(m, texture2D(yNorm, u2).xyz * 2.0 - 1.0, bl); vec3 m2 = texture2D(yNorm, u * 0.21 + 0.2).xyz * 2.0 - 1.0; m.xy += m2.xy * 0.7; }
#endif
    
#ifdef SNO
    c = mix(vec3(0.62), c, 0.55); a.r = mix(1.0, a.r, 0.6);
#endif
    vec3 t = ax == 1 ? vec3(m.x, 0.0, -m.y) : ax == 0 ? vec3(0.0, m.y, m.x) : vec3(m.x, m.y, 0.0); ytN = normalize(n0 + t * inst.z);
    float g = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(g), c, inst.x) * ton * inst.y; float ruff = a.g * inst.w, met = clamp(a.b * inst2.x + inst2.y, 0.0, 1.0); float inne = step(abs(vPl.x), 8.02) * step(abs(vPl.z), 5.02) * step(0.3, vPl.y);
#ifdef MALAD
    { float h = vPl.y - 0.42; float nott = smoothstep(0.50, 0.74, b1 + smoothstep(0.5, 0.0, h) * 0.22); float k = smoothstep(0.004, -0.004, h - 1.55) * mix(1.0, smoothstep(0.30, 0.40, texture2D(brusbild, u / skala * 1.9 + 0.2).r + (a.g - 0.5) * 0.4), 0.85 * nott); c = mix(c, vec3(0.115, 0.17, 0.145) * (0.72 + g * 0.66), k); ruff = mix(ruff, 0.36 + a.g * 0.12, k * 0.85); float li = smoothstep(0.012, 0.006, abs(h - 1.55)); c *= 1.0 - li * 0.35; }
#endif
    float rinn = texture2D(brusbild, vec2((vPl.x + vPl.z) * 0.55, vPl.y * 0.035)).r * texture2D(brusbild, vec2((vPl.x - vPl.z) * 1.9, vPl.y * 0.05 + 0.5)).r; float sta = ax == 1 ? 0.0 : 1.0; float sm = smoothstep(0.2, 0.55, rinn) * sta * 0.7 + smoothstep(0.5, 0.75, b1) * 0.5 + inne * smoothstep(0.45, 0.0, vPl.y - 0.42) * sta * (0.3 + b2 * 0.6); c *= 1.0 - clamp(sm * inst2.z, 0.0, 0.8);
#ifdef GOLV
    { c = mix(vec3(0.118, 0.126, 0.122), c, 0.36); float v = smoothstep(0.50, 0.66, b1 * 0.6 + b2 * 0.4); ruff = mix(ruff, 0.16 + a.g * 0.16, v * 0.8); c *= 1.0 - v * 0.28; float dr = exp(-max(0.0, 4.98 - vPl.z) * 0.9) * smoothstep(1.9, 0.5, abs(vPl.x)) * smoothstep(0.42, 0.62, b2 * 0.6 + b1 * 0.5); c = mix(c, vec3(0.62, 0.68, 0.74), dr * 0.75); ruff = mix(ruff, 0.5, dr * 0.5); } // blöta fläckar, och snö som har blåst in vid dörren
#endif
#ifdef SNOTACKT
    { float fin = texture2D(brusbild, u / skala * 1.7).r * 0.5 + texture2D(brusbild, u / skala * 5.3).r * 0.5; float upp = smoothstep(0.45, 0.85, ytN.y + (b2 - 0.5) * 0.5); float lov = max(dot(n0, normalize(vec3(-0.75, 0.15, 0.62))), 0.0); float niva = 0.05 + lov * 0.35 + (b1 - 0.5) * 1.1; float fast = smoothstep(0.25, -0.55, (vPl.y - niva) * 1.2 + (fin - 0.5) * 1.5) * 0.95 + smoothstep(0.62, 1.05, fin * 0.95 + (b1 - 0.5) * 0.7 + lov * 0.18) * 0.5 * step(0.05, lov); ytSno = clamp(max(upp, fast) * (1.0 - inne) * inst2.w, 0.0, 1.0); c = mix(c, vec3(0.80, 0.85, 0.92) * (0.86 + b2 * 0.2), ytSno); ruff = mix(ruff, 0.8, ytSno); met *= 1.0 - ytSno; ytN = normalize(mix(ytN, n0 + (vec3(b2, b1, b2) - 0.5) * 0.35, ytSno * 0.8)); }
#endif
    diffuseColor.rgb = c; ytArm = vec3(a.r, clamp(ruff, 0.06, 1.0), met); }
#endif`,sy=`{ float du = max(step(8.1, abs(vVarld.x)), max(step(4.94, vVarld.z), max(step(vVarld.z, -4.94), step(3.5, vVarld.y)))); float dd = max(0.0, distance(vVarld, cameraPosition) - 3.0); float lag = exp(-max(0.0, vVarld.y - 2.0) * 0.045); gl_FragColor.rgb = mix(gl_FragColor.rgb, dis.rgb, du * (1.0 - exp(-dd * dis.w * lag))); }`,cy=`
  vec3 wN = ytN; vec3 N0 = normalize(vNo); if (!gl_FrontFacing) N0 = -N0; vec3 U0 = abs(N0.y) > 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0); vec3 T0 = normalize(cross(U0, N0)), B0 = cross(N0, T0);
#ifdef I_HORN
  vec3 lj = avkoda(vLa), lr = vLb;
#else
  vec3 lj = avkoda(texture2D(ljusbild, vLj).rgb), lr = texture2D(riktbild, vLj).rgb;
#endif
  vec3 lv = vec3(dot(wN, normalize(T0 * -0.40825 + B0 * -0.70711 + N0 * 0.57735)), dot(wN, normalize(T0 * -0.40825 + B0 * 0.70711 + N0 * 0.57735)), dot(wN, normalize(T0 * 0.81650 + N0 * 0.57735))); lv = max(lv, 0.0); lv *= lv; float skug = figurskugga() * skuggstyrka * smoothstep(-0.2, 0.5, N0.y);
  float rikt = 3.0 * dot(lv, lr) / max(lr.x + lr.y + lr.z, 0.01); vec3 bakat = lj * rikt * (1.0 - skug); irradiance += bakat * PI;
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
  { vec3 wV = inverseTransformDirection(geometryViewDir, viewMatrix); vec3 vv = inverseTransformDirection(geometryNormal, viewMatrix); vec3 r = reflect(-wV, vv); r = normalize(mix(r, vv, material.roughness * material.roughness)); vec3 wp = vVarld; vec3 f1 = (rumHi - wp) / r, f2 = (rumLo - wp) / r; vec3 fm = max(f1, f2); float fa = min(min(fm.x, fm.y), fm.z); vec3 rb = rumHi.y > 50.0 ? r : wp + r * fa - rumMitt;
    float ljusnad = dot(bakat, vec3(0.2126, 0.7152, 0.0722)); bool utomhus = rumHi.y > 50.0; radiance += textureCubeUV(envMap, rb, utomhus ? max(material.roughness, 0.8) : material.roughness).rgb * envMapIntensity * (utomhus ? mix(0.3, 1.0, metalness) : 1.0) * mix(1.0, clamp(ljusnad * glans, 0.0, 1.0), 0.35 + 0.65 * material.roughness) * ytArm.r * (1.0 - skug * 0.7); } // blänket dämpas där det är mörkt, annars lyser skrymslen
#endif`,Y={brusbild:{value:null},skuggbild:{value:null},skuggyta:{value:new U(0,0,1,1)},skuggniva:{value:0},skuggstyrka:{value:.75},glodtak:{value:3},tid:{value:0},larm:{value:0},larmv:{value:0},dis:{value:new U(.175,.215,.31,.0115)}},ly=null,uy=e=>{ly=e},dy=(e,t,n=!1)=>{let r=ly(e,t,n);return r.wrapS=r.wrapT=hl,r};function fy(e,{karta:t,rum:n,sak:r,hogst:i,ljus:a,rikt:o,lyft:s}){let c=ey[e],l=ty[e],u=new Td({roughness:.7,metalness:0});u.name=e;let d={...Y,hogst:{value:i},ljusbild:{value:a},riktbild:{value:o},rumMitt:{value:n.mitt},rumLo:{value:n.lo},rumHi:{value:n.hi},glans:{value:n.glans}};if(u.defines={...u.defines},t||(u.defines.I_HORN=``),r){let t=e.replace(`:`,`-`);u.map=dy(t+`_d`,!0,!0),r.n&&(u.normalMap=dy(t+`_n`,!1,!0)),r.a&&(u.roughnessMap=u.metalnessMap=dy(t+`_a`,!1,!0)),u.roughness=u.metalness=1,u.defines.SAK=``}else if(c){let[t,n,r,i,a,o]=c;u.defines.SKANNAT=``,Object.assign(d,{yFarg:{value:dy(t+`_d`,!0)},yNorm:{value:dy(t+`_n`)},yArm:{value:dy(t+`_a`)},skala:{value:n},ton:{value:new V(...r)},inst:{value:new U(i,a,o.djup??1,o.strav??1)},inst2:{value:new U(o.metall??1,o.plus??0,o.smuts??.3,o.snotackt??0)}}),o.malad&&(u.defines.MALAD=``),o.snotackt&&(u.defines.SNOTACKT=``),o.sno&&(u.defines.SNO=``),e===`golv`&&(u.defines.GOLV=``)}else l?(u.color=new G().setRGB(...l[0]),u.roughness=l[1],u.metalness=l[2],l[3]&&(u.emissive=new G().setRGB(...l[3]),u.emissiveIntensity=l[4])):u.color=new G(1,0,1);return s&&(u.defines.HUS=``),u.onBeforeCompile=e=>{Object.assign(e.uniforms,d),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vVarld;
`+ny).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+ry+`
vVarld = (modelMatrix * vec4(position, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vVarld;
`+ay+(s?s[0]:``)).replace(`#include <map_fragment>`,`#include <map_fragment>
`+oy).replace(`#include <roughnessmap_fragment>`,r?`#include <roughnessmap_fragment>
ytArm.g = roughnessFactor;`:`float roughnessFactor = ytArm.g;`).replace(`#include <metalnessmap_fragment>`,r?`#include <metalnessmap_fragment>`:`float metalnessFactor = ytArm.b;`).replace(`#include <normal_fragment_maps>`,r?`#include <normal_fragment_maps>
ytN = inverseTransformDirection(normal, viewMatrix);`:`normal = normalize((viewMatrix * vec4(ytN, 0.0)).xyz);`).replace(`#include <lights_fragment_maps>`,s?cy.replace(`  vec3 lv =`,`  lj *= rorslack(vVarld); vec3 lv =`)+`
  irradiance += larmljus(vVarld, ytN) * PI;
`+s[1]:cy).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
`+sy)},u.customProgramCacheKey=()=>`yta`+Object.keys(u.defines).join()+(r?`s`:``)+(s?`l`:``),u}var py={hus:[[-8.35,-5.3,8.35,5.3,3.7],[-1.35,5,1.35,6.5,3]],lampor:[[1.05,2.4,5.9,1,.66,.36],[-7.1,3,10.5,.28,.31,.35],[7.6,3,9.8,.28,.31,.35]]};function my(e,t,n,r,i=py){let a=i.hus.map(([e,t,n,r,i])=>`p.x > ${(+e).toFixed(2)} && p.x < ${(+n).toFixed(2)} && p.z > ${(+t).toFixed(2)} && p.z < ${(+r).toFixed(2)} && p.y < ${(+i).toFixed(2)}`).map(e=>`(${e})`).join(` || `)||`false`,o=e=>(+e).toFixed(3),s=(i.lampor??[]).map(([e,t,n,r,i,a])=>`{ vec3 e = vP - vec3(${o(e)}, ${o(t)}, ${o(n)}); l += vec3(${o(r)}, ${o(i)}, ${o(a)}) * exp(-dot(e, e) * 0.16) * 0.9; }`).join(` `),c=new fp;c.setAttribute(`position`,new Sa(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]);let l=new Float32Array(e*4),u=7,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<l.length;e++)l[e]=d();c.setAttribute(`fro`,new hc(l,4)),c.instanceCount=e;let f=new Cd({side:2,transparent:!0,depthWrite:!1,blending:1,uniforms:{tid:{value:0},oga:{value:new V},ruta:{value:new V(...t)},st:{value:n},styrka:{value:r},farg:{value:new V(.5,.58,.72)}},vertexShader:`attribute vec4 fro; uniform float tid, st; uniform vec3 oga, ruta; varying vec2 v; varying float al; varying vec3 vP;
      void main(){ vec3 fart = vec3(1.9 + fro.w * 1.3, -1.5 - fro.z * 0.8, -1.3 - fro.x * 0.8); vec3 p = fro.xyz * ruta + fart * tid + vec3(sin(tid * 1.3 + fro.w * 40.0), sin(tid * 0.9 + fro.x * 30.0) * 0.3, cos(tid * 1.1 + fro.y * 40.0)) * 0.16; p = mod(p - oga, ruta) - ruta * 0.5 + oga; vP = p; vec4 m = viewMatrix * vec4(p, 1.0); vec3 dv = normalize((viewMatrix * vec4(fart, 0.0)).xyz); vec2 d = normalize(dv.xy + 1e-4); float s = st * (0.6 + fro.w * 0.9); vec2 q = position.xy; m.xy += (d * q.y * 1.9 + vec2(-d.y, d.x) * q.x) * s; v = q; float av = -m.z; al = smoothstep(0.7, 2.6, av) * smoothstep(ruta.x * 0.5, ruta.x * 0.3, length(p - oga)); if (${a}) al = 0.0; gl_Position = projectionMatrix * m; if (al <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`varying vec2 v; varying float al; varying vec3 vP; uniform float styrka; uniform vec3 farg; void main(){ float d = dot(v, v); if (d > 1.0) discard; vec3 l = vec3(0.0); ${s} gl_FragColor = vec4(farg + l, (1.0 - d) * al * styrka); }`}),p=new K(c,f);return p.frustumCulled=!1,p.renderOrder=5,p.stega=(e,t)=>{f.uniforms.tid.value=e,f.uniforms.oga.value.copy(t)},p}var hy=8,gy=Math.random;Object.assign(Y,{rorA:{value:Array.from({length:hy},()=>new U)},rorB:{value:Array.from({length:hy},()=>new U)},rorn:{value:0},siren:{value:Array.from({length:6},()=>new U(0,-999,0,0))},fyll:{value:new U},tagsken:{value:new U(0,0,0,-1.96)}});var _y=`uniform vec4 rorA[${hy}]; uniform vec4 rorB[${hy}]; uniform int rorn; uniform vec4 siren[6]; uniform float larm, larmv; uniform vec4 tagsken;
bool rorhar(vec3 a) { return a.x > rumLo.x - 0.4 && a.x < rumHi.x + 0.4 && a.z > rumLo.z - 0.4 && a.z < rumHi.z + 0.4; }
float rorslack(vec3 p) { // rummet runt ett rör som är släckt blir mörkare
  float k = 1.0; for (int i = 0; i < ${hy}; i++) { if (i >= rorn) break; float av = 1.0 - rorA[i].w; if (av < 0.01) continue; vec3 e = p - rorA[i].xyz; if (e.y > 0.6) continue; e.xz = sign(e.xz) * max(abs(e.xz) - rorB[i].xy, 0.0); e.y *= 0.7; k -= av * 0.72 * smoothstep(5.0, 0.6, length(e)); } return max(k, 0.16);
}
#ifdef HUS
bool inneh(vec3 p) { return abs(p.x) < 8.06 && abs(p.z) < 5.06 && p.y < 3.4; } // Kalfjället har inga rum i ljuset: larmet inne ska inte lysa genom väggen
#endif
vec3 larmljus(vec3 p, vec3 n) { // två ljuskäglor som snurrar i varje larmlampa
  vec3 s = vec3(0.0);
  if (tagsken.z > 0.01 && p.y < -6.0 && p.y > -11.8) { // de tända fönstren sveper förbi, och strålkastarna lyser upp tunneln framför
    float dx = abs(p.x - tagsken.w) - 1.46, ut = max(tagsken.x - p.z, p.z - tagsken.y); if (dx > 0.0 && (p.x < 0.5 || p.y > -7.5)) { float w = mix(0.55 + 0.45 * cos((p.z - tagsken.x) * 2.6), 0.6, smoothstep(0.5, 5.0, dx)), a = ut < 0.0 ? w * smoothstep(0.0, 1.0, -ut) : 0.55 * exp(-ut * 0.16); vec3 l = normalize(vec3(tagsken.w - p.x, -8.9 - p.y, 0.0)); s += vec3(1.0, 0.93, 0.80) * tagsken.z * a * (0.25 + 0.75 * max(dot(n, l), 0.0)) / (1.0 + dx * 0.5 + dx * dx * 0.1); } }
  if (larm < 0.01) return s;
  for (int i = 0; i < 6; i++) { vec3 e = siren[i].xyz - p;
#ifdef HUS
    if (inneh(siren[i].xyz) != inneh(p)) continue;
#endif
    if (e.y < -1.8 || e.y > 3.6) continue; float d2 = dot(e, e); if (d2 > 260.0) continue; vec3 l = e / sqrt(d2 + 0.01); float v = cos(atan(e.z, e.x) - larmv - siren[i].w); float k = 0.10 + pow(v * v, 7.0); s += vec3(1.0, 0.035, 0.015) * larm * 0.85 * k * (0.25 + 0.75 * max(dot(n, l), 0.0)) * smoothstep(-1.8, -1.3, e.y) / (1.2 + d2 * 0.12); }
  return s;
}`,vy=`{ // lysrören speglas i blanka golv och kakel: närmaste punkten på röret räknas som lampa
  float rg = material.roughness, ner = smoothstep(-0.35, 0.0, N0.y) * (1.0 - smoothstep(0.42, 0.68, rg)); if (ner > 0.01 && rorn > 0) { vec3 V = normalize(cameraPosition - vVarld), R = reflect(-V, ytN); float a = max(rg * rg, 0.012), nv = max(dot(ytN, V), 0.04), fr = pow(1.0 - nv, 5.0); vec3 F = mix(vec3(0.045), diffuseColor.rgb, metalnessFactor); F += (1.0 - F) * fr * (1.0 - rg * 0.7); vec3 sum = vec3(0.0);
    for (int i = 0; i < ${hy}; i++) { if (i >= rorn) break; vec4 A = rorA[i], B = rorB[i]; if (A.w < 0.02 || !rorhar(A.xyz)) continue; vec3 h = vec3(B.x, 0.0, B.y), l0 = A.xyz - h - vVarld, ld = h * 2.0; float rl = dot(R, ld), t = clamp((dot(R, l0) * rl - dot(l0, ld)) / max(dot(ld, ld) - rl * rl, 1e-4), 0.0, 1.0); vec3 L = l0 + ld * t; float d = length(L); float stark = step(1.5, B.z), ut = 26.0 + 34.0 * stark; if (d > ut) continue; L /= d; float nl = dot(ytN, L); if (nl <= 0.0) continue; vec3 H = normalize(L + V); float nh = max(dot(ytN, H), 0.0), a2 = min(a + 0.06 / d, 1.0), q = nh * nh * (a2 * a2 - 1.0) + 1.0; float D = a * a2 / (3.1416 * q * q); sum += mix(vec3(0.80, 0.94, 1.0), vec3(1.0, 0.88, 0.70), B.z - 2.0 * stark) * A.w * B.w * D * nl / (1.0 + d * d) * smoothstep(ut, ut * 0.54, d); }
    totalEmissiveRadiance += min(sum * F, vec3(2.5)) * (1.0 - skug * 0.8) * ner; } }`,yy=e=>{let t=Math.floor(e),n=e-t,r=e=>{let t=Math.sin(e*127.1)*43758.5;return t-Math.floor(t)};return r(t)+(r(t+1)-r(t))*n*n*(3-2*n)},by=class{constructor(e,t){this.v=e,this.q=t,this.s=e.scen,this.tid=0,this.handelser=[];let n=(n,r)=>{let i=e.celler?.[n];return i?.lo?i.lo[1]:Math.max(-99,...(t.golv??[0]).filter(e=>e<r-1))};this.ror=t.ror.map(([e,r,i,a,o,s,,c,l,u,d=1],f)=>({i:f,p:new V(e,r,i),hx:a,hz:o,varm:+(s>c),rum:l,v:1,fro:f*17.3,sort:u===`S`&&t.utan?.includes(l)?`O`:u,kraft:d,hojd:r-n(l,r)}));for(let[e,n,r,i=1]of t.flimmer??[]){let t=this.nara({x:e,y:n,z:r},3);t&&(t.flimmer=i)}let r=new W;this.kapor=new Cc(new ul(1,1,1),new ms({toneMapped:!1}),this.ror.length),this.ror.forEach((e,t)=>{e.sort?r.makeScale(0,0,0):r.makeScale(e.hx*2+.012,.075,e.hz*2+.012).setPosition(e.p.x,e.p.y+.028,e.p.z),this.kapor.setMatrixAt(t,r),this.kapor.setColorAt(t,new G(0,0,0))}),this.kapor.frustumCulled=!1,this.kapor.name=`lysror`,this.s.add(this.kapor);let i=new fp;i.setAttribute(`position`,new Sa(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i.instanceCount=this.ror.length;let a=new Float32Array(this.ror.length*4),o=new Float32Array(this.ror.length*4);this.ror.forEach((e,t)=>{a.set([e.p.x,e.p.y,e.p.z,0],t*4),o.set([e.hx,e.hz,e.varm,Math.min(e.sort?9:3.4,e.hojd)],t*4)}),this.ka=new hc(a,4),i.setAttribute(`a0`,this.ka),i.setAttribute(`b0`,new hc(o,4)),this.kaglor=new K(i,new Cd({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{tid:Y.tid,brusbild:Y.brusbild},vertexShader:`attribute vec4 a0, b0; varying vec2 u; varying float k, br, sid; varying vec3 f, w; void main(){ u = position.xy; k = a0.w; f = mix(vec3(0.72, 0.90, 1.0), vec3(1.0, 0.86, 0.66), b0.z); vec3 ax = normalize(vec3(b0.x, 0.0, b0.y)); vec3 till = a0.xyz - cameraPosition; vec2 h = normalize(till.xz + 1e-4); vec3 s = vec3(-h.y, 0.0, h.x); float l = max(b0.x, b0.y) * abs(dot(ax, s)); float bredd = l + 0.10 + u.y * max(1.35, b0.w * 0.34); br = bredd; sid = u.x * bredd; w = a0.xyz + s * u.x * bredd - vec3(0.0, u.y * b0.w, 0.0); float d = length(till); float vid = b0.w > 3.5 ? 1.8 : 1.0; k *= smoothstep(0.8, 3.0, d) * smoothstep(34.0 * vid, 16.0 * vid, d) * (1.0 - 0.8 * smoothstep(0.45, 0.95, abs(till.y / d))); gl_Position = k < 0.002 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`varying vec2 u; varying float k, br, sid; varying vec3 f, w; uniform sampler2D brusbild; uniform float tid; void main(){ float x = max(0.0, 1.0 - abs(sid) / br); float a = smoothstep(0.0, 0.85, x) * exp(-u.y * 2.6) * (1.0 - u.y) * smoothstep(0.0, 0.03, u.y); float n = texture2D(brusbild, vec2(w.x + w.z, w.y) * 0.16 + vec2(tid * 0.006, tid * 0.011)).r; gl_FragColor = vec4(f * k * a * (0.45 + n * 1.1), 1.0); }`})),this.kaglor.frustumCulled=!1,this.kaglor.renderOrder=6,this.s.add(this.kaglor);let s=e.def.strid?.siren??[];this.siren=s.map(([e,t,n],r)=>{r<6&&Y.siren.value[r].set(e,t,n,r*1.9);let i=new K(new dl(.07,.085,.13,14),new Td({color:5900293,roughness:.25,emissive:0xff1005,emissiveIntensity:0}));i.position.set(e,t,n);let a=new K(new dl(.095,.095,.05,14),new Td({color:1382170,roughness:.6}));return a.position.y=.085,i.add(a),this.s.add(i),i});for(let e=s.length;e<6;e++)Y.siren.value[e].set(0,-999,0,0)}skenen(e){for(let t of this.siren){let n=new is(new _o({map:e,blending:2,depthWrite:!1,transparent:!0,color:0}));n.scale.setScalar(1.9),n.renderOrder=8,t.add(n),t.sken=n}}nara(e,t=99){let n=null,r=t;for(let t of this.ror){let i=Math.hypot(t.p.x-e.x,t.p.y-e.y,t.p.z-e.z);i<r&&(r=i,n=t)}return n}nolla(){for(let e of this.ror)e.trasig=!1;for(let e of this.rutor??[])e.borta&&=(e.pos.array.set(e.kopia,e.fran*3),e.pos.needsUpdate=!0,!1)}glasen(e){this.rutor=[];for(let t of e){if(t.parent?.userData.dorr)continue;let e=t.geometry.attributes.position,n=t.geometry.index,r=Array.from({length:e.count},(e,t)=>t),i=e=>r[e]===e?e:r[e]=i(r[e]);for(let e=0;e<n.count;e+=3)r[i(n.getX(e+1))]=i(n.getX(e)),r[i(n.getX(e+2))]=i(n.getX(e));let a={};for(let t=0;t<e.count;t++)(a[i(t)]??=[]).push(t);let o=[];for(let t of Object.values(a)){let n=new V(1e9,1e9,1e9),r=new V(-1e9,-1e9,-1e9),i=new V;for(let a of t)i.fromBufferAttribute(e,a),n.min(i),r.max(i);let a=o.find(e=>e.lo.x<r.x+.02&&e.hi.x>n.x-.02&&e.lo.y<r.y+.02&&e.hi.y>n.y-.02&&e.lo.z<r.z+.02&&e.hi.z>n.z-.02);a?(a.lo.min(n),a.hi.max(r),a.fran=Math.min(a.fran,...t),a.till=Math.max(a.till,...t)):o.push({lo:n,hi:r,fran:Math.min(...t),till:Math.max(...t),pos:e})}for(let t of o){let n=t.hi.clone().sub(t.lo),r=Math.min(n.x,n.z),i=Math.max(n.x,n.z);r>.13||i<.25||n.y<.25||i>9||(t.kopia=e.array.slice(t.fran*3,(t.till+1)*3),this.rutor.push(t))}}}skott(e,t,n){let r=[];for(let i of this.rutor??[]){if(i.borta)continue;let a=0,o=n;for(let n of[`x`,`y`,`z`]){let r=i.lo[n]-.015,s=i.hi[n]+.015;if(Math.abs(t[n])<1e-7){(e[n]<r||e[n]>s)&&(a=1,o=0);continue}let c=(r-e[n])/t[n],l=(s-e[n])/t[n];c>l&&([c,l]=[l,c]),a=Math.max(a,c),o=Math.min(o,l)}if(!(a>o)){i.borta=!0;for(let e=i.fran;e<=i.till;e++)i.pos.setXYZ(e,i.lo.x,i.lo.y,i.lo.z);i.pos.needsUpdate=!0,r.push({sort:`ruta`,lo:i.lo,hi:i.hi,p:new V(e.x+t.x*a,e.y+t.y*a,e.z+t.z*a)})}}for(let i of this.ror){if(i.trasig||i.sort)continue;let a=i.hx>i.hz?`x`:`z`,o=Math.max(i.hx,i.hz),s=9;for(let r=-4;r<=4;r++){let c={x:i.p.x,y:i.p.y+.03,z:i.p.z};c[a]+=o*r/4;let l=(c.x-e.x)*t.x+(c.y-e.y)*t.y+(c.z-e.z)*t.z;if(l<0||l>n+.4)continue;let u=Math.hypot(e.x+t.x*l-c.x,e.y+t.y*l-c.y,e.z+t.z*l-c.z);u<s&&(s=u)}s<Math.max(.12,o/8+.02,Math.min(i.hx,i.hz)+.05)&&r.push(this.slack(i))}return r}slack(e){return e.trasig=!0,e.slag=this.tid,{sort:`ror`,p:e.p.clone(),r:e}}small(e,t=5){return this.ror.filter(n=>!n.trasig&&!n.sort&&Math.abs(n.p.y-e.y)<4.5&&Math.hypot(n.p.x-e.x,n.p.z-e.z)<t&&gy()<.7).map(e=>this.slack(e))}flimret(e,t){if(this.skak>.05&&!e.trasig&&e.p.y<-6){let n=yy(t*23+e.fro);if(n<this.skak*.3)return .35+n}return e.trasig?t-e.slag<.35&&Math.sin(t*140)>.3?.7:0:e.flimmer?yy(t*.33+e.fro)>.5+(e.flimmer>1?-.14:0)?1-.06*yy(t*30):yy(t*17+e.fro*3)>.52?.85*yy(t*41)+.1:.03:1}stega(e,t,n,r=0){let i=((e,t,n)=>Math.min(n,Math.max(t,e)))(e-this.tid,0,.1);this.tid=e;let a=this.v.synlig,o=this.v.cellen?.(t.x,t.y,t.z),s=[],c=!1;for(let r of this.ror){let i=this.flimret(r,e);r.v=i;let l=!a||a.has(r.rum)||r.rum[0]===`u`;if(this.ka.array[r.i*4+3]=l&&r.sort!==`O`&&Math.abs(r.p.y-t.y)<12?i*this.q.kagla*(r.sort?.7:1)*(this.v.rum[r.rum]?.ljus?Math.min(.2,.05+this.v.rum[r.rum].ljus):.1):0,r.sist!==i&&!r.sort&&(r.sist=i,c=!0,xy.setRGB(...r.varm?[5.4,4.7,3.7]:[4.1,4.8,5.2]).multiplyScalar(i).addScalar(.02),this.kapor.setColorAt(r.i,xy)),l){let e=r.p.x-t.x,a=r.p.y-t.y,c=r.p.z-t.z,l=Math.hypot(e,a,c),u=n?e*n.x+c*n.z:0;s.push([l-u*.45-(i<.9?4:0)-(r.rum===o?12:0),r])}}this.ka.needsUpdate=!0,c&&(this.kapor.instanceColor.needsUpdate=!0),s.sort((e,t)=>e[0]-t[0]);let l=Math.min(r>6?3:r>3?4:r>0?6:hy,s.length);Y.rorn.value=l;for(let e=0;e<l;e++){let t=s[e][1];Y.rorA.value[e].set(t.p.x,t.p.y,t.p.z,t.v),Y.rorB.value[e].set(t.hx,t.hz,t.varm+(t.sort===`S`?2:0),(this.q.glans??1)*(t.sort?t.kraft*(t.sort===`S`&&t.hojd>6?4:.5):Math.max(t.hx,t.hz))*(this.v.rum[t.rum]?.ljus?.5+this.v.rum[t.rum].ljus*4:.8))}let u=Y.larm.value,d=Y.larmv.value;if(this.siren.length>6&&u>.01){let e=this.siren.map((e,n)=>[Math.hypot(e.position.x-t.x,(e.position.y-t.y)*2.5,e.position.z-t.z),n,e]).sort((e,t)=>e[0]-t[0]);for(let t=0;t<6;t++){let[,n,r]=e[t];Y.siren.value[t].set(r.position.x,r.position.y,r.position.z,n*1.9)}}for(let[e,n]of this.siren.entries()){let r=Math.cos(Math.atan2(n.position.z-t.z,n.position.x-t.x)-d-e*1.9),i=u*(.12+(r*r)**7);n.material.emissiveIntensity=i*3,n.sken&&(n.sken.visible=i>.01,n.sken.material.color.setRGB(.9*i,.03*i,.012*i))}return i}slapp(){for(let e of Y.siren.value)e.set(0,-999,0,0);Y.rorn.value=0,Y.fyll.value.set(0,0,0,0)}},xy=new G,Sy=e({default:()=>Cy}),Cy={vaggar:[[-7.065,5,1.115,.18,0,0,3.5,`vagg`],[-5.4,5,.55,.18,0,0,1.92,`vagg`],[-5.4,5,.55,.18,0,2.47,3.5,`vagg`],[-2.685,5,2.165,.18,0,0,3.5,`vagg`],[0,5,.52,.18,0,0,.42,`vagg`],[0,5,.52,.18,0,2.52,3.5,`vagg`],[1.785,5,1.265,.18,0,0,3.5,`vagg`],[3.6,5,.55,.18,0,0,1.92,`vagg`],[3.6,5,.55,.18,0,2.47,3.5,`vagg`],[4.7,5,.55,.18,0,0,3.5,`vagg`],[5.8,5,.55,.18,0,0,1.92,`vagg`],[5.8,5,.55,.18,0,2.47,3.5,`vagg`],[7.265,5,.915,.18,0,0,3.5,`vagg`],[6.85,-5,1.33,.18,0,0,3.5,`vagg`],[5,-5,.52,.18,0,0,.42,`vagg`],[5,-5,.52,.18,0,2.52,3.5,`vagg`],[1.915,-5,2.565,.18,0,0,3.5,`vagg`],[-1.2,-5,.55,.18,0,0,1.92,`vagg`],[-1.2,-5,.55,.18,0,2.47,3.5,`vagg`],[-3.2,-5,1.45,.18,0,0,3.5,`vagg`],[-5.2,-5,.55,.18,0,0,1.92,`vagg`],[-5.2,-5,.55,.18,0,2.47,3.5,`vagg`],[-6.965,-5,1.215,.18,0,0,3.5,`vagg`],[-8,-1.615,.18,3.565,0,0,3.5,`vagg`],[-8,2.5,.18,.55,0,0,1.92,`vagg`],[-8,2.5,.18,.55,0,2.47,3.5,`vagg`],[-8,4.115,.18,1.065,0,0,3.5,`vagg`],[8,0,.18,5.18,0,0,3.5,`vagg`],[-1.6,.94,.09,.94,0,0,3.5,`vagg`],[-1.6,2.4,.09,.52,0,0,.42,`vagg`],[-1.6,2.4,.09,.52,0,2.52,3.5,`vagg`],[-1.6,3.96,.09,1.04,0,0,3.5,`vagg`],[1.6,.94,.09,.94,0,0,3.5,`vagg`],[1.6,2.4,.09,.52,0,0,.42,`vagg`],[1.6,2.4,.09,.52,0,2.52,3.5,`vagg`],[1.6,3.96,.09,1.04,0,0,3.5,`vagg`],[-4.26,0,3.74,.09,0,0,3.5,`vagg`],[0,0,.52,.09,0,0,.42,`vagg`],[0,0,.52,.09,0,2.52,3.5,`vagg`],[4.26,0,3.74,.09,0,0,3.5,`vagg`],[2,-4.01,.09,.99,0,0,3.5,`vagg`],[2,-2.5,.09,.52,0,0,.42,`vagg`],[2,-2.5,.09,.52,0,2.52,3.5,`vagg`],[2,-.99,.09,.99,0,0,3.5,`vagg`]],lador:[[-5.4,5.23,.6,.006,0,1.88,1.91,`plat`],[3.6,5.23,.6,.006,0,1.88,1.91,`plat`],[5.8,5.23,.6,.006,0,1.88,1.91,`plat`],[-1.2,-5.23,.6,.006,0,1.88,1.91,`plat`],[-5.2,-5.23,.6,.006,0,1.88,1.91,`plat`],[-8.23,2.5,.006,.6,0,1.88,1.91,`plat`],[-1.41,6.1,.02,.84,0,1.45,1.49,`plat`],[-1.41,6.1,.02,.84,0,.95,.99,`plat`],[1.41,6.1,.02,.84,0,1.45,1.49,`plat`],[1.41,6.1,.02,.84,0,.95,.99,`plat`],[8.24,-.1,.055,3.755,0,0,2.355,`plat`],[8.22,-.05,.03,3.379,0,0,2.13,`plat`],[1.36,4.2,.05,.05,0,.52,3.02,`plat`],[-7.6,-.4,.198,.25,0,.52,2.32,`plat`],[-7.6,-.146,.185,.007,0,.55,2.29,`plat`],[-7.2,-.4,.198,.25,0,.52,2.32,`plat`],[-7.2,-.146,.185,.007,0,.55,2.29,`plat`],[-6.8,-.4,.198,.25,0,.52,2.32,`plat`],[-6.8,-.146,.185,.007,0,.55,2.29,`plat`],[-6.4,-.4,.198,.25,0,.52,2.32,`plat`],[-6.4,-.146,.185,.007,0,.55,2.29,`plat`],[-1.24,4.4,.25,.198,0,.52,2.32,`plat`],[-.986,4.4,.007,.185,0,.55,2.29,`plat`],[-1.24,4,.25,.198,0,.52,2.32,`plat`],[-.986,4,.007,.185,0,.55,2.29,`plat`],[-1.24,3.6,.25,.198,0,.52,2.32,`plat`],[-.986,3.6,.007,.185,0,.55,2.29,`plat`],[-6.6,.44,1.05,.3,0,.42,1.3,`plat`],[-6.6,.28,1.05,.17,0,1.92,2.54,`plat`],[-7.35,.755,.25,.008,0,.52,1.26,`plat`],[-6.82,.755,.25,.008,0,.52,1.26,`plat`],[-6.29,.755,.25,.008,0,.52,1.26,`plat`],[-5.76,.755,.25,.008,0,.52,1.26,`plat`],[-7.35,.458,.25,.008,0,1.95,2.51,`plat`],[-6.82,.458,.25,.008,0,1.95,2.51,`plat`],[-6.29,.458,.25,.008,0,1.95,2.51,`plat`],[-5.76,.458,.25,.008,0,1.95,2.51,`plat`],[-6.6,.45,1.07,.32,0,1.3,1.335,`plat`],[6.2,4.79,.88,.006,0,1.45,2.64,`plat`],[-7.2,-3.72,.42,.93,0,.89,1.02,`plat`],[-5.2,-3.72,.42,.93,0,.89,1.02,`plat`],[-3.2,-3.72,.42,.93,0,.89,1.02,`plat`],[-1.2,-3.72,.42,.93,0,.89,1.02,`plat`],[1.23,4.2,.038,.119,0,1.581,1.818,`plat`],[-4.6,2.6,1.05,.425,0,1.16,1.195,`tra`],[5.3,-.55,1.1,.35,0,1.16,1.21,`tra`],[6.2,4.795,.85,.01,0,1.47,2.62,`plat`],[4.7,1.21,.82,.44,0,.42,1.76,`plat`],[7.36,.62,.4,.3,0,.42,2.44,`plat`],[7.36,1.24,.4,.3,0,.42,2.44,`plat`],[7.36,1.86,.4,.3,0,.42,2.44,`plat`],[3.1,.6,.3,.4,0,.42,2.44,`plat`],[6.5,-4.3,.3,.4,0,.42,2.44,`plat`],[7.12,-4.3,.3,.4,0,.42,2.44,`plat`],[5.2,4.196,.85,.403,3.142,.42,1.089,`plat`],[5.35,4.249,.202,.151,3.578,1.099,1.436,`plat`],[6.55,4.25,.283,.338,3.491,.418,1.424,`plat`],[4.55,2.35,.283,.338,2.862,.418,1.424,`plat`],[3.3,.139,.16,.024,0,2.16,2.48,`plat`],[2.25,4.4,.177,.151,.698,.42,.918,`plat`],[2.42,-.748,.458,.3,1.571,.42,2.32,`plat`],[7.55,-1.298,.458,.3,1.571,.42,2.32,`plat`],[5.707,-.48,.2,.135,3.491,1.22,1.525,`plat`],[4.755,-.432,.24,.188,3.403,1.22,1.585,`plat`],[6.901,-3.084,.2,.175,4.363,.42,.831,`plat`],[2.446,-.746,.155,.206,1.396,1.717,1.987,`tra`],[7.508,-2.218,.194,.258,.209,.416,.754,`tra`],[2.4,-.95,.043,.129,1.658,1.14,1.317,`plat`],[2.42,-.7,.043,.129,1.466,1.14,1.317,`plat`],[3,-4.351,.403,.233,0,.42,.721,`tra`],[3.05,-4.331,.403,.233,.087,.73,1.031,`tra`],[7.708,-3.256,.231,.199,-1.571,1.619,2.121,`plat`],[4.901,-1.499,.224,.236,.524,.42,.878,`plat`],[-7.195,-3.718,.452,1.001,0,.421,1.62,`plat`],[-5.195,-3.718,.452,1.001,0,.421,1.62,`plat`],[-3.195,-3.718,.452,1.001,0,.421,1.62,`plat`],[-1.195,-3.718,.452,1.001,0,.421,1.62,`plat`],[-6.2,-4.594,.33,.163,.07,.414,.693,`tra`],[-2.201,-4.594,.33,.163,-.087,.414,.693,`tra`],[-4.186,-4.528,.155,.206,.524,.417,.687,`tra`],[.6,-2.899,.224,.236,.175,.42,.878,`plat`],[1.416,-3.9,.8,.379,-1.571,.42,1.05,`plat`],[-5.2,.484,.251,.324,0,.42,1.279,`plat`],[-5.1,3.401,.224,.236,0,.42,.878,`plat`],[-4.199,3.351,.224,.236,1.047,.42,.878,`plat`],[-4.6,1.851,.224,.236,.349,.42,.878,`plat`],[-3.249,2.301,.224,.236,.785,.42,.878,`plat`],[-7.417,4.405,.194,.258,1.396,.416,.754,`tra`],[-2.087,4.469,.3,.235,3.752,1.32,1.777,`plat`],[-2.15,4.3,.497,.342,1.571,.421,1.275,`plat`],[.95,.17,.137,.07,0,2.405,2.835,`plat`],[1.05,5.26,.137,.07,0,2.135,2.565,`plat`],[-1.611,5.326,.085,.277,.436,2.725,3.011,`plat`],[8.377,5.187,.085,.277,1.047,2.925,3.211,`plat`],[-2.865,5.502,.297,.346,3.002,-.017,1.385,`plat`],[-5.799,12.165,.781,.219,.14,-.237,.875,`sten`],[-3.892,12.366,.781,.219,-.052,-.133,.979,`sten`],[6.614,11.568,.781,.219,-.244,-.032,1.08,`sten`],[8.418,11.07,.781,.219,-.349,.136,1.248,`sten`],[-9.596,6.407,.412,.204,.524,.039,.388,`tra`],[3.4,6.099,.403,.233,.07,.002,.302,`tra`],[18.383,8.625,.956,1.359,1.047,-.171,1.335,`sten`],[-17.308,8.977,1.083,1.541,3.491,-.285,1.421,`sten`]],rum:[{id:`mass`,namn:`MÄSS`,heter:`mässen`,sagt:`Mässen säkrad.`,mitt:[-3,1.4],b:[-8,0,-1.6,5]},{id:`sluss`,namn:`SLUSS`,heter:`slussen`,sagt:``,mitt:[0,2.4],b:[-1.6,0,1.6,5]},{id:`manover`,namn:`MANÖVERRUM`,heter:`manöverrummet`,sagt:`Manöverrummet säkrat.`,mitt:[3,3.4],b:[1.6,0,8,5]},{id:`logement`,namn:`LOGEMENT`,heter:`logementet`,sagt:`Logementet säkrat.`,mitt:[-2.2,-1.7],mork:!0,b:[-8,-5,2,0]},{id:`apparat`,namn:`APPARATRUM`,heter:`apparatrummet`,sagt:`Apparatrummet säkrat.`,mitt:[4.2,-2.6],b:[2,-5,8,0]}],mark:JSON.parse(`{"x0":-20.0,"z0":3.0,"steg":0.4,"nx":106,"h":[0.25,0.2,0.18,0.19,0.19,0.13,0.06,0.02,0.04,0.05,0.03,0.0,-0.01,-0.0,-0.0,-0.01,-0.01,-0.02,-0.02,-0.01,0.0,0.01,0.01,0.01,0.08,0.2,0.26,0.21,0.11,0.03,-0.0,-0.01,-0.0,0.02,0.03,0.03,0.02,0.02,0.01,0.0,-0.01,-0.01,-0.02,-0.03,-0.03,-0.03,-0.03,-0.02,-0.01,-0.0,0.01,0.02,0.03,0.03,0.03,0.03,0.02,0.02,0.02,0.01,0.01,0.01,0.01,0.0,-0.01,-0.01,-0.01,-0.0,0.02,0.09,0.22,0.38,0.56,0.67,0.68,0.57,0.39,0.24,0.18,0.19,0.23,0.26,0.26,0.24,0.28,0.35,0.36,0.36,0.37,0.34,0.31,0.3,0.29,0.28,0.26,0.23,0.17,0.12,0.07,0.05,0.05,0.03,-0.06,-0.1,-0.09,-0.05,0.26,0.22,0.21,0.24,0.25,0.22,0.16,0.11,0.09,0.09,0.07,0.04,0.01,0.01,0.01,0.01,0.01,0.02,0.01,-0.02,-0.02,-0.01,0.0,0.02,0.07,0.16,0.22,0.18,0.08,0.02,-0.01,-0.01,-0.01,0.0,0.02,0.03,0.02,0.02,0.02,0.02,0.0,-0.01,-0.02,-0.03,-0.03,-0.03,-0.03,-0.03,-0.02,-0.01,0.01,0.02,0.02,0.03,0.03,0.02,0.01,0.01,0.01,0.01,0.0,-0.0,-0.0,-0.01,-0.02,-0.03,-0.02,-0.02,0.01,0.06,0.17,0.33,0.49,0.59,0.59,0.5,0.35,0.21,0.13,0.13,0.18,0.25,0.28,0.29,0.28,0.31,0.35,0.37,0.38,0.36,0.31,0.28,0.28,0.26,0.24,0.24,0.22,0.18,0.12,0.06,0.03,0.03,0.01,-0.05,-0.09,-0.09,0.28,0.24,0.24,0.26,0.29,0.28,0.25,0.21,0.18,0.14,0.11,0.08,0.06,0.05,0.04,0.04,0.03,0.04,0.05,0.02,-0.03,-0.04,-0.02,0.01,0.07,0.14,0.18,0.14,0.06,0.0,-0.01,-0.02,-0.01,-0.01,0.01,0.02,0.03,0.03,0.02,0.02,0.01,0.0,-0.01,-0.03,-0.03,-0.02,-0.02,-0.01,-0.02,-0.01,0.0,0.02,0.02,0.02,0.02,0.03,0.02,0.01,0.0,0.0,0.0,-0.01,-0.02,-0.02,-0.03,-0.03,-0.03,-0.02,0.0,0.05,0.13,0.26,0.4,0.49,0.48,0.4,0.28,0.18,0.11,0.07,0.1,0.16,0.21,0.26,0.29,0.28,0.27,0.28,0.3,0.29,0.27,0.26,0.28,0.28,0.24,0.22,0.24,0.24,0.19,0.1,0.01,-0.03,-0.02,-0.0,-0.03,-0.06,0.32,0.29,0.26,0.26,0.27,0.28,0.27,0.25,0.23,0.2,0.17,0.13,0.11,0.11,0.11,0.12,0.1,0.07,0.06,0.06,0.01,-0.04,-0.05,-0.02,0.04,0.1,0.14,0.11,0.05,-0.0,-0.01,-0.01,-0.01,-0.01,-0.0,0.01,0.02,0.03,0.02,0.02,0.01,0.0,-0.01,-0.03,-0.03,-0.02,-0.02,-0.01,-0.01,-0.01,-0.0,0.01,0.02,0.02,0.02,0.03,0.03,0.02,0.0,-0.0,0.0,-0.0,-0.02,-0.03,-0.03,-0.04,-0.04,-0.03,-0.01,0.03,0.1,0.2,0.31,0.37,0.37,0.29,0.19,0.11,0.08,0.07,0.08,0.11,0.12,0.15,0.22,0.26,0.23,0.19,0.19,0.2,0.19,0.19,0.23,0.28,0.27,0.22,0.21,0.22,0.19,0.13,0.07,0.0,-0.04,-0.02,0.01,-0.01,0.34,0.35,0.33,0.31,0.31,0.31,0.3,0.27,0.25,0.24,0.24,0.22,0.19,0.18,0.19,0.21,0.21,0.18,0.14,0.1,0.05,-0.0,-0.02,-0.01,0.02,0.07,0.1,0.08,0.04,0.0,-0.01,-0.0,-0.0,-0.0,-0.0,0.01,0.02,0.02,0.02,0.01,0.0,-0.01,-0.01,-0.02,-0.03,-0.03,-0.02,-0.02,-0.01,0.0,0.0,0.01,0.01,0.02,0.02,0.02,0.02,0.02,0.01,-0.0,-0.01,-0.01,-0.01,-0.02,-0.04,-0.04,-0.04,-0.03,-0.02,0.01,0.06,0.13,0.21,0.27,0.26,0.2,0.12,0.06,0.03,0.05,0.09,0.11,0.11,0.08,0.1,0.16,0.2,0.19,0.17,0.17,0.16,0.16,0.18,0.22,0.25,0.24,0.22,0.22,0.18,0.1,0.07,0.06,0.03,-0.02,-0.03,-0.0,0.32,0.34,0.38,0.39,0.39,0.39,0.38,0.34,0.29,0.28,0.32,0.33,0.31,0.28,0.28,0.3,0.3,0.29,0.25,0.18,0.11,0.05,0.02,0.02,0.03,0.06,0.08,0.06,0.02,-0.0,-0.01,-0.0,0.0,0.0,0.0,0.01,0.02,0.02,0.01,0.0,-0.01,-0.01,-0.01,-0.02,-0.03,-0.03,-0.02,-0.03,-0.03,-0.01,0.0,0.01,0.01,0.01,0.02,0.02,0.02,0.01,0.0,-0.01,-0.02,-0.02,-0.02,-0.02,-0.03,-0.04,-0.04,-0.03,-0.02,-0.01,0.02,0.07,0.13,0.17,0.17,0.13,0.08,0.05,0.05,0.04,0.06,0.07,0.06,0.04,0.02,0.03,0.07,0.1,0.12,0.13,0.14,0.14,0.17,0.19,0.21,0.21,0.18,0.19,0.19,0.12,0.04,0.03,0.05,0.02,-0.04,-0.07,0.28,0.26,0.29,0.34,0.37,0.38,0.39,0.38,0.34,0.34,0.37,0.42,0.42,0.4,0.38,0.39,0.39,0.35,0.3,0.22,0.13,0.06,0.04,0.03,0.03,0.05,0.06,0.06,0.03,-0.0,-0.01,-0.01,0.0,0.0,0.0,0.0,0.01,0.01,0.0,-0.0,-0.01,-0.02,-0.02,-0.02,-0.03,-0.03,-0.03,-0.03,-0.03,-0.02,-0.01,-0.0,0.0,0.01,0.02,0.03,0.02,0.01,-0.0,-0.01,-0.02,-0.02,-0.02,-0.02,-0.03,-0.04,-0.04,-0.04,-0.03,-0.02,-0.01,0.03,0.07,0.1,0.1,0.08,0.05,0.04,0.05,0.06,0.05,0.04,0.02,0.0,-0.01,-0.03,-0.04,-0.03,-0.02,-0.0,0.02,0.04,0.07,0.12,0.17,0.19,0.16,0.13,0.15,0.16,0.09,0.01,-0.01,0.01,-0.02,-0.09,0.21,0.21,0.2,0.22,0.27,0.3,0.31,0.32,0.33,0.37,0.42,0.45,0.44,0.43,0.43,0.43,0.43,0.39,0.32,0.24,0.16,0.09,0.04,0.03,0.02,0.04,0.05,0.04,0.03,0.01,0.0,0.0,0.01,0.02,0.01,0.01,0.0,0.0,-0.0,-0.01,-0.01,-0.01,-0.01,-0.02,-0.03,-0.04,-0.04,-0.04,-0.04,-0.03,-0.01,-0.0,-0.0,-0.0,0.01,0.02,0.02,0.02,0.01,-0.01,-0.02,-0.02,-0.02,-0.02,-0.03,-0.04,-0.05,-0.04,-0.04,-0.03,-0.02,-0.0,0.03,0.05,0.05,0.04,0.04,0.06,0.05,0.05,0.04,0.04,0.04,0.03,0.03,0.01,-0.03,-0.05,-0.06,-0.06,-0.06,-0.06,-0.04,0.02,0.09,0.16,0.17,0.13,0.12,0.16,0.18,0.12,0.02,-0.01,0.0,-0.03,0.07,0.13,0.16,0.16,0.18,0.24,0.29,0.29,0.3,0.34,0.4,0.45,0.44,0.4,0.39,0.41,0.41,0.37,0.31,0.25,0.21,0.15,0.1,0.07,0.04,0.04,0.04,0.04,0.03,0.02,0.02,0.02,0.02,0.03,0.03,0.02,0.01,0.01,0.0,-0.01,-0.01,-0.01,-0.01,-0.02,-0.03,-0.04,-0.05,-0.04,-0.04,-0.04,-0.03,-0.01,-0.01,-0.0,0.0,0.01,0.01,0.01,0.0,-0.01,-0.02,-0.03,-0.03,-0.03,-0.03,-0.04,-0.05,-0.06,-0.05,-0.04,-0.04,-0.02,0.0,0.02,0.02,0.01,0.02,0.06,0.09,0.09,0.09,0.07,0.05,0.07,0.09,0.08,0.05,0.02,-0.0,-0.01,-0.02,-0.03,-0.04,-0.0,0.07,0.15,0.19,0.19,0.17,0.16,0.19,0.19,0.14,0.05,0.01,-0.01,-0.05,-0.01,0.08,0.14,0.14,0.15,0.23,0.3,0.32,0.3,0.32,0.37,0.42,0.43,0.42,0.43,0.42,0.38,0.3,0.24,0.2,0.17,0.14,0.1,0.07,0.06,0.05,0.04,0.04,0.04,0.03,0.03,0.03,0.03,0.04,0.04,0.04,0.03,0.02,0.01,-0.0,-0.01,-0.01,-0.02,-0.03,-0.04,-0.05,-0.04,-0.03,-0.03,-0.03,-0.03,-0.02,-0.01,-0.0,0.0,-0.0,-0.01,-0.01,-0.01,-0.02,-0.04,-0.04,-0.04,-0.04,-0.04,-0.05,-0.06,-0.07,-0.06,-0.05,-0.04,-0.02,-0.0,-0.0,-0.01,0.0,0.03,0.09,0.13,0.16,0.18,0.15,0.1,0.12,0.13,0.11,0.09,0.07,0.04,0.02,0.0,-0.01,0.02,0.08,0.15,0.2,0.22,0.25,0.23,0.19,0.17,0.17,0.14,0.09,0.05,-0.09,-0.08,-0.03,0.07,0.12,0.1,0.12,0.22,0.31,0.31,0.28,0.3,0.37,0.42,0.45,0.45,0.45,0.42,0.34,0.25,0.17,0.13,0.11,0.09,0.07,0.06,0.06,0.05,0.04,0.05,0.06,0.06,0.05,0.05,0.05,0.05,0.06,0.07,0.06,0.05,0.04,0.02,0.01,-0.0,-0.01,-0.03,-0.03,-0.03,-0.03,-0.03,-0.03,-0.03,-0.03,-0.02,-0.02,-0.01,-0.0,-0.01,-0.02,-0.03,-0.03,-0.04,-0.05,-0.05,-0.05,-0.04,-0.05,-0.06,-0.08,-0.08,-0.07,-0.05,-0.03,-0.02,-0.02,-0.02,0.0,0.03,0.06,0.11,0.16,0.21,0.24,0.22,0.19,0.18,0.16,0.12,0.12,0.1,0.06,0.02,0.0,0.04,0.1,0.14,0.16,0.19,0.23,0.26,0.24,0.19,0.15,0.15,0.13,0.11,-0.1,-0.07,-0.06,-0.01,0.06,0.09,0.09,0.13,0.22,0.28,0.29,0.29,0.34,0.4,0.43,0.43,0.41,0.4,0.36,0.27,0.17,0.11,0.09,0.06,0.04,0.05,0.07,0.08,0.06,0.06,0.07,0.09,0.09,0.1,0.1,0.1,0.1,0.11,0.11,0.1,0.08,0.07,0.06,0.04,0.02,-0.0,-0.01,-0.01,-0.02,-0.03,-0.03,-0.03,-0.03,-0.02,-0.02,-0.02,-0.01,-0.01,-0.02,-0.03,-0.03,-0.03,-0.04,-0.05,-0.05,-0.04,-0.05,-0.08,-0.09,-0.09,-0.09,-0.07,-0.04,-0.02,-0.02,-0.01,0.01,0.05,0.08,0.1,0.13,0.19,0.24,0.29,0.3,0.3,0.26,0.18,0.14,0.14,0.13,0.08,0.05,0.08,0.15,0.18,0.16,0.16,0.19,0.22,0.25,0.24,0.2,0.16,0.13,0.1,-0.08,-0.05,-0.02,0.01,0.04,0.08,0.08,0.09,0.13,0.18,0.23,0.27,0.31,0.37,0.4,0.4,0.35,0.3,0.28,0.25,0.17,0.12,0.1,0.07,0.05,0.04,0.05,0.08,0.1,0.1,0.1,0.11,0.12,0.14,0.17,0.18,0.17,0.17,0.17,0.14,0.11,0.09,0.09,0.07,0.04,0.01,-0.0,-0.0,-0.01,-0.02,-0.02,-0.02,-0.02,-0.02,-0.01,-0.01,-0.02,-0.02,-0.02,-0.02,-0.03,-0.04,-0.03,-0.03,-0.06,-0.06,-0.06,-0.07,-0.08,-0.08,-0.08,-0.07,-0.04,-0.01,0.0,0.01,0.03,0.06,0.1,0.13,0.16,0.22,0.26,0.29,0.33,0.34,0.34,0.29,0.22,0.18,0.16,0.14,0.13,0.16,0.21,0.24,0.21,0.19,0.22,0.27,0.28,0.28,0.28,0.24,0.19,0.14,0.02,-0.03,-0.03,-0.0,0.04,0.08,0.09,0.07,0.08,0.1,0.15,0.2,0.25,0.31,0.35,0.35,0.31,0.24,0.19,0.16,0.13,0.09,0.08,0.09,0.06,0.04,0.03,0.06,0.1,0.14,0.16,0.17,0.17,0.17,0.2,0.23,0.23,0.21,0.21,0.2,0.17,0.15,0.14,0.12,0.07,0.03,0.02,0.01,-0.0,-0.01,-0.01,-0.01,-0.01,-0.01,-0.01,-0.01,-0.02,-0.03,-0.03,-0.02,-0.03,-0.03,-0.03,-0.03,-0.04,-0.07,-0.07,-0.06,-0.04,-0.03,-0.04,-0.05,-0.05,-0.04,-0.01,0.01,0.02,0.05,0.09,0.15,0.2,0.27,0.33,0.33,0.32,0.33,0.34,0.34,0.34,0.29,0.24,0.19,0.18,0.21,0.25,0.28,0.27,0.24,0.25,0.3,0.32,0.3,0.31,0.31,0.28,0.24,0.13,0.07,0.01,-0.01,0.01,0.07,0.11,0.1,0.08,0.09,0.12,0.15,0.19,0.22,0.26,0.29,0.27,0.21,0.15,0.12,0.09,0.05,0.04,0.05,0.04,0.01,0.02,0.04,0.06,0.09,0.14,0.17,0.19,0.2,0.22,0.25,0.26,0.24,0.24,0.26,0.26,0.25,0.24,0.18,0.12,0.08,0.05,0.03,0.02,0.01,0.0,0.06,-0.03,0.06,0.0,0.03,-0.06,0.01,-0.04,-0.04,-0.03,-0.04,-0.04,-0.03,-0.02,-0.03,-0.03,-0.03,-0.01,0.02,0.03,0.02,-0.01,-0.03,-0.04,-0.01,0.01,0.02,0.06,0.12,0.2,0.29,0.36,0.38,0.35,0.35,0.37,0.37,0.38,0.39,0.34,0.26,0.22,0.24,0.27,0.3,0.3,0.28,0.26,0.27,0.27,0.25,0.24,0.26,0.27,0.25,0.14,0.12,0.1,0.09,0.1,0.12,0.14,0.15,0.15,0.15,0.16,0.19,0.21,0.19,0.18,0.2,0.19,0.15,0.13,0.12,0.09,0.06,0.02,0.0,-0.01,-0.03,-0.01,0.04,0.05,0.04,0.07,0.12,0.16,0.2,0.26,0.28,0.28,0.27,0.29,0.32,0.33,0.32,0.29,0.23,0.15,0.1,0.08,0.06,0.04,0.03,0.02,0.03,-0.05,0.02,0.01,0.03,-0.09,0.01,-0.04,-0.04,-0.04,-0.05,-0.05,-0.04,-0.02,0.01,0.03,0.05,0.03,0.04,0.07,0.09,0.08,0.06,0.02,0.02,0.04,0.05,0.05,0.08,0.15,0.26,0.35,0.39,0.38,0.37,0.41,0.43,0.4,0.4,0.39,0.32,0.24,0.22,0.24,0.27,0.26,0.24,0.21,0.2,0.18,0.16,0.16,0.19,0.2,0.17,0.19,0.18,0.17,0.18,0.2,0.22,0.21,0.2,0.23,0.26,0.26,0.26,0.28,0.26,0.19,0.14,0.12,0.09,0.07,0.08,0.09,0.07,0.04,0.01,-0.02,-0.05,-0.07,-0.02,0.04,0.04,0.04,0.09,0.13,0.16,0.25,0.31,0.3,0.28,0.3,0.35,0.38,0.34,0.28,0.25,0.2,0.12,0.09,0.07,0.05,0.03,0.03,0.03,-0.05,-0.05,0.01,0.0,-0.08,-0.06,-0.03,-0.03,-0.04,-0.05,-0.06,-0.05,-0.03,0.01,0.05,0.09,0.1,0.07,0.08,0.12,0.14,0.13,0.1,0.09,0.1,0.11,0.1,0.08,0.11,0.18,0.27,0.33,0.35,0.38,0.4,0.4,0.37,0.33,0.34,0.33,0.27,0.2,0.18,0.2,0.21,0.17,0.12,0.09,0.09,0.08,0.08,0.12,0.19,0.18,0.24,0.25,0.26,0.26,0.27,0.28,0.25,0.21,0.22,0.29,0.34,0.33,0.31,0.3,0.25,0.17,0.12,0.08,0.04,0.04,0.05,0.02,-0.01,-0.01,-0.01,-0.03,-0.07,-0.1,-0.05,0.01,0.03,0.07,0.13,0.15,0.17,0.25,0.29,0.27,0.26,0.31,0.37,0.34,0.27,0.23,0.22,0.17,0.11,0.08,0.05,0.04,0.03,0.04,0.02,-0.02,0.01,0.0,-0.04,-0.05,-0.01,-0.02,-0.02,-0.04,-0.05,-0.05,-0.03,-0.0,0.04,0.08,0.13,0.13,0.11,0.12,0.15,0.14,0.1,0.09,0.11,0.12,0.1,0.08,0.1,0.15,0.21,0.24,0.26,0.32,0.37,0.36,0.31,0.26,0.23,0.25,0.27,0.23,0.15,0.13,0.16,0.15,0.1,0.05,0.04,0.04,0.05,0.06,0.11,0.17,0.22,0.25,0.3,0.31,0.3,0.29,0.26,0.23,0.21,0.26,0.32,0.33,0.29,0.26,0.24,0.22,0.18,0.13,0.08,0.04,0.02,-0.04,-0.1,-0.09,-0.06,-0.04,-0.06,-0.09,-0.09,-0.04,-0.02,0.0,0.08,0.13,0.12,0.14,0.2,0.23,0.22,0.24,0.29,0.33,0.3,0.23,0.21,0.19,0.15,0.1,0.06,0.04,0.04,0.04,0.09,-0.04,0.07,0.01,0.02,-0.08,0.01,-0.01,-0.01,-0.02,-0.03,-0.03,-0.02,-0.0,0.01,0.05,0.09,0.14,0.16,0.15,0.15,0.16,0.13,0.11,0.12,0.12,0.09,0.06,0.08,0.15,0.2,0.2,0.19,0.21,0.28,0.32,0.28,0.23,0.2,0.17,0.17,0.2,0.17,0.11,0.09,0.09,0.06,0.04,0.04,0.05,0.05,0.06,0.06,0.08,0.19,0.2,0.26,0.28,0.27,0.25,0.23,0.21,0.22,0.25,0.28,0.3,0.31,0.27,0.22,0.21,0.21,0.18,0.12,0.06,0.02,-0.03,-0.12,-0.17,-0.14,-0.1,-0.1,-0.1,-0.08,-0.05,-0.04,-0.06,-0.04,0.04,0.08,0.09,0.13,0.17,0.17,0.17,0.2,0.25,0.28,0.24,0.19,0.17,0.16,0.12,0.07,0.05,0.04,0.05,0.09,-0.03,0.07,0.03,0.07,-0.07,0.04,-0.01,-0.01,-0.01,-0.01,-0.01,-0.0,0.01,0.01,0.03,0.07,0.12,0.17,0.2,0.2,0.19,0.18,0.17,0.16,0.15,0.11,0.09,0.09,0.11,0.14,0.15,0.15,0.16,0.19,0.23,0.22,0.2,0.21,0.19,0.12,0.09,0.1,0.08,0.05,0.04,-0.0,-0.06,-0.05,-0.02,0.02,0.05,0.06,0.04,0.19,0.19,0.19,0.19,0.18,0.17,0.18,0.17,0.19,0.24,0.27,0.24,0.26,0.3,0.28,0.22,0.17,0.12,0.07,0.01,-0.04,-0.07,-0.11,-0.18,-0.21,-0.19,-0.18,-0.17,-0.11,-0.06,-0.03,-0.05,-0.09,-0.08,-0.02,0.04,0.1,0.15,0.15,0.13,0.13,0.16,0.2,0.2,0.16,0.15,0.15,0.12,0.09,0.06,0.05,0.05,0.05,0.0,0.01,0.03,0.04,-0.02,0.01,-0.01,-0.02,-0.02,-0.02,-0.01,0.01,0.02,0.02,0.03,0.06,0.13,0.2,0.26,0.28,0.26,0.23,0.19,0.16,0.15,0.1,0.06,0.07,0.09,0.09,0.08,0.09,0.13,0.17,0.17,0.15,0.15,0.17,0.2,0.18,0.1,0.05,0.01,-0.03,-0.03,-0.03,-0.08,-0.14,-0.13,-0.07,-0.0,0.02,0.01,0.14,0.16,0.16,0.11,0.07,0.06,0.08,0.12,0.16,0.21,0.23,0.2,0.17,0.21,0.25,0.23,0.18,0.11,0.04,-0.03,-0.09,-0.13,-0.16,-0.18,-0.21,-0.23,-0.23,-0.22,-0.18,-0.1,-0.05,-0.04,-0.07,-0.11,-0.11,-0.05,0.03,0.1,0.12,0.11,0.09,0.09,0.11,0.13,0.13,0.13,0.13,0.12,0.09,0.06,0.05,0.05,0.05,-0.03,-0.05,0.02,0.02,-0.06,-0.06,-0.01,-0.02,-0.02,-0.02,-0.02,-0.0,0.02,0.05,0.07,0.09,0.13,0.22,0.3,0.34,0.33,0.29,0.2,0.12,0.1,0.08,0.01,-0.02,0.0,0.04,0.07,0.1,0.14,0.19,0.2,0.16,0.14,0.16,0.19,0.19,0.16,0.09,0.01,-0.08,-0.13,-0.12,-0.1,-0.13,-0.18,-0.15,-0.05,0.01,-0.0,0.05,0.06,0.08,0.07,0.04,0.02,0.0,0.01,0.07,0.13,0.16,0.14,0.11,0.13,0.17,0.16,0.12,0.11,0.09,0.02,-0.04,-0.1,-0.15,-0.18,-0.17,-0.18,-0.2,-0.21,-0.2,-0.16,-0.09,-0.04,-0.05,-0.09,-0.13,-0.11,-0.05,0.02,0.06,0.05,0.04,0.05,0.07,0.1,0.12,0.12,0.12,0.11,0.08,0.05,0.05,0.05,0.05,0.05,-0.04,0.04,0.02,-0.02,-0.06,0.01,-0.01,-0.02,-0.02,-0.03,-0.02,0.0,0.04,0.1,0.16,0.18,0.22,0.3,0.36,0.35,0.31,0.22,0.11,0.06,0.06,0.04,-0.05,-0.08,-0.04,0.02,0.09,0.15,0.21,0.24,0.23,0.2,0.2,0.22,0.2,0.15,0.08,0.0,-0.08,-0.14,-0.17,-0.17,-0.13,-0.13,-0.15,-0.11,-0.03,0.01,0.02,0.0,0.0,-0.01,-0.02,-0.01,0.01,-0.03,-0.05,-0.01,0.05,0.05,0.03,0.04,0.11,0.12,0.06,0.03,0.06,0.07,0.02,-0.02,-0.08,-0.15,-0.16,-0.12,-0.11,-0.13,-0.14,-0.16,-0.14,-0.07,-0.04,-0.07,-0.12,-0.14,-0.12,-0.06,0.0,0.02,-0.01,-0.02,0.03,0.09,0.12,0.11,0.1,0.1,0.08,0.05,0.04,0.05,0.05,0.09,-0.01,0.08,0.02,0.05,-0.04,0.04,0.0,-0.0,-0.01,-0.02,-0.02,0.01,0.03,0.06,0.13,0.21,0.25,0.3,0.35,0.35,0.3,0.22,0.11,0.04,0.03,0.03,-0.03,-0.09,-0.08,-0.04,0.01,0.08,0.16,0.23,0.27,0.26,0.24,0.24,0.21,0.15,0.07,-0.01,-0.09,-0.11,-0.12,-0.16,-0.16,-0.1,-0.07,-0.07,-0.05,-0.0,0.02,0.01,0.02,-0.0,-0.07,-0.1,-0.07,-0.04,-0.09,-0.11,-0.06,-0.01,-0.01,-0.03,-0.01,0.05,0.06,-0.0,-0.02,0.02,0.03,0.01,-0.03,-0.09,-0.16,-0.14,-0.09,-0.07,-0.07,-0.07,-0.08,-0.09,-0.05,-0.05,-0.09,-0.13,-0.13,-0.12,-0.08,-0.02,0.0,-0.03,-0.02,0.04,0.09,0.09,0.07,0.07,0.08,0.06,0.04,0.04,0.04,0.06,-0.04,0.05,0.03,0.06,-0.07,0.04,-0.0,-0.0,-0.0,-0.01,-0.01,0.01,0.05,0.07,0.09,0.16,0.24,0.29,0.33,0.33,0.28,0.19,0.1,0.04,0.01,-0.02,-0.05,-0.08,-0.07,-0.02,0.01,0.02,0.08,0.18,0.27,0.28,0.26,0.23,0.19,0.13,0.07,-0.0,-0.08,-0.11,-0.08,-0.09,-0.15,-0.14,-0.06,-0.0,0.02,0.04,0.05,-0.0,-0.01,-0.01,-0.04,-0.11,-0.15,-0.13,-0.13,-0.15,-0.12,-0.06,-0.01,-0.01,-0.04,-0.02,0.03,0.02,-0.03,-0.04,-0.02,-0.01,-0.02,-0.06,-0.1,-0.11,-0.08,-0.06,-0.06,-0.02,0.03,0.02,0.0,0.0,-0.03,-0.07,-0.06,-0.06,-0.07,-0.04,0.0,0.01,0.0,0.04,0.06,0.06,0.05,0.05,0.06,0.06,0.04,0.03,0.03,0.03,-0.05,-0.04,0.02,0.02,-0.06,-0.03,-0.01,-0.01,-0.01,-0.0,-0.0,0.01,0.06,0.09,0.1,0.13,0.19,0.24,0.27,0.29,0.26,0.19,0.1,0.04,0.02,-0.02,-0.09,-0.1,-0.06,0.01,0.05,0.04,0.07,0.15,0.25,0.28,0.25,0.21,0.18,0.14,0.09,0.04,-0.02,-0.09,-0.1,-0.07,-0.09,-0.13,-0.12,-0.03,0.06,0.11,0.11,0.01,-0.05,-0.08,-0.09,-0.1,-0.14,-0.18,-0.2,-0.2,-0.16,-0.09,-0.04,-0.03,-0.03,-0.01,0.02,0.03,-0.01,-0.06,-0.08,-0.07,-0.06,-0.07,-0.07,-0.04,0.0,0.02,-0.0,-0.01,0.06,0.12,0.12,0.11,0.08,0.02,-0.01,0.03,0.05,0.04,0.05,0.05,0.03,0.06,0.11,0.1,0.07,0.06,0.05,0.05,0.04,0.03,0.03,0.02,-0.02,-0.04,0.01,0.0,-0.05,-0.05,-0.01,-0.02,-0.02,-0.01,0.01,0.02,0.05,0.09,0.11,0.14,0.19,0.23,0.22,0.21,0.21,0.2,0.13,0.04,0.02,0.01,-0.06,-0.11,-0.07,0.01,0.05,0.05,0.07,0.15,0.24,0.27,0.25,0.21,0.17,0.16,0.15,0.12,0.06,-0.01,-0.07,-0.1,-0.1,-0.11,-0.11,-0.07,0.03,0.13,0.16,0.05,-0.05,-0.12,-0.14,-0.13,-0.11,-0.14,-0.19,-0.22,-0.19,-0.12,-0.06,-0.07,-0.08,-0.05,-0.0,0.03,0.0,-0.03,-0.05,-0.07,-0.07,-0.07,-0.06,-0.01,0.06,0.1,0.09,0.07,0.1,0.17,0.18,0.18,0.18,0.15,0.08,0.07,0.11,0.12,0.13,0.14,0.11,0.08,0.11,0.15,0.13,0.1,0.08,0.05,0.03,0.03,0.03,0.02,0.04,-0.08,0.02,-0.01,-0.02,-0.1,-0.01,-0.02,-0.03,-0.02,-0.0,0.02,0.05,0.07,0.1,0.15,0.21,0.27,0.27,0.21,0.16,0.17,0.15,0.06,-0.02,-0.03,-0.03,-0.07,-0.06,-0.0,0.03,0.03,0.05,0.13,0.23,0.29,0.3,0.26,0.19,0.14,0.13,0.13,0.1,0.03,-0.02,-0.07,-0.11,-0.12,-0.1,-0.07,-0.01,0.1,0.14,0.08,-0.02,-0.11,-0.14,-0.14,-0.11,-0.1,-0.14,-0.19,-0.2,-0.15,-0.11,-0.08,-0.07,-0.05,-0.0,0.04,0.04,0.01,0.02,0.03,0.01,-0.03,-0.03,0.02,0.09,0.13,0.12,0.11,0.15,0.21,0.23,0.2,0.2,0.23,0.21,0.17,0.17,0.16,0.13,0.16,0.2,0.17,0.13,0.15,0.17,0.14,0.11,0.08,0.04,0.02,0.02,0.02,0.06,-0.07,0.04,-0.01,0.03,-0.09,0.03,-0.02,-0.02,-0.03,-0.02,0.01,0.05,0.07,0.09,0.13,0.2,0.26,0.31,0.28,0.19,0.12,0.11,0.07,-0.02,-0.08,-0.06,-0.06,-0.07,-0.01,0.03,0.03,0.04,0.1,0.19,0.27,0.3,0.29,0.24,0.16,0.08,0.06,0.04,-0.02,-0.08,-0.1,-0.09,-0.07,-0.06,-0.03,0.01,0.08,0.08,0.05,0.02,-0.05,-0.11,-0.13,-0.11,-0.1,-0.12,-0.15,-0.15,-0.14,-0.12,-0.11,-0.06,0.02,0.07,0.1,0.1,0.11,0.13,0.16,0.14,0.09,0.05,0.05,0.11,0.16,0.17,0.15,0.16,0.21,0.25,0.24,0.21,0.21,0.25,0.26,0.27,0.26,0.21,0.16,0.19,0.21,0.18,0.16,0.17,0.16,0.13,0.1,0.06,0.03,0.02,0.02,0.01,-0.04,-0.01,-0.01,0.01,-0.07,0.0,-0.02,-0.02,-0.03,-0.02,-0.0,0.04,0.07,0.09,0.12,0.16,0.2,0.23,0.27,0.24,0.13,0.05,0.02,0.0,-0.04,-0.05,-0.05,-0.09,-0.07,-0.0,0.04,0.04,0.06,0.13,0.21,0.25,0.24,0.2,0.14,0.08,0.04,0.01,-0.05,-0.12,-0.14,-0.12,-0.07,-0.02,0.02,0.06,0.11,0.09,0.03,0.01,0.01,-0.04,-0.1,-0.1,-0.12,-0.16,-0.16,-0.13,-0.08,-0.06,-0.06,-0.04,0.02,0.09,0.12,0.13,0.15,0.21,0.25,0.26,0.22,0.17,0.12,0.12,0.16,0.22,0.25,0.27,0.27,0.29,0.3,0.29,0.24,0.23,0.27,0.31,0.32,0.29,0.24,0.2,0.19,0.18,0.16,0.15,0.14,0.12,0.1,0.07,0.05,0.03,0.02,0.01,-0.08,-0.09,-0.01,-0.01,-0.1,-0.08,-0.03,-0.03,-0.03,-0.03,-0.01,0.03,0.07,0.1,0.15,0.19,0.22,0.22,0.21,0.22,0.16,0.07,-0.01,-0.03,-0.02,-0.01,-0.01,-0.05,-0.08,-0.04,0.05,0.1,0.1,0.12,0.18,0.24,0.24,0.18,0.11,0.05,0.01,0.0,-0.03,-0.08,-0.12,-0.12,-0.09,-0.04,0.02,0.06,0.1,0.11,0.05,0.01,0.0,-0.0,-0.07,-0.13,-0.14,-0.18,-0.21,-0.16,-0.08,-0.02,-0.0,0.01,0.04,0.08,0.1,0.11,0.13,0.19,0.26,0.28,0.26,0.25,0.23,0.2,0.22,0.26,0.31,0.35,0.36,0.35,0.35,0.36,0.36,0.29,0.25,0.28,0.31,0.31,0.29,0.25,0.23,0.2,0.17,0.14,0.12,0.1,0.08,0.06,0.04,0.03,0.03,0.02,-0.01,-0.07,-0.01,-0.02,-0.08,-0.1,-0.04,-0.03,-0.02,-0.02,-0.01,0.02,0.05,0.09,0.16,0.23,0.27,0.28,0.26,0.19,0.14,0.09,0.02,-0.05,-0.06,-0.03,-0.0,-0.01,-0.02,-0.03,0.02,0.12,0.18,0.19,0.19,0.24,0.27,0.24,0.16,0.06,-0.02,-0.06,-0.07,-0.08,-0.12,-0.14,-0.12,-0.09,-0.05,0.0,0.05,0.15,0.11,0.06,0.02,0.01,-0.06,-0.14,-0.17,-0.17,-0.2,-0.19,-0.11,-0.04,-0.01,-0.0,0.04,0.11,0.14,0.14,0.15,0.2,0.26,0.28,0.26,0.26,0.29,0.3,0.31,0.34,0.38,0.39,0.38,0.36,0.34,0.34,0.37,0.36,0.28,0.23,0.24,0.25,0.24,0.23,0.22,0.21,0.2,0.16,0.14,0.12,0.08,0.05,0.03,0.02,0.03,0.03,0.06,-0.04,0.04,-0.01,-0.01,-0.07,-0.02,-0.03,-0.02,-0.02,-0.02,-0.0,0.03,0.06,0.1,0.19,0.26,0.28,0.26,0.21,0.12,0.07,0.06,0.0,-0.08,-0.09,-0.04,0.01,0.02,0.02,0.02,0.06,0.15,0.22,0.24,0.25,0.25,0.25,0.2,0.1,-0.01,-0.1,-0.15,-0.15,-0.15,-0.18,-0.2,-0.19,-0.14,-0.09,-0.04,0.2,0.19,0.14,0.08,0.05,0.02,-0.07,-0.13,-0.12,-0.12,-0.16,-0.16,-0.1,-0.03,-0.02,-0.03,0.03,0.14,0.19,0.21,0.26,0.31,0.33,0.31,0.3,0.34,0.38,0.38,0.36,0.39,0.43,0.42,0.38,0.34,0.32,0.33,0.33,0.3,0.23,0.17,0.16,0.15,0.13,0.11,0.12,0.14,0.14,0.13,0.11,0.08,0.05,0.02,0.01,0.01,0.02,0.06,-0.07,0.04,-0.0,0.04,-0.1,0.02,-0.03,-0.03,-0.03,-0.03,-0.02,0.02,0.06,0.08,0.13,0.2,0.24,0.22,0.17,0.1,0.05,0.05,0.05,-0.01,-0.08,-0.1,-0.04,0.01,0.03,0.04,0.06,0.11,0.18,0.25,0.27,0.23,0.19,0.15,0.09,-0.01,-0.11,-0.18,-0.21,-0.19,-0.17,-0.2,-0.23,-0.22,-0.18,-0.14,0.18,0.24,0.22,0.13,0.07,0.07,0.04,-0.03,-0.06,-0.06,-0.08,-0.13,-0.16,-0.12,-0.05,-0.03,-0.03,0.03,0.15,0.22,0.27,0.31,0.33,0.32,0.33,0.37,0.42,0.43,0.39,0.35,0.37,0.43,0.45,0.4,0.36,0.35,0.35,0.33,0.27,0.21,0.16,0.11,0.07,0.03,0.01,0.02,0.06,0.08,0.07,0.05,0.02,0.01,0.01,0.01,0.02,0.03,-0.05,-0.01,-0.0,0.02,-0.07,0.01,-0.03,-0.03,-0.03,-0.03,-0.03,-0.01,0.04,0.09,0.13,0.17,0.21,0.23,0.19,0.12,0.05,0.03,0.03,0.02,-0.02,-0.08,-0.1,-0.06,-0.0,0.02,0.08,0.16,0.22,0.25,0.27,0.24,0.16,0.09,0.04,-0.02,-0.1,-0.16,-0.21,-0.22,-0.19,-0.17,-0.19,-0.21,-0.21,-0.19,0.14,0.21,0.25,0.21,0.12,0.08,0.09,0.07,0.03,-0.0,-0.03,-0.06,-0.12,-0.16,-0.14,-0.08,-0.05,-0.03,0.04,0.15,0.24,0.28,0.28,0.28,0.29,0.34,0.41,0.45,0.44,0.41,0.37,0.37,0.41,0.42,0.39,0.36,0.37,0.38,0.35,0.28,0.22,0.17,0.12,0.06,0.01,-0.03,-0.03,0.01,0.03,0.03,0.01,0.0,-0.0,0.01,0.02,0.02,-0.02,-0.03,0.01,-0.0,-0.05,-0.04,-0.02,-0.03,-0.03,-0.02,-0.02,-0.02,-0.01,0.04,0.09,0.13,0.16,0.19,0.21,0.17,0.08,0.02,0.01,0.02,0.02,-0.02,-0.07,-0.08,-0.05,0.01,0.07,0.15,0.22,0.25,0.25,0.23,0.16,0.07,-0.0,-0.04,-0.08,-0.12,-0.16,-0.18,-0.2,-0.21,-0.21,-0.21,-0.2,-0.19,0.13,0.17,0.22,0.25,0.24,0.18,0.14,0.11,0.09,0.04,0.0,-0.03,-0.05,-0.1,-0.15,-0.14,-0.11,-0.07,-0.03,0.04,0.15,0.23,0.24,0.24,0.26,0.28,0.34,0.4,0.44,0.45,0.43,0.39,0.35,0.35,0.37,0.36,0.33,0.34,0.35,0.32,0.26,0.21,0.15,0.08,0.02,-0.03,-0.07,-0.06,-0.03,-0.0,0.0,0.0,-0.0,-0.01,-0.0,0.01,-0.02,-0.06,0.01,0.01,-0.06,-0.08,-0.01,-0.02,-0.02,-0.02,-0.01,-0.02,-0.04,-0.03,-0.0,0.04,0.05,0.07,0.1,0.14,0.11,0.03,-0.02,-0.0,0.02,0.02,-0.01,-0.03,-0.04,0.0,0.08,0.15,0.18,0.19,0.19,0.18,0.14,0.06,-0.01,-0.05,-0.07,-0.09,-0.12,-0.16,-0.18,-0.23,-0.29,-0.27,-0.22,-0.18,0.17,0.17,0.21,0.24,0.27,0.3,0.26,0.19,0.12,0.06,0.01,-0.03,-0.04,-0.03,-0.06,-0.1,-0.1,-0.07,-0.04,-0.01,0.04,0.13,0.18,0.2,0.24,0.28,0.28,0.31,0.36,0.41,0.43,0.42,0.37,0.33,0.34,0.37,0.34,0.29,0.29,0.28,0.24,0.21,0.16,0.09,0.0,-0.06,-0.07,-0.06,-0.06,-0.05,-0.03,-0.02,-0.01,-0.01,-0.01,-0.01,0.04,-0.05,0.05,0.01,0.02,-0.05,0.02,0.0,-0.01,-0.02,-0.02,-0.03,-0.03,-0.04,-0.05,-0.03,-0.01,-0.01,-0.01,0.02,0.07,0.06,-0.0,-0.03,-0.0,-0.0,-0.02,0.0,0.02,0.03,0.09,0.17,0.2,0.16,0.14,0.15,0.14,0.08,-0.01,-0.06,-0.07,-0.08,-0.13,-0.2,-0.23,-0.24,-0.3,-0.32,-0.27,-0.22,0.24,0.23,0.26,0.31,0.33,0.34,0.32,0.25,0.16,0.09,0.04,-0.01,-0.04,-0.04,-0.03,-0.03,-0.04,-0.03,-0.0,0.0,-0.0,0.04,0.1,0.15,0.21,0.28,0.3,0.28,0.27,0.31,0.35,0.36,0.35,0.32,0.32,0.35,0.36,0.3,0.23,0.21,0.19,0.16,0.13,0.1,0.04,-0.02,-0.05,-0.04,-0.03,-0.05,-0.06,-0.05,-0.03,-0.02,-0.02,-0.01,0.04,-0.03,0.06,0.02,0.06,-0.03,0.06,0.01,0.0,-0.01,-0.02,-0.04,-0.04,-0.03,-0.04,-0.04,-0.02,-0.01,-0.03,-0.05,-0.02,0.04,0.04,-0.03,-0.05,-0.03,-0.04,-0.01,0.07,0.11,0.13,0.18,0.22,0.18,0.13,0.14,0.15,0.12,0.03,-0.05,-0.08,-0.09,-0.14,-0.23,-0.3,-0.28,-0.27,-0.31,-0.31,-0.26,0.29,0.3,0.3,0.32,0.37,0.38,0.35,0.28,0.19,0.12,0.09,0.08,0.04,-0.03,-0.07,-0.07,-0.05,-0.02,-0.0,0.0,-0.0,0.02,0.07,0.13,0.18,0.24,0.3,0.31,0.27,0.23,0.23,0.24,0.24,0.24,0.24,0.27,0.3,0.28,0.23,0.2,0.18,0.14,0.1,0.08,0.06,0.04,0.03,0.02,0.01,-0.02,-0.05,-0.05,-0.04,-0.03,-0.02,-0.02,0.0,-0.07,0.01,0.02,0.05,-0.06,0.04,0.01,-0.0,-0.01,-0.01,-0.03,-0.05,-0.05,-0.04,-0.05,-0.06,-0.06,-0.06,-0.08,-0.09,-0.05,-0.01,-0.02,-0.06,-0.05,-0.03,-0.01,0.06,0.14,0.15,0.15,0.19,0.17,0.13,0.13,0.14,0.13,0.07,-0.01,-0.08,-0.11,-0.15,-0.23,-0.32,-0.33,-0.29,-0.29,-0.31,-0.29,0.25,0.32,0.36,0.34,0.31,0.32,0.32,0.27,0.21,0.16,0.1,0.08,0.08,0.04,-0.06,-0.12,-0.1,-0.05,-0.03,-0.04,-0.04,0.01,0.08,0.12,0.14,0.18,0.24,0.28,0.27,0.22,0.16,0.14,0.13,0.12,0.12,0.14,0.18,0.22,0.23,0.22,0.21,0.2,0.16,0.11,0.07,0.05,0.05,0.05,0.04,0.01,-0.02,-0.03,-0.03,-0.02,-0.01,-0.01,-0.01,-0.06,-0.05,0.01,0.01,-0.05,-0.01,0.02,0.0,-0.01,-0.01,-0.02,-0.04,-0.07,-0.07,-0.07,-0.08,-0.12,-0.15,-0.16,-0.15,-0.14,-0.1,-0.07,-0.04,-0.02,0.02,0.04,0.07,0.12,0.14,0.13,0.15,0.18,0.16,0.13,0.13,0.1,0.06,-0.0,-0.08,-0.15,-0.21,-0.27,-0.32,-0.36,-0.36,-0.34,-0.35,-0.34,0.23,0.27,0.33,0.37,0.33,0.27,0.25,0.22,0.19,0.18,0.15,0.06,0.02,0.02,-0.01,-0.1,-0.15,-0.11,-0.05,-0.06,-0.09,-0.04,0.06,0.12,0.11,0.1,0.15,0.22,0.25,0.21,0.15,0.1,0.08,0.05,0.04,0.05,0.08,0.14,0.17,0.16,0.16,0.18,0.2,0.18,0.12,0.07,0.05,0.05,0.05,0.03,0.0,-0.01,-0.02,-0.03,-0.02,-0.01,-0.01,-0.03,-0.04,0.01,0.0,-0.04,-0.03,0.02,0.01,-0.01,-0.01,-0.02,-0.03,-0.06,-0.09,-0.1,-0.1,-0.11,-0.15,-0.19,-0.19,-0.16,-0.14,-0.11,-0.06,0.01,0.06,0.1,0.12,0.12,0.12,0.13,0.16,0.2,0.2,0.13,0.08,0.05,0.01,-0.06,-0.11,-0.18,-0.26,-0.33,-0.37,-0.38,-0.4,-0.4,-0.41,-0.41,0.26,0.24,0.27,0.32,0.35,0.3,0.23,0.17,0.14,0.14,0.15,0.1,-0.0,-0.04,-0.03,-0.05,-0.11,-0.15,-0.12,-0.08,-0.09,-0.08,-0.0,0.08,0.1,0.06,0.07,0.15,0.2,0.2,0.16,0.13,0.09,0.06,0.02,-0.0,0.01,0.06,0.09,0.07,0.04,0.05,0.11,0.15,0.13,0.1,0.08,0.08,0.08,0.06,0.03,0.02,0.01,-0.01,-0.02,-0.02,-0.01,0.02,-0.09,0.02,-0.0,-0.01,-0.07,0.02,0.01,0.0,-0.0,-0.01,-0.02,-0.04,-0.08,-0.12,-0.14,-0.13,-0.12,-0.15,-0.17,-0.16,-0.12,-0.09,-0.07,-0.02,0.02,0.07,0.13,0.16,0.14,0.12,0.15,0.2,0.21,0.14,0.04,-0.01,-0.06,-0.12,-0.19,-0.25,-0.3,-0.36,-0.38,-0.37,-0.36,-0.37,-0.38,-0.39,0.32,0.27,0.25,0.26,0.29,0.32,0.26,0.18,0.11,0.08,0.09,0.07,-0.0,-0.07,-0.07,-0.05,-0.06,-0.11,-0.15,-0.15,-0.11,-0.08,-0.04,0.02,0.05,0.05,0.06,0.09,0.14,0.15,0.14,0.14,0.14,0.11,0.06,0.01,-0.01,0.0,0.01,-0.0,-0.01,-0.01,0.03,0.07,0.1,0.09,0.09,0.1,0.13,0.12,0.08,0.04,0.03,0.01,-0.01,-0.02,-0.02,0.04,-0.08,0.03,-0.02,0.03,-0.06,0.04,-0.0,-0.01,-0.0,0.0,0.01,-0.01,-0.04,-0.07,-0.12,-0.16,-0.17,-0.17,-0.2,-0.21,-0.17,-0.1,-0.05,-0.02,0.0,0.0,0.04,0.13,0.17,0.14,0.12,0.15,0.19,0.16,0.08,0.01,-0.04,-0.1,-0.19,-0.26,-0.33,-0.38,-0.38,-0.36,-0.33,-0.32,-0.31,-0.32,0.4,0.33,0.28,0.26,0.25,0.28,0.28,0.22,0.13,0.05,0.01,-0.0,-0.04,-0.09,-0.09,-0.07,-0.06,-0.08,-0.12,-0.17,-0.17,-0.1,-0.04,-0.02,-0.02,0.0,0.06,0.11,0.12,0.1,0.09,0.1,0.12,0.13,0.1,0.05,0.01,-0.01,-0.04,-0.08,-0.08,-0.02,0.02,0.04,0.05,0.06,0.09,0.1,0.13,0.14,0.13,0.08,0.04,0.02,0.0,-0.01,-0.03,-0.01,-0.07,-0.0,-0.03,0.02,-0.06,0.03,-0.02,-0.02,-0.02,-0.01,0.0,0.0,-0.01,-0.03,-0.06,-0.13,-0.2,-0.23,-0.24,-0.27,-0.26,-0.2,-0.11,-0.04,0.01,0.02,0.01,0.04,0.11,0.14,0.12,0.12,0.14,0.17,0.14,0.08,0.02,-0.04,-0.12,-0.19,-0.27,-0.34,-0.38,-0.36,-0.33,-0.34,-0.34,-0.32,0.45,0.4,0.34,0.3,0.29,0.27,0.26,0.22,0.15,0.06,0.0,-0.03,-0.05,-0.08,-0.09,-0.08,-0.07,-0.08,-0.11,-0.15,-0.2,-0.16,-0.07,-0.0,0.0,-0.0,0.04,0.13,0.16,0.12,0.09,0.08,0.09,0.11,0.11,0.06,-0.01,-0.04,-0.07,-0.12,-0.15,-0.11,-0.04,-0.0,0.03,0.06,0.1,0.12,0.13,0.13,0.13,0.11,0.05,0.01,-0.01,-0.01,-0.02,-0.04,-0.13,-0.09,-0.04,-0.03,-0.11,-0.03,-0.03,-0.04,-0.04,-0.03,-0.02,-0.02,-0.02,-0.01,-0.03,-0.08,-0.17,-0.24,-0.27,-0.26,-0.26,-0.26,-0.21,-0.11,-0.03,0.01,0.03,0.04,0.07,0.1,0.11,0.11,0.12,0.15,0.16,0.12,0.05,-0.01,-0.1,-0.2,-0.26,-0.32,-0.37,-0.37,-0.35,-0.36,-0.39,-0.38,0.43,0.4,0.35,0.31,0.3,0.29,0.27,0.22,0.13,0.05,0.01,0.0,-0.01,-0.03,-0.06,-0.09,-0.11,-0.11,-0.13,-0.16,-0.19,-0.18,-0.12,-0.03,0.04,0.05,0.06,0.11,0.18,0.18,0.15,0.14,0.13,0.1,0.1,0.08,-0.0,-0.08,-0.11,-0.12,-0.16,-0.15,-0.1,-0.07,-0.04,0.05,0.13,0.17,0.16,0.12,0.1,0.09,0.07,0.03,-0.01,-0.02,-0.03,-0.04,-0.11,-0.11,-0.05,-0.06,-0.11,-0.1,-0.05,-0.05,-0.05,-0.05,-0.04,-0.05,-0.05,-0.04,-0.03,-0.05,-0.11,-0.2,-0.28,-0.28,-0.23,-0.22,-0.24,-0.2,-0.11,-0.06,-0.01,0.05,0.1,0.13,0.14,0.13,0.13,0.15,0.16,0.11,0.04,-0.01,-0.07,-0.18,-0.29,-0.36,-0.4,-0.42,-0.39,-0.37,-0.37,-0.37,0.35,0.35,0.3,0.25,0.22,0.21,0.2,0.2,0.16,0.06,-0.01,-0.0,0.03,0.02,0.0,-0.05,-0.11,-0.16,-0.16,-0.18,-0.2,-0.18,-0.12,-0.05,0.02,0.06,0.06,0.07,0.14,0.21,0.22,0.22,0.23,0.17,0.1,0.06,0.01,-0.07,-0.12,-0.1,-0.1,-0.11,-0.07,-0.04,-0.04,0.01,0.12,0.19,0.19,0.15,0.11,0.08,0.06,0.03,-0.0,-0.02,-0.03,-0.04,-0.07,-0.1,-0.05,-0.06,-0.1,-0.11,-0.06,-0.06,-0.05,-0.05,-0.05,-0.06,-0.07,-0.07,-0.06,-0.07,-0.09,-0.14,-0.23,-0.3,-0.28,-0.22,-0.19,-0.2,-0.17,-0.14,-0.1,-0.02,0.08,0.14,0.17,0.17,0.16,0.15,0.17,0.14,0.04,-0.05,-0.08,-0.13,-0.25,-0.36,-0.42,-0.45,-0.44,-0.4,-0.37,-0.35,0.32,0.28,0.25,0.21,0.18,0.16,0.14,0.14,0.14,0.1,0.03,0.0,0.03,0.02,-0.0,-0.0,-0.05,-0.12,-0.16,-0.15,-0.15,-0.16,-0.14,-0.07,0.0,0.05,0.06,0.06,0.11,0.2,0.25,0.25,0.27,0.27,0.18,0.08,0.01,-0.05,-0.1,-0.09,-0.08,-0.1,-0.09,-0.03,0.01,0.04,0.1,0.17,0.18,0.16,0.14,0.1,0.06,0.03,0.0,-0.02,-0.03,-0.04,-0.02,-0.15,-0.03,-0.07,-0.06,-0.16,-0.05,-0.06,-0.05,-0.05,-0.05,-0.05,-0.05,-0.05,-0.06,-0.08,-0.12,-0.17,-0.21,-0.28,-0.32,-0.29,-0.21,-0.17,-0.17,-0.17,-0.17,-0.12,-0.02,0.06,0.09,0.12,0.14,0.12,0.12,0.13,0.1,0.01,-0.08,-0.12,-0.18,-0.28,-0.37,-0.43,-0.45,-0.43,-0.39,-0.4,0.33,0.26,0.2,0.19,0.19,0.17,0.16,0.14,0.12,0.1,0.08,0.06,0.06,0.04,-0.01,-0.02,-0.01,-0.04,-0.09,-0.1,-0.07,-0.05,-0.07,-0.09,-0.05,0.02,0.05,0.06,0.09,0.2,0.27,0.26,0.24,0.26,0.24,0.15,0.06,-0.01,-0.07,-0.09,-0.09,-0.12,-0.13,-0.1,-0.01,0.07,0.13,0.17,0.16,0.14,0.12,0.11,0.07,0.03,-0.0,-0.02,-0.03,-0.04,-0.0,-0.13,-0.03,-0.08,-0.03,-0.14,-0.03,-0.07,-0.06,-0.06,-0.05,-0.04,-0.03,-0.04,-0.05,-0.07,-0.13,-0.2,-0.26,-0.3,-0.33,-0.35,-0.31,-0.23,-0.19,-0.19,-0.2,-0.16,-0.09,-0.03,-0.0,0.02,0.08,0.11,0.08,0.06,0.07,0.08,0.02,-0.06,-0.12,-0.18,-0.25,-0.34,-0.4,-0.41,-0.4,-0.43,0.23,0.2,0.16,0.15,0.17,0.17,0.15,0.13,0.11,0.07,0.06,0.08,0.09,0.08,0.04,-0.0,-0.01,0.0,-0.0,-0.03,-0.03,0.01,0.04,0.01,-0.02,0.01,0.06,0.09,0.1,0.14,0.24,0.27,0.24,0.23,0.23,0.18,0.1,0.05,0.01,-0.04,-0.07,-0.09,-0.1,-0.11,-0.07,0.04,0.13,0.18,0.16,0.13,0.1,0.07,0.05,0.02,-0.01,-0.03,-0.04,-0.04,-0.03,-0.11,-0.06,-0.08,-0.05,-0.13,-0.04,-0.08,-0.08,-0.07,-0.06,-0.04,-0.03,-0.03,-0.06,-0.09,-0.13,-0.2,-0.28,-0.32,-0.34,-0.34,-0.34,-0.3,-0.24,-0.22,-0.22,-0.18,-0.11,-0.08,-0.07,-0.04,0.02,0.1,0.12,0.07,0.03,0.04,0.05,0.0,-0.08,-0.13,-0.17,-0.23,-0.3,-0.34,-0.37,-0.41,0.17,0.13,0.11,0.11,0.13,0.13,0.09,0.06,0.07,0.04,-0.01,0.01,0.06,0.1,0.09,0.06,0.05,0.07,0.09,0.09,0.07,0.05,0.07,0.1,0.1,0.09,0.1,0.13,0.15,0.16,0.19,0.26,0.27,0.25,0.25,0.2,0.1,0.05,0.05,0.03,-0.02,-0.05,-0.05,-0.02,-0.02,-0.0,0.09,0.16,0.16,0.12,0.1,0.08,0.05,0.02,-0.01,-0.04,-0.05,-0.06,-0.06,-0.16,-0.13,-0.07,-0.07,-0.16,-0.09,-0.07,-0.07,-0.08,-0.07,-0.06,-0.04,-0.02,-0.04,-0.09,-0.13,-0.19,-0.24,-0.29,-0.31,-0.31,-0.3,-0.28,-0.25,-0.22,-0.21,-0.18,-0.12,-0.09,-0.1,-0.1,-0.03,0.05,0.1,0.12,0.06,0.01,-0.0,-0.01,-0.07,-0.15,-0.2,-0.22,-0.26,-0.31,-0.37,-0.41,0.15,0.15,0.12,0.08,0.06,0.07,0.04,-0.02,-0.01,0.03,0.01,-0.04,-0.01,0.07,0.13,0.13,0.11,0.14,0.19,0.22,0.22,0.19,0.14,0.12,0.12,0.11,0.11,0.12,0.15,0.18,0.2,0.24,0.27,0.24,0.23,0.22,0.15,0.05,0.02,0.04,0.01,-0.06,-0.08,-0.03,0.03,0.04,0.06,0.13,0.14,0.12,0.12,0.1,0.07,0.03,0.0,-0.03,-0.05,-0.07,-0.07,-0.14,-0.14,-0.07,-0.07,-0.13,-0.12,-0.07,-0.07,-0.07,-0.07,-0.07,-0.06,-0.04,-0.03,-0.05,-0.07,-0.11,-0.17,-0.22,-0.25,-0.27,-0.27,-0.26,-0.24,-0.24,-0.22,-0.21,-0.17,-0.12,-0.11,-0.12,-0.07,-0.0,0.03,0.07,0.09,0.05,-0.01,-0.03,-0.04,-0.09,-0.18,-0.23,-0.24,-0.27,-0.34,-0.42,0.1,0.13,0.14,0.09,0.02,0.01,0.02,-0.01,-0.05,-0.02,0.01,-0.03,-0.05,0.01,0.11,0.16,0.15,0.15,0.22,0.29,0.32,0.31,0.26,0.18,0.12,0.09,0.07,0.06,0.06,0.08,0.13,0.18,0.22,0.2,0.15,0.14,0.14,0.07,0.01,0.0,-0.01,-0.06,-0.11,-0.1,-0.03,0.03,0.07,0.12,0.16,0.14,0.12,0.12,0.09,0.04,0.0,-0.03,-0.05,-0.06,-0.07,-0.1,-0.14,-0.08,-0.07,-0.11,-0.12,-0.07,-0.07,-0.07,-0.07,-0.06,-0.05,-0.03,-0.02,-0.04,-0.05,-0.05,-0.07,-0.13,-0.18,-0.21,-0.26,-0.28,-0.26,-0.27,-0.29,-0.29,-0.27,-0.21,-0.14,-0.12,-0.09,-0.04,-0.02,-0.03,0.02,0.06,0.03,-0.0,0.01,0.0,-0.05,-0.13,-0.18,-0.2,-0.23,-0.32,0.12,0.08,0.09,0.1,0.06,0.02,0.04,0.05,0.0,-0.03,-0.01,-0.03,-0.05,-0.01,0.08,0.14,0.15,0.16,0.22,0.3,0.33,0.33,0.33,0.28,0.18,0.12,0.1,0.08,0.05,0.03,0.05,0.1,0.14,0.13,0.09,0.08,0.09,0.05,-0.02,-0.05,-0.07,-0.1,-0.11,-0.09,-0.03,0.02,0.04,0.09,0.16,0.18,0.15,0.13,0.1,0.05,-0.01,-0.04,-0.06,-0.06,-0.07,-0.05,-0.17,-0.06,-0.08,-0.09,-0.16,-0.07,-0.08,-0.08,-0.07,-0.06,-0.04,-0.01,0.02,0.01,-0.04,-0.06,-0.06,-0.09,-0.16,-0.22,-0.28,-0.33,-0.33,-0.31,-0.31,-0.36,-0.37,-0.31,-0.23,-0.15,-0.12,-0.08,-0.07,-0.08,-0.08,-0.04,-0.01,-0.02,-0.02,-0.01,-0.02,-0.06,-0.12,-0.15,-0.17,-0.23,0.14,0.12,0.11,0.13,0.15,0.12,0.1,0.1,0.06,0.01,0.01,0.02,-0.01,-0.0,0.07,0.11,0.12,0.13,0.2,0.3,0.34,0.3,0.3,0.3,0.25,0.16,0.12,0.12,0.11,0.07,0.05,0.08,0.1,0.07,0.03,0.02,0.06,0.06,-0.02,-0.09,-0.1,-0.11,-0.12,-0.1,-0.03,0.06,0.09,0.08,0.12,0.18,0.18,0.14,0.09,0.05,0.0,-0.04,-0.07,-0.07,-0.07,-0.03,-0.14,-0.05,-0.09,-0.05,-0.14,-0.05,-0.09,-0.08,-0.07,-0.05,-0.04,-0.01,0.01,0.02,0.0,-0.05,-0.07,-0.08,-0.11,-0.2,-0.29,-0.36,-0.39,-0.39,-0.37,-0.39,-0.42,-0.39,-0.32,-0.26,-0.22,-0.18,-0.12,-0.1,-0.1,-0.07,-0.04,-0.04,-0.05,-0.06,-0.08,-0.09,-0.12,-0.14,-0.15,-0.21,0.16,0.15,0.16,0.2,0.24,0.26,0.23,0.18,0.12,0.04,0.02,0.05,0.06,0.03,0.04,0.09,0.11,0.11,0.16,0.25,0.32,0.31,0.28,0.27,0.24,0.18,0.11,0.07,0.07,0.08,0.05,0.05,0.07,0.05,0.01,-0.01,0.01,0.05,0.02,-0.05,-0.08,-0.05,-0.05,-0.07,-0.06,-0.0,0.08,0.12,0.12,0.15,0.17,0.14,0.08,0.03,-0.01,-0.04,-0.07,-0.08,-0.09,-0.06,-0.15,-0.07,-0.1,-0.04,-0.14,-0.04,-0.1,-0.09,-0.08,-0.06,-0.04,-0.02,-0.01,-0.01,-0.01,-0.03,-0.06,-0.07,-0.07,-0.11,-0.2,-0.3,-0.38,-0.43,-0.43,-0.43,-0.43,-0.41,-0.37,-0.33,-0.31,-0.27,-0.2,-0.12,-0.09,-0.07,-0.03,-0.0,-0.02,-0.06,-0.1,-0.13,-0.15,-0.18,-0.18,-0.18,0.26,0.25,0.24,0.25,0.28,0.32,0.34,0.3,0.22,0.13,0.07,0.07,0.09,0.06,0.02,0.03,0.08,0.14,0.19,0.24,0.3,0.34,0.32,0.3,0.27,0.21,0.13,0.05,0.01,0.0,0.0,-0.0,0.02,0.04,0.03,0.02,0.03,0.04,0.05,0.01,-0.03,-0.02,-0.01,-0.02,-0.04,-0.03,0.02,0.07,0.1,0.12,0.14,0.12,0.06,0.0,-0.04,-0.06,-0.08,-0.09,-0.1,-0.1,-0.2,-0.13,-0.11,-0.08,-0.18,-0.07,-0.1,-0.11,-0.1,-0.08,-0.06,-0.04,-0.02,-0.02,-0.03,-0.04,-0.05,-0.05,-0.04,-0.06,-0.12,-0.2,-0.3,-0.39,-0.44,-0.44,-0.42,-0.4,-0.36,-0.33,-0.31,-0.29,-0.23,-0.16,-0.13,-0.13,-0.1,-0.03,-0.0,-0.03,-0.07,-0.11,-0.13,-0.17,-0.21,-0.22,0.33,0.35,0.35,0.32,0.31,0.33,0.37,0.38,0.33,0.24,0.18,0.17,0.17,0.14,0.09,0.07,0.09,0.14,0.22,0.28,0.32,0.35,0.35,0.33,0.32,0.28,0.2,0.11,0.02,-0.05,-0.08,-0.08,-0.06,-0.02,0.02,0.03,0.05,0.07,0.08,0.07,0.02,-0.01,-0.02,-0.03,-0.03,0.01,0.05,0.06,0.05,0.06,0.09,0.1,0.04,-0.02,-0.06,-0.09,-0.1,-0.1,-0.11,-0.11,-0.17,-0.16,-0.12,-0.12,-0.17,-0.13,-0.11,-0.11,-0.11,-0.1,-0.08,-0.06,-0.04,-0.02,-0.02,-0.04,-0.04,-0.04,-0.02,-0.05,-0.12,-0.17,-0.22,-0.31,-0.37,-0.4,-0.4,-0.4,-0.38,-0.37,-0.35,-0.31,-0.25,-0.2,-0.18,-0.19,-0.18,-0.13,-0.08,-0.08,-0.09,-0.09,-0.09,-0.11,-0.18,-0.24,0.31,0.34,0.38,0.4,0.39,0.4,0.42,0.44,0.41,0.34,0.28,0.25,0.26,0.25,0.21,0.18,0.18,0.18,0.2,0.27,0.32,0.33,0.31,0.29,0.27,0.28,0.26,0.18,0.09,-0.0,-0.07,-0.11,-0.12,-0.09,-0.04,-0.02,-0.01,0.03,0.07,0.09,0.06,0.01,-0.0,0.0,-0.01,0.01,0.06,0.08,0.05,0.02,0.01,0.03,0.01,-0.04,-0.08,-0.1,-0.11,-0.12,-0.12,-0.12,-0.18,-0.19,-0.14,-0.14,-0.19,-0.18,-0.12,-0.12,-0.12,-0.11,-0.09,-0.06,-0.05,-0.03,-0.01,-0.02,-0.04,-0.06,-0.07,-0.08,-0.14,-0.2,-0.2,-0.22,-0.28,-0.32,-0.35,-0.37,-0.4,-0.43,-0.45,-0.42,-0.36,-0.29,-0.25,-0.24,-0.21,-0.15,-0.1,-0.11,-0.13,-0.12,-0.07,-0.08,-0.15,-0.24,0.26,0.28,0.32,0.4,0.45,0.46,0.49,0.51,0.49,0.43,0.36,0.3,0.28,0.27,0.27,0.27,0.26,0.24,0.21,0.22,0.28,0.33,0.31,0.26,0.23,0.22,0.24,0.21,0.14,0.07,0.01,-0.04,-0.06,-0.05,-0.02,-0.0,0.01,0.03,0.07,0.11,0.1,0.06,0.03,0.05,0.08,0.08,0.06,0.02,-0.0,-0.02,-0.04,-0.05,-0.05,-0.07,-0.1,-0.11,-0.12,-0.13,-0.14,-0.14,-0.18,-0.24,-0.16,-0.16,-0.23,-0.23,-0.14,-0.13,-0.13,-0.13,-0.11,-0.1,-0.08,-0.07,-0.05,-0.03,-0.03,-0.06,-0.1,-0.15,-0.19,-0.22,-0.22,-0.2,-0.21,-0.25,-0.29,-0.32,-0.36,-0.42,-0.48,-0.49,-0.44,-0.38,-0.34,-0.31,-0.26,-0.18,-0.1,-0.08,-0.11,-0.14,-0.11,-0.08,-0.13,-0.24]}`)},wy=3.22,Ty=.42,Ey=[[4.6,2.5,0,1],[6.6,2.5,0,0],[3.6,-2.2,0,1],[6.4,-2.2,0,0],[0,2.1,90,1],[-4.6,2.6,0,1],[-6.4,2.6,0,0],[-5.6,-1.9,90,0],[-1.6,-1.9,90,0]],e2=null,t2=class{constructor(e,t){this.r=e,this.def=t,this.halo=[[[-6.62,4.76,5.5],5.5,[.2,.235,.26]],[[6.82,4.76,5.5],5.5,[.2,.235,.26]],[[1.05,2.35,5.42],2.6,[.34,.18,.07]]],this.scen=new mi,this.rorligt=new mi,this.dorr=new oi,this.ytor=[],this.las=new Sf,this.b={},this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy())}async ladda(e){await document.fonts.load(`700 30px "Sofia Sans Condensed"`,`RÅÄÖ47`).catch(()=>[]);let t=[],n=0,r=r=>(t.push(r),r.then(r=>(e(++n/Math.max(t.length,60)),r))),i=e=>r(this.las.loadAsync(`./d/${e}.webp`)).then(e=>(e.colorSpace=``,e.generateMipmaps=!0,e.minFilter=d,e.magFilter=l,e.anisotropy=4,e)),a=[];uy((e,t,n)=>{if(!this.b[e]){let i=this.las.load(`./t/${e}.webp`,void 0);a.push(r(new Promise(e=>{let t=()=>i.image?.complete?e():setTimeout(t,30);t()}))),i.colorSpace=t?gt:``,i.flipY=n,i.anisotropy=this.aniso,this.b[e]=i}return this.b[e]});let o=[`inne`,`fasad`,`mark`];this.sonddata=location.search.includes(`rakna`)?null:await r(fetch(`./d/sonder.bin`).then(async e=>new Uint16Array(await new Response(e.body.pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer())));let[s,c,...u]=await Promise.all([r(fetch(`./d/station.pak`).then(Sv)),i(`himmel`),...o.flatMap(e=>[i(`lj_`+e),i(`ljr_`+e)])]),f=s.huvud;Y.brusbild.value=e2??=function(){let e=new Uint8Array(262144),t=3,n=()=>(t=t*48271%0x7fffffff)/0x7fffffff,r=[],i=0;for(let e=0,t=4,a=1;e<6;e++,t*=2,a*=.55)r.push([t,a,Float32Array.from({length:t*t},n)]),i+=a;let a=e=>e*e*(3-2*e),o=new Float32Array(65536),s=9,c=-9;for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=0;for(let[i,o,s]of r){let r=t/256*i,c=e/256*i,l=r|0,u=c|0,d=(l+1)%i,f=(u+1)%i,p=a(r-l),m=a(c-u);n+=o*((s[u*i+l]*(1-p)+s[u*i+d]*p)*(1-m)+(s[f*i+l]*(1-p)+s[f*i+d]*p)*m)}o[e*256+t]=n,s=Math.min(s,n),c=Math.max(c,n)}for(let t=0;t<65536;t++){let n=255*(o[t]-s)/(c-s);e.set([n,n,n,255],t*4)}let u=new dc(e,256,256);return u.magFilter=l,u.minFilter=d,u.generateMipmaps=!0,u.needsUpdate=!0,u.wrapS=u.wrapT=hl,u.colorSpace=``,u.anisotropy=4,u}(),Y.dis.value.set(.175,.215,.31,.0115),this.rum={ute:{mitt:new V(0,2.2,9),lo:new V(-100,-100,-100),hi:new V(100,100,100),glans:5,ute:!0,ljus:.16}};let p=this.def?.lyft?[_y,vy]:null;for(let e of Cy.rum){let[t,n,r,i]=e.b;this.rum[e.id]={mitt:new V((t+r)/2,1.75,(n+i)/2),lo:new V(t,Ty,n),hi:new V(r,wy,i),glans:e.id===`logement`?8:2.6,ljus:e.id===`logement`?.02:.16}}this.rum.dorr=this.rum.ute,this.rum.manover.mitt.set(4.9,1.7,3),this.rum.apparat.mitt.set(4.3,1.9,-2.6),this.himmel(c),this.scen.add(this.dorr),this.dorrled=new V(-.52,0,5);for(let e of f.nat){let t=Tv(s,e),n,r=f.saker[e.mat],i=this.rum[e.rum];if(e.mat===`tradglas`)n=this.glas();else if(r?.glas)n=this.lampglas(e);else if(e.mat===`radarskarm`)n=this.radar();else if(e.mat.includes(`laptop_screen`))n=this.dator();else{let t=e.karta?o.indexOf(e.karta):-1;n=fy(e.mat,{karta:e.karta,rum:i,sak:r,hogst:f.hog[e.karta??`horn`],ljus:u[t*2],rikt:u[t*2+1],lyft:p}),this.ytor.push([n,e.rum])}let a=new K(t,n);a.name=e.namn,a.matrixAutoUpdate=!1,e.rum===`dorr`?this.dorr.add(a):this.scen.add(a),a.userData={rum:e.rum,mat:e.mat}}return this.rorliga={mark:Cy.mark},this.lysror(),this.skyltar(),this.tavlan(),this.sno=[my(4200,[16,9,16],.0095,.9),my(7e3,[46,15,46],.021,.62)],this.scen.add(...this.sno),await Promise.all(a),e(.95,12),await new Promise(e=>setTimeout(e,40)),this.fanga(),this.skuggor(),p&&this.levande(),this}levande(){this.dorr.userData.dorr=!0,this.dorr.traverse(e=>{e.userData.dorr=!0}),this.ror.color.setScalar(.02),this.liv=new by(this,this.def.lyft);let e=[];this.scen.traverse(t=>{t.userData.mat===`tradglas`&&e.push(t)}),this.liv.glasen(e)}cellen(e,t,n){return t>3.4?`ute`:Cy.rum.find(t=>e>t.b[0]&&e<t.b[2]&&n>t.b[1]&&n<t.b[3])?.id??`ute`}himmel(e){let t=new Cd({side:1,depthWrite:!1,uniforms:{t:{value:e},h:{value:1.283}},vertexShader:`varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 d; uniform sampler2D t; uniform float h; void main(){ vec3 q = normalize(d); vec2 u = vec2((atan(-q.z, -q.x) + 3.14159265) / 6.2831853, asin(clamp(q.y, -1.0, 1.0)) / 3.14159265 + 0.5); vec3 c = textureLod(t, u, 0.0).rgb; c = c * c * h; c = mix(c, vec3(0.175, 0.215, 0.31), smoothstep(0.24, -0.02, q.y) * 0.85); gl_FragColor = vec4(c, 1.0); }`}),n=new K(new hd(50,32,16),t);n.frustumCulled=!1,n.renderOrder=-1,this.scen.add(n)}glas(){return this._glas??=Object.assign(new Td({color:791574,roughness:.08,metalness:0,transparent:!0,opacity:.34,depthWrite:!1}),{name:`glas`})}lampglas(e){let t=e.rum===`ute`&&e.mat.includes(`wall_lamp`);return new ms({color:t?new G(5.2,3.3,1.7):new G(.1,.11,.11),transparent:!0,opacity:t?.9:.35})}radar(){return this.tid={value:0},new Cd({uniforms:{tid:this.tid},vertexShader:`varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 p; uniform float tid; float h(vec2 q){ return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ vec3 c = vec3(4.42, 1.5044, 0.9584); vec3 d = p - c; vec2 u = vec2(d.x, d.y / 0.908) / 0.172; float r = length(u), a = atan(u.y, u.x); float sv = fract((-a / 6.28318) - tid * 0.12); float g = 0.05 + exp(-sv * 5.0) * 0.32; for (int i = 1; i < 5; i++) g += smoothstep(0.012, 0.0, abs(r - float(i) * 0.24)) * 0.35; g += (smoothstep(0.008, 0.0, abs(u.x)) + smoothstep(0.008, 0.0, abs(u.y))) * 0.22; g += step(0.93, h(floor(vec2(a * 18.0, r * 26.0)))) * exp(-sv * 2.2) * smoothstep(0.75, 0.3, r) * 0.9; vec2 m = u - vec2(0.42, 0.38); g += smoothstep(0.045, 0.02, length(m)) * 1.8; g *= smoothstep(1.0, 0.96, r); gl_FragColor = vec4(vec3(0.08, 1.0, 0.36) * g * 0.75, 1.0); }`})}dator(){return new ms({color:new G(.16,.26,.42)})}lysror(){let e=new dl(.014,.014,1.12,10,1).rotateZ(Math.PI/2);this.ror=new ms({color:new G(.86,1,.94).multiplyScalar(15)}),this.rorlost=new Td({color:9212044,roughness:.4}),Ey.forEach(([t,n,r,i],a)=>{let o=new K(e,i?this.ror:new ms({color:new G(.009,.01,.0095)}));o.position.set(t,wy-(a===4?.03:.42)-.062,n),o.rotation.y=r*Math.PI/180,this.scen.add(o)});let t=new ms({color:new G(.9,1,1.05).multiplyScalar(14)}),n=new ms({color:395018});for(let[e,r]of[[[-6.6,4.75,5.4],[-7.4,0,14]],[[6.8,4.75,5.4],[8.2,0,13]]]){let i=new oi;i.position.set(...e),i.lookAt(...r);let a=new K(new md(.3,.2),t);a.position.z=.02;let o=new K(new md(.36,.26),n),s=o.clone();s.rotation.y=Math.PI,s.position.z=-.01,i.add(a,o,s),this.scen.add(i)}let r=new dl(.025,.025,1,8);for(let e of[-6.6,6.8]){let t=new K(r,n);t.position.set(e,4.27,5.36),this.scen.add(t)}}skyltar(){let e=(e,t,n,r,i,a,o,s=512)=>{let c=document.createElement(`canvas`);c.width=s,c.height=Math.round(s*n/t);let l=c.getContext(`2d`);o&&(l.fillStyle=o,l.fillRect(0,0,c.width,c.height)),l.fillStyle=a,l.textAlign=`center`,l.textBaseline=`middle`;for(let[t,n,r]of e)l.font=`700 ${Math.round(r*c.height)}px "Sofia Sans Condensed","DIN Condensed","Arial Narrow",sans-serif`,l.fillText(t,c.width/2,n*c.height,c.width*.96);let u=new ol(c);u.colorSpace=gt,u.anisotropy=8;let d=new ms({map:u,transparent:!o,polygonOffset:!0,polygonOffsetFactor:-2}),f=new K(new md(t,n),d);return f.position.set(...r),f.rotation.y=i,this.scen.add(f),d},t=Math.PI/2;for(let[n,r,i,a]of[[`MANÖVERRUM`,[1.505,2.72,2.4],-t,.5],[`MÄSS`,[-1.505,2.72,2.4],t,.5],[`LOGEMENT`,[0,2.72,.095],0,.18]])e([[n,.5,.8]],.9,.13,r,i,`#fff`,null).color.setScalar(a);e([[`R 47`,.5,.9]],1.4,.5,[-3.6,2.2,5.186],0,`#dfe6ec`,null).color.setScalar(.1),e([[`RADARSTATION  KALFJÄLLET`,.5,.7]],1.5,.12,[-3.6,1.82,5.186],0,`#c9d2da`,null).color.setScalar(.08),e([[`SKYDDSOBJEKT`,.16,.11],[`Tillträde förbjudet`,.42,.07],[`Restricted area`,.54,.07],[`Foto- och ritförbud`,.66,.07]],.42,.56,[-1.05,1.95,5.187],0,`#080808`,`#e0c41c`).color.setRGB(.2,.17,.14)}tavlan(){let e=new Sf().load(`./b/h/karta.webp`);e.colorSpace=gt,e.anisotropy=8;let t=new K(new md(1.7,1.15),new ms({map:e,color:new G(.25,.27,.25)}));t.position.set(6.2,2.05,4.782),t.rotation.y=Math.PI,this.scen.add(t)}fanga(){let e=this.r;e.autoClear=!0;let t=new Sm(e),n=t.fromScene(new mi,0,.1,10);for(let[e]of this.ytor)e.envMap=n.texture;this._glas&&(this._glas.envMap=n.texture);let r=new th(256,{type:y,generateMipmaps:!0,minFilter:d}),i=new hp(.05,400,r);this.env={};for(let e of this.sno)e.visible=!1;this.ror.color.multiplyScalar(6);for(let n=0;n<2;n++){let n={};for(let[a,o]of Object.entries(this.rum))a!==`dorr`&&(i.position.copy(o.mitt),i.update(e,this.scen),n[a]=t.fromCubemap(r.texture));for(let[e,t]of this.ytor)e.envMap=n[t===`dorr`?`ute`:t].texture;this._glas&&(this._glas.envMap=n.ute.texture);for(let e of Object.values(this.env))e.dispose();this.env=n}this.ror.color.multiplyScalar(1/6),this.ljussonder();for(let e of this.sno)e.visible=!0;e.autoClear=!1,r.dispose(),t.dispose(),n.dispose()}ljussonder(){let e=this.sonder=new bv(23,2.6,21,34,4,31);if(e.position.set(.3,1.75,5.2),e.layers.enableAll(),this.rorligt.add(e),e.updateMatrixWorld(!0),this.sonddata){let t=new ir(this.sonddata,34,4,231);t.type=y,t.format=D,t.minFilter=t.magFilter=l,t.needsUpdate=!0,e.texture=t,e.updateBoundingBox();return}let t=this.ror.color.clone();this.ror.color.multiplyScalar(7),e.bake(this.r,this.scen,{cubemapSize:64,near:.03,far:300}),this.ror.color.copy(t)}skuggor(){n2(this)}rita_skugga(e){r2(this,e,0)}dorrarna(e){this.oppna(e.dorr.v)}exponering(e){return e===`ute`?3.9:e===`logement`?8.5:2.25}se(){}syns(){return!0}platsen(e,t){let n=t.rum(e.x,e.z),r=n!==`ute`&&e.y<3.3;return{rum:r?n:`ute`,inne:r}}slapp(){this.liv?.slapp();let e=new Set([...Object.values(this.b),this.skt]);for(let t of[this.scen,this.rorligt])t.traverse(t=>{t.geometry?.dispose();for(let n of[t.material].flat())if(n){for(let t of Object.values(n.userData?.u??{}))t.value?.isTexture&&t!==Y.brusbild&&e.add(t.value);n.map&&!t.isSkinnedMesh&&e.add(n.map),n.dispose()}});for(let t of e)t?.dispose?.();for(let e of Object.values(this.env))e.dispose();this.sonder?.texture?.dispose(),this.scen.clear(),this.rorligt.clear()}oppna(e){let t=Math.cos(e),n=Math.sin(e),r=this.dorrled;this.dorr.rotation.y=e,this.dorr.position.set(r.x-(t*r.x+n*r.z),0,r.z-(-n*r.x+t*r.z))}stega(e,t,n,r){Y.tid.value=e,this.liv?.stega(e,t,n,r);for(let n of this.sno)n.stega(e,t);this.tid&&(this.tid.value=e)}};function n2(e){e.skt=new nr(768,768,{minFilter:l,magFilter:l}),Y.skuggbild.value=e.skt.texture,e.skkam=new dp(-6,6,6,-6,.01,4),e.skkam.up.set(0,0,-1),e.skmat=new Cd({uniforms:{niva:{value:0}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
varying float hh; void main(){ #include <beginnormal_vertex>
#include <skinbase_vertex>
#include <begin_vertex>
#include <skinning_vertex>
vec4 w = modelMatrix * vec4(transformed, 1.0); hh = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`.replace(/ (#include)/g,`
$1`),fragmentShader:`varying float hh; uniform float niva; void main(){ gl_FragColor = vec4((hh - niva + 1.0) / 4.0, 0.0, 0.0, 1.0); }`})}function r2(e,t,n){let r=e.r,i=Math.round(t.x*2)/2,a=Math.round(t.z*2)/2;e.skkam.position.set(i,n+3.15,a),e.skkam.lookAt(i,n,a),Y.skuggniva.value=e.skmat.uniforms.niva.value=n,Y.skuggyta.value.set(i-6,a-6,1/12,1/12),e.skkam.updateMatrixWorld();let o=e.rorligt.overrideMaterial,s=r.getClearColor(new G),c=r.getClearAlpha();r.setClearColor(0,0),r.setRenderTarget(e.skt),r.clear(),e.rorligt.overrideMaterial=e.skmat,e.skkam.layers.set(1),r.render(e.rorligt,e.skkam),e.rorligt.overrideMaterial=o,r.setClearColor(s,c)}var i2=1.88,a2=2.42,o2=1.31,s2=11,c2=[[512,660],[352,452],[288,370]],l2=(e,t,n)=>{let r=(e.x-n[0])*n[2]+(e.z-n[1])*n[3],i=(t[0]-n[0])*n[2]+(t[1]-n[1])*n[3];if(r*i>=0||Math.abs(i)<.06)return!1;let a=r/(r-i),o=e.x+(t[0]-e.x)*a-n[0],s=e.z+(t[1]-e.z)*a-n[1];return Math.abs(o*n[3]-s*n[2])<i2/2};function u2(e,t,n,r,i=[]){let a=[];return e.forEach((r,o)=>{let[s,c,l,u]=r,d=(t.x-s)*l+(t.z-c)*u,f=Math.hypot(t.x-s,t.y-o2,t.z-c);if(d<.04||f>s2)return;let p=-1;for(let e of[-.9,-.45,0,.45,.9]){let r=s+u*e-t.x,i=o2-t.y,a=c-l*e-t.z;p=Math.max(p,(n.x*r+n.y*i+n.z*a)/Math.hypot(r,i,a))}p<.42||e.some(e=>e!==r&&l2(t,r,e))||a.push([d/f**3*(i.includes(o)?1.25:1),o])}),a.sort((e,t)=>t[0]-e[0]).slice(0,r).map(e=>e[1])}var d2=class{constructor(e,{bitar:t,yta:n,rum:r}){this.v=e,this.yta=n,this.rum=r,this.rutor=t.flatMap(([e,t,n,r])=>{let i=Math.hypot(n-e,r-t),a=Math.max(1,Math.round(i/2)),o=-(r-t)/i,s=(n-e)/i,c=[];for(let i=0;i<a;i++){let l=(i+.5)/a,u=e+(n-e)*l,d=t+(r-t)*l;c.push([u+o*.0165,d+s*.0165,o,s],[u-o*.0165,d-s*.0165,-o,-s])}return c});let i=new uo,a=i2/2,o=a2/2;i.setAttribute(`position`,new Ta([-.94,-1.21,0,a,-1.21,0,a,o,0,-.94,o,0],3)),i.setAttribute(`uv`,new Ta([0,0,1,0,1,1,0,1],2)),i.setIndex([0,1,2,0,2,3]),this.vyer=c2.map(([t,n])=>{let r=new nr(t,n,{type:y,samples:2}),a=new cp;a.matrixAutoUpdate=!1,a.layers.set(0);let o=new Cd({name:`levandespegel`,side:2,uniforms:{bild:{value:r.texture}},vertexShader:`varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D bild; varying vec2 vU; void main() { vec2 d = min(vU, 1.0 - vU) * vec2(1.88, 2.42); gl_FragColor = vec4(texture2D(bild, vU).rgb * vec3(0.84, 0.89, 0.88) * mix(0.7, 1.0, smoothstep(0.0, 0.05, min(d.x, d.y))), 1.0); }`}),s=new K(i,o);return s.visible=!1,s.matrixAutoUpdate=!1,s.frustumCulled=!1,e.scen.add(s),{rt:r,kam:a,y:s,nr:-1}}),this.glas=[],e.scen.traverse(e=>{e.name===n&&this.glas.push(e)})}rita(e,t,n){let r=t.position;if(this.v.cellen(r.x,r.y,r.z)!==this.rum[0]){if(this.pa)for(let e of this.vyer)e.nr=-1,e.y.visible=!1;this.pa=!1;return}this.pa=!0;let i=t.matrixWorld.elements,a=u2(this.rutor,r,{x:-i[8],y:-i[9],z:-i[10]},n,this.vyer.map(e=>e.nr));for(let e of this.vyer)a.includes(e.nr)||(e.nr=-1);for(let e of a)this.vyer.some(t=>t.nr===e)||(this.vyer.find(e=>e.nr<0).nr=e);let o=this.v.cell,s=Object.entries(o).map(([e,t])=>[t,t.visible,e]);for(let[e,,t]of s)e.visible=t===`dorr`||this.rum.includes(t);for(let e of this.glas)e.visible=!1;for(let e of this.vyer)e.y.visible=!1;let c=e.getRenderTarget(),l=e.autoClear;e.autoClear=!1;for(let t of this.vyer){if(t.nr<0)continue;let[n,i,a,o]=this.rutor[t.nr],s=(r.x-n)*a+(r.z-i)*o,c=r.x-2*s*a,l=r.z-2*s*o,u=s+.03,d=u/s,f=((n-c)*-o+(i-l)*a)*d,p=(o2-r.y)*d,m=i2/2*d,h=a2/2*d;t.kam.matrix.set(-o,0,-a,c,0,1,0,r.y,a,0,-o,l,0,0,0,1),t.kam.matrixWorldNeedsUpdate=!0,t.kam.updateMatrixWorld(!0),t.kam.projectionMatrix.makePerspective(f-m,f+m,p+h,p-h,u,30),t.kam.projectionMatrixInverse.copy(t.kam.projectionMatrix).invert(),t.y.matrix.set(-o,0,-a,n+a*.004,0,1,0,o2,a,0,-o,i+o*.004,0,0,0,1),t.y.matrixWorldNeedsUpdate=!0,e.setRenderTarget(t.rt),e.clear(),e.render(this.v.scen,t.kam),e.render(this.v.rorligt,t.kam)}for(let[e,t]of s)e.visible=t;for(let e of this.glas)e.visible=!0;for(let e of this.vyer)e.y.visible=e.nr>=0;e.autoClear=l,e.setRenderTarget(c)}slapp(){for(let e of this.vyer)e.rt.dispose()}},f2=Object.assign({"../../../spel/skuggare/ambulans.gdshader":`shader_type spatial;
// Ambulansens lack: gult och blågrönt reflexmönster, fogar, vägsmuts och regndroppar, ritat i bilens egna koordinater (fronten mot +z).
// Reflexen lyser bara när ljuset kommer från samma håll som man tittar, som en ficklampa.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform vec3 gul : source_color = vec3(0.61, 0.53, 0.17);
uniform vec3 gron : source_color = vec3(0.03, 0.21, 0.20);
uniform float randig = 1.0; // 0 = enfärgad bil utan reflexrutor
uniform float text = 0.0; // 1 = hela ytan är blågrön reflexfolie (bokstäver)
varying vec3 p; varying vec3 n0; varying vec3 folie;
const vec4 SIDA[20] = { vec4(0.80, 0.44, 0.80, 2.12), vec4(0.80, 2.12, 1.20, 2.12), vec4(1.20, 2.12, 1.40, 2.00), vec4(1.40, 2.00, 1.86, 1.42), vec4(1.86, 1.42, 1.84, 0.82), vec4(1.84, 0.82, 1.42, 0.62), vec4(1.42, 0.62, 1.38, 0.44), vec4(-0.70, 0.44, -0.70, 2.16), vec4(-0.70, 2.16, 0.70, 2.16), vec4(0.70, 2.16, 0.70, 0.44), vec4(-1.42, 0.44, -1.42, 0.90), vec4(-2.62, 2.28, 0.70, 2.28), vec4(2.02, 1.30, 2.30, 1.15), vec4(2.30, 1.15, 2.60, 1.02), vec4(2.10, 0.98, 2.42, 0.80), vec4(2.42, 0.80, 2.52, 0.67), vec4(-2.62, 0.44, -2.62, 2.28), vec4(-1.95, 1.40, -2.25, 1.40), vec4(9.0, 9.0, 9.1, 9.0), vec4(9.0, 9.0, 9.1, 9.0) };
const vec4 BAK[6] = { vec4(0.0, 0.55, 0.0, 2.36), vec4(0.84, 0.55, 0.84, 2.20), vec4(0.84, 2.20, 0.76, 2.36), vec4(0.76, 2.36, 0.0, 2.36), vec4(0.0, 0.55, 0.84, 0.55), vec4(9.0, 9.0, 9.1, 9.0) };
void vertex() { p = VERTEX; n0 = NORMAL; }
vec3 fog(vec3 b, vec2 q, vec4 s) { vec2 d = s.zw - s.xy; vec2 r = q - s.xy - d * clamp(dot(q - s.xy, d) / dot(d, d), 0.0, 1.0); float l = length(r); return l < b.x ? vec3(l, r) : b; }
float vag(float x, float f) { return clamp((abs(fract(x * 0.5) - 0.5) - 0.25) * 2.0 / max(f, 1e-4), -1.0, 1.0); }
float slump(vec2 i) { return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); }
vec3 droppe(vec2 u, float s, float del) { vec2 g = u * s; vec2 i = floor(g); float h = slump(i); vec2 c = i + 0.5 + (vec2(slump(i + 7.3), slump(i + 3.1)) - 0.5) * 0.5; vec2 d = (g - c) / (0.12 + 0.20 * slump(i + 1.7)); float l = dot(d, d); float m = step(h, del) * smoothstep(1.0, 0.75, l); return vec3(d * m, m); }
void fragment() {
	vec3 n = normalize(n0); vec3 a = abs(n); bool sida = a.x > 0.62 && a.x > a.y; bool bak = n.z < -0.62; vec2 q = sida ? p.zy : (bak || a.z > a.y ? p.xy : p.xz); float px = max(length(fwidth(p)), 1e-4);
	vec3 c = gul; float refl = 0.55; // hela gula fältet är reflexfolie där rutorna sitter
	float rad = smoothstep(px, -px, abs(p.y - 1.13) - 0.15); float langs = bak ? p.x : p.z; bool band = (sida && p.z < 2.02) || bak;
	float ruta = 0.5 + 0.5 * vag((p.y - 0.98) / 0.15, px / 0.15) * vag((langs + 2.80) / (bak ? 0.1433 : 0.295), px / 0.22);
	float str = smoothstep(px, -px, abs(abs(p.y - 1.13) - 0.178) - 0.013);
	if (band && randig > 0.5) { c = mix(c, gron, ruta * rad); c = mix(c, vec3(0.50, 0.51, 0.50), str); refl = mix(refl * rad, 1.0, str); } else refl = 0.0;
	if (text > 0.5) { c = gron; refl = 1.0; }
	// Fogar: mörk spalt med en fasad kant som fångar ljuset
	vec3 nn = n; vec3 f = vec3(1.0, 0.0, 0.0);
	if (text < 0.5) { if (sida) { for (int i = 0; i < 18; i++) f = fog(f, p.zy, SIDA[i]); if (p.x > 0.0) f.x = min(f.x, abs(max(abs(p.z + 1.72), abs(p.y - 1.48)) - 0.075) < f.x ? abs(max(abs(p.z + 1.72), abs(p.y - 1.48)) - 0.075) : f.x); }
		else if (bak) { for (int i = 0; i < 5; i++) f = fog(f, vec2(abs(p.x), p.y), BAK[i]); } else if (n.z > 0.35 && p.y < 1.02) f = vec3(abs(p.y - 0.935 - 0.10 * p.x * p.x), 0.0, sign(p.y - 0.935)); }
	float spalt = smoothstep(max(0.0042, px), max(0.0022, px * 0.3), f.x) * min(1.0, 0.0062 / px); float kant = smoothstep(0.013, 0.004, f.x) * (1.0 - spalt); vec2 kd = f.yz / max(f.x, 1e-4); if (sida) nn = normalize(nn - vec3(0.0, kd.y, kd.x) * kant * 0.45); else if (bak) nn = normalize(nn - vec3(kd.x * sign(p.x), kd.y, 0.0) * kant * 0.45);
	c *= 1.0 - 0.93 * spalt;
	float torp = text > 0.5 ? 0.0 : smoothstep(px, -px, abs(p.z - 2.045 - 0.030 * (1.0 - p.x * p.x * 1.5)) - 0.050) * step(abs(p.x), 0.80) * step(0.35, n.y); c = mix(c, vec3(0.020) * (0.6 + 0.8 * step(0.45, fract(p.x * 42.0))), torp); // svart plast med galler mellan huven och vindrutan
	// Vägsmuts: längs trösklarna, runt och bakom hjulen, och hela bakdelen
	float b1 = texture(brus, q * 0.55 + 0.1).r; float b2 = texture(brus, vec2(q.x * 2.6, q.y * 0.22)).r; float b3 = texture(brus, q * 4.0).r; float hj = 0.0; for (int i = 0; i < 2; i++) { vec2 d = p.zy - vec2(i == 0 ? -1.95 : 1.94, 0.36); hj = max(hj, max(smoothstep(0.72, 0.44, length(d)), smoothstep(0.95, 0.30, length(d * vec2(d.x < 0.0 ? 0.55 : 1.4, 1.25))) * 0.8)); }
	float sm = smoothstep(1.02, 0.36, p.y + (b1 - 0.5) * 0.24 + (b3 - 0.5) * 0.20); sm = max(sm * sm, sida ? hj * (0.55 + b1 * 0.35) : 0.0); if (bak) sm = max(sm, smoothstep(1.9, 0.5, p.y + (b1 - 0.5) * 0.8) * 0.62); sm = max(sm, smoothstep(0.52, 0.78, b2) * (1.0 - a.y) * 0.30 + smoothstep(0.55, 0.75, b1) * a.y * 0.25); sm = clamp(sm * (0.60 + b3 * 0.62), 0.0, 0.80); sm = max(sm, kant * 0.25);
	c = mix(c, vec3(0.040, 0.035, 0.029) * (0.7 + b3 * 0.7), sm); refl *= (1.0 - sm) * (1.0 - spalt);
	// Regn: droppar på plåten och rännilar nedför sidorna
	float nara = smoothstep(0.016, 0.005, px); vec2 uq = a.y > 0.62 ? p.xz : (sida ? p.zy : p.xy); vec3 d = vec3(0.0);
	if (nara > 0.0) { d = droppe(uq, 34.0, 0.40); vec3 e = droppe(uq + 0.37, 88.0, 0.55); d = d.z > e.z ? d : e; if (a.y < 0.62) { float k = floor(uq.x * 24.0); float x = fract(uq.x * 24.0) - 0.5 + (texture(brus, vec2(k * 0.13, uq.y * 0.4)).r - 0.5) * 0.7; float r = step(slump(vec2(k, 5.0)), 0.30) * smoothstep(0.09, 0.05, abs(x)) * smoothstep(0.3, 0.5, texture(brus, vec2(k * 0.37, uq.y * 0.35)).r); d = mix(d, vec3(x * 9.0, 0.0, 1.0), r); } d *= nara; }
	vec3 dv = a.y > 0.62 ? vec3(d.x, 0.0, d.y) : (sida ? vec3(0.0, d.y, d.x) : vec3(d.x, d.y, 0.0)); nn = normalize(nn + dv * 0.62);
	NORMAL = normalize((VIEW_MATRIX * MODEL_MATRIX * vec4(nn, 0.0)).xyz); ALBEDO = c * (1.0 - 0.12 * d.z); ROUGHNESS = mix(mix(0.20, 0.62, sm), 0.04, d.z); SPECULAR = mix(0.55, 0.35, sm); CLEARCOAT = 0.85 * (1.0 - sm) * (1.0 - torp); CLEARCOAT_ROUGHNESS = 0.05; AO = 1.0 - spalt * 0.9;
	folie = mix(c * 1.6, vec3(0.8), str * 0.5) * refl;
}
void light() { // vanligt ljus med en glans, plus folien som kastar tillbaka ljuset dit det kom ifrån
	float nl = clamp(dot(NORMAL, LIGHT), 0.0, 1.0); vec3 l = LIGHT_COLOR * ATTENUATION; DIFFUSE_LIGHT += l * nl / PI;
	vec3 h = normalize(LIGHT + VIEW); float nh = clamp(dot(NORMAL, h), 0.0, 1.0); float a2 = max(ROUGHNESS * ROUGHNESS, 0.012); a2 *= a2; float t = nh * nh * (a2 - 1.0) + 1.0; float fr = 0.045 + 0.955 * pow(1.0 - clamp(dot(VIEW, h), 0.0, 1.0), 5.0); float nv = clamp(dot(NORMAL, VIEW), 0.05, 1.0);
	SPECULAR_LIGHT += l * min(a2 / (PI * t * t), 60.0) * fr * nl / (4.0 * mix(nv, 1.0, 0.4)) * SPECULAR_AMOUNT;
	SPECULAR_LIGHT += folie * l * pow(clamp(dot(LIGHT, VIEW), 0.0, 1.0), 90.0) * smoothstep(0.05, 0.4, nv) * 1.6;
}
`,"../../../spel/skuggare/berg.gdshader":`shader_type spatial;
render_mode cull_disabled;
// Bergvalvet över plattformarna: sprutad betong målad i djupt blågrönt, med nivålinjer i silver som följer bergets form. Fukt tränger fram här och var.
uniform sampler2D farg : source_color, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D norm : hint_normal, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
varying vec3 p; varying vec3 n0;
void vertex() { p = VERTEX; n0 = NORMAL; }
void fragment() {
	vec3 n = normalize(n0); vec3 w = pow(abs(n), vec3(5.0)); w /= w.x + w.y + w.z; vec3 q = p * 0.42;
	vec3 nx = texture(norm, q.zy).xyz * 2.0 - 1.0, ny = texture(norm, q.xz).xyz * 2.0 - 1.0, nz = texture(norm, q.xy).xyz * 2.0 - 1.0; vec3 nn = normalize(n + (vec3(0.0, nx.y, nx.x) * w.x + vec3(ny.x, 0.0, ny.y) * w.y + vec3(nz.x, nz.y, 0.0) * w.z) * 0.9);
	float g = dot((texture(farg, q.zy) * w.x + texture(farg, q.xz) * w.y + texture(farg, q.xy) * w.z).rgb, vec3(0.3, 0.59, 0.11));
	float b = texture(brus, p.xz * 0.013).r * 0.82 + texture(brus, p.xz * 0.034 + 0.4).r * 0.18; float hojd = b * 13.0 + p.y * 0.30; float aa = max(fwidth(hojd) * 1.1, 0.004); float d = abs(fract(hojd) - 0.5); float bred = 0.026 + 0.040 * step(0.70, fract(floor(hojd) * 0.25)); float linje = smoothstep(bred + aa, bred, 0.5 - d) * (1.0 - smoothstep(0.20, 0.45, aa));
	float slit = smoothstep(0.35, 0.60, texture(brus, p.xz * 0.9 + p.y).r + (g - 0.3) * 0.6); linje *= mix(0.55, 1.0, slit);
	vec3 mal = mix(vec3(0.030, 0.115, 0.135), vec3(0.018, 0.055, 0.085), smoothstep(2.6, 4.9, p.y)) * (0.75 + g * 1.9); float fukt = smoothstep(0.58, 0.72, texture(brus, vec2(p.x * 0.09, p.z * 0.12)).r); mal *= 1.0 - 0.45 * fukt;
	ALBEDO = mix(mal, vec3(0.56, 0.58, 0.59) * (0.7 + g * 0.6), linje); METALLIC = linje * 0.55; ROUGHNESS = mix(mix(0.82, 0.30, fukt), 0.42, linje); SPECULAR = 0.45; if (!FRONT_FACING) nn = -nn; NORMAL = normalize((VIEW_MATRIX * MODEL_MATRIX * vec4(nn, 0.0)).xyz);
}
`,"../../../spel/skuggare/bilglas.gdshader":`shader_type spatial;
render_mode blend_mix, cull_back, shadows_disabled;
// Bilrutor och lyktglas: genomskinligt rakt framifrån, speglar himlen från sidan, droppar och rännilar av regn.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform vec3 ton : source_color = vec3(0.015, 0.020, 0.020);
uniform float tat = 0.20;
uniform float himmel = 1.0;
varying vec3 p; varying vec3 n0;
void vertex() { p = VERTEX; n0 = NORMAL; }
float slump(vec2 i) { return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); }
vec3 droppe(vec2 u, float s, float del) { vec2 g = u * s; vec2 i = floor(g); vec2 c = i + 0.5 + (vec2(slump(i + 7.3), slump(i + 3.1)) - 0.5) * 0.5; vec2 d = (g - c) / (0.12 + 0.22 * slump(i + 1.7)); float m = step(slump(i), del) * smoothstep(1.0, 0.7, dot(d, d)); return vec3(d * m, m); }
void fragment() {
	vec3 n = normalize(n0); bool sida = abs(n.x) > 0.75; vec2 u = sida ? p.zy : p.xy; float px = max(length(fwidth(p)), 1e-4); float nara = smoothstep(0.012, 0.003, px); vec3 d = droppe(u, 40.0, 0.45); vec3 e = droppe(u + 0.37, 95.0, 0.6); d = d.z > e.z ? d : e;
	float k = floor(u.x * 20.0); float x = fract(u.x * 20.0) - 0.5 + (texture(brus, vec2(k * 0.13, u.y * 0.4)).r - 0.5) * 0.7; float r = step(slump(vec2(k, 5.0)), 0.28) * smoothstep(0.10, 0.05, abs(x)) * smoothstep(0.3, 0.5, texture(brus, vec2(k * 0.37, u.y * 0.35)).r); d = mix(d, vec3(x * 8.0, 0.0, 1.0), r) * nara;
	vec3 nn = normalize(n + (sida ? vec3(0.0, d.y, d.x) : vec3(d.x, d.y, 0.0)) * 0.6); NORMAL = normalize((VIEW_MATRIX * MODEL_MATRIX * vec4(nn, 0.0)).xyz);
	float fr = 0.04 + 0.96 * pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 5.0); vec3 rw = (INV_VIEW_MATRIX * vec4(reflect(-VIEW, NORMAL), 0.0)).xyz; float upp = smoothstep(-0.05, 0.55, rw.y); float moln = texture(brus, rw.xz / (abs(rw.y) + 0.4) * 0.10).r;
	float film = texture(brus, u * 0.8).r * 0.06; ALBEDO = ton + film * 0.3; ROUGHNESS = 0.05; SPECULAR = 0.5; ALPHA = clamp(tat + fr * 0.65 + d.z * 0.12 + film, 0.0, 0.96); EMISSION = vec3(0.075, 0.072, 0.080) * himmel * (fr * 2.6 + 0.03) * mix(0.25, 1.0, upp) * (0.4 + moln * 1.2);
}
`,"../../../spel/skuggare/billack.gdshader":`shader_type spatial;
// Billack: färg per bil, flingor och klarlack, vägdamm och saltstänk nertill, en antydan av smältande snö på taket.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform float rand = 0.0; // bussen: ljus undre halva och gul övre
uniform float smuts = 0.75;
uniform vec3 lack : source_color = vec3(0.30, 0.31, 0.32);
varying vec3 p; varying vec3 n0;
void vertex() { p = VERTEX; n0 = NORMAL; }
void fragment() {
	vec3 n = abs(normalize(n0)); vec2 u = n.x > 0.6 ? p.zy : (n.z > 0.6 ? p.xy : p.xz); vec3 c = lack; float plast = rand > 0.5 ? 0.0 : smoothstep(0.375, 0.370, p.y); if (rand > 0.5) { c = mix(vec3(0.58, 0.30, 0.012), vec3(0.60, 0.60, 0.57), smoothstep(0.0, 0.01, p.y - 1.16 - 0.35 * sin(p.z * 0.35)) * step(p.y, 2.95) * 0.0); c *= p.y < 0.62 ? 0.35 : 1.0; }
	float px = length(fwidth(p)); float fl = texture(brus, u * 46.0).r; c *= 1.0 + 0.16 * (fl - 0.5) * (1.0 - smoothstep(0.002, 0.01, px)); float d = texture(brus, u * vec2(0.7, 0.35)).r * 0.6 + texture(brus, u * vec2(3.0, 0.9) + 0.4).r * 0.4; float salt = smoothstep(0.80, 0.10, p.y + (d - 0.5) * 0.40) * smuts * step(n.y, 0.8); float damm = 0.05 * smuts; c = mix(c, vec3(0.022, 0.023, 0.024), plast);
	c = mix(c, vec3(0.20, 0.19, 0.175), clamp(salt * 0.62 + damm, 0.0, 0.75)); ALBEDO = c; float s = clamp(salt + damm + plast * 0.6, 0.0, 1.0); ROUGHNESS = mix(0.36, 0.85, s); METALLIC = mix(0.25, 0.0, s) * (1.0 - rand); SPECULAR = 0.5; CLEARCOAT = 0.9 * (1.0 - s); CLEARCOAT_ROUGHNESS = 0.06;
}
`,"../../../spel/skuggare/datorskarm.gdshader":`shader_type spatial;
// Datorskärm med ett journalprogram i dämpade färger: rader av små ord, en list upptill och en kolumn till vänster. Ritas ur modellens egna mått.
render_mode unshaded, cull_disabled;
varying vec3 p;
void vertex() { p = VERTEX; }
float h(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
void fragment() {
	vec2 u = vec2(p.x + p.z * 0.3, p.y) / 0.011; vec2 r = floor(vec2(u.x / 7.0, u.y)); float ord = step(h(r), 0.62) * step(fract(u.x / 7.0), 0.35 + h(r + 3.0) * 0.6) * step(0.35, fract(u.y)) * step(h(vec2(3.0, r.y)), 0.75); float nara = 1.0 - smoothstep(0.3, 0.9, fwidth(u.y));
	vec3 c = vec3(0.50, 0.60, 0.66) * mix(1.0, mix(0.86, 1.0 - ord * 0.75, nara), 1.0); c = mix(c, vec3(0.16, 0.30, 0.42), step(h(vec2(floor(u.y / 9.0), 1.0)), 0.16)); ALBEDO = c * 0.85;
}
`,"../../../spel/skuggare/faner.gdshader":`shader_type spatial;
// Klarlackad björk och bok: ådring som följer skivans längd.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform vec3 ljus : source_color = vec3(0.68, 0.57, 0.43);
uniform vec3 mork : source_color = vec3(0.60, 0.48, 0.34);
uniform float langs = 0.0; // 0 = stående ådring, 1 = liggande
varying vec3 p; varying vec3 n0;
void vertex() { p = VERTEX; n0 = NORMAL; }
void fragment() {
	vec3 n = abs(n0); float sida = n.x > 0.6 ? p.z : p.x; vec2 u = langs > 0.5 ? vec2(p.y + (n.y > 0.6 ? sida : 0.0), p.x + p.z) : vec2(sida, n.y > 0.6 ? p.z * 6.0 : p.y);
	float bol = texture(brus, u * vec2(0.9, 0.10) + 0.13).r; float a = texture(brus, vec2(u.x * 5.0 + bol * 0.9, u.y * 0.16)).r * 0.6 + texture(brus, vec2(u.x * 19.0 + bol * 1.5, u.y * 0.5)).r * 0.4; float slit = texture(brus, u * 0.7 + 0.4).r;
	vec3 c = mix(mork, ljus, smoothstep(0.30, 0.66, a)) * (0.90 + slit * 0.2); ALBEDO = c; ROUGHNESS = 0.36 + a * 0.14; SPECULAR = 0.45;
}
`,"../../../spel/skuggare/galler.gdshader":`shader_type spatial;
render_mode cull_disabled;
// Gallerdurk och flätverksstängsel. Hålen klipps ut skarpt nära och prickas bort längre bort, så att inget behöver ritas genomskinligt.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform int typ = 0; // 0 gallerdurk, 1 flätverk, 2 svetsat nät
uniform vec3 ton : source_color = vec3(0.4);
varying vec3 p; varying vec3 n0;
void vertex() { p = VERTEX; n0 = NORMAL; }
float stang(float x, float d, float r, float w) { float k = abs(fract(x / d + 0.5) - 0.5) * d; float s = max(w, 1e-4); return clamp((r - k) / s + 0.5, 0.0, 1.0) * step(s, d) + min(1.0, 2.0 * r / d) * step(d, s); }
void fragment() {
	float t; vec3 c = ton; float ru = 0.45; float ig = fract(52.9829189 * fract(dot(floor(FRAGCOORD.xy), vec2(0.06711056, 0.00583715))));
	if (typ == 0) { vec2 u = p.xz; vec2 w = fwidth(u); float a = stang(u.x, 0.034, 0.0032, w.x), b = stang(u.y, 0.100, 0.0045, w.y); t = max(a, b); float m = length(VERTEX); vec3 vd = normalize(VIEW); float sned = 1.0 - abs(dot(vd, normalize(cross(dFdx(VERTEX), dFdy(VERTEX))))); t = clamp(max(t, smoothstep(0.55, 0.97, sned)), 0.0, 1.0); c *= 0.75 + 0.5 * texture(brus, u * 0.9).r; c *= mix(0.8, 1.0, a); }
	else if (typ == 2) { float u = (abs(n0.x) > abs(n0.z) ? p.z : p.x); vec2 w = fwidth(vec2(u, p.y)); t = max(stang(u, 0.050, 0.0021, w.x), stang(p.y, 0.050, 0.0021, w.y)); c *= 0.8 + 0.4 * texture(brus, vec2(u, p.y) * 0.5).r; }
	else { float u = (abs(n0.x) > abs(n0.z) ? p.z : p.x); float a = u + p.y, b = u - p.y; float w = max(fwidth(a), fwidth(b)); t = max(stang(a, 0.085, 0.0024, w), stang(b, 0.085, 0.0024, w)); c *= 0.8 + 0.4 * texture(brus, vec2(u, p.y) * 0.5).r; }
	if (t < 0.02 + 0.96 * ig) discard;
	ALBEDO = c; ROUGHNESS = ru; METALLIC = 0.55; SPECULAR = 0.5;
}
`,"../../../spel/skuggare/galleriabild.gdshader":`shader_type spatial;
// Allt som har bild i gallerian: kassor, arkadspel, övervakningsväggen, reaskyltar, filmaffischer, ljusskyltar och biodukarna. Påhittat rakt igenom, inga märken.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform int typ = 0;
uniform float pa = 1.0; // 0 = strömmen är borta
varying vec3 p; varying vec3 n0;
void vertex() { p = VERTEX; n0 = NORMAL; }
float h(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
float str(vec2 u, vec2 a, vec2 b, float r) { vec2 q = u - a, d = b - a; float t = clamp(dot(q, d) / dot(d, d), 0.0, 1.0); float e = length(q - d * t), w = fwidth(e) + 1e-5; return smoothstep(r + w, r - w, e); }
float prick(vec2 u, vec2 c, float r) { float e = length(u - c), w = fwidth(e) + 1e-5; return smoothstep(r + w, r - w, e); }
float ruta(vec2 u, vec2 c, vec2 b) { vec2 d = abs(u - c) - b; float e = max(d.x, d.y), w = fwidth(e) + 1e-5; return smoothstep(w, -w, e); }
vec3 kam(vec2 u, float s) { // en övervakningskamera: golv, väggar, en rulltrappa eller hyllor
	float g = smoothstep(0.05, -0.05, u.y + 0.1 + 0.3 * (h(vec2(s, 1.0)) - 0.5) * u.x); float dj = 1.0 / max(0.16 - u.y, 0.05); float l = mix(0.18 + 0.10 * step(0.5, fract(u.x * 2.0 + s)), 0.24 + 0.10 * step(0.5, fract(u.x * dj * 0.8 + s * 0.3)), g); for (int i = 0; i < 4; i++) { vec2 c = vec2(h(vec2(s, float(i))) * 1.6 - 0.8, -0.1 - 0.5 * h(vec2(s, float(i) + 9.0))); l = mix(l, 0.05 + 0.3 * h(vec2(s, float(i) + 3.0)), ruta(u, c, vec2(0.10 + 0.14 * h(c), 0.12 + 0.12 * h(c + 1.0)))); } l += 0.7 * prick(u, vec2(-0.3 + 0.5 * h(vec2(s, 4.0)), 0.62), 0.10); l += 0.06 * (h(floor(u * 80.0) + floor(TIME * 10.0)) - 0.5); l *= 0.88 + 0.12 * step(0.5, fract(u.y * 36.0)); l += 0.5 * ruta(u, vec2(-0.72, 0.84), vec2(0.18, 0.035)); return vec3(0.72, 0.90, 0.95) * l; }
void fragment() {
	vec3 c = vec3(0.012); vec3 e = vec3(0.0); float ru = 0.25; vec2 u;
	if (typ == 0) { u = vec2(fract((p.x + 10.0) * 2.6), fract(p.y * 4.0)); e = vec3(0.04, 0.09, 0.12); e += vec3(0.75, 0.78, 0.75) * ruta(u, vec2(0.32, 0.5), vec2(0.24, 0.36)) * (0.5 + 0.5 * step(0.35, fract(u.y * 8.0))); e += vec3(0.08, 0.55, 0.25) * ruta(u, vec2(0.78, 0.30), vec2(0.12, 0.12)) + vec3(0.12, 0.32, 0.62) * ruta(u, vec2(0.78, 0.68), vec2(0.12, 0.12)); e *= 1.1; }
	else if (typ <= 3) { // arkadspel: rymd, bilar, labyrint
		u = vec2(p.x / 0.31, (p.y - 1.28) / 0.21); float t = TIME; if (typ == 1) { vec2 g = u * vec2(9.0, 7.0) + vec2(sin(t * 0.7) * 1.2, 0.0); vec2 id = floor(g); float m = step(0.0, u.y) * step(length(fract(g) - 0.5), 0.33) * step(0.25, h(id)); e += mix(vec3(0.2, 1.0, 0.4), vec3(1.0, 0.3, 0.6), h(id + 1.0)) * m; e += vec3(0.4, 0.8, 1.0) * ruta(u, vec2(sin(t * 1.3) * 0.6, -0.8), vec2(0.10, 0.05)); e += vec3(1.0) * ruta(u, vec2(sin(t * 1.3) * 0.6, fract(t * 1.4) * 1.6 - 0.8), vec2(0.010, 0.05)); e += vec3(0.4) * step(0.997, h(floor(u * 60.0))); }
		else if (typ == 2) { float hz = u.y - 0.2; float dj = 1.0 / max(-hz, 0.02); float vx = u.x - sin(dj * 0.4 + t) * 0.12; float vag = step(abs(vx) * dj, 0.9); e = hz > 0.0 ? mix(vec3(1.0, 0.35, 0.15), vec3(0.10, 0.08, 0.4), clamp(hz * 1.2, 0.0, 1.0)) : mix(mix(vec3(0.05, 0.4, 0.12), vec3(0.08, 0.55, 0.16), step(0.5, fract(dj * 0.6 + t * 3.0))), vec3(0.22), vag); e += vec3(0.9) * step(abs(vx) * dj, 0.04) * step(0.5, fract(dj * 0.5 + t * 3.0)) * step(hz, 0.0); e = mix(e, vec3(0.9, 0.05, 0.05), ruta(u, vec2(sin(t * 0.9) * 0.3, -0.72), vec2(0.14, 0.09))); }
		else { vec2 g = u * 6.0; vec2 id = floor(g); vec2 f = fract(g); float v = step(0.5, h(id)); float m = v > 0.5 ? step(abs(f.x - 0.5), 0.09) : step(abs(f.y - 0.5), 0.09); e += vec3(0.12, 0.25, 1.0) * m; e += vec3(1.0, 0.85, 0.3) * step(length(f - vec2(0.2)), 0.10) * 0.8; e += vec3(1.0, 0.9, 0.0) * prick(u, vec2(sin(t) * 0.6, floor(sin(t * 0.31) * 3.0) / 3.0), 0.10); } e *= 1.6 * (0.8 + 0.2 * step(0.4, fract(u.y * 40.0))) * step(max(abs(u.x), abs(u.y)), 0.98); }
	else if (typ == 4) { u = vec2(p.x, p.y); float r = fract(u.x * 1.4 + u.y * 1.1 + 0.05 * sin(u.x * 30.0)); vec3 a = r < 0.33 ? vec3(0.9, 0.10, 0.25) : (r < 0.66 ? vec3(0.95, 0.55, 0.05) : vec3(0.10, 0.45, 0.95)); e = a * (0.55 + 0.45 * step(0.15, abs(fract(u.x * 7.0) - 0.5))) * 1.5; }
	else if (typ == 5) { u = p.xz / vec2(0.29, 0.65); c = mix(vec3(0.05, 0.10, 0.30), vec3(0.35, 0.05, 0.20), smoothstep(-0.8, 0.8, u.y + sin(u.x * 4.0) * 0.2)); for (int i = 0; i < 9; i++) { vec2 q = vec2(h(vec2(float(i), 1.0)), h(vec2(float(i), 2.0))) * 1.6 - 0.8; e += vec3(1.0, 0.8, 0.3) * prick(u * vec2(0.45, 1.0), q * vec2(0.45, 1.0), 0.05) * step(0.4, h(vec2(float(i), floor(TIME * 3.0)))); } c = mix(c, vec3(0.6), str(u, vec2(-0.4, 0.75), vec2(-0.1, 0.85), 0.03) + str(u, vec2(0.4, 0.75), vec2(0.1, 0.85), 0.03)); }
	else if (typ == 6) { u = p.xz; c = vec3(0.72, 0.76, 0.80); c = mix(c, vec3(0.6, 0.06, 0.05), step(abs(u.x), 0.012) + step(abs(length(u) - 0.18), 0.008)); c = mix(c, vec3(0.06, 0.12, 0.45), step(abs(abs(u.x) - 0.55), 0.010)); vec2 g = fract(u / 0.03) - 0.5; c *= 1.0 - 0.4 * step(length(g), 0.12); ru = 0.12; }
	else if (typ == 7 || typ == 8) { vec2 g = vec2((p.x + 2.04) / 1.02, (p.y - 0.34) / 0.685); vec2 id = floor(g); u = (fract(g) - 0.5) * 2.04; e = kam(u, id.x * 3.1 + id.y * 7.7 + float(typ)) * 1.15; }
	else if (typ == 9) { vec2 g = vec2((p.x + 2.04) / 1.02, (p.y - 0.34) / 0.685); vec2 id = floor(g); u = (fract(g) - 0.5) * 2.04; e = vec3(0.006, 0.020, 0.030); float r = 0.0; for (int i = 0; i < 7; i++) { vec2 q = vec2(h(id + vec2(float(i), 1.0)), h(id + vec2(float(i), 2.0))) * 1.4 - 0.7; vec2 b = vec2(0.14 + 0.16 * h(q), 0.12 + 0.16 * h(q + 2.0)); r = max(r, ruta(u, q, b) - ruta(u, q, b - 0.018)); } e += vec3(0.15, 0.62, 0.72) * r; float bl = step(0.5, fract(TIME * 0.7)); e += vec3(1.0, 0.18, 0.08) * prick(u, vec2(0.25, -0.2), 0.055) * bl + vec3(0.2, 1.0, 0.45) * (prick(u, vec2(-0.5, 0.4), 0.035) + prick(u, vec2(0.6, 0.5), 0.035) + prick(u, vec2(-0.2, -0.6), 0.035)); }
	else if (typ == 10) { // reaskylt: röd botten, vitt fält, procenttecken
		u = vec2(p.x * sign(n0.z), p.y - 1.05); c = vec3(0.56, 0.030, 0.028); c = mix(c, vec3(0.66), ruta(u, vec2(0.0, -0.36), vec2(0.20, 0.035)) + ruta(u, vec2(0.0, -0.27), vec2(0.14, 0.018))); vec2 q = u - vec2(0.0, 0.10); float t = str(q, vec2(-0.11, -0.17), vec2(0.11, 0.17), 0.022); t = max(t, prick(q, vec2(-0.11, 0.10), 0.075) - prick(q, vec2(-0.11, 0.10), 0.036)); t = max(t, prick(q, vec2(0.11, -0.10), 0.075) - prick(q, vec2(0.11, -0.10), 0.036)); c = mix(c, vec3(0.70), t); ru = 0.4; }
	else if (typ == 11) { // filmaffischer, en var tredje halvmeter längs väggen
		bool sx = abs(n0.x) > 0.6; u = vec2(sx ? p.z : p.x, p.y - 9.2 - 1.55); float i = floor(u.x / 1.6); vec2 v = vec2(fract(u.x / 1.6) - 0.5, u.y); vec3 a = 0.5 + 0.5 * cos(TAU * (h(vec2(i, 1.0)) + vec3(0.0, 0.30, 0.55))), b = 0.5 + 0.5 * cos(TAU * (h(vec2(i, 2.0)) + vec3(0.1, 0.2, 0.45))); a = a * 0.10 + 0.01; b = b * 0.5 + 0.1; c = mix(a, b, smoothstep(-0.2, 0.8, v.y + 0.1 * texture(brus, v * 0.5 + i * 0.2).r)); float k = floor(h(vec2(i, 5.0)) * 3.0); if (k < 1.0) { c = mix(c, vec3(0.01), prick(v, vec2(0.0, 0.10), 0.11) + ruta(v, vec2(0.0, -0.22), vec2(0.17 - 0.1 * (v.y + 0.22), 0.22))); } else if (k < 2.0) { c = mix(c, b * 1.6 + 0.1, prick(v, vec2(0.1, 0.22), 0.16)); float by = 0.05 + 0.18 * h(vec2(floor(v.x * 14.0), i)); c = mix(c, vec3(0.012), step(v.y + 0.35, by)); } else { c = mix(c, vec3(0.01), smoothstep(0.02, 0.0, v.y + 0.05 - 0.25 * abs(fract(v.x * 2.0 + 0.3) - 0.5) - 0.1 * v.x)); } c = mix(c, vec3(0.75, 0.70, 0.60), ruta(v, vec2(0.0, -0.44), vec2(0.24, 0.028)) + 0.6 * ruta(v, vec2(0.0, -0.52), vec2(0.16, 0.010))); e = c * 1.1; }
	else if (typ == 12) { // biodukarna: reklamen som rullar medan salongen väntar, mjuka färgfält
		float s = sign(n0.x) * 0.0 + step(0.0, p.z); float t = TIME * 0.05 + s * 0.4; vec2 q = vec2(p.z * 0.16, p.y * 0.2); vec3 a = 0.5 + 0.5 * cos(TAU * (floor(t * 3.0) * 0.17 + s * 0.3 + vec3(0.55, 0.68, 0.80))); float n = texture(brus, q * 0.35 + vec2(t, 0.0)).r; e = a * smoothstep(0.30, 0.75, n) * 0.55 + vec3(0.03, 0.035, 0.045); c = vec3(0.6); ru = 0.9; }
	else if (typ == 13) { u = vec2(p.z - 0.1, p.y - 0.95); e = vec3(0.01, 0.03, 0.04) + vec3(0.2, 0.9, 0.5) * step(0.5, fract(u.y * 26.0)) * step(0.4, h(floor(vec2(u.x * 40.0, u.y * 26.0)))) * 0.7; }
	else if (typ == 14) { // ljuslådor med reklam i gallerian: lugna färgfält med en form
		bool sx = abs(n0.x) > 0.6; float lg = sx ? p.z : p.x; float i = floor(lg / 1.9 + 0.5) + floor(p.y / 4.6) * 3.0; u = vec2((fract(lg / 1.9 + 0.5) - 0.5) * 1.9 * (sx ? sign(n0.x) : sign(n0.z)), fract(p.y / 4.6) * 4.6 - 1.5); float m = mod(i + 12.0, 4.0);
		if (m < 1.0) { c = mix(vec3(0.05, 0.10, 0.22), vec3(0.62, 0.30, 0.10), smoothstep(-0.5, 0.7, -u.y)); c = mix(c, vec3(0.95, 0.72, 0.36), prick(u, vec2(0.10, 0.10), 0.21)); c = mix(c, vec3(0.03, 0.07, 0.12), smoothstep(0.004, -0.004, u.y + 0.16 - 0.06 * sin(u.x * 7.0))); c = mix(c, vec3(0.02, 0.04, 0.08), smoothstep(0.004, -0.004, u.y + 0.34 - 0.05 * sin(u.x * 5.0 + 2.0))); }
		else if (m < 2.0) { c = vec3(0.55, 0.07, 0.05); c = mix(c, vec3(0.82, 0.78, 0.70), ruta(u, vec2(0.0, 0.16), vec2(0.27, 0.27))); c = mix(c, vec3(0.05, 0.05, 0.06), max(str(u, vec2(-0.14, 0.02), vec2(0.0, 0.31), 0.035), str(u, vec2(0.0, 0.31), vec2(0.14, 0.02), 0.035))); }
		else if (m < 3.0) { c = vec3(0.06, 0.24, 0.20); for (int k = 0; k < 4; k++) c = mix(c, mix(vec3(0.10, 0.36, 0.28), vec3(0.72, 0.68, 0.46), float(k) / 3.0), prick(u, vec2(0.0, -0.05), 0.34 - 0.085 * float(k))); }
		else { c = vec3(0.70, 0.66, 0.58); float d = fract((u.x + u.y) * 2.6); c = mix(c, vec3(0.08, 0.16, 0.34), step(0.5, d) * step(u.y, 0.12)); c = mix(c, vec3(0.80, 0.38, 0.10), prick(u, vec2(-0.12, 0.34), 0.13)); }
		for (int k = 0; k < 3; k++) c = mix(c, vec3(0.90), ruta(u, vec2(-0.06 * float(k), -0.48 - 0.07 * float(k)), vec2(0.24 - 0.06 * float(k), 0.016))); e = c * 1.05; }
	else { u = p.xz; c = vec3(0.5); }
	ALBEDO = c; EMISSION = e * (typ == 11 || typ == 14 ? pa : pa); ROUGHNESS = ru; SPECULAR = 0.5;
}
`,"../../../spel/skuggare/gallerigolv.gdshader":`shader_type spatial;
// Golven i gallerian: 0 slipad granit i stora plattor, 1 ekparkett, 2 spelhallens matta, 3 biografens matta, 4 sportbutikens golv med linjer, 5 små klinkerplattor.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform int typ = 0;
uniform vec3 ton : source_color = vec3(0.5);
uniform vec3 ton2 : source_color = vec3(0.3);
uniform float vat = 0.0; // snösmält innanför entrén
varying vec3 p;
void vertex() { p = VERTEX; }
float h(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
vec2 h2(vec2 q) { return vec2(h(q), h(q + 17.3)); }
vec2 korn(vec2 g) { vec2 i = floor(g), f = fract(g); float d = 9.0; vec2 id = vec2(0.0); for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) { vec2 n = vec2(float(a), float(b)); float e = length(n + h2(i + n) - f); if (e < d) { d = e; id = i + n; } } return vec2(d, h(id + 3.0)); }
float fog(vec2 u, float b, float px) { vec2 r = 0.5 - abs(fract(u) - 0.5); return smoothstep(b + px, b, min(r.x, r.y)); }
void fragment() {
	vec2 u = p.xz; float px = length(fwidth(u)); float nara = 1.0 - smoothstep(0.003, 0.016, px); float n1 = texture(brus, u * 0.06).r, n2 = texture(brus, u * 0.55 + 0.3).r, n3 = texture(brus, u * 3.1 + 0.7).r; vec3 c = ton; float ru = 0.3; float sp = 0.5; float me = 0.0;
	if (typ == 0) { // granit: ljusa plattor och mörka band som ramar in öppningen
		vec2 g = u / 0.8; vec2 id = floor(g); bool band = abs(max(abs(u.x) - 8.0, abs(u.y - 0.8) - 7.2)) < 0.4 || (abs(u.x) < 0.4 && u.y > 8.0) || (u.y > 10.4 && abs(abs(u.x) - 5.2) < 0.4); vec3 b = band ? ton2 : ton; vec2 k = korn(u * 150.0), k2 = korn(u * 62.0 + 9.0); vec3 s = b * (k.y < 0.30 ? 0.55 : (k.y > 0.80 ? 1.45 : 1.0)); s = mix(s, b * vec3(0.42, 0.40, 0.40), smoothstep(0.40, 0.30, k2.x) * step(k2.y, 0.35)); c = mix(b * 0.98, s, nara * 0.85); c *= 0.90 + 0.16 * h(id); c *= 0.94 + 0.12 * n1;
		float f = fog(g, 0.0026, px / 0.8); c = mix(c, vec3(0.15, 0.145, 0.14), f * 0.85); float slit = smoothstep(0.45, 0.7, n1 * 0.6 + n2 * 0.4); ru = mix(0.13, 0.30, slit) + f * 0.4 + 0.05 * h(id + 5.0); }
	else if (typ == 1) { // parkett: stavar i förband längs z, fasade kanter
		float w = 0.18; float k = floor(u.x / w); vec2 g = vec2(u.x / w, u.y / 1.9 + h(vec2(k, 1.0)) * 3.0); vec2 id = floor(g); float t = h(id); float a = texture(brus, vec2(u.x * 9.0 + t * 7.0 + (texture(brus, vec2(u.y * 0.06, t)).r - 0.5) * 0.35, u.y * 0.32 + t)).r; float por = texture(brus, vec2(u.x * 38.0 + t, u.y * 0.9)).r; c = mix(ton2, ton, smoothstep(0.28, 0.72, a * 0.7 + t * 0.3)); c *= 0.80 + 0.36 * t; c *= mix(1.0, 0.78, smoothstep(0.62, 0.72, por) * nara);
		vec2 r = (0.5 - abs(fract(g) - 0.5)) * vec2(w, 1.9); float f = smoothstep(0.0022 + px, 0.0016, min(r.x, r.y)); c = mix(c, ton2 * 0.25, f * 0.8); ru = 0.34 + 0.12 * a + 0.10 * n2 + f * 0.2; sp = 0.42; }
	else if (typ == 2) { // spelhallens matta: svart med färgade streck och ringar som lyser svagt
		vec2 g = u / 0.62; c = ton; for (int i = 0; i < 2; i++) { vec2 q = g + float(i) * vec2(0.47, 0.31); vec2 id = floor(q); vec2 f = fract(q) - 0.5 - (h2(id + float(i) * 9.0) - 0.5) * 0.4; float v = h(id + 4.0 + float(i)) * TAU; vec2 d = vec2(cos(v), sin(v)); float m; float t = h(id + 8.0 + float(i)); if (t < 0.5) { float l = clamp(dot(f, d), -0.22, 0.22); m = smoothstep(0.045, 0.035, length(f - d * (l) - vec2(-d.y, d.x) * sin(l * 30.0) * 0.05)); } else m = smoothstep(0.022, 0.014, abs(length(f) - 0.14)); float k = h(id + 12.0); vec3 fa = k < 0.3 ? vec3(0.02, 0.22, 0.42) : (k < 0.6 ? vec3(0.42, 0.035, 0.20) : (k < 0.85 ? vec3(0.45, 0.24, 0.02) : vec3(0.05, 0.32, 0.18))); c = mix(c, fa, m); } c *= 0.75 + 0.5 * mix(0.5, texture(brus, u * 40.0).r, nara); ru = 0.97; sp = 0.1; }
	else if (typ == 3) { // biografens matta: vinröd med trianglar
		vec2 g = u / 0.36; vec2 f = fract(g); vec2 id = floor(g); float t = h(id); float m = (t < 0.5 ? f.x + f.y : f.x + 1.0 - f.y) < 1.0 ? 1.0 : 0.0; c = mix(ton, ton2, m * step(0.35, h(id + 3.0))); c *= 0.72 + 0.56 * mix(0.5, texture(brus, u * 36.0).r, nara); c *= 0.8 + 0.35 * n1; ru = 0.98; sp = 0.1; }
	else if (typ == 4) { // sportgolv: gummiaktigt med linjer
		c = ton * (0.86 + 0.24 * n2) * (0.94 + 0.1 * mix(0.5, n3, nara)); float a = max(smoothstep(0.03 + px, 0.03, abs(abs(u.x - 16.5) - 4.6)) * step(abs(u.y - 5.0), 7.4), smoothstep(0.03 + px, 0.03, abs(abs(u.y - 5.0) - 7.4)) * step(abs(u.x - 16.5), 4.6)); a = max(a, smoothstep(0.03 + px, 0.03, abs(length(u - vec2(16.5, 5.0)) - 1.8))); a = max(a, smoothstep(0.03 + px, 0.03, abs(u.y - 5.0)) * step(abs(u.x - 16.5), 4.6)); c = mix(c, ton2, a * 0.85); ru = 0.40 + 0.2 * n2; sp = 0.4; }
	else { vec2 g = u / 0.2; vec2 id = floor(g); c = ton * (0.90 + 0.18 * h(id)) * (0.92 + 0.14 * n1); float f = fog(g, 0.010, px / 0.2); c = mix(c, ton2, f * 0.9 * (1.0 - smoothstep(0.03, 0.12, px) * 0.6)); ru = 0.26 + 0.18 * n2 + f * 0.4; }
	float bl = vat * smoothstep(0.44, 0.60, texture(brus, u * 0.23 + 0.11).r) * smoothstep(12.2, 17.0, u.y) * smoothstep(9.0, 6.5, abs(u.x)); ru = mix(ru, 0.06, bl); c *= 1.0 - 0.35 * bl; ALBEDO = c; ROUGHNESS = clamp(ru, 0.05, 1.0); SPECULAR = sp; METALLIC = me;
}
`,"../../../spel/skuggare/isyta.gdshader":`shader_type spatial;
// Isen: vit färg och linjer under ett blankt lager. Skridskospår repar ytan, mest framför målen och längs sargen. Allt utom linjernas mått är egna former.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap_anisotropic;
uniform float skott[2]; // reserv
varying vec3 v;
void vertex() { v = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
float lin(float x, float c, float b) { float d = abs(x - c) - b, w = fwidth(x) + 1e-4; return smoothstep(w, -w, d); }
float ring(vec2 p, vec2 c, float r, float b) { float d = abs(length(p - c) - r) - b, w = fwidth(p.x) + fwidth(p.y) + 1e-4; return smoothstep(w, -w, d); }
float skiva(vec2 p, vec2 c, float r) { float d = length(p - c) - r, w = fwidth(p.x) + fwidth(p.y) + 1e-4; return smoothstep(w, -w, d); }
float ruta(vec2 u, vec2 c, vec2 b) { vec2 d = abs(u - c) - b; float e = max(d.x, d.y), w = fwidth(u.x) + fwidth(u.y) + 1e-4; return smoothstep(w, -w, e); }
float repa(vec2 p, float a, float f, float s) { float c = cos(a), n = sin(a); vec2 q = vec2(c * p.x - n * p.y, n * p.x + c * p.y); q.y += 0.55 * (texture(brus, q * 0.018 + s).r - 0.5) * 6.0; float t = texture(brus, vec2(q.x * 0.012 + s, q.y * f)).r; float k = texture(brus, p * 0.045 + s * 1.7).r; return smoothstep(0.655, 0.70, t) * smoothstep(0.42, 0.62, k); }
void fragment() {
	vec2 p = v.xz; float a = texture(brus, p * 0.11).r, b = texture(brus, p * 0.9 + 0.3).r; vec3 c = vec3(0.66, 0.715, 0.75) * (0.94 + 0.10 * a);
	vec3 rod = vec3(0.50, 0.030, 0.035), bla = vec3(0.020, 0.090, 0.36); vec2 q = abs(p); float inne = 1.0;
	float r = lin(p.x, 0.0, 0.15) * (0.55 + 0.45 * step(0.35, fract(p.y * 1.2))); r = max(r, lin(q.x, 20.6, 0.025)); r = max(r, ring(vec2(q.x, q.y), vec2(14.2, 5.6), 3.6, 0.03)); r = max(r, skiva(q, vec2(14.2, 5.6), 0.30) * (1.0 - lin(q.x, 14.2, 0.05) * 0.0)); r = max(r, skiva(q, vec2(5.6, 5.6), 0.30));
	for (int i = 0; i < 2; i++) { float s = i == 0 ? -1.0 : 1.0; r = max(r, ruta(q, vec2(14.2 + s * 0.75, 5.6 + 0.45), vec2(0.34, 0.025)) + ruta(q, vec2(14.2 + s * 0.75, 5.6 - 0.45), vec2(0.34, 0.025)) + ruta(q, vec2(14.2 + s * 0.42, 5.6 + 0.70), vec2(0.025, 0.26)) + ruta(q, vec2(14.2 + s * 0.42, 5.6 - 0.70), vec2(0.025, 0.26))); }
	float bl = lin(q.x, 7.0, 0.15); bl = max(bl, ring(p, vec2(0.0), 3.6, 0.03)); bl = max(bl, skiva(p, vec2(0.0), 0.16));
	vec2 m = vec2(20.6 - q.x, p.y); float gar = step(0.0, m.x) * smoothstep(0.02, -0.02, length(m) - 1.8); c = mix(c, vec3(0.20, 0.45, 0.66), gar * 0.75); r = max(r, step(0.0, m.x) * ring(m, vec2(0.0), 1.8, 0.03));
	float vm = skiva(p, vec2(0.0), 2.55) * (1.0 - skiva(p, vec2(0.0), 2.35)); // klubbmärket i mitten: ett V i en ring, som ett dalgångssnitt med is i botten
	vec2 w = p; float ben = max(smoothstep(0.03, -0.03, abs(abs(w.x) - (1.35 - (w.y + 1.4) * 0.52)) - 0.27) * step(-1.45, w.y) * step(w.y, 1.35), 0.0); c = mix(c, vec3(0.018, 0.065, 0.20), max(vm, ben) * 0.85); c = mix(c, vec3(0.72, 0.26, 0.03), ruta(p, vec2(0.0, 1.62), vec2(0.62, 0.09)) * 0.85); bl *= 1.0 - max(vm, ben) * step(length(p), 2.6);
	c = mix(c, rod, clamp(r, 0.0, 1.0) * 0.86); c = mix(c, bla, clamp(bl, 0.0, 1.0) * 0.84);
	float sp = max(max(repa(p, 0.35, 0.62, 0.11), repa(p, 1.15, 0.55, 0.37)), max(repa(p, 2.05, 0.70, 0.63), repa(p, 2.75, 0.58, 0.83))); float fin = max(repa(p * 2.1, 0.9, 0.6, 0.2), repa(p * 2.3, 2.4, 0.6, 0.5)); float tat = 0.35 + 0.65 * smoothstep(7.0, 1.0, length(vec2(20.0 - q.x, p.y))) + 0.35 * smoothstep(9.6, 11.6, q.y); sp = clamp(sp * tat + 0.45 * fin * tat, 0.0, 1.0);
	float bort = smoothstep(26.0, 8.0, length(VERTEX)); c = mix(c, vec3(0.80, 0.85, 0.88), sp * 0.55); c = mix(c, vec3(0.80, 0.85, 0.88), 0.35 * smoothstep(0.50, 0.68, a) * tat);
	ALBEDO = c; ROUGHNESS = clamp(mix(0.10, 0.52, sp) + 0.10 * a + 0.05 * b, 0.05, 0.9); SPECULAR = 0.42; METALLIC = 0.0;
	vec3 n = vec3((texture(brus, p * 0.33 + 0.1).r - texture(brus, p * 0.33 + vec2(0.112, 0.1)).r) * 0.10, 1.0, (texture(brus, p * 0.33 + 0.1).r - texture(brus, p * 0.33 + vec2(0.1, 0.112)).r) * 0.10); n.xz += (vec2(b, a) - 0.5) * 0.10 * sp * bort; NORMAL = normalize((VIEW_MATRIX * vec4(normalize(n), 0.0)).xyz);
}
`,"../../../spel/skuggare/klippa.gdshader":`shader_type spatial;
// Bohuslänsk granit: slipade hällar i rosa och grått, sprickor, lavar, det svarta bandet vid vattenbrynet och ljung i skrevorna. Vertexfärg: r = skreva med jord
uniform sampler2D farg : source_color, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D norm : hint_normal, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D spricka : source_color, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D sprnorm : hint_normal, repeat_enable, filter_linear_mipmap_anisotropic;
uniform float sno = 0.0; // 1 = vinter: snö i skrevorna och på hyllorna, vått däremellan
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
varying vec3 p; varying vec3 n0; varying float jord;
void vertex() { p = VERTEX; n0 = NORMAL; jord = COLOR.r; }
vec3 tre(sampler2D t, vec3 q, vec3 w) { return texture(t, q.zy).rgb * w.x + texture(t, q.xz).rgb * w.y + texture(t, q.xy).rgb * w.z; }
vec3 lut(sampler2D t, vec3 q, vec3 w) { vec3 a = texture(t, q.zy).xyz * 2.0 - 1.0, b = texture(t, q.xz).xyz * 2.0 - 1.0, c = texture(t, q.xy).xyz * 2.0 - 1.0; return vec3(0.0, a.y, a.x) * w.x + vec3(b.x, 0.0, -b.y) * w.y + vec3(c.x, c.y, 0.0) * w.z; }
float b3(vec3 q, vec3 w) { return texture(brus, q.zy).r * w.x + texture(brus, q.xz).r * w.y + texture(brus, q.xy).r * w.z; }
void fragment() {
	vec3 n = normalize(n0); vec3 w = pow(abs(n), vec3(5.0)); w /= w.x + w.y + w.z; vec3 q = vec3(p.x, -p.y, p.z);
	float b1 = b3(q * 0.023, w), b2 = b3(q * 0.11 + 0.31, w), b4 = b3(q * 0.61 + 0.7, w), b5 = b3(q * 2.3, w);
	vec3 a = tre(farg, q * 0.55, w); float g = dot(a, vec3(0.33)); float s = dot(tre(spricka, q * 0.135, w), vec3(0.33)); float sp = smoothstep(0.13, 0.045, s);
	vec3 c = mix(vec3(0.315, 0.262, 0.236), vec3(0.300, 0.292, 0.285), smoothstep(0.35, 0.62, b2)) * mix(0.80, 1.10, b1) * (0.86 + clamp(g, 0.06, 0.32) * 0.95); // rosa och grå granit, fläckarna i fotot dämpade
	c = mix(c, c * vec3(0.55, 0.53, 0.52), smoothstep(0.50, 0.85, b4 * 0.6 + b1 * 0.5) * 0.45); c *= 1.0 - sp * 0.32;
	vec3 nn = normalize(n + lut(norm, q * 0.55, w) * 0.42 + lut(sprnorm, q * 0.135, w) * 0.38); float r = 0.88;
	float lav = smoothstep(0.57, 0.76, b5 * 0.45 + b2 * 0.6) * smoothstep(0.7, 1.6, p.y); c = mix(c, vec3(0.20, 0.205, 0.17), lav * 0.40); // grå och gula lavar
	float gul = smoothstep(0.63, 0.67, b5 * 0.6 + b4 * 0.45) * smoothstep(0.5, 0.9, p.y) * smoothstep(2.6, 1.2, p.y); c = mix(c, vec3(0.42, 0.24, 0.035), gul * 0.5);
	float rand = p.y + (b2 - 0.5) * 0.7 + (b4 - 0.5) * 0.25; float svart = smoothstep(0.62, 0.30, rand); c = mix(c, c * vec3(0.16, 0.155, 0.14), svart); float alg = smoothstep(0.14, -0.05, rand); c = mix(c, vec3(0.022, 0.024, 0.010) * (0.6 + b5), alg);
	float vat = smoothstep(0.55, 0.05, rand); r = mix(r, 0.26, vat); r = mix(r, 0.45, smoothstep(0.55, 0.75, b1) * 0.5);
	float jo = smoothstep(0.35, 0.75, jord + (b4 - 0.5) * 0.7 + (b5 - 0.5) * 0.3) * smoothstep(0.75, 1.25, p.y) * smoothstep(0.55, 0.8, n.y); vec3 lj = mix(vec3(0.050, 0.046, 0.022), vec3(0.085, 0.045, 0.040), smoothstep(0.4, 0.6, b4)) * (0.5 + b5 * 1.1); c = mix(c, lj, jo); r = mix(r, 0.98, jo); nn = normalize(mix(nn, n + (vec3(b5, b4, b5) - 0.5) * vec3(1.6, 0.0, -1.6), jo));
	float upp = smoothstep(0.70, 0.96, nn.y); float niv = b1 * 0.9 + b2 * 0.7 + (b4 - 0.5) * 0.55 + (b5 - 0.5) * 0.30 + jord * 0.35 - sp * 0.05; float sn = sno * smoothstep(0.70, 0.95, niv) * upp * smoothstep(0.55, 1.4, rand); r = mix(r, 0.42 + b4 * 0.3, sno * 0.7 * (1.0 - jo)); c = mix(c, vec3(dot(c, vec3(0.33))) * vec3(0.94, 1.0, 1.07), sno * 0.62) * mix(1.0, 0.74, sno);
	c = mix(c, vec3(0.62, 0.67, 0.74) * (0.85 + b5 * 0.25), sn); r = mix(r, 0.82, sn); nn = normalize(mix(nn, n + (vec3(b5, b4, b5) - 0.5) * vec3(0.5, 0.0, -0.5), sn * 0.85));
	ALBEDO = c; ROUGHNESS = r; SPECULAR = mix(0.4, 0.6, vat); AO = 1.0 - sp * 0.5; AO_LIGHT_AFFECT = 0.4; NORMAL = normalize((VIEW_MATRIX * MODEL_MATRIX * vec4(nn, 0.0)).xyz);
}
`,"../../../spel/skuggare/kubbild.gdshader":`shader_type spatial;
// Mediekubens skärmar: bilden kommer från en egen vy som matchlage.gd ritar, och syns som ett rutnät av lysdioder på nära håll.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform sampler2D bild : source_color, filter_linear_mipmap_anisotropic, hint_default_black;
uniform float rad = 0.0; // 1 = den låga raden under
uniform float pa = 1.0; // 0 = strömmen är borta
uniform float styrka = 1.35;
varying vec3 p; varying vec3 n;
void vertex() { p = VERTEX; n = NORMAL; }
void fragment() {
	float u = abs(n.x) > 0.5 ? -p.z * sign(n.x) : p.x * sign(n.z); vec2 q = vec2(u / 4.4 + 0.5, rad > 0.5 ? 1.0 - (p.y - 5.41) / 0.46 * 0.16 : 0.84 - (p.y - 5.97) / 2.08 * 0.84);
	vec3 e = texture(bild, q).rgb; vec2 r = vec2(u, p.y) / 0.016; float nara = smoothstep(9.0, 3.0, length(VERTEX)); vec2 f = abs(fract(r) - 0.5); e *= mix(1.0, 1.7 * smoothstep(0.47, 0.30, max(f.x, f.y)), nara);
	ALBEDO = vec3(0.006); EMISSION = e * styrka * pa; ROUGHNESS = 0.45; SPECULAR = 0.3;
}
`,"../../../spel/skuggare/kvarter.gdshader":`shader_type spatial;
// Husen runt torget, på tio till femtio meters håll: putsade fasader med fönster i djupa nischer, sockel av sten, butiksfönster i bottenvåningen och snö på det som vetter uppåt. Några fönster lyser. Ritas i världsmått.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
instance uniform vec3 fasad : source_color = vec3(0.36, 0.27, 0.19);
instance uniform float fro = 0.0;
instance uniform float hojd = 18.0;
uniform float vaning = 3.35; uniform float bred = 2.75; uniform float botten = 4.3;
varying vec3 p; varying vec3 n0;
void vertex() { p = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; n0 = NORMAL; }
float h(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
float ruta(vec2 q, vec2 halv, vec2 aa) { vec2 k = smoothstep(halv + aa, halv - aa, abs(q)); return k.x * k.y; }
void fragment() {
	if (n0.y > 0.5) { ALBEDO = vec3(0.60, 0.65, 0.72); ROUGHNESS = 0.9; }
	else {
		float s = abs(n0.x) > 0.5 ? p.z : p.x; float y = p.y; vec2 aa = fwidth(vec2(s, y)) * 0.7 + 1e-4; float b = texture(brus, vec2(s, y) * 0.11).r; float b2 = texture(brus, vec2(s * 0.5, y * 0.03) + fro).r; vec3 c = fasad * (0.80 + b * 0.35) * (1.0 - 0.30 * smoothstep(0.45, 0.75, b2)); float ru = 0.88; vec3 e = vec3(0.0); float ned = step(y, botten);
		float yy = (y - botten) / vaning; vec2 id = vec2(floor(s / bred), floor(yy)); vec2 q = vec2((fract(s / bred) - 0.5) * bred, (fract(yy) - 0.46) * vaning); float topp = step(hojd - 0.9, y);
		// Fönstren: karm, post och spröjs, en skugga i nischen och ett fönsterbleck med snö
		float nisch = ruta(q, vec2(0.62, 0.88), aa); float glas = ruta(q, vec2(0.55, 0.81), aa) * (1.0 - smoothstep(0.045 + aa.x, 0.045, abs(q.x))) * (1.0 - smoothstep(0.03 + aa.y, 0.03, abs(q.y - 0.36))); float uppe = (1.0 - ned) * (1.0 - topp);
		float r = h(id + fro); float pa = step(r, 0.11); vec3 lj = mix(vec3(1.0, 0.60, 0.28), vec3(1.0, 0.80, 0.55), h(id + 3.0 + fro)) * (0.35 + 0.8 * h(id + 9.0)); float gardin = smoothstep(0.30, 0.55, abs(q.x)) * step(0.4, h(id + 5.0)); lj *= mix(1.0, 0.45, gardin) * mix(1.0, 0.30, smoothstep(0.10, -0.75, q.y));
		c = mix(c, c * 0.42, ruta(q - vec2(0.0, 0.05), vec2(0.70, 0.98), aa) * uppe * 0.55); c = mix(c, vec3(0.30, 0.29, 0.27), nisch * uppe); c = mix(c, vec3(0.012, 0.016, 0.022), glas * uppe); ru = mix(ru, 0.07, glas * uppe); e += lj * glas * uppe * pa * 1.3;
		float bleck = ruta(q - vec2(0.0, -0.94), vec2(0.70, 0.045), aa) * uppe; c = mix(c, vec3(0.66, 0.70, 0.76), bleck);
		// Bottenvåningen: sten i skift och stora rutor, en och annan med ljus längst in
		float w = 4.4; vec2 g = vec2((fract(s / w) - 0.5) * w, y - 1.95); float gid = floor(s / w) + fro * 7.0; vec2 f = abs(fract(vec2(s / 1.1 + 0.5 * floor(y / 0.55), y / 0.55)) - 0.5); float fog = max(smoothstep(0.485, 0.5, f.x), smoothstep(0.47, 0.5, f.y)); vec3 sten = mix(vec3(0.25, 0.24, 0.23), fasad, 0.25) * (0.75 + b * 0.5) * (1.0 - 0.45 * fog);
		float port = step(h(vec2(gid, 2.0)), 0.18); vec2 halv = mix(vec2(1.65, 1.30), vec2(0.95, 1.75), port); vec2 m = g - vec2(0.0, mix(0.25, -0.20, port)); float but = ruta(m, halv, aa); float skiva = ruta(m, halv - 0.08, aa) * (1.0 - smoothstep(0.03 + aa.x, 0.03, abs(m.x))); vec3 inn = mix(vec3(0.010, 0.013, 0.017), vec3(0.055, 0.035, 0.022), port); float bl = step(h(vec2(gid, 6.0)), 0.22) * (1.0 - port); 
		sten = mix(sten, vec3(0.07, 0.075, 0.075), but); sten = mix(sten, inn, skiva); c = mix(c, sten, ned); ru = mix(ru, mix(0.8, 0.06, skiva * (1.0 - port)), ned); e += ned * skiva * bl * mix(vec3(0.95, 0.75, 0.5), vec3(0.6, 0.8, 0.9), h(vec2(gid, 8.0))) * (0.10 + 0.55 * smoothstep(-1.2, 0.9, m.y)) * (0.6 + 0.6 * texture(brus, m * 0.5 + gid).r);
		float list = max(smoothstep(0.16, 0.12, abs(y - botten)), smoothstep(0.20, 0.14, abs(y - hojd + 0.55))); c = mix(c, fasad * 1.25, list * 0.8); c = mix(c, vec3(0.62, 0.66, 0.72), smoothstep(0.05, 0.02, abs(y - botten - 0.17)) + smoothstep(0.08, 0.03, abs(y - hojd + 0.34))); c = mix(c, vec3(0.55, 0.60, 0.66), smoothstep(0.30, 0.05, y + (b - 0.5) * 0.3) * 0.8);
		ALBEDO = c; ROUGHNESS = ru; EMISSION = e;
	}
	SPECULAR = 0.5;
}
`,"../../../spel/skuggare/ljuskagla.gdshader":`shader_type spatial;
render_mode unshaded, blend_add, cull_disabled, depth_draw_never, shadows_disabled, fog_disabled;
// Strålen från ett följeljus, som den syns i den fuktiga luften. Kon med spetsen uppe i lampan: ljusast i mitten, tunnare neråt.
uniform float styrka = 1.0;
varying float upp;
void vertex() { upp = clamp(VERTEX.y + 0.5, 0.0, 1.0); }
void fragment() {
	float f = abs(dot(normalize(NORMAL), normalize(VIEW))); float langd = mix(0.22, 1.0, upp * upp); float nara = smoothstep(0.3, 3.5, length(VERTEX));
	ALBEDO = vec3(0.90, 0.94, 1.0) * pow(f, 2.2) * langd * 0.085 * styrka * nara;
}
`,"../../../spel/skuggare/lykta.gdshader":`shader_type spatial;
// Färgade lyktglas: räfflad plast med reflektorer och lysdioder bakom. Bakljusen byter färg i höjdled, blåljusen blixtrar.
uniform vec3 farg : source_color = vec3(0.02, 0.07, 0.42);
uniform float bakljus = 0.0;
uniform vec3 blixtfarg : source_color = vec3(0.10, 0.34, 1.0);
instance uniform float blixt = 0.0;
varying vec3 p; varying vec3 n0;
void vertex() { p = VERTEX; n0 = NORMAL; }
void fragment() {
	vec3 n = abs(normalize(n0)); float u = n.x > 0.75 ? p.z : p.x; float px = max(length(fwidth(p)), 1e-4); vec3 c = farg; vec3 sken = blixtfarg; float grund = 0.10;
	if (bakljus > 0.5) { float s = p.y < 2.0 ? p.y : 1.2; vec3 rod = vec3(0.30, 0.008, 0.006); c = s > 0.52 && s < 0.875 ? vec3(0.42, 0.42, 0.42) : (s > 0.88 && s < 1.01 ? vec3(0.50, 0.17, 0.01) : rod); sken = c; grund = s >= 1.01 || s < 0.5 ? 0.16 : 0.0; }
	float raff = abs(fract((bakljus > 0.5 ? p.y : u) * 85.0) - 0.5) * 2.0; float djup = mix(0.75, 0.35 + 0.95 * raff, smoothstep(0.006, 0.002, px)); vec2 g = fract(vec2(u, p.y) * vec2(28.0, 26.0)) - 0.5; float diod = smoothstep(0.30, 0.12, length(g)); float skarv = bakljus > 0.5 ? smoothstep(0.003, 0.006, min(abs(p.y - 0.878), abs(p.y - 1.01))) : 1.0;
	ALBEDO = c * djup * skarv + diod * 0.05 * (1.0 - bakljus); ROUGHNESS = 0.09; SPECULAR = 0.6; CLEARCOAT = 1.0; CLEARCOAT_ROUGHNESS = 0.03; EMISSION = sken * skarv * (grund * (0.4 + diod * 1.2) + blixt * (bakljus > 0.5 ? 0.0 : 1.0) * (1.2 + diod * 9.0));
}
`,"../../../spel/skuggare/matchbild.gdshader":`shader_type spatial;
// Skärmarna och trycken i Vintervalla Arena: kamerabilderna, mixerbordets paneler, länkskåpen, menytavlan, taktiktavlan och ljusbandet runt hallen. Påhittat rakt igenom.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform int typ = 0;
uniform float pa = 1.0; // 0 = strömmen är borta
uniform float lage = 0.0; // länken: 0 = uppe, 1 = kapas eller lagas, 2 = bruten. Ljusbandet: 0 = match, 1 = utrymning, 2 = släckt
uniform float kvar = 1.0; // tiden kvar, 1 till 0
varying vec3 p; varying vec3 n;
void vertex() { p = VERTEX; n = NORMAL; }
float h(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
float ruta(vec2 u, vec2 c, vec2 b) { vec2 d = abs(u - c) - b; float e = max(d.x, d.y), w = fwidth(e) + 1e-5; return smoothstep(w, -w, e); }
float kant(vec2 u, vec2 c, vec2 b, float t) { return ruta(u, c, b) - ruta(u, c, b - t); }
float prick(vec2 u, vec2 c, float r) { float e = length(u - c), w = fwidth(e) + 1e-5; return smoothstep(r + w, r - w, e); }
float rader(vec2 u, vec2 c, vec2 b, float k) { vec2 q = (u - c) / b; float i = floor((q.y * 0.5 + 0.5) * k); return step(max(abs(q.x), abs(q.y)), 1.0) * step(0.35, fract((q.y * 0.5 + 0.5) * k)) * step(q.x * 0.5 + 0.5, 0.35 + 0.6 * h(vec2(i, c.x + c.y))); }
vec3 rink(vec2 q) { // isen uppifrån, 60 gånger 30 meter
	vec2 a = abs(q); vec2 d = a - vec2(24.0, 12.0) + 6.0; float e = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 6.0; float w = fwidth(e) + 1e-4; vec3 c = vec3(0.010, 0.014, 0.022); c = mix(c, vec3(0.42, 0.48, 0.52), smoothstep(w, -w, e)); float is = smoothstep(w, -w, e);
	c = mix(c, vec3(0.40, 0.03, 0.03), is * (step(abs(a.x), 0.3) + step(abs(a.x - 20.6), 0.12))); c = mix(c, vec3(0.03, 0.09, 0.38), is * (step(abs(a.x - 7.0), 0.3) + step(abs(length(q) - 3.6), 0.12))); return mix(c, vec3(0.30, 0.22, 0.02), smoothstep(w, -w, abs(e) - 0.25)); }
vec3 vy(vec2 u, float s) { // en kamerabild av den tomma hallen: läktare, is och sken
	float t = floor(TIME * 12.0); float z = 0.42 + 0.03 * sin(TIME * 0.25 + s); vec3 c; float x = (u.x - 0.5) / max(0.12, abs(u.y - z)); if (u.y < z) { c = vec3(0.34, 0.40, 0.45) * (0.65 + 0.7 * (z - u.y)); c = mix(c, vec3(0.38, 0.03, 0.03), step(abs(x + s * 1.6 - 2.0), 0.16)); c = mix(c, vec3(0.03, 0.08, 0.34), step(abs(x + s * 1.6 + 0.8), 0.16)); } else { float r = fract((u.y - z) * 26.0); c = mix(vec3(0.012, 0.030, 0.075), vec3(0.030, 0.075, 0.18), step(0.45, r)) * (0.5 + 0.6 * h(floor(vec2(u.x * 60.0, (u.y - z) * 26.0)))); c *= smoothstep(0.42, 0.30, u.y - z); }
	c = mix(c, vec3(0.50, 0.52, 0.54), step(abs(u.y - z), 0.025)); c += vec3(0.9, 0.95, 1.0) * 0.5 * prick(vec2(fract(u.x * 5.0), (u.y - 0.93) * 6.0 + 0.5), vec2(0.5), 0.13); return c * (0.92 + 0.16 * h(floor(u * 220.0) + t)); }
void fragment() {
	vec3 e = vec3(0.0), a = vec3(0.008); vec2 u; float ru = 0.16;
	if (typ <= 2) { // kamerabilder: en rink uppifrån, en vy över läktaren och en över isen
		u = vec2(fract(p.x * 1.9 + 0.5), fract(p.y * 3.2)); e = typ == 0 ? vy(u, 0.3) : (typ == 1 ? vy(vec2(1.0 - u.x, u.y), 1.4) : rink((u - 0.5) * vec2(62.0, 34.0))); e = mix(e, vec3(0.8, 0.05, 0.03), prick(u * vec2(1.7, 1.0), vec2(0.12, 0.90), 0.025) * step(0.5, fract(TIME * 0.8))); }
	else if (typ == 3) { // vanlig panel: rader och staplar
		u = vec2(fract(p.x * 2.6 + 0.5), fract(p.y * 4.0)); e = vec3(0.006, 0.020, 0.036); e += vec3(0.32, 0.42, 0.50) * rader(u, vec2(0.30, 0.55), vec2(0.22, 0.34), 7.0); for (int i = 0; i < 5; i++) { float x = 0.62 + 0.075 * float(i); float l = 0.08 + 0.26 * h(vec2(float(i), floor(TIME * 1.3))); e += vec3(0.04, 0.50, 0.55) * ruta(u, vec2(x, 0.20 + l), vec2(0.022, l)); } }
	else if (typ == 4) { // ljusbordets skärm: färgfält i rader
		vec2 q = vec2(p.x * 15.0, p.y * 22.0); vec2 g = floor(q); vec3 k = vec3(0.10) + 0.35 * vec3(h(g), h(g + 3.1), h(g + 7.7)); k = mix(vec3(0.02, 0.05, 0.10), k * k * 1.6, step(0.42, h(g + 1.9))); vec2 f = abs(fract(q) - 0.5); e = k * step(max(f.x, f.y), 0.42); }
	else if (typ == 5) { // länkskåpets skärm: signalen som en kurva
		u = vec2((p.x + 0.38) / 0.40, (p.y - 1.10) / 0.25); float s = 0.5 + 0.20 * sin(u.x * 22.0 - TIME * 7.0) * sin(u.x * 5.0 + TIME * 1.7) * step(lage, 0.5) + 0.02 * (h(vec2(floor(u.x * 90.0), floor(TIME * 20.0))) - 0.5) * (1.0 + 6.0 * step(0.5, lage)); vec3 k = lage < 0.5 ? vec3(0.05, 0.95, 0.38) : (lage < 1.5 ? vec3(1.0, 0.55, 0.05) : vec3(1.0, 0.07, 0.03)); e = vec3(0.004, 0.018, 0.016) + k * smoothstep(0.045, 0.0, abs(u.y - s)) + k * 0.10 * step(0.94, max(fract(u.x * 8.0), fract(u.y * 5.0))); e += k * 0.9 * ruta(u, vec2(0.14, 0.88), vec2(0.09, 0.05)) * (lage > 0.5 ? step(0.5, fract(TIME * 2.0)) : 1.0); }
	else if (typ == 6) { // raden överst: en stapel för tiden kvar
		u = vec2((p.x + 0.36) / 0.72, (p.y - 1.68) / 0.20); vec3 k = lage < 1.5 ? vec3(0.12, 0.62, 1.0) : vec3(1.0, 0.08, 0.03); e = vec3(0.004, 0.012, 0.022) + k * 0.25 * kant(u, vec2(0.5, 0.40), vec2(0.46, 0.20), 0.02) + k * ruta(u, vec2(0.05 + 0.45 * kvar, 0.40), vec2(0.45 * kvar, 0.13)) * (0.6 + 0.4 * step(0.25, fract(u.x * 40.0))) + vec3(0.4, 0.5, 0.55) * rader(u, vec2(0.30, 0.82), vec2(0.24, 0.10), 1.0); }
	else if (typ == 7) { // menytavlan: rubriker och rader med pris
		u = vec2(p.x / 0.75 * 0.5 + 0.5, (p.y - 1.72) / 0.48); a = vec3(0.012, 0.030, 0.065); a = mix(a, vec3(0.72, 0.70, 0.64), 0.9 * max(rader(vec2(fract(u.x * 3.0), u.y), vec2(0.40, 0.42), vec2(0.30, 0.34), 6.0), step(0.80, fract(u.x * 3.0)) * step(fract(u.x * 3.0), 0.92) * rader(vec2(0.1, u.y), vec2(0.5, 0.42), vec2(0.5, 0.34), 6.0))); a = mix(a, vec3(0.80, 0.30, 0.03), step(0.88, u.y) * step(0.10, fract(u.x * 3.0)) * step(fract(u.x * 3.0), 0.70)); e = a * 0.7; a *= 0.6; }
	else if (typ == 8) { // taktiktavlan
		vec2 q = vec2(p.x * 34.0, (p.y - 1.44) * 32.0); a = vec3(0.72, 0.73, 0.72); float k = 0.0; vec2 b = abs(q); vec2 d = b - vec2(22.0, 11.0) + 5.5; float s = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 5.5; k = smoothstep(0.35, 0.1, abs(s)); a = mix(a, vec3(0.05, 0.06, 0.08), k); a = mix(a, vec3(0.55, 0.04, 0.04), step(s, 0.0) * (step(b.x, 0.22) + step(abs(b.x - 18.5), 0.14))); a = mix(a, vec3(0.04, 0.10, 0.45), step(s, 0.0) * (step(abs(b.x - 6.5), 0.22) + step(abs(length(q) - 3.2), 0.14)));
		for (int i = 0; i < 5; i++) { vec2 c = vec2(-14.0 + 6.0 * h(vec2(float(i), 1.0)) + 3.0 * float(i), -7.0 + 14.0 * h(vec2(float(i), 2.0))); a = mix(a, vec3(0.03, 0.10, 0.40), smoothstep(0.32, 0.12, abs(length(q - c) - 0.9))); vec2 m = c + vec2(5.0, 1.5 * sin(float(i) * 2.0)); vec2 l = q - c; float t = clamp(dot(l, m - c) / dot(m - c, m - c), 0.25, 1.0); a = mix(a, vec3(0.60, 0.05, 0.04), smoothstep(0.24, 0.08, length(l - (m - c) * t))); } ru = 0.12; }
	else if (typ == 9) { a = vec3(0.66, 0.67, 0.66); float s = length(vec2(fract(p.x * 1.45 + 0.5) - 0.5, 0.0)); a = mix(a, vec3(0.02, 0.06, 0.16), step(0.16, s)); a = mix(a, vec3(0.62, 0.22, 0.03), step(0.20, s) * step(s, 0.24)); ru = 0.85; }
	else if (typ == 10) { a = mix(vec3(0.66, 0.67, 0.66), vec3(0.018, 0.060, 0.17), step(0.5, fract(p.x * 2.45))); ru = 0.9; }
	else { // ljusbandet: under matchen klubbens färger som vandrar, vid utrymning gröna pilar mot utgångarna
		float x = abs(n.x) > 0.5 ? p.z : p.x; float y = (p.y - 4.24) / 0.52; vec3 bla = vec3(0.010, 0.060, 0.26), org = vec3(0.95, 0.30, 0.02);
		if (lage < 0.5) { float s = fract((x + (y - 0.5) * 0.52 - TIME * 0.9) / 7.0); e = bla * (0.55 + 0.45 * step(0.5, fract(x * 1.2 + y * 0.6))); e = mix(e, vec3(0.55, 0.62, 0.70), step(s, 0.06)); e = mix(e, org, step(0.075, s) * step(s, 0.10)); }
		else if (lage < 1.5) { float r = x + TIME * 1.6 * sign(x); float c = fract(abs(r) / 1.5); float v = abs(c - 0.30 - 0.36 * abs(y - 0.5)); e = vec3(0.004, 0.035, 0.018) + vec3(0.05, 0.95, 0.40) * step(v, 0.10) * step(0.12, y) * step(y, 0.88); }
		vec2 f = abs(fract(vec2(x, p.y) / 0.020) - 0.5); e *= mix(1.0, 1.6 * smoothstep(0.47, 0.30, max(f.x, f.y)), smoothstep(7.0, 2.5, length(VERTEX))); }
	ALBEDO = a; EMISSION = e * 1.15 * pa; ROUGHNESS = ru; SPECULAR = 0.45;
}
`,"../../../spel/skuggare/parkbild.gdshader":`shader_type spatial;
render_mode cull_disabled;
// Målningar och mönster i Nöjesparken: kulisserna, fonden på scenen, spegelhusets rutiga golv, neonväggen i spelhallen och ljusbordets skärm. Påhittat rakt igenom.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform int typ = 0;
uniform float pa = 1.0;
varying vec3 p; varying vec3 n; varying vec3 v;
void vertex() { p = VERTEX; n = NORMAL; v = (MODEL_MATRIX * vec4(0.0, 0.0, 0.0, 1.0)).xyz; }
float h(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
float mj(float e) { float w = fwidth(e) + 1e-5; return smoothstep(w, -w, e); }
float torn(vec2 u, float x, float w, float top, float spets) { float k = mj(max(abs(u.x - x) - w, u.y - top)); float s = mj(max(abs(u.x - x) - w * 1.25 * (1.0 - (u.y - top) / spets), max(top - u.y, u.y - top - spets))); return max(k, s); }
vec3 malning(vec2 u, float fro) { // natthimmel, måne, kullar och ett slott, med synliga penseldrag. u går från 0 till 1 på höjden
	float d = texture(brus, u * vec2(0.9, 0.35) + fro).r; vec3 c = mix(vec3(0.42, 0.20, 0.13), vec3(0.030, 0.055, 0.135), smoothstep(0.25, 0.85, u.y + (d - 0.5) * 0.25)); vec2 m = vec2(0.55 * sin(fro * 7.0), 0.78);
	c = mix(c, vec3(0.80, 0.70, 0.46), mj(length(u - m) - 0.085)); c += vec3(0.16, 0.12, 0.06) * smoothstep(0.30, 0.05, length(u - m)); vec2 g = floor(u * 26.0); c = mix(c, vec3(0.80, 0.76, 0.60), mj(length(fract(u * 26.0) - 0.5) - 0.10) * step(0.94, h(g + fro)) * step(0.5, u.y));
	float k = 0.30 + 0.07 * sin(u.x * 5.0 + fro * 11.0) + 0.02 * sin(u.x * 17.0); c = mix(c, vec3(0.075, 0.085, 0.130), mj(u.y - k)); float x0 = 0.32 * sin(fro * 13.0 + 1.0);
	float s = max(max(torn(u, x0, 0.075, 0.54, 0.14), torn(u, x0 - 0.17, 0.050, 0.44, 0.12)), max(torn(u, x0 + 0.17, 0.055, 0.48, 0.12), mj(max(abs(u.x - x0) - 0.18, u.y - 0.38)))); c = mix(c, vec3(0.040, 0.036, 0.062), s);
	vec2 f = fract(u * vec2(16.0, 13.0)); c = mix(c, vec3(0.85, 0.52, 0.14), s * mj(max(abs(f.x - 0.5) - 0.12, abs(f.y - 0.5) - 0.24)) * step(0.55, h(floor(u * vec2(16.0, 13.0)) + fro))); float k2 = 0.16 + 0.05 * sin(u.x * 7.0 - fro * 5.0); c = mix(c, vec3(0.030, 0.052, 0.040), mj(u.y - k2));
	return c * (0.78 + 0.5 * texture(brus, u * vec2(4.0, 0.7)).r); }
void fragment() {
	vec3 a = vec3(0.05), e = vec3(0.0); float ru = 0.9, sp = 0.3, me = 0.0;
	if (typ == 0) { a = malning(vec2(p.x / 2.76, p.y / 2.76), fract((v.x + v.z) * 0.37)); }
	else if (typ == 1) { a = malning(vec2(p.x / 6.2 * 0.9, (p.y - 0.1) / 6.4), 0.35); float vk = 0.5 + 0.5 * sin(p.x * 5.0 + sin(p.x * 1.7) * 2.0); a *= 0.75 + 0.35 * vk; }
	else if (typ == 2) { vec2 q = p.xz / 0.5; vec2 g = floor(q); float k = mod(g.x + g.y, 2.0); vec2 f = abs(fract(q) - 0.5); float fog = smoothstep(0.485, 0.495, max(f.x, f.y)); float s = texture(brus, p.xz * 0.35).r; a = mix(vec3(0.020, 0.021, 0.026), vec3(0.46, 0.45, 0.42), k) * (0.82 + 0.3 * s); a = mix(a, vec3(0.05), fog); ru = 0.16 + 0.25 * s; sp = 0.5; }
	else if (typ == 3) { // mörkblå vägg med tryckta trianglar och ringar som glimmar i neonljuset
		vec2 q = vec2(abs(n.x) > 0.5 ? p.z : p.x, p.y) / 0.9; vec2 g = floor(q); vec2 f = fract(q) - 0.5; float r = h(g); float w = r * 6.283; f = mat2(vec2(cos(w), sin(w)), vec2(-sin(w), cos(w))) * f; vec3 c = r < 0.33 ? vec3(0.62, 0.04, 0.26) : (r < 0.66 ? vec3(0.02, 0.32, 0.52) : vec3(0.58, 0.30, 0.02)); float s = r < 0.5 ? abs(length(f) - 0.20) - 0.018 : abs(max(abs(f.x) * 0.866 + f.y * 0.5, -f.y) - 0.13) - 0.016;
		a = vec3(0.020, 0.021, 0.046) * (0.8 + 0.4 * texture(brus, q * 0.3).r); float m = mj(s) * step(0.35, h(g + 3.0)); a = mix(a, c, m); e = c * 0.10 * m; ru = 0.8; }
	else if (typ == 4) { vec2 q = vec2(abs(n.x) > 0.5 ? p.z : p.x, p.y) / 0.45; vec2 g = floor(q); vec2 f = fract(q) - 0.5 - (vec2(h(g), h(g + 5.0)) - 0.5) * 0.4; float w = atan(f.y, f.x); float st = length(f) - 0.10 * (0.62 + 0.38 * cos(w * 5.0)) * (0.6 + h(g + 9.0)); a = mix(vec3(0.018, 0.028, 0.080), vec3(0.020, 0.012, 0.060), clamp(p.y / 3.0, 0.0, 1.0)); a = mix(a, vec3(0.55, 0.38, 0.13), mj(st) * step(0.45, h(g + 2.0))); ru = 0.7; }
	else if (typ == 5) { float x = abs(n.x) > 0.5 ? p.z : p.x; a = mix(vec3(0.60, 0.55, 0.45), vec3(0.42, 0.10, 0.10), step(0.5, fract(x / 0.24))); if (p.y < 0.95) a = vec3(0.24, 0.05, 0.05); a *= 0.85 + 0.25 * texture(brus, vec2(x, p.y) * 0.4).r; ru = 0.65; }
	else if (typ == 6) { float x = abs(n.x) > 0.5 ? p.z : p.x; float b = fract(x / 0.17); a = mix(vec3(0.56, 0.50, 0.40), vec3(0.075, 0.185, 0.185), step(0.5, fract(x / 0.68))); a *= 1.0 - 0.6 * smoothstep(0.06, 0.0, min(b, 1.0 - b)); a *= 0.8 + 0.35 * texture(brus, vec2(x * 3.0, p.y * 0.25)).r; ru = 0.75; }
	else if (typ == 7) { float w = atan(p.x, p.z); vec2 q = vec2(w * 12.0 / 6.28318, p.y); a = malning(vec2(fract(q.x) - 0.5, clamp((q.y - 2.95) / 0.60, 0.0, 1.0)), floor(q.x) * 0.17 + 0.1) * 1.3; ru = 0.45; sp = 0.5; }
	else if (typ == 8) { vec2 q = vec2(p.x * 13.0, (p.y + p.z * 0.4) * 20.0); vec2 g = floor(q); vec3 k = h(g) < 0.3 ? vec3(0.9, 0.1, 0.05) : (h(g) < 0.6 ? vec3(0.05, 0.3, 0.9) : vec3(0.9, 0.5, 0.08)); vec2 f = abs(fract(q) - 0.5); e = k * step(max(f.x, f.y), 0.40) * step(0.35, h(g + floor(TIME * 0.7))) * 0.7 * pa; a = vec3(0.01); ru = 0.2; }
	else { vec2 q = p.xz; float r = length(q - vec2(0.0, -21.0)); a = vec3(0.150, 0.026, 0.024); a = mix(a, vec3(0.50, 0.33, 0.11), mj(abs(r - 3.0) - 0.10) + mj(abs(r - 3.35) - 0.03) + mj(abs(mod(r, 6.0) - 5.3) - 0.03)); ru = 0.8; }
	ALBEDO = a; EMISSION = e; ROUGHNESS = ru; SPECULAR = sp; METALLIC = me;
}
`,"../../../spel/skuggare/parklampa.gdshader":`shader_type spatial;
// Glödlamporna, lyktglasen och neonränderna i parken. De följer ljusprogrammet: pa går från 0 (släckt) till 1 (fullt).
uniform int typ = 0;
uniform float pa = 1.0;
uniform float tid = 0.0;
varying vec3 p;
void vertex() { p = VERTEX; }
void fragment() {
	vec3 c = vec3(1.0, 0.66, 0.30); float e = 2.6; float a = atan(p.x, p.z);
	if (typ == 1) { float h = fract(p.y * 0.62 + a * 0.318 + p.x * 0.11 + p.z * 0.07); c = h < 0.34 ? vec3(1.0, 0.10, 0.04) : (h < 0.67 ? vec3(0.10, 0.42, 1.0) : vec3(1.0, 0.55, 0.10)); e = 2.6; }
	else if (typ == 2) { c = vec3(1.0, 0.76, 0.46); e = 2.3; }
	else if (typ == 3) { c = vec3(1.0, 0.045, 0.07); e = 3.0; }
	else if (typ == 4) { c = vec3(0.06, 0.40, 1.0); e = 2.8; }
	else if (typ == 5) { c = vec3(1.0, 0.42, 0.05); e = 2.8; }
	float vag = typ == 2 ? 1.0 : (typ < 2 ? 0.62 + 0.38 * smoothstep(-0.2, 0.7, sin((p.x + p.z) * 2.1 + p.y * 1.7 - tid * 4.2)) : 0.90 + 0.10 * sin(p.y * 3.0 + p.x + p.z - tid * 5.0));
	ALBEDO = mix(vec3(0.30, 0.27, 0.22), c * 0.5, 0.45); ROUGHNESS = 0.22; EMISSION = c * e * vag * pa;
}
`,"../../../spel/skuggare/stad.gdshader":`shader_type spatial;
// Husen runt sjukhuset, sedda genom regnet: mörka fasader med fönster där några få lyser. Ritas i världsmått.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform vec3 fasad : source_color = vec3(0.20, 0.17, 0.15);
uniform float tant = 0.19; uniform float vaning = 3.2; uniform float bred = 2.7;
varying vec3 p; varying vec3 n0;
void vertex() { p = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; n0 = NORMAL; }
float h(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
void fragment() {
	float s = abs(n0.x) > 0.5 ? p.z : p.x; vec2 u = vec2(s / bred, p.y / vaning); vec2 c = floor(u); vec2 f = fract(u); float b = texture(brus, vec2(s, p.y) * 0.03).r; vec3 col = fasad * (0.75 + b * 0.5) * (1.0 - 0.25 * smoothstep(0.45, 0.75, texture(brus, vec2(s * 0.4, p.y * 0.02)).r));
	vec2 aa = fwidth(u) * 0.75; vec2 k = smoothstep(vec2(0.26, 0.30) - aa, vec2(0.26, 0.30) + aa, f) * smoothstep(vec2(0.76, 0.80) + aa, vec2(0.76, 0.80) - aa, f); float fo = k.x * k.y * step(abs(n0.y), 0.5) * step(1.0, c.y); float post = smoothstep(0.02 + aa.x, 0.02, abs(f.x - 0.51)); float r = h(c + floor(p.xz * 0.01) * 0.0 + vec2(n0.x, n0.z) * 5.0);
	float pa = step(r, tant); vec3 lj = mix(vec3(1.0, 0.62, 0.30), vec3(0.75, 0.86, 1.0), step(0.72, h(c + 4.0))) * (0.25 + 0.9 * h(c + 9.0)); lj *= mix(1.0, 0.35, smoothstep(0.45, 0.85, f.y) * step(0.5, h(c + 2.0))); 
	ALBEDO = mix(col, vec3(0.015, 0.02, 0.026), fo); ROUGHNESS = mix(0.8, 0.12, fo); EMISSION = lj * fo * pa * (1.0 - post * 0.8) * 1.5; SPECULAR = 0.5;
}
`,"../../../spel/skuggare/stationsbild.gdshader":`shader_type spatial;
// Bilder och skärmar i tunnelbanan: övervakningskameror, spårplan, linjekarta, klockor, affischer och grindarnas pilar. Allt är påhittat, ingen riktig karta och inget riktigt märke.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform int typ = 0;
varying vec3 p; varying vec3 n0;
void vertex() { p = VERTEX; n0 = NORMAL; }
float h(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
float str(vec2 u, vec2 a, vec2 b, float r) { vec2 q = u - a, d = b - a; float t = clamp(dot(q, d) / dot(d, d), 0.0, 1.0); float e = length(q - d * t), w = fwidth(e) + 1e-5; return smoothstep(r + w, r - w, e); }
float prick(vec2 u, vec2 c, float r) { float e = length(u - c), w = fwidth(e) + 1e-5; return smoothstep(r + w, r - w, e); }
void fragment() {
	vec3 c = vec3(0.02); vec3 e = vec3(0.0); float ru = 0.3; vec2 u;
	if (typ == 0) { // två kameror i båset, visar tomma plattformar
		u = vec2((p.x + 0.93) / 1.86 > 0.5 ? p.x - 0.93 : p.x + 0.93, p.y - 1.10) / vec2(0.27, 0.165); float s = p.x > 0.0 ? 3.0 : 1.0; vec2 v = vec2(u.x + 0.25 * s - 0.5, u.y + 0.35); float golv = smoothstep(0.0, -0.05, v.y); float dj = abs(v.x) / max(0.12 - v.y, 0.03); float l = golv * (0.10 + 0.22 * smoothstep(1.3, 0.8, dj)) + (1.0 - golv) * (0.06 + 0.10 * smoothstep(0.7, 0.1, abs(v.y - 0.45)) * smoothstep(0.9, 0.2, abs(v.x))); l += 0.5 * smoothstep(0.05, 0.02, abs(abs(v.x) - 0.35 - v.y * 0.5)) * step(0.12, v.y) * step(fract(v.y * 5.0), 0.6);
		l += 0.05 * (h(floor(u * 90.0) + floor(TIME * 12.0)) - 0.5); l *= 0.85 + 0.15 * step(0.5, fract(u.y * 40.0)); l += 0.6 * str(u, vec2(-0.85, 0.84), vec2(-0.45, 0.84), 0.035); e = vec3(0.70, 0.95, 0.90) * l * 1.6 * step(max(abs(u.x), abs(u.y)), 0.97); }
	else if (typ == 1) { // spårplanen: östra spåret är upptaget, växeln till underhållshallen lyser gult
		u = vec2(abs(p.x) - 0.31, p.y - 1.10) * vec2(sign(p.x), 1.0); float v = str(u, vec2(-0.25, 0.05), vec2(0.25, 0.05), 0.004); float o = str(u, vec2(-0.25, -0.03), vec2(0.25, -0.03), 0.004); float t = str(u, vec2(-0.10, -0.03), vec2(-0.02, -0.03), 0.009) + str(u, vec2(0.0, -0.03), vec2(0.10, -0.03), 0.009); float x = str(u, vec2(-0.20, -0.03), vec2(-0.14, -0.10), 0.004) + str(u, vec2(-0.14, -0.10), vec2(0.05, -0.10), 0.004);
		e = vec3(0.15, 0.95, 0.45) * v + vec3(0.6, 0.65, 0.62) * o * (1.0 - t) + vec3(1.0, 0.12, 0.06) * t + vec3(1.0, 0.62, 0.08) * x * (0.6 + 0.4 * step(0.5, fract(TIME * 0.8))); for (int i = 0; i < 6; i++) e += vec3(0.2, 0.9, 0.5) * prick(u, vec2(-0.21 + float(i) * 0.084, 0.10), 0.006); e += vec3(0.012, 0.022, 0.024); }
	else if (typ == 2) { // linjekarta på en ljus tavla
		u = vec2(p.x * sign(n0.z), p.y - 1.39); c = vec3(0.60, 0.61, 0.58); c = mix(c, vec3(0.42, 0.50, 0.53), smoothstep(0.50, 0.53, texture(brus, u * 0.35 + 0.2).r)); vec3 gr = vec3(0.05, 0.27, 0.20), br = vec3(0.55, 0.20, 0.05), bl = vec3(0.05, 0.15, 0.34);
		float a = str(u, vec2(-0.48, 0.30), vec2(-0.15, 0.30), 0.011) + str(u, vec2(-0.15, 0.30), vec2(0.18, -0.03), 0.011) + str(u, vec2(0.18, -0.03), vec2(0.18, -0.50), 0.011); float b = str(u, vec2(-0.45, -0.35), vec2(-0.10, 0.0), 0.011) + str(u, vec2(-0.10, 0.0), vec2(0.15, 0.0), 0.011) + str(u, vec2(0.15, 0.0), vec2(0.45, 0.30), 0.011); float d = str(u, vec2(-0.30, -0.52), vec2(-0.30, 0.10), 0.011) + str(u, vec2(-0.30, 0.10), vec2(0.0, 0.42), 0.011) + str(u, vec2(0.0, 0.42), vec2(0.40, 0.42), 0.011);
		c = mix(c, bl, min(d, 1.0)); c = mix(c, br, min(b, 1.0)); c = mix(c, gr, min(a, 1.0)); for (int i = 0; i < 5; i++) { float t = float(i) / 4.0; for (int k = 0; k < 3; k++) { vec2 s = k == 0 ? mix(vec2(0.18, -0.10), vec2(0.18, -0.46), t) : (k == 1 ? mix(vec2(-0.42, -0.32), vec2(-0.13, -0.03), t) : mix(vec2(-0.30, -0.46), vec2(-0.30, 0.06), t)); c = mix(c, vec3(0.03), prick(u, s, 0.017)); c = mix(c, vec3(0.75), prick(u, s, 0.011)); } } c = mix(c, vec3(0.03, 0.10, 0.11), step(0.52, u.y)); ru = 0.25; }
	else if (typ == 3) { // stationsklockan
		u = vec2(p.x * sign(n0.z), p.y); float r = length(u); float v = atan(u.x, u.y) / TAU; c = vec3(0.72, 0.72, 0.68); float ti = abs(fract(v * 12.0 + 0.5) - 0.5) * r * TAU / 12.0; float mi = abs(fract(v * 60.0 + 0.5) - 0.5) * r * TAU / 60.0; float s = smoothstep(0.012, 0.009, ti) * step(0.21, r) * step(r, 0.275) + smoothstep(0.004, 0.002, mi) * step(0.25, r) * step(r, 0.275);
		float m = 38.0 / 60.0 * TAU, t = (1.0 + 38.0 / 60.0) / 12.0 * TAU, k = floor(TIME) / 60.0 * TAU; s = max(s, str(u, vec2(0.0), vec2(sin(m), cos(m)) * 0.235, 0.008)); s = max(s, str(u, vec2(0.0), vec2(sin(t), cos(t)) * 0.150, 0.012)); c = mix(c, vec3(0.02), min(s, 1.0)); c = mix(c, vec3(0.55, 0.05, 0.03), str(u, -vec2(sin(k), cos(k)) * 0.05, vec2(sin(k), cos(k)) * 0.22, 0.004)); e = c * 0.35; }
	else if (typ == 4 || typ == 6) { // affischer: enkla färgfält, utan ord och märken
		u = typ == 4 ? vec2(p.z, p.y) : vec2(p.z * sign(n0.x), p.y - 1.2); float i = typ == 4 ? floor(u.x / 1.7) + 20.0 * step(0.0, p.x) : 3.0; vec3 a = 0.5 + 0.5 * cos(TAU * (h(vec2(i, 1.0)) + vec3(0.0, 0.33, 0.55))); vec3 b = 0.5 + 0.5 * cos(TAU * (h(vec2(i, 2.0)) + vec3(0.1, 0.25, 0.5))); a *= 0.45; b = b * 0.4 + 0.15; vec2 v = typ == 4 ? vec2(fract(u.x / 1.7) - 0.5, fract((u.y + p.z * 0.0) * 0.8) - 0.5) : u; c = mix(a, b, smoothstep(0.0, 0.01, v.y * 0.8 + sin(v.x * 5.0 + i) * 0.12)); c = mix(c, vec3(0.62, 0.55, 0.38), prick(v, vec2(0.12, 0.12), 0.12)); if (typ == 6) e = c * 2.4; ru = 0.35; }
	else if (typ == 5) { // linjen över fönstren i tåget
		u = vec2(p.z, p.y - 2.13); c = vec3(0.60, 0.61, 0.58); c = mix(c, vec3(0.05, 0.27, 0.20), smoothstep(0.016, 0.014, abs(u.y + 0.02))); float k = abs(fract(u.x / 0.115) - 0.5) * 0.115; float d = length(vec2(0.0575 - k, u.y + 0.02)); c = mix(c, vec3(0.03), smoothstep(0.019, 0.017, d)); c = mix(c, vec3(0.72), smoothstep(0.013, 0.011, d)); c = mix(c, vec3(0.08), step(0.045, u.y) * step(u.y, 0.075) * step(0.35, texture(brus, vec2(u.x * 3.0, 0.3)).r)); }
	else if (typ == 7) { // hålskiva med upphängda verktyg
		u = vec2(p.x, p.y + 0.55); c = vec3(0.24, 0.27, 0.26); vec2 g = fract(u / 0.04) - 0.5; c *= 1.0 - 0.7 * smoothstep(0.16, 0.10, length(g)); float k = floor(u.x / 0.13); float l = 0.10 + 0.20 * h(vec2(k, 3.0)); vec2 v = vec2(fract(u.x / 0.13) * 0.13 - 0.065, u.y - 0.62); float t = step(abs(v.x), 0.014 + 0.012 * step(v.y, -l + 0.05)) * step(-l, v.y) * step(v.y, 0.12) * step(0.15, h(vec2(k, 8.0))); c = mix(c, h(vec2(k, 5.0)) < 0.4 ? vec3(0.35, 0.05, 0.03) : vec3(0.10, 0.11, 0.11), t); ru = 0.6; }
	else if (typ == 10) { // sjökort över leden på väntsalens tavla, påhittat farvatten
		u = vec2(p.x * sign(n0.z), p.y - 1.39); vec2 q = u * 0.42 + vec2(0.31, 0.12); float hj = texture(brus, q).r * 0.72 + texture(brus, q * 2.6).r * 0.28; float land = smoothstep(0.548, 0.552, hj); float k = abs(fract(hj * 26.0) - 0.5), w = fwidth(hj * 26.0) + 1e-5; c = mix(vec3(0.33, 0.47, 0.54), vec3(0.50, 0.59, 0.60), smoothstep(0.44, 0.55, hj)); c = mix(c, vec3(0.25, 0.38, 0.45), smoothstep(0.5 - w * 1.5, 0.5, k) * (1.0 - land)); c = mix(c, vec3(0.62, 0.55, 0.36), land);
		float a = str(u, vec2(-0.40, -0.42), vec2(-0.12, -0.10), 0.006) + str(u, vec2(-0.12, -0.10), vec2(0.10, 0.02), 0.006) + str(u, vec2(0.10, 0.02), vec2(0.38, 0.38), 0.006); c = mix(c, vec3(0.45, 0.04, 0.05), min(a, 1.0) * step(0.35, fract((u.x + u.y) * 16.0))); c = mix(c, vec3(0.03), prick(u, vec2(-0.40, -0.42), 0.020) + prick(u, vec2(0.38, 0.38), 0.020)); c = mix(c, vec3(0.70), prick(u, vec2(-0.40, -0.42), 0.012) + prick(u, vec2(0.38, 0.38), 0.012)); c = mix(c, vec3(0.03, 0.08, 0.16), step(0.52, u.y)); ru = 0.25; }
	else { // grindarna är låsta för natten: pil inåt, kryss utåt
		u = vec2(p.x * sign(n0.z), p.y - 0.70); float s = typ == 8 ? max(str(u, vec2(0.0, -0.028), vec2(0.0, 0.028), 0.006), max(str(u, vec2(0.0, 0.030), vec2(-0.018, 0.010), 0.006), str(u, vec2(0.0, 0.030), vec2(0.018, 0.010), 0.006))) : max(str(u, vec2(-0.024, -0.024), vec2(0.024, 0.024), 0.006), str(u, vec2(-0.024, 0.024), vec2(0.024, -0.024), 0.006)); e = (typ == 8 ? vec3(0.08, 1.0, 0.35) : vec3(1.0, 0.07, 0.03)) * s * 3.5; c = vec3(0.01); }
	ALBEDO = c; EMISSION = e; ROUGHNESS = ru; SPECULAR = 0.5;
}
`,"../../../spel/skuggare/terrazzo.gdshader":`shader_type spatial;
// Terrazzogolv: stenkross i ljus cement, slipat blankt, delat i stora rutor av smala mässingslister. Slitet matt där folk går.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
varying vec3 p;
void vertex() { p = VERTEX; }
vec2 h2(vec2 q) { return fract(sin(vec2(dot(q, vec2(127.1, 311.7)), dot(q, vec2(269.5, 183.3)))) * 43758.5453); }
vec4 korn(vec2 u, float s) { vec2 g = u * s; vec2 i = floor(g); vec2 f = fract(g); float d = 9.0; vec2 id = vec2(0.0); for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) { vec2 n = vec2(float(a), float(b)); vec2 r = h2(i + n); float e = length((n + r - f) * (1.0 + 0.5 * (r.yx - 0.5))) + 0.30 * r.x; if (e < d) { d = e; id = i + n; } } return vec4(d, h2(id + 7.0), 0.0); }
void fragment() {
	vec2 u = p.xz; float px = length(fwidth(u)); float nara = 1.0 - smoothstep(0.004, 0.022, px); vec4 a = korn(u, 42.0), b = korn(u + 3.3, 95.0); float ka = smoothstep(0.46, 0.38, a.x), kb = smoothstep(0.44, 0.36, b.x);
	vec3 bas = vec3(0.52, 0.505, 0.465); vec3 sa = a.y < 0.45 ? vec3(0.66, 0.65, 0.61) : (a.y < 0.72 ? vec3(0.24, 0.25, 0.245) : (a.y < 0.90 ? vec3(0.42, 0.27, 0.19) : vec3(0.18, 0.29, 0.25))); vec3 sb = b.y < 0.6 ? vec3(0.62) : vec3(0.27, 0.26, 0.25);
	vec3 c = mix(mix(bas, sb, kb * 0.75), sa, ka); c = mix(vec3(0.485, 0.47, 0.435), c, nara); vec2 r = abs(fract(u / 1.2 + 0.5) - 0.5) * 1.2; float bred = max(px * 0.8, 0.0012); float l = smoothstep(0.0025 + bred, 0.0025, min(r.x, r.y));
	float mork = step(0.5, fract((floor(u.x / 1.2 + 0.5) + floor(u.y / 1.2 + 0.5)) * 0.25)) * step(abs(abs(u.x) - 5.4), 0.6); c *= mix(1.0, 0.42, mork); float n1 = texture(brus, u * 0.07).r, n2 = texture(brus, u * 0.6 + 0.3).r; float slit = smoothstep(0.42, 0.68, n1 * 0.7 + n2 * 0.3); c *= mix(1.0, 0.80, slit);
	float flack = smoothstep(0.70, 0.76, texture(brus, u * 0.9 + 0.71).r); c *= 1.0 - 0.35 * flack; c = mix(c, vec3(0.50, 0.36, 0.17), l); ALBEDO = c; ROUGHNESS = mix(mix(0.17, 0.46, slit), 0.34, l); METALLIC = l * 0.9; SPECULAR = 0.5;
}
`,"../../../spel/skuggare/undertak.gdshader":`shader_type spatial;
// Undertak: skivor på 60 x 60 cm i ett rutnät av vita T-profiler, med små hål, gulnade plattor och en och annan fuktfläck.
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform vec3 ton : source_color = vec3(0.80, 0.80, 0.77);
uniform float hal = 1.0;
varying vec3 p;
void vertex() { p = VERTEX; }
float h(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
void fragment() {
	vec2 u = p.xz / 0.6; vec2 c = floor(u); vec2 f = abs(fract(u) - 0.5) * 0.6; float bred = max(fwidth(p.x) + fwidth(p.z), 0.0004) * 0.7;
	float list = smoothstep(0.3 - 0.0115 - bred, 0.3 - 0.0115 + bred, max(f.x, f.y)); float skugga = smoothstep(0.268, 0.29, max(f.x, f.y)) * (1.0 - list);
	float nara = 1.0 - smoothstep(0.004, 0.012, bred); float prick = texture(brus, p.xz * 7.3).r * 0.6 + texture(brus, p.xz * 17.0 + 0.3).r * 0.4; float g = smoothstep(0.42, 0.30, prick) * nara * hal * (1.0 - list);
	float ton2 = mix(0.90, 1.0, h(c)); float flack = smoothstep(0.55, 0.75, texture(brus, p.xz * 0.35 + 0.17).r) * step(0.975, h(c + 7.0)); vec3 col = ton * ton2 * (1.0 - g * 0.45) * (1.0 - skugga * 0.35); col = mix(col, col * vec3(0.78, 0.66, 0.46), flack * 0.55 * (1.0 - list)); col = mix(col, vec3(0.82), list);
	ALBEDO = col; ROUGHNESS = mix(0.95, 0.45, list); SPECULAR = 0.4;
}
`,"../../../spel/skuggare/vatten.gdshader":`shader_type spatial;
// Vattnet i viken: krusningar i två lager, dyning som växer utåt, grönt på grunt och nästan svart på djupet, skum mot hällen och på kammarna. Vertexfärg: r = djup i meter delat med 6
uniform sampler2D vag : hint_normal, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D brus : repeat_enable, filter_linear_mipmap;
uniform float blast = 1.0; // 1 = lugnt, 3 = storm
varying vec3 v; varying float djup;
float dyn(vec2 q, float t, float d) { float s = max(blast - 1.0, 0.0) * smoothstep(0.6, 4.5, d); return (sin(q.x * 0.55 + q.y * 0.38 + t * 0.9) * 0.022 + sin(q.x * -0.31 + q.y * 0.93 + t * 1.25) * 0.016 + sin(q.x * 1.7 + q.y * 1.1 + t * 1.9) * 0.006) * min(blast, 1.6) + s * (sin(q.x * 0.21 - q.y * 0.17 + t * 0.95) * 0.12 + sin(q.x * 0.37 + q.y * 0.05 + t * 1.35 + sin(q.y * 0.11) * 2.0) * 0.065 + sin(q.x * 0.72 - q.y * 0.41 + t * 1.9 + sin(q.y * 0.23) * 1.5) * 0.028); }
void vertex() { v = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; djup = COLOR.r * 6.0; VERTEX.y += dyn(v.xz, TIME, djup); }
void fragment() {
	vec2 q = v.xz; float av = length(VERTEX); float t = TIME; float e = 0.15; float d = max(djup + 0.02, 0.0); float st = clamp(blast - 1.0, 0.0, 2.0); float y0 = dyn(q, t, djup);
	vec2 dy = vec2(dyn(q + vec2(e, 0.0), t, djup) - y0, dyn(q + vec2(0.0, e), t, djup) - y0) / e;
	float by = smoothstep(0.35, 0.7, texture(brus, q * 0.006 + t * 0.002).r); // stråk där vinden når ner
	vec2 a = texture(vag, q * 0.31 + vec2(0.021, 0.013) * t * (1.0 + st)).xy * 2.0 - 1.0, b = texture(vag, q * vec2(0.093, 0.083) - vec2(0.008, 0.011) * t * (1.0 + st)).xy * 2.0 - 1.0, c = texture(vag, q * 0.027 + vec2(0.003, -0.002) * t).xy * 2.0 - 1.0;
	vec2 l = (a * 0.10 * mix(0.35, 1.0, by) + b * 0.13 + c * 0.05) * (0.6 + 0.4 * blast) / (1.0 + av * 0.010); vec3 n = normalize(vec3(-dy.x + l.x, 1.0, -dy.y + l.y));
	vec3 f = mix(vec3(0.030, 0.040, 0.026), vec3(0.0035, 0.0085, 0.0100), 1.0 - exp(-d * 1.1));
	float sk = texture(brus, q * 0.9 + vec2(t * 0.02, 0.0)).r * 0.55 + texture(brus, q * 2.7 - vec2(0.0, t * 0.03)).r * 0.45; float bred = 0.17 + st * 0.22; float kant = smoothstep(bred, 0.0, d + sin(t * 0.8 + q.x * 0.7) * (0.03 + st * 0.07)) * smoothstep(0.44, 0.60, sk);
	float kam = st * smoothstep(0.05, 0.16, y0 / max(st, 0.2)) * smoothstep(0.50, 0.66, texture(brus, q * vec2(0.13, 0.31) + vec2(t * 0.05, t * 0.012)).r * 0.6 + sk * 0.4) * smoothstep(1.5, 4.0, d); // gäss på vågorna
	float strimma = st * 0.35 * smoothstep(0.62, 0.74, texture(brus, vec2(q.x * 0.05 - q.y * 0.02 + t * 0.01, q.y * 0.55 + q.x * 0.18)).r) * smoothstep(1.0, 3.0, d); float sku = clamp(kant * 0.55 + kam * 0.5 + strimma * 0.3, 0.0, 0.8); f = mix(f, vec3(0.42, 0.46, 0.50), sku);
	ALBEDO = f; METALLIC = 0.0; SPECULAR = 0.5; ROUGHNESS = mix(mix(0.045, 0.16, clamp(av / 140.0, 0.0, 1.0)) + st * 0.05, 0.85, clamp(sku * 1.6, 0.0, 1.0)); NORMAL = normalize((VIEW_MATRIX * vec4(n, 0.0)).xyz);
}
`}),p2=Object.assign({"../../../spel/skuggare/brus.gdshaderinc":`float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + 1.0), f.x), f.y), f.z); }

vec3 h33(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
vec2 cell(vec3 p, float kaos) { // avståndet till närmaste punkt, och cellens eget slumptal
	vec3 i = floor(p), f = fract(p); float d = 9.0, id = 0.0;
	for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(float(x), float(y), float(z)); vec3 h = h33(i + g); vec3 r = g + 0.5 + (h - 0.5) * kaos - f; float q = dot(r, r); if (q < d) { d = q; id = fract(h.x * 7.13 + h.y * 3.71 + h.z * 5.37); } }
	return vec2(sqrt(d), id);
}
`}),m2=Object.fromEntries(Object.entries(f2).map(([e,t])=>[e.split(`/`).pop().split(`.`)[0],t])),h2=Object.values(p2)[0]??``,g2=(e,t)=>{let n=0;for(let r=t;r<e.length;r++)if(e[r]===`{`)n++;else if(e[r]===`}`&&--n===0)return r;return e.length},_2={},v2=null;function y2(){if(v2)return v2;let e=document.createElement(`canvas`);e.width=1024,e.height=576;let t=e.getContext(`2d`);t.fillStyle=`#010308`,t.fillRect(0,0,1024,576),t.fillStyle=`#bf3d05`,t.fillRect(60,156,904,5),t.textAlign=`center`,t.textBaseline=`middle`;for(let[e,n,r,i]of[[`SLUTRESULTAT`,92,104,`#dbe6f2`],[`3 – 2`,322,300,`#fff2db`],[`VINTERVALLA  –  NORRSKÄR`,534,62,`#f2851f`]])t.font=`700 ${r}px "Sofia Sans Condensed","DIN Condensed","Arial Narrow",sans-serif`,t.fillStyle=i,t.fillText(e,512,n,940);return v2=new ol(e),v2.colorSpace=gt,v2.anisotropy=8,v2.minFilter=d,v2.flipY=!1,v2.wrapS=v2.wrapT=i,v2}var b2=e=>e.slice(0,3).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4),x2=e=>new V(e[0],e[1],e[2]),S2=`varying vec3 vVarld; varying vec3 vNo; varying vec3 vPl; varying vec3 vNl;
#ifdef I_HORN
attribute vec3 ljusA; attribute vec3 ljusB; varying vec3 vLa; varying vec3 vLb;
#else
attribute vec2 uv1; varying vec2 vLj;
#endif
#ifdef INST
attribute float inst; uniform highp sampler2D instbild; flat varying vec3 vR0; flat varying vec3 vR1; flat varying vec3 vR2;
#endif
#ifdef PALETT
attribute float pal; flat varying float vPal;
#endif
#ifdef YUV
varying vec2 vYuv;
#endif
#ifdef YFARG
attribute vec3 farg; varying vec4 vYfarg;
#endif
`,C2=`vNo = normal; vPl = position; vNl = normal;
#ifdef I_HORN
vLa = ljusA; vLb = ljusB;
#else
vLj = uv1;
#endif
#ifdef INST
{ int ii = int(inst + 0.5); ivec2 b = ivec2((ii % 256) * 3, ii / 256); vec4 r0 = texelFetch(instbild, b, 0), r1 = texelFetch(instbild, b + ivec2(1, 0), 0), r2 = texelFetch(instbild, b + ivec2(2, 0), 0); vec4 q = vec4(position, 1.0); vPl = vec3(dot(r0, q), dot(r1, q), dot(r2, q)); vNl = normalize(vec3(dot(r0.xyz, normal), dot(r1.xyz, normal), dot(r2.xyz, normal))); vR0 = r0.xyz; vR1 = r1.xyz; vR2 = r2.xyz; }
#endif
#ifdef PALETT
vPal = pal;
#endif
#ifdef YUV
vYuv = uv;
#endif
#ifdef YFARG
vYfarg = vec4(farg, 1.0);
#endif
`,w2=`varying vec3 vVarld; varying vec3 vNo; varying vec3 vPl; varying vec3 vNl; uniform float glodtak; uniform vec3 grund; uniform float arute; uniform sampler2D brusbild; uniform sampler2D skuggbild; uniform vec4 skuggyta; uniform float skuggstyrka; uniform vec4 dis; uniform float hogst; uniform vec3 rumMitt; uniform vec3 rumLo; uniform vec3 rumHi; uniform float glans; uniform float tid;
#ifdef I_HORN
varying vec3 vLa; varying vec3 vLb;
#else
varying vec2 vLj; uniform sampler2D ljusbild; uniform sampler2D riktbild;
#endif
#ifdef INST
flat varying vec3 vR0; flat varying vec3 vR1; flat varying vec3 vR2;
#endif
#ifdef PALETT
flat varying float vPal; uniform highp sampler2D palbild;
#endif
#ifdef YUV
varying vec2 vYuv;
#endif
#ifdef YFARG
varying vec4 vYfarg;
#endif
vec3 ytN; vec3 ytArm; vec3 gAlb = vec3(0.5); vec3 gEm = vec3(0.0); float gRu = 0.7; float gMe = 0.0; float gAo = 1.0; float gAlf = 1.0; float gSkrap; vec3 gSkrap3; vec3 gNm = vec3(0.5, 0.5, 1.0); mat3 gMod = mat3(1.0);
vec3 avkoda(vec3 a) { return a * a * a * hogst; }
`+iy,T2=`uniform sampler2D yFarg, yNorm, yArm; uniform float skala, mattnad, ljusare, jamn, metall, metall_plus, strav, djup, mjuk, smuts, rinner, skav, sno, tramp, malning_hojd, helmalad, golvhojd, vat, regn, tak; uniform vec3 ton; uniform vec4 inneton, malning, hus; uniform float blot;
float br(vec2 u) { return texture(brusbild, u).r; }
void gFrag() {
  vec3 p = vPl, n = normalize(vNl); if (!gl_FrontFacing) n = -n;
#ifdef PLAN
  n = abs(n.y) > 0.6 ? vec3(0.0, sign(n.y), 0.0) : (abs(n.x) > abs(n.z) ? vec3(sign(n.x), 0.0, 0.0) : vec3(0.0, 0.0, sign(n.z)));
#endif
  vec3 an = abs(n); int ax = an.y > an.x && an.y > an.z ? 1 : (an.x > an.z ? 0 : 2); float vagg = ax == 1 ? 0.0 : 1.0; vec3 q = vec3(p.x, -p.y, p.z), gx = dFdx(q), gy = dFdy(q); vec2 uw, dx, dy; if (ax == 1) { uw = q.xz; dx = gx.xz; dy = gy.xz; } else if (ax == 0) { uw = q.zy; dx = gx.zy; dy = gy.zy; } else { uw = q.xy; dx = gx.xy; dy = gy.xy; }
  vec2 u = uw * skala, dux = dx * skala, duy = dy * skala;
#ifdef VAND
  if (ax == 1) { u = u.yx; dux = dux.yx; duy = duy.yx; }
#endif
  vec3 c = vec3(0.5), a = vec3(1.0, 0.55, 0.0); if (jamn < 0.985) { c = textureGrad(yFarg, u, dux, duy).rgb; a = mix(textureGrad(yArm, u, dux, duy).rgb, a, jamn); }
  float mj = exp2(mjuk); vec3 m = textureGrad(yNorm, u, dux * mj, duy * mj).xyz * 2.0 - 1.0;
#ifdef VAND
  if (ax == 1) m = vec3(-m.y, -m.x, m.z);
#endif
  vec3 nn = normalize(n + (ax == 1 ? vec3(m.x, 0.0, -m.y) : ax == 0 ? vec3(0.0, m.y, m.x) : vec3(m.x, m.y, 0.0)) * djup);
  float inne = step(hus.x, p.x) * step(p.x, hus.y) * step(hus.z, p.z) * step(p.z, hus.w) * step(0.0, p.y) * step(p.y, tak); float g = mix(dot(c, vec3(0.3, 0.59, 0.11)), 0.5, jamn); c = mix(c, vec3(g), jamn); c = mix(vec3(g), c, mattnad) * mix(ton, inneton.rgb, inneton.a * inne) * ljusare;
  float b1 = br(uw * 0.11), b2 = br(uw * 0.43 + 0.37); float ruff = a.g * strav, met = clamp(a.b * metall + metall_plus, 0.0, 1.0);
  if (malning.a > 0.0) {
  float kant = smoothstep(0.004, -0.004, p.y - golvhojd - malning_hojd) * malning.a * inne * vagg * mix(1.0, smoothstep(0.30, 0.40, br(uw * 1.9 + 0.2) + (a.g - 0.5) * 0.4), 0.85 * smoothstep(0.5 + helmalad, 0.72 + helmalad, b1 + smoothstep(0.5, 0.0, p.y - golvhojd) * 0.25)); c = mix(c, malning.rgb * (0.75 + g * 0.6), kant); ruff = mix(ruff, 0.42, kant * 0.8);
  }
  float sm = smoothstep(0.5, 0.75, b1) * 0.5 + inne * smoothstep(0.5, 0.0, p.y - golvhojd) * vagg * (0.3 + b2 * 0.6);
  if (rinner > 0.01) {
  sm += smoothstep(0.2, 0.55, br(vec2((p.x + p.z) * 0.55, p.y * 0.035)) * br(vec2((p.x - p.z) * 1.9, p.y * 0.05 + 0.5))) * vagg * 0.75 * rinner;
  }
  c *= 1.0 - clamp(sm * smuts, 0.0, 0.85);
  if (skav > 0.0) {
  { float h = p.y - golvhojd, la = p.x + p.z; c *= 1.0 - skav * smoothstep(0.64, 0.80, br(vec2(la * 0.16, h * 7.5))) * smoothstep(0.55, 0.70, br(vec2(la * 0.33 + 0.4, h * 0.5))) * vagg * smoothstep(0.12, 0.3, h) * smoothstep(1.12, 0.95, h) * 0.55; }
  }
  if (vat > 0.0) {
  { float vt = vat * (1.0 - inne) * smoothstep(0.5, 0.9, n.y) * mix(smoothstep(0.30, 0.55, b2 * 0.5 + b1 * 0.5), 0.50 + 0.50 * smoothstep(0.56, 0.72, br(p.xz * 0.021) * 0.75 + br(p.xz * 0.13) * 0.25), regn); c *= 1.0 - 0.45 * vt; ruff = mix(ruff, 0.10 + a.g * 0.14, vt); nn = normalize(mix(nn, n, vt * 0.55)); }
  }
  if (sno > 0.01) {
  { float ute = 1.0 - inne, upp = smoothstep(0.45, 0.85, nn.y + (b2 - 0.5) * 0.5), lo = max(dot(n, normalize(vec3(-0.75, 0.15, 0.62))), 0.0), fin = br(uw * 1.7) * 0.5 + br(uw * 5.3) * 0.5;
#ifdef STILLA
    float fast = smoothstep(0.05, -0.02, vVarld.y - 0.035 - max(b1 - 0.38, 0.0) * 0.55 - (fin - 0.5) * 0.05) * 0.96;
#else
    float niva = 0.12 + lo * 0.55 + (b1 - 0.5) * 1.3; float fast = smoothstep(0.30, -0.55, (p.y - niva) * 1.2 + (fin - 0.5) * 1.5) * 0.95 + smoothstep(0.50, 1.05, fin * 0.95 + (b1 - 0.5) * 0.7 + lo * 0.18) * 0.55 * step(0.05, lo);
#endif
    float s = clamp(max(upp, fast) * ute * min(sno, 1.0), 0.0, 1.0); if (tramp > 0.0) s *= 1.0 - tramp * smoothstep(0.42, 0.60, br(p.xz * 0.031) * 0.6 + br(p.xz * 0.19) * 0.4); c = mix(c, vec3(0.80, 0.85, 0.92) * (0.86 + b2 * 0.2), s); ruff = mix(ruff, 0.78, s); met *= 1.0 - s; nn = normalize(mix(nn, n + (vec3(b2, b1, b2) - 0.5) * 0.35, s * 0.8)); }
  }
#ifdef LYFT
  { float nd = exp(-max(0.0, distance(vVarld, cameraPosition) - 0.5) * 0.42); if (nd > 0.02) { float f1 = br(uw * 3.1 + 0.11), f2 = br(uw * 9.7 + 0.53), f3 = (f1 - 0.5) * 0.55 + (f2 - 0.5) * 0.75; c *= 1.0 + f3 * 0.55 * nd; ruff += f3 * 0.22 * nd; } // korn och repor på nära håll
    if (n.y > 0.6 && blot > 0.0) { float bl = blot * smoothstep(0.45, 0.60, b2 * 0.55 + b1 * 0.45); ruff = mix(ruff, 0.10 + a.g * 0.10, bl); c *= 1.0 - 0.32 * bl; nn = normalize(mix(nn, n, bl * 0.75)); } }
#endif
  gAlb = c; gRu = clamp(ruff, 0.06, 1.0); gMe = met; gAo = a.r; ytN = normalize(gMod * nn);
}`,E2=cy.replace(/ \* \(utomhus \? mix\(0\.3, 1\.0, metalness\) : 1\.0\)/,` * (utomhus ? mix(0.3, 1.0, max(ytArm.b, blank)) : 1.0)`).replace(`max(material.roughness, 0.8)`,`max(material.roughness, mix(0.8, 0.05, blank))`).replace(`irradiance += bakat`,`bakat += grund * (0.75 + 0.25 * wN.y) * (1.0 - 0.6 * skug); irradiance += bakat`).replace(`  vec3 wN`,`#ifdef BLANK
  float blank = 1.0 - smoothstep(0.1, 0.6, material.roughness);
#else
  float blank = 0.0;
#endif
  vec3 wN`),e4=E2.replace(`  vec3 lv =`,`  lj *= rorslack(vVarld); { float gx = max(0.0, lj.g - max(lj.r, lj.b)) * gront, gl = 1.0 + 1.1 * gx / max(lj.g, 1e-6); lj = (lj + vec3(0.55, -1.0, 0.55) * gx) * gl; } vec3 lv =`)+`
  irradiance += larmljus(vVarld, ytN) * PI;
  ${vy}`,t4=[`vatten`,`isyta`,`sjois`,`billack`,`ambulans`,`terrazzo`],n4=`
if (arute > 0.5) { float dd = max(0.0, distance(vVarld, cameraPosition) - 3.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, dis.rgb, 1.0 - exp(-dd * dis.w * exp(-max(0.0, vVarld.y - 2.0) * 0.03))); }`,r4=`
if (arute < 0.5) { float dd = max(0.0, distance(vVarld, cameraPosition) - 5.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, innedis.rgb + larmljus(vVarld, vec3(0.0)) * 0.02, 1.0 - exp(-dd * innedis.w)); }`,i4={skala:.5,mattnad:1,ljus:1,jamn:0,metall:1,metall_plus:0,strav:1,djup:1,mjuk:0,smuts:.4,plan:0,rinner:1,skav:0,sno:1,stilla:0,tramp:0,frost:0,malning_hojd:1.55,helmalad:0,golvhojd:.42,vand:0,regn:0,vat:0,tak:3.3,hus:[-8.17,8.17,-5.17,5.17],ton:[1,1,1,1],inneton:[0,0,0,0],malning:[0,0,0,0]},a4=e=>{let t=e.match(/-?[\d.]+(?:e-?\d+)?/g)?.map(Number)??[0];return/^vec/.test(e)?t.slice(1):t};function o4(e,t,n){let r=new Td({roughness:1,metalness:1});r.name=e;let i=r.defines={...r.defines},a=e.startsWith(`plan`)||e===`glas`?`plan`:t.slag,o=``,s=``,c=``,l=``,u=null,d={...Y,hogst:{value:n.hogst},ljusbild:{value:n.ljus},riktbild:{value:n.rikt},rumMitt:{value:n.rum.mitt},rumLo:{value:n.rum.lo},rumHi:{value:n.rum.hi},glans:{value:n.rum.glans}};if(n.karta||(i.I_HORN=``),n.inst&&(i.INST=``,d.instbild={value:n.instbild}),d.arute={value:+!!n.ute},n.lyft){i.LYFT=``,d.gront={value:n.lyft.gront??0};let e=Math.min(.2,n.rum.ljus),t=n.lyft.dis??[.16,.2,.22,.012];d.innedis={value:new U(e*t[0],e*t[1],e*t[2],t[3])}}if(d.grund={value:new V(.82,1,1.22).multiplyScalar(n.rum.morkt??0)},t4.includes(t?.skugg)&&(i.BLANK=``),n.lyft&&t?.skugg===`isyta`&&(i.ISGLANS=``),a===`plan`)i.PALETT=``,d.palbild={value:n.palbild},e===`plan2`&&(r.side=2),o=`void gFrag() { int i = int(vPal + 0.5); vec4 a = texelFetch(palbild, ivec2(0, i), 0), b = texelFetch(palbild, ivec2(1, i), 0); gAlb = a.rgb; gRu = clamp(a.a, 0.06, 1.0); gEm = b.rgb; gMe = b.a; }`;else if(a===`tex`)t.d&&(r.map=n.bild(t.d,!0)),r.color=new G().setRGB(...b2(t.farg)),r.side=t.klipp?2:r.side,t.klipp&&(r.alphaTest=t.klipp),t.n&&(r.normalMap=n.bild(t.n,!1),r.normalScale.y=-1),t.a?r.roughnessMap=r.metalnessMap=n.bild(t.a,!1):r.metalness=t.metall??0,r.roughness=t.strav??1,i.SAK=``,Math.max(...t.lys)>0&&(r.emissive=new G().setRGB(...t.lys),t.l&&(r.emissiveMap=n.bild(t.l,!0)));else if(a===`yta`){let e={...i4,...t.u};o=T2;for(let[t,r]of Object.entries({yFarg:[e.farg,!0],yNorm:[e.norm,!1],yArm:[e.arm,!1]}))d[t]={value:n.bild(r[0],r[1])};for(let t of[`skala`,`mattnad`,`jamn`,`metall`,`metall_plus`,`strav`,`djup`,`mjuk`,`smuts`,`rinner`,`skav`,`sno`,`tramp`,`malning_hojd`,`helmalad`,`golvhojd`,`vat`,`regn`,`tak`])d[t]={value:e[t]};d.blot={value:e.blot??0},d.ljusare={value:e.ljus},d.ton={value:x2(b2(e.ton))},d.hus={value:new U(...e.hus)},d.inneton={value:new U(...b2(e.inneton),e.inneton[3]??0)},d.malning={value:new U(...b2(e.malning),e.malning[3]??0)};for(let[t,n]of[[`PLAN`,e.plan>.5],[`VAND`,e.vand>.5],[`STILLA`,e.stilla>.5]])n&&(i[t]=``)}else{(u=function(e){if(_2[e])return _2[e];let t=m2[e].replace(/\/\*[\s\S]*?\*\//g,``).replace(/\/\/[^\n]*/g,``).replace(/#include[^\n]*/g,h2.replace(/\/\/[^\n]*/g,``)).replace(/shader_type[^;]*;/,``).replace(/group_uniforms[^;]*;/g,``).replace(/const\s+(\w+)\s+(\w+)\s*\[(\d+)\]\s*=\s*\{([^}]*)\}/g,`const $1 $2[$3] = $1[$3]($4)`),n=[];t=t.replace(/render_mode([^;]*);/g,(e,t)=>(n=t.split(`,`).map(e=>e.trim()),``));let r=new Set,i={},a=``;t=t.replace(/(instance\s+)?uniform\s+(\w+)\s+(\w+)\s*(\[[^\]]*\])?\s*(:[^=;]*)?(=\s*[^;]+)?;/g,(e,t,n,o,s,c,l)=>(r.add(o),i[o]={typ:n,farg:/source_color/.test(c??``),varde:l?.slice(1).trim(),normal:/hint_normal/.test(c??``)},a+=`uniform ${n} ${o}${s??``};
`,``));let o=``;t=t.replace(/varying\s+(flat\s+)?(\w+)\s+([^;]+);/g,(e,t,n,i)=>{for(let e of i.split(`,`))r.add(e.trim()),o+=`${t?`flat `:``}varying ${n} ${e.trim()};
`;return``});let s={};for(let e of[`vertex`,`fragment`,`light`]){let n=RegExp(`void\\s+${e}\\s*\\(\\s*\\)\\s*\\{`).exec(t);if(n){let r=n.index+n[0].length-1,i=g2(t,r);s[e]=t.slice(r,i+1),t=t.slice(0,n.index)+t.slice(i+1)}}o=o.split(`
`).filter(e=>{let t=/(\w+);$/.exec(e)?.[1];return!t||!RegExp(`(?<![.\\w])${t}\\s*=(?!=)`).test(s.fragment??``)||(a+=e.replace(/(flat )?varying /,``)+`
`,!1)}).join(`
`);for(let e of t.matchAll(/\b(?:float|int|bool|vec2|vec3|vec4|mat2|mat3|mat4|void)\s+(\w+)\s*\(/g))r.add(e[1]);for(let e of t.matchAll(/const\s+\w+\s+(\w+)/g))r.add(e[1]);let c=RegExp(`(?<![.\\w])(${[...r].join(`|`)})\\b`,`g`),l=e=>(r.size?e.replace(c,`g_$1`):e).replace(/\bTIME\b/g,`tid`).replace(/\bPI\b/g,`3.14159265`).replace(/\bTAU\b/g,`6.2831853`);return _2[e]={uni:i,lage:n,vary:l(o),topp:l(a),hjalp:l(t),horn:s.vertex?(e=>l(e).replace(/\(\s*MODEL_MATRIX\s*\*\s*vec4\(VERTEX,\s*1\.0\)\s*\)/g,`vec4(transformed, 1.0)`).replace(/\bMODEL_MATRIX\b/g,`mat4(1.0)`).replace(/VERTEX\.y\s*\+=/g,`transformed.y +=`).replace(/\bVERTEX\b/g,`vPl`).replace(/\bNORMAL\b/g,`vNl`).replace(/\bUV2?\b/g,`vYuv`).replace(/\bCOLOR\b/g,`vYfarg`))(s.vertex):`{}`,punkt:(e=>l(e).replace(/\bVIEW_MATRIX\b|\bINV_VIEW_MATRIX\b/g,`mat4(1.0)`).replace(/\bMODEL_MATRIX\b/g,`mat4(gMod)`).replace(/\bCAMERA_POSITION_WORLD\b/g,`cameraPosition`).replace(/\bVERTEX\b/g,`(vVarld - cameraPosition)`).replace(/\bVIEW\b/g,`normalize(cameraPosition - vVarld)`).replace(/\bFRAGCOORD\b/g,`gl_FragCoord`).replace(/\bFRONT_FACING\b/g,`gl_FrontFacing`).replace(/\bNORMAL_MAP\b/g,`gNm`).replace(/\bNORMAL\b/g,`ytN`).replace(/\bUV2?\b/g,`vYuv`).replace(/\bCOLOR\b/g,`vYfarg`).replace(/\bALBEDO\b/g,`gAlb`).replace(/\bROUGHNESS\b/g,`gRu`).replace(/\bMETALLIC\b/g,`gMe`).replace(/\bEMISSION\b/g,`gEm`).replace(/\bAO\b/g,`gAo`).replace(/\bALPHA\b/g,`gAlf`).replace(/\b(SPECULAR|CLEARCOAT|CLEARCOAT_ROUGHNESS|AO_LIGHT_AFFECT|RIM|RIM_TINT|ALPHA_SCISSOR_THRESHOLD|ANISOTROPY|NORMAL_MAP_DEPTH)\b/g,`gSkrap`).replace(/\bBACKLIGHT\b/g,`gSkrap3`))(s.fragment??`{}`)}}(t.skugg)).lage.includes(`cull_disabled`)&&(r.side=2),s=u.vary,c=u.horn,l=u.topp+([...u.hjalp.matchAll(/\b(\w+)\s*\([^)]*\)\s*\{/g)].some(e=>c.includes(e[1]+`(`))?u.hjalp:``),o=u.topp+u.hjalp+`
void gFrag() ${u.punkt}`,/vYuv/.test(c+o)&&(i.YUV=``),/vYfarg/.test(c+o)&&(i.YFARG=``),/gAlf/.test(u.punkt)&&(r.transparent=!0,r.depthWrite=!1),r.userData.oskuggad=u.lage.includes(`unshaded`);for(let[e,r]of Object.entries(u.uni)){let i=t.inst?.[e]??t.u[e];if(r.typ===`sampler2D`&&t.skugg===`kubbild`&&e===`bild`)d.g_bild={value:y2()};else if(r.typ===`sampler2D`)i=!i||i===`brus`?/^(vag|norm)/.test(e)?n.bild(`vagor`,!1):Y.brusbild.value:n.bild(i,r.farg),d[`g_`+e]={value:i};else{if(i==null?i=r.varde?a4(r.varde):r.typ===`float`||r.typ===`int`?0:[0,0,0,1]:r.farg&&Array.isArray(i)&&i.length===4&&(i=[...b2(i),i[3]]),Array.isArray(i)&&(r.typ===`float`||r.typ===`int`||r.typ===`bool`)&&(i=i[0]),Array.isArray(i)){let e=+r.typ.slice(3);for(;i.length<e;)i.push(i[i.length-1]);i=i.slice(0,e),i=e===2?{x:i[0],y:i[1],isVector2:!0}:e===3?x2(i):new U(...i)}d[`g_`+e]={value:typeof i==`string`?+i||0:i}}}n.lyft&&d.g_tid&&(d.g_tid=Y.tid),u.lage.includes(`unshaded`)&&(i.OSKUGGAD=``)}return r.userData.u=d,r.onBeforeCompile=e=>{Object.assign(e.uniforms,d);let t=a===`tex`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float tid;
`+S2+s+l).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+C2+c+`
vVarld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+w2+(n.lyft?`uniform vec4 innedis; uniform float gront;
`+_y:``)+s+o).replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec3 nw = normalize(vNo); if (!gl_FrontFacing) nw = -nw; ytN = nw; }
#ifdef INST
  gMod = mat3(vR0, vR1, vR2);
#endif
  ytArm = vec3(1.0, roughness, metalness);`+(t?``:`
  gFrag(); ytN = normalize(ytN);
#ifdef OSKUGGAD
  gEm += gAlb; gAlb = vec3(0.0); gRu = 1.0; gMe = 0.0;
#endif
#ifdef ISGLANS
  gAlb *= 0.74; gRu *= 0.42; // nyspolad is: blankare än i huvudspelet, så att lamporna och ljusbandet speglas
#endif
  diffuseColor = vec4(gAlb, gAlf); ytArm = vec3(gAo, clamp(gRu, 0.05, 1.0), gMe); totalEmissiveRadiance += gEm * min(1.0, glodtak / max(max(gEm.r, max(gEm.g, gEm.b)), 1e-4));`)).replace(`#include <roughnessmap_fragment>`,t?`#include <roughnessmap_fragment>
ytArm.g = roughnessFactor;`:`float roughnessFactor = ytArm.g;`).replace(`#include <metalnessmap_fragment>`,t?`#include <metalnessmap_fragment>
ytArm.b = metalnessFactor;`:`float metalnessFactor = ytArm.b;`).replace(`#include <normal_fragment_maps>`,t?`#include <normal_fragment_maps>
ytN = inverseTransformDirection(normal, viewMatrix);`:`normal = normalize((viewMatrix * vec4(ytN, 0.0)).xyz);`).replace(`#include <lights_fragment_maps>`,n.lyft?e4:E2).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
`+n4+(n.lyft?r4:``))},r.customProgramCacheKey=()=>`stor`+a+(u?t.skugg:``)+Object.keys(i).sort().join(),r}function s4(e){let t=new Td({color:791574,roughness:.08,metalness:0,transparent:!0,depthWrite:!1});return t.name=`glas`,t.onBeforeCompile=t=>{t.uniforms.palbild={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float pal; flat varying float vPal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPal = pal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
flat varying float vPal; uniform highp sampler2D palbild;`).replace(`#include <map_fragment>`,`vec4 gp = texelFetch(palbild, ivec2(0, int(vPal + 0.5)), 0), gq = texelFetch(palbild, ivec2(1, int(vPal + 0.5)), 0); diffuseColor.rgb = gp.rgb * 0.5; totalEmissiveRadiance += gq.rgb;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(gp.a, 0.05, 1.0);`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
{ float fr = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 4.0); gl_FragColor.a = clamp(0.16 + fr * 0.6 + dot(gq.rgb, vec3(0.3)), 0.0, 0.95); }`)},t.customProgramCacheKey=()=>`storglas`,t}function c4(e,t=1){let n=e.replace(/\/\/[^\n]*/g,``).replace(/shader_type[^;]*;/,``).replace(/uniform\s+sampler2D\s+brus[^;]*;/,``).replace(/\bbrus\b/g,`brusbild`).replace(/void\s+sky\s*\(\s*\)/,`void sky()`).replace(/\bEYEDIR\b/g,`hRikt`).replace(/\bAT_CUBEMAP_PASS\b/g,`false`).replace(/\bCOLOR\b/g,`hUt`).replace(/\bTIME\b/g,`tid`),r=new Cd({side:1,depthWrite:!1,uniforms:{brusbild:Y.brusbild,tid:Y.tid,styrka:{value:t}},vertexShader:`varying vec3 dd; void main(){ dd = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 dd; uniform sampler2D brusbild; uniform float tid, styrka; vec3 hRikt, hUt;
${n}
void main(){ hRikt = normalize(dd); hUt = vec3(0.0); sky(); gl_FragColor = vec4(hUt * styrka, 1.0); }`}),i=new K(new hd(50,48,24),r);return i.frustumCulled=!1,i.renderOrder=-1,i}var l4=56,u4=`700 ${l4}px "Sofia Sans Condensed","DIN Condensed","Arial Narrow",sans-serif`,d4=2048;function f4(e,t){let n=document.createElement(`canvas`),r=n.getContext(`2d`);r.font=u4;let i=new Map,a=4,o=0,s=Math.ceil(l4*1.3);for(let t of e){let e=t.t.split(`
`);for(let t of e){let e=t.trim();if(!e||i.has(e))continue;let n=Math.min(2036,Math.ceil(r.measureText(e).width)+6);a+n>2044&&(a=4,o+=s),i.set(e,[a,o,n]),a+=n+6}}n.width=d4,n.height=Math.max(64,o+s),r.font=u4,r.fillStyle=`#fff`,r.textBaseline=`middle`;for(let[e,[t,n,a]]of i)r.fillText(e,t+3,n+s/2,a-6);let c=new ol(n);c.colorSpace=gt,c.anisotropy=8,c.minFilter=d,c.flipY=!1;let l={};for(let t of e)(l[t.c]??=[]).push(t);let u={},f=new ms({map:c,transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:!1});for(let[e,r]of Object.entries(l)){let a=[],o=[],c=[],l=[];for(let u of r){let r=u.t.split(`
`),d=u.st*u.px,f=d*1.18,p=u.m,m=b2(u.f).map(n=>n*(u.o?1:t(e)));r.forEach((e,t)=>{let h=i.get(e.trim());if(!h)return;let g=h[2]/l4*d,_=s/l4*d,v=u.r===0?0:u.r===2?-g:-g/2,y=((r.length-1)/2-t)*f-_/2,b=a.length/3;for(let[e,t]of[[0,0],[1,0],[1,1],[0,1]]){let r=v+e*g,i=y+t*_;a.push(p[0]*r+p[3]*i+p[9]+p[6]*.002,p[1]*r+p[4]*i+p[10]+p[7]*.002,p[2]*r+p[5]*i+p[11]+p[8]*.002),o.push((h[0]+e*h[2])/d4,(h[1]+(1-t)*s)/n.height),c.push(...m)}l.push(b,b+1,b+2,b,b+2,b+3)})}let d=new uo;d.setAttribute(`position`,new Sa(new Float32Array(a),3)),d.setAttribute(`uv`,new Sa(new Float32Array(o),2)),d.setAttribute(`color`,new Sa(new Float32Array(c),3)),d.setIndex(l);let p=new K(d,f);p.matrixAutoUpdate=!1,p.renderOrder=2,u[e]=p}return u}var p4=1e3,m4=.8,h4=(e,t,n)=>Math.min(n,Math.max(t,e)),g4=.02,_4=[.82,1,1.22],v4=class{constructor(e,t){this.r=e,this.def=t,this.stor=!0,this.scen=new mi,this.rorligt=new mi,this.las=new Sf,this.b={},this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.cell={},this.ytor=[],this.sno=[],this.slang=[],this.blixt=[0,1].map(()=>new up(0xffb070,0,14,1.9));for(let e of this.blixt)e.layers.enableAll();this.scen.add(this.blixt[0]),this.rorligt.add(this.blixt[1]),this.halo=[]}async ladda(e){await document.fonts.load(`700 30px "Sofia Sans Condensed"`,`RÅÄÖ47`).catch(()=>[]);let t=this.def,n=`./k/${t.id}/`,r=0,i=5,a=t=>t.then(t=>(e(++r/i*.45),t)),o=e=>a(this.las.loadAsync(n+e+`.webp`)).then(e=>(e.colorSpace=``,e.generateMipmaps=!0,e.minFilter=d,e.anisotropy=4,e)),[s,c,l,u]=await Promise.all([a(fetch(n+`bana.pak`).then(Sv)),o(`lj`),o(`ljr`),a(fetch(n+`sonder.bin`).then(async e=>new Uint16Array(await new Response(e.body.pipeThrough(new DecompressionStream(`deflate`))).arrayBuffer())))]),f=this.h=s.huvud,p=[],m=(e,t)=>{let n=e+(t?`f`:``);if(!this.b[n]){i++;let r;p.push(a(new Promise(e=>r=e)));let o=this.las.load(`./t/${e}.webp`,()=>r(),void 0,()=>{console.warn(`saknas`,e),r()});o.colorSpace=t?gt:``,o.flipY=!1,o.wrapS=o.wrapT=hl,o.anisotropy=this.aniso,this.b[n]=o}return this.b[n]};Y.brusbild.value=m(`brus`,!1),this.celler=f.celler,this.rum={};let h=t.ute??[0,2.5,0],g=Object.entries(f.celler).filter(([e])=>e[0]===`u`&&+e.slice(1)).map(([,e])=>e.ljus).sort((e,t)=>e-t);this.uteljus=g[g.length>>1]??.02,this.rum.ute={mitt:new V(...h),lo:new V(-1e3,-1e3,-1e3),hi:new V(p4,p4,p4),glans:h4(.25/this.uteljus,1,14),ute:!0,ljus:this.uteljus},this.lador=[];for(let[e,n]of Object.entries(f.celler)){if(!n.lo)continue;let r=t.lyft?.morkt?.[e]??(n.ute?0:g4*h4(1-(n.ljus-5e-4)/.002,0,1));n.ljus=Math.max(n.ljus,r);let i={morkt:r,mitt:new V(...n.mitt??[(n.lo[0]+n.hi[0])/2,n.lo[1]+1.6,(n.lo[2]+n.hi[2])/2]),lo:new V(...n.lo),hi:new V(...n.hi),glans:h4(.6/n.ljus,.8,14),ute:n.ute,ljus:n.ljus,eget:!0};n.ute&&(i.lo.setScalar(-1e3),i.hi.setScalar(p4)),this.rum[e]=i,this.lador.push([e,n.lo,n.hi,(n.hi[0]-n.lo[0])*(n.hi[2]-n.lo[2])+(n.ute?1e6:0)])}this.lador.sort((e,t)=>e[3]-t[3]);let _=new Float32Array(f.pal.length*8);f.pal.forEach((e,t)=>_.set([e[0],e[1],e[2],e[3],e[5],e[6],e[7],e[4]],t*8)),this.palbild=Object.assign(new dc(_,2,f.pal.length,D,v),{needsUpdate:!0}),this.pal=f.pal;let y=Ev(s,f.inst),b=y.length/12,x=Math.ceil(b/256),S=new Float32Array(768*x*4);for(let e=0;e<b;e++){let t=y.subarray(e*12,e*12+12),n=(Math.floor(e/256)*768+e%256*3)*4,[r,i,a]=[t[9],t[10],t[11]];for(let e=0;e<3;e++){let o=t[e*3],s=t[e*3+1],c=t[e*3+2],l=o*o+s*s+c*c||1;S.set([o/l,s/l,c/l,-(o*r+s*i+c*a)/l],n+e*4)}}this.instbild=Object.assign(new dc(S,768,x,D,v),{needsUpdate:!0}),this.dorrar={};let C={};for(let[e,n]of Object.entries(t.lyft?.yta??{}))Object.assign(f.mk[e].u,n);this.slang.push(c,l,this.palbild,this.instbild);for(let e of f.nat){let n=Tv(s,e),r=e.cell,i=r===`dorr`?this.cellen(...n.boundingSphere.center.toArray())??`ute`:r,a=this.rum[i]??this.rum.ute,o=!!e.attr.c,u=!!e.attr.ii,d=[e.mat,e.lj,a===this.rum.ute?`ute`:i,o,u].join(`|`),p=C[d]??=e.lj===`g`?s4(this.palbild):o4(e.mat,f.mk[e.mat]??{},{lyft:t.lyft,karta:e.lj===`k`,inst:u,instbild:this.instbild,palbild:this.palbild,farg:o,rum:a,hogst:e.lj===`k`?f.hog.karta:f.hog.horn,ljus:c,rikt:l,ute:a.ute,bild:m});t.fram?.includes(e.mat)&&(p.polygonOffset=!0,p.polygonOffsetFactor=-1,p.polygonOffsetUnits=-4),this.ytor.some(([e])=>e===p)||this.ytor.push([p,a===this.rum.ute?`ute`:i]);let h=new K(n,p);h.name=e.mat,h.matrixAutoUpdate=!1,e.lj===`g`&&(h.renderOrder=3),e.dorr?this.dorren(e.dorr).add(h):this.grupp(r).add(h)}for(let[e,t]of Object.entries(f4(f.text??[],e=>(this.celler[e]?.ljus??this.uteljus)*2.2)))this.grupp(e).add(t);this.himlen=c4(f.luft.himmel,t.himmel??1),this.scen.add(this.himlen);let w=Array.isArray(t.dis)?t.dis:b2(f.luft.dimma),T=Array.isArray(t.dis)?1:t.dis??1;Y.dis.value.set(w[0]*T,w[1]*T,w[2]*T,f.luft.dimtat*(t.distat??1)),t.sno&&(this.sno=[my(4200,[16,9,16],.0095,.9,t.sno),my(7e3,[46,15,46],.021,.62,t.sno)],this.scen.add(...this.sno)),this.halo=f.lampor.filter(e=>e[7]===`O`&&e[8]>=(t.skenfran??1.1)).sort((e,t)=>t[6]*t[8]-e[6]*e[8]).slice(0,16).map(([e,n,r,i,a,o,s,,c])=>{let l=Math.min(1.6,Math.sqrt(s*c))*(t.sken??.3);return[[e,n,r],1.2+1.5*Math.sqrt(s),[i*l,a*l,o*l]]});for(let e of[`scen`,`rorligt`])this[e].matrixWorldAutoUpdate=!0;return await Promise.all(p),t.lyft&&(this.liv=new by(this,t.lyft),this.liv.glasen(Object.values(this.cell).flatMap(e=>e.children.filter(e=>e.name===`glas`)))),this.ljussonder(u),n2(this),await this.fanga(e),t.speglar&&(this.speglar=new d2(this,t.speglar)),this}grupp(e){if(!this.cell[e]){let t=this.cell[e]=new oi;t.matrixAutoUpdate=!1,this.scen.add(t)}return this.cell[e]}dorren([e,t]){let n=this.dorrar[e]??={blad:[],v:-1,celler:null};if(!n.blad[t]){let r=new oi,i=this.h.dorrar[e][t],a=new W().set(i[0],i[3],i[6],i[9],i[1],i[4],i[7],i[10],i[2],i[5],i[8],i[11],0,0,0,1),o=Math.atan2(i[6],i[0]),s={g:r,v:o};if(Math.abs(o)>.01){let e=Math.cos(o),t=Math.sin(o),n=1-e,r=n*n+t*t;s.x=(n*i[9]+t*i[11])/r,s.z=(n*i[11]-t*i[9])/r}else s.t=[i[9],i[10],i[11]];r.matrixAutoUpdate=!1,this.scen.add(r),n.blad[t]=s,s.M=a}return n.blad[t].g}dorrarna(e){for(let t of e.dorrar){let e=this.dorrar[t.id];if(!e||e.v===t.v)continue;e.v=t.v;let n=t.v*t.v*(3-2*t.v);for(let t of e.blad)t&&(t.t?t.g.matrix.makeTranslation(t.t[0]*n,t.t[1]*n,t.t[2]*n):t.g.matrix.makeTranslation(t.x,0,t.z).multiply(y4.makeRotationY(t.v*n)).multiply(b4.makeTranslation(-t.x,0,-t.z)),t.g.matrixWorldNeedsUpdate=!0)}if(!this.dk){this.dk=!0;for(let t of e.dorrar){let e=this.dorrar[t.id];e&&(e.celler=[-.5,.5].map(e=>this.cellen(t.x+(t.led===`z`?0:e),t.y+1.2,t.z+(t.led===`z`?e:0))))}this.sedd=null}}cellen(e,t,n){for(let[r,i,a]of this.lador)if(e>i[0]&&e<a[0]&&n>i[2]&&n<a[2]&&t>i[1]-.4&&t<a[1]+.2)return r;let[r,i,a]=this.h.rutnat,o=`u`+(1e3+Math.floor((n-i)/a)*40+Math.floor((e-r)/a));return this.celler[o]?o:null}itrappa(e){let t=this.bana;if(!t)return!1;for(let n of t.k.trappor)if(e.x>n.b[0]-1.2&&e.x<n.b[2]+1.2&&e.z>n.b[1]-1.2&&e.z<n.b[3]+1.2&&e.y>t.y[n.fran]&&e.y<t.y[n.till]+2.2)return!0;for(let n of t.k.hus)if((n[2]-n[0])*(n[3]-n[1])<150&&e.y>-.5&&e.y<2.5&&e.x>n[0]-4&&e.x<n[2]+4&&e.z>n[1]-4&&e.z<n[3]+4)return t.k.trappor.some(e=>e.b[0]>n[0]&&e.b[2]<n[2]&&e.b[1]>n[1]&&e.b[3]<n[3]);return this.cellen(e.x,e.y,e.z)?.[0]===`u`&&t.inne(e.x,e.z,e.y-1.5)}se(e,t=!1){let n=[];if(!t&&!this.itrappa(e)){for(let[t,r,i]of this.lador)e.x>r[0]-m4&&e.x<i[0]+m4&&e.z>r[2]-m4&&e.z<i[2]+m4&&e.y>r[1]-.6&&e.y<i[1]+.6&&n.push(t);let t=this.cellen(e.x,e.y,e.z);t&&!n.includes(t)&&n.push(t)}let r=n.join();if(r===this.sedd)return;this.sedd=r;let i=null;if(n.length){i=new Set([`bort`,`dorr`]);for(let e of n){i.add(e);for(let t of this.celler[e].syn)i.add(t)}}this.synlig=i;for(let[e,t]of Object.entries(this.cell))t.visible=!i||i.has(e);for(let e of Object.values(this.dorrar)){let t=!i||!e.celler||e.celler.some(e=>!e||i.has(e));for(let n of e.blad)n&&(n.g.visible=t)}}syns(e){if(!this.synlig)return!0;let t=this.cellen(e.x,e.y+1,e.z);return!t||this.synlig.has(t)}exponering(e,t){let n=this.def,r=this.rum[e]??this.rum.ute,i=n.exp?.[e]??h4((r.ute?n.expute??1:n.expinne??1)*1.02*r.ljus**-.55,1,r.ute?9:8);return t?Math.max(.9,i*h4((r.ljus/Math.max(this.ljusvid(t),1e-4))**.42,r.ute?.36:.7,1.45)):i}ljusvid(e){let t=this.h.sonder,n=0;for(;t[n+1]&&e.y>=t[n+1].lo[1]-1;)n++;let r=t[n],[i,a,o]=r.n,s=this.luft[n],c=h4(Math.round((e.x-r.lo[0])/r.steg[0]),1,i-2),l=h4(Math.round((e.y-r.lo[1])/r.steg[1]),0,a-1),u=h4(Math.round((e.z-r.lo[2])/r.steg[2]),1,o-2),d=0;for(let[e,t,n]of[[0,0,.4],[1,0,.15],[-1,0,.15],[0,1,.15],[0,-1,.15]]){let r=(((u+t+1)*a+l)*i+c+e)*4;d+=n*(.2126*va.fromHalfFloat(s[r])+.7152*va.fromHalfFloat(s[r+1])+.0722*va.fromHalfFloat(s[r+2]))}return d*.2821}platsen(e){let t=this.cellen(e.x,e.y,e.z),n=this.rum[t];return n?.eget&&!n.ute?{rum:t,inne:!0}:{rum:n?.eget?t:`ute`,inne:!1}}async fanga(e){let t=this.r;t.autoClear=!0;let n=new Sm(t),r=n.fromScene(new mi,0,.1,10,{size:128});for(let[e]of this.ytor)e.envMap=r.texture;let i=new th(128,{type:y,generateMipmaps:!0,minFilter:d}),a=new hp(.05,400,i);this.env={};for(let e of this.sno)e.visible=!1;let o=[];this.def.speglar&&this.scen.traverse(e=>{e.name===this.def.speglar.yta&&(e.visible=!1,o.push(e))});let s=Object.keys(this.rum);this.se(null,!0),e(.9,14),await new Promise(e=>setTimeout(e,40));{let e=new cp;t.setRenderTarget(i),await t.compileAsync(this.scen,e),t.setRenderTarget(null)}e(.92);for(let r=0;r<2;r++){let o={},c=performance.now();for(let e of s)a.position.copy(this.rum[e].mitt),this.se(a.position),a.update(t,this.scen),o[e]=n.fromCubemap(i.texture),performance.now()-c>60&&(await new Promise(e=>setTimeout(e)),c=performance.now());for(let[e,t]of this.ytor)e.envMap=o[t].texture;e(.95+r*.05);for(let e of Object.values(this.env))e.dispose();this.env=o}for(let e of[...this.sno,...o])e.visible=!0;t.autoClear=!1,i.dispose(),n.dispose(),r.dispose(),this.sedd=void 0,this.env=new Proxy(this.env,{get:(e,t)=>e[t]??e.ute}),this.rum=new Proxy(this.rum,{get:(e,t)=>e[t]??e.ute})}ljussonder(e){let t=0,n=this.h.sonder;this.luft=[],n.forEach((r,i)=>{let[a,o,s]=r.n,[c,u,d]=r.steg,f=new bv(c*(a-1),u*(o-1),d*(s-1),a,o,s),p=a*o*(s+2)*7*4;f.position.set(r.lo[0]+c*(a-1)/2,r.lo[1]+u*(o-1)/2,r.lo[2]+d*(s-1)/2),f.layers.enableAll(),this.luft.push(e.subarray(t,t+p));for(let n of Object.values(this.rum))if(n.morkt)for(let i=0;i<s;i++)for(let s=0;s<o;s++)for(let l=0;l<a;l++){let f=r.lo[0]+c*l,p=r.lo[1]+u*s,m=r.lo[2]+d*i;if(f<n.lo.x||f>n.hi.x||p<n.lo.y||p>n.hi.y||m<n.lo.z||m>n.hi.z)continue;let h=t+(((i+1)*o+s)*a+l)*4;for(let t=0;t<3;t++)e[h+t]=va.toHalfFloat(va.fromHalfFloat(e[h+t])+n.morkt*_4[t]/.2821)}let m=new ir(e.subarray(t,t+p),a,o,(s+2)*7);t+=p,m.type=y,m.format=D,m.minFilter=m.magFilter=l,m.needsUpdate=!0,f.texture=m,f.updateBoundingBox();let h=i?r.lo[1]-1:-1e9,g=n[i+1]?n[i+1].lo[1]-1:1e9;f.boundingBox.containsPoint=e=>e.y>=h&&e.y<g,this.rorligt.add(f),f.updateMatrixWorld(!0),this.slang.push(m)})}rita_skugga(e,t=0){r2(this,e,t-.42)}stega(e,t,n,r){Y.tid.value=e,this.liv?.stega(e,t,n,r);for(let n of this.sno)n.visible=!this.synlig||this.def.sno.alltid||[...this.synlig].some(e=>e[0]===`u`),n.stega(e,t)}slapp(){this.speglar?.slapp(),this.liv?.slapp();for(let e of[this.scen,this.rorligt])e.traverse(e=>{e.geometry?.dispose();for(let t of[e.material].flat())t?.dispose?.()});for(let e of[...Object.values(this.b),...this.slang,this.skt])e?.dispose();for(let e of Object.values({...this.env}))e.dispose();this.scen.clear(),this.rorligt.clear()}},y4=new W,b4=new W,x4=`{ float dd = max(0.0, distance(vVarld, cameraPosition) - 3.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, dis.rgb, step(50.0, rumHi.y) * (1.0 - exp(-dd * dis.w * exp(-max(0.0, vVarld.y - 2.0) * 0.045)))); }`,S4=new Sf,C4=(e,t,n=8)=>S4.loadAsync(`./f/`+e+`.webp`).then(e=>(e.colorSpace=t?gt:``,e.anisotropy=n,e));function w4(e,t,n,r,{vav:i=0,rum:a,lyft:o}){let s=new Td({map:e,roughness:1,metalness:1}),c={nbild:{value:t},abild:{value:n},tygn:{value:r},vav:{value:i},rumMitt:{value:a.mitt},rumLo:{value:a.lo},rumHi:{value:a.hi},dis:Y.dis,fram:{value:0}};return o&&Object.assign(c,Object.fromEntries([`rorA`,`rorB`,`rorn`,`siren`,`larm`,`larmv`,`fyll`,`tagsken`].map(e=>[e,Y[e]])),{luft:{value:new U}}),s.userData.u=c,s.onBeforeCompile=e=>{Object.assign(e.uniforms,c),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSx; varying vec3 vSy; varying vec3 vSz; varying vec3 vVila; varying vec3 vVarld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      mat3 sk3 = normalMatrix;
      #ifdef USE_SKINNING
        sk3 = normalMatrix * mat3(skinMatrix); // skinMatrix har redan bindMatrix och dess invers i sig
      #endif
      vSx = sk3[0]; vSy = sk3[1]; vSz = sk3[2]; vVila = position;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vVarld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSx; varying vec3 vSy; varying vec3 vSz; varying vec3 vVila; varying vec3 vVarld; uniform sampler2D nbild; uniform sampler2D abild; uniform sampler2D tygn; uniform vec4 dis; uniform float vav; uniform vec3 rumMitt; uniform vec3 rumLo; uniform vec3 rumHi; vec3 arm;`+(o?`
uniform float fram; uniform vec4 fyll, luft;
`+_y:``)).replace(`#include <roughnessmap_fragment>`,`arm = texture2D(abild, vMapUv).rgb; float roughnessFactor = clamp(arm.g, 0.08, 1.0);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = arm.b;`).replace(`#include <normal_fragment_maps>`,`vec3 on = normalize(texture2D(nbild, vMapUv).xyz * 2.0 - 1.0);
        #ifdef VAV
        { float fw = length(fwidth(vVila)); float nara = clamp(1.0 - fw * 420.0, 0.0, 1.0) * vav * smoothstep(0.5, 0.75, arm.g); if (nara > 0.01) { vec3 w = pow(abs(on), vec3(5.0)); w /= w.x + w.y + w.z; vec3 p = vVila * 4.2; vec2 a1 = texture2D(tygn, p.zy).xy * 2.0 - 1.0, a2 = texture2D(tygn, p.xz).xy * 2.0 - 1.0, a3 = texture2D(tygn, p.xy).xy * 2.0 - 1.0; on = normalize(on + (w.x * vec3(0.0, a1.y, a1.x) + w.y * vec3(a2.x, 0.0, a2.y) + w.z * vec3(a3.x, a3.y, 0.0)) * nara); } }
        #endif
        normal = normalize(mat3(vSx, vSy, vSz) * on);`).replace(`#include <lights_fragment_maps>`,`#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
        { vec3 wV = inverseTransformDirection(geometryViewDir, viewMatrix); vec3 wn = inverseTransformDirection(geometryNormal, viewMatrix); vec3 r = reflect(-wV, wn); r = normalize(mix(r, wn, material.roughness * material.roughness)); vec3 f1 = (rumHi - vVarld) / r, f2 = (rumLo - vVarld) / r; vec3 fm = max(f1, f2); float fa = clamp(min(min(fm.x, fm.y), fm.z), 0.0, 40.0); vec3 rb = rumHi.y > 50.0 ? r : vVarld + r * fa - rumMitt; radiance += textureCubeUV(envMap, rb, material.roughness).rgb * envMapIntensity * smoothstep(0.1, 0.8, arm.r) * mix(1.0, 0.3, smoothstep(0.35, 0.7, arm.g) * (1.0 - arm.b)); }
        #endif`+(o?`
        { vec3 wn = inverseTransformDirection(geometryNormal, viewMatrix); float sl = rorslack(vVarld), nv = max(dot(geometryNormal, geometryViewDir), 0.0); irradiance = max(irradiance, 0.0); irradiance = mix(vec3(dot(irradiance, vec3(0.36, 0.44, 0.20))), irradiance, 0.42); /* ljuset i luften är grovt: bredvid en röd balk blev vapnet grönt */ irradiance *= sl; radiance *= sl; irradiance += larmljus(vVarld, wn) * PI;
          irradiance += fram * fyll.x * vec3(0.90, 0.98, 1.06) * (0.62 + 0.38 * wn.y) * PI; totalEmissiveRadiance += fram * fyll.y * vec3(0.80, 0.95, 1.10) * pow(1.0 - nv, 3.0) * (0.35 + 0.65 * smoothstep(-0.3, 0.8, wn.y)) * arm.r; } // figurerna får en svag kant av ljus, så att de skiljs från väggen bakom`:``)).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
`+(o?`{ float dd = max(0.0, distance(vVarld, cameraPosition) - 5.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, luft.rgb, 1.0 - exp(-dd * luft.w)); }`:x4)).replace(`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= arm.r; reflectedLight.directDiffuse *= mix(1.0, arm.r, 0.5);`)},i&&(s.defines={...s.defines,VAV:``}),s.customProgramCacheKey=()=>`kropp`+(i?`v`:``)+(o?`l`:``),s}var T4=[`vakt1`,`vakt2`,`tekniker1`,`tekniker2`,`armar`],E4=class{constructor(e){this.v=e,this.fig={},this.vap={}}async ladda(e){let t=t=>t.then(t=>(e?.(),t)),n=async e=>{let[n,r,i,a]=await Promise.all([t(fetch(`./f/${e}.pak`).then(Sv)),t(C4(e+`_d`,!0)),t(C4(e+`_n`)),t(C4(e+`_a`))]);return{pak:n,d:r,n:i,a}},[r,i,...a]=await Promise.all([fetch(`./f/ror.pak`).then(Sv),C4(`tyg_n`),...T4.map(n),...[`karbin`,`vapen2`].map(n)]);i.wrapS=i.wrapT=hl,this.tyg=i,this.ror={};for(let[e,t]of Object.entries(r.huvud.ror))this.ror[e]={...t,X:Ev(r,t.data),k:t.data.k,nb:t.ben.length};for(let[e,t]of T4.entries()){let n=a[e],r={};for(let e of n.pak.huvud.nat)r[e.namn]=Tv(n.pak,e);this.fig[t]={...n,delar:r};for(let e of[`bryn`,`har`])r[e]&&(this.fig[t][e]=await C4(`${t}-${e}`,!0))}for(let[e,t]of[`karbin`,`vapen2`].entries()){let n=a[e+T4.length];this.vap[t]={...n,delar:n.pak.huvud.nat.map(e=>[e.namn,Tv(n.pak,e),e.plats])}}return this}ljus(e,t){e.envMap=this.v.env[t].texture;let n=this.v.rum[t],r=e.userData.u;if(r&&(r.rumMitt.value=n.mitt,r.rumLo.value=n.lo,r.rumHi.value=n.hi,r.luft)){let e=Math.min(.2,n.ljus??.1),t=n.ute?null:this.v.def.lyft.dis;t?r.luft.value.set(e*t[0],e*t[1],e*t[2],t[3]):r.luft.value.copy(Y.dis.value)}}vapen(e){let t=this.vap[e],n=new oi,r=w4(t.d,t.n,t.a,this.tyg,{rum:this.v.rum.ute,lyft:!!this.v.def?.lyft});this.ljus(r,`ute`),n.del={};for(let[e,i,a]of t.delar){let t=new K(i,e===`lins`?new Td({color:1715248,roughness:.05,metalness:.1,transparent:!0,opacity:.16,depthWrite:!1,envMap:this.v.env.ute.texture,envMapIntensity:.6}):r);t.position.set(...a),n.add(t),n.del[e]=t}return n.mat=r,n}},e3=new dn,t3=new dn,n3=new V,r3=class extends oi{constructor(e,t,n,r){super(),this.f=e;let i=e.fig[t],a=this.R=e.ror[n];this.ben=a.ben.map(([e,t,...n])=>{let r=new uc;return r.name=e,r.position.set(n[0],n[1],n[2]),r.quaternion.set(n[3],n[4],n[5],n[6]),r}),a.ben.forEach(([,e],t)=>e>=0&&this.ben[e].add(this.ben[t])),this.rot=this.ben[0],this.add(this.rot),this.ix=Object.fromEntries(a.ben.map(([e],t)=>[e,t])),this.rot.updateMatrixWorld(!0);let o=i.inv??=this.ben.map(e=>new W().copy(e.matrixWorld).invert());this.skelett=new mc(this.ben,o),this.mat=w4(i.d,i.n,i.a,e.tyg,{vav:t===`armar`?1.1:.5,rum:e.v.rum.ute,lyft:!!e.v.def?.lyft}),e.v.def?.lyft&&t!==`armar`&&(this.mat.userData.u.fram.value=1,this.mat.color.setScalar(e.v.def.lyft.klader??1.5)),this.mat.envMap=e.v.env.ute.texture,this.nat=[];for(let[e,t]of Object.entries(i.delar)){let n=new lc(t,e===`bryn`||e===`har`?new Td({map:i[e],alphaTest:.35,side:2,roughness:.75,color:e===`har`?0x9a9288:5589052,envMapIntensity:0}):this.mat);n.bind(this.skelett,new W),n.frustumCulled=!1,n.layers.enable(1),this.add(n),this.nat.push(n)}r&&(this.vapen=e.vapen(r),(a.hand?this.ben[this.ix.hand_r]:this).add(this.vapen),this.vapen.traverse(e=>e.layers.enable(1))),this.spar=[],this.extra=null,this.med=this.vapen?[[3,this.vapen]]:[]}spela(e,{tid:t=0,ton:n=.22,takt:r=1}={}){let i=this.spar[0];i?.k===e?i.takt=r:(this.spar.unshift({k:e,t,v:+!this.spar.length,ton:n,takt:r}),this.spar.length>3&&this.spar.pop())}get nu(){return this.spar[0]}slut(){let e=this.spar[0],[,t,,n]=this.R.klipp[e.k];return!n&&e.t>=(t-1)/30}stega(e){let t=this.R,n=t.nb;for(let t of this.spar)t.t+=e*t.takt;let r=this.spar[0];r.v=Math.min(1,r.v+e/r.ton),r.v>=1&&(this.spar.length=1);for(let e=this.spar.length-1,r=!0;e>=0;e--,r=!1){let i=this.spar[e],[a,o,,s]=t.klipp[i.k],c=i.t*30;c=s?(c%o+o)%o:Math.min(Math.max(c,0),o-1);let l=Math.floor(c),u=c-l,d=(a+l)*t.k,f=(a+(s?(l+1)%o:Math.min(l+1,o-1)))*t.k,p=r?1:i.v*i.v*(3-2*i.v),m=t.X;for(let e=0;e<n;e++){let t=e*4;e3.set(m[d+t],m[d+t+1],m[d+t+2],m[d+t+3]),t3.set(m[f+t],m[f+t+1],m[f+t+2],m[f+t+3]),e3.slerp(t3,u).normalize(),r?this.ben[e].quaternion.copy(e3):this.ben[e].quaternion.slerp(e3,p)}let h=n*4;n3.set(m[d+h]+(m[f+h]-m[d+h])*u,m[d+h+1]+(m[f+h+1]-m[d+h+1])*u,m[d+h+2]+(m[f+h+2]-m[d+h+2])*u);let g=this.ben[this.ix.pelvis].position;r?g.copy(n3):g.lerp(n3,p);for(let[e,t]of this.med){let n=h+e;n3.set(m[d+n]+(m[f+n]-m[d+n])*u,m[d+n+1]+(m[f+n+1]-m[d+n+1])*u,m[d+n+2]+(m[f+n+2]-m[d+n+2])*u),e3.set(m[d+n+3],m[d+n+4],m[d+n+5],m[d+n+6]),t3.set(m[f+n+3],m[f+n+4],m[f+n+5],m[f+n+6]),e3.slerp(t3,u).normalize(),r?(t.position.copy(n3),t.quaternion.copy(e3)):(t.position.lerp(n3,p),t.quaternion.slerp(e3,p))}this.bild_i=d,this.bild_j=f,this.bild_f=u}this.extra?.(this)}varldsvrid(e,t,n){let r=this.ben[this.ix[e]],i=e3.identity();for(let e=r.parent;e&&e!==this;e=e.parent)i.premultiply(e.quaternion);t3.setFromAxisAngle(t,n);let a=i.clone().invert().multiply(t3).multiply(i);r.quaternion.premultiply(a)}},i3={skott_dampad:4,skott_vakt:4,ned_plat:3,ned_sno:3,ned_tra:3,ned_vagg:3,traff:3,fall:3,forbi:3,hort:2,hylsa_betong:4,tyg:3,mag_in:0,mag_ut:0,slutstycke:0,klick:0,dorr_upp:0,dorr_igen:0,radio_pa:0,radio_av:0,granatstuds:3,glaskross:3,granatsmall:0,tjut:0,lampkross:0},a3=[`granatstuds`,`glaskross`,`granatsmall`,`tjut`,`lampkross`],o3={betong:6,sno:6,galler:5,tra:6,sten:6,is:6,matta:6},s3=.6,c3=class{constructor(){this.b={},this.volym=.9,this.mvolym=.7,this.niva=1}async ladda(){this.rå={},await Promise.all(Object.entries(i3).filter(([e])=>!a3.includes(e)).flatMap(([e,t])=>t?Array.from({length:t},(t,n)=>`${e}_${n+1}`):[e]).map(async e=>{this.rå[e]=await(await fetch(`./l/${e}.mp3`)).arrayBuffer()}))}async bana(e){for(let t of e.steg)i3[`steg_`+t]=o3[t];let t=[...e.steg.flatMap(e=>Array.from({length:o3[e]},(t,n)=>`steg_${e}_${n+1}`)),e.ute[0],e.inne[0],...(e.platser??[]).map(e=>e[0]),...e.extra??[],...e.extra?a3.flatMap(e=>i3[e]?[1,2,3].map(t=>`${e}_${t}`):[e]):[]].filter(e=>!this.b[e]&&!this.rå[e]);this.plats=e,await Promise.all([...new Set(t)].map(async e=>{let t=await(await fetch(`./l/${e}.mp3`)).arrayBuffer();this.klar?this.b[e]=await this.c.decodeAudioData(t):this.rå[e]=t})),this.klar&&this.slingor()}slingor(){let e=this.c,t=this.plats;for(let e of this.gar??[]){try{e.stop?.()}catch{}e.disconnect()}this.gar=[],this.slinga={};let n=(t,n,r)=>{let i=e.createBufferSource();i.buffer=this.b[t],i.loop=!0;let a=e.createGain();return a.gain.value=n,i.connect(a).connect(r),i.start(0,Math.random()*(i.buffer?.duration??0)),this.gar.push(i,a),a};this.slinga={vind:n(t.ute[0],0,this.dov),inne:n(t.inne[0],0,this.dov)};for(let[e,r,i,a,o,s]of t.platser??[]){let t=this.panna({x:r,y:i,z:a},s);this.gar.push(t),n(e,o,t)}}larm(e){this.tystLarm();let t=this.c,n=this.b.larmsignal;if(!t||!n)return;let r=this.larmg=t.createGain(),i=t.currentTime;r.gain.setValueAtTime(.5,i),r.gain.setTargetAtTime(.1,i+6,2.2),r.connect(this.dov),this.larms=e.slice(0,12).map(([e,a,o],s)=>{let c=t.createBufferSource();return c.buffer=n,c.loop=!0,c.connect(this.panna({x:e,y:a,z:o},5,r)),c.start(i,s*1.7%n.duration),c})}tystLarm(){for(let e of this.larms??[])try{e.stop()}catch{}this.larms=null,this.larmg?.disconnect(),this.larmg=null}tagljud(e,t=1,n=`tomtag`,r=1){let i=this.c,a=this.b[n];if(!e){if(this.tl){let e=this.tl;this.tl=null,e.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>{try{e.s.stop()}catch{}e.p.disconnect()},2500)}return}if(!i||!a)return;if(!this.tl){let t=i.createBufferSource(),n=i.createGain(),r=this.panna(e,6);t.buffer=a,t.loop=!0,t.loopStart=.3,t.loopEnd=Math.min(9.3,a.duration-.2),n.gain.value=0,t.connect(n).connect(r),t.start(0,.3),this.tl={s:t,g:n,p:r}}let o=this.tl,s=i.currentTime;o.p.positionX.setTargetAtTime(e.x,s,.05),o.p.positionY.setTargetAtTime(e.y,s,.05),o.p.positionZ.setTargetAtTime(e.z,s,.05),o.g.gain.setTargetAtTime(t*1.3,s,.4),o.s.playbackRate.setTargetAtTime(r,s,.3)}dova(e){this.dovt=Math.max(this.dovt??0,(this.c?.currentTime??0)+e)}async banmusik(e){for(let e of Object.values(this.bm??{})){try{e.s?.stop()}catch{}e.g.disconnect()}this.bm=null;let t=this.bmnr=(this.bmnr??0)+1;if(this.ton=null,!e)return;let n=await Promise.all(e.map(async([e,t])=>[e,t,await(await fetch(`./l/${e}.mp3`)).arrayBuffer()]));t===this.bmnr&&(this.bmrå=n,this.c&&this.banmusiken())}async banmusiken(){let e=this.c,t=this.bmrå;if(!t)return;this.bmrå=null;let n=this.bmnr,r={};for(let[n,i,a]of t){let t=e.createBufferSource(),o=e.createGain(),s=e.createBiquadFilter();t.buffer=await e.decodeAudioData(a),s.type=`lowpass`,s.frequency.value=18e3,o.gain.value=0,t.loop=!0,t.loopStart=.3,t.loopEnd=.3+i,t.connect(s).connect(o).connect(this.tak),r[n]={s:t,g:o,f:s}}if(n===this.bmnr){for(let e of Object.values(r))e.s.start();this.bm=r,this.stamning(this.ton,1)}}stamning(e,t){this.ton=e;let n=this.bm;if(!n)return;let r=this.c.currentTime,[i,a,o]={lugn:[.5,0,420],jagad:[.1,.6,420],strid:[0,.9,18e3]}[e]??[0,0,420],s=t??(e===`strid`?.5:3);n.lugn.g.gain.setTargetAtTime(i*this.mvolym,r,s/3),n.strid.g.gain.setTargetAtTime(a*this.mvolym,r,s/3),n.strid.f.frequency.setTargetAtTime(o,r,s/3)}async laddaMusik(){let e=await(await fetch(`./l/musik.mp3`)).arrayBuffer();this.mrå=e,this.c&&this.slingan()}async slingan(){if(!this.mrå||this.m)return;let e=this.c,t=this.m=e.createBufferSource(),n=this.mrå;this.mrå=null,t.buffer=await e.decodeAudioData(n),t.loop=!0,t.loopStart=.3,t.loopEnd=74.146168,t.connect(this.mg),t.start()}musik(e,t=1.2){this.niva=e,this.mg&&this.mg.gain.setTargetAtTime(e*this.mvolym,this.c.currentTime,t/3)}sattMusik(e){this.mvolym=e,this.musik(this.niva,.1),this.stamning(this.ton,.1)}async borja(){if(this.c){this.c.resume(),this.tyst(!1);return}let e=this.c=new AudioContext({latencyHint:`interactive`});this.ut=e.createGain(),this.ut.gain.value=this.volym;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.002,t.release.value=.16,this.taket(),this.ut.connect(t).connect(this.tak),this.mg=e.createGain(),this.mg.gain.value=0,this.mg.connect(this.tak),this.musik(this.niva,2.5),this.slingan(),this.banmusiken(),this.dov=e.createBiquadFilter(),this.dov.type=`lowpass`,this.dov.frequency.value=2e4,this.dov.connect(this.ut),this.eko={};for(let[t,n,r,i]of[[`inne`,.55,7,.34],[`ute`,1.9,2.6,.16]]){let a=e.createBuffer(2,e.sampleRate*n,e.sampleRate);for(let n=0;n<2;n++){let i=a.getChannelData(n),o=0;for(let n=0;n<i.length;n++){let a=n/e.sampleRate;o+=(Math.random()*2-1-o)*(t===`inne`?.55:.22),i[n]=o*Math.exp(-a*r)*(t===`ute`?Math.min(1,a*7):1)}}let o=e.createConvolver();o.buffer=a;let s=e.createGain();s.gain.value=i,o.connect(s).connect(this.dov),this.eko[t]=o}await Promise.all(Object.entries(this.rå).map(async([t,n])=>{this.b[t]=await e.decodeAudioData(n)})),this.rå={},this.klar=!0,this.plats&&this.slingor()}taket(){let e=this.c,t=e.createDynamicsCompressor(),n=e.createWaveShaper();this.tak=e.createGain(),this.tak.gain.value=.77,t.threshold.value=-4,t.knee.value=0,t.ratio.value=20,t.attack.value=.001,t.release.value=.12,n.curve=Float32Array.from({length:2049},(e,t)=>{let n=t/1024-1,r=Math.abs(n);return Math.sign(n)*(r<.7?r:.7+.28*Math.tanh((r-.7)/.28))}),this.tak.connect(t).connect(n).connect(e.destination)}panna(e,t=2,n=this.dov){let r=this.c.createPanner();return r.panningModel=`HRTF`,r.distanceModel=`inverse`,r.refDistance=t,r.rolloffFactor=1.25,r.positionX.value=e.x,r.positionY.value=e.y,r.positionZ.value=e.z,r.connect(n),r}spela(e,{p:t=null,styrka:n=1,ton:r=.05,ref:i=2,dolt:a=!1,eko:o=1}={}){let s=this.c;if(!s)return;let c=i3[e],l=1+Math.floor(Math.random()*(c||1));c>1&&this[`s_`+e]===l&&(l=l%c+1),this[`s_`+e]=l;let u=this.b[c?`${e}_${l}`:e];if(!u)return;let d=s.createBufferSource();d.buffer=u,d.playbackRate.value=1+(Math.random()-.5)*2*r;let f=s.createGain();f.gain.value=n;let p=d;if(a){let e=s.createBiquadFilter();e.type=`lowpass`,e.frequency.value=900,p=d.connect(e),f.gain.value*=.7}if(p.connect(f),t?f.connect(this.panna(t,i)):f.connect(this.dov),o){let e=s.createGain(),n=t&&this.o?Math.hypot(t.x-this.o.x,t.z-this.o.z):0;e.gain.value=o/(1+n*.12),f.connect(e).connect(this.eko[this.inne?`inne`:`ute`])}return d.start(),d}lyssna(e,t,n){let r=this.c;if(!r)return;this.o=e.position,this.inne=t;let i=r.listener,a=e.matrixWorld.elements,o=r.currentTime;if(i.positionX)for(let[e,t]of[[`positionX`,a[12]],[`positionY`,a[13]],[`positionZ`,a[14]],[`forwardX`,-a[8]],[`forwardY`,-a[9]],[`forwardZ`,-a[10]],[`upX`,a[4]],[`upY`,a[5]],[`upZ`,a[6]]])i[e].value=t;else i.setPosition(a[12],a[13],a[14]),i.setOrientation(-a[8],-a[9],-a[10],a[4],a[5],a[6]);this.slinga?.vind.gain.setTargetAtTime((t?.16:1)*this.plats.ute[1]*s3,o,.35),this.slinga?.inne.gain.setTargetAtTime(t?this.plats.inne[1]*s3:0,o,.35),this.dov.frequency.setTargetAtTime(o<(this.dovt??0)?500:n<35?1400+n*60:2e4,o,o<(this.dovt??0)?.02:.12)}satt(e){this.volym=e,this.ut&&!this.tyst_&&(this.ut.gain.value=e)}tyst(e){this.tyst_=e,this.c&&this.ut.gain.setTargetAtTime(e?0:this.volym,this.c.currentTime,.05)}},l3=e=>document.getElementById(e),u3=class{constructor(){this.t={},this.riktn=[],this.sk=0,this.sp=7}satt(e,t){this.t[e]!==t&&(this.t[e]=t,l3(e).textContent=t)}bana(e){this.def=e,l3(`hud`).classList.toggle(`strid`,!!e.strid)}uppgift(e){this.satt(`uppg`,e===0?this.def.hitta:e===2?this.def.tva:this.def.en)}text(e,t=3.5){l3(`undertext`).textContent=e,l3(`undertext`).classList.add(`syns`),this.ut=t}traff(e){let t=l3(`marke`);t.className=e?`dod`:`pa`,t.offsetWidth,t.classList.add(`ga`),this.mt=.22}ont(e){let t=document.createElement(`i`);t.style.transform=`rotate(${e}rad)`,l3(`riktning`).append(t),setTimeout(()=>t.remove(),900)}stega(e,t,n){let r=t.spelare;this.satt(`mag`,String(r.mag)),this.satt(`reserv`,String(r.reserv)),l3(`mag`).classList.toggle(`lag`,r.mag<=7),this.satt(`laddar`,r.ladd>0?`Laddar om`:r.mag===0?r.reserv?`R laddar om`:`Slut`:``);let i=Math.round(r.halsa);this.t.h!==i&&(this.t.h=i,l3(`halsa`).style.transform=`scaleX(${i/100})`,l3(`halsa`).classList.toggle(`lag`,i<35));let a=5+Math.min(1,r.fart/4)*9+r.huk*-2+Math.max(0,r.hallt)*50;this.sp+=(a-this.sp)*(1-Math.exp(-e*16));let o=Math.max(0,1-r.sikte*2.5)*(r.spring||r.ladd>0?.25:1),s=l3(`kors`).style;s.opacity=o.toFixed(2),s.setProperty(`--s`,this.sp.toFixed(1)+`px`),this.satt(`kan`,n?n.typ===`dorr`?n.oppen?`Stäng dörren`:`Öppna dörren`:this.def.saker:``),l3(`gor`).hidden=!n,t.led?.ut?this.satt(`uppg`,`Ta dem `+t.led.ut.namn):this.uppgift(t.tekniker.filter(e=>e.trygg).length),this.ut>0&&(this.ut-=e)<=0&&l3(`undertext`).classList.remove(`syns`),this.mt>0&&(this.mt-=e)<=0&&(l3(`marke`).className=``)}},d3=(e,t,n)=>Math.min(n,Math.max(t,e)),f3=2,p3=.55,m3=.5,h3=new WeakMap,g3=class{constructor(e,t={}){this.k=e,this.def=t,this.stor=!0,this.omr=e.omr,this.van=e.vaningar,this.y=Object.fromEntries(e.vaningar),this.x0=e.omr[0]-6,this.z0=e.omr[1]-6,this.nx=Math.ceil((e.omr[2]+6-this.x0)/f3),this.nz=Math.ceil((e.omr[3]+6-this.z0)/f3),this.fack=Array.from({length:this.nx*this.nz},()=>[]),this.varv=0;for(let t of e.lador)this.lagg({x0:t[0],x1:t[1],y0:t[2],y1:t[3],z0:t[4],z1:t[5],vad:t[6],sort:e.slag[t[7]],v:0});this.dorrar=e.dorrar.map(e=>{let t=e.w/2,n=e.led===`z`?{x0:e.x-t,x1:e.x+t,z0:e.z-.05,z1:e.z+.05}:{x0:e.x-.05,x1:e.x+.05,z0:e.z-t,z1:e.z+t},r={...e,v:+!!e.oppen,mal:+!!e.oppen,dorr:null};return r.dorr=this.lagg({...n,y0:e.y-.02,y1:e.y+e.h,vad:e.oppen?0:7,sort:e.typ===`glas`||e.typ===`skjut`?`glas`:`plat`,v:0,dorr:r}),r}),this.rumlista=e.rum.map(e=>({...e,y:this.y[e.plan]??0})).sort((e,t)=>+!!e.oppet-!!t.oppet||(e.b[2]-e.b[0])*(e.b[3]-e.b[1])-(t.b[2]-t.b[0])*(t.b[3]-t.b[1])),this.nat()}lagg(e){let t=d3(Math.floor((e.x0-p3-this.x0)/f3),0,this.nx-1),n=d3(Math.floor((e.x1+p3-this.x0)/f3),0,this.nx-1),r=d3(Math.floor((e.z0-p3-this.z0)/f3),0,this.nz-1),i=d3(Math.floor((e.z1+p3-this.z0)/f3),0,this.nz-1);for(let a=r;a<=i;a++)for(let r=t;r<=n;r++)this.fack[a*this.nx+r].push(e);return e}vid(e,t){let n=Math.floor((e-this.x0)/f3),r=Math.floor((t-this.z0)/f3);return n<0||r<0||n>=this.nx||r>=this.nz?[]:this.fack[r*this.nx+n]}stega(e){for(let t of this.dorrar)t.v!==t.mal&&(t.v=t.mal>t.v?Math.min(t.mal,t.v+e*2.3):Math.max(t.mal,t.v-e*1.9),t.dorr.vad=t.v>.45?0:7)}siktad(e,t){let n=null,r=1e9;for(let i of this.dorrar){if(Math.abs(i.y+1.5-e.y)>1.4)continue;let a=i.w/2-.12,o=i.led===`z`,s=o?d3(e.x,i.x-a,i.x+a)-e.x:i.x-e.x,c=o?i.z-e.z:d3(e.z,i.z-a,i.z+a)-e.z,l=Math.hypot(s,c);l<1.7&&l<r&&(s*t.x+c*t.z)/(l||1)>.5&&(r=l,n=i)}return n}vaxla(e,t){return e.last?`last`:e.mal>0&&t.some(t=>Math.abs(t.y-e.y)<1&&(e.led===`z`?Math.abs(t.z-e.z)<.34&&Math.abs(t.x-e.x)<e.w/2+.3:Math.abs(t.x-e.x)<.34&&Math.abs(t.z-e.z)<e.w/2+.3))?null:(e.mal=e.mal>0?0:1,e.mal?`dorr_upp`:`dorr_igen`)}dorrplats(e){return{x:e.x,y:e.y+1,z:e.z}}stangd(e){for(let t of this.dorrar)if(t.mal===0&&!t.last&&Math.abs(t.y-e.y)<1&&(t.led===`z`?Math.abs(e.z-t.z)<.95&&Math.abs(e.x-t.x)<t.w/2+.35:Math.abs(e.x-t.x)<.95&&Math.abs(e.z-t.z)<t.w/2+.35))return t;return null}dis(e,t,n){let r=this.rummet(e.x,e.z,e.y),i=r?.mork?.5:1;if(!r||r.oppet){let e=this.def.sikt??.03;i*=(this.def.skymning??1)*Math.max(.3,1-Math.max(0,n-9)*e)}return i}mark(e,t){let n=this.k.mark,r=d3((e-n.x0)/n.steg,0,n.nx-1.001),i=d3((t-n.z0)/n.steg,0,n.h.length/n.nx-1.001),a=r|0,o=i|0,s=r-a,c=i-o,l=n.h,u=n.nx;return((l[o*u+a]*(1-s)+l[o*u+a+1]*s)*(1-c)+(l[o*u+u+a]*(1-s)+l[o*u+u+a+1]*s)*c)/1e3}ytor(e,t){let n=[],r=this.k;if(r.mark){for(let n of r.byggt)if(e>=n[0]&&e<=n[2]&&t>=n[1]&&t<=n[3])return[n[4]];return[this.mark(e,t)]}let i=new Set;for(let a of r.trappor){let[r,o,s,c]=a.b;if(e<=r||e>=s||t<=o||t>=c)continue;for(let e=a.fran;e<=a.till;e++)i.add(e);if(a.rak){let e=d3((t-o-1.1)/(c-o-2.2),0,1);n.push(this.y[a.fran]+(this.y[a.till]-this.y[a.fran])*(a.upp>0?e:1-e));continue}let l=d3((t-o-2)/a.lopp,0,1),u=e<(r+s)/2;for(let e=a.fran;e<=a.till;e++){let t=u?e+1:e-1,r=this.y[e];t<a.fran||t>a.till?l<=0&&n.push(r):n.push(r+(this.y[t]-r)/2*l)}}for(let[a,o]of this.van){if(i.has(a))continue;let s=null;for(let n of r.nivaer)if(n[4]===a&&e>=n[0]&&e<=n[2]&&t>=n[1]&&t<=n[3]){s=o+n[5]+(n[6]-n[5])*(t-n[1])/(n[3]-n[1]);break}if(s===null){if(r.tomt.some(n=>n[0]===a&&e>=n[1]&&e<=n[3]&&t>=n[2]&&t<=n[4])||a!==0&&!r.rum.some(n=>n.plan===a&&e>n.b[0]-.25&&e<n.b[2]+.25&&t>n.b[1]-.25&&t<n.b[3]+.25))continue;s=o}n.push(s)}return n.sort((e,t)=>e-t)}hojd(e,t,n=99){let r=this.ytor(e,t),i=r[0]??this.van[0]?.[1]??0;for(let e of r)e<=n+m3&&(i=e);return i}steg(e,t){let n=this.hojd(e.x,e.z,e.y);for(let[r,i]of[[t.x,t.z],[t.x,e.z],[e.x,t.z]])if(this.far(e.x,e.z,n,r,i)){let e=r!==t.x||i!==t.z;return t.x=r,t.z=i,e}return t.x=e.x,t.z=e.z,!0}brant(e,t){return Math.hypot(this.mark(e+.2,t)-this.mark(e-.2,t),this.mark(e,t+.2)-this.mark(e,t-.2))/.4}byggt(e,t){return this.k.byggt.some(n=>e>=n[0]&&e<=n[2]&&t>=n[1]&&t<=n[3])}far(e,t,n,r,i){let[a,o,s,c]=this.omr;if(r<a||r>s||i<o||i>c)return!1;let l=this.hojd(r,i,n);if(!this.k.mark||this.byggt(r,i)||this.byggt(e,t))return Math.abs(l-n)>.44?!1:!this.k.mark||l>.06;if(l<.06)return!1;let u=this.brant(r,i);return u<.9||u<=this.brant(e,t)}plan(e){let t=this.van[0]?.[0]??0;for(let[n,r]of this.van)r<=e+.8&&(t=n);return t}rummet(e,t,n=0){let r=this.plan(n);for(let n of this.rumlista)if(n.plan===r&&e>n.b[0]&&e<n.b[2]&&t>n.b[1]&&t<n.b[3])return n;return null}trapprum(e,t,n=0){for(let r of this.k.trappor){if(!r.rak||e<r.b[0]||e>r.b[2]||t<r.b[1]-.3||t>r.b[3]+.3||!this.k.hus.some(n=>e>n[0]&&e<n[2]&&t>n[1]&&t<n[3]))continue;let i=n>(this.y[r.fran]+this.y[r.till])/2,a=this.rummet(e,i===r.upp>0?r.b[3]+1.2:r.b[1]-1.2,this.y[i?r.till:r.fran]);return a&&!a.oppet?a:null}return null}plats_(e,t,n){return this.rummet(e,t,n)??this.trapprum(e,t,n)}rum(e,t,n){return this.plats_(e,t,n)?.id??`ute`}inne(e,t,n){let r=this.plats_(e,t,n);return!!r&&!r.oppet}underlag(e,t,n){let r=this.def.underlag??{};if(this.k.mark)return this.byggt(e,t)?`tra`:`berg`;for(let n of this.k.trappor)if(n.rak&&e>n.b[0]&&e<n.b[2]&&t>n.b[1]&&t<n.b[3])return`galler`;let i=this.rummet(e,t,n);return r[i?.id]??(i&&!i.oppet?`betong`:r.ute??`betong`)}knuff(e,t,n,r=1.75){let i=!1;for(let a=0;a<3;a++){let a=!1;for(let o of this.vid(e.x,e.z)){if(!(o.vad&1)||o.y0>n+r||o.y1<n+.36)continue;let s=d3(e.x,o.x0,o.x1),c=d3(e.z,o.z0,o.z1),l=e.x-s,u=e.z-c,d=l*l+u*u;if(!(d>=t*t)){if(d>1e-10){let n=Math.sqrt(d),r=t-n;e.x+=l/n*r,e.z+=u/n*r}else{let n=e.x-o.x0,r=o.x1-e.x,i=e.z-o.z0,a=o.z1-e.z,s=Math.min(n,r,i,a);s===n?e.x=o.x0-t:s===r?e.x=o.x1+t:e.z=s===i?o.z0-t:o.z1+t}a=i=!0}}if(!a)break}return i}strale(e,t,n,r=null,i=4){let a=n,o=null,s=0,c=++this.varv,l=Math.abs(t.x)>1e-9?1/t.x:1e12,u=Math.abs(t.y)>1e-9?1/t.y:1e12,d=Math.abs(t.z)>1e-9?1/t.z:1e12,f=Math.floor((e.x-this.x0)/f3),p=Math.floor((e.z-this.z0)/f3),m=t.x>0?1:-1,h=t.z>0?1:-1,g=(this.x0+(f+ +(m>0))*f3-e.x)*l,_=(this.z0+(p+ +(h>0))*f3-e.z)*d,v=f3*Math.abs(l),y=f3*Math.abs(d);for(let t=0;t<=a;){if(f>=0&&p>=0&&f<this.nx&&p<this.nz)for(let t of this.fack[p*this.nx+f]){if(t.v===c||!(t.vad&i))continue;t.v=c;let n=(t.x0-e.x)*l,f=(t.x1-e.x)*l,p=Math.min(n,f),m=Math.max(n,f),h=0;n=(t.z0-e.z)*d,f=(t.z1-e.z)*d;let g=Math.min(n,f);if(g>p&&(p=g,h=2),m=Math.min(m,Math.max(n,f)),!(p>m)&&(n=(t.y0-e.y)*u,f=(t.y1-e.y)*u,(g=Math.min(n,f))>p&&(p=g,h=1),m=Math.min(m,Math.max(n,f)),p>0&&p<m&&p<a)){if(r)return{t:p};a=p,o=t,s=h}}if(g<_){if(t=g,g+=v,(f+=m)<-2||f>this.nx+1)break}else if(t=_,_+=y,(p+=h)<-2||p>this.nz+1)break}if(this.k.mark)for(let n=.3,i=0;n<a;i=n,n+=.35+n*.03){let a=e.y+t.y*n;if(a>9&&t.y>0)break;let o=e.x+t.x*n,s=e.z+t.z*n;if(a>Math.max(0,this.mark(o,s)))continue;if(r)return{t:n};let c=i,l=n;for(let n=0;n<8;n++){let n=(c+l)/2;e.y+t.y*n<Math.max(0,this.mark(e.x+t.x*n,e.z+t.z*n))?l=n:c=n}let u=e.x+t.x*l,d=e.z+t.z*l,f=this.mark(u+.2,d)-this.mark(u-.2,d),p=this.mark(u,d+.2)-this.mark(u,d-.2),m=this.mark(u,d)<0,h=Math.hypot(f,.4,p);return{t:l,n:m?{x:0,y:1,z:0}:{x:-f/h,y:.4/h,z:-p/h},sort:m?`vatten`:`betong`,dorr:!1}}if(t.y<-1e-6&&!this.k.mark&&e.y>0){let n=-e.y/t.y;if(n>0&&n<a){let i=e.x+t.x*n,s=e.z+t.z*n;if((!o||o.y1<.05||n<a-.02)&&this.ytor(i,s).some(e=>Math.abs(e)<.3))return r?{t:n}:{t:n,n:{x:0,y:1,z:0},sort:`betong`,dorr:!1}}}if(!o)return null;let b=e=>-Math.sign(e)||1;return{t:a,n:{x:s===0?b(t.x):0,y:s===1?b(t.y):0,z:s===2?b(t.z):0},sort:o.sort,dorr:!!o.dorr}}fritt(e,t,n=2){let r={x:t.x-e.x,y:t.y-e.y,z:t.z-e.z},i=Math.hypot(r.x,r.y,r.z);return i<1e-4||(r.x/=i,r.y/=i,r.z/=i,!this.strale(e,r,i,!0,n))}nat(){if(this.g)return this.g;let e=h3.get(this.k);if(e)return this.g=e;let[t,n,r,i]=this.omr,a=Math.floor((r-t)/.25)+1,o=Math.floor((i-n)/.25)+1,s=new Int32Array(a*o+1),c=[],l=[],u=this.dorrar.map(e=>e.dorr.vad);for(let e of this.dorrar)e.dorr.vad=e.last?7:0;let d={x:0,z:0};for(let e=0,r=0;e<o;e++)for(let i=0;i<a;i++,r++){s[r]=c.length;let a=t+i*.25,o=n+e*.25;for(let e of this.ytor(a,o))this.k.mark&&(e<.1||!this.byggt(a,o)&&this.brant(a,o)>.8)||(d.x=a,d.z=o,this.knuff(d,.3,e),Math.hypot(d.x-a,d.z-o)<.08&&(c.push(e),l.push(r)))}s[a*o]=c.length,this.dorrar.forEach((e,t)=>{e.dorr.vad=u[t]});let f=c.length;return this.g={S:.25,x0:t,z0:n,nx:a,nz:o,forst:s,y:Float32Array.from(c),ruta:Int32Array.from(l),n:f,kost:new Float32Array(f),fr:new Int32Array(f),st:new Uint32Array(f),v:0},h3.set(this.k,this.g),this.g}nod(e,t,n,r=.4){let i=this.g;if(e<0||t<0||e>=i.nx||t>=i.nz)return-1;let a=t*i.nx+e,o=-1,s=r;for(let e=i.forst[a];e<i.forst[a+1];e++){let t=Math.abs(i.y[e]-n);t<s&&(s=t,o=e)}return o}ruta(e,t,n=0){let r=this.g,i=Math.round((e-r.x0)/r.S),a=Math.round((t-r.z0)/r.S);for(let e=0;e<7;e++){let t=-1,r=1e9;for(let o=-e;o<=e;o++)for(let s=-e;s<=e;s++){if(Math.max(Math.abs(s),Math.abs(o))!==e)continue;let c=this.nod(i+s,a+o,n,.7),l=s*s+o*o;c>=0&&l<r&&(r=l,t=c)}if(t>=0)return t}return-1}ihop(e){let t=this.g;if(e<0||!t.del||t.del[e]===t.stor)return e;let n=t.ruta[e],r=n%t.nx,i=n/t.nx|0;for(let n=1;n<9;n++){let a=-1,o=1e9;for(let s=-n;s<=n;s++)for(let c=-n;c<=n;c++){if(Math.max(Math.abs(c),Math.abs(s))!==n)continue;let l=this.nod(r+c,i+s,t.y[e],.5),u=c*c+s*s;l>=0&&t.del[l]===t.stor&&u<o&&(o=u,a=l)}if(a>=0)return a}return e}gar(e,t){let n=this.g,r=Math.hypot(t.x-e.x,t.z-e.z),i=Math.ceil(r/.12),a=e.y;for(let r=1;r<=i;r++){let o=this.nod(Math.round((e.x+(t.x-e.x)*r/i-n.x0)/n.S),Math.round((e.z+(t.z-e.z)*r/i-n.z0)/n.S),a,.42);if(o<0)return!1;a=n.y[o]}return Math.abs(a-t.y)<.5}plats(e){let t=this.g,n=t.ruta[e];return{x:t.x0+n%t.nx*t.S,y:t.y[e],z:t.z0+(n/t.nx|0)*t.S}}vag(e,t,n=1e9){let r=this.g,i=this.ihop(this.ruta(e.x,e.z,e.y)),a=this.ihop(this.ruta(t.x,t.z,t.y));if(this.langd=0,i<0||a<0)return[];let o=++r.v,{kost:s,fr:c,st:l}=r,u=[[0,i]],d=this.plats(a);s[i]=0,c[i]=-1,l[i]=o;let f=!1,p=e=>{let t=u.push(e)-1;for(;t;){let e=t-1>>1;if(u[e][0]<=u[t][0])break;let n=u[e];u[e]=u[t],u[t]=n,t=e}},m=()=>{let e=u[0],t=u.pop();if(u.length){u[0]=t;let e=0;for(;;){let t=2*e+1;if(t>=u.length||(t+1<u.length&&u[t+1][0]<u[t][0]&&t++,u[e][0]<=u[t][0]))break;let n=u[t];u[t]=u[e],u[e]=n,e=t}}return e};for(;u.length;){let[e,t]=m();if(t===a){f=!0;break}let i=r.ruta[t],u=i%r.nx,h=i/r.nx|0,g=r.y[t],_=s[t];if(!(e>_+Math.hypot(u-(d.x-r.x0)/r.S,h-(d.z-r.z0)/r.S)+.01||_>n/r.S)){if(r.gr)for(let e=0,n=0;e<8;e++){let i=r.gr[t*8+e];if(i<0)continue;let a=_+(e===0||e===2||e===5||e===7?1.4142:1);if(l[i]===o&&a>=s[i]-1e-4)continue;l[i]=o,s[i]=a,c[i]=t;let u=r.ruta[i];n=Math.hypot(u%r.nx-(d.x-r.x0)/r.S,(u/r.nx|0)-(d.z-r.z0)/r.S),p([a+n,i])}else for(let e=-1;e<2;e++)for(let n=-1;n<2;n++){if(!n&&!e)continue;let i=this.nod(u+n,h+e,g,.34);if(i<0||n&&e&&(this.nod(u+n,h,g,.34)<0||this.nod(u,h+e,g,.34)<0))continue;let a=_+(n&&e?1.4142:1);l[i]===o&&a>=s[i]-1e-4||(l[i]=o,s[i]=a,c[i]=t,p([a+Math.hypot(u+n-(d.x-r.x0)/r.S,h+e-(d.z-r.z0)/r.S),i]))}}}if(!f)return[];this.langd=s[a]*r.S;let h=[];for(let e=a;e>=0;e=c[e])h.push(this.plats(e));return this.rata(e,h.reverse())}rata(e,t){let n=[],r={x:e.x,y:t[0].y,z:e.z},i=0;for(;i<t.length-1;){let e=Math.min(t.length-1,i+60);for(;e>i+1&&!this.gar(r,t[e]);)e--;n.push(t[e]),r=t[e],i=e}return n.length?n:[t[t.length-1]]}},_3=62,v3=30,y3=12,b3=38,x3=3.2,S3=40,C3=4,w3=class{constructor(e,t){this.m=e,this.q=t,this.t=v3+e.fro*7.3%14,this.z=null,this.at=e.fro%2?1:-1,this.kommer=!1,this.bitar=[];for(let n=-40;n<S3;n+=C3)this.bitar.push(e.bana.lagg({x0:t.x[0],x1:t.x[1],y0:t.y[0],y1:t.y[1],z0:n,z1:n+C3,vad:0,sort:`plat`,v:0,dorr:{v:0,tag:!0}}))}get halv(){return b3/2}passerar(){return this.z!==null&&Math.abs(this.z)<44}damp(e,t){return this.passerar()?e<-7?t?.62:.3:e<-3?t?.85:.6:1:1}stall(){for(let e of this.bitar)e.vad=this.z!==null&&Math.abs(e.z0+C3/2-this.z)<17.5?6:0}korpa(){let e=this.m.spelare,t=e?.p,n=this.q;!t||e.halsa<=0||t.y>-11||t.x<n.x[0]-.25||t.x>n.x[1]+.25||Math.abs(t.z-this.z)>19.3||(this.m.pakord=!0,e.skada(999,{x:t.x,y:t.y,z:t.z-this.at*3},this.m))}stega(e){this.z===null?(this.t-=e,this.t<x3&&!this.kommer&&(this.kommer=!0,this.m.hand({typ:`tomtag`,at:this.at})),this.t<=0&&(this.z=-this.at*59,this.kommer=!1)):(this.z+=this.at*y3*e,this.stall(),this.korpa(),this.z*this.at>71&&(this.z=null,this.at=-this.at,this.t=_3,this.stall()))}},T3=.42,E3=3.22,e6=(e,t,n)=>Math.min(n,Math.max(t,e)),t6=class{constructor(e){this.k=e,this.m=e.mark,this.hinder=[...e.vaggar.map(e=>[...e.slice(0,7),`vagg`]),...e.lador].map(([e,t,n,r,i,a,o,s])=>({x:e,z:t,hx:n,hz:r,c:Math.cos(i),s:Math.sin(i),y0:a,y1:o,sort:s===`vagg`?`betong`:s,r:Math.hypot(n,r)})),this.dorr={x:-.52,y:T3,z:5,w:1.04,v:0,mal:0,l:1.02},this.leaf={x:0,z:5,hx:.51,hz:.03,c:1,s:0,y0:.42,y1:2.5,sort:`plat`,r:.52,dorr:!0},this.hinder.push(this.leaf),this.tum(),this.nat()}get dorrar(){return[this.dorr]}steg(e,t){let{x:n,z:r}=t;return t.x=e6(n,-13,13),t.z=Math.min(23,r),t.x!==n||t.z!==r}siktad(e,t){let n=this.leaf,r=Math.hypot(n.x-e.x,n.z-e.z);return r<1.75&&((n.x-e.x)*t.x+(n.z-e.z)*t.z)/(r||1)>.35?this.dorr:null}vaxla(e,t){return e.mal>0&&t.some(e=>Math.hypot(e.x,e.z-4.7)<.62)?null:(e.mal=e.mal>0?0:1.75,e.mal?`dorr_upp`:`dorr_igen`)}dorrplats(){return{x:0,y:1.4,z:5}}stangd(e){return this.dorr.mal===0&&Math.hypot(e.x,e.z-5)<.95?this.dorr:null}dis(e,t,n){let r=this.rum(e.x,e.z)===`logement`?.5:1;return e.z>5.2&&t.z>5.2&&n>7&&(r*=Math.max(.28,1-(n-7)*.13)),r}tum(){let e=this.dorr,t=Math.cos(e.v),n=Math.sin(e.v);Object.assign(this.leaf,{x:e.x+t*e.l/2,z:e.z-n*e.l/2,c:t,s:n})}stega(e){let t=this.dorr;if(t.v===t.mal)return;let n=t.mal>t.v?4.6:-3.4;t.v=t.mal>t.v?Math.min(t.mal,t.v+n*e*(.25+.75*Math.sin(Math.PI*e6(1-(t.mal-t.v)/1.8,.08,.92)))):Math.max(t.mal,t.v+n*e),this.tum()}mark(e,t){let n=this.m,r=e6((e-n.x0)/n.steg,0,n.nx-1.001),i=e6((t-n.z0)/n.steg,0,n.h.length/n.nx-1.001),a=r|0,o=i|0,s=r-a,c=i-o,l=n.h,u=n.nx;return(l[o*u+a]*(1-s)+l[o*u+a+1]*s)*(1-c)+(l[o*u+u+a]*(1-s)+l[o*u+u+a+1]*s)*c}hojd(e,t){if(Math.abs(e)<8.18&&Math.abs(t)<5.18||Math.abs(e)<1.45&&t<6.98&&t>5)return T3;let n=this.mark(e,t);return Math.abs(e)<1.45&&t<7.7&&t>5?Math.max(n,T3+(n-T3)*(t-6.98)/.72):n}underlag(e,t){return Math.abs(e)<8.18&&Math.abs(t)<5.18?`betong`:Math.abs(e)<1.45&&t<7.5&&t>5?`galler`:`sno`}inne(e,t){return this.rum(e,t)!==`ute`}rum(e,t){for(let n of this.k.rum){let[r,i,a,o]=n.b;if(e>r&&e<a&&t>i&&t<o)return n.id}return`ute`}knuff(e,t,n,r=1.75){let i=!1;for(let a=0;a<3;a++){let a=!1;for(let o of this.hinder){let s=e.x-o.x,c=e.z-o.z;if(s*s+c*c>(o.r+t)**2||o.y0>n+r||o.y1<n+.34)continue;let l=o.c*s-o.s*c,u=o.s*s+o.c*c,d=e6(l,-o.hx,o.hx),f=e6(u,-o.hz,o.hz),p=l-d,m=u-f,h=p*p+m*m,g,_,v;if(!(h>=t*t)){if(h>1e-10){let e=Math.sqrt(h);g=p/e,_=m/e,v=t-e}else{let e=o.hx-Math.abs(l),n=o.hz-Math.abs(u);e<n?(g=Math.sign(l)||1,_=0,v=e+t):(g=0,_=Math.sign(u)||1,v=n+t)}e.x+=(o.c*g+o.s*_)*v,e.z+=(-o.s*g+o.c*_)*v,a=i=!0}}if(!a)break}return i}strale(e,t,n,r=null){let i=n,a=null,o=null;for(let n of this.hinder){let s=e.x-n.x,c=e.z-n.z,l=-(s*t.x+c*t.z),u=s*s+c*c;if(l<0&&u>n.r*n.r+.01)continue;let d=[n.c*s-n.s*c,e.y-(n.y0+n.y1)/2,n.s*s+n.c*c],f=[n.c*t.x-n.s*t.z,t.y,n.s*t.x+n.c*t.z],p=[n.hx,(n.y1-n.y0)/2,n.hz],m=-1e9,h=1e9,g=-1;for(let e=0;e<3;e++){if(Math.abs(f[e])<1e-9){if(Math.abs(d[e])>p[e]){h=-1;break}continue}let t=(-p[e]-d[e])/f[e],n=(p[e]-d[e])/f[e],r=Math.min(t,n),i=Math.max(t,n);r>m&&(m=r,g=e),i<h&&(h=i)}if(m>0&&m<h&&m<i){if(i=m,r)return{t:i};let e=-Math.sign(f[g]);a=g===1?{x:0,y:e,z:0}:g===0?{x:n.c*e,y:0,z:-n.s*e}:{x:n.s*e,y:0,z:n.c*e},o=n.sort,this.sista=n}}if(r)return null;for(let[n,r,s]of[[T3,-1,`betong`],[E3,1,`betong`]]){let c=(n-e.y)/t.y;if(Math.sign(t.y)===r&&c>0&&c<i){let n=e.x+t.x*c,l=e.z+t.z*c;Math.abs(n)<8&&Math.abs(l)<5&&(i=c,a={x:0,y:-r,z:0},o=s)}}for(let n=.4,r=0;n<i;r=n,n+=.4+n*.03){let s=e.y+t.y*n,c=e.x+t.x*n,l=e.z+t.z*n;if(s>3.5&&t.y>0)break;if(s<this.hojd(c,l)){let s=r,c=n;for(let n=0;n<9;n++){let n=(s+c)/2;e.y+t.y*n<this.hojd(e.x+t.x*n,e.z+t.z*n)?c=n:s=n}if(c<i){let n=e.x+t.x*c,r=e.z+t.z*c,s=this.hojd(n+.1,r)-this.hojd(n-.1,r),l=this.hojd(n,r+.1)-this.hojd(n,r-.1),u=Math.hypot(s,.2,l);i=c,a={x:-s/u,y:.2/u,z:-l/u},o=this.underlag(n,r),this.sista=null}break}}return a?{t:i,n:a,sort:o,dorr:this.sista?.dorr}:null}fritt(e,t){let n={x:t.x-e.x,y:t.y-e.y,z:t.z-e.z},r=Math.hypot(n.x,n.y,n.z);return r<1e-4||(n.x/=r,n.y/=r,n.z/=r,!this.strale(e,n,r,!0))}nat(){if(this.g)return this.g;let e=new Int32Array(11313),t=[],n=[],r=this.dorr.v;this.dorr.v=1.75,this.tum();for(let r=0,i=0;r<112;r++)for(let a=0;a<101;a++,i++){e[i]=t.length;let o={x:-12.5+a*.25,z:-4.9+r*.25},s={...o},c=this.hojd(o.x,o.z);this.knuff(s,.3,c),Math.hypot(s.x-o.x,s.z-o.z)<.07&&(t.push(c),n.push(i))}e[11312]=t.length,this.dorr.v=r,this.tum();let i=t.length;return this.g={S:.25,x0:-12.5,z0:-4.9,nx:101,nz:112,forst:e,y:Float32Array.from(t),ruta:Int32Array.from(n),n:i,kost:new Float32Array(i),fr:new Int32Array(i),st:new Uint32Array(i),v:0}}ruta(e,t,n){return g3.prototype.ruta.call(this,e,t,n??this.hojd(e,t))}};for(let e of[`nod`,`ihop`,`gar`,`plats`,`vag`,`rata`])t6.prototype[e]=g3.prototype[e];var n6={ga:4.1,spring:5.9,smyg:2,sikta:2.5},r6=44,i6=36,a6={skada:56,takt:.088,mag:30,spr:.0016,hoft:.019,ladd:2.35},o6=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n),s6=class{constructor(e,t,n=90){Object.assign(this,{p:{...e},v:{x:0,z:0},gir:t,tipp:0,huk:0,sikte:0,lutn:0,halsa:100,mag:a6.mag,reserv:n,ladd:0,vila:0,rek:{x:0,y:0},rekv:{x:0,y:0},steg:0,traffad:99,skott:0,prickar:0,fart:0,spring:!1,hallt:0,beredd:1,gasp:0,lak:[6,7],kast:0})}ogon(){return{x:this.p.x,y:this.p.y+1.6-.56*this.huk*this.huk*(3-2*this.huk)-Math.abs(this.lutn)*.05,z:this.p.z}}rikt(e=0,t=0){let n=this.gir+this.rek.x+e,r=this.tipp+this.rek.y+t,i=Math.cos(r);return{x:Math.sin(n)*i,y:Math.sin(r),z:Math.cos(n)*i}}blick(e,t){this.gir-=e,this.tipp=Math.min(1.4,Math.max(-1.4,this.tipp-t))}stega(e,t,n,r){let i=Math.hypot(t.fram,t.sida)||1;this.huk=o6(this.huk,+!!t.huk,e*5.5),this.lutn=o6(this.lutn,t.luta??0,e*6),this.spring=t.spring&&t.fram>0&&!t.huk&&!t.sikta&&this.ladd<=0&&!t.skjut,this.sikte=o6(this.sikte,t.sikta&&!this.spring&&this.ladd<=0?1:0,e*5.6),this.beredd=o6(this.beredd,this.spring||this.kast>0?0:1,e*(this.kast>0?9:5.2));let a=this.spring?n6.spring:n6.ga+(n6.sikta-n6.ga)*this.sikte,o=a+(Math.min(a,n6.smyg)-a)*this.huk,s=t.fram<0?.84:1,c=-Math.cos(this.gir),l=Math.sin(this.gir),u=Math.sin(this.gir),d=Math.cos(this.gir),f=(u*t.fram+c*t.sida)/i*o*s,p=(d*t.fram+l*t.sida)/i*o*s,m=t.fram||t.sida,h=f-this.v.x,g=p-this.v.z,_=Math.hypot(h,g),v=(m?r6:i6)*e;_<=v?(this.v.x=f,this.v.z=p):(this.v.x+=h/_*v,this.v.z+=g/_*v);let y={x:this.p.x+this.v.x*e,z:this.p.z+this.v.z*e},b={...y};if(n.knuff(y,.27,this.p.y,1.72-.5*this.huk),n.steg(this.p,y),Math.hypot(y.x-b.x,y.z-b.z)>1e-5){this.v.x=(y.x-this.p.x)/e,this.v.z=(y.z-this.p.z)/e;let t=Math.hypot(this.v.x,this.v.z);t>o&&(this.v.x*=o/t,this.v.z*=o/t)}this.p.x=y.x,this.p.z=y.z;let x=n.hojd(y.x,y.z,this.p.y);this.p.y+=(x-this.p.y)*(1-Math.exp(-e*18));let S=Math.hypot(this.v.x,this.v.z);this.fart=S,this.steg+=S*e/(this.spring?1.18:this.huk>.5?.62:.86),this.steg>=1&&(--this.steg,r.hand({typ:`steg`,p:{...this.p},underlag:n.underlag(y.x,y.z,this.p.y),egen:!0,styrka:this.spring?1:this.huk>.5?.25:.6}),r.buller(this.p,this.spring?8:this.huk>.5?1:3.6));for(let t of[`x`,`y`])this.rekv[t]=(this.rekv[t]-this.rek[t]*(this.hallt>0?18:90)*e)*Math.exp(-(this.hallt>0?11:17)*e),this.rek[t]+=this.rekv[t]*e;if(this.hallt-=e,this.vila-=e,this.traffad+=e,this.traffad>this.lak[0]&&this.halsa>0&&(this.halsa=Math.min(100,this.halsa+e*this.lak[1])),this.ladd>0){let t=this.ladd;if(this.ladd-=e,this.ladd<=0){let e=Math.min(a6.mag-this.mag,this.reserv);this.mag+=e,this.reserv-=e}for(let[e,n]of[[.86,`mag_ut`],[.42,`mag_in`],[.17,`slutstycke`]])t>e*a6.ladd&&this.ladd<=e*a6.ladd&&r.hand({typ:`ljud`,namn:n,egen:!0})}t.ladda&&this.ladd<=0&&this.mag<a6.mag&&this.reserv>0&&(this.ladd=a6.ladd,r.hand({typ:`ljud`,namn:`tyg`,egen:!0})),t.skjut&&this.vila<=0&&this.ladd<=0&&this.beredd>.75&&(this.mag>0?this.skjut(n,r):(this.vila=.25,r.hand({typ:`ljud`,namn:`klick`,egen:!0}),this.reserv>0&&(this.ladd=a6.ladd)))}skjut(e,t){this.mag--,this.skott++,this.vila=Math.max(this.vila,-.016)+a6.takt;let n=t.slump,r=a6.hoft+(a6.spr-a6.hoft)*this.sikte+Math.min(.02,this.fart*.003)*(1-this.sikte*.7),i=n()*6.2832,a=Math.sqrt(n())*r,o=this.rikt(Math.cos(i)*a,Math.sin(i)*a),s=this.ogon();this.hallt=.14,this.rekv.y+=(.3+n()*.07)*(1-.25*this.sikte),this.rekv.x+=(n()-.46)*.17,t.hand({typ:`skott`,egen:!0,o:s,d:o}),t.kula(s,o,a6.skada,this)&&this.prickar++,t.buller(this.p,13,!0)}skada(e,t,n){this.halsa<=0||(this.halsa-=e,this.traffad=0,n.hand({typ:`ont`,fran:{...t},n:e}),this.halsa<=0&&(this.halsa=0,n.slut(`fallen`)))}},c6=Math.PI/6,l6=Math.hypot,u6=(e,t)=>l6(e.x-t.x,e.z-t.z,(e.y-t.y)*2.2),d6=(e,t,n)=>e.dorrar.some(e=>Math.abs(e.y-t.y)<1&&l6(e.x-t.x,e.z-t.z)<n+e.w/2);function f6(e,t,n=1.6){let r={x:t.x,y:t.y+n,z:t.z},i=[];for(let t=0;t<12;t++){let n=t*c6,a=e.strale(r,{x:Math.sin(n),y:0,z:Math.cos(n)},18,null,2);i.push(a?a.t:18)}return i}var p6=(e,t)=>e[(t+11)%12]*.5+e[t]+e[(t+1)%12]*.5,m6=Math.PI*2,h6=e=>((e=(e+Math.PI)%m6)<0?e+m6:e)-Math.PI,g6={takt:.105,skada:13,mag:30,ladd:2.9},_6=class{constructor(e,t,n,r){let[i,a,o,s=0]=n[0];Object.assign(this,{id:e,fig:t,runda:n,p:{x:i,y:s,z:a},gir:o,v:{x:0,z:0},fart:0,halsa:100,lage:`lugn`,sikte:0,sett:0,sist:null,sist_t:99,i:0,vanta:2+r()*3,vag:[],letat:0,reakt:0,skur:0,vila:0,ryck:0,vapen:g6,mag:g6.mag,ladd:0,sikttid:0,steg:0,hall:0,tipp:0,skymd:0})}ogon(){return{x:this.p.x+Math.sin(this.gir)*.06,y:this.p.y+1.62,z:this.p.z+Math.cos(this.gir)*.06}}uppe(){return this.lage!==`fallen`}ser(e){if(e.film)return 0;let t=e.spelare,n=this.ogon(),r=t.ogon(),i=Math.hypot(r.x-n.x,r.z-n.z,e.bana.stor?r.y-n.y:0);if(i>(this.syn??e.bana.def?.syn??30)||t.halsa<=0)return 0;let a=Math.abs(h6(Math.atan2(r.x-n.x,r.z-n.z)-this.gir));if(a>(this.lage===`lugn`?1.08:1.35)&&i>1.1||!e.bana.fritt(n,r)&&!e.bana.fritt(n,{...r,y:r.y-.45}))return 0;let o=1/(.22+Math.max(0,i-2)*.085);return o*=1-.45*t.huk*(i>4?1:.4),o*=.75+Math.min(.5,t.fart*.09),a>.7&&(o*=.5),o*=e.bana.dis(t.p,this.p,i),this.lage===`lugn`?o:o*2.6}hor(e,t,n=!1){this.uppe()&&this.lage!==`strid`&&(this.sist={...e},this.lage===`lugn`&&(this.hall=.55+t.slump()*.5,t.hand({typ:`ljud`,namn:`hort`,p:{...this.p,y:this.p.y+1.6}})),this.lage=`hor`,this.letat=0,this.vag=[],n&&(this.hall=Math.min(this.hall,.3)))}ga(e,t,n){if(!this.vag.length)return!0;let r=this.vag[0],i=r.x-this.p.x,a=r.z-this.p.z,o=Math.hypot(i,a);if(o<(this.vag.length>1?.3:.12))return this.vag.shift(),!this.vag.length;let s=Math.atan2(i,a),c=Math.abs(h6(s-this.gir));return this.vrid(s,t,5.5),this.vill={x:i/o*n*Math.max(0,1-c*.9),z:a/o*n*Math.max(0,1-c*.9)},!1}vrid(e,t,n){let r=h6(e-this.gir);this.girv=(this.girv??0)+(Math.max(-n,Math.min(n,r*9))-(this.girv??0))*(1-Math.exp(-t*16)),this.gir=h6(this.gir+this.girv*t)}stega(e,t){if(!this.uppe()){this.v.x=this.v.z=this.fart=0;return}let n=t.spelare;this.vill={x:0,z:0},this.ryck=Math.max(0,this.ryck-e),this.hall-=e,this.vila-=e,this.sist_t+=e,this.ladd>0&&(this.ladd-=e,this.ladd<=0&&(this.mag=this.vapen.mag));let r=this.ser(t);this.syns=r>0,r>0?(this.sett=Math.min(1.2,this.sett+r*e),this.sett>.45&&this.lage===`lugn`&&this.hor(n.p,t),this.sett>=1&&(this.sist={...n.p},this.sist_t=0,this.lage!==`strid`&&(this.lage=`strid`,this.reakt=.42+t.slump()*.34,this.sikttid=0,this.vag=[],t.hand({typ:`kontakt`,id:this.id}),t.larma(this)))):this.sett=Math.max(0,this.sett-e*.5);let i=!1;if(this.lage===`lugn`){if(this.vanta>0){this.vanta-=e;let n=this.runda[this.i];if(this.vrid(n[2]+Math.sin(t.tid*.5+this.id*2)*.35,e,2.2),this.vanta<=0&&this.runda.length>1){this.i=(this.i+1)%this.runda.length;let e=this.runda[this.i];this.vag=t.bana.vag(this.p,{x:e[0],z:e[1],y:e[3]})}}else this.ga(t,e,1.25)&&(this.vanta=3+t.slump()*4.5)}else if(this.lage===`hor`){i=!0;let n=Math.atan2(this.sist.x-this.p.x,this.sist.z-this.p.z);if(this.hall>0)this.vrid(n,e,5);else if(!this.vag.length&&!this.letat&&(this.vag=t.bana.vag(this.p,this.sist),this.letat=.01),this.vag.length)this.ga(t,e,1.35);else if(this.letat+=e,this.vrid(this.gir+Math.sin(t.tid*1.3+this.id)*.9,e,1.7),this.letat>6){this.lage=`lugn`,this.sett=0;let e=this.runda[this.i];this.vag=t.bana.vag(this.p,{x:e[0],z:e[1],y:e[3]}),this.vanta=0}}else{i=!0;let r=n.ogon();if(this.syns){this.sikttid+=e;let i=Math.atan2(r.x-this.p.x,r.z-this.p.z);this.skymd>.5?(this.skymd+=e,this.vag.length||(this.vag=t.bana.vag(this.p,n.p)),this.skymd>1.6?(this.skymd=0,this.vag=[]):this.ga(t,e,1.5)):this.vrid(i,e,7),this.tipp+=(Math.atan2(r.y-.3-(this.p.y+1.5),Math.hypot(r.x-this.p.x,r.z-this.p.z))-this.tipp)*(1-Math.exp(-e*10)),this.sikte>.92&&(this.reakt-=e),this.sikte>.92&&this.reakt<=0&&this.ryck<=0&&this.ladd<=0&&this.vila<=0&&Math.abs(h6(i-this.gir))<.1&&this.skjut(t,r)}else{this.sikttid=Math.max(0,this.sikttid-e*.6);let n=Math.atan2(this.sist.x-this.p.x,this.sist.z-this.p.z);this.sist_t<1.6+this.id%3*1.3?this.vrid(n,e,5):this.sist_t<16?(!this.vag.length&&!this.letat&&(this.vag=t.bana.vag(this.p,this.sist),this.letat=1),this.vag.length?this.ga(t,e,1.5):this.vrid(this.gir+Math.sin(t.tid*1.5+this.id)*.9,e,2)):(this.lage=`hor`,this.letat=1,this.sett=0)}this.syns&&(this.letat=0)}this.rora(e,t,i)}rora(e,t,n,r=7.5){this.sikte=((e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n))(this.sikte,+!!n,e*(n?2.7:1.4));let i=Math.hypot(this.vill.x-this.v.x,this.vill.z-this.v.z),a=r*e;i<=a?(this.v.x=this.vill.x,this.v.z=this.vill.z):(this.v.x+=(this.vill.x-this.v.x)/i*a,this.v.z+=(this.vill.z-this.v.z)/i*a);let o={x:this.p.x+this.v.x*e,z:this.p.z+this.v.z*e};for(let n of t.vakter)if(n!==this&&n.uppe()){let t=this.p.x-n.p.x,r=this.p.z-n.p.z,i=Math.hypot(t,r);i<.62&&i>.001&&Math.abs(this.p.y-n.p.y)<1.5&&(o.x+=t/i*e,o.z+=r/i*e)}let s=this.p.y;if(t.bana.knuff(o,.26,s),t.bana.steg(this.p,o),this.p.x=o.x,this.p.z=o.z,this.p.y+=(t.bana.hojd(o.x,o.z,s)-this.p.y)*(1-Math.exp(-e*14)),this.fart=Math.hypot(this.v.x,this.v.z),this.steg+=this.fart*e/(this.fart>2.2?1.1:.72),this.steg>1&&(--this.steg,t.hand({typ:`steg`,p:{...this.p},underlag:t.bana.underlag(o.x,o.z,s),styrka:.8})),this.vag.length){let e=t.bana.stangd(this.p);e&&t.dorren(e,this)}}skjut(e,t){let n=e.spelare,r={x:this.p.x+Math.sin(this.gir)*.55,y:this.p.y+1.46,z:this.p.z+Math.cos(this.gir)*.55},i={x:t.x,y:t.y-.28,z:t.z};if(!e.bana.fritt(r,i,4)){this.vila=.15,this.skymd+=e.bana.stor?.15:0;return}this.skymd=0,this.skur<=0&&(this.skur=(this.vapen.skur??2)+Math.floor(e.slump()*(this.vapen.skur2??3)));let a={x:i.x-r.x,y:i.y-r.y,z:i.z-r.z},o=Math.hypot(a.x,a.y,a.z),s=(.028+.06*Math.exp(-this.sikttid*.7)+Math.min(.02,n.fart*.0042))*(.7+.6*e.slump())*(this.vapen.fel??1),c=e.slump()*m6,l=Math.sqrt(e.slump())*s*o;a={x:a.x+Math.cos(c)*l*Math.cos(this.gir),y:a.y+Math.sin(c)*l,z:a.z-Math.cos(c)*l*Math.sin(this.gir)};let u=Math.hypot(a.x,a.y,a.z);a.x/=u,a.y/=u,a.z/=u,this.mag--,this.skur--,this.vila=this.skur>0?this.vapen.takt:(this.vapen.vila??.42)+e.slump()*.5,e.hand({typ:`skott`,id:this.id,o:r,d:a}),e.kula(r,a,this.vapen.skada*(e.def?.skada??1),this),this.mag<=0&&(this.ladd=this.vapen.ladd,this.skur=0),e.buller(this.p,e.def?.horsel??40,!0,this)}traff(e,t,n,r){this.uppe()&&(this.halsa-=e===`huvud`?400:e===`ben`?t*.6:t,this.ryck=.36,this.ryckd={...n},this.halsa<=0?(this.lage=`fallen`,this.falld={...n},this.fallt=r.tid,r.hand({typ:`fall`,id:this.id,p:{...this.p}})):(this.hall=0,this.sist={...r.spelare.p},this.sett=1,this.lage!==`strid`&&(this.lage=`strid`,this.reakt=.35,this.sist_t=0,r.larma(this))))}},v6=Math.hypot,y6=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,b6=(e,t,n,r)=>e.vakter.some(e=>e!==t&&e.uppe()&&(e.plan&&v6(e.plan.p.x-n.x,e.plan.p.z-n.z)<r&&Math.abs(e.plan.p.y-n.y)<2||v6(e.p.x-n.x,e.p.z-n.z)<r&&Math.abs(e.p.y-n.y)<2));function x6(e,t,n,r){let i=e.g,a=e.nod(Math.round((t-i.x0)/i.S),Math.round((n-i.z0)/i.S),r,.6);return a<0?null:e.plats(a)}function S6(e,t,n){let r=e.bana,i={x:t.x,y:t.y+.72,z:t.z},a={x:t.x,y:t.y+1,z:t.z};if(r.fritt(n,i,4)||r.fritt(n,a,4))return null;let o={x:t.x,y:t.y+1.46,z:t.z};if(r.fritt(o,n,4))return{p:t,lag:!0,fram:null};let s=Math.atan2(n.x-t.x,n.z-t.z);for(let e of[.6,.95])for(let i of[1,-1]){let a=x6(r,t.x+Math.cos(s)*e*i,t.z-Math.sin(s)*e*i,t.y);if(a&&r.fritt({x:a.x,y:a.y+1.46,z:a.z},n,4)&&r.gar(t,a))return{p:t,lag:!1,fram:a}}return{p:t,lag:!1,fram:null}}function C6(e,t,n,{radie:r=9,min:i=5,ideal:a=11,max:o=24,prov:s=26,mot:c=!1}={}){let l=e.bana,u=e.slump,d=v6(t.p.x-n.x,t.p.z-n.z),f=null,p=-1e9;for(let m=0;m<s;m++){let s=u()*6.2832,m=Math.sqrt(u())*r,h=x6(l,t.p.x+Math.cos(s)*m,t.p.z+Math.sin(s)*m,t.p.y);if(!h)continue;let g=v6(h.x-n.x,h.z-n.z);if(g<i||g>o||b6(e,t,h,1.3))continue;let _=S6(e,h,n);if(!_)continue;let v=v6(h.x-t.p.x,h.z-t.p.z),y=(_.lag?6:_.fram?5:-3)-v*.55-Math.abs(g-a)*.3+(c?(d-g)*.5:0)+u()*2.5-(l.dorrar.some(e=>Math.abs(e.y-h.y)<1&&v6(e.x-h.x,e.z-h.z)<.9)?4:0);y>p&&(p=y,f=_)}return f}var w6=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n),T6=Math.hypot,E6={vakt:{halsa:100,kuta:3.5,ideal:11,vapen:{takt:.105,skada:13,mag:30,ladd:2.6}},stormare:{halsa:135,kuta:4.4,ideal:6,vapen:{takt:.078,skada:9,mag:34,ladd:2.1,skur:4,skur2:4,fel:1.35,vila:.35}},skytt:{halsa:80,kuta:3,ideal:24,syn:46,vapen:{takt:1.1,skada:34,mag:8,ladd:3,skur:1,skur2:1,fel:.4,vila:1.5}}},eb=class extends _6{constructor(e,t,n,r,i=`vakt`,a={}){super(e,t,n,r);let o=E6[i];Object.assign(this,{slag:i,halsa:o.halsa,kuta:o.kuta,syn:o.syn,ideal:o.ideal,vapen:{...o.vapen,fel:(o.vapen.fel??1)*(a.fel??1),skada:o.vapen.skada*(a.skada??1)},mag:o.vapen.mag,trog:a.reakt??1,huk:0,sank:0,bedovad:0,gor:`tanker`,gt:0,osedd:0,tomt:0,plan:null,post:!1,samlat:0})}ogon(){return{x:this.p.x+Math.sin(this.gir)*.06,y:this.p.y+1.62-.58*this.huk,z:this.p.z+Math.cos(this.gir)*.06}}uppe(){return this.lage!==`fallen`&&this.lage!==`ute`}byt(e){this.gor=e,this.gt=0,this.vag=[],e===`skydd`&&(this.vanta=(.5+this.s()*1.1)*this.trog),(e===`fram`||e===`oppet`)&&(this.reakt=(.24+this.s()*.3)*this.trog,this.framtid=(e===`oppet`?.9:1.5)+this.s()*1.4,this.sikttid=0,this.blankt=!1)}strida(e,t){(this.uppe()||this.lage===`ute`)&&(this.s=t.slump,this.sist={...e},this.sist_t=2,this.osedd=9,this.lage!==`strid`&&(this.lage=`strid`,this.letat=0,this.byt(`tanker`)))}stega(e,t){if(!this.uppe()){this.v.x=this.v.z=this.fart=0;return}if(this.s??=t.slump,this.bedovad>0)return this.vingla(e,t);if(this.lage!==`strid`){super.stega(e,t),this.lage===`strid`&&(this.byt(`oppet`),this.reakt=(.42+t.slump()*.34)*this.trog);return}let n=t.spelare,r=t.led;this.vill={x:0,z:0},this.ryck=Math.max(0,this.ryck-e),this.vila-=e,this.sist_t+=e,this.gt+=e,this.ladd>0&&(this.ladd-=e,this.ladd<=0&&(this.mag=this.vapen.mag));let i=this.ser(t);this.syns=i>0,this.syns?(this.sett=Math.min(1.2,this.sett+i*e),this.sett>.3&&(this.sist={...n.p},this.sist_t=0,this.osedd=0,r.sedd(n.p))):(this.sett=Math.max(0,this.sett-e*.5),this.osedd+=e,r.sist&&r.sist_t<this.sist_t-.5&&(this.sist={...r.sist},this.sist_t=r.sist_t)),this.sank=0;let a=this[this.gor](e,t,n,r);this.huk=w6(this.huk,this.sank,e*4.2),this.rora(e,t,a,13)}vingla(e,t){this.bedovad-=e,this.vill={x:0,z:0},this.sett=0,this.ladd=Math.max(0,this.ladd-e),this.huk=w6(this.huk,.25,e*3),this.gir+=Math.sin(t.tid*5+this.id)*e*.7,this.rora(e,t,!1),this.bedovad<=0&&(this.lage!==`strid`&&this.strida(t.spelare.p,t),this.byt(`tanker`))}avst(e){return e.avst(this.p,this.sist)}haller(e,t=6){this.vrid(Math.atan2(this.sist.x-this.p.x,this.sist.z-this.p.z),e,t)}tanker(e,t,n,r){this.haller(e);let i=this.avst(t);if(this.syns&&this.sett>.3&&i<4.5&&this.gt>.1)return this.byt(`oppet`),!0;if(!r.tur(this))return!0;if(this.runt){this.runt=!1;let e=function(e,t,n,r){let i=e.bana,a=e.slump,o=[];for(let s=0;s<22;s++){let s=a()*6.2832,c=3.5+a()*8,l=x6(i,n.x+Math.sin(s)*c,n.z+Math.cos(s)*c,n.y);if(!l)continue;let u=Math.abs(y6(s-r));if(u<1.25||b6(e,t,l,1.5))continue;let d=i.fritt({x:l.x,y:l.y+1.5,z:l.z},{x:n.x,y:n.y+1.3,z:n.z},4);o.push([u*2+(d?2.5:0)+a()*1.5-Math.abs(c-6.5)*.3,l,s])}o.sort((e,t)=>t[0]-e[0]);let s={x:n.x,y:n.y+1.5,z:n.z};for(let[,e,a]of o.slice(0,2)){let o=i.vag(t.p,e,48);if(!o.length||i.langd>46)continue;let c=0;for(let e of o.slice(0,-1))Math.abs(y6(Math.atan2(e.x-n.x,e.z-n.z)-r))<.9&&v6(e.x-n.x,e.z-n.z)<16&&i.fritt(s,{x:e.x,y:e.y+1.3,z:e.z})&&c++;if(!(c>1))return{p:e,vag:o,langd:i.langd,hall:a}}return null}(t,this,this.sist,n.gir);if(e)return this.plan={p:e.p,runt:!0},this.byt(`spring`),this.vag=e.vag,r.runt(e.hall),!1}let a=Math.abs(this.p.y-this.sist.y)<1.6;if(!this.post&&(!a||this.osedd>3&&i>7||this.slag===`stormare`&&i>5&&r.stormar(this)))return this.byt(`jaga`),!1;let o=a&&C6(t,this,{x:this.sist.x,y:this.sist.y+1.5,z:this.sist.z},{radie:this.post?4:9,ideal:this.ideal,max:this.slag===`skytt`?42:24,min:this.post?2:5,mot:this.tomt>1});return this.tomt=0,o?(this.plan=o,this.byt(`spring`),T6(o.p.x-this.p.x,o.p.z-this.p.z)>.4&&(this.vag=t.bana.vag(this.p,o.p,18),this.vag.length||(this.plan=null,this.byt(`oppet`))),!1):(this.plan=null,this.byt(this.syns||this.post?`oppet`:`jaga`),!0)}spring(e,t,n){let r=this.avst(t);if(!this.plan.runt&&this.slag!==`skytt`&&this.syns&&this.sett>.3&&this.sikte>.6&&r<15&&this.vag.length){let r=this.vag[0],i=r.x-this.p.x,a=r.z-this.p.z,o=T6(i,a);if(o<.25){if(this.vag.shift(),!this.vag.length)return this.byt(`skydd`),!0}else this.vill={x:i/o*2.3,z:a/o*2.3};return this.sikta(e,t,n),this.gt>14&&this.byt(`tanker`),!0}return this.ga(t,e,this.kuta)?(this.byt(this.plan.runt?`oppet`:`skydd`),!0):this.syns&&this.sett>.3&&this.gt>.35&&this.plan.runt&&r<16?(this.plan=null,this.byt(`oppet`),!0):(this.gt>14&&this.byt(`tanker`),!1)}skydd(e,t,n,r){let i=this.plan;this.sank=i.lag||this.gt<.3?1:.35,this.haller(e),this.sikttid=0;let a=i.p.x-this.p.x,o=i.p.z-this.p.z,s=T6(a,o);if(s>.12&&(this.vill={x:a/s*1.8,z:o/s*1.8}),this.mag<this.vapen.mag*.3&&this.ladd<=0&&(this.ladd=this.vapen.ladd),s>.6&&this.gt>1.2)return this.byt(`tanker`),!0;if(this.syns&&this.sett>.3&&this.gt>.5&&s<.2)return this.plan=null,this.byt(`oppet`),!0;if(this.tomt>1&&!this.post)return this.byt(`tanker`),!0;if(this.gt>this.vanta&&this.ladd<=0){if(r.far(this)){let e=this.plan;this.byt(`fram`),this.plan=e}else this.vanta+=.35}return!0}fram(e,t,n,r){let i=this.plan.fram;if(i){let e=i.x-this.p.x,t=i.z-this.p.z,n=T6(e,t);n>.1&&(this.vill={x:e/n*1.9,z:t/n*1.9})}return this.sikta(e,t,n),!this.syns&&this.gt>1.5+this.id%3*.3?(this.tomt++,this.byt(`skydd`)):this.syns&&(this.gt>this.framtid+(this.slag===`skytt`?2:0)||this.ladd>0)&&this.skur<=0&&(this.tomt=0,this.byt(`skydd`)),!0}oppet(e,t,n){this.sikta(e,t,n);let r=this.avst(t);if(this.slag===`stormare`&&this.syns&&r>3&&this.sikte>.8){let e=Math.atan2(n.p.x-this.p.x,n.p.z-this.p.z);this.vill={x:Math.sin(e)*1.5,z:Math.cos(e)*1.5}}return(this.post?this.osedd>4&&!this.plan&&this.gt>6:this.osedd>.9)?this.byt(`tanker`):this.gt>this.framtid*(this.slag===`stormare`?2:1)&&this.skur<=0&&(this.byt(`tanker`),this.gt=r<4.5?-1.2:0),!0}jaga(e,t,n,r){let i=this.avst(t),a=i<8;if(this.syns&&this.sett>.3&&this.gt>.1)return this.byt(i<9||this.slag===`stormare`?`oppet`:`tanker`),!0;if(!this.vag.length||this.gt>1.6&&this.slut&&T6(this.slut.x-this.sist.x,this.slut.z-this.sist.z)>3.5){if(this.letat>0&&this.sist_t>2&&this.gt<2.4)return this.vrid(this.gir+Math.sin(t.tid*2.1+this.id)*1.4,e,2.6),!0;if(!r.tur(this))return a;if(this.vag=r.flode.vag(this.p),this.slut={...r.flode.mal??this.sist},this.gt=0,this.letat=0,!this.vag.length)return this.letat=1,!0}return i<17&&i>7&&this.samlat<3.2&&r.vantaIn(this,i)?(this.samlat+=e,this.sank=.8,this.haller(e),!0):(this.ga(t,e,a?1.7:i>15&&r.stilla>3?Math.max(4.9,this.kuta):this.kuta*(this.slag===`stormare`?1:.9))&&(this.letat=1,this.gt=0),a)}sikta(e,t,n){let r=n.ogon();if(!this.syns){this.sikttid=Math.max(0,this.sikttid-e*.6),this.haller(e,5);return}this.sikttid+=e;let i=Math.atan2(r.x-this.p.x,r.z-this.p.z);if(this.vrid(i,e,7.5),this.tipp+=(Math.atan2(r.y-.3-(this.p.y+1.5),T6(r.x-this.p.x,r.z-this.p.z))-this.tipp)*(1-Math.exp(-e*10)),this.sikte>.92&&(this.reakt-=e),this.slag===`skytt`&&!this.blankt&&this.ladd<=0&&Math.max(this.vila,this.reakt)<.65&&(this.blankt=!0,t.hand({typ:`blank`,id:this.id}),this.vila=Math.max(this.vila,.65)),this.sikte>.92&&this.huk<.3&&this.reakt<=0&&this.ryck<=0&&this.ladd<=0&&this.vila<=0&&Math.abs((e=>e-Math.round(e/(Math.PI*2))*Math.PI*2)(i-this.gir))<.1){let e=this.mag;this.skjut(t,r),e!==this.mag&&(this.blankt=!1,t.led.smallt())}}traff(e,t,n,r){let i=this.lage;if(super.traff(e,t,n,r),!this.uppe())return r.led.nere(this);this.osedd=0,i===`strid`?this.plan&&this.gor===`fram`&&this.byt(`skydd`):this.byt(`oppet`)}},tb=1e9,nb=[7,5,7,5,5,7,5,7],rb=class{constructor(e){this.b=e,this.gr=function(e){let t=e.g;if(t.gr)return t.gr;let n=t.n,r=new Int32Array(n*8).fill(-1),i=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];for(let a=0;a<n;a++){let n=t.ruta[a],o=n%t.nx,s=n/t.nx|0,c=t.y[a];for(let t=0;t<8;t++){let[n,l]=i[t],u=e.nod(o+n,s+l,c,.34);u<0||n&&l&&(e.nod(o+n,s,c,.34)<0||e.nod(o,s+l,c,.34)<0)||(r[a*8+t]=u)}}let a=new Int32Array(n).fill(-1),o=[],s=0,c=0;for(let e=0,t=0;e<n;e++){if(a[e]>=0)continue;a[e]=t,o.push(e);let n=0;for(let e;(e=o.pop())!==void 0;){n++;for(let n=0;n<8;n++){let i=r[e*8+n];i>=0&&a[i]<0&&(a[i]=t,o.push(i))}}n>c&&(c=n,s=t),t++}return t.del=a,t.stor=s,t.gr=r}(e);let t=e.g.n;this.d=new Int32Array(t).fill(tb),this.ny=new Int32Array(t),this.hink=Array.from({length:8},()=>[]),this.mal=null,this.raknar=null,this.klar=!1}nod(e){return this.b.ihop(this.b.ruta(e.x,e.z,e.y))}till(e){let t=this.raknar??this.mal;if(t&&Math.hypot(t.x-e.x,t.z-e.z)<1.6&&Math.abs(t.y-e.y)<1)return;if(this.raknar){this.sen={...e};return}let n=this.nod(e);if(!(n<0)){this.raknar={...e},this.sen=null,this.ny.fill(tb);for(let e of this.hink)e.length=0;this.ny[n]=0,this.hink[0].push(n),this.k=0,this.tomma=0}}stega(e=5e3){if(!this.raknar){this.sen&&this.till(this.sen);return}let{ny:t,gr:n,hink:r}=this,i=e;for(;i>0;){let e=r[this.k&7];if(!e.length){if(this.k++,++this.tomma>8){[this.d,this.ny]=[this.ny,this.d],this.mal=this.raknar,this.raknar=null,this.klar=!0;return}continue}this.tomma=0;let a=e.pop();if(t[a]===this.k){i--;for(let e=0,i=a*8;e<8;e++,i++){let a=n[i];if(a<0)continue;let o=this.k+nb[e];o<t[a]&&(t[a]=o,r[o&7].push(a))}}}}hela(e){let t=this.mal;if(!(this.klar&&!this.raknar&&t&&Math.hypot(t.x-e.x,t.z-e.z)<12&&Math.abs(t.y-e.y)<2))for(this.raknar=null,this.till(e);this.raknar;)this.stega(1e6)}langd(e){let t=this.nod(e);return t<0||this.d[t]>=tb?tb:this.d[t]*this.b.g.S/5}vag(e){let t=this.b,{d:n,gr:r}=this,i=this.nod(e);if(!this.klar||i<0||n[i]>=tb)return[];let a=[t.plats(i)];for(let e=0;e<130&&n[i]>0;e++){let e=-1,o=n[i];for(let t=0;t<8;t++){let a=r[i*8+t];a>=0&&n[a]<o&&(o=n[a],e=a)}if(e<0)break;i=e,a.push(t.plats(i))}return t.rata(e,a)}},ib=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,ab=class{constructor(e,t,n){this.flode=new rb(e.bana),Object.assign(this,{m:e,d:t,n,hem:{...e.spelare.p},larm:-1,ropar:null,sist:null,sist_t:99,tyst:0,stilla:0,sen:0,lugnt:0,hamt:0,kommer:[],ut:null,gick:4,ko:new Set,vald:null,vagor:t.vagor.map((e,r)=>e.slice(0,(t.antal?.[n.id]??n.vagor)[r])).filter(e=>e.length),efter:[`vakt`,`stormare`,`vakt`,`skytt`,`stormare`,`vakt`,`vakt`,`stormare`].slice(0,t.efter?t.efter+{latt:-1,normal:0,svar:1}[n.id]:0)})}get spar(){return this.ut?this.hamt>0&&!this.slutet?2:0:this.stilla>12&&!this.d.hamta?0:2}tur(e){return this.vald===e?(this.vald=null,e.tur_t=this.m.tid,!0):(this.ko.add(e),!1)}ko_(){let e=null;for(let t of this.ko)t.uppe()&&(!e||(t.tur_t??-1)<(e.tur_t??-1))&&(e=t);this.vald=e,this.ko.clear()}far(e){let t=0;for(let n of this.m.vakter)n!==e&&n.uppe()&&n.lage===`strid`&&(n.gor===`fram`||n.gor===`oppet`)&&n.syns&&t++;return t<this.n.skjutare}stormar(e){let t=0;for(let n of this.m.vakter)n!==e&&n.uppe()&&n.slag===`stormare`&&n.gor===`jaga`&&t++;return t<2}vantaIn(e,t){let n=0;for(let t of this.m.vakter)if(t!==e&&t.uppe()&&t.lage===`strid`&&!t.post){if(t.syns)return!1;if(t.gor===`jaga`&&t.p!==e.p){let r=this.m.avst(t.p,e.p);r>5&&r<26&&Math.abs(t.p.y-e.p.y)<6&&n++}}return n>0}sedd(e){this.sist={...e},this.sist_t=0,this.tyst=this.stilla=0}hort(e){this.sist_t>1&&(this.sist={...e},this.sist_t=.5),this.tyst=this.stilla=0}smallt(){this.tyst=this.stilla=0}nere(){this.tyst=this.stilla=0}runt(e){this.m.hand({typ:`runt`,vid:ib(e-this.m.spelare.gir)})}kontakt(e){this.sedd(this.m.spelare.p),this.larm<0&&!this.ropar&&(this.ropar={v:e,t:this.n.varsel},this.m.hand({typ:`ropar`,id:e.id}))}larma(){let e=this.m;this.larm=0,this.ropar=null,e.hand({typ:`larm`});for(let t of e.vakter)t.uppe()&&t.lage!==`strid`&&t.hos&&(t.post=!0,t.strida(e.spelare.p,e),t.sist_t=50);this.kalla(5),this.kommer.push(Math.max(4,14-e.tid))}vilar(){let e=this.m.spelare.p;return this.m.vakter.filter(e=>e.uppe()&&e.lage!==`strid`).map(t=>[this.m.avst(t.p,e),t]).sort((e,t)=>e[0]-t[0])}kalla(e){let t=this.vilar().slice(0,e);for(let[,e]of t)e.strida(this.sist??this.m.spelare.p,this.m);return t.length}slapp(){let e=((e,t)=>e.vakter.filter(e=>e.uppe()&&t(e)).sort((t,n)=>e.avst(t.p,e.spelare.p)-e.avst(n.p,e.spelare.p))[0])(this.m,e=>e.post);return e&&(e.post=!1,e.byt(`tanker`)),!!e}forstarkning(e=null,t=!1){let n=this.m,r=n.bana,i=n.spelare,a=i.ogon(),o=this.d.hem??24,s=n.tid<60&&n.avst(i.p,this.hem)<o,c=e?this.utflode.langd(i.p):0,l=(n,r)=>e?Math.max(0,r+this.utflode.langd(n)-c)*.8+Math.abs(r-(t?20:30))*.5:Math.abs(r-(t?20:26)),u=e=>n.avst(e,i.p)>=11&&!(s&&n.avst(e,this.hem)<o),d=[];if(t)for(let e=0,t=r.g,i=this.flode;e<60&&d.length<4;e++){let e=Math.floor(n.slump()*t.n),o=i.d[e]*t.S/5;if(o<16||o>27)continue;let s=r.plats(e);u(s)&&![.5,1.5].some(e=>r.fritt(a,{x:s.x,y:s.y+e,z:s.z}))&&d.push({p:s,namn:`alldeles i närheten`,l:o,poang:l(s,o)+2})}let f=this.d.in.map(e=>{let t={x:e[0],z:e[1],y:e[2]??r.hojd(e[0],e[1])},o=n.avst(t,i.p);if(!u(t)||o<50&&r.fritt(a,{x:t.x,y:t.y+1.4,z:t.z}))return null;let s=this.flode.langd(t);return s<95?{p:t,namn:e[3],l:s,poang:l(t,s)}:null}).filter(Boolean).concat(d).sort((e,t)=>e.poang-t.poang)[0];if(!f)return!1;let p=this.vagor[0];if(t&&this.efter.length>this.spar)p=[this.efter.shift()];else if(p)t&&p.length>1?p=[p.shift()]:this.vagor.shift();else return!1;for(let[e,t]of p.entries()){let a=n.vakter.find(e=>e.lage===`ute`&&e.slag===t)??n.vakter.find(e=>e.lage===`ute`);if(!a)break;let o=e*2.1,s=r.ruta(f.p.x+Math.cos(o)*.9*!!e,f.p.z+Math.sin(o)*.9*!!e,f.p.y),c=r.plats(s);a.p={...c},a.gir=Math.atan2(i.p.x-c.x,i.p.z-c.z),a.strida(i.p,n),a.gt=-e*.35}return n.hand({typ:`forstarkning`,namn:f.namn,p:f.p,antal:p.length,vid:ib(Math.atan2(f.p.x-i.p.x,f.p.z-i.p.z)-i.gir)}),this.tyst=0,!0}ute(){let e=this.m,t=e.spelare.p;this.flode.hela(t);let n=this.d.ut.map((t,n)=>{let r={x:t[0],z:t[1],y:t[2]??e.bana.hojd(t[0],t[1])},i=this.flode.langd(r);return i<200?{p:r,r:t[3],namn:t[4],l:i,i:n}:null}).filter(Boolean).sort((e,t)=>Math.abs(e.l-80)-Math.abs(t.l-80))[0];this.ut=n,this.utflode=new rb(e.bana),this.utflode.hela(n.p),e.hand({typ:`ut`,namn:n.namn,antal:e.tekniker.length,om:this.d.hamta?.tid}),this.larm<0&&this.larma(),this.vagor.splice(0,Math.max(0,this.vagor.length-(n.l>60?3:2))),this.utn=this.vagor.length,this.kommer=[1.5],this.kalla(4),this.hamt=this.d.hamta?.tid??0}stega(e){let t=this.m,n=this.n;if(this.ko_(),this.sist_t+=e,this.tyst+=e,this.stilla+=e,this.sen+=e,this.flode.till(this.sist??t.spelare.p),this.flode.stega(),this.ropar){let r=this.ropar;!r.v.uppe()||r.v.bedovad>0?(r.v=t.vakter.find(e=>e.uppe()&&e.lage===`strid`&&e.bedovad<=0),r.v?r.t=Math.max(r.t,.9*n.reakt):(this.ropar=null,t.hand({typ:`hannte`}))):(r.t-=e)<=0&&this.larma()}if(this.larm>=0){if(this.larm+=e,this.sist_t>(this.stilla>4?Math.min(n.hor,3.5):n.hor)){let e=t.spelare.p,n=t.slump()*6.28;this.sist={x:e.x+Math.cos(n)*1.5,y:e.y,z:e.z+Math.sin(n)*1.5},this.sist_t=2}let r=t.vakter.filter(e=>e.uppe()&&e.lage===`strid`&&!e.post);for(let t=this.kommer.length-1;t>=0;t--)(this.kommer[t]-=e)<=0&&(this.forstarkning(this.ut)?this.kommer.splice(t,1):this.vagor.length?this.kommer[t]=1:this.kommer.splice(t,1));this.lugnt=r.length<=1||this.tyst>4?this.lugnt+e:0;let i=n.andrum*(this.d.andrum??1)*(this.ut?1.4:1),a=this.d.andrum&&!this.ut&&this.vagor.length<=2*t.tekniker.filter(e=>!e.trygg).length;if(this.lugnt>(a?Math.max(i,6):i)){this.lugnt=0;let e=this.vilar()[0]?.[0]??99,t=this.vagor.length<2,n=this.kalla(4)||t&&!this.ut&&this.slapp();e>30&&!t?this.forstarkning(this.ut):!n&&!r.length&&(this.efter.length>this.spar||this.vagor[0]?.length>1||this.tyst>11)&&this.forstarkning(this.ut,!0)}if((this.gick-=e)<=0){this.gick=5+t.slump()*3;let e=r.filter(e=>e.slag!==`skytt`&&!e.runt&&!e.plan?.runt&&e.gor!==`oppet`&&Math.abs(e.p.y-t.spelare.p.y)<2);if(r.length>1&&e.length&&!r.some(e=>e.plan?.runt&&e.gor===`spring`)){let n=e.find(e=>e.slag===`stormare`)??e[Math.floor(t.slump()*e.length)];n.runt=!0,n.byt(`tanker`)}}}this.larm>=0&&(this.efter.length>this.spar||this.vagor.length)&&this.stilla>5&&this.sen>6&&!this.kommer.some(e=>e<4)&&!t.vakter.some(e=>e.uppe()&&e.lage===`strid`&&!e.post&&this.flode.langd(e.p)<20)&&(this.sen=0,this.forstarkning(this.ut,!0)),this.hamt>0&&(this.hamt-=e)<17&&!this.slutet&&(this.slutet=!0,this.efter.length&&this.vagor.push(this.efter.splice(0)),this.kommer=this.vagor.map((e,t)=>t*3)),this.hamt<0&&(this.hamt=0,t.hand({typ:`framme`})),this.ut&&!this.kommer.length&&this.vagor.length&&this.utflode.langd(t.spelare.p)<this.ut.l*(this.vagor.length/this.utn+.08)&&(this.kommer=[0]),this.ut&&t.avst(t.spelare.p,this.ut.p)<this.ut.r&&(this.hamt>0?this.haller||(this.haller=!0,t.hand({typ:`hall`,t:this.hamt,i:this.ut.i})):t.tekniker.every(e=>t.avst(e.p,t.spelare.p)<9)?t.slut(`klart`):this.vantar||(this.vantar=!0,t.hand({typ:`vanta`})))}},ob=Math.hypot,sb=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n),cb=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,lb=class{constructor(e){this.m=e,this.spar=[]}med(e){let t=this.m.spelare;this.spar.length||this.spar.push({...t.p}),e.foljer=!0,e.i=this.spar.length-1,e.plats=this.m.tekniker.filter(e=>e.foljer).length,e.fart=0,e.huk=0,e.upp=1.3}stega(e){let t=this.m,n=t.spelare,r=this.spar;if(!r.length)return;let i=r[r.length-1];ob(n.p.x-i.x,n.p.z-i.z)>.55&&r.push({...n.p});for(let i of t.tekniker){if(!i.foljer||(i.upp-=e)>0)continue;let a=0,o=i.p;for(let e=i.i;e<r.length;e++)a+=ob(r[e].x-o.x,r[e].z-o.z),o=r[e];let s=1.2+i.plats*1.3,c=t.led&&t.led.larm>=0&&t.led.tyst<1.2&&a<11&&n.fart<3.4;i.rorlig=i.rorlig?a>s:a>s+1;let l=!i.rorlig||c&&a<7?0:a>7?5.2:Math.max(1.6,Math.min(4.6,1.4+(a-s)*1.5));i.huk=sb(i.huk,l===0&&c?1:0,e*3),i.fart=sb(i.fart,l,e*9);let u=i.fart*e;for(;u>0&&i.i<r.length;){let t=r[i.i],n=t.x-i.p.x,a=t.z-i.p.z,o=ob(n,a);if(o<=u)i.p.x=t.x,i.p.z=t.z,u-=o,i.i++;else{i.p.x+=n/o*u,i.p.z+=a/o*u,u=0;let t=cb(Math.atan2(n,a)-i.gir);i.gir+=Math.max(-7*e,Math.min(7*e,t*.25))}}i.p.y+=(t.bana.hojd(i.p.x,i.p.z,i.p.y)-i.p.y)*(1-Math.exp(-e*14)),i.steg=(i.steg??0)+i.fart*e/.95,i.steg>1&&(--i.steg,t.hand({typ:`steg`,p:{...i.p},underlag:t.bana.underlag(i.p.x,i.p.z,i.p.y),styrka:.45}))}}},ub=1.35,db=10.5,fb=9,pb=Math.hypot,mb=.55;function hb(e,t){let n=e.bana,r={x:t.x,y:t.y+.35,z:t.z},i=0;for(let a of e.vakter){if(!a.uppe())continue;let o=e.avst(a.p,t);if(o>fb||!n.fritt(r,{x:a.p.x,y:a.p.y+1.3,z:a.p.z},4))continue;let s=Math.abs(Math.atan2(Math.sin(Math.atan2(t.x-a.p.x,t.z-a.p.z)-a.gir),Math.cos(Math.atan2(t.x-a.p.x,t.z-a.p.z)-a.gir)));a.bedovad=Math.max(a.bedovad??0,(1.4+3.4*(1-o/fb))*(s<1.4?1:.6)),i++}let a=e.spelare,o=a.ogon(),s=pb(o.x-t.x,o.y-t.y,o.z-t.z),c=a.rikt(),l=((t.x-o.x)*c.x+(t.y-o.y)*c.y+(t.z-o.z)*c.z)/(s||1),u=n.fritt(r,o,4)&&s<12?Math.max(0,1-s/12)*(l>.2?1:.35):0;e.hand({typ:`small`,p:{...t},blind:u,antal:i}),e.led?.hort(a.p);for(let n of e.vakter)n.uppe()&&n.lage===`lugn`&&e.avst(n.p,t)<30&&n.hor(t,e,!0)}var gb={latt:{id:`latt`,namn:`Lätt`,skada:.5,reakt:1.5,fel:1.35,skjutare:2,vagor:[2,1,2],andrum:8,hor:12,lak:[3.5,12],granater:4,ammo:30,varsel:2.2},normal:{id:`normal`,namn:`Normal`,skada:.62,reakt:1.15,fel:1.08,skjutare:3,vagor:[3,2,3],andrum:6,hor:8,lak:[4,11],granater:3,ammo:20,varsel:1.6},svar:{id:`svar`,namn:`Svår`,skada:.78,reakt:.8,fel:.9,skjutare:4,vagor:[4,3,4],andrum:4,hor:6,lak:[6,7],granater:2,ammo:15,varsel:1.1}},_b=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},vb=[[[-5.2,7.4,-1.1],[-9.6,8.6,-.9],[-3.2,9.6,.9]],[[4.6,7.6,1.2],[9.2,8.4,1],[2.8,8.9,-.9]],[[2.4,7.6,-1.2],[-3.4,7.8,-.7]]],yb=[[[-3,3.6,1.3],[-6.4,1.9,.6]],[[-6.8,3.5,1.57],[-2.6,1.1,.9]],[[-5.9,1.5,1.2],[-3.3,4.2,1.9]]],bb=[[[2.6,1.6,.9],[3.5,3.9,-1.2]],[[6.3,2.5,-1.57],[3,3.5,-1.3]],[[3.2,2.9,-1.4],[6.2,1.5,-.9]]],xb=[[[3.6,-2.4,0],[-1.9,-1.6,1.2],[5.6,-2.2,-.6]],[[-4.2,-1.3,1],[.9,-1.5,.6]],[[6.2,-1.6,-1.2],[2.9,-3.1,-1.57],[.6,-1.3,0]]],Sb=[[[6.9,3.2,-1.8],[6.1,.75,-.7],[2.4,3.6,1.9]],[[-7.2,1.3,1.2],[-2.3,-4.4,-.5],[3.7,-4.2,.4],[6.7,-3.6,-1]]],Cb=class{constructor(e,t=1,n=null,r=`normal`){if(n?.gisslan)return this.stor(e,t,n,r);this.karta=e,this.fro=t,this.def=n;let i=this.slump=_b(t*7919+13),a=e=>e[Math.floor(i()*e.length)];this.bana=new t6(e),this.tid=0,this.lage=`pagar`,this.h=[],this.start=a([[2.6,20.4],[-4.2,20.8],[6.8,19.6]]),this.vakter=[[vb,`vakt1`],[yb,`vakt2`],[bb,`vakt1`],[xb,`vakt2`]].map(([e,t],n)=>new _6(n,t,a(e),i));let o=Sb.map(a);this.tekniker=o.map(([e,t,n],r)=>({id:r,fig:r?`tekniker2`:`tekniker1`,p:{x:e,y:.42,z:t},gir:n,trygg:!1}));for(let e of this.vakter)e.p.y=this.bana.hojd(e.p.x,e.p.z);let[s,c]=this.start;this.spelare=new s6({x:s,y:this.bana.hojd(s,c),z:c},Math.atan2(0-s,5-c),n?.reserv),this.bana.nat(),n?.strid&&this.rusta({start:{x:s,y:this.spelare.p.y,z:c},vakter:this.vakter.map(e=>({fig:e.fig,runda:e.runda.map(([e,t,n])=>[e,t,n,this.bana.hojd(e,t)])}))},n,gb[r]??gb.normal)}stor(e,t,n,r){let i=_b(t*7919+13);Object.assign(this,{karta:e,fro:t,def:n,slump:i,bana:new g3(e,n),tid:0,lage:`pagar`,h:[]});let a=function(e,t,n){let r=e=>e[Math.floor(n()*e.length)],i=r(t.start),a={x:i[0],z:i[1],y:e.hojd(i[0],i[1],i[2]??0),gir:i[3]??Math.atan2(t.mot[0]-i[0],t.mot[1]-i[1])},o=function(e,t){let n=e.nat();if(n.rum)return n.rum;let r=n.nas=new Uint8Array(n.n),i=[e.ruta(t.x,t.z,t.y)];r[i[0]]=1;let a=[];for(let t;(t=i.pop())!==void 0;){let a=n.ruta[t],o=a%n.nx,s=a/n.nx|0;for(let[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=e.nod(o+a,s+c,n.y[t],.34);l>=0&&!r[l]&&(r[l]=1,i.push(l))}}for(let t=0;t<n.n;t++){if(!r[t])continue;let i=n.ruta[t],o=i%n.nx,s=i/n.nx|0,c=n.y[t],l=0;for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])for(let r of[1,2,3]){if(e.nod(o+t*r,s+n*r,c,.34)<0)break;l++}let u=e.plats(t),d=e.rummet(u.x,u.z,u.y)?.id??`ute`;(a[d]??=[]).push([t,l])}return n.rum=a}(e,a),s={...a,y:a.y+1.6},c=(t,n,i=60)=>{let a=null,s=-1e9,c=r(t.rum),l=o[c]??[];if(t.yta&&(l=o[c+t.yta]??=l.filter(([n])=>{let r=e.plats(n);return r.x>t.yta[0]&&r.z>t.yta[1]&&r.x<t.yta[2]&&r.z<t.yta[3]})),!l.length)throw Error(`tomt: `+c);for(let t=0;t<i;t++){let[t,i]=r(l),o=e.plats(t),c=n(o,i);c>s&&(s=c,a=o)}return a&&{...a,rum:c}},l=[],u=new Set;for(let r of t.gisslan){let t=r.rum.filter(e=>!u.has(e)),i=c({...r,rum:t.length?t:r.rum},(t,r)=>(r<12?3:0)+(r>6?2:0)-(d6(e,t,1.1)?20:0)-(l.some(e=>u6(e.p,t)<6)?10:0)+n());u.add(i.rum);let a=f6(e,i,.9),o=0;for(let e=1;e<12;e++)p6(a,e)>p6(a,o)&&(o=e);l.push({p:{x:i.x,y:i.y,z:i.z},gir:o*c6+(n()-.5)*.5,rum:i.rum})}let d=[];for(let[r,i]of t.vakter.entries()){let o=i.hos===void 0?null:l[i.hos],u=c(o?{rum:[o.rum]}:i,(r,i)=>{let c=u6(r,a),u=n()*2+i*.2-(d6(e,r,.9)?6:0)-Math.max(0,(t.avstand??14)-c)*3;c<45&&e.fritt(s,{x:r.x,y:r.y+1.5,z:r.z})&&(u-=c<22?12:4);for(let e of d){let t=u6(e.p,r);t<3?u-=12:t<6&&(u-=3)}for(let e of l){let t=u6(e.p,r);t<1.3&&(u-=15),e===o&&(u-=Math.abs(t-2.8)*1.2)}return u}),f=f6(e,u),p=e.dorrar.filter(e=>Math.abs(e.y-u.y)<1).map(e=>[l6(e.x-u.x,e.z-u.z),e]).sort((e,t)=>e[0]-t[0])[0],m=0,h=-1;for(let e=0;e<12;e++){let t=Math.min(p6(f,e),20)*(.6+n()*.6);p&&p[0]<9&&(t+=9*Math.max(0,Math.cos(e*c6-Math.atan2(p[1].x-u.x,p[1].z-u.z)))),t>h&&(h=t,m=e*c6)}let g=[[u.x,u.z,m,u.y]];if(i.gar!==!1)for(let t=0;t<14;t++){let t=c({rum:i.till??[u.rum],yta:i.yta},(t,r)=>r*.3+n()*3-(d6(e,t,.8)?5:0),12);if(!t||u6(t,u)<3.5||!e.vag(u,t,i.langst??26).length||e.langd<3.5||e.fritt(s,{x:t.x,y:t.y+1.5,z:t.z})&&u6(t,a)<16)continue;let r=f6(e,t),o=0;for(let e=1;e<12;e++)p6(r,e)*(.7+n()*.3)>p6(r,o)&&(o=e);if(g.push([t.x,t.z,o*c6,t.y]),g.length>(i.stopp??1))break}d.push({fig:i.fig??(r%2?`vakt2`:`vakt1`),runda:g,p:u,rum:u.rum})}return{start:a,vakter:d,gisslan:l}}(this.bana,n,i);return this.start=[a.start.x,a.start.z],this.vakter=a.vakter.map((e,t)=>new _6(t,e.fig,e.runda,i)),this.tekniker=a.gisslan.map((e,t)=>({id:t,fig:t%2?`tekniker2`:`tekniker1`,p:e.p,gir:e.gir,rum:e.rum,trygg:!1})),this.spelare=new s6({x:a.start.x,y:a.start.y,z:a.start.z},a.start.gir,n.reserv),n.strid&&this.rusta(a,n,gb[r]??gb.normal),this}rusta(e,t,n){let r=this.slump;this.niva=n,this.led=new ab(this,t.strid,n),this.folje=new lb(this),this.granater=[],this.gnr=0,this.vakter=e.vakter.map((e,i)=>Object.assign(new eb(i,e.fig,e.runda,r,t.vakter[i].slag,n),{hos:t.vakter[i].hos!==void 0}));for(let t of[...this.led.vagor.flat(),...this.led.efter]){let i=this.vakter.length,a=new eb(i,i%2?`vakt2`:`vakt1`,[[e.start.x,e.start.z,0,e.start.y]],r,t,n);a.lage=`ute`,this.vakter.push(a)}if(t.syn)for(let e of this.vakter)e.slag===`skytt`&&(e.syn=t.syn*1.6);t.strid.tag&&(this.tomtag=new w3(this,t.strid.tag)),Object.assign(this.spelare,{granater:n.granater,kast:0,lak:n.lak})}avst(e,t){return this.bana.stor?Math.hypot(e.x-t.x,e.z-t.z,((e.y??0)-(t.y??0))*2.2):Math.hypot(e.x-t.x,e.z-t.z)}hand(e){this.h.push(e)}ta(){let e=this.h;return this.h=[],e}stega(e,t){if(this.lage!==`pagar`){this.bana.stega(e);for(let e of this.vakter)e.v.x=e.v.z=e.fart=0}else{this.tid+=e,this.bana.stega(e),this.spelare.stega(e,t,this.bana,this),this.led?.stega(e),this.tomtag?.stega(e);for(let t of this.vakter)t.stega(e,this);this.led&&this.extra(e,t),this.kan=this.nara(),t.anvand&&this.kan&&this.anvand(this.kan)}}extra(e,t){let n=this.spelare;t.kasta&&function(e){let t=e.spelare;t.granater<=0||t.kast>0||t.ladd>0||t.halsa<=0||(t.granater--,t.kast=mb,e.hand({typ:`ljud`,namn:`tyg`,egen:!0}))}(this),function(e,t){let n=e.spelare,r=e.bana;if(n.kast>0){let i=n.kast;if(n.kast-=t,i>.31000000000000005&&n.kast<=.31000000000000005){let t=n.rikt(0,.16),i=n.ogon(),a=r.strale(i,t,.45)?i:{x:i.x+t.x*.35,y:i.y+t.y*.35-.05,z:i.z+t.z*.35};e.granater.push({p:a,v:{x:t.x*db+n.v.x,y:t.y*db+1.2,z:t.z*db+n.v.z},t:ub,id:++e.gnr})}}for(let n=e.granater.length-1;n>=0;n--){let i=e.granater[n];if(i.t-=t,!i.still){i.v.y-=9.8*t;let n=pb(i.v.x,i.v.y,i.v.z),a={x:i.v.x/n,y:i.v.y/n,z:i.v.z/n},o=n>.01?r.strale(i.p,a,n*t+.04):null;if(o){let t=o.n,r=i.v.x*t.x+i.v.y*t.y+i.v.z*t.z;for(let e of[`x`,`y`,`z`])i.v[e]=(i.v[e]-t[e]*r)*.66-t[e]*r*.38;n>1&&e.hand({typ:`ljud`,namn:`granatstuds`,p:{...i.p}})}else for(let e of[`x`,`y`,`z`])i.p[e]+=i.v[e]*t;let s=r.hojd(i.p.x,i.p.z,i.p.y)+.035;i.p.y<s&&(i.p.y=s,i.v.y<-1&&e.hand({typ:`ljud`,namn:`granatstuds`,p:{...i.p}}),i.v.y=Math.abs(i.v.y)>.8?-i.v.y*.36:0,i.v.x*=.62,i.v.z*=.62,pb(i.v.x,i.v.z)<.25&&!i.v.y&&(i.still=!0))}i.t<=0&&(e.granater.splice(n,1),hb(e,i.p))}}(this,e),this.folje.stega(e);for(let e of this.vakter)e.lage===`fallen`&&!e.tagen&&this.tid-e.fallt>.7&&this.avst(e.p,n.p)<1.15&&n.reserv<210&&(e.tagen=!0,n.reserv+=this.niva.ammo,this.hand({typ:`ammo`,antal:this.niva.ammo}))}nara(){let e=this.spelare,t=e.rikt(),n=e.ogon(),r=this.tekniker.filter(e=>!e.trygg).map(t=>[t,this.avst(t.p,e.p)]).filter(([e,r])=>r<1.9&&((e.p.x-n.x)*t.x+(e.p.z-n.z)*t.z)/(r||1)>.55).sort((e,t)=>e[1]-t[1])[0];if(r)return{typ:`tekniker`,t:r[0]};let i=this.bana.siktad(n,t);return i&&{typ:`dorr`,d:i,oppen:i.mal>0}}anvand(e){e.typ===`dorr`?this.dorren(e.d):(e.t.trygg=!0,this.hand({typ:`trygg`,id:e.t.id}),this.folje?.med(e.t),this.tekniker.every(e=>e.trygg)&&(this.led?this.led.ute():this.slut(`klart`)))}dorren(e,t){if(t&&e.mal>0)return;let n=this.bana.vaxla(e,[this.spelare.p,...t||!this.bana.stor?[]:this.vakter.filter(e=>e.uppe()).map(e=>e.p)]);if(!n)return;let r=this.bana.dorrplats(e);if(n===`last`)return this.hand({typ:`ljud`,namn:`klick`,p:r});this.hand({typ:`ljud`,namn:n,p:r}),t||this.buller(r,4.5)}buller(e,t,n=!1,r=null){t*=this.tomtag?.damp(e.y,n)??1,n&&!r&&this.led?.hort(e);for(let i of this.vakter)i!==r&&i.uppe()&&this.avst(i.p,e)<(this.bana.rum(i.p.x,i.p.z,i.p.y)===this.bana.rum(e.x,e.z,e.y)||this.bana.fritt(i.ogon(),{x:e.x,y:i.p.y+1.3,z:e.z})?t:t*.55)&&i.hor(r?this.spelare.p:e,this,n)}larma(e){this.led?.kontakt(e);for(let t of this.vakter)t!==e&&t.uppe()&&this.avst(t.p,e.p)<(this.def?.larm??15)&&t.hor(this.spelare.p,this,!0)}kapsel(e,t,n,r,i){let a=r.x-n.x,o=r.y-n.y,s=r.z-n.z,c=e.x-n.x,l=e.y-n.y,u=e.z-n.z,d=a*a+o*o+s*s,f=a*t.x+o*t.y+s*t.z,p=c*a+l*o+u*s,m=c*t.x+l*t.y+u*t.z,h=d-f*f,g=Math.min(1,Math.max(0,h>1e-6?(p-m*f)/h:0)),_=n.x+a*g,v=n.y+o*g,y=n.z+s*g,b=(_-e.x)*t.x+(v-e.y)*t.y+(y-e.z)*t.z,x=(e.x+t.x*b-_)**2+(e.y+t.y*b-v)**2+(e.z+t.z*b-y)**2;return b>0&&x<i*i?b-Math.sqrt(i*i-x):-1}kula(e,t,n,r){let i=this.bana.stor?120:90,a=this.bana.strale(e,t,i),o=a?a.t:i,s=null,c=``,l=r===this.spelare?this.vakter.filter(e=>e.uppe()):[this.spelare];for(let n of l){let r=n.ogon(),i=n.gir,a={x:Math.sin(i),z:Math.cos(i)},l=n.p.y,u=r.y-l,d=[[`huvud`,{x:r.x+a.x*.02,y:r.y+.04,z:r.z+a.z*.02},null,.13],[`bal`,{x:n.p.x,y:l+u*.58,z:n.p.z},{x:n.p.x+a.x*.05,y:r.y-.33,z:n.p.z+a.z*.05},.215],[`ben`,{x:n.p.x,y:l+.12,z:n.p.z},{x:n.p.x,y:l+u*.55,z:n.p.z},.165]];for(let[r,i,a,l]of d){let u=this.kapsel(e,t,i,a??{...i,y:i.y+.04},l);u>0&&u<o&&(o=u,s=n,c=r)}}let u={x:e.x+t.x*o,y:e.y+t.y*o,z:e.z+t.z*o};return this.def?.lyft&&this.hand({typ:`kulbana`,o:e,d:t,t:o}),s?(this.hand({typ:`traff`,p:u,d:t,del:c,id:s.id??-1,egen:r===this.spelare}),s===this.spelare?s.skada(n*(.8+this.slump()*.4)*(c===`huvud`?1.7:c===`ben`?.6:1),r.p,this):s.traff(c,n,t,this),!0):(a&&this.hand({typ:`nedslag`,p:u,n:a.n,d:t,sort:a.sort,dorr:a.dorr}),r===this.spelare?this.buller(u,4.5):this.hand({typ:`forbi`,o:e,d:t,t:o}),!1)}slut(e){this.lage===`pagar`&&(this.lage=e,this.hand({typ:`slut`,hur:e}))}},wb=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))))*n*(3-2*n),Tb=(e,t,n)=>e+(t-e)*n,Eb=e=>({p:new V(e[0],e[1],e[2]),q:new dn(e[3],e[4],e[5],e[6])}),e8={p:new V,q:new dn},t8=(e,t,n)=>({p:e.p.clone().lerp(t.p,n),q:e.q.clone().slerp(t.q,n)}),n8=class{constructor(e,t,n){this.kam=t;let r=this.a=new r3(e,`armar`,`falk`,`karbin`);this.g=new oi,this.g.matrixAutoUpdate=!1,this.g.add(r),n.add(this.g);let i=r.R;this.ibild=Eb(i.ibild),this.ilag=Eb(i.ilag),r.med.push([10,r],[17,r.vapen.del.magasin]),r.vapen.del.magasin.userData.hem=!0,r.spela(`sikta`,{takt:0}),this.v=r.vapen,this.prick=new Cd({transparent:!0,depthWrite:!1,blending:2,uniforms:{rikt:{value:new V(0,0,-1)}},vertexShader:`varying vec3 w; varying vec2 u; void main(){ u = uv; w = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`varying vec3 w; varying vec2 u; uniform vec3 rikt; void main(){ vec3 d = normalize(w - cameraPosition); float a = length(cross(d, rikt)) + step(dot(d, rikt), 0.0); vec2 q = abs(u * 2.0 - 1.0); float glas = 1.0 - smoothstep(0.85, 0.92, pow(pow(q.x, 5.0) + pow(q.y, 5.0), 0.2)); float f = fwidth(a) * 0.7; gl_FragColor = vec4((vec3(14.0, 0.8, 0.4) * (1.0 - smoothstep(0.0017 - f, 0.0017 + f, a)) + vec3(1.0, 0.03, 0.01) * exp(-a * 520.0) * 0.5) * glas, 1.0); }`});let a=new K(new md(.0318,.0305),this.prick);a.position.set(0,.1428,-.0535),a.renderOrder=3,this.v.add(a),this.mynn=new oi,this.mynn.position.set(...i.v_mynning.slice(0,3)),this.ut=new oi,this.ut.position.set(...i.v_utkast.slice(0,3)),this.v.add(this.mynn,this.ut),this.g.traverse(e=>e.layers.set(2)),r.mat.userData.u.vav.value=1.2,Object.assign(this,{slap:{x:0,y:0},slapv:{x:0,y:0},kick:0,kickv:0,rull:0,rullv:0,stot:new V,stotv:new V,gang:0,styrka:0,rusa:0,sida:0,nara:0,egen:0,slut:0,tid:0,y:null,forra:null,landa:0})}skott(e){let t=e.sikte>.5;this.slut=1,this.kickv+=t?30:38,this.rullv+=(Math.random()<.6?1:-1)*(4+Math.random()*5),this.stotv.x+=(Math.random()-.5)*3*(t?.7:1),this.stotv.z+=t?3.5:5}ont(e){let t=new V(e.x,e.y+1.4,e.z).sub(this.kam.position).applyQuaternion(this.kam.quaternion.clone().invert()).normalize();this.stotv.addScaledVector(t,20),this.rullv+=Math.sign(t.x+.01)*28}rita(e,t,n){e=Math.min(e,.05),this.tid+=e;let r=this.kam,i=t.fart,a=t.huk,o=t.gir,s=t.ogon(),c=t=>1-Math.exp(-e*t);this.y=this.y===null||Math.abs(s.y-this.y)>.8?s.y:Tb(this.y,s.y,c(26));let l=wb(4.6,5.6,i);this.styrka=Tb(this.styrka,Math.min(1.25,i/n6.ga),c(11)),this.gang+=i*e/(l>.5?2.36:a>.5?1.24:1.72)*Math.PI*2,this.rusa=Tb(this.rusa,l,c(9));let u=this.gang,d={x:-Math.cos(o),z:Math.sin(o)},f={x:Math.sin(o),z:Math.cos(o)},p=Math.sin(u)*Tb(.007,.016,this.rusa)*this.styrka*(1-.6*t.sikte),m=-Math.abs(Math.sin(u))*Tb(.011,.028,this.rusa)*this.styrka*(1-.6*t.sikte);this.sida=Tb(this.sida,(t.v.x*d.x+t.v.z*d.z)/n6.ga,c(8));for(let t of[`x`,`y`,`z`])this.stotv[t]=(this.stotv[t]-this.stot[t]*260*e)*Math.exp(-22*e),this.stot[t]+=this.stotv[t]*e;this.rullv=(this.rullv-this.rull*220*e)*Math.exp(-17*e),this.rull+=this.rullv*e,r.position.set(s.x+d.x*(t.lutn*.36+p)-f.x*this.stot.z*.03,this.y+m,s.z+d.z*(t.lutn*.36+p)-f.z*this.stot.z*.03),r.quaternion.setFromEuler(new hr(t.tipp+t.rek.y+m*.25+this.stot.z*.02,o+t.rek.x+Math.PI+p*.12+this.stot.x*.02,-t.lutn*.17-this.sida*.014+this.rull*.022+Math.sin(u)*.0035*this.rusa,`YXZ`));let h=wb(0,1,t.sikte),g=Tb(62,45,h)+this.rusa*3.5;Math.abs(r.fov-g)>.01&&(r.fov=g,r.updateProjectionMatrix());let _=t.rikt();this.prick.uniforms.rikt.value.set(_.x,_.y,_.z);let v=this.forra?(e=>e-Math.round(e/(Math.PI*2))*Math.PI*2)(o-this.forra.x):0,y=this.forra?t.tipp-this.forra.y:0;this.forra={x:o,y:t.tipp};let b=this.slap,x=this.slapv,S=Tb(.24,.1,h),C=Tb(.07,.015,h);b.x-=v*S,b.y-=y*S;let w=Math.hypot(b.x,b.y);w>C&&(b.x*=C/w,b.y*=C/w);for(let t of[`x`,`y`])x[t]=(x[t]-b[t]*220*e)*Math.exp(-22*e),b[t]+=x[t]*e;this.kickv=(this.kickv-this.kick*420*e)*Math.exp(-24*e),this.kick+=this.kickv*e;let T=new V(0,0,-1).applyQuaternion(r.quaternion),E=n.strale(r.position,T,1.2);this.nara=Tb(this.nara,wb(.95,.5,E?E.t:9),c(12));let D=1-wb(0,1,t.beredd),O=this.nara*(1-D),ee=this.a;t.ladd>0?(ee.spela(`ladda`,{takt:0,ton:.16}),ee.nu.t=(1-t.ladd/a6.ladd)*79/30):(ee.spela(`sikta`,{takt:0,ton:.2}),ee.nu.t=h*11/30),ee.stega(e),this.egen=Tb(this.egen,t.ladd>0?.75:0,c(14)),this.slut=t.mag===0&&t.ladd<=0?1:Math.max(0,this.slut-e/.055),this.v.del.slutstycke&&(this.v.del.slutstycke.position.z=.056*this.slut);let k=ee.bild_i+ee.R.nb*4+24;this.v.del.magasin.visible=ee.nu.k!==`ladda`||ee.R.X[k]>.5;let te=1-h*.86,ne=Math.min(1+.5*this.rusa,this.styrka),A={p:new V(b.x*.1-this.sida*.006*(1-h),-b.y*.08-O*.05,this.kick*.03+O*.1),q:new dn().setFromEuler(new hr(b.y*.9+this.kick*Tb(.075,.016,h)-O*.62,b.x,this.rull*.05+b.x*.6-this.sida*.035*(1-h),`YXZ`))},re=t8(e8,t8(this.ibild,this.ilag,D),(1-h)*(1-this.egen)),j=new W().compose(re.p,re.q,new V(1,1,1)).multiply(new W().compose(A.p,A.q,new V(1,1,1))),ie=new W().makeTranslation(-Math.sin(u)*.0075*ne*te,(Math.cos(2*u)*.0055*ne+Math.sin(this.tid*1.5)*.0018)*te,0);r.updateMatrixWorld(),this.g.matrix.copy(r.matrixWorld).multiply(j).multiply(ie),this.g.matrixWorldNeedsUpdate=!0,this.g.updateMatrixWorld(!0)}plats(e){return(e===`ut`?this.ut:this.mynn).getWorldPosition(new V)}},X=Math.random,r8=e=>new V(e.x,e.y,e.z);function i8(e,t){let n=new fp;n.setAttribute(`position`,new Sa(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.instanceCount=e;let r={};for(let[t,i]of[[`a0`,4],[`v0`,4],[`f0`,4],[`s0`,4]])r[t]=new hc(new Float32Array(e*i),i),r[t].setUsage(xt),n.setAttribute(t,r[t]);r.a0.array.fill(-99);let i=new Cd({side:2,transparent:!0,depthWrite:!1,blending:t?2:1,uniforms:{tid:{value:0}},vertexShader:`attribute vec4 a0, v0, f0, s0; uniform float tid; varying vec2 u; varying vec4 c; varying float fro; void main(){ float t = tid - a0.w, l = t / v0.w; u = position.xy; fro = fract(a0.w * 7.13 + a0.x * 3.7); c = f0; if (l < 0.0 || l > 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } float d = s0.w > 0.0 ? 1.5 : 5.0; vec3 p = a0.xyz + v0.xyz * (1.0 - exp(-t * d)) / d + vec3(0.0, -0.5 * s0.z * t * t, 0.0); vec3 v = v0.xyz * exp(-t * d) - vec3(0.0, s0.z * t, 0.0); vec4 m = viewMatrix * vec4(p, 1.0); float s = s0.x + s0.y * sqrt(l); vec2 q = position.xy * s; if (s0.w > 0.0) { vec2 r = normalize((viewMatrix * vec4(v, 0.0)).xy + 1e-5); q = r * position.y * (s + length(v) * s0.w) + vec2(-r.y, r.x) * position.x * s; } m.xy += q; c.a *= s0.w > 0.0 ? 1.0 - l * l : (1.0 - l) * (1.0 - l) * smoothstep(0.0, 0.08, l); gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec2 u; varying vec4 c; varying float fro; float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); } void main(){ float d = length(u); ${t?`float a = exp(-d * d * 3.5) - 0.03;`:`float a = smoothstep(1.0, 0.1, d + (n(u * 2.2 + fro * 40.0) - 0.5) * 0.9 + (n(u * 6.0 + fro * 90.0) - 0.5) * 0.3);`} if (a <= 0.0) discard; gl_FragColor = vec4(c.rgb, c.a * a); }`}),a=new K(n,i);a.frustumCulled=!1,a.renderOrder=t?8:7;let o=0;return a.ny=(t,n,a,s,c,l,u,d=0,f=0)=>{let p=o*4;o=(o+1)%e,r.a0.array.set([t.x,t.y,t.z,i.uniforms.tid.value],p),r.v0.array.set([n.x,n.y,n.z,a],p),r.f0.array.set([...s,c],p),r.s0.array.set([l,u,d,f],p);for(let e in r)r[e].needsUpdate=!0},a.tid=i.uniforms.tid,a}var a8=e=>new Sf().load(`./b/h/${e}.webp`);function o8(e=128,t=2.2,n=1){let r=new Uint8Array(e*e*4).fill(255);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=Math.max(0,1-Math.hypot(a+.5-e/2,i+.5-e/2)/(e/2));r[(i*e+a)*4+3]=255*(o**+t*n+o**26*(1-n))}let i=new dc(r,e,e);return i.magFilter=l,i.minFilter=d,i.generateMipmaps=!0,i.needsUpdate=!0,i}var s8=class{constructor(e){this.v=e;let t=e.scen,n=e.rorligt;this.rik=!!e.def?.lyft,this.rok=i8(this.rik?700:220,!1),this.gnist=i8(this.rik?420:260,!0),n.add(this.rok,this.gnist),this.ljus=e.blixt??[0,1].map(()=>new up(0xffb070,0,14,1.9));for(let e of this.ljus)e.layers.enableAll();t.add(this.ljus[0]),n.add(this.ljus[1]),this.lt=0,this.glod=o8(64,3);let r=o8(128,e.stor?3.4:2.2,e.stor?.75:1),i=(e,n,i)=>{let a=new is(new _o({map:r,blending:2,depthWrite:!1,depthTest:!1,transparent:!0,color:i}));return a.position.set(...e),a.scale.setScalar(n),a.renderOrder=4,a.userData.farg=i,a.userData.st=n,t.add(a),a};this.halo=e.halo.map(([e,t,n])=>i(e,t,new G(...n))),this.flamma=new is(new _o({map:a8(`eld`),blending:2,depthWrite:!1,transparent:!0,color:new G(9,5.5,2.4)})),this.flamma.visible=!1,this.flamma.renderOrder=9,this.flamma.layers.enableAll(),n.add(this.flamma);let a=new md(1,1);this.hal=new Cc(a,new ms({map:a8(`hal`),blending:4,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1}),90);let o=new hc(new Float32Array(180),2);for(let e=0;e<90;e++)o.setXY(e,e%2*.5,(e>>1)%2*.5);a.setAttribute(`uvo`,o),this.hal.material.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 uvo;
`+e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv = uv * 0.5 + uvo;`)},this.hal.frustumCulled=!1,this.hal.count=0,this.hi=0,this.hal.renderOrder=1,t.add(this.hal),this.hyl=new Cc(new dl(.0045,.0048,.045,7),new Td({color:0xb08a3c,metalness:.9,roughness:.32,envMap:(e.env.manover??e.env.ute).texture}),40),this.hyl.frustumCulled=!1,this.hd=Array.from({length:40},()=>null),this.hyi=0,n.add(this.hyl),this.nolla(),this.and=[]}nolla(){let e=new W().makeScale(0,0,0);for(let t=0;t<40;t++)this.hyl.setMatrixAt(t,e),this.hd[t]=null;this.hyl.instanceMatrix.needsUpdate=!0,this.hal.count=0,this.hi=0}mynning(e,t,n){let r=n?.085:.42;this.flamma.position.copy(e).addScaledVector(t,n?.02:.1),this.flamma.scale.setScalar(r*(.8+X()*.5)),this.flamma.material.rotation=X()*6.3,this.flamma.visible=!n||X()<.6,this.ft=n?.022:.045;for(let n of this.ljus)n.position.copy(e).addScaledVector(t,.15);if(this.ls=n?.55:13,this.lt=1,this.vit){this.vit=!1;for(let e of this.ljus)e.color.set(0xffb070);this.flamma.material.color.setRGB(9,5.5,2.4)}for(let r=0;r<(n?2:3);r++)this.rok.ny(e,t.clone().multiplyScalar(1.5+X()*2.5).add(new V(X()-.5,X()*.5,X()-.5)),.5+X()*.5,[.35,.37,.4],n?.1:.16,.03,.22);if(!n)for(let n=0;n<4;n++)this.gnist.ny(e,t.clone().multiplyScalar(9+X()*14).add(new V(X()-.5,X()-.5,X()-.5).multiplyScalar(6)),.05+X()*.08,[6,3.2,1],.8,.004,0,3,.012)}spar(e,t,n){if(this.sn=((this.sn??0)+1)%3)return;let r=Math.min(n,40);if(r<3)return;let i=r8(e).addScaledVector(r8(t),1.5);this.gnist.ny(i,r8(t).multiplyScalar(190),Math.min(.2,r/190),[5,2.6,1.1],.7,.006,0,0,.006)}nedslag({p:e,n:t,d:n,sort:r,dorr:i}){let a=r8(t),o=r8(e),s=r8(n).reflect(a).lerp(a,.55).normalize(),c=r===`sno`,l=this.v.stor?Math.min(.5,.06+(this.v.rum[this.v.cellen(o.x,o.y,o.z)]?.ljus??.1)*.9):Math.abs(o.x)<8&&Math.abs(o.z)<5?.3:.16,u=c?[.34,.4,.5]:r===`tra`?[.2*l*3,.15*l*3,.1*l*3]:r===`plat`?[.22,.22,.22]:[l*1.1,l*1.12,l*1.05];for(let e=0;e<(c?9:r===`plat`?3:this.rik?5:7);e++)this.rok.ny(o,s.clone().multiplyScalar(1+X()*3.4).add(new V(X()-.5,X()-.2,X()-.5).multiplyScalar(1.6)),.45+X()*.9,u,c?.55:this.rik?.26:.34,.02,.1+X()*.24,.5);if(!c)for(let e=0;e<(r===`plat`?12:5);e++)this.gnist.ny(o,s.clone().multiplyScalar(2+X()*7).add(new V(X()-.5,X()-.3,X()-.5).multiplyScalar(5)),.12+X()*.28,r===`plat`?[7,4,1.4]:[2.2,1.6,.9],.9,.0035,0,9,.014);for(let e=0;e<5;e++)this.rok.ny(o,s.clone().multiplyScalar(1.5+X()*3).add(new V(X()-.5,X(),X()-.5).multiplyScalar(2.4)),.5+X()*.4,u.map(e=>e*.5),.9,.007+X()*.008,0,9.8);if(this.rik&&!c){if(r!==`plat`)for(let e=0;e<2;e++)this.rok.ny(o,s.clone().multiplyScalar(.3+X()*.7).add(new V(X()-.5,X()*.5,X()-.5).multiplyScalar(.7)),.9+X()*.9,u.map(e=>e*.8),.13,.05,.2+X()*.16,.15);for(let e=0;e<7;e++){let e=.35+X()*.6;this.rok.ny(o,s.clone().multiplyScalar(.8+X()*3.6).add(new V(X()-.5,X()*1.2,X()-.5).multiplyScalar(2.2)),.7+X()*.5,u.map(t=>t*e),1,.006+X()*X()*.022,0,9.8)}}if(i)return;let d=new dn().setFromUnitVectors(new V(0,0,1),a).multiply(new dn().setFromAxisAngle(new V(0,0,1),X()*6.3)),f=c?.16:r===`plat`?.055:.11+X()*.05;this.hal.setMatrixAt(this.hi,new W().compose(o.addScaledVector(a,.004),d,new V(f,f,f))),this.hi=(this.hi+1)%90,this.hal.count=Math.max(this.hal.count,this.hi||90),this.hal.instanceMatrix.needsUpdate=!0}traff({p:e,d:t,del:n}){let r=r8(e),i=r8(t);for(let e=0;e<6;e++)this.rok.ny(r,i.clone().multiplyScalar(-1.2+X()*3.2).add(new V(X()-.5,X()-.3,X()-.5).multiplyScalar(1.5)),.35+X()*.4,e<3?[.1,.018,.014]:[.13,.13,.13],.5,.02,.1+X()*.08,1.5);for(let e=0;e<5;e++)this.rok.ny(r,i.clone().multiplyScalar(1+X()*2).add(new V(X()-.5,X()*.6,X()-.5).multiplyScalar(2)),.45,[.07,.008,.006],.9,.005+X()*.005,0,9.8)}small(e){this.vit=!0,this.flamma.material.color.setRGB(9,9.6,10.5);for(let t of this.ljus)t.position.copy(e).add(new V(0,.5,0)),t.color.set(0xe8f0ff);this.ls=90,this.lt=2.2,this.flamma.position.copy(e).add(new V(0,.3,0)),this.flamma.scale.setScalar(2.2),this.flamma.visible=!0,this.ft=.07;for(let t=0;t<26;t++)this.gnist.ny(e,new V(X()-.5,X()*.7,X()-.5).multiplyScalar(22),.2+X()*.45,[8,7,5],.9,.006,0,9,.02);for(let t=0;t<16;t++)this.rok.ny(e,new V(X()-.5,X()*.6,X()-.5).multiplyScalar(5),2.5+X()*3.5,[.2,.2,.2],.3,.12,.9+X()*.8,-.05)}hylsa(e,t){let n=this.hyi;this.hyi=(n+1)%40,this.hd[n]={p:e.clone(),v:t,q:new dn().random(),ax:new V().randomDirection(),w:18+X()*20,n:0}}sken(e,t,n=.016){if(this.v.stor){let r=!this.ho||Math.hypot(e.x-this.ho.x,e.y-this.ho.y,e.z-this.ho.z)>2;this.ho={x:e.x,y:e.y,z:e.z};for(let i of this.halo){let a=i.position,o=a.x-e.x,s=a.y-e.y,c=a.z-e.z,l=Math.hypot(o,s,c)||1,u=+!t.strale(e,{x:o/l,y:s/l,z:c/l},l-.45);i.k=r?u:i.k+(u-i.k)*(1-Math.exp(-n*14)),i.visible=i.k>.01,i.scale.setScalar(i.userData.st*Math.min(1,l/7)),i.material.color.copy(i.userData.farg).multiplyScalar(i.k*Math.min(1,l/4))}return}let r=Math.max(0,Math.min(1,(e.z-5.15)/1.2));for(let e of this.halo)e.visible=r>.01,e.material.color.copy(e.userData.farg).multiplyScalar(r)}stega(e,t,n,r){this.rok.tid.value=this.gnist.tid.value=t,this.lt=Math.max(0,this.lt-e/.07);for(let e of this.ljus)e.intensity=(this.ls??0)*this.lt*this.lt;this.ft=(this.ft??0)-e,this.ft<=0&&(this.flamma.visible=!1);let i=!1,a=new V(1,1,1),o=new W;for(let t=0;t<40;t++){let s=this.hd[t];if(!s||s.still)continue;i=!0,s.v.y-=9.8*e,s.p.addScaledVector(s.v,e),s.q.premultiply(new dn().setFromAxisAngle(s.ax,s.w*e));let c=n.hojd(s.p.x,s.p.z,s.p.y)+.005;if(s.p.y<c){s.p.y=c;let e=n.underlag(s.p.x,s.p.z,s.p.y)===`sno`;!s.n++&&!e&&r?.(`hylsa_betong`,s.p,.35),e||Math.abs(s.v.y)<.5?(s.still=!0,e&&(s.p.y-=.01),s.q.setFromUnitVectors(new V(0,1,0),new V(X()-.5,0,X()-.5).normalize())):(s.v.y*=-.38,s.v.x*=.5,s.v.z*=.5,s.w*=.6)}this.hyl.setMatrixAt(t,o.compose(s.p,s.q,a))}i&&(this.hyl.instanceMatrix.needsUpdate=!0)}andas(e,t,n){if(n)for(let n=0;n<3;n++)this.rok.ny(e,t.clone().multiplyScalar(.5+X()*.5).add(new V(0,.06,0)),.9+X()*.8,[.4,.46,.56],.1,.02,.15+X()*.1,-.15)}},c8={"yta:tagplat":[.24,.26,.26],"yta:tagband":[.012,.05,.045],"yta:tagdorr":[.3,.055,.016],"yta:hjulstal":[.03,.026,.022],"yta:g_tag":[.07,.07,.075]};function l8(e,{fran:t,dx:n,mitt:r}){let i=[],a=[],o=[],s=[],c=[],[l,u,d,f,p,m]=t;for(let[t,h]of Object.entries(e.cell))if(/^(taget|plato|plattv|spar|syd)$/.test(t))for(let g of h.children){let h=g.geometry.attributes,_=h.position,v=h.pal&&g.name!==`glas`,y=c8[g.name];if(!y&&!v)continue;let b=g.geometry.index,x=new Map;for(let g=0;g<b.count;g+=3){let S=[b.getX(g),b.getX(g+1),b.getX(g+2)];if(S.every(e=>{let t=_.getX(e),n=_.getY(e),r=_.getZ(e);return t>l&&t<f&&n>u&&n<p&&r>d&&r<m}))for(let u of S){let d=x.get(u);if(d===void 0){d=i.length/3,x.set(u,d),i.push(_.getX(u)+n,_.getY(u),_.getZ(u)-r),a.push(h.normal.getX(u),h.normal.getY(u),h.normal.getZ(u));let c=v?e.pal[h.pal.getX(u)]:y;o.push(c[0],c[1],c[2]),s.push(v&&Math.max(c[5],c[6],c[7])>.5?2:+(t===`taget`&&_.getY(u)>-10.52&&_.getX(u)>l+.12&&_.getX(u)<f-.14))}c.push(d)}}}let h=new uo;h.setAttribute(`position`,new Sa(new Float32Array(i),3)),h.setAttribute(`normal`,new Sa(new Float32Array(a),3)),h.setAttribute(`farg`,new Sa(new Float32Array(o),3)),h.setAttribute(`inne`,new Sa(new Float32Array(s),1)),h.setIndex(c);let g=new K(h,new Cd({side:2,uniforms:{larm:Y.larm},vertexShader:`attribute vec3 farg; attribute float inne; varying vec3 c, n, w; varying float i; void main(){ c = farg; i = inne; n = normal; w = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`varying vec3 c, n, w; varying float i; void main(){ vec3 N = normalize(n); float ute = 0.045 + 0.06 * max(N.y, 0.0) + 0.030 * abs(N.x) * smoothstep(-11.4, -7.8, w.y); float inne = 0.34 + 0.14 * N.y; vec3 f = i > 1.5 ? vec3(2.2, 2.0, 1.7) : c * mix(vec3(ute), vec3(1.0, 0.94, 0.82) * inne, clamp(i, 0.0, 1.0)); gl_FragColor = vec4(f, 1.0); }`}));return g.visible=!1,g.frustumCulled=!1,g.name=`tomtag`,g.trianglar=c.length/3,e.scen.add(g),g}var Z=Math.random,u8=(e,t,n)=>Math.min(n,Math.max(t,e));function d8(e,t,[n,r,i,a=90,o=12]){let s=new uo;s.setAttribute(`position`,new Sa(new Float32Array([1,1,-1,-1].flatMap(e=>[0,-1,e,0,1,e,1,1,e,1,-1,e])),3)),s.setIndex([0,1,2,0,2,3,8,9,10,8,10,11]);let c=new Cd({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{a:{value:0},l:{value:a},k:{value:1}},vertexShader:`uniform float a, l; varying vec2 u; void main(){ float s = position.z, w = a + (s < 0.0 ? 3.14159 : 0.0); vec3 d = vec3(sin(w), -0.035, cos(w)), c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz, p = c + d * position.x * l; vec3 o = normalize(cross(d, p - cameraPosition)); u = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(p + o * position.y * (0.35 + position.x * l * 0.10), 1.0); }`,fragmentShader:`uniform float k; varying vec2 u; void main(){ float e = 1.0 - abs(u.y); gl_FragColor = vec4(vec3(1.0, 0.90, 0.70) * k * e * e * exp(-u.x * 2.6) * (1.0 - u.x), 1.0); }`}),l=new K(s,c),u=new is(new _o({map:t,blending:2,depthWrite:!1,transparent:!0}));return l.position.set(n,r,i),l.frustumCulled=!1,l.renderOrder=6,u.renderOrder=8,l.add(u),l.name=`fyr`,e.scen.add(l),(e,t,r)=>{let a=e*Math.PI*2/o,s=t.x-n,l=t.z-i,d=a-Math.atan2(s,l),f=Math.abs(Math.cos(d))**260,p=Math.hypot(s,l);c.uniforms.a.value=a,c.uniforms.k.value=r*.5;let m=r*(.35+7*f);return u.material.color.setRGB(m,m*.9,m*.7),u.scale.setScalar(p*(.05+.16*f)),f}}var f8=class{constructor(e){let t=this.q=e.def.lyft,n=e.v;this.s=e,this.liv=n.liv,t.tag&&(this.tag=l8(n,t.tag),this.lykt=function(e,t,n){return[-1,1].flatMap(n=>[-.85,.85].map(r=>{let i=new is(new _o({map:t,blending:2,depthWrite:!1,transparent:!0,color:new G(0,0,0)}));return i.position.set(-1.96+r,-10.15,n*19.75),i.scale.setScalar(1.5),i.renderOrder=8,i.sida=n,e.add(i),i}))}(this.tag,e.fx.glod,19)),t.fyr&&(this.fyr=d8(n,e.fx.glod,t.fyr)),this.nolla()}nolla(){this.at=this.st=this.bt=this.dt=0,this.s.l.tagljud(null),Y.tagsken.value.z=0,this.tag&&(this.tag.visible=!1)}slapp(){this.nolla()}hander(e){let t=this.s;if(e.typ===`kulbana`){for(let t of this.liv.skott(e.o,e.d,e.t))this.sonder(t,e.d);return!0}if(e.typ===`tomtag`)return t.sag(`tomtag`,`Ett tomtåg går igenom på västra spåret. Medan det dånar hörs du sämre.`,4.2),!0;if(e.typ===`small`)for(let t of this.liv.small(e.p))this.sonder(t,{x:0,y:-1,z:0});return!1}sonder({sort:e,p:t,lo:n,hi:r,r:i},a){let o=this.s,s=o.fx,c=new V(a.x,a.y,a.z),l=e===`ruta`,u=Math.min(.5,.08+(o.v.rum[o.v.cellen(t.x,t.y,t.z)]?.ljus??.1)*1.4);o.l.spela(l?`glaskross`:`lampkross`,{p:t,styrka:l?1.1:1.3,ref:4,ton:.08});let d=()=>l?new V(n.x+Z()*(r.x-n.x),n.y+Z()*(r.y-n.y),n.z+Z()*(r.z-n.z)).lerp(t,Z()*.5):new V(t.x+(Z()*2-1)*i.hx,t.y,t.z+(Z()*2-1)*i.hz);for(let e=0;e<(l?46:20);e++)s.rok.ny(d(),c.clone().multiplyScalar(.4+Z()*3.2).add(new V(Z()-.5,Z()*.7-.2,Z()-.5).multiplyScalar(1.8)),.6+Z()*.6,[u*1.5,u*1.8,u*1.9],.95,.008+Z()*.018,0,9.8);if(!l){for(let e=0;e<26;e++)s.gnist.ny(d(),new V(Z()-.5,Z()*.5-.3,Z()-.5).multiplyScalar(5),.3+Z()*.6,[7,5,2.4],.9,.004,0,9,.014);for(let e=0;e<4;e++)s.rok.ny(d(),new V(0,.3,0),1.2+Z(),[.12,.12,.12],.25,.05,.3,-.3)}}stega(e){let t=this.s,n=t.v,r=t.kam.position,i=t.fx,a=t.m.tomtag,o=Y.tagsken.value;if(this.tag){let e=a?.z??null,i=!n.synlig||[`plattv`,`plato`,`spar`,`syd`,`taget`].some(e=>n.synlig.has(e));if(this.tag.visible=e!==null&&i,e!==null){let n=u8(r.z,e-19,e+19),i=Math.hypot(r.z-n,r.x+1.96,r.y+9);this.tag.position.z=e,o.set(e-19,e+19,.5,-1.96);for(let t of this.lykt){let n=t.sida===a.at;t.visible=(r.z-e-t.sida*19)*t.sida>0;let i=n?2.4:.5;t.material.color.setRGB(i,i*(n?.94:.08),i*(n?.8:.05)),t.scale.setScalar(n?2.2:.7)}this.liv.skak=Math.max(0,1-i/14),t.l.tagljud({x:-1.96,y:-9,z:n},1)}else o.z=0,this.liv.skak=0,a?.kommer?t.l.tagljud({x:-1.96,y:-9,z:-a.at*46},.8):t.l.tagljud(null)}let s=(e,t)=>Math.hypot(e[0]-r.x,(e[1]-r.y)*1.5,e[2]-r.z)<t&&n.syns({x:e[0],y:e[1]-1,z:e[2]});if(this.at-=e,this.at<0){this.at=.11;for(let e of this.q.anga??[])if(s(e,20)){let t=u8((n.rum[n.cellen(e[0],e[1],e[2])]?.ljus??.1)*.9,.012,.12);i.rok.ny(new V(e[0]+(Z()-.5)*.15,e[1],e[2]+(Z()-.5)*.15),new V((e[3]??0)+(Z()-.5)*.5,(e[4]??1)*(1.2+Z()),(e[5]??0)+(Z()-.5)*.5),1.6+Z()*1.4,[t,t*1.05,t*1.1],.3,.09,.75+Z()*.5,-.35)}}if(this.st-=e,this.st<0){this.st=.045;for(let[e,t,n,r,a]of this.q.yrsno??[])s([(e+n)/2,a,(t+r)/2],17)&&i.rok.ny(new V(e+Z()*(n-e),a+Z()*1.2,t+Z()*(r-t)),new V((Z()-.5)*1.4,-2.2-Z()*1.6,-2.4-Z()*2),3+Z()*1.6,[.42,.46,.52],.9,.009+Z()*.01,0,.5)}if(this.fyr&&this.fyr(t.tid,r,.5),this.dt-=e,this.q.dimma&&this.dt<0){let[e,t,a,o,s,c,l,u,d=0,f=0]=this.q.dimma;if(this.dt=.16,!u||!n.synlig||n.synlig.has(u)){let u=Z()*6.283,p=3+Z()*17,m=r.x+Math.sin(u)*p,h=r.z+Math.cos(u)*p;m>e&&m<a&&h>t&&h<o&&i.rok.ny(new V(m,(d?n.bana.hojd(m,h,0):0)+s+Z()*.35,h),new V(d*5+(Z()-.5)*1.6,.15,f*5+(Z()-.5)*1.6),7+Z()*4,[l*.9,l,l*1.12],c,1.3+Z(),2.2,0)}}if(this.bt-=e,this.bt<0){this.bt=.5+Z()*1.1;let e=this.liv.ror.filter(e=>e.flimmer&&!e.trasig&&e.v<.9&&Math.abs(e.p.y-r.y)<3.5&&e.p.distanceTo(r)<9).sort((e,t)=>e.p.distanceTo(r)-t.p.distanceTo(r))[0];e&&t.l.spela(`lampbrum`,{p:e.p,styrka:.35,ref:1.6,ton:.12,eko:.3})}}},p8={uniforms:{dis:Y.dis,brusbild:Y.brusbild},vertexShader:`attribute vec3 farg; attribute float slag; varying vec3 c, n, w, l; varying float s; void main(){ c = farg; s = slag; l = position; n = mat3(modelMatrix) * normal; w = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`varying vec3 c, n, w, l; varying float s; uniform vec4 dis; uniform sampler2D brusbild; uniform float ljus; float br(vec2 u){ return texture2D(brusbild, u).r; }
  void main(){ vec3 N = normalize(n), V = normalize(cameraPosition - w); if (!gl_FrontFacing) N = -N; vec2 u = abs(N.y) > 0.7 ? l.xz : abs(N.x) > 0.5 ? l.zy : l.xy; vec3 a = c; float b1 = br(u * 0.17 + l.x * 0.03), b2 = br(u * 0.9 + 0.3), b3 = br(u * 3.7); float st = 0.0;
    if (s > 0.5 && s < 1.5) { a = mix(a, vec3(0.020, 0.030, 0.022), smoothstep(0.50, 0.53, b1)); a = mix(a, vec3(0.10, 0.085, 0.055), smoothstep(0.40, 0.37, b1) * 0.8); st = smoothstep(0.55, 0.85, N.y + (b2 - 0.5) * 0.4); st = max(st, smoothstep(0.62, 0.50, l.y * 0.8 + b2 * 0.35 - 0.25) * 0.75); } else if (s < 0.5) st = smoothstep(0.7, 0.95, N.y + (b2 - 0.5) * 0.5) * 0.35;
    a *= 0.8 + 0.4 * b3; a = mix(a, vec3(0.62, 0.67, 0.74) * (0.85 + 0.25 * b3), st); vec3 himmel = dis.rgb * 2.1, mark = dis.rgb * 0.9; vec3 L = mix(mark, himmel, N.y * 0.5 + 0.5) * (0.55 + 0.45 * smoothstep(0.0, 0.9, l.y)); float f = pow(1.0 - max(dot(N, V), 0.0), 4.0); vec3 r = mix(mark, himmel, smoothstep(-0.2, 0.5, reflect(-V, N).y));
    vec3 ut = a * L * ljus + r * (s > 1.5 ? 0.05 + 0.45 * f : 0.05 * f) * (1.0 - st) * ljus; float dd = max(0.0, distance(w, cameraPosition) - 3.0); gl_FragColor = vec4(mix(ut, dis.rgb, 1.0 - exp(-dd * dis.w)), 1.0); }`},m8=(e,t,n,r,i)=>{let a=new uo;a.setAttribute(`position`,new Sa(new Float32Array(e),3)),a.setAttribute(`normal`,new Sa(new Float32Array(t),3)),a.setAttribute(`farg`,new Sa(new Float32Array(n),3)),a.setAttribute(`slag`,new Sa(new Float32Array(r),1));let o=new K(a,new Cd({...p8,side:2,uniforms:{...p8.uniforms,ljus:{value:i}}}));return o.trianglar=e.length/9,o};function h8(e,[t,n,r,i,a,o]){let s=[],c=[],l=[],u=[],d=(t+i)/2,f=(r+o)/2,p={0:[.03,.032,.034],1:[.05,.053,.055],3:[.1,.105,.11],5:[.075,.08,.075],7:[.16,.05,.03],8:[.02,.022,.024]};for(let m of Object.values(e.cell))for(let e of m.children){let m=e.geometry?.attributes,h=e.geometry?.index;if(!m?.pal||!h||e.name===`glas`)continue;let g=m.position,_=m.normal;for(let e=0;e<h.count;e+=3){let v=[h.getX(e),h.getX(e+1),h.getX(e+2)];if(v.every(e=>{let s=g.getX(e),c=g.getY(e),l=g.getZ(e);return s>t&&s<i&&c>n&&c<a&&l>r&&l<o}))for(let e of v)s.push(-(g.getZ(e)-f),g.getY(e),g.getX(e)-d),c.push(-_.getZ(e),_.getY(e),_.getX(e)),l.push(...p[m.pal.getX(e)]??[.05,.05,.05]),u.push(0)}}return m8(s,c,l,u,1.5)}var g8=(e,t,n,r,i,a,o,s)=>[[e,t,n,r,a.map(e=>e*3),o,s],[e,t,n+.02,i,a.map(e=>e*.2),o,s]],_8={vagn:[...g8(-.72,1.12,1.9,.42,3.4,[1.1,1,.84],0,1),...g8(.72,1.12,1.9,.42,3.4,[1.1,1,.84],0,1),...g8(-.55,2.42,.35,.24,1.6,[1,.42,.05],1,0)],bat:[...g8(0,1.88,-2.45,.3,2.6,[1,1,.96],0,1),...g8(-1.28,.62,.9,.1,.55,[.1,.8,.2],0,0),...g8(1.28,.62,.9,.1,.55,[.9,.08,.05],0,0)]},v8=11,y8=e=>Math.min(1,Math.max(0,e)),b8=class{constructor(e,t){Object.assign(this,{s:e,q:t}),this.o=function(e,t,n,r){var i;let a=new oi,o=t===`vagn`?function(){let e=[],t=[],n=[],r=[],i=[.055,.075,.045],a=[.016,.017,.018],o=[.008,.011,.013],s=(i,a,o,s=0,c=0,l=0,u=0)=>{u&&i.rotateX(u),i.translate(s,c,l);let d=i.index?i.toNonIndexed():i,f=d.attributes.position,p=d.attributes.normal;for(let i=0;i<f.count;i++)e.push(f.getX(i),f.getY(i),f.getZ(i)),t.push(p.getX(i),p.getY(i),p.getZ(i)),n.push(...a),r.push(o)},c=(e,t,n=.05)=>{let r=new cu;e.forEach(([e,t],n)=>n?r.lineTo(e,t):r.moveTo(e,t)),r.closePath();let i=new fd(r,{depth:t-n*2,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:2,curveSegments:8});return i.translate(0,0,-t/2+n),i.rotateY(-Math.PI/2),i},l=e=>{for(let t of[-.72,.72]){let n=new cu,r=1.28;n.absarc(r,.38,.33,-Math.PI/2,Math.PI/2),n.absarc(-1.28,.38,.33,Math.PI/2,Math.PI*1.5);let i=new fd(n,{depth:.5,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:10});i.translate(0,0,-.25),i.rotateY(-Math.PI/2),s(i,a,0,t,0,e);for(let n=0;n<5;n++)s(new dl(.21,.21,.07,18).rotateZ(Math.PI/2),[.045,.05,.045],0,t+Math.sign(t)*.27,.34,e-1.16+n*.58);for(let n=0;n<24;n++){let i=n/24*(4*r+2*Math.PI*.33),a,o,c;i<2*r?(a=-1.28+i,o=.03,c=0):i<2*r+Math.PI*.33?(c=(i-2*r)/.33,a=r+Math.sin(c)*.36,o=.38-Math.cos(c)*.36):i<4*r+Math.PI*.33?(a=r-(i-2*r-Math.PI*.33),o=.74,c=0):(c=Math.PI+(i-4*r-Math.PI*.33)/.33,a=-1.28+Math.sin(c)*.36,o=.38-Math.cos(c)*.36),s(new ul(.5,.05,.07),[.03,.031,.032],0,t,o,e+a,-c)}}};l(0),l(-3.75),s(c([[-1.55,.8],[1.62,.8],[1.78,.98],[1.74,1.3],[1.02,1.46],[.62,2.16],[-1.55,2.2]],1.9),i,1),s(c([[-1.6,.8],[1.5,.8],[1.55,.95],[1.5,2.14],[1.35,2.24],[-1.5,2.24],[-1.62,2.1]],1.9),i,1,0,0,-3.75);for(let e of[-.43,.43])s(new ul(.74,.6,.03),o,2,e,1.83,.875,-.52);for(let e of[-.965,.965]){s(new ul(.02,.46,.62),o,2,e,1.82,.28),s(new ul(.02,.4,.7),o,2,e,1.84,-.75);for(let t of[-4.6,-3.75,-2.9])s(new ul(.02,.36,.52),o,2,e,1.82,t);s(new ul(.05,.03,.14),a,0,e,1.42,-.12),s(new ul(.1,.28,.06),a,0,e*1.14,1.86,.8),s(new ul(.16,.03,.03),a,0,e*1.06,1.72,.82)}for(let e of[0,-3.75])for(let t of[-.72,.72])s(new ul(.6,.04,3.1),i,1,t,.79,e);s(new ul(1.8,.16,.12),a,0,0,.8,1.8),s(new ul(.34,.34,.8),a,0,0,.98,-1.95),s(new ul(1.1,.16,.03),a,0,0,1.13,1.8);for(let e of[-.72,.72])s(new dl(.13,.13,.08,20).rotateX(Math.PI/2),a,0,e,1.12,1.79);return s(new ul(1.2,.1,1),i,1,0,2.27,-.7),s(new ul(1.5,.12,2.2),i,1,0,2.3,-3.75),s(new dl(.3,.32,.1,20),i,1,.3,2.28,.25),s(new dl(.008,.014,2,6),a,0,-.85,3.15,-1.35),s(new dl(.06,.07,.14,12),a,0,-.55,2.3,.35),m8(e,t,n,r,1)}():h8(e,r);return o.frustumCulled=!1,a.add(o),a.kropp=o,a.skugga=((i=new K(new md(t===`vagn`?3.6:4.6,9).rotateX(-Math.PI/2),new Cd({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:`varying vec2 u; void main(){ u = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 u; void main(){ vec2 a = smoothstep(vec2(1.0), vec2(0.45, 0.75), abs(u)); gl_FragColor = vec4(0.01, 0.015, 0.03, 0.72 * a.x * a.y); }`}))).position.set(0,t===`vagn`?.16:.04,t===`vagn`?-1.9:0),i),a.add(a.skugga),a.name=t,a.lyktor=_8[t].map(([e,t,r,i,o,s,c])=>{let l=new is(new _o({map:n,blending:2,depthWrite:!1,transparent:!0,color:new G(...o)}));return l.position.set(e,t,r),l.renderOrder=8,l.userData={stor:i,farg:o,blink:s,fram:c},a.add(l),l}),a.visible=!1,e.scen.add(a),a}(e.v,t.sort,e.fx.glod,t.lada),this.nolla()}nolla(){this.o.visible=!1,this.s.l.tagljud(null)}slapp(){this.nolla(),this.o.removeFromParent();for(let e of[this.o.kropp,this.o.skugga])e.geometry.dispose(),e.material.dispose();for(let e of this.o.lyktor)e.material.dispose()}stega(){let{o:e,q:t,s:n}=this,r=n.m.led;if(!r.ut||r.hamt>v8){e.visible&&this.nolla();return}let[i,a,o,s,c,l]=t.vag[r.ut.i],u=y8(1-r.hamt/v8),d=1-(1-u)**1.9,f=1-d,p=f*f*i+2*f*d*o+d*d*c,m=f*f*a+2*f*d*s+d*d*l,h=f*(o-i)+d*(c-o),g=f*(s-a)+d*(l-s),_=Math.hypot(h,g)||1,v=(1-u)**.9,y=t.sort===`bat`,b=e=>n.m.bana.hojd(p+h/_*e,m+g/_*e,0);if(e.visible=!0,e.rotation.order=`YXZ`,e.rotation.y=Math.atan2(h,g),y)e.position.set(p,.05+Math.sin(n.tid*1.3)*.06,m),e.rotation.x=-.1*v+Math.sin(n.tid*1.1)*.015,e.rotation.z=Math.sin(n.tid*.9)*.03;else{let t=b(1.4),r=b(-4.6);e.position.set(p,b(0)-.1+Math.sin(n.tid*17)*.012*(.4+v),m),e.rotation.x=Math.atan2(r-t,6)}let x=n.kam.position,S=Math.hypot(x.x-p,x.z-m),C=(x.x-p)*h/_/(S||1)+(x.z-m)*g/_/(S||1);for(let t of e.lyktor){let e=t.userData,r=e.fram?.25+1.2*y8(C)**2:1,i=(e.blink?.15+Math.max(0,Math.sin(n.tid*7))**3*1.3:1)*r;t.material.color.setRGB(...e.farg.map(e=>e*i)),t.scale.setScalar(e.stor*(.6+.4*r)*(1+S*.022))}n.l.tagljud({x:p,y:e.position.y+1,z:m},.55+.5*v,`motor`,(y?1.25:.7)*(1+.45*v))}},x8=e=>document.getElementById(e),S8=[`Ingen`,`En`,`Två`,`Tre`,`Fyra`,`Fem`,`Sex`],C8=class{constructor(e){this.s=e;let t=e.v.rorligt;this.g=[0,1,2].map(()=>{let n=new K(new dl(.026,.026,.11,12),new Td({color:3817528,roughness:.45,metalness:.6,envMap:e.v.env.ute?.texture}));return n.visible=!1,t.add(n),n}),this.glans=Array.from({length:4},()=>{let n=new is(new _o({map:e.fx.glod,blending:2,depthWrite:!1,transparent:!0,color:new G(5,4.6,4)}));return n.visible=!1,n.renderOrder=9,n.userData.t=0,t.add(n),n}),e.def.strid.hamta&&(this.hamt=new b8(e,e.def.strid.hamta)),this.nolla()}slapp(){for(let e of[...this.g,...this.glans])e.removeFromParent(),e.material.dispose();for(let e of this.g)e.geometry.dispose();this.nolla(),this.hamt?.slapp(),this.hamt=null}nolla(){this.hamt?.nolla(),this.glimt=0,this.hett=0,this.larmt=-1,this.plus=0,this.s.l.tystLarm(),Y.larm.value=0,x8(`mal`).hidden=!0,x8(`plus`).className=``,x8(`larm`).hidden=!0;for(let e of[...this.g,...this.glans])e.visible=!1}hander(e){let t=this.s,n=t.m,r=t.l,i=(...e)=>t.sag(...e);if(e.typ===`ropar`)i(`ropar`,`En vakt larmar de andra. Skynda dig.`,2.2);else if(e.typ===`hannte`)i(`hannte`,`Larmet hann aldrig gå.`,2.5);else if(e.typ===`larm`)this.larmt=0,r.larm(t.def.strid.siren),setTimeout(()=>n===t.m&&n.lage===`pagar`&&i(`larm`,`Ledningen: Larmet går. Räkna med fler.`,3.5),900);else if(e.typ===`forstarkning`)r.spela(`radio_pa`,{styrka:.35}),i(`vag`+n.vakter.filter(e=>e.lage===`ute`).length+(n.led.ut?`u`:``),`Ledningen: ${S8[e.antal]} till, ${e.namn}${Math.abs(e.vid)>2.1?`, bakom dig`:``}.`,3.6);else if(e.typ===`runt`)i(`runt`,`De går runt dig, ${(e=>Math.abs(e)>2.35?`bakifrån`:e>0?`från vänster`:`från höger`)(e.vid)}.`,2.6,11);else if(e.typ===`blank`){let n=t.folk[e.id],r=this.glans.find(e=>e.userData.t<=0);r&&n&&(r.userData.t=.55,r.userData.v=n,r.visible=!0),i(`blank`,`Det blänker i ett sikte. Ta skydd.`,2.4,40)}else if(e.typ===`ut`)r.spela(`radio_pa`,{styrka:.4}),this.mal=e.namn,i(`ut`,`Ledningen: ${e.antal>2?`Alla är`:`Båda är`} hos dig. Ta dem ${e.namn}${e.om?` om ${e.om} sekunder`:``}.`,5);else if(e.typ===`hall`){let n=t.def.strid.hamta;i(`hall`,`${n.vad} är framme om ${Math.ceil(e.t)} sekunder. ${n.hall[e.i]}`,4)}else if(e.typ===`framme`)r.spela(`radio_pa`,{styrka:.4}),n.lage===`pagar`&&i(`framme`,`Ledningen: ${t.def.strid.hamta.vad} är framme. Få ombord dem.`,4);else if(e.typ===`vanta`)i(`vanta`,`Vänta in de andra.`,2.5,8);else if(e.typ===`ammo`)r.spela(`mag_in`,{styrka:.45}),x8(`plus`).textContent=`+${e.antal}`,x8(`plus`).className=`syns`,this.plus=1.1;else if(e.typ===`small`)r.spela(`granatsmall`,{p:e.p,styrka:1.3,ref:9,ton:.02}),t.fx.small(new V(e.p.x,e.p.y+.1,e.p.z)),e.blind>.02&&(this.glimt=Math.max(this.glimt,.25+e.blind*1.5),e.blind>.25&&(r.spela(`tjut`,{styrka:.5*e.blind,eko:0}),r.dova(.7+e.blind*2)),t.og.stotv.y+=6*e.blind),e.antal>1&&i(`small`,`${S8[e.antal]??`Flera`} är bländade.`,1.8,6);else return!1;return!0}stega(e){let t=this.s,n=t.m,r=n.led,i=n.spelare,a=t.ef.slut.uniforms;this.glimt=Math.max(0,this.glimt-e*(this.glimt>.9?.9:.55)),a.glimt.value=Math.min(1.1,this.glimt)*Math.min(1,this.glimt);for(let[t,r]of this.g.entries()){let i=n.granater[t];r.visible=!!i,i&&(r.position.set(i.p.x,i.p.y,i.p.z),i.still||(r.rotation.x+=e*13,r.rotation.z+=e*7))}for(let n of this.glans){let r=n.userData;if(r.t<=0){n.visible=!1;continue}r.t-=e;let i=r.v.mynning(),a=t.kam.position;n.visible=r.v.r.uppe()&&!!r.v.k.visible,n.position.copy(i).add(new V(0,.07,0)).lerp(a,.02);let o=i.distanceTo(a);n.scale.setScalar((.12+o*.034)*Math.sin(Math.min(1,(.55-r.t)/.12)*Math.PI/2)*(.75+.25*Math.sin(r.t*60)))}r.larm>=0&&n.lage===`pagar`&&(this.larmt+=e),Y.larm.value=(this.larmt<0?0:Math.min(1,this.larmt*2)*(n.lage===`klart`?0:1))*Math.min(1,(this.s.def.lyft?.larmtak??10)/this.s.ljus),Y.larmv.value=t.tid*5.2,(this.plus-=e)<0&&x8(`plus`).className&&(x8(`plus`).className=``),n.lage===`pagar`&&i.mag+i.reserv<30&&n.vakter.some(e=>e.lage===`fallen`&&!e.tagen)&&t.sag(`tomt`,`Ont om ammunition. Ta från dem som ligger.`,3.2,30),x8(`larm`).hidden=r.larm<0||n.lage!==`pagar`,t.h.satt(`granat`,String(i.granater)),this.musiken(e,n,r),this.malet(n,r,t.kam),this.hamt?.stega()}musiken(e,t,n){let r=t.vakter.some(e=>e.uppe()&&e.lage===`strid`&&!e.post&&e.syns&&e.sett>.3);this.hett=r||n.tyst<.6?Math.min(7,this.hett+e*9):Math.max(0,this.hett-e);let i=t.lage===`pagar`?this.hett>1.2?`strid`:n.larm>=0||t.vakter.some(e=>e.uppe()&&e.lage===`strid`&&!e.post)?`jagad`:`lugn`:`jagad`;i!==this.ton&&(this.ton=i,this.s.l.stamning(i))}malet(e,t,n){let r=x8(`mal`);if(!t.ut||e.lage!==`pagar`){r.hidden=!0;return}let i=new V(t.ut.p.x,t.ut.p.y+1.5,t.ut.p.z),a=i.clone().applyMatrix4(n.matrixWorldInverse),o=a.z>0;a.applyMatrix4(n.projectionMatrix);let s=o?-a.x:a.x,c=o?-1:a.y;(o||Math.abs(s)>.86)&&(s=(s>0?1:-1)*.86,c=Math.max(-.4,Math.min(.5,o?0:c))),c=Math.max(-.5,Math.min(.78,c)),r.hidden=!1,r.style.transform=`translate(${((s*.5+.5)*innerWidth).toFixed(1)}px, ${((.5-c*.5)*innerHeight).toFixed(1)}px)`;let l=Math.round(Math.hypot(i.x-e.spelare.p.x,i.z-e.spelare.p.z)),u=t.ut.p.y-e.spelare.p.y;this.s.h.satt(`malm`,`${l} m${u>2?`, upp`:u<-2?`, ner`:``}${t.hamt>0?` · ${Math.ceil(t.hamt)} s`:``}`)}},w8=new V(1,0,0),T8=new V(0,1,0),E8=new V(0,0,1),ex=e=>e-Math.round(e/(Math.PI*2))*Math.PI*2,tx=class{constructor(e,t){this.f=e,this.mat=t,this.v=1}stega(e,t){if(e!==this.rum){if(this.v=this.rum?Math.max(0,this.v-t*8):0,this.v<=0){this.rum=e;for(let t of this.mat)this.f.ljus(t,e)}}else this.v=Math.min(1,this.v+t*5);for(let e of this.mat)e.envMapIntensity=this.v}},nx=class{constructor(e,t){this.r=t;let n=this.k=new r3(e,t.fig,`vakt1`,`vapen2`);this.ljus=new tx(e,[n.mat,n.vapen.mat]),this.tipp=0,this.ryck=0,this.las=0,this.sned=0,this.yr=0,this.bob=t.id*1.7,n.spela(`sta`,{tid:t.id*1.3}),n.extra=()=>this.extra()}extra(){let e=this.k,t=this.tipp;if(Math.abs(t)>.001)for(let n of[`spine_01`,`spine_02`,`spine_03`])e.varldsvrid(n,w8,-t/3);if(Math.abs(this.sned)>.001)for(let t of[`spine_01`,`spine_02`,`spine_03`])e.varldsvrid(t,T8,-this.sned/3);if(this.yr>.001){let t=Math.sin(this.bob)*.25;e.varldsvrid(`spine_01`,w8,this.yr*.5),e.varldsvrid(`spine_03`,w8,this.yr*.45),e.varldsvrid(`spine_02`,E8,t*this.yr),e.varldsvrid(`head`,w8,this.yr*.5)}this.ryck>.001&&(e.varldsvrid(`spine_02`,w8,this.rd.z*this.ryck),e.varldsvrid(`spine_02`,E8,-this.rd.x*this.ryck),e.varldsvrid(`spine_03`,T8,this.rd.s*this.ryck*.7)),Math.abs(this.las)>.001&&(e.varldsvrid(`neck_01`,T8,this.las*.4),e.varldsvrid(`head`,T8,this.las*.6))}traff(e){let t=this.r.gir,n=Math.cos(t),r=Math.sin(t);this.rd={x:e.x*n-e.z*r,z:e.x*r+e.z*n,s:Math.random()<.5?-1:1},this.ryckv=5}stega(e,t){let n=this.r,r=this.k;if(this.dold=n.lage===`ute`){r.visible=!1;return}this.inne||(this.inne=!0,r.visible=!0),r.position.set(n.p.x,n.p.y,n.p.z),r.rotation.y=n.gir,this.ljus.stega(t.bana.rum(n.p.x,n.p.z,n.p.y),e),this.ryckv=(this.ryckv??0)*Math.exp(-e*20),this.ryck+=(this.ryckv-this.ryck*9)*e,this.tipp+=((n.lage===`strid`?n.tipp:0)*n.sikte-this.tipp)*(1-Math.exp(-e*12));let i=n.lage===`lugn`&&n.vanta>0?Math.sin(t.tid*.37+this.bob)*.5*Math.max(0,Math.sin(t.tid*.23+this.bob*2)):0;if(this.las+=(i-this.las)*(1-Math.exp(-e*3)),!n.uppe()){if(!this.fallit){this.fallit=!0;let e=n.falld,t=ex(Math.atan2(e.x,e.z)-n.gir),i=Math.abs(t),a=i>2.1?[`bak1`,`bak2`,`ihop1`]:i<1?[`fram1`,`fram2`,`ihop2`]:[`ihop1`,`ihop2`];this.fallk=a[Math.floor(Math.random()*a.length)],r.spela(this.fallk,{ton:.1,takt:1.15})}this.tipp*=Math.exp(-e*8),this.las*=Math.exp(-e*8)}else if(n.kuta)this.krig(e,n,r);else if(n.fart>.12){if(n.sikte>.5)r.spela(`skarp`,{ton:.24,takt:n.fart/1.35});else{let e=n.fig===`vakt2`?`ga2`:`ga`;r.spela(e,{ton:.28,takt:n.fart/(e===`ga2`?1.15:1.25)})}}else n.sikte>.98?r.spela(`vakt`,{ton:.2}):n.sikte>.02?(r.spela(`hoj`,{ton:.14,takt:0}),r.nu.t=n.sikte*20/30):r.spela(`sta`,{ton:.3});r.stega(e)}krig(e,t,n){this.yr+=(+(t.bedovad>0)-this.yr)*(1-Math.exp(-e*(t.bedovad>0?9:3))),t.bedovad>0&&(this.bob+=e*6);let r=0,i=1;if(t.sikte>.4&&t.fart>.4){let e=ex(Math.atan2(t.v.x,t.v.z)-t.gir);Math.abs(e)>1.75&&(e=ex(e+Math.PI),i=-1),r=Math.max(-1.1,Math.min(1.1,e))}if(this.sned+=(r-this.sned)*(1-Math.exp(-e*9)),n.rotation.y=t.gir+this.sned,t.fart>.25){let e=t.fart;if(e>3.1)n.spela(`rusa`,{ton:.2,takt:e/4.2});else if(t.sikte>.5)n.spela(`skarp`,{ton:.2,takt:i*e/1.35});else if(e>1.9)n.spela(`jogg`,{ton:.22,takt:e/2.7});else{let r=t.fig===`vakt2`?`ga2`:`ga`;n.spela(r,{ton:.28,takt:e/(r===`ga2`?1.15:1.25)})}}else t.huk>.45?n.spela(`kna`,{ton:.26}):t.sikte>.98?n.spela(`vakt`,{ton:n.nu.k===`kna`?.26:.2}):t.sikte>.02?(n.spela(`hoj`,{ton:.14,takt:0}),n.nu.t=t.sikte*20/30):n.spela(`sta`,{ton:.3})}mynning(){return this.k.vapen.localToWorld(new V(...this.k.R.v_mynning.slice(0,3)))}huvud(){return this.k.ben[this.k.ix.head].getWorldPosition(new V)}},rx=class{constructor(e,t){this.r=t;let n=this.k=new r3(e,t.fig,t.fig);this.ljus=new tx(e,[n.mat]),n.spela(`radd`,{tid:t.id*2.1}),n.position.set(t.p.x,t.p.y,t.p.z),n.rotation.y=t.gir}stega(e,t){let n=this.r,r=this.k;if(this.ljus.stega(t.bana.rum(n.p.x,n.p.z,n.p.y),e),n.foljer&&n.upp<=0){r.position.set(n.p.x,n.p.y,n.p.z);let i=n.fart>.2?n.gir:Math.atan2(t.spelare.p.x-n.p.x,t.spelare.p.z-n.p.z);r.rotation.y+=ex(i-r.rotation.y)*(1-Math.exp(-e*7)),n.fart>2.3?r.spela(`jogg`,{ton:.25,takt:n.fart/3.2}):n.fart>.15?r.spela(`ga`,{ton:.25,takt:n.fart/1.5}):r.spela(n.huk>.5?`radd`:`sta`,{ton:.35})}else if(n.trygg){r.nu.k===`radd`?r.spela(`res`,{ton:.2}):r.nu.k===`res`&&r.slut()&&r.spela(`sta`,{ton:.3});let i=t.spelare.p,a=Math.atan2(i.x-n.p.x,i.z-n.p.z);r.rotation.y+=ex(a-r.rotation.y)*(1-Math.exp(-e*2.5))}r.stega(e)}},ix=e=>new V(e.x,e.y,e.z),ax=new V,ox=(e,t)=>1-Math.exp(-e*t),sx=class{constructor({kam:e,efter:t,ljud:n,hud:r}){Object.assign(this,{kam:e,ef:t,l:n,h:r,tid:0,folk:[],tek:[],ljus:3}),this.i={fram:0,sida:0}}bana(e,t,n,r,i){return Object.assign(this,{def:e,karta:t,v:n,f:r,folk:[],tek:[]}),r.v=n,this.fx=new s8(n),this.og=new n8(r,this.kam,n.rorligt),this.byt=new tx(r,[this.og.a.mat,this.og.v.mat]),this.strid?.slapp(),this.strid=e.strid?new C8(this):null,this.ro?.slapp(),this.ro=null,this.h.bana(e),this.ef.farger(e.lyft?.farg),n.liv?.skenen(this.fx.glod),e.lyft&&(this.ro=new f8(this)),this.kam.far=e.langt??420,this.kam.updateProjectionMatrix(),this.nytt(i)}nytt(e){for(let e of[...this.folk,...this.tek])this.v.rorligt.remove(e.k),e.k.skelett.dispose(),e.k.mat.dispose(),e.k.vapen?.mat.dispose();let t=this.m=new Cb(this.karta,e,this.def,this.niva_??`normal`);this.v.bana=t.bana,this.folk=t.vakter.map(e=>new nx(this.f,e)),this.tek=t.tekniker.map(e=>new rx(this.f,e));for(let e of[...this.folk,...this.tek])this.v.rorligt.add(e.k);return this.fx.nolla(),this.og.y=null,this.og.forra=null,this.ef.slut.uniforms.ont.value=0,this.v.liv?.nolla(),this.slutt=0,this.dod=0,this.andt=0,this.sagt={},this.ef.slut.uniforms.glimt.value=0,this.strid?.nolla(),this.ro?.nolla(),t}klar(){this.og.y=null,this.og.forra=null,this.ljus=this.v.exponering(this.m.bana.rum(this.m.spelare.p.x,this.m.spelare.p.z,this.m.spelare.p.y))}sag(e,t,n=3.5,r=1e9){let i=this.sagt[e];i!==void 0&&this.tid-i<r||(this.sagt[e]=this.tid,this.h.text(t,n))}film(e,t,n,r,i=!1){this.m.film=!0,this.stega(e);let a=this.kam,o=this.ef.slut.uniforms,s={x:t[0],y:t[1],z:t[2]},{rum:c,inne:l}=this.v.platsen(s,this.m.bana),u=this.v.exponering(c);a.position.set(...t),a.lookAt(...n),a.fov=r,a.updateProjectionMatrix(),a.updateMatrixWorld(),this.og.g.visible=!1,i&&(this.fljus=u,this.fute=+!l),this.fljus+=(u-this.fljus)*ox(e,2),this.fute+=(+!l-this.fute)*ox(e,2),o.ljus.value=this.fljus,o.ute.value=this.fute,o.ont.value=0,this.l.lyssna(a,l,100),this.v.se(s,!l&&t[1]>this.m.bana.hojd(t[0],t[2],t[1])+3.2),this.synas(),this.niva=l?this.m.bana.hojd(t[0],t[2],t[1]):this.v.stor?this.m.bana.hojd(n[0],n[2],n[1]):0}hander(e){let t=this.m,n=this.l,r=t.spelare,i=e=>!t.bana.fritt(r.ogon(),{x:e.x,y:e.y+(e.y<.6?1.2:0),z:e.z});if(!(this.ro?.hander(e)||this.strid?.hander(e))){if(e.typ===`skott`){let t=e.egen?null:this.folk[e.id],a=t?t.mynning():this.og.plats(`mynning`);if(this.fx.mynning(a,ix(e.d),!!e.egen),e.egen){this.og.skott(r),n.spela(`skott_dampad`,{styrka:.62,ton:.03});let e=new V(1,.55,.25).applyQuaternion(this.kam.quaternion);this.fx.hylsa(this.og.plats(`ut`),e.multiplyScalar(1.7+Math.random()*.8).add(new V(r.v.x,.4,r.v.z)))}else n.spela(`skott_vakt`,{p:a,styrka:.85,ref:5,dolt:i(a),ton:.03}),this.fx.hylsa(a.clone().addScaledVector(ix(e.d),-.35),new V(Math.random()-.5,1.6,Math.random()-.5).multiplyScalar(1.3))}else if(e.typ===`nedslag`)this.fx.nedslag(e),n.spela(e.sort===`sno`?`ned_sno`:e.sort===`plat`||e.dorr?`ned_plat`:e.sort===`tra`?`ned_tra`:`ned_vagg`,{p:e.p,styrka:.55,ref:2.5});else if(e.typ===`forbi`){this.fx.spar(e.o,e.d,e.t);let t=r.ogon(),i=ix(t).sub(ix(e.o)).dot(ix(e.d));if(i>0&&i<e.t+1){let r=ix(e.o).addScaledVector(ix(e.d),i);r.distanceTo(ix(t))<1.6&&n.spela(`forbi`,{p:r,styrka:.9,ref:1})}}else if(e.typ===`traff`){if(this.fx.traff(e),e.egen){let r=t.vakter[e.id];this.folk[e.id].traff(e.d),this.h.traff(!r.uppe()),n.spela(`traff`,{p:e.p,styrka:.8,ref:4})}}else if(e.typ===`ont`)this.og.ont(e.fran),n.spela(`traff`,{styrka:.9,ton:.1}),r.halsa>0&&r.halsa<35&&this.sag(`skadad`,`Du är illa skadad. Ta skydd.`,3,15),this.h.ont(Math.atan2(e.fran.x-r.p.x,e.fran.z-r.p.z)*-1+r.gir),this.ef.slut.uniforms.ont.value=Math.min(1,this.ef.slut.uniforms.ont.value+.35);else if(e.typ===`steg`){let t=e.egen?null:{...e.p,y:e.p.y+.1};n.spela(`steg_`+e.underlag,{p:t,styrka:e.styrka*(e.egen?.34:1.05),dolt:t?i(t):!1,ref:e.egen?1.6:2.6,ton:.07})}else if(e.typ===`kontakt`)this.sag(`sedd`,`Du är upptäckt`,2.2,25);else if(e.typ===`fall`){!t.led&&t.vakter.every(e=>!e.uppe())&&setTimeout(()=>t===this.m&&t.lage===`pagar`&&this.sag(`alla`,`Ledningen: `+this.def.nere,4.5),1400);let r={...e.p,y:e.p.y+.3};setTimeout(()=>n.spela(`fall`,{p:r,styrka:.9,ref:3}),420)}else if(e.typ===`ljud`)e.namn===`hort`&&!t.vakter.some(e=>e.lage===`strid`)&&this.sag(`hord`,`En vakt har hört något`,2.4,20),n.spela(e.namn,{p:e.p??null,styrka:e.egen?.5:.85,ref:2.5,dolt:e.p&&e.namn!==`dorr_upp`&&e.namn!==`dorr_igen`?i(e.p):!1});else if(e.typ===`trygg`){n.spela(`radio_pa`,{styrka:.4});let e=t.tekniker.filter(e=>e.trygg).length;e<t.tekniker.length&&this.sag(`en`+e,`Ledningen: `+(e===2?this.def.tva:this.def.en),4.5)}else e.typ===`slut`&&(this.slutt=.001,e.hur===`klart`&&setTimeout(()=>{this.h.text(`Ledningen: `+this.def.alla,4)},500))}}stega(e){let t=this.m,n=Math.max(1,Math.ceil(e*125));this.tid+=e;for(let r=0;r<n;r++)t.stega(e/n,this.i),this.i.ladda=this.i.anvand=this.i.kasta=!1;for(let e of t.ta())this.hander(e);this.slutt&&(this.slutt+=e);let r=t.spelare,i=t.bana.rum(r.p.x,r.p.z,r.p.y),a=t.bana.inne(r.p.x,r.p.z,r.p.y);this.v.dorrarna(t.bana);for(let n of this.folk)n.stega(e,t);for(let n of this.tek)n.stega(e,t);if(t.lage===`fallen`&&(this.dod=Math.min(1,this.dod+e*1.6)),this.og.rita(e,r,t.bana),this.dod){let e=this.dod*this.dod*(3-2*this.dod);this.kam.position.y-=e*1.2,this.kam.rotateZ(e*.9),this.kam.updateMatrixWorld(),this.og.g.visible=this.dod<.25}else this.og.g.visible=!0;if(this.byt.stega(i,e),this.fx.stega(e,this.tid,t.bana,(e,t,n)=>this.l.spela(e,{p:t,styrka:n,ref:1})),this.l.lyssna(this.kam,a,r.halsa),this.andt-=e,this.andt<0){this.andt=2.6+Math.random();for(let e of this.folk)if(e.r.uppe()&&this.def.kallt!==!1&&!t.bana.inne(e.r.p.x,e.r.p.z,e.r.p.y)){let t=e.r.gir,n=new V(Math.sin(t),0,Math.cos(t));this.fx.andas(e.huvud().addScaledVector(n,.15),n,!0)}}let o=this.ef.slut.uniforms,s=Math.max(0,1-r.halsa/62)*.75;o.ont.value+=(s-o.ont.value)*ox(e,o.ont.value>s?2.2:8);let c=this.v.exponering(i,{x:r.p.x,y:r.p.y+1.5,z:r.p.z});this.ljus+=(c-this.ljus)*ox(e,1.9),o.ljus.value=this.ljus,o.ute.value+=(+!a-o.ute.value)*ox(e,2.2),this.h.stega(e,t,t.kan),this.strid?.stega(e),this.ro?.stega(e),t.film||(this.v.se(this.kam.position),this.synas(),this.niva=r.p.y)}synas(){if(!this.v.stor)return;let e=this.kam.position;for(let t of[...this.folk,...this.tek])t.k.visible=!t.dold&&(this.v.syns(t.r.p)||Math.hypot(t.r.p.x-e.x,t.r.p.z-e.z)<5)}rita(e){let t=this.kam,n=this.v;if(Y.glodtak.value=11/this.ef.slut.uniforms.ljus.value,e.info.reset(),n.liv){let e=this.ef.slut.uniforms.ljus.value,t=this.def.lyft;Y.fyll.value.set((t.fyll??0)/e,(t.kant??0)/e,0,0)}n.stega(this.tid,t.position,t.getWorldDirection(ax),this.ef.steg),n.rita_skugga(t.position,this.niva),this.fx.sken(t.position,this.m.bana),n.speglar?.rita(e,t,this.ef.steg<3?3:this.ef.steg<7?2:1),this.ef.rita(()=>{t.layers.set(0),e.render(n.scen,t),e.render(n.rorligt,t),this.og.g.visible&&(e.clearDepth(),t.layers.set(2),e.render(n.rorligt,t),t.layers.set(0))},this.tid)}},cx=(e,t)=>{if(e.length===1)return e[0];let n=t*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=n-r,a=t=>e[Math.max(0,Math.min(e.length-1,t))],[o,s,c,l]=[a(r-1),a(r),a(r+1),a(r+2)];return s.map((e,t)=>.5*(2*s[t]+(c[t]-o[t])*i+(2*o[t]-5*s[t]+4*c[t]-l[t])*i*i+(3*s[t]-o[t]-3*c[t]+l[t])*i*i*i))};function lx(e,t,{hojd:n,nara:r,langt:i}){let a={x:t.p.x,y:t.p.y+1.2,z:t.p.z},o=e.rum(t.p.x,t.p.z,t.p.y),s=(e,r,i=n)=>({x:a.x+Math.sin(e)*r,y:t.p.y+i,z:a.z+Math.cos(e)*r}),c=null,l=-1e9,u=n=>e.rum(n.x,n.z,t.p.y)===o&&e.fritt(a,n,6)&&e.fritt({...a,y:a.y-.9},n,6)&&[[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([t,r])=>e.fritt(n,{x:n.x+t,y:n.y,z:n.z+r},6));for(let e=0;e<24;e++)for(let n=0;n<4;n++){let a=e/24*Math.PI*2,o=i+(r-i)*n/3,d=Math.cos(a-t.gir-.6)*1.5-n*.7;d>l&&u(s(a,o))&&u(s(a+.12,o*.93))&&u(s(a-.12,o))&&(l=d,c=[s(a-.12,o),s(a,o*.97),s(a+.12,o*.93)].map(e=>[e.x,e.y,e.z]))}return c}var ux=class{constructor(e){this.b=e,this.i=0,this.t=0,this.klar=!1,this.tider=e.map(e=>{let t=.7;return{vid:e.text.map(e=>{let n=t;return t+=(e=>1.1+e.length/18)(e),n}),hela:t+.5}})}get bild(){return this.b[this.i]}get rader(){return this.tider[this.i].vid.filter(e=>this.t>=e).length}get svart(){let e=this.tider[this.i].hela;return Math.max(1-this.t/.35,this.klar||this.sist?0:1-(e-this.t)/.3,0)}get sist(){return this.i===this.b.length-1}get langd(){return this.tider.reduce((e,t)=>e+t.hela,0)}stega(e){this.t+=e;let t=this.tider[this.i].hela;return this.t<t?!1:this.sist?(this.klar=!0,!1):(this.i++,this.t=0,!0)}kamera(e){let t=this.bild,n=this.tider[this.i].hela,r=this.sist?1-Math.exp(-this.t/n*1.6):Math.min(1,this.t/n),i=t.folj&&e?.(t.folj)||cx(t.mot,r);return{p:cx(this.vag??t.vag,r),mot:i,fov:t.fov[0]+(t.fov[1]-t.fov[0])*r}}},dx=e=>document.getElementById(e),fx=new V,px=class{constructor(e){this.s=e,this.marken=Array.from({length:13},()=>{let e=document.createElement(`div`);return e.append(document.createElement(`span`)),dx(`marken`).append(e),e})}borja(){let e=this.s.def;dx(`steg`).replaceChildren(...e.bilder.map(()=>document.createElement(`i`))),this.l=new ux(e.bilder),this.igang=!0,this.mal=null,dx(`film`).hidden=!1,dx(`klartecken`).classList.remove(`redo`),dx(`ordet`).textContent=`Hoppa över`;for(let t of this.s.tek)t.k.visible=!(t.dold=t.r.id>=e.syns);this.ny()}ny(){let e=this.l.bild;if(this.vem=[e.vem??0].flat()[0],this.l.vag=null,e.sikt){for(let t of[e.vem].flat())if(this.l.vag=lx(this.s.m.bana,this.s.m.vakter[t],e.sikt)){this.vem=t;break}}dx(`plats`).textContent=e.namn,dx(`rader`).replaceChildren(...e.text.map(e=>{let t=document.createElement(`p`);return t.textContent=e,t})),[...dx(`steg`).children].forEach((e,t)=>{e.className=t<this.l.i?`gjord`:t===this.l.i?`nu`:``}),this.klipp=!0,this.mal=null}slut(){this.igang=!1,dx(`film`).hidden=!0,dx(`svart`).style.opacity=0;for(let e of this.s.tek)e.dold=!1,e.k.visible=!0}stega(e){let t=this.l,n=this.s;t.stega(e)&&this.ny(),t.klar&&!dx(`klartecken`).classList.contains(`redo`)&&(dx(`klartecken`).classList.add(`redo`),dx(`ordet`).textContent=`Ge klartecken`);let r=t.kamera(r=>{let i=this.vem,a=r===`vakt`?n.m.vakter[i].p:n.m.tekniker[i].p,o=t.bild.mot[0],s=r===`vakt`?1:.6,c=[a.x,a.y+(r===`vakt`?1.1:.7),a.z].map((e,t)=>o[t]+(e-o[t])*s);return this.mal=this.mal?this.mal.map((t,n)=>t+(c[n]-t)*(1-Math.exp(-e*2.5))):c,this.mal});n.film(e,r.p,r.mot,r.fov,this.klipp),this.klipp=!1,dx(`svart`).style.opacity=t.svart.toFixed(2),[...dx(`rader`).children].forEach((e,n)=>e.classList.toggle(`syns`,n<t.rader)),this.markera()}markera(){let e=this.s,t=e.kam,n=e.m.bana,r={x:t.position.x,y:t.position.y,z:t.position.z},i=!e.v.platsen(r,n).inne,a=innerWidth/2,o=innerHeight/2,s=e.folk.length,c=[...e.folk.map(e=>[e.r.p,1.78,`Vakt`,e.r.uppe()]),...e.tek.map(t=>[t.r.p,.8,e.def.person??`Personal`,!t.dold])];this.marken.forEach((e,l)=>{let u=c[l];if(!u){e.hidden=!0;return}let[d,f,p,m]=u,h=m&&(!i||!n.inne(d.x,d.z,d.y))&&n.fritt(r,{x:d.x,y:d.y+f*.8,z:d.z}),g=9,_=-9,v=9,y=-9,b=l<s?.34:.38;for(let e=0;e<8&&h;e++)fx.set(d.x+(e&1?b:-b),d.y+(e&2?f:0),d.z+(e&4?b:-b)).project(t),h=fx.z<1,g=Math.min(g,fx.x),_=Math.max(_,fx.x),v=Math.min(v,fx.y),y=Math.max(y,fx.y);if(h&&=g>-1&&_<1&&y<.97&&v>-1.1,e.hidden=!h,!h)return;let x=Math.max(16,(_-g)*a),S=Math.max(26,(y-v)*o);e.className=l<s?``:`van`,e.firstChild.textContent=p,e.style.cssText=`width:${x.toFixed(0)}px;height:${S.toFixed(0)}px;transform:translate(${(a+(g+_)/2*a-x/2).toFixed(1)}px,${(o-(v+y)/2*o-S/2).toFixed(1)}px)`})}},mx={KeyW:`f`,ArrowUp:`f`,KeyS:`b`,ArrowDown:`b`,KeyA:`v`,ArrowLeft:`v`,KeyD:`h`,ArrowRight:`h`,ShiftLeft:`spring`,ShiftRight:`spring`,KeyQ:`lv`,KeyE:`lh`},hx=class{constructor(e,t){this.i=e.i,this.ned=new Set,this.huk=this.siktar=this.spelar=!1,this.kans=1;let n=(e,t)=>addEventListener(e,t);n(`keydown`,e=>{if(this.spelar){if(mx[e.code])this.ned.add(mx[e.code]);else if(!e.repeat){if(e.code===`KeyC`)this.huk=!this.huk;else if(e.code===`KeyR`)this.i.ladda=!0;else if(e.code===`KeyG`)this.i.kasta=!0;else if(e.code===`KeyF`)this.siktar=!this.siktar;else if(e.code===`Space`)this.i.anvand=!0;else if(e.code===`F3`)document.getElementById(`matning`).hidden^=1;else return}e.preventDefault(),this.samla()}}),n(`keyup`,e=>{mx[e.code]&&(this.ned.delete(mx[e.code]),this.samla())}),n(`blur`,()=>{this.ned.clear(),this.samla()}),n(`contextmenu`,e=>e.preventDefault()),n(`mousedown`,e=>{this.spelar&&(this.ned.add(`m`+e.button),this.samla())}),n(`mouseup`,e=>{this.ned.delete(`m`+e.button),this.samla()}),n(`mousemove`,n=>{if(!this.spelar||e.m.lage!==`pagar`)return;let r=.0021*this.kans*t.fov/62;Math.abs(n.movementX)<600&&Math.abs(n.movementY)<600&&e.m.spelare.blick(n.movementX*r,n.movementY*r)})}slapp(e){this.ned.clear(),this.huk=this.siktar=!1,this.spelar=e,this.samla()}samla(){let e=this.i,t=e=>+!!this.ned.has(e);e.fram=t(`f`)-t(`b`),e.sida=t(`h`)-t(`v`),e.spring=this.ned.has(`spring`),e.luta=t(`lh`)-t(`lv`),e.spring&&e.fram>0&&(this.huk=this.siktar=!1),e.huk=this.huk,e.skjut=this.ned.has(`m0`),e.sikta=this.ned.has(`m2`)||this.siktar}},gx={id:`kalfjallet`,karta:null,namn:`Kalfjället`,storlek:`Liten`,rader:[`4 vakter, minst lika många till om larmet går`,`Snöfall, trånga rum och vägen ut`],uppgift:`Radarstation 47 har tystnat. Fyra beväpnade män håller två tekniker därinne, och de har fler i närheten. Ta dig in, hitta båda och ta med dem ut till vägen.`,hitta:`Hitta de två teknikerna`,saker:`Ta med teknikern`,en:`En är med dig. En kvar.`,alla:`Båda är ute. Bra jobbat.`,nere:`Alla är nere.`,klart:`Båda är ute`,person:`Tekniker`,syns:1,reserv:90,skada:.62,vakter:[{},{slag:`stormare`},{hos:0},{}],strid:{hem:14,efter:4,hamta:{tid:30,sort:`vagn`,vad:`Vagnen`,hall:[`Håll vägen.`],vag:[[8,84,4,52,1.5,29.5]]},vagor:[[`stormare`,`vakt`,`vakt`],[`vakt`,`skytt`,`stormare`]],antal:{latt:[2,1],normal:[2,2],svar:[3,3]},in:[[-11.3,-3.2,null,`runt västra gaveln`],[11.3,-3.2,null,`runt östra gaveln`],[10.5,21.5,null,`från vägen`],[-10.5,21.5,null,`från vägen`]],siren:[[1.35,2.95,5.35],[0,2.95,.3],[6.9,2.9,.3],[-7.6,2.9,.3],[-1.2,2.9,-.3],[7.7,2.9,-2.2]],ut:[[1.5,21,null,3.5,`till vägen, dit vagnen kommer`]]},lyft:{kagla:.8,glans:3,golv:[0,.42],dis:[.17,.19,.2,.004],fyll:.8,kant:.45,larmtak:3.5,klader:1.6,ror:[[4.6,2.74,2.5,.56,.02,.86,1,.94,`manover`],[3.6,2.74,-2.2,.56,.02,.86,1,.94,`apparat`],[0,3.13,2.1,.02,.56,.86,1,.94,`sluss`],[-4.6,2.74,2.6,.56,.02,.86,1,.94,`mass`],[-6.62,4.72,5.6,.15,.1,.9,1,1.05,`ute`,`S`,1.2],[6.82,4.72,5.6,.15,.1,.9,1,1.05,`ute`,`S`,1.2],[1.05,2.3,5.42,.08,.08,1,.62,.3,`ute`,`S`,.7]],flimmer:[[3.6,2.7,-2.2,2],[0,3.1,2.1]],dimma:[-19,5.6,19,25,.05,.1,.34,null,2.6,.8],farg:{vin:.42,klar:1.16,varm:[1.03,1,.96],skugga:[.002,.01,.022]}},ljud:{ute:[`vind`,.42],inne:[`inne`,.3],platser:[[`serverhall`,7.2,1.5,1.2,.22,1.5]],steg:[`betong`,`sno`,`galler`],extra:[`larmsignal`,`lampbrum`,`motor`],musik:[[`lugn`,72],[`strid`,48]]},bilder:[{namn:`Kalfjället`,fov:[46,40],vag:[[30,12,33],[25,11,30],[19,9.5,27]],mot:[[1,3.2,0],[.5,3,1],[0,2.6,2]],text:[`Objektet är radarstation 47 på Kalfjället.`,`Den ger oss och Nato luftlägesbilden i norr.`]},{namn:`Kalfjället`,fov:[40,36],vag:[[13,8.5,22],[7,7.5,21],[1,6.5,20]],mot:[[1,1.8,3],[.5,1.6,4],[0,1.5,5]],text:[`Klockan 02.00 förlorade vi sambandet.`,`Fyra man med automatkarbiner har tagit stationen. De har fler i närheten.`]},{namn:`Gården`,fov:[34,26],folj:`vakt`,vag:[[-9,4.6,19],[-7.5,4.2,18],[-6,3.8,17]],mot:[[0,1,7]],text:[`En av dem går vakt på gården.`,`Enda vägen in är dörren under lampan.`]},{namn:`Slussen`,fov:[72,66],vag:[[.9,2.7,4.5],[.7,2.6,3.9],[.4,2.45,3.3]],mot:[[.1,1.4,.2],[-.6,1.4,.4],[-2.2,1.5,1.6]],text:[`Innanför dörren ligger slussen.`,`Mässen är till vänster, manöverrummet till höger.`]},{namn:`Manöverrummet`,fov:[68,60],folj:`tekniker`,vag:[[4.9,2.8,4.55],[4.6,2.75,4.5],[4.3,2.7,4.4]],mot:[[4.6,1,1.8]],text:[`Två tekniker hålls kvar. En av dem är här, under bevakning.`,`Var den andra finns är okänt.`]},{namn:`Logementet`,fov:[70,64],vag:[[.9,2.4,-.7],[.5,2.35,-1.2],[0,2.3,-1.7]],mot:[[-3.2,1.2,-2.4],[-3.8,1.2,-2.8],[-4.6,1.2,-3.2]],text:[`Logementet ligger rakt fram. Lyset är släckt där.`,`Apparatrummet nås därifrån.`]},{namn:`Uppgift`,fov:[44,48],vag:[[4,3.2,17],[3.4,4.2,20],[2.8,5.6,24]],mot:[[0,1.9,5],[0,2.1,5],[0,2.4,4]],text:[`Få ut båda teknikerna levande, hela vägen till vägen.`,`Du går in ensam. Insatsen börjar på ditt klartecken.`]}]},_x={id:`vinterskar`,karta:`skargarden`,namn:`Vinterskär`,storlek:`Liten`,rader:[`5 vakter, minst lika många till om larmet går`,`Sjöbod, stuga och vägen ut`],uppgift:`Två kabeltekniker hålls på skäret av fem beväpnade män, och de har fler i närheten. Hitta båda och ta med dem till en båt.`,hitta:`Hitta de två teknikerna`,saker:`Ta med teknikern`,en:`En är med dig. En kvar.`,alla:`Båda är ombord. Bra jobbat.`,nere:`Alla är nere.`,start:[[1.5,9.6,.92],[-.4,9.7,.92],[5.4,-40.4,1]],mot:[-3,-12],reserv:120,avstand:13,skada:.78,sikt:.035,skymning:.8,gisslan:[{rum:[`natbod`,`batrum`]},{rum:[`kammare`,`stuga`,`kok`]}],vakter:[{hos:0},{hos:1},{rum:[`stuga`,`kok`],till:[`stuga`,`kok`,`farstu`],slag:`stormare`},{rum:[`ute`],yta:[-12,-17,2,-8],stopp:2,langst:34,slag:`skytt`},{rum:[`ute`],yta:[-15,-32,0,-24.8],stopp:2,langst:34}],strid:{hem:20,efter:4,hamta:{tid:32,sort:`bat`,vad:`Båten`,hall:[`Håll bryggan.`,`Håll viken.`],lada:[2.9,-.7,-45.9,10,2,-42.5],vag:[[-14,78,-9,13.4,3,13.2],[-20,-96,-12,-49,4.5,-48.8]]},vagor:[[`stormare`,`vakt`,`vakt`,`vakt`],[`vakt`,`skytt`,`stormare`,`vakt`]],antal:{latt:[2,1],normal:[3,2],svar:[4,4]},in:[[4.5,9.7,.92,`från bryggan`],[5.4,-40,1,`från norra viken`],[-21,-31,null,`från skärets västra sida`],[11,-28,null,`från skärets östra sida`],[-20,-19,null,`från klipporna i väster`],[12.5,-12,null,`från klipporna i öster`]],siren:[[1.45,3.35,.16],[-2,3.3,-7.36],[-10.35,5.9,-17.33],[-9.9,5.95,-24.7],[-5.5,5.75,-21]],ut:[[1.5,9.7,.92,3,`till bryggan, dit båten kommer`],[5.4,-39.5,1,4,`till norra viken, dit båten kommer`]]},lyft:{ror:[[-9.1,5.9,-19.2,.12,.12,1,.65,.32,`farstu`,`O`,.79],[-10.2,5.75,-22.7,.12,.12,1,.65,.32,`kok`,`O`,.97],[-5.4,5.8,-20.9,.12,.12,1,.65,.32,`stuga`,`O`,1],[-13.1,4.73,-20.62,.12,.12,1,.42,.12,`kammare`,`O`,.67],[.1,3.36,-2.4,.12,.12,1,.65,.32,`batrum`,`O`,1.14],[-1.95,2.35,-5.2,.12,.12,1,.45,.14,`natbod`,`O`,.76],[0,3.42,.62,.12,.12,1,.47,.14,`ute`,`O`,1.22],[.95,2.72,3,.12,.12,1,.47,.14,`ute`,`O`,.84],[-9.1,5.95,-16.7,.12,.12,1,.47,.14,`ute`,`O`,.95],[-10.1,5.9,-25.15,.12,.12,1,.47,.14,`ute`,`O`,.89],[-.35,3.45,-7.62,.12,.12,1,.47,.14,`ute`,`O`,.67],[-27,9.34,47,.12,.12,1,.83,.55,`ute`,`S`,2.12],[17.5,3.6,31,.12,.12,1,.02,.01,`ute`,`O`,.77],[9.6,7.4,-3.4,.12,.12,1,.02,.01,`ute`,`O`,1.14]],kagla:0,glans:3,dis:[.2,.17,.13,.004],fyll:.8,kant:.45,klader:1.6,farg:{vin:.42,klar:1.16,varm:[1.04,1,.95],skugga:[.002,.01,.022]},fyr:[-27,9.6,47,110,11],yta:{"yta:golvbrada":{strav:.8,blot:.5},"yta:furugolv":{strav:.8}}},klart:`Båda är ombord`,person:`Tekniker`,syns:1,fram:[`yta:tapet`,`yta:tapet2`,`yta:parlspont`,`yta:golvbrada`],langt:2600,expinne:1.3,dis:[.02,.032,.052],ute:[-3,3.4,2.5],sno:{hus:[[-2.7,-7.4,2.7,.1,6.5],[-14.7,-24.7,-3.3,-17.3,9]],lampor:[[0,3.42,.62,1,.66,.33],[-9.1,5.95,-16.7,1,.66,.33]]},ljud:{ute:[`hav`,.5],inne:[`inne`,.22],steg:[`tra`,`sten`],extra:[`larmsignal`,`lampbrum`,`motor`],musik:[[`lugn`,72],[`strid`,48]]},bilder:[{namn:`Vinterskär`,fov:[46,40],vag:[[24,17,36],[20,16,31],[16,14.5,26]],mot:[[-3,2,-8],[-3,2,-7],[-2,2,-6]],text:[`Objektet är Vinterskär i Bohusläns skärgård.`,`Här går en sjökabel i land, med samband för oss och för Nato.`]},{namn:`Vinterskär`,fov:[40,36],vag:[[12,13,22],[6,12,20.5],[0,11.5,19]],mot:[[-1.5,2,-4],[-2,2,-6],[-2,2,-7]],text:[`Klockan 13.00 uteblev rapporten från två kabeltekniker på skäret.`,`Fem man med automatkarbiner är observerade. De har fler i närheten.`]},{namn:`Patrullen`,fov:[36,28],folj:`vakt`,vem:3,vag:[[-6,11.5,17],[-5,10.5,12],[-2,10,7]],mot:[[-7,3,-12]],text:[`En av dem går mellan huset och sjöboden.`,`En till rör sig norr om huset.`]},{namn:`Sjöboden`,fov:[76,70],folj:`tekniker`,vag:[[-1,3.2,-2.9],[-.6,3.15,-2.6],[.1,3.05,-2.4]],mot:[[.2,2,-4.6]],text:[`Sjöbodens port vetter mot bryggan, i söder.`,`En av teknikerna hålls där, under bevakning.`]},{namn:`Huset`,fov:[44,40],vag:[[4,9.6,-6],[3.4,9.8,-8.5],[2.8,10,-11]],mot:[[-9,4.3,-19],[-9,4.4,-19.5],[-9,4.4,-20]],text:[`Huset ligger uppe på skäret.`,`Farstudörren är åt söder och köksdörren åt norr.`]},{namn:`I huset`,fov:[76,70],vag:[[-8.4,6.05,-23.6],[-8.5,5.95,-22.4],[-8.6,5.55,-21.4]],mot:[[-11,5,-22.4],[-9.5,5,-21],[-7,5,-19.4]],text:[`Den andra teknikern bedöms vara i huset.`,`I vilket rum är okänt.`]},{namn:`Uppgift`,fov:[44,50],vag:[[-3,6,21],[-2,7.5,23],[0,9.5,26]],mot:[[-1,2,0],[-1.5,2,-4],[-3,2.4,-8]],text:[`Få med båda teknikerna till en båt.`,`Du kommer ensam. Insatsen börjar på ditt klartecken.`]}]},vx={id:`undersparen`,karta:`tunnelbanan`,namn:`Under spåren`,storlek:`Mellan`,rader:[`8 vakter, minst lika många till om larmet går`,`Två plan under jord, och vägen ut`],uppgift:`Åtta beväpnade män har tagit tunnelbanestationen Silverplan, och de har fler i närheten. Två anställda är kvar där nere. Hitta dem och ta med dem ut.`,hitta:`Hitta de två anställda`,saker:`Ta med personen`,en:`En är med dig. En kvar.`,alla:`Alla är ute. Bra jobbat.`,nere:`Alla är nere.`,start:[[0,41,0],[11.55,-11.2,0],[4.4,33,-10.5]],mot:[0,10],reserv:90,avstand:13,skada:.85,gisslan:[{rum:[`personal`,`elrum`,`forrad`,`flakt`,`paket`]},{rum:[`bas`,`kabel`,`slussen`,`nedre`,`hallen`]}],vakter:[{hos:0},{hos:1},{rum:[`hall`],stopp:2,slag:`stormare`},{rum:[`hall`,`paket`]},{rum:[`gang`,`passage`],till:[`gang`,`passage`]},{rum:[`plato`],stopp:2,langst:40,slag:`skytt`},{rum:[`plattv`],stopp:2,langst:40,slag:`skytt`},{rum:[`hallen`,`nedre`],till:[`hallen`,`nedre`],langst:40}],strid:{efter:3,tag:{x:[-3.42,-.5],y:[-11.3,-7.45]},vagor:[[`vakt`,`stormare`,`vakt`,`vakt`],[`stormare`,`vakt`,`vakt`],[`stormare`,`vakt`,`vakt`,`stormare`]],in:[[0,42,0,`från gatan`],[11.5,-11.2,0,`genom teknikhuset`],[3,37,-11.6,`från södra tunneln`],[1.75,-37.5,-11.6,`från norra tunneln`],[16.5,-34.5,-11.6,`från underhållshallen`]],siren:[[0,-2.3,6],[0,-2.3,20],[6.5,-7.3,14],[6.5,-7.3,-10],[-6.5,-7.3,6],[11,-7.3,-26]],ut:[[0,39.5,0,4.5,`upp på gatan genom biljetthallen`],[11.5,-11.2,0,3,`upp genom teknikhuset`],[3,35,-11.6,4,`ut genom södra tunneln`]]},underlag:{flakt:`galler`},sno:{hus:[[-3.5,23.8,3.5,38.7,3.1],[9.7,-8.8,13.4,-.6,3.2],[-200,-200,200,200,-.3]],lampor:[[-6.48,4.9,31.5,1,.67,.35],[6.48,4.9,31.5,1,.67,.35],[-5.98,4.9,9,1,.67,.35],[4.98,4.9,11,1,.67,.35]]},lyft:{ror:[[1.95,-10.9,-33.38,.86,.02,1,.89,.67,`spar`],[-12.05,-8.04,-10.28,.6,.02,.79,.93,1,`slussen`],[12.4,-8.04,-18.02,.02,.6,.79,.93,1,`nedre`],[-9.14,-7.93,-16.4,.05,.45,1,.85,.64,`plattv`],[-9.14,-7.93,-3.6,.05,.45,1,.85,.64,`plattv`],[-9.14,-7.93,22,.05,.45,1,.85,.64,`plattv`],[8.1,-7.93,-4,.6,.05,1,.85,.64,`bas`],[9.14,-7.93,-10,.04,.45,1,.85,.64,`plato`],[9.14,-7.93,2.8,.04,.45,1,.85,.64,`plato`],[9.14,-7.93,15.6,.04,.45,1,.85,.64,`plato`],[-11.35,-7.65,-7.5,.6,.02,.79,.93,1,`tv-2`],[11.55,-7.65,-7.5,.6,.02,.79,.93,1,`to-2`],[5.44,-7.58,-34.2,.02,.6,.79,.93,1,`hallen`],[5.44,-7.58,-22.2,.02,.6,.79,.93,1,`hallen`],[9.31,-7.58,-30.2,.02,.6,.79,.93,1,`hallen`],[13.19,-7.58,-26.2,.02,.6,.79,.93,1,`hallen`],[17.06,-7.58,-34.2,.02,.6,.79,.93,1,`hallen`],[17.06,-7.58,-22.2,.02,.6,.79,.93,1,`hallen`],[-3.55,-6.65,-12.6,.08,.72,1,.89,.71,`plattv`],[-3.55,-6.65,.6,.08,.72,1,.89,.71,`plattv`],[-3.55,-6.65,18.2,.08,.72,1,.89,.71,`plattv`],[3.55,-6.65,-17,.08,.72,1,.89,.71,`plato`],[3.55,-6.65,-3.8,.08,.72,1,.89,.71,`plato`],[3.55,-6.65,9.4,.08,.72,1,.89,.71,`plato`],[3.55,-6.65,22.6,.08,.72,1,.89,.71,`plato`],[0,-2.73,17.5,.45,.06,1,.85,.64,`hall`],[-8.82,-2.54,-9.9,.6,.02,.79,.93,1,`passage`],[-7.65,-2.54,-6.38,.02,.6,.79,.93,1,`paket`],[-7.65,-2.54,-2.12,.02,.6,.79,.93,1,`paket`],[-.3,-2.54,-6.32,.02,.6,.79,.93,1,`gang`],[-.3,-2.54,-2.72,.02,.6,.79,.93,1,`gang`],[1.98,-2.54,-9.9,.6,.02,.79,.93,1,`passage`],[5.77,-2.54,-16.5,.6,.02,.79,.93,1,`elrum`],[9.3,-2.54,-13.5,.6,.02,.79,.93,1,`elrum`],[12.78,-2.54,-9.9,.6,.02,.79,.93,1,`passage`],[3.02,-2.21,-6.3,0,.28,.79,.93,1,`personal`],[3.58,-2.21,-6.3,0,.28,.79,.93,1,`personal`],[5.42,-2.21,-2.1,0,.28,.79,.93,1,`personal`],[5.98,-2.21,-2.1,0,.28,.79,.93,1,`personal`],[7.82,-2.21,-6.3,0,.28,.79,.93,1,`personal`],[8.38,-2.21,-6.3,0,.28,.79,.93,1,`personal`],[-11.2,-1.39,2.05,.04,1.25,1,.85,.64,`hall`],[-11.2,-1.39,22.1,.04,1.3,1,.85,.64,`hall`],[-7.6,-1.39,10.43,.05,1.28,1,.85,.64,`hall`],[-7.6,-1.39,19.4,.05,1.3,1,.85,.64,`hall`],[-3,-1.39,7.78,.05,1.28,1,.85,.64,`hall`],[-3,-1.39,16.22,.05,1.28,1,.85,.64,`hall`],[-3,-1.39,22.1,.05,1.3,1,.85,.64,`hall`],[3,-1.39,4.65,.05,1.25,1,.85,.64,`hall`],[3,-1.39,13.57,.05,1.28,1,.85,.64,`hall`],[3,-1.39,19.4,.05,1.3,1,.85,.64,`hall`],[7.6,-1.39,2.05,.05,1.25,1,.85,.64,`hall`],[7.6,-1.39,16.22,.05,1.28,1,.85,.64,`hall`],[11.2,-1.39,7.78,.04,1.28,1,.85,.64,`hall`],[11.2,-1.39,13.57,.04,1.28,1,.85,.64,`hall`],[0,2.68,31,1.3,.05,1,.85,.64,`u1202`],[0,2.68,33.2,1.3,.05,1,.85,.64,`u1080`],[0,2.68,35.4,1.3,.05,1,.85,.64,`u1121`],[0,2.68,37.6,1.3,.05,1,.85,.64,`u1082`],[11.55,2.7,-7.5,.6,.02,.79,.93,1,`to0`]],flimmer:[[9.1,-7.9,2.8],[-3.5,-6.6,.6,2],[3,-1.4,13.5],[-7.6,-1.4,10.4,2],[-.3,-2.5,-6.3,2],[9.3,-2.5,-13.5],[1.98,-2.5,-9.9],[12.4,-8,-18,2],[13.2,-7.6,-26.2,2],[-12,-8,-10.3,2]],kagla:.85,glans:3,dis:[.15,.19,.22,.009],gront:.62,morkt:{"to-1":.03,"tv-1":.03,"to-2":.022,"tv-2":.022,to0:.015},fyll:.7,kant:.35,klader:1.5,tag:{fran:[.44,-11.42,-16.6,3.5,-7.15,22.6],dx:-3.92,mitt:3},anga:[[-9.3,-10.45,-13],[-4.2,-11.3,12],[-13.5,-4.9,-14,.4],[-9,-4.95,-18.5],[-13.8,-9.6,-14,.9,.3],[13.9,-10.45,-11.5],[4.1,-11.5,-30],[2.2,-11.5,31]],yrsno:[[-2,28,2,38,1.6]],farg:{vin:.42,klar:1.16,varm:[1.03,1,.95],skugga:[.004,.012,.02]},yta:{"yta:g_perrong":{strav:.42,blot:.9},"yta:klinker":{blot:.5},"yta:g_betong":{blot:.8}}},klart:`Alla är ute`,person:`Anställd`,syns:1,fram:[`yta:g_trapp`,`yta:v_hall`,`yta:hjulstal`],ute:[-3,2.4,30],expinne:2.1,expute:1.05,exp:{plato:8.6,plattv:10.5},dis:[.046,.044,.046],ljud:{ute:[`vind`,.3],inne:[`tunnelton`,.3],steg:[`betong`,`galler`],extra:[`larmsignal`,`tomtag`,`lampbrum`],musik:[[`lugn`,72],[`strid`,48]]},bilder:[{namn:`Silverplan`,fov:[48,44],vag:[[-20,24,46],[-15,22,45],[-9,19,44]],mot:[[2,0,16],[1,0,20],[0,1,24]],text:[`Objektet är tunnelbanestationen Silverplan i Stockholm.`,`Trafiken är stoppad och allmänheten är ute.`]},{namn:`Biljetthallen`,fov:[78,72],vag:[[9.8,-2.55,22.4],[8,-2.6,21.5],[6.4,-2.6,20.6]],mot:[[-1.5,-4,8],[-1.5,-4,8],[-1.5,-4,8]],text:[`Åtta man med automatkarbiner har tagit stationen.`,`De har fler i närheten. Räkna med dem om larmet går.`]},{namn:`Plattformarna`,fov:[66,60],vag:[[-8.6,-8.1,-18.6],[-8,-8.1,-16.6],[-7.4,-8.1,-14.6]],mot:[[-6.6,-9.3,-4],[-3,-9.4,-1],[1.5,-9.5,2]],text:[`Under biljetthallen ligger två plattformar, östra och västra.`,`Perrongerna är långa. De ser dig på håll.`]},{namn:`Patrullen`,fov:[62,50],folj:`vakt`,vem:[5,6,7],sikt:{hojd:2.3,nara:3.5,langt:7},vag:[[8.6,-7.9,24],[8.4,-8,22.4],[8.1,-8,20.6]],mot:[[6.5,-9.4,4]],text:[`Några går fram och tillbaka på plattformarna.`,`De andra håller till bland rummen på mellanplanet.`]},{namn:`Personalrummet`,fov:[80,72],vag:[[2.5,-2.6,-.8],[2.8,-2.62,-1.1],[3.1,-2.65,-1.4]],mot:[[8,-4.2,-6.4],[8,-4.2,-6.4],[8,-4.2,-6.4]],text:[`Två anställda är kvar.`,`Den ena bedöms vara på mellanplanet, den andra längre ner.`]},{namn:`Uppgift`,fov:[44,50],vag:[[3,11,46],[1,13,47],[-2,16,48]],mot:[[0,1,27],[0,1,26],[0,1,24]],text:[`Få ut båda levande.`,`Du går in ensam. Insatsen börjar på ditt klartecken.`]}]},yx={id:`nattmatchen`,karta:`nattmatchen`,namn:`Nattmatchen`,storlek:`Stor`,rader:[`10 vakter, minst 12 till om larmet går`,`Ishall i tre plan, och vägen ut`],uppgift:`Tio beväpnade män har tagit ishallen efter matchen, och de har fler i närheten. Tre ur personalen är kvar i huset. Hitta dem och ta med dem ut.`,hitta:`Hitta de tre i personalen`,saker:`Ta med personen`,en:`En är med dig. Två kvar.`,tva:`Två är med dig. En kvar.`,alla:`Alla tre är ute. Bra jobbat.`,nere:`Alla är nere.`,start:[[-7.4,34.5,0],[45.5,-2,0],[-46,-3.8,0],[34,18.6,9.6]],mot:[0,0],reserv:180,avstand:15,larm:10,horsel:22,skada:.55,gisslan:[{rum:[`repris`,`studio`,`bas`,`loge`]},{rum:[`hemma`,`borta`,`mater`,`skydd`,`kiosk`,`tvatt`]},{rum:[`kok`,`klubb`,`bar`,`lank`,`verk`]}],vakter:[{hos:0},{hos:1},{hos:2},{rum:[`foaje`,`ventre`],stopp:2,langst:40,slag:`stormare`},{rum:[`omkk`,`serv`],till:[`omkk`,`serv`],langst:40,slag:`stormare`},{rum:[`isen`],stopp:2,langst:40},{rum:[`sgang`,`vgang`],stopp:2,langst:40,slag:`skytt`},{rum:[`press`,`nlo`,`nlv`],till:[`press`,`nlo`,`nlv`],langst:40,slag:`skytt`},{rum:[`ism`,`varu`]},{rum:[`ogang`,`opass`,`brygg`]}],strid:{andrum:.6,efter:7,vagor:[[`vakt`,`stormare`,`vakt`,`vakt`],[`stormare`,`vakt`,`vakt`,`stormare`],[`skytt`,`vakt`,`stormare`],[`stormare`,`vakt`,`vakt`],[`vakt`,`stormare`,`vakt`]],antal:{latt:[2,2,1,1,2],normal:[3,3,2,2,2],svar:[4,4,3,2,3]},in:[[-5,35.5,0,`genom entrén`],[46,1.4,0,`genom ismaskinens garage`],[45,22.4,0,`genom varuintaget`],[-46,-3.8,0,`genom spelaringången`],[-45,-23.6,0,`genom serviceingången`],[45,-25.8,0,`genom östra trapphallen`],[34,18,9.6,`från taket`],[-38,27,0,`från västra entréhallen`],[23,26,0,`från biljettkontoret`],[-1,-27.5,0,`från nätrummet`],[34,26,4.4,`från östra läktargången`],[-36,-26,4.4,`från nordvästra hörnet`],[34,-20,9.6,`från fläktrummet`],[-36,-12,9.6,`från länkrummet`],[-37,10,0,`från omklädningsrummen`]],siren:[[0,3.9,14.75],[0,3.9,-14.75],[-29.5,3,.5],[-5,3.9,28.8],[-20,3,-23.6],[34,3.9,-2],[0,8.2,28.8],[-20,7.6,-28.8],[20,7.6,-28.8],[-34,7.6,-13.8],[34,7.6,-2.8],[-34,7.6,28.8]],ut:[[-7.4,34.5,0,4,`ut genom entrén`],[45.5,-2,0,4,`ut genom ismaskinens garage`],[-46,-3.8,0,4,`ut genom spelaringången`]]},underlag:{isen:`is`,brygg:`galler`,ism:`betong`,bar:`tra`,loge:`matta`,klubb:`matta`,studio:`matta`,sbalk:`betong`,hemma:`matta`,borta:`matta`,ute:`sno`,tako:`sno`,taks:`sno`,takv:`sno`,takn:`sno`,taknv:`sno`},lyft:{ror:[[-31.4,2.1,14.52,.95,.01,1,.87,.67,`ventre`],[-9,2.36,18.35,.02,.6,.79,.93,1,`tunv`],[0,2.36,-18.35,.02,.6,.79,.93,1,`dgang`],[9,2.36,18.35,.02,.6,.79,.93,1,`tuno`],[-37.5,2.79,-20.1,.28,.28,.79,.93,1,`hemma`],[-37.5,2.79,-15.3,.28,.28,.79,.93,1,`hemma`],[-37.5,2.79,-3.9,.28,.28,.79,.93,1,`sping`],[-37.5,2.79,-.3,.28,.28,.79,.93,1,`lakar`],[-37.5,2.79,7.5,.28,.28,.79,.93,1,`borta`],[-33.3,2.79,-20.1,.28,.28,.79,.93,1,`hemma`],[-33.3,2.79,-15.3,.28,.28,.79,.93,1,`hemma`],[-33.3,2.79,-3.9,.28,.28,.79,.93,1,`sping`],[-33.3,2.79,7.5,.28,.28,.79,.93,1,`borta`],[-33.3,2.79,11.7,.28,.28,.79,.93,1,`borta`],[-29.7,2.79,-20.1,.28,.28,.79,.93,1,`omkk`],[-29.7,2.79,-12.3,.28,.28,.79,.93,1,`omkk`],[-29.7,2.79,-.3,.28,.28,.79,.93,1,`omkk`],[-29.7,2.79,3.9,.28,.28,.79,.93,1,`omkk`],[-29.7,2.79,11.7,.28,.28,.79,.93,1,`omkk`],[-14.7,2.79,-26.7,.28,.28,.79,.93,1,`skydd`],[-9.3,2.79,-26.7,.28,.28,.79,.93,1,`skydd`],[6.3,2.79,-26.7,.28,.28,.79,.93,1,`kiosk`],[14.1,2.79,-26.7,.28,.28,.79,.93,1,`kiosk`],[20.7,2.79,23.7,.28,.28,.79,.93,1,`kassa`],[20.7,2.79,27.3,.28,.28,.79,.93,1,`kassa`],[25.5,2.79,27.3,.28,.28,.79,.93,1,`kassa`],[30.3,2.79,-25.5,.28,.28,.79,.93,1,`olob`],[38.1,2.79,-25.5,.28,.28,.79,.93,1,`olob`],[-37.75,3.36,-9.1,.6,.02,.79,.93,1,`mater`],[-37.57,3.36,-23.65,.6,.02,.79,.93,1,`serv`],[-33.25,3.36,-9.1,.6,.02,.79,.93,1,`mater`],[-27.86,3.36,-23.65,.6,.02,.79,.93,1,`serv`],[-18.14,3.36,-23.65,.6,.02,.79,.93,1,`serv`],[-4.25,3.36,-27,.6,.02,.79,.93,1,`nat`],[-3.57,3.36,-23.65,.6,.02,.79,.93,1,`serv`],[6.14,3.36,-23.65,.6,.02,.79,.93,1,`serv`],[20.71,3.36,-23.65,.6,.02,.79,.93,1,`serv`],[25.57,3.36,-23.65,.6,.02,.79,.93,1,`serv`],[30.08,3.36,-20.57,.02,.6,.79,.93,1,`verk`],[31,3.36,-7.5,.02,.6,.79,.93,1,`ism`],[31,3.36,-1.7,.02,.6,.79,.93,1,`ism`],[31,3.36,22.5,.02,.6,.79,.93,1,`varu`],[31,3.36,26.83,.02,.6,.79,.93,1,`varu`],[34.23,3.36,-20.57,.02,.6,.79,.93,1,`verk`],[34.23,3.36,-16.5,.02,.6,.79,.93,1,`verk`],[34.23,3.36,-12.43,.02,.6,.79,.93,1,`verk`],[37,3.36,-1.7,.02,.6,.79,.93,1,`ism`],[37,3.36,4.1,.02,.6,.79,.93,1,`ism`],[37,3.36,18.17,.02,.6,.79,.93,1,`varu`],[37,3.36,26.83,.02,.6,.79,.93,1,`varu`],[-39.44,6.5,-10.85,.02,1.1,1,.87,.67,`bar`],[-39.44,6.5,-6.75,.02,1.1,1,.87,.67,`bar`],[-32.7,7.19,6.9,.28,.28,.79,.93,1,`toav`],[-25.5,7.19,-27.3,.28,.28,.79,.93,1,`press`],[-8.1,7.19,-27.3,.28,.28,.79,.93,1,`press`],[2.7,7.19,-27.3,.28,.28,.79,.93,1,`press`],[14.1,7.19,-27.3,.28,.28,.79,.93,1,`press`],[25.5,7.19,-27.3,.28,.28,.79,.93,1,`press`],[30.3,7.19,-18.9,.28,.28,.79,.93,1,`opass`],[30.3,7.19,-12.9,.28,.28,.79,.93,1,`kok`],[30.3,7.19,-5.1,.28,.28,.79,.93,1,`kok`],[33.9,7.19,-12.9,.28,.28,.79,.93,1,`kok`],[33.9,7.19,-8.7,.28,.28,.79,.93,1,`kok`],[38.1,7.19,-8.7,.28,.28,.79,.93,1,`kok`],[38.1,7.19,-5.1,.28,.28,.79,.93,1,`kok`],[-32.9,7.35,-1.4,.6,.02,.79,.93,1,`vt1`],[38,7.35,-21.6,.6,.02,.79,.93,1,`ot1`],[-24,11.98,13,.6,.02,.79,.93,1,`isen`],[-22.4,11.98,-18.6,.6,.02,.79,.93,1,`brygg`],[.9,11.98,2.4,.6,.02,.79,.93,1,`isen`],[24,11.98,-13,.6,.02,.79,.93,1,`isen`],[24,11.98,13,.6,.02,.79,.93,1,`isen`],[-37,12.16,-12.6,.02,.6,.79,.93,1,`lank`],[-31,12.16,-5.8,.02,.6,.79,.93,1,`lank`],[-29.6,12.16,3.9,.02,.6,.79,.93,1,`vsluss`],[-32.9,12.3,-1.4,.6,.02,.79,.93,1,`vt2`],[-25.12,3.67,23.97,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-19.38,3.67,23.97,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-13.62,3.67,23.97,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-7.88,3.67,23.97,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-2.12,3.67,23.97,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[3.62,3.67,23.97,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[9.38,3.67,23.97,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[15.12,3.67,23.97,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-25.12,3.67,27.32,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-19.38,3.67,27.32,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-13.62,3.43,27.32,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-7.88,3.67,27.32,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-2.12,3.67,27.32,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[3.62,3.67,27.32,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[9.38,3.67,27.32,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[15.12,3.67,27.32,.12,.12,1,.89,.74,`foaje`,`S`,1.73],[-37,3.67,16.5,.12,.12,1,.89,.74,`ventre`,`S`,1.73],[-31,3.67,16.5,.12,.12,1,.89,.74,`ventre`,`S`,1.73],[-37,3.67,21.5,.12,.12,1,.89,.74,`ventre`,`S`,1.73],[-31,3.67,21.5,.12,.12,1,.89,.74,`ventre`,`S`,1.73],[-37,3.67,26.5,.12,.12,1,.89,.74,`ventre`,`S`,1.73],[-31,3.67,26.5,.12,.12,1,.89,.74,`ventre`,`S`,1.73],[13.3,6.3,-25.51,.12,.12,.79,.89,1,`studio`,`S`,1.58],[7.8,6.3,-21.59,.12,.12,.79,.89,1,`studio`,`S`,1.58],[-25.2,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[-19.6,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[-14,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[-8.4,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[-2.8,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[2.8,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[8.4,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[14,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[19.6,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[25.2,8.37,25.65,.12,.12,1,.89,.74,`sgang`,`S`,1.79],[-37,8.37,12.33,.12,.12,1,.89,.74,`vgang`,`S`,1.73],[-31,8.37,12.33,.12,.12,1,.89,.74,`vgang`,`S`,1.73],[-37,8.37,19,.12,.12,1,.89,.74,`vgang`,`S`,1.73],[-31,8.37,19,.12,.12,1,.89,.74,`vgang`,`S`,1.73],[-37,8.37,25.67,.12,.12,1,.89,.74,`vgang`,`S`,1.73],[-31,8.37,25.67,.12,.12,1,.89,.74,`vgang`,`S`,1.73],[-37.3,6.95,-.5,.12,.12,1,.76,.5,`loge`,`S`,1.52],[-37.3,6.95,3.3,.12,.12,1,.76,.5,`loge`,`S`,1.52],[-37.3,6.95,7.1,.12,.12,1,.76,.5,`loge`,`S`,1.52],[-29.6,8.37,-.5,.12,.12,1,.89,.74,`vpass`,`S`,1.58],[-29.6,8.37,3.3,.12,.12,1,.89,.74,`vpass`,`S`,1.58],[-29.6,8.37,7.1,.12,.12,1,.89,.74,`vpass`,`S`,1.58],[-38,8.15,-11.1,.12,.12,1,.76,.5,`bar`,`S`,1.58],[-34,8.15,-11.1,.12,.12,1,.76,.5,`bar`,`S`,1.58],[-30,8.15,-11.1,.12,.12,1,.76,.5,`bar`,`S`,1.58],[-38,8.15,-5.3,.12,.12,1,.76,.5,`bar`,`S`,1.58],[-34,8.15,-5.3,.12,.12,1,.76,.5,`bar`,`S`,1.58],[-30,8.15,-5.3,.12,.12,1,.76,.5,`bar`,`S`,1.58],[-37,8.37,-26.5,.12,.12,1,.89,.74,`nv`,`S`,1.64],[-31,8.37,-26.5,.12,.12,1,.89,.74,`nv`,`S`,1.64],[-37,8.37,-21.5,.12,.12,1,.89,.74,`nv`,`S`,1.64],[-31,8.37,-21.5,.12,.12,1,.89,.74,`nv`,`S`,1.64],[-37,8.37,-16.5,.12,.12,1,.89,.74,`nv`,`S`,1.64],[-31,8.37,-16.5,.12,.12,1,.89,.74,`nv`,`S`,1.64],[8.75,8.15,-23.5,.12,.12,1,.76,.5,`studio`,`S`,1.41],[12.25,8.15,-23.5,.12,.12,1,.76,.5,`studio`,`S`,1.41],[31,8.37,-25.8,.12,.12,1,.89,.74,`nogang`,`S`,1.67],[37,8.37,-25.8,.12,.12,1,.89,.74,`nogang`,`S`,1.67],[30,8.15,-1,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[34,8.15,-1,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[38,8.15,-1,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[30,8.15,3,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[34,8.15,3,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[38,8.15,3,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[30,8.15,7,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[34,8.15,7,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[38,8.15,7,.12,.12,1,.76,.5,`klubb`,`S`,1.58],[31,8.37,11.5,.12,.12,1,.89,.74,`ogang`,`S`,1.73],[37,8.13,11.5,.12,.12,1,.89,.74,`ogang`,`S`,1.73],[31,8.37,16.5,.12,.12,1,.89,.74,`ogang`,`S`,1.73],[37,8.37,16.5,.12,.12,1,.89,.74,`ogang`,`S`,1.73],[31,8.37,21.5,.12,.12,1,.89,.74,`ogang`,`S`,1.73],[37,8.13,21.5,.12,.12,1,.89,.74,`ogang`,`S`,1.73],[31,8.37,26.5,.12,.12,1,.89,.74,`ogang`,`S`,1.73],[37,8.37,26.5,.12,.12,1,.89,.74,`ogang`,`S`,1.73],[-19.2,11.26,-8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[-19.2,11.26,8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[-11.4,11.26,-8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[-11.4,11.26,8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[-3.8,11.26,8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[3.8,11.26,-8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[3.8,11.26,8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[11.4,11.26,-8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[19.2,11.26,8.4,.12,.12,.88,.95,1,`isen`,`S`,1.79],[-24.4,11.62,-17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[-24.4,11.63,17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[-14,11.62,-17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[-14,11.63,17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[-4.8,11.62,-17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[-4.8,11.63,17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[4.8,11.62,-17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[4.8,11.63,17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[14,11.62,-17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[14,11.63,17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[24.4,11.62,-17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[24.4,11.63,17.31,.12,.12,1,.91,.78,`brygg`,`S`,2.55],[0,4.6,0,.12,.12,.55,.73,1,`isen`,`O`,.87],[-45.3,1.7,5.2,.12,.12,.29,.55,1,`ute`,`O`,.67],[-45.25,2.75,3.4,.12,.12,.79,.89,1,`ute`,`S`,1.58],[-45.5,1.7,-16,.12,.12,.29,.55,1,`ute`,`O`,.67],[-45.45,2.75,-17.8,.12,.12,.79,.89,1,`ute`,`S`,1.58],[18.6,2.2,35,.12,.12,.79,.89,1,`ute`,`O`,.67],[-24.34,1.9,37.31,.12,.12,1,.83,.61,`ute`,`O`,.87],[-26,6.68,31.7,.12,.12,.79,.89,1,`ute`,`S`,3],[-8.6,6.68,34.7,.12,.12,.79,.89,1,`ute`,`S`,3],[9.6,6.68,31.7,.12,.12,.79,.89,1,`ute`,`S`,3],[28,6.68,32.1,.12,.12,.79,.89,1,`ute`,`S`,3],[43.9,6.68,27,.12,.12,.79,.89,1,`ute`,`S`,3],[43.5,6.68,14.6,.12,.12,.79,.89,1,`ute`,`S`,3],[49.1,6.68,-2.4,.12,.12,.79,.89,1,`ute`,`S`,3],[43.9,6.68,-16.4,.12,.12,.79,.89,1,`ute`,`S`,3],[-43.9,6.68,20.6,.12,.12,.79,.89,1,`ute`,`S`,3],[-44.3,6.68,-6.4,.12,.12,.79,.89,1,`ute`,`S`,3],[-43.9,6.68,-20.6,.12,.12,.79,.89,1,`ute`,`S`,3],[-22,6.68,-32.7,.12,.12,.79,.89,1,`ute`,`S`,3],[4,6.68,-32.7,.12,.12,.79,.89,1,`ute`,`S`,3],[30,6.68,-32.7,.12,.12,.79,.89,1,`ute`,`S`,3],[-66,6.68,49.1,.12,.12,1,.58,.23,`ute`,`S`,2.35],[-34,6.68,49.1,.12,.12,1,.58,.23,`ute`,`S`,2.35],[2,6.68,49.1,.12,.12,1,.58,.23,`ute`,`S`,2.35],[36,6.68,49.1,.12,.12,1,.58,.23,`ute`,`S`,2.35],[70,6.68,45.1,.12,.12,1,.58,.23,`ute`,`S`,2.35],[69.1,6.68,-20,.12,.12,1,.58,.23,`ute`,`S`,2.35],[-67.1,6.68,-30,.12,.12,1,.58,.23,`ute`,`S`,2.35],[-67.1,6.68,14,.12,.12,1,.58,.23,`ute`,`S`,2.35],[-10.6,3.24,31.2,.12,.12,1,.83,.61,`ute`,`S`,1.61],[-7.4,3.24,31.2,.12,.12,1,.83,.61,`ute`,`S`,1.61],[-4.9,3.24,31.2,.12,.12,1,.83,.61,`ute`,`S`,1.61],[-2.4,3.24,31.2,.12,.12,1,.83,.61,`ute`,`S`,1.61],[.8,3.24,31.2,.12,.12,1,.83,.61,`ute`,`S`,1.61],[-41,2.96,-3.8,.12,.12,.79,.89,1,`ute`,`S`,1.58],[40.9,3.58,.2,.12,.12,.79,.89,1,`ute`,`S`,1.73],[40.9,3.58,2.6,.12,.12,.79,.89,1,`ute`,`S`,1.73],[-40.6,2.4,-23.6,.12,.12,.79,.89,1,`ute`,`S`,1.52],[40.6,2.4,-25.8,.12,.12,.79,.89,1,`ute`,`S`,1.52],[40.6,2.4,-7.4,.12,.12,.79,.89,1,`ute`,`S`,1.52],[40.6,2.4,22.4,.12,.12,.79,.89,1,`ute`,`S`,1.52],[-30,6.6,-29.5,.12,.12,.79,.89,1,`ute`,`S`,2.74],[-8,6.6,-29.5,.12,.12,.79,.89,1,`ute`,`S`,2.74],[18,6.6,-29.5,.12,.12,.79,.89,1,`ute`,`S`,2.74],[-34,8.9,30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[-21,8.9,30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[13.5,8.9,30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[25,8.9,30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[36,8.9,30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[-34,8.9,-30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[-18,8.9,-30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[2,8.9,-30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[22,8.9,-30.05,.12,.12,1,.83,.61,`ute`,`S`,2.12],[-41.05,8.9,-24,.12,.12,1,.83,.61,`ute`,`S`,2.12],[41.05,8.9,-25.5,.12,.12,1,.83,.61,`ute`,`S`,2.12],[-41.05,8.9,-8,.12,.12,1,.83,.61,`ute`,`S`,2.12],[41.05,8.9,-9.5,.12,.12,1,.83,.61,`ute`,`S`,2.12],[-41.05,8.9,9,.12,.12,1,.83,.61,`ute`,`S`,2.12],[41.05,8.9,7.5,.12,.12,1,.83,.61,`ute`,`S`,2.12],[-41.05,8.9,24,.12,.12,1,.83,.61,`ute`,`S`,2.12],[41.05,8.9,22.5,.12,.12,1,.83,.61,`ute`,`S`,2.12],[-40.5,6.6,-12,.12,.12,.79,.89,1,`ute`,`S`,2.74],[-40.5,6.6,18,.12,.12,.79,.89,1,`ute`,`S`,2.74],[40.5,6.6,-20,.12,.12,.79,.89,1,`ute`,`S`,2.74],[40.5,6.6,14,.12,.12,.79,.89,1,`ute`,`S`,2.74],[-39,11.4,19,.12,.12,.79,.89,1,`takv`,`S`,1.52],[39,11.4,-2,.12,.12,.79,.89,1,`tako`,`S`,1.52],[39,11.4,16,.12,.12,.79,.89,1,`tako`,`S`,1.52],[-24,11.4,28.2,.12,.12,.79,.89,1,`taks`,`S`,1.52],[6,11.4,28.2,.12,.12,.79,.89,1,`taks`,`S`,1.52],[-39,11.4,-20,.12,.12,.79,.89,1,`taknv`,`S`,1.52],[-10,11.4,-28.2,.12,.12,.79,.89,1,`takn`,`S`,1.52],[20,11.4,-28.2,.12,.12,.79,.89,1,`takn`,`S`,1.52],[0,8.5,36,.12,.12,.25,.4,1,`ute`,`O`,.77],[-28,8.5,38,.12,.12,.25,.4,1,`ute`,`O`,.77],[28,8.5,38,.12,.12,.25,.4,1,`ute`,`O`,.77],[48,8.5,20,.12,.12,.25,.4,1,`ute`,`O`,.77],[48,8.5,-8,.12,.12,.25,.4,1,`ute`,`O`,.77],[-48,8.5,18,.12,.12,.25,.4,1,`ute`,`O`,.77],[-48,8.5,-6,.12,.12,.25,.4,1,`ute`,`O`,.77],[-24,8.5,-36,.12,.12,.25,.4,1,`ute`,`O`,.77],[10,8.5,-36,.12,.12,.25,.4,1,`ute`,`O`,.77],[44,8.5,-34,.12,.12,.25,.4,1,`ute`,`O`,.77],[34,12.6,6,.12,.12,.25,.4,1,`tako`,`O`,.71],[-34,12.6,13.6,.12,.12,.25,.4,1,`takv`,`O`,.71],[-20,12.6,25,.12,.12,.25,.4,1,`taks`,`O`,.71],[14,12.6,25,.12,.12,.25,.4,1,`taks`,`O`,.71],[-34,12.6,-22,.12,.12,.25,.4,1,`taknv`,`O`,.71],[-12,12.6,-25,.12,.12,.25,.4,1,`takn`,`O`,.71],[16,12.6,-25,.12,.12,.25,.4,1,`takn`,`O`,.71]],kagla:.85,glans:3,dis:[.15,.19,.24,.006],fyll:.95,kant:.45,klader:1.5,flimmer:[[-18.1,3.4,-23.6,2],[20.7,3.4,-23.6],[-29.7,2.8,3.9,2],[-29.7,2.8,-12.3],[34.2,3.4,-16.5,2],[31,3.4,-1.7],[37,3.4,18.2,2],[-8.1,7.2,-27.3],[33.9,7.2,-8.7,2],[-37,12.2,-12.6,2],[38,7.35,-21.6,2],[-32.9,7.35,-1.4,2]],farg:{vin:.4,klar:1.18,varm:[1,1,1],skugga:[.002,.008,.018]},dimma:[-25,-12.5,25,12.5,.3,.11,.3,`isen`],yta:{"yta:g_postbetong":{strav:.7,blot:.35},"yta:g_postgard":{blot:.8}}},klart:`Alla tre är ute`,person:`Personal`,syns:1,fram:[`yta:steggaller`,`yta:trappsteg`,`yta:v_trapp`],ute:[0,3,40],expinne:1.5,exp:{bas:15,lank:15,isen:3.1},dis:[.03,.034,.046],ljud:{ute:[`vind`,.34],inne:[`hallsus`,.34],steg:[`betong`,`is`,`sno`,`galler`,`tra`,`matta`],extra:[`larmsignal`,`lampbrum`],musik:[[`lugn`,72],[`strid`,48]]},bilder:[{namn:`Vintervalla Arena`,fov:[48,42],vag:[[-60,34,58],[-47.3,30.7,58.7],[-34.7,27.3,59.3]],mot:[[0,3,8],[0,3,6.7],[0,3,5.3]],text:[`Objektet är Vintervalla Arena.`,`Matchen är slut och publiken är ute ur huset.`]},{namn:`Ishallen`,fov:[66,54],vag:[[-21.5,7.2,9.6],[-20.9,7.15,9.3],[-20.2,7.1,9]],mot:[[0,4.6,0],[0,4.4,0],[0,4.2,0]],text:[`Tio man med automatkarbiner har tagit arenan. De har fler i närheten.`,`Isen är öppen och hal, och den saknar skydd.`]},{namn:`Patrullen`,fov:[60,44],folj:`vakt`,vem:[5,6,3],sikt:{hojd:3.2,nara:5,langt:11},vag:[[15,7.4,-9.4],[14.5,7.35,-9.1],[14,7.3,-8.8]],mot:[[0,1,0]],text:[`En av dem rör sig på isen.`,`Flera går på läktargångarna en trappa upp.`]},{namn:`Mediebåset`,fov:[78,68],vag:[[-5.8,6.85,-21.9],[-5.5,6.84,-22],[-5.2,6.83,-22.1]],mot:[[.6,5.3,-24.8],[.6,5.3,-24.8],[.6,5.3,-24.8]],text:[`Mediebåset ligger på norra läktarplanet.`,`Härifrån ser de hela isen.`]},{namn:`Länkrummet`,fov:[74,64],vag:[[-29,11.95,-3.6],[-29.25,11.94,-3.8],[-29.5,11.93,-4]],mot:[[-37.4,10.6,-9.2],[-37.4,10.6,-9.2],[-37.4,10.6,-9.2]],text:[`Tre ur personalen är kvar, på olika håll i huset.`,`Räkna med att söka i alla tre planen.`]},{namn:`Uppgift`,fov:[44,50],vag:[[12,13,62],[8,15,64],[3,18,66]],mot:[[-6,2.6,30],[-5,3,28],[-3,3,26]],text:[`Få ut alla tre levande.`,`Du går in ensam. Insatsen börjar på ditt klartecken.`]}]},bx={id:`nojesparken`,karta:`parken`,namn:`Nöjesparken`,storlek:`Störst`,rader:[`10 vakter, minst 14 till om larmet går`,`Hela nöjesfältet, och vägen ut`],uppgift:`Tio beväpnade män har tagit nöjesparken Lyktholmen, som är stängd för natten, och de har fler i närheten. Tre ur personalen är kvar där inne. Hitta dem och ta med dem ut.`,hitta:`Hitta de tre i personalen`,saker:`Ta med personen`,en:`En är med dig. Två kvar.`,tva:`Två är med dig. En kvar.`,alla:`Alla tre är ute. Bra jobbat.`,nere:`Alla är nere.`,start:[[0,40,0],[48.6,-22,0],[-13,-43,0]],mot:[0,0],reserv:180,avstand:16,larm:9,horsel:18,skada:.5,syn:22,sikt:.03,skymning:.85,gisslan:[{rum:[`loge`,`vkul`,`foaje`,`bakg`]},{rum:[`kont`,`kassar`,`vinst`,`kafe`]},{rum:[`speg`,`verk`,`pers`,`butik`,`bilj`]}],vakter:[{hos:0},{hos:1},{hos:2},{rum:[`gatan`],stopp:2,langst:45,yta:[-16,-8,18,24]},{rum:[`gatan`],stopp:2,langst:45,yta:[-16,-8,18,24],slag:`stormare`},{rum:[`serv`],stopp:2,langst:45,slag:`skytt`},{rum:[`spelh`],stopp:2,slag:`stormare`},{rum:[`salong`,`scen`,`foaje`],till:[`salong`,`scen`]},{rum:[`hjulet`,`bakom`],stopp:2,langst:45,yta:[-46,-30,-14,24],slag:`skytt`},{rum:[`banan`,`loft`,`ogall`],stopp:1,langst:40}],strid:{andrum:.6,efter:7,vagor:[[`vakt`,`stormare`,`vakt`,`vakt`],[`stormare`,`vakt`,`vakt`,`stormare`],[`vakt`,`stormare`,`vakt`],[`skytt`,`vakt`,`stormare`],[`stormare`,`vakt`,`vakt`],[`vakt`,`skytt`],[`stormare`,`vakt`,`vakt`]],antal:{latt:[2,2,1,1,1,1,2],normal:[2,2,2,2,2,2,2],svar:[3,3,3,3,2,2,2]},in:[[-2,42.5,0,`från parkeringen`],[50,-24,0,`genom serviceporten`],[-21,-43.5,0,`genom norra grinden`],[45,40,0,`från östra parkeringen`],[-49,10,0,`från pariserhjulet`],[50,8,0,`från berg- och dalbanan`],[-48,-30,0,`genom teaterparken`],[0,-34.5,0,`från bakscenen`],[19,-33.5,0,`genom kulissgången`],[36,-6.4,0,`från personalgången`],[34,9,0,`från kaféet`],[37,-32,0,`från personalrummet`],[-22,0,0,`från spegelhuset`],[8.5,33,0,`från souvenirbutiken`],[44,21,4.4,`från gångbron`]],siren:[[0,4.3,-9.8],[18.8,4,2.6],[-18.8,3.6,0],[-4.8,3.2,30.2],[0,3.6,-15.8],[25,3.6,13.8],[34,3,-5],[21.8,3.6,-30],[12.2,3,-31],[25,7.3,-7.8],[0,6.6,-28.2],[37.8,3.4,-26.8]],ut:[[0,40,0,5,`ut till parkeringen`],[48.6,-22,0,4,`ut genom serviceporten`],[-13,-43,0,5,`ut genom norra grinden`]]},underlag:{ute:`sno`,gatan:`sten`,port:`sten`,hjulet:`sno`,banan:`sno`,bakom:`sno`,utan:`sno`,serv:`sno`,scen:`tra`,salong:`matta`,foaje:`matta`,loft:`galler`,spelh:`matta`,bro:`galler`,kont:`matta`},lyft:{ror:[[-10.5,2.79,33.3,.28,.28,.79,.93,1,`bilj`],[10.5,2.79,33.3,.28,.28,.79,.93,1,`butik`],[12.9,2.79,-33.9,.28,.28,.79,.93,1,`loge`],[14.1,2.79,-26.1,.28,.28,.79,.93,1,`ogang`],[33.3,2.79,-6.3,.28,.28,.79,.93,1,`pgang`],[35.1,2.79,-34.5,.28,.28,.79,.93,1,`pers`],[35.1,2.79,-29.7,.28,.28,.79,.93,1,`pers`],[39.9,2.79,-34.5,.28,.28,.79,.93,1,`pers`],[39.9,2.79,-29.7,.28,.28,.79,.93,1,`pers`],[23.83,3.36,-34.5,.6,.02,.79,.93,1,`verk`],[23.83,3.36,-29.5,.6,.02,.79,.93,1,`verk`],[27.5,3.36,-29.5,.6,.02,.79,.93,1,`verk`],[31.17,3.36,-34.5,.6,.02,.79,.93,1,`verk`],[-13,3.71,-30,.02,.6,.79,.93,1,`vkul`],[-6.67,3.71,-34.5,.6,.02,.79,.93,1,`bakg`],[6.67,3.71,-34.5,.6,.02,.79,.93,1,`bakg`],[14.3,7.1,-22.8,.6,.02,.79,.93,1,`ot1`],[20.7,7.19,-5.7,.28,.28,.79,.93,1,`kont`],[20.7,7.19,-2.1,.28,.28,.79,.93,1,`kont`],[23.7,7.19,-2.1,.28,.28,.79,.93,1,`kont`],[26.7,7.19,-2.1,.28,.28,.79,.93,1,`kont`],[29.7,7.19,-5.7,.28,.28,.79,.93,1,`kont`],[32.7,7.19,-6.3,.28,.28,.79,.93,1,`okor`],[32.7,7.19,.9,.28,.28,.79,.93,1,`kassar`],[35.7,7.19,-2.7,.28,.28,.79,.93,1,`kassar`],[39.3,7.19,-6.3,.28,.28,.79,.93,1,`okor`],[-12.6,7.26,-30,.6,.02,.79,.93,1,`loft`],[-4,7.26,-34.6,.6,.02,.79,.93,1,`loft`],[12.6,7.26,-30,.6,.02,.79,.93,1,`loft`],[-9.1,1.9,-35.29,.12,.12,.79,.89,1,`bakg`,`S`,1.58],[-13.71,3.06,-14.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[-9.14,3.06,-14.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[-4.57,3.06,-14.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[4.57,3.06,-14.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[9.14,3.06,-14.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[13.71,3.06,-14.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[-13.71,3.06,-11.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[-9.14,3.06,-11.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[0,3.06,-11.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[4.57,3.06,-11.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[9.14,3.06,-11.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[13.71,3.06,-11.5,.12,.12,1,.89,.74,`foaje`,`S`,1.64],[0,6.4,-22,.12,.12,1,.67,.33,`salong`,`O`,1.61],[-7.6,6.2,-20,.12,.12,1,.67,.33,`salong`,`O`,.7],[7.6,6.2,-20,.12,.12,1,.67,.33,`salong`,`O`,.7],[-11.04,2.1,-25.6,.12,.12,1,.5,.18,`salong`,`O`,.69],[-11.04,2.1,-21.8,.12,.12,1,.5,.18,`salong`,`O`,.69],[-11.04,2.1,-18,.12,.12,1,.5,.18,`salong`,`O`,.69],[11.04,2.1,-25.6,.12,.12,1,.5,.18,`salong`,`O`,.69],[11.04,2.1,-21.8,.12,.12,1,.5,.18,`salong`,`O`,.69],[11.04,2.1,-18,.12,.12,1,.5,.18,`salong`,`O`,.69],[-5.4,7.1,-27.2,.12,.12,.12,.29,1,`salong`,`S`,3],[5.4,7.1,-27.2,.12,.12,1,.4,.09,`salong`,`S`,3],[0,7.1,-27.2,.12,.12,1,.89,.73,`salong`,`S`,3],[-14,4.02,-26.5,.12,.12,1,.89,.74,`vgang`,`S`,1.82],[-14,4.02,-23.5,.12,.12,1,.89,.74,`vgang`,`S`,1.82],[-14,3.8,-17.5,.12,.12,1,.89,.74,`vgang`,`S`,1.82],[21.4,2.9,-5.6,.12,.12,.03,.2,1,`spelh`,`O`,1.1],[21.4,2.9,.4,.12,.12,1,.04,.02,`spelh`,`O`,1.1],[21.4,2.9,5.6,.12,.12,.03,.2,1,`spelh`,`O`,1.1],[21.4,2.9,11.4,.12,.12,.55,.05,1,`spelh`,`O`,1.1],[28.6,2.9,6,.12,.12,.03,1,.79,`spelh`,`O`,1.1],[28.6,2.9,11.6,.12,.12,1,.04,.02,`spelh`,`O`,1.1],[28.4,2.9,-5.6,.12,.12,.55,.05,1,`spelh`,`O`,1.1],[25.5,1.45,-4.4,.12,.12,.16,.59,1,`spelh`,`O`,.71],[25.5,1.45,-1.7,.12,.12,1,.22,.42,`spelh`,`O`,.71],[25.5,1.45,2.2,.12,.12,.34,1,.46,`spelh`,`O`,.71],[25.5,1.45,4.9,.12,.12,1,.55,.15,`spelh`,`O`,.71],[29.6,1.45,-2.4,.12,.12,.34,.4,1,`spelh`,`O`,.71],[29.6,1.45,.4,.12,.12,1,.29,.2,`spelh`,`O`,.71],[21.3,1.45,12.6,.12,.12,.2,.67,1,`spelh`,`O`,.71],[28.4,1.45,12.6,.12,.12,1,.25,.53,`spelh`,`O`,.71],[24.8,1.45,-6.2,.12,.12,1,.67,.29,`spelh`,`O`,.71],[32.67,1.64,5.75,.12,.12,1,.76,.5,`kafe`,`S`,1.1],[39.33,1.64,5.75,.12,.12,1,.76,.5,`kafe`,`S`,1.1],[32.67,1.64,11.25,.12,.12,1,.76,.5,`kafe`,`S`,1.1],[36,1.64,11.25,.12,.12,1,.76,.5,`kafe`,`S`,1.1],[-36,2.95,-6,.12,.12,.03,.2,1,`speg`,`O`,1.07],[-32,2.95,-6.4,.12,.12,1,.04,.02,`speg`,`O`,1.07],[-27.4,2.95,-6,.12,.12,.03,.2,1,`speg`,`O`,1.07],[-36.4,2.95,-1,.12,.12,1,.04,.02,`speg`,`O`,1.07],[-31,2.95,.2,.12,.12,.55,.05,1,`speg`,`O`,1.07],[-26.6,2.95,-1,.12,.12,1,.04,.02,`speg`,`O`,1.07],[-36,2.95,5.6,.12,.12,.03,.2,1,`speg`,`O`,1.07],[-31,2.95,5.4,.12,.12,1,.04,.02,`speg`,`O`,1.07],[-26.6,2.95,5.2,.12,.12,.03,.2,1,`speg`,`O`,1.07],[-36.4,3.6,3,.12,.12,1,.88,.73,`speg`,`S`,1.48],[-34.6,3.6,-6.8,.12,.12,1,.88,.73,`speg`,`S`,1.48],[-26.6,3.6,6.6,.12,.12,1,.88,.73,`speg`,`S`,1.48],[-21.4,2.9,-4.6,.12,.12,.03,.2,1,`spin`,`O`,.92],[-21.4,2.9,0,.12,.12,.55,.05,1,`spin`,`O`,.92],[-21.4,2.9,4.6,.12,.12,.03,.2,1,`spin`,`O`,.92],[-14.17,7.46,-14.5,.12,.12,1,.89,.74,`vloge`,`S`,1.52],[-6.83,7.46,-14.5,.12,.12,1,.89,.74,`vloge`,`S`,1.52],[-14.17,7.46,-11.5,.12,.12,1,.89,.74,`vloge`,`S`,1.52],[-6.83,7.46,-11.5,.12,.12,1,.89,.74,`vloge`,`S`,1.52],[10.5,7.46,-14.5,.12,.12,1,.89,.74,`ologe`,`S`,1.52],[14.17,7.46,-14.5,.12,.12,1,.89,.74,`ologe`,`S`,1.52],[6.83,7.46,-11.5,.12,.12,1,.89,.74,`ologe`,`S`,1.52],[10.5,7.46,-11.5,.12,.12,1,.89,.74,`ologe`,`S`,1.52],[-14,7.57,-26.5,.12,.12,1,.89,.74,`vgall`,`S`,1.45],[-14,7.57,-20.5,.12,.12,1,.89,.74,`vgall`,`S`,1.45],[-14,7.57,-17.5,.12,.12,1,.89,.74,`vgall`,`S`,1.45],[14,7.57,-25.9,.12,.12,1,.89,.74,`ogall`,`S`,1.45],[-10.25,2.05,23.4,.12,.12,1,.76,.47,`gatan`,`O`,1],[-8.3,2.7,23.4,.12,.12,1,.35,.06,`gatan`,`O`,.67],[-10.25,2.05,17.6,.12,.12,1,.76,.47,`gatan`,`O`,1],[-8.3,2.7,17.6,.12,.12,.03,.2,1,`gatan`,`O`,.67],[-10.25,2.05,4,.12,.12,1,.76,.47,`gatan`,`O`,1],[-8.3,2.7,4,.12,.12,1,.04,.02,`gatan`,`O`,.67],[-10.25,2.05,-2.2,.12,.12,1,.76,.47,`gatan`,`O`,1],[-8.3,2.7,-2.2,.12,.12,1,.35,.06,`gatan`,`O`,.67],[12.45,2.05,23.4,.12,.12,1,.76,.47,`gatan`,`O`,1],[10.5,2.7,23.4,.12,.12,1,.04,.02,`gatan`,`O`,.67],[12.45,2.05,17.6,.12,.12,1,.76,.47,`gatan`,`O`,1],[10.5,2.7,17.6,.12,.12,1,.35,.06,`gatan`,`O`,.67],[12.45,2.05,4,.12,.12,1,.76,.47,`gatan`,`O`,1],[10.5,2.7,4,.12,.12,.03,.2,1,`gatan`,`O`,.67],[12.45,2.05,-2.2,.12,.12,1,.76,.47,`gatan`,`O`,1],[10.5,2.7,-2.2,.12,.12,1,.04,.02,`gatan`,`O`,.67],[-27.2,1.85,27,.12,.12,1,.76,.47,`hjulet`,`O`,.67],[2.3,1,-.8,.12,.12,1,.53,.17,`gatan`,`O`,.99],[-7.2,3.62,20.6,.12,.12,1,.62,.29,`gatan`,`O`,1.14],[9.4,3.62,20.6,.12,.12,1,.62,.29,`gatan`,`O`,1.14],[-7.2,3.62,.8,.12,.12,1,.62,.29,`gatan`,`O`,1.14],[9.4,3.62,.8,.12,.12,1,.62,.29,`gatan`,`O`,1.14],[-2.6,3.62,28.8,.12,.12,1,.62,.29,`gatan`,`O`,1.14],[-22,3.62,18,.12,.12,1,.62,.29,`hjulet`,`O`,1.14],[-23.6,3.62,26,.12,.12,1,.62,.29,`hjulet`,`O`,1.14],[-17.6,3.62,-11.4,.12,.12,1,.62,.29,`bakom`,`O`,1.14],[17.6,3.62,-12.4,.12,.12,1,.62,.29,`serv`,`O`,1.14],[30.6,3.62,-11,.12,.12,1,.62,.29,`serv`,`O`,1.14],[43.6,3.62,-18,.12,.12,1,.62,.29,`serv`,`O`,1.14],[21,3.62,-24.4,.12,.12,1,.62,.29,`serv`,`O`,1.14],[39.8,3.62,17,.12,.12,1,.62,.29,`banan`,`O`,1.14],[-28,3.62,-30.6,.12,.12,1,.62,.29,`bakom`,`O`,1.14],[-44,3.62,18,.12,.12,1,.62,.29,`hjulet`,`O`,1.14],[-14,3.62,38,.12,.12,1,.62,.29,`utan`,`O`,1.14],[14,3.62,38,.12,.12,1,.62,.29,`utan`,`O`,1.14],[36,3.62,38.4,.12,.12,1,.62,.29,`utan`,`O`,1.14],[-60,7,53.4,.12,.12,1,.58,.23,`ute`,`S`,2.12],[-26,7,53.4,.12,.12,1,.58,.23,`ute`,`S`,2.12],[10,7,53.4,.12,.12,1,.58,.23,`ute`,`S`,2.12],[46,7,53.4,.12,.12,1,.58,.23,`ute`,`S`,2.12],[82,7,53.4,.12,.12,1,.58,.23,`ute`,`S`,2.12],[1,5,20.4,.12,.12,1,.47,.17,`ute`,`O`,.79],[1,5,.6,.12,.12,1,.47,.17,`ute`,`O`,.79],[-7.2,3.6,10.6,.12,.12,1,.47,.17,`gatan`,`O`,.79],[9.4,3.6,10.6,.12,.12,1,.47,.17,`gatan`,`O`,.79],[.6,3.9,26.6,.12,.12,1,.47,.17,`gatan`,`O`,.79],[-1,4.1,-4.4,.12,.12,1,.47,.17,`gatan`,`O`,.79],[-6.6,8.6,13,.12,.12,.25,.4,1,`ute`,`O`,.76],[9,8.6,13,.12,.12,.25,.4,1,`ute`,`O`,.76],[0,8.6,25,.12,.12,.25,.4,1,`ute`,`O`,.76],[0,8.6,-4,.12,.12,.25,.4,1,`ute`,`O`,.76],[-28,8.6,14,.12,.12,.25,.4,1,`ute`,`O`,.76],[-36,8.6,27,.12,.12,.25,.4,1,`ute`,`O`,.76],[-28,8.6,-24,.12,.12,.25,.4,1,`ute`,`O`,.76],[-42,8.6,-24,.12,.12,.25,.4,1,`ute`,`O`,.76],[28,8.6,-18,.12,.12,.25,.4,1,`ute`,`O`,.76],[42,8.6,-20,.12,.12,.25,.4,1,`ute`,`O`,.76],[30,8.6,24,.12,.12,.25,.4,1,`ute`,`O`,.76],[44,8.6,6,.12,.12,.25,.4,1,`ute`,`O`,.76],[0,8.6,42,.12,.12,.25,.4,1,`ute`,`O`,.76],[-34,8.6,42,.12,.12,.25,.4,1,`ute`,`O`,.76],[34,8.6,42,.12,.12,.25,.4,1,`ute`,`O`,.76],[0,8.6,-42,.12,.12,.25,.4,1,`ute`,`O`,.76],[30,8.6,-42,.12,.12,.25,.4,1,`ute`,`O`,.76],[27,9.6,8,.12,.12,.25,.4,1,`ute`,`O`,.76],[36,9.6,9,.12,.12,.25,.4,1,`ute`,`O`,.76],[-30.6,18,22,.12,.12,1,.04,.02,`ute`,`O`,1.58],[-30.6,8.42,27.56,.12,.12,.03,.2,1,`ute`,`O`,1.58],[-30.6,8.41,16.45,.12,.12,1,.35,.06,`ute`,`O`,1.58],[-29.4,3.4,22,.12,.12,.03,.2,1,`hjulet`,`O`,1.1],[-29.6,.5,15.4,.12,.12,.03,.2,1,`hjulet`,`S`,3],[-29.6,.5,28.6,.12,.12,1,.04,.02,`hjulet`,`S`,3],[24.6,.4,23,.12,.12,1,.04,.02,`banan`,`S`,2.65],[31,.4,27.4,.12,.12,.03,.2,1,`banan`,`S`,2.83],[39.4,.4,28.6,.12,.12,.55,.05,1,`banan`,`S`,3],[24.4,.4,30,.12,.12,1,.35,.06,`banan`,`S`,2.45],[1,3.05,13.4,.12,.12,1,.76,.47,`gatan`,`O`,.74],[3.6,3.05,11.9,.12,.12,1,.76,.47,`gatan`,`O`,.74],[3.6,3.05,8.9,.12,.12,1,.76,.47,`gatan`,`O`,.74],[1,3.05,7.4,.12,.12,1,.76,.47,`gatan`,`O`,.74],[-1.6,3.05,8.9,.12,.12,1,.76,.47,`gatan`,`O`,.74],[-1.6,3.05,11.9,.12,.12,1,.76,.47,`gatan`,`O`,.74],[4.82,3.1,14.22,.12,.12,1,.35,.06,`gatan`,`O`,.71],[4.82,3.1,6.58,.12,.12,1,.35,.06,`gatan`,`O`,.71],[-2.82,3.1,6.58,.12,.12,1,.35,.06,`gatan`,`O`,.71],[-2.82,3.1,14.22,.12,.12,1,.35,.06,`gatan`,`O`,.71],[43,10.3,26,.12,.12,1,.04,.02,`ute`,`O`,.87],[34.08,10.02,33.95,.12,.12,.03,.2,1,`ute`,`O`,.87],[22.42,10.51,28.78,.12,.12,1,.35,.06,`ute`,`O`,.87],[27.1,10.68,20.69,.12,.12,1,.04,.02,`ute`,`O`,.87],[37.19,6.76,22.41,.12,.12,.03,.2,1,`ute`,`O`,.87],[37.54,5.01,29.24,.12,.12,1,.35,.06,`ute`,`O`,.87],[27.71,5.45,31.5,.12,.12,1,.04,.02,`ute`,`O`,.87],[22.22,4.32,23.77,.12,.12,.03,.2,1,`banan`,`O`,.87],[33.22,6.39,17.97,.12,.12,1,.35,.06,`ute`,`O`,.87],[-9.6,5.2,-9,.12,.12,1,.04,.02,`ute`,`S`,1.58],[9.6,5.2,-9,.12,.12,.03,.2,1,`ute`,`S`,1.58],[-4.4,4.9,32.4,.12,.12,.03,1,.79,`ute`,`S`,1.58],[4.4,4.9,32.4,.12,.12,.55,.05,1,`ute`,`S`,1.58],[-6,2.92,-8.7,.12,.12,1,.76,.47,`gatan`,`S`,1.58],[-3,2.92,-8.7,.12,.12,1,.76,.47,`gatan`,`S`,1.58],[0,2.92,-8.7,.12,.12,1,.76,.47,`gatan`,`S`,1.58],[3,2.92,-8.7,.12,.12,1,.76,.47,`gatan`,`S`,1.58],[6,2.92,-8.7,.12,.12,1,.76,.47,`gatan`,`S`,1.58],[-14.4,.25,-9.1,.12,.12,1,.35,.06,`gatan`,`S`,2],[-11,.25,-9.1,.12,.12,1,.35,.06,`gatan`,`S`,2],[11,.25,-9.1,.12,.12,1,.35,.06,`gatan`,`S`,2],[14.4,.25,-9.1,.12,.12,1,.35,.06,`gatan`,`S`,2],[-5.6,5,-8.2,.12,.12,1,.76,.47,`ute`,`S`,2],[0,5,-8.2,.12,.12,1,.76,.47,`ute`,`S`,2],[5.6,5,-8.2,.12,.12,1,.76,.47,`ute`,`S`,2],[17.6,3,-2.6,.12,.12,.03,.2,1,`gatan`,`O`,.92],[17.6,3,2.6,.12,.12,1,.04,.02,`gatan`,`O`,.92],[17.6,3,7.8,.12,.12,.03,.2,1,`gatan`,`O`,.92],[17.6,3,12.4,.12,.12,1,.04,.02,`gatan`,`O`,.92],[-17.6,2.9,-4.6,.12,.12,.55,.05,1,`hjulet`,`O`,.92],[-17.6,2.9,0,.12,.12,.03,.2,1,`hjulet`,`O`,.92],[-17.6,2.9,4.6,.12,.12,.55,.05,1,`hjulet`,`O`,.92],[-8.6,2.3,36.9,.12,.12,1,.76,.47,`utan`,`O`,.84],[-6.88,2.6,29.2,.12,.12,1,.76,.47,`gatan`,`O`,.67],[8.6,2.3,36.9,.12,.12,1,.76,.47,`utan`,`O`,.84],[6.88,2.6,29.2,.12,.12,1,.76,.47,`gatan`,`O`,.67],[0,3.62,33,.12,.12,1,.76,.47,`port`,`S`,1.73],[26.6,3.7,-26.4,.12,.12,.79,.89,1,`serv`,`S`,2.12],[36.4,2.8,-26.4,.12,.12,.79,.89,1,`serv`,`S`,1.73],[16.9,2.38,-28,.12,.12,.79,.89,1,`serv`,`S`,1.52],[35,2.38,-8.7,.12,.12,.79,.89,1,`serv`,`S`,1.52],[41.8,2.38,-6.4,.12,.12,.79,.89,1,`banan`,`S`,1.52],[-13,2.38,-36.8,.12,.12,.79,.89,1,`bakom`,`S`,1.34],[-16.8,2.38,-13,.12,.12,.79,.89,1,`bakom`,`S`,1.34],[25,6.75,.24,.12,.12,.79,.89,1,`atak`,`S`,1.3],[34.2,6.75,3.24,.12,.12,.79,.89,1,`atak`,`S`,1.3]],kagla:.7,glans:3,dis:[.17,.17,.21,.007],fyll:.9,kant:.45,utan:[`port`],klader:1.7,flimmer:[[14.1,2.8,-26.1,2],[33.3,2.8,-6.3,2],[27.5,3.4,-29.5],[-13,3.7,-30,2],[6.7,3.7,-34.5],[-4,7.3,-34.6,2],[26.7,7.2,-2.1],[39.3,7.2,-6.3,2],[10.5,2.8,33.3,2]],farg:{vin:.4,klar:1.22,varm:[1.05,1,.95],skugga:[.008,.008,.02]},yta:{"yta:g_gatsten":{strav:.6,blot:.9},"yta:g_postbetong":{strav:.7,blot:.35},"yta:g_scen":{strav:.6}}},klart:`Alla tre är ute`,person:`Personal`,fram:[`yta:parktraljus`,`yta:banstal`,`yta:v_trapp`],speglar:{yta:`tex:parkspegel`,rum:[`speg`,`spin`],bitar:[[-26,2,-26,8],[-26,-2,-26,0],[-28,6,-28,4],[-30,6,-28,6],[-30,4,-30,0],[-28,0,-28,-4],[-30,0,-28,0],[-30,-2,-30,-6],[-32,2,-30,2],[-34,6,-34,0],[-32,0,-32,-4],[-34,-4,-32,-4],[-32,-6,-30,-6],[-36,0,-36,-4],[-36,0,-34,0],[-36,-6,-34,-6]]},syns:1,ute:[1,3,12],expinne:1.5,exp:{ute:3.6,foaje:8.5,loft:14,salong:6,speg:4.4},dis:[.03,.033,.044],ljud:{ute:[`vind`,.3],inne:[`inne`,.24],platser:[[`tivolimusik`,9,3,4,.5,5]],steg:[`betong`,`sno`,`sten`,`tra`,`matta`,`galler`],extra:[`larmsignal`,`lampbrum`],musik:[[`lugn`,72],[`strid`,48]]},bilder:[{namn:`Lyktholmen`,fov:[48,42],vag:[[34,27,74],[27.3,24.7,70],[20.7,22.3,66]],mot:[[-4,4,2],[-3.7,4,2],[-3.3,4,2]],text:[`Objektet är Lyktholmen, en nöjespark som är stängd för natten.`,`Strömmen är på och lamporna lyser.`]},{namn:`Tivoligatan`,fov:[56,50],vag:[[-13,11,30],[-11.5,10,26],[-10,9,22]],mot:[[3,1.5,0],[3,1.5,-1],[3,1.5,-2]],text:[`Tio man med automatkarbiner är observerade. De har fler i närheten.`,`De flesta går på Tivoligatan, i spelhallen och på serviceplatsen.`]},{namn:`Patrullen`,fov:[46,34],folj:`vakt`,vem:[3,4,5],sikt:{hojd:3.4,nara:5,langt:11},vag:[[-4,7.5,28],[-2,7,25],[0,6.5,22]],mot:[[2,1.4,4]],text:[`De går sina rundor bland stånden.`,`Ljuset från lamporna gör att de ser dig på håll.`]},{namn:`Teatern`,fov:[52,46],vag:[[-22,13,22],[-17,11.5,17],[-12,10,12]],mot:[[0,5,-13],[0,5,-13],[0,5,-13]],text:[`Teatern ligger i norr, spelhallen i öster och spegelhuset i väster.`,`Alla tre är öppna.`]},{namn:`Klädlogen`,fov:[80,72],vag:[[10.6,2.2,-28.6],[10.9,2.17,-28.7],[11.2,2.15,-28.8]],mot:[[13.6,.9,-34],[13.6,.9,-34],[13.6,.9,-34]],text:[`Tre ur personalen är kvar, på olika håll i parken.`,`Var de sitter är okänt.`]},{namn:`Uppgift`,fov:[44,50],vag:[[-3,7,56],[-4,9,60],[-5,12,66]],mot:[[0,3,33],[0,3,28],[0,3,22]],text:[`Få ut alla tre levande.`,`Du går in ensam. Insatsen börjar på ditt klartecken.`]}]},xx=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),Sx={},Cx={},wx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Tx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return wx(Sx,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?Cx[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:xx,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete Cx[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(Cx[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ex=[gx,_x,vx,yx,bx],e5={skargarden:()=>Tx(()=>import(`./skargarden-uFJjPXBi.js`),[],import.meta.url),tunnelbanan:()=>Tx(()=>import(`./tunnelbanan-BKgYws1B.js`),[],import.meta.url),nattmatchen:()=>Tx(()=>import(`./nattmatchen-DaDch02y.js`),[],import.meta.url),parken:()=>Tx(()=>import(`./parken-Dfzzt-oF.js`),[],import.meta.url)},t5=async e=>e.karta?(await e5[e.karta]()).default:(await Tx(async()=>{let{default:e}=await Promise.resolve().then(()=>Sy);return{default:e}},void 0,import.meta.url)).default,Q=e=>document.getElementById(e),n5={las:(e,t)=>{try{return localStorage.getItem(`ssg-`+e)??t}catch{return t}},satt:(e,t)=>{try{localStorage.setItem(`ssg-`+e,t)}catch{}}},r5=e=>window.PAKET?.url(`./`+e)??new URL(`./`+e,document.baseURI).href,i5=e=>{let t=Math.floor(e/60);return t?`${t} min ${e%60} s`:`${e} s`},a5=e=>e?.strid&&gb[n5.las(`niva`,`normal`)]?n5.las(`niva`,`normal`):`normal`,o5=e=>`tid-`+e.id+(e.strid?`-`+a5(e):``),s5=e=>{Q(`kort`).className=e,Q(`kort`).hidden=!1,Q(`hud`).hidden=!0},c5=()=>{s5(`valj`),document.title=`SSG: Klartecken`,Q(`kort`).style.removeProperty(`--bild`)},l5=e=>{s5(`fore`+(e.strid?` medstrid`:``)),document.title=`SSG: Klartecken. ${e.namn}`,Q(`kort`).style.setProperty(`--bild`,`url("${r5(`b/s/${e.id}.webp`)}")`),Q(`rubrik`).textContent=e.namn,Q(`text`).textContent=e.uppgift,Q(`knappar`).hidden=Q(`val`).hidden=!1,Q(`om`).hidden=!0,Q(`byt`).hidden=!1,d5(0),Q(`ga`).disabled=!0,Q(`lage`).textContent=`Laddar banan`},u5=0,d5=(e,t)=>{let n=Q(`matare`);if(e===0&&(u5=0),t)u5=e,Q(`lage`).textContent=`Förbereder banan`;else if(e<u5)return;n.style.transition=t?`transform ${t}s cubic-bezier(.15,.55,.3,1)`:``,n.style.transform=`scaleX(${Math.min(1,e)})`},f5=()=>{Q(`ga`).disabled=!1,Q(`lage`).textContent=`Visa lägesbilden`,Q(`ga`).focus({preventScroll:!0})},p5=e=>{s5(`fel`),Q(`rubrik`).textContent=`Det gick inte att starta`,Q(`text`).textContent=e},m5=new URLSearchParams(location.search),h5=Q(`bild`);window.PAKET&&vf.setURLModifier(window.PAKET.url);var g5=(e,t)=>{throw p5(e),t??Error(e)};`DecompressionStream`in window||g5(`Webbläsaren är för gammal för spelet. Uppdatera den eller prova en annan.`),matchMedia(`(any-pointer: fine)`).matches||g5(`Spelet behöver mus och tangentbord. Öppna sidan på en dator.`);var _5;try{_5=new x0({canvas:h5,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1})}catch(e){g5(`Webbläsaren kan inte visa 3D-grafik. Prova en annan webbläsare eller slå på grafikacceleration.`,e)}_5.autoClear=!1,_5.info.autoReset=!1;var v5=new cp(62,1,.03,420),y5=new tv(_5,n5.las(`steg`,0)-1),b5=new c3,x5=new u3,S5=new E4,$=new sx({kam:v5,efter:y5,ljud:b5,hud:x5}),C5=new px($),w5=new hx($,v5);y5.bytt=e=>n5.satt(`steg`,e);{let e=_5.getContext(),t=String(e.getParameter(e.getExtension(`WEBGL_debug_renderer_info`)?.UNMASKED_RENDERER_WEBGL??e.RENDERER));/swiftshader|llvmpipe|softpipe|basic render/i.test(t)&&(Q(`varning`).hidden=!1)}var T5=()=>{y5.storlek(innerWidth,innerHeight),v5.aspect=innerWidth/innerHeight,v5.updateProjectionMatrix()};addEventListener(`resize`,T5),T5();var E5=!1,e7=0,t7=0,n7=`val`,r7=null,i7=null,a7=[0,0],o7=e=>{n7===`fore`&&d5(a7[0]*.75+a7[1]*.25,e)},s7=()=>(t7=+(m5.get(`fro`)??1+Math.floor(Math.random()*9999)),m5.delete(`fro`),t7),c7=0,l7=Promise.all([S5.ladda(()=>{a7[1]=Math.min(1,++c7/28),o7()}),b5.ladda()]);l7.catch(()=>{}),b5.laddaMusik().catch(()=>{});async function u7(e){let t=i7={};if(n7=`fore`,$.niva_=a5(e),l5(e),function(e,t){let n=Q(`nivaval`);n.hidden=!e.strid,e.strid&&n.replaceChildren(...Object.entries(gb).map(([r,i])=>{let a=document.createElement(`button`);return a.type=`button`,a.textContent=i.namn,a.setAttribute(`role`,`radio`),a.setAttribute(`aria-checked`,String(r===a5(e))),a.onclick=()=>{n5.satt(`niva`,r);for(let e of n.children)e.setAttribute(`aria-checked`,String(e===a));t(r)},a}))}(e,t=>{$.niva_=t,r7===e&&$.v&&!E5&&($.nytt(t7),n7===`fore`&&$.klar())}),s7(),r7===e&&$.v)return $.nytt(t7),f5();let n=performance.now();a7[0]=0,o7(),$.v&&=($.v.slapp(),null),r7=null;try{await new Promise(e=>setTimeout(e,40));let n=e.karta?new v4(_5,e):new t2(_5,e),[r]=await Promise.all([t5(e),n.ladda((e,n)=>{i7===t&&(a7[0]=Math.min(1,e),o7(n))}),l7,b5.bana(e.ljud)]);if(b5.banmusik(e.ljud.musik).catch(()=>{}),i7!==t)return n.slapp();$.bana(e,r,n,S5,t7),r7=e}catch(e){g5(`Något gick inte att ladda. Ladda om sidan.`,e)}d7.v=$.v,d7.drive(2);{let t=$.m.start;d7.vy([t[0],$.m.spelare.p.y+1.6,t[1]],[e.mot?.[0]??0,$.m.spelare.p.y+1.4,e.mot?.[1]??0]),e.karta||d7.vy([0,2,2.4],[0,1.6,-4]),$.m.film=!1,$.klar(),d7.drive(1)}d7.laddtid=performance.now()-n,n7===`fore`&&f5()}var d7=window.S={gen:C5,valj:e=>u7(Ex.find(t=>t.id===e)),kort:e=>g7(e),r:_5,kam:v5,ef:y5,spel:$,fo:S5,ljud:b5,laddtid:0,drive(e=1,t=1/60){for(let n=0;n<e;n++)$.stega(t);$.rita(_5)},state:()=>({lage:$.m.lage,p:$.m.spelare.p,halsa:$.m.spelare.halsa,mag:$.m.spelare.mag,vakter:$.m.vakter.map(e=>[e.lage,+e.p.x.toFixed(1),+e.p.z.toFixed(1),e.halsa]),tekniker:$.m.tekniker.map(e=>e.trygg)}),teleport(e,t,n=0,r=0,i=99){let a=$.m.spelare;a.p.x=e,a.p.z=t,a.p.y=$.m.bana.hojd(e,t,i),a.gir=n,a.tipp=r,$.og.y=null,$.og.forra=null},vy(e,t,n=62){$.film(1/60,e,t,n,!0),$.m.film=!1,$.rita(_5)},film(e,t){for(C5.igang||(Q(`kort`).hidden=!0,C5.borja()),C5.l.i=e,C5.l.t=0,C5.ny();C5.l.t<t;)C5.stega(1/60);$.rita(_5)}},f7=(e,t,n,r)=>{let i=Q(e);i.value=n5.las(t,n),r(+i.value),i.oninput=()=>{r(+i.value),n5.satt(t,i.value)}};f7(`kanslighet`,`mus`,1,e=>w5.kans=e),f7(`volym`,`ljud`,.9,e=>b5.satt(e)),f7(`musik`,`musik`,.7,e=>b5.sattMusik(e));var p7=async()=>{try{await h5.requestPointerLock({unadjustedMovement:!0})}catch{try{await h5.requestPointerLock()}catch{}}},m7=1,h7=.28,g7=e=>{E5=!1,w5.slapp(!1),function(e,t,n){let r=n.spelare,i=Math.max(1,Math.round(n.tid));s5(`paus`+(e===`klart`?` klart`:``)+(t.strid?` medstrid`:``)),Q(`nivaval`).hidden=!t.strid||e===`paus`,Q(`rubrik`).textContent=e===`klart`?t.klart:e===`fallen`?n.pakord?`Du stod på spåret när tåget kom`:`Du blev träffad`:`Paus`;let a=``;if(e===`klart`){let e=+n5.las(o5(t),0);(!e||i<e)&&(n5.satt(o5(t),i),e&&(a=` Det är din bästa tid hittills.`))}Q(`text`).textContent=e===`paus`?`Uppdraget väntar där du var.`:e===`klart`?`Det tog ${i5(i)}.${a} Du sköt ${r.skott} skott och träffade med ${r.prickar}. Nästa gång står vakterna på andra ställen.`:`Vakterna står kvar på samma platser när du försöker igen.`,Q(`lage`).textContent=e===`paus`?`Fortsätt`:e===`klart`?`Spela igen`:`Försök igen`,Q(`ga`).disabled=!1,Q(`om`).hidden=Q(`knappar`).hidden=e!==`paus`,Q(`val`).hidden=!1,Q(`byt`).hidden=!1,Q(`hela`).hidden=e!==`klart`}(e,$.def,$.m),n7=e,document.pointerLockElement&&document.exitPointerLock(),b5.tyst(!0),b5.stamning(null,1.5),b5.musik(m7)},_7=()=>{Q(`kort`).hidden=!0,b5.musik(m7),C5.borja(),e7=0,Q(`klartecken`).focus({preventScroll:!0})},v7=async(e,t)=>{await p7(),b5.musik($.def.ljud.musik?0:h7,4),e||n7===`fallen`?$.nytt(t7):n7===`klart`&&$.nytt(s7()),Q(`kort`).hidden=!0,Q(`hud`).hidden=!1,w5.slapp(!0),E5=!0,$.strid&&($.strid.ton=null),e7=0,n7=`insats`,t&&x5.text(t,3)},y7=()=>{C5.igang&&(C5.slut(),v7(!0,`Ledningen: Uppfattat. Gå in.`))};Q(`klartecken`).onclick=y7,addEventListener(`keydown`,e=>{C5.igang&&(e.code===`Space`||e.code===`Enter`)&&(e.preventDefault(),e.repeat||y7())});var b7=()=>{i7=null,n7=`val`,function(e){Q(`banorna`).replaceChildren(...Ex.map(t=>{let n=document.createElement(`button`);n.type=`button`,n.className=`bana`,n.dataset.bana=t.id;let r=new Image(640,960);r.alt=``,r.src=r5(`b/u/${t.id}.webp`);let i=(e,t,n=``)=>{let r=document.createElement(e);return r.textContent=t,n&&(r.className=n),r},a=+n5.las(o5(t),0);return n.append(r,i(`small`,t.storlek),i(`strong`,t.namn),...t.rader.map(e=>i(`span`,e)),i(`em`,a?`Bästa tid `+i5(a)+(t.strid?` på `+gb[a5(t)].namn.toLowerCase():``):``)),n.onclick=()=>e(t),n}))}(x7),c5()},x7=e=>{b5.borja(),b5.musik(m7),u7(e)};Q(`ga`).onclick=()=>{b5.borja(),n7===`fore`?_7():v7(!1)},Q(`om`).onclick=()=>{b5.borja(),v7(!0)},Q(`byt`).onclick=b7,document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&E5&&g7($.m.lage===`pagar`?`paus`:$.m.lage)}),b7();{let e=Ex.find(e=>e.id===m5.get(`bana`));e&&u7(e)}var S7=[],C7=e=>{requestAnimationFrame(C7);let t=e7?e-e7:16.7;if(e7=e,C5.igang)y5.matt(t),C5.stega(Math.min(.05,t/1e3)),$.rita(_5);else if(!E5)e7=0;else if(y5.matt(t),$.stega(Math.min(.05,t/1e3)),$.rita(_5),$.slutt>($.m.lage===`klart`?4.2:2.4)&&g7($.m.lage),S7.push(t),S7.length===60){let e=[...S7].sort((e,t)=>e-t);Q(`matning`).hidden||(Q(`matning`).textContent=`${Math.round(1e3/e[30])} bilder/s, ${y5.punkter.join(`×`)}`),d7.fps=1e3/e[30],d7.trog=e[57],S7.length=0}};requestAnimationFrame(C7);
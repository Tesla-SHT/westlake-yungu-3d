(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nu=0,Yc=1,iu=2;var Kc=1,su=2,Gn=3,In=0,Pt=1,vt=2,ai=0,Ui=1,Ki=2,Zc=3,Jc=4,ru=5,yi=100,ou=101,au=102,cu=103,lu=104,hu=200,uu=201,fu=202,du=203,So=204,wo=205,pu=206,mu=207,gu=208,xu=209,_u=210,vu=211,yu=212,Mu=213,bu=214,Jo=0,$o=1,jo=2,Ni=3,Qo=4,ea=5,ta=6,na=7,ia=0,Su=1,wu=2,ci=0,Tu=1,Eu=2,Au=3,Ru=4,Cu=5,Iu=6,Pu=7,zc="attached",Lu="detached",$c=300,Zi=301,Ji=302,sa=303,ra=304,Br=306,gn=1e3,mn=1001,bs=1002,zt=1003,oa=1004;var $i=1005;var bt=1006,Ns=1007;var Ln=1008;var Dn=1009,jc=1010,Qc=1011,Fs=1012,aa=1013,yn=1014,Mn=1015,Os=1016,ca=1017,la=1018,Bs=1020,el=35902,tl=35899,nl=1021,il=1022,Gt=1023,Ss=1026,zs=1027,ks=1028,ha=1029,sl=1030,ua=1031;var fa=1033,zr=33776,kr=33777,Hr=33778,Vr=33779,da=35840,pa=35841,ma=35842,ga=35843,xa=36196,_a=37492,va=37496,ya=37808,Ma=37809,ba=37810,Sa=37811,wa=37812,Ta=37813,Ea=37814,Aa=37815,Ra=37816,Ca=37817,Ia=37818,Pa=37819,La=37820,Da=37821,Ua=36492,Na=36494,Fa=36495,Oa=36283,Ba=36284,za=36285,ka=36286,Du=2200,Uu=2201,Nu=2202,Fi=2300,Oi=2301,bo=2302,Li=2400,Di=2401,dr=2402,Ha=2500,Fu=2501,rl=0,Gr=1,Hs=2,Ou=3200,Bu=3201;var Va=0,zu=1,li="",$e="srgb",kt="srgb-linear",pr="linear",st="srgb";var Pi=7680;var kc=519,ku=512,Hu=513,Vu=514,Wr=515,Gu=516,Wu=517,Xu=518,qu=519,To=35044;var ol="300 es",Rn=2e3,mr=2001;var Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vh=1234567,lr=Math.PI/180,Bi=180/Math.PI;function Cn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Xe(s,e,t){return Math.max(e,Math.min(t,s))}function al(s,e){return(s%e+e)%e}function Ed(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ad(s,e,t){return s!==e?(t-s)/(e-s):0}function hr(s,e,t){return(1-t)*s+t*e}function Rd(s,e,t,n){return hr(s,e,1-Math.exp(-t*n))}function Cd(s,e=1){return e-Math.abs(al(s,e*2)-e)}function Id(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Pd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ld(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Dd(s,e){return s+Math.random()*(e-s)}function Ud(s){return s*(.5-Math.random())}function Nd(s){s!==void 0&&(vh=s);let e=vh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fd(s){return s*lr}function Od(s){return s*Bi}function Bd(s){return(s&s-1)===0&&s!==0}function zd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function kd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ft={DEG2RAD:lr,RAD2DEG:Bi,generateUUID:Cn,clamp:Xe,euclideanModulo:al,mapLinear:Ed,inverseLerp:Ad,lerp:hr,damp:Rd,pingpong:Cd,smoothstep:Id,smootherstep:Pd,randInt:Ld,randFloat:Dd,randFloatSpread:Ud,seededRandom:Nd,degToRad:Fd,radToDeg:Od,isPowerOfTwo:Bd,ceilPowerOfTwo:zd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Hd,normalize:it,denormalize:An},he=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,p*y);g=Math.sin(g*T)/w,a=Math.sin(a*T)/w}let _=a*y;if(l=l*g+d*_,c=c*g+f*_,u=u*g+m*_,h=h*g+x*_,g===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new I,yh=new Mt,ze=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],v=i[4],_=i[7],w=i[2],T=i[5],E=i[8];return r[0]=o*x+a*y+l*w,r[3]=o*g+a*v+l*T,r[6]=o*p+a*_+l*E,r[1]=c*x+u*y+h*w,r[4]=c*g+u*v+h*T,r[7]=c*p+u*_+h*E,r[2]=d*x+f*y+m*w,r[5]=d*g+f*v+m*T,r[8]=d*p+f*_+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hc.makeScale(e,t)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new ze;function cl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yu(){let s=ws("canvas");return s.style.display="block",s}var Mh={};function Ts(s){s in Mh||(Mh[s]=!0,console.warn(s))}function Ku(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bh=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let s={enabled:!0,workingColorSpace:kt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===st&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?pr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[kt]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:e,whitePoint:n,transfer:st,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}var Ke=Vd();function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var as,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=ws("canvas")),as.width=e.width,as.height=e.height;let i=as.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gd=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(uc(i[o].image)):r.push(uc(i[o]))}else r=uc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function uc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wd=0,fc=new I,Ft=class s extends Bn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=mn,i=mn,r=bt,o=Ln,a=Gt,l=Dn,c=s.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Cn(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case bs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case bs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=$c;Ft.DEFAULT_ANISOTROPY=1;var Ze=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,w=(p+1)/2,T=(u+d)/4,E=(h+x)/4,R=(m+g)/4;return v>_&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=E/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=R/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=E/r,i=R/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ft(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends Ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zi=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),$r.subVectors(this.max,tr),cs.subVectors(e.a,tr),ls.subVectors(e.b,tr),hs.subVectors(e.c,tr),di.subVectors(ls,cs),pi.subVectors(hs,ls),Ai.subVectors(cs,hs);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ai.z,Ai.y,di.z,0,-di.x,pi.z,0,-pi.x,Ai.z,0,-Ai.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ai.y,Ai.x,0];return!dc(t,cs,ls,hs,$r)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,cs,ls,hs,$r))?!1:(jr.crossVectors(di,pi),t=[jr.x,jr.y,jr.z],dc(t,cs,ls,hs,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new I,new I,new I,new I,new I,new I,new I,new I],wn=new I,Jr=new Ot,cs=new I,ls=new I,hs=new I,di=new I,pi=new I,Ai=new I,tr=new I,$r=new I,jr=new I,Ri=new I;function dc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ri.fromArray(s,r);let a=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),u=n.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Xd=new Ot,nr=new I,pc=new I,Kt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(nr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(pc)),this.expandByPoint(nr.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kn=new I,mc=new I,Qr=new I,mi=new I,gc=new I,eo=new I,xc=new I,ki=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){mc.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qr),a=mi.dot(this.direction),l=-mi.dot(Qr),c=mi.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(mc).addScaledVector(Qr,d),f}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,r){gc.subVectors(t,e),eo.subVectors(n,e),xc.crossVectors(gc,eo);let o=this.direction.dot(xc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);let l=a*this.direction.dot(eo.crossVectors(mi,eo));if(l<0)return null;let c=a*this.direction.dot(gc.cross(mi));if(c<0||l+c>o)return null;let u=-a*mi.dot(xc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,m,x,g)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Yd)}lookAt(e,t,n){let i=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),gi.crossVectors(n,cn),gi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),gi.crossVectors(n,cn)),gi.normalize(),to.crossVectors(cn,gi),i[0]=gi.x,i[4]=to.x,i[8]=cn.x,i[1]=gi.y,i[5]=to.y,i[9]=cn.y,i[2]=gi.z,i[6]=to.z,i[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],_=n[11],w=n[15],T=i[0],E=i[4],R=i[8],M=i[12],b=i[1],P=i[5],U=i[9],B=i[13],H=i[2],N=i[6],W=i[10],J=i[14],k=i[3],ee=i[7],ie=i[11],ve=i[15];return r[0]=o*T+a*b+l*H+c*k,r[4]=o*E+a*P+l*N+c*ee,r[8]=o*R+a*U+l*W+c*ie,r[12]=o*M+a*B+l*J+c*ve,r[1]=u*T+h*b+d*H+f*k,r[5]=u*E+h*P+d*N+f*ee,r[9]=u*R+h*U+d*W+f*ie,r[13]=u*M+h*B+d*J+f*ve,r[2]=m*T+x*b+g*H+p*k,r[6]=m*E+x*P+g*N+p*ee,r[10]=m*R+x*U+g*W+p*ie,r[14]=m*M+x*B+g*J+p*ve,r[3]=y*T+v*b+_*H+w*k,r[7]=y*E+v*P+_*N+w*ee,r[11]=y*R+v*U+_*W+w*ie,r[15]=y*M+v*B+_*J+w*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,v=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,_=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,w=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,T=t*y+n*v+i*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=y*E,e[1]=(x*d*r-h*g*r-x*i*f+n*g*f+h*i*p-n*d*p)*E,e[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*p+n*l*p)*E,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*E,e[4]=v*E,e[5]=(u*g*r-m*d*r+m*i*f-t*g*f-u*i*p+t*d*p)*E,e[6]=(m*l*r-o*g*r-m*i*c+t*g*c+o*i*p-t*l*p)*E,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*E,e[8]=_*E,e[9]=(m*h*r-u*x*r-m*n*f+t*x*f+u*n*p-t*h*p)*E,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*E,e[12]=w*E,e[13]=(u*x*i-m*h*i+m*n*d-t*x*d-u*n*g+t*h*g)*E,e[14]=(m*a*i-o*x*i-m*n*l+t*x*l+o*n*g-t*a*g)*E,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,y=l*c,v=l*u,_=l*h,w=n.x,T=n.y,E=n.z;return i[0]=(1-(x+p))*w,i[1]=(f+_)*w,i[2]=(m-v)*w,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+p))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(m+v)*E,i[9]=(g-y)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=us.set(i[0],i[1],i[2]).length(),o=us.set(i[4],i[5],i[6]).length(),a=us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Tn.copy(this);let c=1/r,u=1/o,h=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,t.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Rn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Rn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===mr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Rn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Rn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===mr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},us=new I,Tn=new fe,qd=new I(0,0,0),Yd=new I(1,1,1),gi=new I,to=new I,cn=new I,wh=new fe,Th=new Mt,xn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kd=0,Eh=new I,fs=new Mt,Zn=new fe,no=new I,ir=new I,Zd=new I,Jd=new Mt,Ah=new I(1,0,0),Rh=new I(0,1,0),Ch=new I(0,0,1),Ih={type:"added"},$d={type:"removed"},ds={type:"childadded",child:null},_c={type:"childremoved",child:null},ut=class s extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new xn,n=new Mt,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new ze}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ch,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ir,no,this.up):Zn.lookAt(no,ir,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(Zn),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ih),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ih),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ut.DEFAULT_UP=new I(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new I,Jn=new I,vc=new I,$n=new I,ps=new I,ms=new I,Ph=new I,yc=new I,Mc=new I,bc=new I,Sc=new Ze,wc=new Ze,Tc=new Ze,vi=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){En.subVectors(i,t),Jn.subVectors(n,t),vc.subVectors(e,t);let o=En.dot(En),a=En.dot(Jn),l=En.dot(vc),c=Jn.dot(Jn),u=Jn.dot(vc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Sc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Sc,r.x),o.addScaledVector(wc,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),Jn.subVectors(e,t),En.cross(Jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),En.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ps.subVectors(i,n),ms.subVectors(r,n),yc.subVectors(e,n);let l=ps.dot(yc),c=ms.dot(yc);if(l<=0&&c<=0)return t.copy(n);Mc.subVectors(e,i);let u=ps.dot(Mc),h=ms.dot(Mc);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ps,o);bc.subVectors(e,r);let f=ps.dot(bc),m=ms.dot(bc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ms,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Ph.subVectors(r,i),a=(h-u)/(h-u+(f-m)),t.copy(i).addScaledVector(Ph,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},io={h:0,s:0,l:0};function Ec(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=al(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ec(o,r,e+1/3),this.g=Ec(o,r,e),this.b=Ec(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let n=Zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return Ke.workingToColorSpace(qt.copy(this),e),Math.round(Xe(qt.r*255,0,255))*65536+Math.round(Xe(qt.g*255,0,255))*256+Math.round(Xe(qt.b*255,0,255))}getHexString(e=$e){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=$e){Ke.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==$e?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(io);let n=hr(xi.h,io.h,t),i=hr(xi.s,io.s,t),r=hr(xi.l,io.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new de;de.NAMES=Zu;var jd=0,Qt=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=Ui,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=wo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==wo&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new I,so=new he,Qd=0,Je=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=To,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==To&&(e.usage=this.usage),e}};var xr=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}},ep=0,dn=new fe,Ac=new ut,gs=new I,ln=new Ot,sr=new Ot,Nt=new I,rt=class s extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cl(e)?_r:xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(ln.min,sr.min),ln.expandByPoint(Nt),Nt.addVectors(ln.max,sr.max),ln.expandByPoint(Nt)):(ln.expandByPoint(sr.min),ln.expandByPoint(sr.max))}ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Nt.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(e,c),Nt.add(gs)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;let c=new I,u=new I,h=new I,d=new he,f=new he,m=new he,x=new I,g=new I;function p(R,M,b){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(P),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(P),a[R].add(x),a[M].add(x),a[b].add(x),l[R].add(g),l[M].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){let b=y[R],P=b.start,U=b.count;for(let B=P,H=P+U;B<H;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new I,_=new I,w=new I,T=new I;function E(R){w.fromBufferAttribute(i,R),T.copy(w);let M=a[R];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(T,M);let P=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,M=y.length;R<M;++R){let b=y[R],P=b.start,U=b.count;for(let B=P,H=P+U;B<H;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new Je(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new fe,Ci=new ki,ro=new Kt,Dh=new I,oo=new I,ao=new I,co=new I,Rc=new I,lo=new I,Uh=new I,ho=new I,je=class extends ut{constructor(e=new rt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Rc.fromBufferAttribute(h,e),o?lo.addScaledVector(Rc,u):lo.addScaledVector(Rc.sub(t),u))}t.add(lo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(ro.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(ro,Dh)===null||Ci.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Lh.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,w=v;_<w;_+=3){let T=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);i=uo(this,p,e,n,c,u,h,T,E,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);i=uo(this,o,e,n,c,u,h,y,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,w=v;_<w;_+=3){let T=_,E=_+1,R=_+2;i=uo(this,p,e,n,c,u,h,T,E,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;i=uo(this,o,e,n,c,u,h,y,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function tp(s,e,t,n,i,r,o,a){let l;if(e.side===Pt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===In,a),l===null)return null;ho.copy(a),ho.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:s}}function uo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,oo),s.getVertexPosition(l,ao),s.getVertexPosition(c,co);let u=tp(s,e,t,n,oo,ao,co,Uh);if(u){let h=new I;vi.getBarycoord(Uh,oo,ao,co,h),i&&(u.uv=vi.getInterpolatedAttribute(i,a,l,c,h,new he)),r&&(u.uv1=vi.getInterpolatedAttribute(r,a,l,c,h,new he)),o&&(u.normal=vi.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};vi.getNormal(oo,ao,co,d.normal),u.face=d,u.barycoord=h}return u}var Ht=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function m(x,g,p,y,v,_,w,T,E,R,M){let b=_/E,P=w/R,U=_/2,B=w/2,H=T/2,N=E+1,W=R+1,J=0,k=0,ee=new I;for(let ie=0;ie<W;ie++){let ve=ie*P-B;for(let Fe=0;Fe<N;Fe++){let oe=Fe*b-U;ee[x]=oe*y,ee[g]=ve*v,ee[p]=H,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[p]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Fe/E),h.push(1-ie/R),J+=1}}for(let ie=0;ie<R;ie++)for(let ve=0;ve<E;ve++){let Fe=d+ve+N*ie,oe=d+ve+N*(ie+1),ye=d+(ve+1)+N*(ie+1),Te=d+(ve+1)+N*ie;l.push(Fe,oe,Te),l.push(oe,ye,Te),k+=6}a.addGroup(f,k,M),f+=k,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ji(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(s){let e={};for(let t=0;t<s.length;t++){let n=ji(s[t]);for(let i in n)e[i]=n[i]}return e}function np(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ll(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Ju={clone:ji,merge:Jt},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=np(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new I,Nh=new he,Fh=new he,ht=class extends vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Nh,Fh),t.subVectors(Fh,Nh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xs=-90,_s=1,Co=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ht(xs,_s,e,t);i.layers=this.layers,this.add(i);let r=new ht(xs,_s,e,t);r.layers=this.layers,this.add(r);let o=new ht(xs,_s,e,t);o.layers=this.layers,this.add(o);let a=new ht(xs,_s,e,t);a.layers=this.layers,this.add(a);let l=new ht(xs,_s,e,t);l.layers=this.layers,this.add(l);let c=new ht(xs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},yr=class extends Ft{constructor(e=[],t=Zi,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Io=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new yr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ht(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:ai});r.uniforms.tEquirect.value=t;let o=new je(i,r),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=bt),new Co(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Rt=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},rp={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Mr=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=To,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new I,Cs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Oh=new I,Bh=new Ze,zh=new Ze,op=new I,kh=new fe,fo=new I,Cc=new Kt,Hh=new fe,Ic=new ki,br=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zc,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ot),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(i),e.ray.intersectsSphere(Cc)!==!1&&(Hh.copy(i).invert(),Ic.copy(e.ray).applyMatrix4(Hh),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Bh.fromBufferAttribute(i.attributes.skinIndex,e),zh.fromBufferAttribute(i.attributes.skinWeight,e),Oh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=zh.getComponent(r);if(o!==0){let a=Bh.getComponent(r);kh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(op.copy(Oh).applyMatrix4(kh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Is=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},ei=class extends Ft{constructor(e=null,t=1,n=1,i,r,o,a,l,c=zt,u=zt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vh=new fe,ap=new fe,Sr=class s{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ap;Vh.multiplyMatrices(a,t[r]),Vh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ei(t,e,e,Gt,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Is),this.bones.push(o),this.boneInverses.push(new fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},_n=class extends Je{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new fe,Gh=new fe,po=[],Wh=new Ot,cp=new fe,rr=new je,or=new Kt,Ct=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Wh.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),or.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vs),Gh.multiplyMatrices(n,vs),rr.matrixWorld=Gh,rr.raycast(e,po);for(let o=0,a=po.length;o<a;o++){let l=po[o];l.instanceId=r,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(i*this.count),i,this.count,ks,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pc=new I,lp=new I,hp=new ze,pn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Pc.subVectors(n,t).cross(lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hp.getNormalMatrix(e),i=this.coplanarPoint(Pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new Kt,up=new he(.5,.5),mo=new I,Mi=class{constructor(e=new pn,t=new pn,n=new pn,i=new pn,r=new pn,o=new pn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],_=r[14],w=r[15];if(i[0].setComponents(c-o,f-u,p-m,w-y).normalize(),i[1].setComponents(c+o,f+u,p+m,w+y).normalize(),i[2].setComponents(c+a,f+h,p+x,w+v).normalize(),i[3].setComponents(c-a,f-h,p-x,w-v).normalize(),n)i[4].setComponents(l,d,g,_).normalize(),i[5].setComponents(c-l,f-d,p-g,w-_).normalize();else if(i[4].setComponents(c-l,f-d,p-g,w-_).normalize(),t===Rn)i[5].setComponents(c+l,f+d,p+g,w+_).normalize();else if(t===mr)i[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);let t=up.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(mo.x=i.normal.x>0?e.max.x:e.min.x,mo.y=i.normal.y>0?e.max.y:e.min.y,mo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ps=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Po=new I,Lo=new I,Xh=new fe,ar=new ki,go=new Kt,Lc=new I,qh=new I,Hi=class extends ut{constructor(e=new rt,t=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Po.fromBufferAttribute(t,i-1),Lo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Po.distanceTo(Lo);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;Xh.copy(i).invert(),ar.copy(e.ray).applyMatrix4(Xh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=u.getX(x),y=u.getX(x+1),v=xo(this,e,ar,l,p,y,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(f),p=xo(this,e,ar,l,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=xo(this,e,ar,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=xo(this,e,ar,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Po.fromBufferAttribute(a,i),Lo.fromBufferAttribute(a,r),t.distanceSqToSegment(Po,Lo,Lc,qh)>n)return;Lc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Lc);if(!(c<e.near||c>e.far))return{distance:c,point:qh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Yh=new I,Kh=new I,Vi=class extends Hi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Yh.fromBufferAttribute(t,i),Kh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yh.distanceTo(Kh);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wr=class extends Hi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ls=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zh=new fe,Hc=new ki,_o=new Kt,vo=new I,nn=class extends ut{constructor(e=new rt,t=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Zh.copy(i).invert(),Hc.copy(e.ray).applyMatrix4(Zh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);vo.fromBufferAttribute(h,g),Jh(vo,g,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)vo.fromBufferAttribute(h,m),Jh(vo,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jh(s,e,t,n,i,r,o){let a=Hc.distanceSqToPoint(s);if(a<t){let l=new I;Hc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ti=class extends Ft{constructor(e,t,n=yn,i,r,o,a=zt,l=zt,c,u=Ss,h=1){if(u!==Ss&&u!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tr=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vt=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function y(){let _=new I,w=new I,T=0,E=(t-e)/n;for(let R=0;R<=r;R++){let M=[],b=R/r,P=b*(t-e)+e;for(let U=0;U<=i;U++){let B=U/i,H=B*l+a,N=Math.sin(H),W=Math.cos(H);w.x=P*N,w.y=-b*n+g,w.z=P*W,h.push(w.x,w.y,w.z),_.set(N,E,W).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-b),M.push(m++)}x.push(M)}for(let R=0;R<i;R++)for(let M=0;M<r;M++){let b=x[M][R],P=x[M+1][R],U=x[M+1][R+1],B=x[M][R+1];(e>0||M!==0)&&(u.push(b,P,B),T+=3),(t>0||M!==r-1)&&(u.push(P,U,B),T+=3)}c.addGroup(p,T,0),p+=T}function v(_){let w=m,T=new he,E=new I,R=0,M=_===!0?e:t,b=_===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let P=m;for(let U=0;U<=i;U++){let H=U/i*l+a,N=Math.cos(H),W=Math.sin(H);E.x=M*W,E.y=g*b,E.z=M*N,h.push(E.x,E.y,E.z),d.push(0,b,0),T.x=N*.5+.5,T.y=W*.5*b+.5,f.push(T.x,T.y),m++}for(let U=0;U<i;U++){let B=w+U,H=P+U;_===!0?u.push(H,H+1,B):u.push(H+1,H,B),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Do=class s extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new I,_=new I,w=new I;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],_),f(t[T+2],w),l(v,_,w,y)}function l(y,v,_,w){let T=w+1,E=[];for(let R=0;R<=T;R++){E[R]=[];let M=y.clone().lerp(_,R/T),b=v.clone().lerp(_,R/T),P=T-R;for(let U=0;U<=P;U++)U===0&&R===T?E[R][U]=M:E[R][U]=M.clone().lerp(b,U/P)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){let b=Math.floor(M/2);M%2===0?(d(E[R][b+1]),d(E[R+1][b]),d(E[R][b])):(d(E[R][b+1]),d(E[R+1][b+1]),d(E[R+1][b]))}}function c(y){let v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new I;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(_,1-w)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],w=o[y+4],T=Math.max(v,_,w),E=Math.min(v,_,w);T>.9&&E<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let y=new I,v=new I,_=new I,w=new I,T=new he,E=new he,R=new he;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),w.copy(y).add(v).add(_).divideScalar(3);let P=g(w);x(T,b+0,y,P),x(E,b+2,v,P),x(R,b+4,_,P)}}function x(y,v,_,w){w<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new he:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,i=[],r=[],o=[],a=new I,l=new fe;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Xe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Er=class extends vn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uo=class extends Er{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hl(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var yo=new I,Dc=new hl,Uc=new hl,Nc=new hl,bi=class extends vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(yo.subVectors(i[0],i[1]).add(i[0]),c=yo);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(yo.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Dc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),Uc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),Nc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Uc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Nc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Dc.calc(l),Uc.calc(l),Nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function fp(s,e){let t=1-s;return t*t*e}function dp(s,e){return 2*(1-s)*s*e}function pp(s,e){return s*s*e}function ur(s,e,t,n){return fp(s,e)+dp(s,t)+pp(s,n)}function mp(s,e){let t=1-s;return t*t*t*e}function gp(s,e){let t=1-s;return 3*t*t*s*e}function xp(s,e){return 3*(1-s)*s*s*e}function _p(s,e){return s*s*s*e}function fr(s,e,t,n,i){return mp(s,e)+gp(s,t)+xp(s,n)+_p(s,i)}var No=class extends vn{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,i.x,r.x,o.x,a.x),fr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends vn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,i.x,r.x,o.x,a.x),fr(e,i.y,r.y,o.y,a.y),fr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends vn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends vn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends vn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,i.x,r.x,o.x),ur(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends vn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ur(e,i.x,r.x,o.x),ur(e,i.y,r.y,o.y),ur(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set($h(a,l.x,c.x,u.x,h.x),$h(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},vp=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:bi,CubicBezierCurve:No,CubicBezierCurve3:Fo,EllipseCurve:Er,LineCurve:Oo,LineCurve3:Bo,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Ar,SplineCurve:ko});var Rr=class s extends Do{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},en=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-o;for(let v=0;v<c;v++){let _=v*h-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),w=y+1+c*(p+1),T=y+1+c*p;f.push(v,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gi=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new I,d=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let T=w/t;h.x=-e*Math.cos(i+T*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+T*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(T+_,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=u[p][y+1],_=u[p][y],w=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&f.push(v,_,T),(p!==n-1||l<Math.PI)&&f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cr=class s extends rt{constructor(e=new Ar(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new he,u=new I,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),y(),p()}function g(v){u=e.getPointAt(v/t,u);let _=o.normals[v],w=o.binormals[v];for(let T=0;T<=i;T++){let E=T/i*Math.PI*2,R=Math.sin(E),M=-Math.cos(E);l.x=M*_.x+R*w.x,l.y=M*_.y+R*w.y,l.z=M*_.z+R*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){let w=(i+1)*(v-1)+(_-1),T=(i+1)*v+(_-1),E=(i+1)*v+_,R=(i+1)*(v-1)+_;m.push(w,T,R),m.push(T,E,R)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)c.x=v/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new vp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Wi=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends Wi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ir=class extends Qt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new de(16777215),this.specular=new de(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ds=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function yp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function jh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function $u(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ni=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vo=class extends ni{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Li,endingEnd:Li}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Di:r=e,a=2*t-n;break;case dr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Di:o=e,l=2*n-t;break;case dr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+y*o[c+w]+v*o[l+w]+_*o[h+w];return r}},Pr=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Go=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mo(t,this.TimeBufferType),this.values=Mo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mo(e.times,Array),values:Mo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fi:t=this.InterpolantFactoryMethodDiscrete;break;case Oi:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fi;case this.InterpolantFactoryMethodLinear:return Oi;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&yp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Oi;var ii=class extends rn{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Fi;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Lr.prototype.ValueTypeName="color";var zn=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};zn.prototype.ValueTypeName="number";var Wo=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mt.slerpFlat(r,0,o,c-a,o,c,l);return r}},kn=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};kn.prototype.ValueTypeName="quaternion";kn.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends rn{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Fi;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Hn.prototype.ValueTypeName="vector";var Xi=class{constructor(e="",t=-1,n=[],i=Ha){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Sp(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Mp(l);l=jh(l,1,u),c=jh(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new zn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,x){if(f.length!==0){let g=[],p=[];$u(f,g,p,m),g.length!==0&&x.push(new h(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){let v=d[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new zn(".morphTargetInfluence["+x+"]",g,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Hn,f+".position",d,"pos",i),n(kn,f+".quaternion",d,"rot",i),n(Hn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function bp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zn;case"vector":case"vector2":case"vector3":case"vector4":return Hn;case"color":return Lr;case"quaternion":return kn;case"bool":case"boolean":return ii;case"string":return si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=bp(s.type);if(s.times===void 0){let t=[],n=[];$u(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var On={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Xo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ju=new Xo,Vn=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={},Vc=class extends Error{constructor(e,t){super(e),this.response=t}},Us=class extends Vn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=On.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:i});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=jn[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){y();function y(){h.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let T=0,E=u.length;T<E;T++){let R=u[T];R.onProgress&&R.onProgress(w)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Vc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{On.add(`file:${e}`,c);let u=jn[e];delete jn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=jn[e];if(u===void 0)throw this.manager.itemError(e),c;delete jn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ys=new WeakMap,qo=class extends Vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=On.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ys.get(o);h===void 0&&(h=[],ys.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=ws("img");function l(){u(),t&&t(this);let h=ys.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}ys.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),On.remove(`image:${e}`);let d=ys.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),On.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Zt=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=new Ft,o=new qo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},qi=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yi=class extends qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fc=new fe,Qh=new I,eu=new I,Dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qh),eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eu),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gc=class extends Dr{constructor(){super(new ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ur=class extends qi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tu=new fe,cr=new I,Oc=new I,Wc=class extends Dr{constructor(){super(new ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cr.setFromMatrixPosition(e.matrixWorld),n.position.copy(cr),Oc.copy(n.position),Oc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Oc),n.updateMatrixWorld(),i.makeTranslation(-cr.x,-cr.y,-cr.z),tu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tu,n.coordinateSystem,n.reversedDepth)}},Nr=class extends qi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pn=class extends vr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xc=class extends Dr{constructor(){super(new Pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ri=class extends qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bc=new WeakMap,Fr=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=On.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Bc.has(o)===!0)i&&i(Bc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return On.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Bc.set(l,c),On.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});On.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yo=class extends ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ko=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Mt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Mt.multiplyQuaternionsFlat(e,o,e,t,e,n),Mt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},ul="\\[\\]\\.:\\/",wp=new RegExp("["+ul+"]","g"),fl="[^"+ul+"]",Tp="[^"+ul.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",fl),Ap=/(WCOD+)?/.source.replace("WCOD",Tp),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),Ip=new RegExp("^"+Ep+Ap+Rp+Cp+"$"),Pp=["material","materials","bones","map"],qc=class{constructor(e,t,n){let i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wp,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=qc;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zo=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Li,endingEnd:Li};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Uu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Fu:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Ha:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Nu;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Du){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Di,i.endingEnd=Di):(e?i.endingStart=this.zeroSlopeAtStart?Di:Li:i.endingStart=dr,t?i.endingEnd=this.zeroSlopeAtEnd?Di:Li:i.endingEnd=dr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Lp=new Float32Array(1),Or=class extends Bn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=i[h],f=d.name,m=u[f];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;m=new Ko(at.create(n,f,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Pr(new Float32Array(2),new Float32Array(2),1,Lp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Xi.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ha),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Zo(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Xi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function dl(s,e,t,n){let i=Dp(n);switch(t){case nl:return s*e;case ks:return s*e/i.components*i.byteLength;case ha:return s*e/i.components*i.byteLength;case sl:return s*e*2/i.components*i.byteLength;case ua:return s*e*2/i.components*i.byteLength;case il:return s*e*3/i.components*i.byteLength;case Gt:return s*e*4/i.components*i.byteLength;case fa:return s*e*4/i.components*i.byteLength;case zr:case kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Vr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pa:case ga:return Math.max(s,16)*Math.max(e,8)/4;case da:case ma:return Math.max(s,8)*Math.max(e,8)/2;case xa:case _a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case La:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ua:case Na:case Fa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oa:case Ba:return Math.ceil(s/4)*Math.ceil(e/4)*8;case za:case ka:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(s){switch(s){case Dn:case jc:return{byteLength:1,components:1};case Fs:case Qc:case Os:return{byteLength:2,components:1};case ca:case la:return{byteLength:2,components:4};case yn:case aa:case Mn:return{byteLength:4,components:1};case el:case tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Np(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,r0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,R0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,U0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,N0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,ym=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,jm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qm=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,n1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,r1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,a1=`#define TOON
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
}`,c1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:zp,alphatest_fragment:kp,alphatest_pars_fragment:Hp,aomap_fragment:Vp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Kp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:e0,color_fragment:t0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:a0,displacementmap_pars_vertex:c0,displacementmap_vertex:l0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:f0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:_0,fog_vertex:v0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:b0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:E0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:I0,lights_phong_fragment:P0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:H0,map_fragment:V0,map_pars_fragment:G0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:K0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:$0,morphtarget_vertex:j0,normal_fragment_begin:Q0,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:cm,opaque_fragment:lm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:_m,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:Mm,skinning_pars_vertex:bm,skinning_vertex:Sm,skinnormal_vertex:wm,specularmap_fragment:Tm,specularmap_pars_fragment:Em,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Im,uv_pars_fragment:Pm,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Um,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:km,depth_vert:Hm,depth_frag:Vm,distanceRGBA_vert:Gm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Km,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:$m,meshlambert_frag:jm,meshmatcap_vert:Qm,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:o1,meshtoon_vert:a1,meshtoon_frag:c1,points_vert:l1,points_frag:h1,shadow_vert:u1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},ae={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Wn={basic:{uniforms:Jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new de(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Jt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Jt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Jt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new de(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Jt([ae.points,ae.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Jt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Jt([ae.common,ae.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Jt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Jt([ae.sprite,ae.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Jt([ae.common,ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Jt([ae.lights,ae.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Wn.physical={uniforms:Jt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Ga={r:0,b:0,g:0},Qi=new xn,m1=new fe;function g1(s,e,t,n,i,r,o){let a=new de(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,w=m(v);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,_){let w=m(_);w&&(w.isCubeTexture||w.mapping===Br)?(u===void 0&&(u=new je(new Ht(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:ji(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Qi.copy(_.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Qi)),u.material.toneMapped=Ke.getTransfer(w.colorSpace)!==st,(h!==w||d!==w.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new je(new en(2,2),new Ve({name:"BackgroundMaterial",uniforms:ji(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(w.colorSpace)!==st,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Ga,ll(s)),n.buffers.color.setClear(Ga.r,Ga.g,Ga.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g,dispose:y}}function x1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,P,U,B,H){let N=!1,W=h(B,U,P);r!==W&&(r=W,c(r.object)),N=f(b,B,U,H),N&&m(b,B,U,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(b,P,U,B),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,P,U){let B=U.wireframe===!0,H=n[b.id];H===void 0&&(H={},n[b.id]=H);let N=H[P.id];N===void 0&&(N={},H[P.id]=N);let W=N[B];return W===void 0&&(W=d(l()),N[B]=W),W}function d(b){let P=[],U=[],B=[];for(let H=0;H<t;H++)P[H]=0,U[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,P,U,B){let H=r.attributes,N=P.attributes,W=0,J=U.getAttributes();for(let k in J)if(J[k].location>=0){let ie=H[k],ve=N[k];if(ve===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),ie===void 0||ie.attribute!==ve||ve&&ie.data!==ve.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function m(b,P,U,B){let H={},N=P.attributes,W=0,J=U.getAttributes();for(let k in J)if(J[k].location>=0){let ie=N[k];ie===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor));let ve={};ve.attribute=ie,ie&&ie.data&&(ve.data=ie.data),H[k]=ve,W++}r.attributes=H,r.attributesNum=W,r.index=B}function x(){let b=r.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function g(b){p(b,0)}function p(b,P){let U=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;U[b]=1,B[b]===0&&(s.enableVertexAttribArray(b),B[b]=1),H[b]!==P&&(s.vertexAttribDivisor(b,P),H[b]=P)}function y(){let b=r.newAttributes,P=r.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==b[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function v(b,P,U,B,H,N,W){W===!0?s.vertexAttribIPointer(b,P,U,H,N):s.vertexAttribPointer(b,P,U,B,H,N)}function _(b,P,U,B){x();let H=B.attributes,N=U.getAttributes(),W=P.defaultAttributeValues;for(let J in N){let k=N[J];if(k.location>=0){let ee=H[J];if(ee===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let ie=ee.normalized,ve=ee.itemSize,Fe=e.get(ee);if(Fe===void 0)continue;let oe=Fe.buffer,ye=Fe.type,Te=Fe.bytesPerElement,X=ye===s.INT||ye===s.UNSIGNED_INT||ee.gpuType===aa;if(ee.isInterleavedBufferAttribute){let K=ee.data,pe=K.stride,Ie=ee.offset;if(K.isInstancedInterleavedBuffer){for(let ge=0;ge<k.locationSize;ge++)p(k.location+ge,K.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<k.locationSize;ge++)g(k.location+ge);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let ge=0;ge<k.locationSize;ge++)v(k.location+ge,ve/k.locationSize,ye,ie,pe*Te,(Ie+ve/k.locationSize*ge)*Te,X)}else{if(ee.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)p(k.location+K,ee.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let K=0;K<k.locationSize;K++)v(k.location+K,ve/k.locationSize,ye,ie,ve*Te,ve/k.locationSize*K*Te,X)}}else if(W!==void 0){let ie=W[J];if(ie!==void 0)switch(ie.length){case 2:s.vertexAttrib2fv(k.location,ie);break;case 3:s.vertexAttrib3fv(k.location,ie);break;case 4:s.vertexAttrib4fv(k.location,ie);break;default:s.vertexAttrib1fv(k.location,ie)}}}}y()}function w(){R();for(let b in n){let P=n[b];for(let U in P){let B=P[U];for(let H in B)u(B[H].object),delete B[H];delete P[U]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let U in P){let B=P[U];for(let H in B)u(B[H].object),delete B[H];delete P[U]}delete n[b.id]}function E(b){for(let P in n){let U=n[P];if(U[b.id]===void 0)continue;let B=U[b.id];for(let H in B)u(B[H].object),delete B[H];delete U[b.id]}}function R(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function _1(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function v1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Gt&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Dn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Mn&&!R)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function y1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new pn,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=u(m,d,v,f);for(let w=0;w!==v;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function M1(s){let e=new WeakMap;function t(o,a){return a===sa?o.mapping=Zi:a===ra&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sa||a===ra)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Io(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gs=4,Qu=[.125,.215,.35,.446,.526,.582],ns=20,pl=new Pn,ef=new de,ml=null,gl=0,xl=0,_l=!1,ts=(1+Math.sqrt(5))/2,Vs=1/ts,tf=[new I(-ts,Vs,0),new I(ts,Vs,0),new I(-Vs,0,ts),new I(Vs,0,ts),new I(0,ts,-Vs),new I(0,ts,Vs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],b1=new I,qa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=b1}=r;ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ml,gl,xl),this._renderer.xr.enabled=_l,e.scissorTest=!1,Wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:Os,format:Gt,colorSpace:kt,depthBuffer:!1},i=nf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S1(r)),this._blurMaterial=w1(r,e,t)}return i}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,pl)}_sceneToCubeUV(e,t,n,i,r){let l=new ht(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(ef),h.toneMapping=ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let x=new Bt({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),g=new je(new Ht,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(ef),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;Wa(i,_*w,v>2?w:0,w,w),h.setRenderTarget(i),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Zi||e.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Wa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,pl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tf[(i-r-1)%tf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new je(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ns-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):ns;g>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);let p=[],y=0;for(let E=0;E<ns;++E){let R=E/x,M=Math.exp(-R*R/2);p.push(M),E===0?y+=M:E<g&&(y+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let _=this._sizeLods[i],w=3*_*(i>v-Gs?i-v+Gs:0),T=4*(this._cubeSize-_);Wa(t,w,T,3*_,2*_),l.setRenderTarget(t),l.render(h,pl)}};function S1(s){let e=[],t=[],n=[],i=s,r=s-Gs+1+Qu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Gs?l=Qu[o-s+Gs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,R=T>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(M,x*m*T),v.set(d,g*m*T);let b=[T,T,T,T,T,T];_.set(b,p*m*T)}let w=new rt;w.setAttribute("position",new Je(y,x)),w.setAttribute("uv",new Je(v,g)),w.setAttribute("faceIndex",new Je(_,p)),e.push(w),i>Gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nf(s,e,t){let n=new Yt(s,e,t);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function w1(s,e,t){let n=new Float32Array(ns),i=new I(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function sf(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function rf(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function T1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sa||l===ra,u=l===Zi||l===Ji;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new qa(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new qa(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function E1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ts("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function A1(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let w=y[v+0],T=y[v+1],E=y[v+2];d.push(w,T,T,E,E,w)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let w=v+0,T=v+1,E=v+2;d.push(w,T,T,E,E,w)}}else return;let g=new(cl(d)?_r:xr)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function R1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function C1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function I1(s,e,t){let n=new WeakMap,i=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*w*4*h),E=new zi(T,_,w,h);E.type=Mn,E.needsUpdate=!0;let R=v*4;for(let b=0;b<h;b++){let P=g[b],U=p[b],B=y[b],H=_*w*4*b;for(let N=0;N<P.count;N++){let W=N*R;f===!0&&(i.fromBufferAttribute(P,N),T[H+W+0]=i.x,T[H+W+1]=i.y,T[H+W+2]=i.z,T[H+W+3]=0),m===!0&&(i.fromBufferAttribute(U,N),T[H+W+4]=i.x,T[H+W+5]=i.y,T[H+W+6]=i.z,T[H+W+7]=0),x===!0&&(i.fromBufferAttribute(B,N),T[H+W+8]=i.x,T[H+W+9]=i.y,T[H+W+10]=i.z,T[H+W+11]=B.itemSize===4?i.w:1)}}d={count:h,texture:E,size:new he(_,w)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function P1(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var wf=new Ft,of=new ti(1,1),Tf=new zi,Ef=new Ro,Af=new yr,af=[],cf=[],lf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function Xs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=af[i];if(r===void 0&&(r=new Float32Array(i),af[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Lt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ka(s,e){let t=cf[e];t===void 0&&(t=new Int32Array(e),cf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function L1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function D1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function U1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function N1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function F1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;uf.set(n),s.uniformMatrix2fv(this.addr,!1,uf),Dt(t,n)}}function O1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;hf.set(n),s.uniformMatrix3fv(this.addr,!1,hf),Dt(t,n)}}function B1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;lf.set(n),s.uniformMatrix4fv(this.addr,!1,lf),Dt(t,n)}}function z1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function k1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function H1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function V1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function G1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function W1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function X1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function q1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function Y1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(of.compareFunction=Wr,r=of):r=wf,t.setTexture2D(e||r,i)}function K1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ef,i)}function Z1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Af,i)}function J1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Tf,i)}function $1(s){switch(s){case 5126:return L1;case 35664:return D1;case 35665:return U1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return k1;case 35668:case 35672:return H1;case 35669:case 35673:return V1;case 5125:return G1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}function j1(s,e){s.uniform1fv(this.addr,e)}function Q1(s,e){let t=Xs(e,this.size,2);s.uniform2fv(this.addr,t)}function e2(s,e){let t=Xs(e,this.size,3);s.uniform3fv(this.addr,t)}function t2(s,e){let t=Xs(e,this.size,4);s.uniform4fv(this.addr,t)}function n2(s,e){let t=Xs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function i2(s,e){let t=Xs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function s2(s,e){let t=Xs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function r2(s,e){s.uniform1iv(this.addr,e)}function o2(s,e){s.uniform2iv(this.addr,e)}function a2(s,e){s.uniform3iv(this.addr,e)}function c2(s,e){s.uniform4iv(this.addr,e)}function l2(s,e){s.uniform1uiv(this.addr,e)}function h2(s,e){s.uniform2uiv(this.addr,e)}function u2(s,e){s.uniform3uiv(this.addr,e)}function f2(s,e){s.uniform4uiv(this.addr,e)}function d2(s,e,t){let n=this.cache,i=e.length,r=Ka(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||wf,r[o])}function p2(s,e,t){let n=this.cache,i=e.length,r=Ka(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ef,r[o])}function m2(s,e,t){let n=this.cache,i=e.length,r=Ka(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Af,r[o])}function g2(s,e,t){let n=this.cache,i=e.length,r=Ka(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Tf,r[o])}function x2(s){switch(s){case 5126:return j1;case 35664:return Q1;case 35665:return e2;case 35666:return t2;case 35674:return n2;case 35675:return i2;case 35676:return s2;case 5124:case 35670:return r2;case 35667:case 35671:return o2;case 35668:case 35672:return a2;case 35669:case 35673:return c2;case 5125:return l2;case 36294:return h2;case 36295:return u2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return g2}}var yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}},Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x2(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},vl=/(\w+)(\])?(\[|\.)?/g;function ff(s,e){s.seq.push(e),s.map[e.id]=e}function _2(s,e,t){let n=s.name,i=n.length;for(vl.lastIndex=0;;){let r=vl.exec(n),o=vl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ff(t,c===void 0?new yl(a,s,e):new Ml(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new bl(a),ff(t,h)),t=h}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);_2(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function df(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var v2=37297,y2=0;function M2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pf=new ze;function b2(s){Ke._getMatrix(pf,Ke.workingColorSpace,s);let e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case pr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function mf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+M2(s.getShaderSource(e),a)}else return r}function S2(s,e){let t=b2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w2(s,e){let t;switch(e){case Tu:t="Linear";break;case Eu:t="Reinhard";break;case Au:t="Cineon";break;case Ru:t="ACESFilmic";break;case Iu:t="AgX";break;case Pu:t="Neutral";break;case Cu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xa=new I;function T2(){Ke.getLuminanceCoefficients(Xa);let s=Xa.x.toFixed(4),e=Xa.y.toFixed(4),t=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function A2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Xr(s){return s!==""}function gf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(s){return s.replace(C2,P2)}var I2=new Map;function P2(s,e){let t=We[e];if(t===void 0){let n=I2.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sl(t)}var L2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(s){return s.replace(L2,D2)}function D2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===su?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function N2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zi:case Ji:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ji&&(e="ENVMAP_MODE_REFRACTION"),e}function O2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ia:e="ENVMAP_BLENDING_MULTIPLY";break;case Su:e="ENVMAP_BLENDING_MIX";break;case wu:e="ENVMAP_BLENDING_ADD";break}return e}function B2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z2(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=U2(t),c=N2(t),u=F2(t),h=O2(t),d=B2(t),f=E2(t),m=A2(r),x=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(g=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?We.tonemapping_pars_fragment:"",t.toneMapping!==ci?w2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,S2("linearToOutputTexel",t.outputColorSpace),T2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Sl(o),o=gf(o,t),o=xf(o,t),a=Sl(a),a=gf(a,t),a=xf(a,t),o=_f(o),a=_f(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,w=df(i,i.VERTEX_SHADER,v),T=df(i,i.FRAGMENT_SHADER,_);i.attachShader(x,w),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(P){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(w)||"",H=i.getShaderInfoLog(T)||"",N=U.trim(),W=B.trim(),J=H.trim(),k=!0,ee=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,T);else{let ie=mf(i,w,"vertex"),ve=mf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+ie+`
`+ve)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(W===""||J==="")&&(ee=!1);ee&&(P.diagnostics={runnable:k,programLog:N,vertexShader:{log:W,prefix:g},fragmentShader:{log:J,prefix:p}})}i.deleteShader(w),i.deleteShader(T),R=new Ws(i,x),M=R2(i,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,v2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var k2=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tl(e),t.set(e,n)),n}},Tl=class{constructor(e){this.id=k2++,this.code=e,this.usedTimes=0}};function H2(s,e,t,n,i,r,o){let a=new gr,l=new wl,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,P,U,B){let H=U.fog,N=B.geometry,W=M.isMeshStandardMaterial?U.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),k=J&&J.mapping===Br?J.image.height:null,ee=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ie=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ve=ie!==void 0?ie.length:0,Fe=0;N.morphAttributes.position!==void 0&&(Fe=1),N.morphAttributes.normal!==void 0&&(Fe=2),N.morphAttributes.color!==void 0&&(Fe=3);let oe,ye,Te,X;if(ee){let nt=Wn[ee];oe=nt.vertexShader,ye=nt.fragmentShader}else oe=M.vertexShader,ye=M.fragmentShader,l.update(M),Te=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);let K=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Ie=B.isInstancedMesh===!0,ge=B.isBatchedMesh===!0,ke=!!M.map,Et=!!M.matcap,L=!!J,mt=!!M.aoMap,Be=!!M.lightMap,Ue=!!M.bumpMap,be=!!M.normalMap,gt=!!M.displacementMap,Se=!!M.emissiveMap,Ge=!!M.metalnessMap,Ut=!!M.roughnessMap,St=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,z=M.iridescence>0,Y=M.sheen>0,$=M.transmission>0,q=St&&!!M.anisotropyMap,Re=C&&!!M.clearcoatMap,se=C&&!!M.clearcoatNormalMap,we=C&&!!M.clearcoatRoughnessMap,Ee=z&&!!M.iridescenceMap,te=z&&!!M.iridescenceThicknessMap,ue=Y&&!!M.sheenColorMap,De=Y&&!!M.sheenRoughnessMap,Ae=!!M.specularMap,ce=!!M.specularColorMap,He=!!M.specularIntensityMap,D=$&&!!M.transmissionMap,ne=$&&!!M.thicknessMap,re=!!M.gradientMap,xe=!!M.alphaMap,j=M.alphaTest>0,Z=!!M.alphaHash,Me=!!M.extensions,Oe=ci;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Oe=s.toneMapping);let lt={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:oe,fragmentShader:ye,defines:M.defines,customVertexShaderID:Te,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ge,batchingColor:ge&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:kt,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:Et,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:k,aoMap:mt,lightMap:Be,bumpMap:Ue,normalMap:be,displacementMap:d&&gt,emissiveMap:Se,normalMapObjectSpace:be&&M.normalMapType===zu,normalMapTangentSpace:be&&M.normalMapType===Va,metalnessMap:Ge,roughnessMap:Ut,anisotropy:St,anisotropyMap:q,clearcoat:C,clearcoatMap:Re,clearcoatNormalMap:se,clearcoatRoughnessMap:we,dispersion:S,iridescence:z,iridescenceMap:Ee,iridescenceThicknessMap:te,sheen:Y,sheenColorMap:ue,sheenRoughnessMap:De,specularMap:Ae,specularColorMap:ce,specularIntensityMap:He,transmission:$,transmissionMap:D,thicknessMap:ne,gradientMap:re,opaque:M.transparent===!1&&M.blending===Ui&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:j,alphaHash:Z,combine:M.combine,mapUv:ke&&x(M.map.channel),aoMapUv:mt&&x(M.aoMap.channel),lightMapUv:Be&&x(M.lightMap.channel),bumpMapUv:Ue&&x(M.bumpMap.channel),normalMapUv:be&&x(M.normalMap.channel),displacementMapUv:gt&&x(M.displacementMap.channel),emissiveMapUv:Se&&x(M.emissiveMap.channel),metalnessMapUv:Ge&&x(M.metalnessMap.channel),roughnessMapUv:Ut&&x(M.roughnessMap.channel),anisotropyMapUv:q&&x(M.anisotropyMap.channel),clearcoatMapUv:Re&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(M.sheenRoughnessMap.channel),specularMapUv:Ae&&x(M.specularMap.channel),specularColorMapUv:ce&&x(M.specularColorMap.channel),specularIntensityMapUv:He&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:ne&&x(M.thicknessMap.channel),alphaMapUv:xe&&x(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||St),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(ke||xe),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Fe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:Se&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===vt,flipSided:M.side===Pt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Me&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&M.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(b,M),v(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=m[M.type],P;if(b){let U=Wn[b];P=Ju.clone(U.uniforms)}else P=M.uniforms;return P}function w(M,b){let P;for(let U=0,B=u.length;U<B;U++){let H=u[U];if(H.cacheKey===b){P=H,++P.usedTimes;break}}return P===void 0&&(P=new z2(s,b,M,r),u.push(P)),P}function T(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function E(M){l.remove(M)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:R}}function V2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function G2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function yf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||G2),n.length>1&&n.sort(d||yf),i.length>1&&i.sort(d||yf)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function W2(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Mf,s.set(n,[o])):i>=r.length?(o=new Mf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function X2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new de};break;case"SpotLight":t={position:new I,direction:new I,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function q2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Y2=0;function K2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Z2(s){let e=new X2,t=q2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new fe,o=new fe;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,w=0,T=0,E=0;c.sort(K2);for(let M=0,b=c.length;M<b;M++){let P=c[M],U=P.color,B=P.intensity,H=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],B);E++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,k=t.get(P);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=W,f++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(U).multiplyScalar(B),W.distance=H,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;let J=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,J.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=J.matrix,P.castShadow){let k=t.get(P);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=N,_++}x++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(U).multiplyScalar(B),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=W,g++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let J=P.shadow,k=t.get(P);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,k.shadowCameraNear=J.camera.near,k.shadowCameraFar=J.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(B),W.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=E,n.version=Y2++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),h++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function bf(s){let e=new Z2(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function J2(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new bf(s),e.set(i,[a])):r>=o.length?(a=new bf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Q2(s,e,t){let n=new Mi,i=new he,r=new he,o=new Ze,a=new Ds({depthPacking:Bu}),l=new Ho,c={},u=t.maxTextureSize,h={[In]:Pt,[Pt]:In,[vt]:vt},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:$2,fragmentShader:j2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let p=this.type;this.render=function(T,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ai),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==Gn&&this.type===Gn,H=p===Gn&&this.type!==Gn;for(let N=0,W=T.length;N<W;N++){let J=T[N],k=J.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let ee=k.getFrameExtents();if(i.multiply(ee),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ee.x),i.x=r.x*ee.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ee.y),i.y=r.y*ee.y,k.mapSize.y=r.y)),k.map===null||B===!0||H===!0){let ve=this.type!==Gn?{minFilter:zt,magFilter:zt}:{};k.map!==null&&k.map.dispose(),k.map=new Yt(i.x,i.y,ve),k.map.texture.name=J.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let ie=k.getViewportCount();for(let ve=0;ve<ie;ve++){let Fe=k.getViewport(ve);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),U.viewport(o),k.updateMatrices(J,ve),n=k.getFrustum(),_(E,R,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===Gn&&y(k,R),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,b,P)};function y(T,E){let R=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yt(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,R,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,R,f,x,null)}function v(T,E,R,M){let b=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=b.uuid,B=E.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let N=H[B];N===void 0&&(N=b.clone(),H[B]=N,E.addEventListener("dispose",w)),b=N}if(b.visible=E.visible,b.wireframe=E.wireframe,M===Gn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=s.properties.get(b);U.light=R}return b}function _(T,E,R,M,b){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let B=e.update(T),H=T.material;if(Array.isArray(H)){let N=B.groups;for(let W=0,J=N.length;W<J;W++){let k=N[W],ee=H[k.materialIndex];if(ee&&ee.visible){let ie=v(T,ee,M,b);T.onBeforeShadow(s,T,E,R,B,ie,k),s.renderBufferDirect(R,null,B,ie,T,k),T.onAfterShadow(s,T,E,R,B,ie,k)}}}else if(H.visible){let N=v(T,H,M,b);T.onBeforeShadow(s,T,E,R,B,N,null),s.renderBufferDirect(R,null,B,N,T,null),T.onAfterShadow(s,T,E,R,B,N,null)}}let U=T.children;for(let B=0,H=U.length;B<H;B++)_(U[B],E,R,M,b)}function w(T){T.target.removeEventListener("dispose",w);for(let R in c){let M=c[R],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var e3={[Jo]:$o,[jo]:ta,[Qo]:na,[Ni]:ea,[$o]:Jo,[ta]:jo,[na]:Qo,[ea]:Ni};function t3(s,e){function t(){let D=!1,ne=new Ze,re=null,xe=new Ze(0,0,0,0);return{setMask:function(j){re!==j&&!D&&(s.colorMask(j,j,j,j),re=j)},setLocked:function(j){D=j},setClear:function(j,Z,Me,Oe,lt){lt===!0&&(j*=Oe,Z*=Oe,Me*=Oe),ne.set(j,Z,Me,Oe),xe.equals(ne)===!1&&(s.clearColor(j,Z,Me,Oe),xe.copy(ne))},reset:function(){D=!1,re=null,xe.set(-1,0,0,0)}}}function n(){let D=!1,ne=!1,re=null,xe=null,j=null;return{setReversed:function(Z){if(ne!==Z){let Me=e.get("EXT_clip_control");Z?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ne=Z;let Oe=j;j=null,this.setClear(Oe)}},getReversed:function(){return ne},setTest:function(Z){Z?K(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(Z){re!==Z&&!D&&(s.depthMask(Z),re=Z)},setFunc:function(Z){if(ne&&(Z=e3[Z]),xe!==Z){switch(Z){case Jo:s.depthFunc(s.NEVER);break;case $o:s.depthFunc(s.ALWAYS);break;case jo:s.depthFunc(s.LESS);break;case Ni:s.depthFunc(s.LEQUAL);break;case Qo:s.depthFunc(s.EQUAL);break;case ea:s.depthFunc(s.GEQUAL);break;case ta:s.depthFunc(s.GREATER);break;case na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Z}},setLocked:function(Z){D=Z},setClear:function(Z){j!==Z&&(ne&&(Z=1-Z),s.clearDepth(Z),j=Z)},reset:function(){D=!1,re=null,xe=null,j=null,ne=!1}}}function i(){let D=!1,ne=null,re=null,xe=null,j=null,Z=null,Me=null,Oe=null,lt=null;return{setTest:function(nt){D||(nt?K(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(nt){ne!==nt&&!D&&(s.stencilMask(nt),ne=nt)},setFunc:function(nt,qn,Fn){(re!==nt||xe!==qn||j!==Fn)&&(s.stencilFunc(nt,qn,Fn),re=nt,xe=qn,j=Fn)},setOp:function(nt,qn,Fn){(Z!==nt||Me!==qn||Oe!==Fn)&&(s.stencilOp(nt,qn,Fn),Z=nt,Me=qn,Oe=Fn)},setLocked:function(nt){D=nt},setClear:function(nt){lt!==nt&&(s.clearStencil(nt),lt=nt)},reset:function(){D=!1,ne=null,re=null,xe=null,j=null,Z=null,Me=null,Oe=null,lt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,w=null,T=null,E=new de(0,0,0),R=0,M=!1,b=null,P=null,U=null,B=null,H=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,J=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=J>=2);let ee=null,ie={},ve=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),oe=new Ze().fromArray(ve),ye=new Ze().fromArray(Fe);function Te(D,ne,re,xe){let j=new Uint8Array(4),Z=s.createTexture();s.bindTexture(D,Z),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Me=0;Me<re;Me++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,j):s.texImage2D(ne+Me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,j);return Z}let X={};X[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(Ni),Ue(!1),be(Yc),K(s.CULL_FACE),mt(ai);function K(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function pe(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function Ie(D,ne){return h[D]!==ne?(s.bindFramebuffer(D,ne),h[D]=ne,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ne),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ne),!0):!1}function ge(D,ne){let re=f,xe=!1;if(D){re=d.get(ne),re===void 0&&(re=[],d.set(ne,re));let j=D.textures;if(re.length!==j.length||re[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,Me=j.length;Z<Me;Z++)re[Z]=s.COLOR_ATTACHMENT0+Z;re.length=j.length,xe=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,xe=!0);xe&&s.drawBuffers(re)}function ke(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let Et={[yi]:s.FUNC_ADD,[ou]:s.FUNC_SUBTRACT,[au]:s.FUNC_REVERSE_SUBTRACT};Et[cu]=s.MIN,Et[lu]=s.MAX;let L={[hu]:s.ZERO,[uu]:s.ONE,[fu]:s.SRC_COLOR,[So]:s.SRC_ALPHA,[_u]:s.SRC_ALPHA_SATURATE,[gu]:s.DST_COLOR,[pu]:s.DST_ALPHA,[du]:s.ONE_MINUS_SRC_COLOR,[wo]:s.ONE_MINUS_SRC_ALPHA,[xu]:s.ONE_MINUS_DST_COLOR,[mu]:s.ONE_MINUS_DST_ALPHA,[vu]:s.CONSTANT_COLOR,[yu]:s.ONE_MINUS_CONSTANT_COLOR,[Mu]:s.CONSTANT_ALPHA,[bu]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(D,ne,re,xe,j,Z,Me,Oe,lt,nt){if(D===ai){x===!0&&(pe(s.BLEND),x=!1);return}if(x===!1&&(K(s.BLEND),x=!0),D!==ru){if(D!==g||nt!==M){if((p!==yi||_!==yi)&&(s.blendEquation(s.FUNC_ADD),p=yi,_=yi),nt)switch(D){case Ui:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ki:s.blendFunc(s.ONE,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ui:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,w=null,T=null,E.set(0,0,0),R=0,g=D,M=nt}return}j=j||ne,Z=Z||re,Me=Me||xe,(ne!==p||j!==_)&&(s.blendEquationSeparate(Et[ne],Et[j]),p=ne,_=j),(re!==y||xe!==v||Z!==w||Me!==T)&&(s.blendFuncSeparate(L[re],L[xe],L[Z],L[Me]),y=re,v=xe,w=Z,T=Me),(Oe.equals(E)===!1||lt!==R)&&(s.blendColor(Oe.r,Oe.g,Oe.b,lt),E.copy(Oe),R=lt),g=D,M=!1}function Be(D,ne){D.side===vt?pe(s.CULL_FACE):K(s.CULL_FACE);let re=D.side===Pt;ne&&(re=!re),Ue(re),D.blending===Ui&&D.transparent===!1?mt(ai):mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let xe=D.stencilWrite;a.setTest(xe),xe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){b!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),b=D)}function be(D){D!==nu?(K(s.CULL_FACE),D!==P&&(D===Yc?s.cullFace(s.BACK):D===iu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),P=D}function gt(D){D!==U&&(W&&s.lineWidth(D),U=D)}function Se(D,ne,re){D?(K(s.POLYGON_OFFSET_FILL),(B!==ne||H!==re)&&(s.polygonOffset(ne,re),B=ne,H=re)):pe(s.POLYGON_OFFSET_FILL)}function Ge(D){D?K(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function Ut(D){D===void 0&&(D=s.TEXTURE0+N-1),ee!==D&&(s.activeTexture(D),ee=D)}function St(D,ne,re){re===void 0&&(ee===null?re=s.TEXTURE0+N-1:re=ee);let xe=ie[re];xe===void 0&&(xe={type:void 0,texture:void 0},ie[re]=xe),(xe.type!==D||xe.texture!==ne)&&(ee!==re&&(s.activeTexture(re),ee=re),s.bindTexture(D,ne||X[D]),xe.type=D,xe.texture=ne)}function C(){let D=ie[ee];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(D){oe.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),oe.copy(D))}function De(D){ye.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ye.copy(D))}function Ae(D,ne){let re=c.get(ne);re===void 0&&(re=new WeakMap,c.set(ne,re));let xe=re.get(D);xe===void 0&&(xe=s.getUniformBlockIndex(ne,D.name),re.set(D,xe))}function ce(D,ne){let xe=c.get(ne).get(D);l.get(ne)!==xe&&(s.uniformBlockBinding(ne,xe,D.__bindingPointIndex),l.set(ne,xe))}function He(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ee=null,ie={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,w=null,T=null,E=new de(0,0,0),R=0,M=!1,b=null,P=null,U=null,B=null,H=null,oe.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:pe,bindFramebuffer:Ie,drawBuffers:ge,useProgram:ke,setBlending:mt,setMaterial:Be,setFlipSided:Ue,setCullFace:be,setLineWidth:gt,setPolygonOffset:Se,setScissorTest:Ge,activeTexture:Ut,bindTexture:St,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:Ee,texImage3D:te,updateUBOMapping:Ae,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:we,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:q,compressedTexSubImage3D:Re,scissor:ue,viewport:De,reset:He}}function n3(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return f?new OffscreenCanvas(C,S):ws("canvas")}function x(C,S,z){let Y=1,$=St(C);if(($.width>z||$.height>z)&&(Y=z/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(Y*$.width),Re=Math.floor(Y*$.height);h===void 0&&(h=m(q,Re));let se=S?m(q,Re):h;return se.width=q,se.height=Re,se.getContext("2d").drawImage(C,0,0,q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+Re+")."),se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,S,z,Y,$=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=S;if(S===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),S===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),S===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),S===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),S===s.RGBA){let Re=$?pr:Ke.getTransfer(Y);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=Re===st?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(C,S){let z;return C?S===null||S===yn||S===Bs?z=s.DEPTH24_STENCIL8:S===Mn?z=s.DEPTH32F_STENCIL8:S===Fs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yn||S===Bs?z=s.DEPTH_COMPONENT24:S===Mn?z=s.DEPTH_COMPONENT32F:S===Fs&&(z=s.DEPTH_COMPONENT16),z}function w(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==zt&&C.minFilter!==bt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){let S=C.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&u.delete(S)}function E(C){let S=C.target;S.removeEventListener("dispose",E),b(S)}function R(C){let S=n.get(C);if(S.__webglInit===void 0)return;let z=C.source,Y=d.get(z);if(Y){let $=Y[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(C),Object.keys(Y).length===0&&d.delete(z)}n.remove(C)}function M(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let z=C.source,Y=d.get(z);delete Y[S.__cacheKey],o.memory.textures--}function b(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let $=0;$<S.__webglFramebuffer[Y].length;$++)s.deleteFramebuffer(S.__webglFramebuffer[Y][$]);else s.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)s.deleteFramebuffer(S.__webglFramebuffer[Y]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=C.textures;for(let Y=0,$=z.length;Y<$;Y++){let q=n.get(z[Y]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(C)}let P=0;function U(){P=0}function B(){let C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function H(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function N(C,S){let z=n.get(C);if(C.isVideoTexture&&Ge(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,C,S);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function W(C,S){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){X(z,C,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function J(C,S){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){X(z,C,S);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function k(C,S){let z=n.get(C);if(C.version>0&&z.__version!==C.version){K(z,C,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}let ee={[gn]:s.REPEAT,[mn]:s.CLAMP_TO_EDGE,[bs]:s.MIRRORED_REPEAT},ie={[zt]:s.NEAREST,[oa]:s.NEAREST_MIPMAP_NEAREST,[$i]:s.NEAREST_MIPMAP_LINEAR,[bt]:s.LINEAR,[Ns]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},ve={[ku]:s.NEVER,[qu]:s.ALWAYS,[Hu]:s.LESS,[Wr]:s.LEQUAL,[Vu]:s.EQUAL,[Xu]:s.GEQUAL,[Gu]:s.GREATER,[Wu]:s.NOTEQUAL};function Fe(C,S){if(S.type===Mn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===bt||S.magFilter===Ns||S.magFilter===$i||S.magFilter===Ln||S.minFilter===bt||S.minFilter===Ns||S.minFilter===$i||S.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ee[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ee[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ee[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ie[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ie[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===zt||S.minFilter!==$i&&S.minFilter!==Ln||S.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function oe(C,S){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));let Y=S.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let q=H(S);if(q!==C.__cacheKey){$[q]===void 0&&($[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[q].usedTimes++;let Re=$[C.__cacheKey];Re!==void 0&&($[C.__cacheKey].usedTimes--,Re.usedTimes===0&&M(S)),C.__cacheKey=q,C.__webglTexture=$[q].texture}return z}function ye(C,S,z){return Math.floor(Math.floor(C/z)/S)}function Te(C,S,z,Y){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,z,Y,S.data);else{q.sort((te,ue)=>te.start-ue.start);let Re=0;for(let te=1;te<q.length;te++){let ue=q[Re],De=q[te],Ae=ue.start+ue.count,ce=ye(De.start,S.width,4),He=ye(ue.start,S.width,4);De.start<=Ae+1&&ce===He&&ye(De.start+De.count-1,S.width,4)===ce?ue.count=Math.max(ue.count,De.start+De.count-ue.start):(++Re,q[Re]=De)}q.length=Re+1;let se=s.getParameter(s.UNPACK_ROW_LENGTH),we=s.getParameter(s.UNPACK_SKIP_PIXELS),Ee=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let te=0,ue=q.length;te<ue;te++){let De=q[te],Ae=Math.floor(De.start/4),ce=Math.ceil(De.count/4),He=Ae%S.width,D=Math.floor(Ae/S.width),ne=ce,re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,He),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,He,D,ne,re,z,Y,S.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,we),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ee)}}function X(C,S,z){let Y=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=s.TEXTURE_3D);let $=oe(C,S),q=S.source;t.bindTexture(Y,C.__webglTexture,s.TEXTURE0+z);let Re=n.get(q);if(q.version!==Re.__version||$===!0){t.activeTexture(s.TEXTURE0+z);let se=Ke.getPrimaries(Ke.workingColorSpace),we=S.colorSpace===li?null:Ke.getPrimaries(S.colorSpace),Ee=S.colorSpace===li||se===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let te=x(S.image,!1,i.maxTextureSize);te=Ut(S,te);let ue=r.convert(S.format,S.colorSpace),De=r.convert(S.type),Ae=v(S.internalFormat,ue,De,S.colorSpace,S.isVideoTexture);Fe(Y,S);let ce,He=S.mipmaps,D=S.isVideoTexture!==!0,ne=Re.__version===void 0||$===!0,re=q.dataReady,xe=w(S,te);if(S.isDepthTexture)Ae=_(S.format===zs,S.type),ne&&(D?t.texStorage2D(s.TEXTURE_2D,1,Ae,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,Ae,te.width,te.height,0,ue,De,null));else if(S.isDataTexture)if(He.length>0){D&&ne&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,He[0].width,He[0].height);for(let j=0,Z=He.length;j<Z;j++)ce=He[j],D?re&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ce.width,ce.height,ue,De,ce.data):t.texImage2D(s.TEXTURE_2D,j,Ae,ce.width,ce.height,0,ue,De,ce.data);S.generateMipmaps=!1}else D?(ne&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,te.width,te.height),re&&Te(S,te,ue,De)):t.texImage2D(s.TEXTURE_2D,0,Ae,te.width,te.height,0,ue,De,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ae,He[0].width,He[0].height,te.depth);for(let j=0,Z=He.length;j<Z;j++)if(ce=He[j],S.format!==Gt)if(ue!==null)if(D){if(re)if(S.layerUpdates.size>0){let Me=dl(ce.width,ce.height,S.format,S.type);for(let Oe of S.layerUpdates){let lt=ce.data.subarray(Oe*Me/ce.data.BYTES_PER_ELEMENT,(Oe+1)*Me/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,Oe,ce.width,ce.height,1,ue,lt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ce.width,ce.height,te.depth,ue,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ae,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ce.width,ce.height,te.depth,ue,De,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Ae,ce.width,ce.height,te.depth,0,ue,De,ce.data)}else{D&&ne&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,He[0].width,He[0].height);for(let j=0,Z=He.length;j<Z;j++)ce=He[j],S.format!==Gt?ue!==null?D?re&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Ae,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?re&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ce.width,ce.height,ue,De,ce.data):t.texImage2D(s.TEXTURE_2D,j,Ae,ce.width,ce.height,0,ue,De,ce.data)}else if(S.isDataArrayTexture)if(D){if(ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ae,te.width,te.height,te.depth),re)if(S.layerUpdates.size>0){let j=dl(te.width,te.height,S.format,S.type);for(let Z of S.layerUpdates){let Me=te.data.subarray(Z*j/te.data.BYTES_PER_ELEMENT,(Z+1)*j/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,ue,De,Me)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ue,De,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,te.width,te.height,te.depth,0,ue,De,te.data);else if(S.isData3DTexture)D?(ne&&t.texStorage3D(s.TEXTURE_3D,xe,Ae,te.width,te.height,te.depth),re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ue,De,te.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,te.width,te.height,te.depth,0,ue,De,te.data);else if(S.isFramebufferTexture){if(ne)if(D)t.texStorage2D(s.TEXTURE_2D,xe,Ae,te.width,te.height);else{let j=te.width,Z=te.height;for(let Me=0;Me<xe;Me++)t.texImage2D(s.TEXTURE_2D,Me,Ae,j,Z,0,ue,De,null),j>>=1,Z>>=1}}else if(He.length>0){if(D&&ne){let j=St(He[0]);t.texStorage2D(s.TEXTURE_2D,xe,Ae,j.width,j.height)}for(let j=0,Z=He.length;j<Z;j++)ce=He[j],D?re&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ue,De,ce):t.texImage2D(s.TEXTURE_2D,j,Ae,ue,De,ce);S.generateMipmaps=!1}else if(D){if(ne){let j=St(te);t.texStorage2D(s.TEXTURE_2D,xe,Ae,j.width,j.height)}re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,De,te)}else t.texImage2D(s.TEXTURE_2D,0,Ae,ue,De,te);g(S)&&p(Y),Re.__version=q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function K(C,S,z){if(S.image.length!==6)return;let Y=oe(C,S),$=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+z);let q=n.get($);if($.version!==q.__version||Y===!0){t.activeTexture(s.TEXTURE0+z);let Re=Ke.getPrimaries(Ke.workingColorSpace),se=S.colorSpace===li?null:Ke.getPrimaries(S.colorSpace),we=S.colorSpace===li||Re===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ee=S.isCompressedTexture||S.image[0].isCompressedTexture,te=S.image[0]&&S.image[0].isDataTexture,ue=[];for(let Z=0;Z<6;Z++)!Ee&&!te?ue[Z]=x(S.image[Z],!0,i.maxCubemapSize):ue[Z]=te?S.image[Z].image:S.image[Z],ue[Z]=Ut(S,ue[Z]);let De=ue[0],Ae=r.convert(S.format,S.colorSpace),ce=r.convert(S.type),He=v(S.internalFormat,Ae,ce,S.colorSpace),D=S.isVideoTexture!==!0,ne=q.__version===void 0||Y===!0,re=$.dataReady,xe=w(S,De);Fe(s.TEXTURE_CUBE_MAP,S);let j;if(Ee){D&&ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,He,De.width,De.height);for(let Z=0;Z<6;Z++){j=ue[Z].mipmaps;for(let Me=0;Me<j.length;Me++){let Oe=j[Me];S.format!==Gt?Ae!==null?D?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,0,0,Oe.width,Oe.height,Ae,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,He,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,0,0,Oe.width,Oe.height,Ae,ce,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,He,Oe.width,Oe.height,0,Ae,ce,Oe.data)}}}else{if(j=S.mipmaps,D&&ne){j.length>0&&xe++;let Z=St(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,He,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ue[Z].width,ue[Z].height,Ae,ce,ue[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,ue[Z].width,ue[Z].height,0,Ae,ce,ue[Z].data);for(let Me=0;Me<j.length;Me++){let lt=j[Me].image[Z].image;D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,0,0,lt.width,lt.height,Ae,ce,lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,He,lt.width,lt.height,0,Ae,ce,lt.data)}}else{D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ae,ce,ue[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,Ae,ce,ue[Z]);for(let Me=0;Me<j.length;Me++){let Oe=j[Me];D?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,0,0,Ae,ce,Oe.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,He,Ae,ce,Oe.image[Z])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),q.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function pe(C,S,z,Y,$,q){let Re=r.convert(z.format,z.colorSpace),se=r.convert(z.type),we=v(z.internalFormat,Re,se,z.colorSpace),Ee=n.get(S),te=n.get(z);if(te.__renderTarget=S,!Ee.__hasExternalTextures){let ue=Math.max(1,S.width>>q),De=Math.max(1,S.height>>q);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,q,we,ue,De,S.depth,0,Re,se,null):t.texImage2D($,q,we,ue,De,0,Re,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Se(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,$,te.__webglTexture,0,gt(S)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,$,te.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(C,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let Y=S.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,q=_(S.stencilBuffer,$),Re=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=gt(S);Se(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,q,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,C)}else{let Y=S.textures;for(let $=0;$<Y.length;$++){let q=Y[$],Re=r.convert(q.format,q.colorSpace),se=r.convert(q.type),we=v(q.internalFormat,Re,se,q.colorSpace),Ee=gt(S);z&&Se(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,we,S.width,S.height):Se(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee,we,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,we,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let $=Y.__webglTexture,q=gt(S);if(S.depthTexture.format===Ss)Se(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(S.depthTexture.format===zs)Se(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function ke(C){let S=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=Y}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?ge(S.__webglFramebuffer[0],C):ge(S.__webglFramebuffer,C)}else if(z){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=s.createRenderbuffer(),Ie(S.__webglDepthbuffer[Y],C,!1);else{let $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,q)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Ie(S.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(C,S,z){let Y=n.get(C);S!==void 0&&pe(Y.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ke(C)}function L(C){let S=C.texture,z=n.get(C),Y=n.get(S);C.addEventListener("dispose",E);let $=C.textures,q=C.isWebGLCubeRenderTarget===!0,Re=$.length>1;if(Re||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=S.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[se]=[];for(let we=0;we<S.mipmaps.length;we++)z.__webglFramebuffer[se][we]=s.createFramebuffer()}else z.__webglFramebuffer[se]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)z.__webglFramebuffer[se]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Re)for(let se=0,we=$.length;se<we;se++){let Ee=n.get($[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Se(C)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let se=0;se<$.length;se++){let we=$[se];z.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[se]);let Ee=r.convert(we.format,we.colorSpace),te=r.convert(we.type),ue=v(we.internalFormat,Ee,te,we.colorSpace,C.isXRRenderTarget===!0),De=gt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,De,ue,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,z.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)pe(z.__webglFramebuffer[se][we],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,we);else pe(z.__webglFramebuffer[se],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let se=0,we=$.length;se<we;se++){let Ee=$[se],te=n.get(Ee),ue=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),Fe(ue,Ee),pe(z.__webglFramebuffer,C,Ee,s.COLOR_ATTACHMENT0+se,ue,0),g(Ee)&&p(ue)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,Y.__webglTexture),Fe(se,S),S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)pe(z.__webglFramebuffer[we],C,S,s.COLOR_ATTACHMENT0,se,we);else pe(z.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,se,0);g(S)&&p(se),t.unbindTexture()}C.depthBuffer&&ke(C)}function mt(C){let S=C.textures;for(let z=0,Y=S.length;z<Y;z++){let $=S[z];if(g($)){let q=y(C),Re=n.get($).__webglTexture;t.bindTexture(q,Re),p(q),t.unbindTexture()}}}let Be=[],Ue=[];function be(C){if(C.samples>0){if(Se(C)===!1){let S=C.textures,z=C.width,Y=C.height,$=s.COLOR_BUFFER_BIT,q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(C),se=S.length>1;if(se)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let we=C.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let te=n.get(S[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,z,Y,0,0,z,Y,$,s.NEAREST),l===!0&&(Be.length=0,Ue.length=0,Be.push(s.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Be.push(q),Ue.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ue)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let te=n.get(S[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function gt(C){return Math.min(i.maxSamples,C.samples)}function Se(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ge(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Ut(C,S){let z=C.colorSpace,Y=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==kt&&z!==li&&(Ke.getTransfer(z)===st?(Y!==Gt||$!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function St(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=Et,this.setupRenderTarget=L,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Se}function i3(s,e){function t(n,i=li){let r,o=Ke.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===ca)return s.UNSIGNED_SHORT_4_4_4_4;if(n===la)return s.UNSIGNED_SHORT_5_5_5_1;if(n===el)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return s.BYTE;if(n===Qc)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===aa)return s.INT;if(n===yn)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===Os)return s.HALF_FLOAT;if(n===nl)return s.ALPHA;if(n===il)return s.RGB;if(n===Gt)return s.RGBA;if(n===Ss)return s.DEPTH_COMPONENT;if(n===zs)return s.DEPTH_STENCIL;if(n===ks)return s.RED;if(n===ha)return s.RED_INTEGER;if(n===sl)return s.RG;if(n===ua)return s.RG_INTEGER;if(n===fa)return s.RGBA_INTEGER;if(n===zr||n===kr||n===Hr||n===Vr)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===_a||n===va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===_a)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Ma||n===ba||n===Sa||n===wa||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ra)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Na||n===Fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oa||n===Ba||n===za||n===ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r3=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ve({vertexShader:s3,fragmentShader:r3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Al=class extends Bn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new El,p={},y=t.getContextAttributes(),v=null,_=null,w=[],T=[],E=new he,R=null,M=new ht;M.viewport=new Ze;let b=new ht;b.viewport=new Ze;let P=[M,b],U=new Yo,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=w[X];return K===void 0&&(K=new As,w[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=w[X];return K===void 0&&(K=new As,w[X]=K),K.getGripSpace()},this.getHand=function(X){let K=w[X];return K===void 0&&(K=new As,w[X]=K),K.getHandSpace()};function N(X){let K=T.indexOf(X.inputSource);if(K===-1)return;let pe=w[K];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||o),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",J);for(let X=0;X<w.length;X++){let K=T[X];K!==null&&(T[X]=null,w[X].disconnect(K))}B=null,H=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(v),f=null,d=null,h=null,i=null,_=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",W),i.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ie=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?zs:Ss,Ie=y.stencil?Bs:yn);let ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Yt(d.textureWidth,d.textureHeight,{format:Gt,type:Dn,depthTexture:new ti(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Yt(f.framebufferWidth,f.framebufferHeight,{format:Gt,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(X){for(let K=0;K<X.removed.length;K++){let pe=X.removed[K],Ie=T.indexOf(pe);Ie>=0&&(T[Ie]=null,w[Ie].disconnect(pe))}for(let K=0;K<X.added.length;K++){let pe=X.added[K],Ie=T.indexOf(pe);if(Ie===-1){for(let ke=0;ke<w.length;ke++)if(ke>=T.length){T.push(pe),Ie=ke;break}else if(T[ke]===null){T[ke]=pe,Ie=ke;break}if(Ie===-1)break}let ge=w[Ie];ge&&ge.connect(pe)}}let k=new I,ee=new I;function ie(X,K,pe){k.setFromMatrixPosition(K.matrixWorld),ee.setFromMatrixPosition(pe.matrixWorld);let Ie=k.distanceTo(ee),ge=K.projectionMatrix.elements,ke=pe.projectionMatrix.elements,Et=ge[14]/(ge[10]-1),L=ge[14]/(ge[10]+1),mt=(ge[9]+1)/ge[5],Be=(ge[9]-1)/ge[5],Ue=(ge[8]-1)/ge[0],be=(ke[8]+1)/ke[0],gt=Et*Ue,Se=Et*be,Ge=Ie/(-Ue+be),Ut=Ge*-Ue;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ut),X.translateZ(Ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ge[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let St=Et+Ge,C=L+Ge,S=gt-Ut,z=Se+(Ie-Ut),Y=mt*L/C*St,$=Be*L/C*St;X.projectionMatrix.makePerspective(S,z,Y,$,St,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ve(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let K=X.near,pe=X.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),U.near=b.near=M.near=K,U.far=b.far=M.far=pe,(B!==U.near||H!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,H=U.far),U.layers.mask=X.layers.mask|6,M.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Ie=X.parent,ge=U.cameras;ve(U,Ie);for(let ke=0;ke<ge.length;ke++)ve(ge[ke],Ie);ge.length===2?ie(U,M,b):U.projectionMatrix.copy(M.projectionMatrix),Fe(X,U,Ie)};function Fe(X,K,pe){pe===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(X){return p[X]};let oe=null;function ye(X,K){if(u=K.getViewerPose(c||o),m=K,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ie=!1;pe.length!==U.cameras.length&&(U.cameras.length=0,Ie=!0);for(let L=0;L<pe.length;L++){let mt=pe[L],Be=null;if(f!==null)Be=f.getViewport(mt);else{let be=h.getViewSubImage(d,mt);Be=be.viewport,L===0&&(e.setRenderTargetTextures(_,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(_))}let Ue=P[L];Ue===void 0&&(Ue=new ht,Ue.layers.enable(L),Ue.viewport=new Ze,P[L]=Ue),Ue.matrix.fromArray(mt.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(mt.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Be.x,Be.y,Be.width,Be.height),L===0&&(U.matrix.copy(Ue.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ie===!0&&U.cameras.push(Ue)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let L=h.getDepthInformation(pe[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<pe.length;L++){let mt=pe[L].camera;if(mt){let Be=p[mt];Be||(Be=new Tr,p[mt]=Be);let Ue=h.getCameraImage(mt);Be.sourceTexture=Ue}}}}for(let pe=0;pe<w.length;pe++){let Ie=T[pe],ge=w[pe];Ie!==null&&ge!==void 0&&ge.update(Ie,K,c||o)}oe&&oe(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let Te=new Sf;Te.setAnimationLoop(ye),this.setAnimationLoop=function(X){oe=X},this.dispose=function(){}}},es=new xn,o3=new fe;function a3(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ll(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,es.copy(_),es.x*=-1,es.y*=-1,es.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(o3.makeRotationFromEuler(es)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function c3(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=i[y.id];_===void 0&&(m(y),_=u(y),i[y.id]=_,y.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(y,w);let T=e.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function u(y){let v=h();y.__bindingPointIndex=v;let _=s.createBuffer(),w=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],_=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,E=_.length;T<E;T++){let R=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,b=R.length;M<b;M++){let P=R[M];if(f(P,T,M,w)===!0){let U=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],H=0;for(let N=0;N<B.length;N++){let W=B[N],J=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,U+H,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,_,w){let T=y.value,E=v+"_"+_;if(w[E]===void 0)return typeof T=="number"||typeof T=="boolean"?w[E]=T:w[E]=T.clone(),!0;{let R=w[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(y){let v=y.uniforms,_=0,w=16;for(let E=0,R=v.length;E<R;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,P=M.length;b<P;b++){let U=M[b],B=Array.isArray(U.value)?U.value:[U.value];for(let H=0,N=B.length;H<N;H++){let W=B[H],J=x(W),k=_%w,ee=k%J.boundary,ie=k+ee;_+=ee,ie!==0&&w-ie<J.storage&&(_+=w-ie),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=J.storage}}}let T=_%w;return T>0&&(_+=w-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Ya=class{constructor(e={}){let{canvas:t=Yu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=$e;let T=0,E=0,R=null,M=-1,b=null,P=new Ze,U=new Ze,B=null,H=new de(0),N=0,W=t.width,J=t.height,k=1,ee=null,ie=null,ve=new Ze(0,0,W,J),Fe=new Ze(0,0,W,J),oe=!1,ye=new Mi,Te=!1,X=!1,K=new fe,pe=new I,Ie=new Ze,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Et(){return R===null?k:1}let L=n;function mt(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",j,!1),L===null){let F="webgl2";if(L=mt(F,A),L===null)throw mt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Be,Ue,be,gt,Se,Ge,Ut,St,C,S,z,Y,$,q,Re,se,we,Ee,te,ue,De,Ae,ce,He;function D(){Be=new E1(L),Be.init(),Ae=new i3(L,Be),Ue=new v1(L,Be,e,Ae),be=new t3(L,Be),Ue.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),gt=new C1(L),Se=new V2,Ge=new n3(L,Be,be,Se,Ue,Ae,gt),Ut=new M1(_),St=new T1(_),C=new Np(L),ce=new x1(L,C),S=new A1(L,C,gt,ce),z=new P1(L,S,C,gt),te=new I1(L,Ue,Ge),se=new y1(Se),Y=new H2(_,Ut,St,Be,Ue,ce,se),$=new a3(_,Se),q=new W2,Re=new J2(Be),Ee=new g1(_,Ut,St,be,z,f,l),we=new Q2(_,z,Ue),He=new c3(L,gt,Ue,be),ue=new _1(L,Be,gt),De=new R1(L,Be,gt),gt.programs=Y.programs,_.capabilities=Ue,_.extensions=Be,_.properties=Se,_.renderLists=q,_.shadowMap=we,_.state=be,_.info=gt}D();let ne=new Al(_,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(W,J,!1))},this.getSize=function(A){return A.set(W,J)},this.setSize=function(A,F,V=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,J=F,t.width=Math.floor(A*k),t.height=Math.floor(F*k),V===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(W*k,J*k).floor()},this.setDrawingBufferSize=function(A,F,V){W=A,J=F,k=V,t.width=Math.floor(A*V),t.height=Math.floor(F*V),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(ve)},this.setViewport=function(A,F,V,G){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,F,V,G),be.viewport(P.copy(ve).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(Fe)},this.setScissor=function(A,F,V,G){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,F,V,G),be.scissor(U.copy(Fe).multiplyScalar(k).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(A){be.setScissorTest(oe=A)},this.setOpaqueSort=function(A){ee=A},this.setTransparentSort=function(A){ie=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,V=!0){let G=0;if(A){let O=!1;if(R!==null){let Q=R.texture.format;O=Q===fa||Q===ua||Q===ha}if(O){let Q=R.texture.type,le=Q===Dn||Q===yn||Q===Fs||Q===Bs||Q===ca||Q===la,_e=Ee.getClearColor(),me=Ee.getClearAlpha(),Le=_e.r,Ne=_e.g,Ce=_e.b;le?(m[0]=Le,m[1]=Ne,m[2]=Ce,m[3]=me,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Le,x[1]=Ne,x[2]=Ce,x[3]=me,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),Ee.dispose(),q.dispose(),Re.dispose(),Se.dispose(),Ut.dispose(),St.dispose(),z.dispose(),ce.dispose(),He.dispose(),Y.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Fn),ne.removeEventListener("sessionend",dh),Ti.stop()};function re(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=gt.autoReset,F=we.enabled,V=we.autoUpdate,G=we.needsUpdate,O=we.type;D(),gt.autoReset=A,we.enabled=F,we.autoUpdate=V,we.needsUpdate=G,we.type=O}function j(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Z(A){let F=A.target;F.removeEventListener("dispose",Z),Me(F)}function Me(A){Oe(A),Se.remove(A)}function Oe(A){let F=Se.get(A).programs;F!==void 0&&(F.forEach(function(V){Y.releaseProgram(V)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,V,G,O,Q){F===null&&(F=ge);let le=O.isMesh&&O.matrixWorld.determinant()<0,_e=yd(A,F,V,G,O);be.setMaterial(G,le);let me=V.index,Le=1;if(G.wireframe===!0){if(me=S.getWireframeAttribute(V),me===void 0)return;Le=2}let Ne=V.drawRange,Ce=V.attributes.position,Ye=Ne.start*Le,ot=(Ne.start+Ne.count)*Le;Q!==null&&(Ye=Math.max(Ye,Q.start*Le),ot=Math.min(ot,(Q.start+Q.count)*Le)),me!==null?(Ye=Math.max(Ye,0),ot=Math.min(ot,me.count)):Ce!=null&&(Ye=Math.max(Ye,0),ot=Math.min(ot,Ce.count));let yt=ot-Ye;if(yt<0||yt===1/0)return;ce.setup(O,G,_e,V,me);let pt,ct=ue;if(me!==null&&(pt=C.get(me),ct=De,ct.setIndex(pt)),O.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*Et()),ct.setMode(L.LINES)):ct.setMode(L.TRIANGLES);else if(O.isLine){let Pe=G.linewidth;Pe===void 0&&(Pe=1),be.setLineWidth(Pe*Et()),O.isLineSegments?ct.setMode(L.LINES):O.isLineLoop?ct.setMode(L.LINE_LOOP):ct.setMode(L.LINE_STRIP)}else O.isPoints?ct.setMode(L.POINTS):O.isSprite&&ct.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))ct.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Pe=O._multiDrawStarts,xt=O._multiDrawCounts,et=O._multiDrawCount,on=me?C.get(me).bytesPerElement:1,os=Se.get(G).currentProgram.getUniforms();for(let an=0;an<et;an++)os.setValue(L,"_gl_DrawID",an),ct.render(Pe[an]/on,xt[an])}else if(O.isInstancedMesh)ct.renderInstances(Ye,yt,O.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,xt=Math.min(V.instanceCount,Pe);ct.renderInstances(Ye,yt,xt)}else ct.render(Ye,yt)};function lt(A,F,V){A.transparent===!0&&A.side===vt&&A.forceSinglePass===!1?(A.side=Pt,A.needsUpdate=!0,Zr(A,F,V),A.side=In,A.needsUpdate=!0,Zr(A,F,V),A.side=vt):Zr(A,F,V)}this.compile=function(A,F,V=null){V===null&&(V=A),p=Re.get(V),p.init(F),v.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==V&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let G=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let Q=O.material;if(Q)if(Array.isArray(Q))for(let le=0;le<Q.length;le++){let _e=Q[le];lt(_e,V,O),G.add(_e)}else lt(Q,V,O),G.add(Q)}),p=v.pop(),G},this.compileAsync=function(A,F,V=null){let G=this.compile(A,F,V);return new Promise(O=>{function Q(){if(G.forEach(function(le){Se.get(le).currentProgram.isReady()&&G.delete(le)}),G.size===0){O(A);return}setTimeout(Q,10)}Be.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let nt=null;function qn(A){nt&&nt(A)}function Fn(){Ti.stop()}function dh(){Ti.start()}let Ti=new Sf;Ti.setAnimationLoop(qn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(A){nt=A,ne.setAnimationLoop(A),A===null?Ti.stop():Ti.start()},ne.addEventListener("sessionstart",Fn),ne.addEventListener("sessionend",dh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(F),F=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,R),p=Re.get(A,v.length),p.init(F),v.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ye.setFromProjectionMatrix(K,Rn,F.reversedDepth),X=this.localClippingEnabled,Te=se.init(this.clippingPlanes,X),g=q.get(A,y.length),g.init(),y.push(g),ne.enabled===!0&&ne.isPresenting===!0){let Q=_.xr.getDepthSensingMesh();Q!==null&&ac(Q,F,-1/0,_.sortObjects)}ac(A,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ee,ie),ke=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ke&&Ee.addToRenderList(g,A),this.info.render.frame++,Te===!0&&se.beginShadows();let V=p.state.shadowsArray;we.render(V,A,F),Te===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){let Q=F.cameras;if(O.length>0)for(let le=0,_e=Q.length;le<_e;le++){let me=Q[le];mh(G,O,A,me)}ke&&Ee.render(A);for(let le=0,_e=Q.length;le<_e;le++){let me=Q[le];ph(g,A,me,me.viewport)}}else O.length>0&&mh(G,O,A,F),ke&&Ee.render(A),ph(g,A,F);R!==null&&E===0&&(Ge.updateMultisampleRenderTarget(R),Ge.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,F),ce.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Te===!0&&se.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ac(A,F,V,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ye.intersectsSprite(A)){G&&Ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);let le=z.update(A),_e=A.material;_e.visible&&g.push(A,le,_e,V,Ie.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ye.intersectsObject(A))){let le=z.update(A),_e=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ie.copy(A.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ie.copy(le.boundingSphere.center)),Ie.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(_e)){let me=le.groups;for(let Le=0,Ne=me.length;Le<Ne;Le++){let Ce=me[Le],Ye=_e[Ce.materialIndex];Ye&&Ye.visible&&g.push(A,le,Ye,V,Ie.z,Ce)}}else _e.visible&&g.push(A,le,_e,V,Ie.z,null)}}let Q=A.children;for(let le=0,_e=Q.length;le<_e;le++)ac(Q[le],F,V,G)}function ph(A,F,V,G){let O=A.opaque,Q=A.transmissive,le=A.transparent;p.setupLightsView(V),Te===!0&&se.setGlobalState(_.clippingPlanes,V),G&&be.viewport(P.copy(G)),O.length>0&&Kr(O,F,V),Q.length>0&&Kr(Q,F,V),le.length>0&&Kr(le,F,V),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function mh(A,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Yt(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Os:Dn,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let Q=p.state.transmissionRenderTarget[G.id],le=G.viewport||P;Q.setSize(le.z*_.transmissionResolutionScale,le.w*_.transmissionResolutionScale);let _e=_.getRenderTarget(),me=_.getActiveCubeFace(),Le=_.getActiveMipmapLevel();_.setRenderTarget(Q),_.getClearColor(H),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),ke&&Ee.render(V);let Ne=_.toneMapping;_.toneMapping=ci;let Ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Te===!0&&se.setGlobalState(_.clippingPlanes,G),Kr(A,V,G),Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ot=0,yt=F.length;ot<yt;ot++){let pt=F[ot],ct=pt.object,Pe=pt.geometry,xt=pt.material,et=pt.group;if(xt.side===vt&&ct.layers.test(G.layers)){let on=xt.side;xt.side=Pt,xt.needsUpdate=!0,gh(ct,V,G,Pe,xt,et),xt.side=on,xt.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q))}_.setRenderTarget(_e,me,Le),_.setClearColor(H,N),Ce!==void 0&&(G.viewport=Ce),_.toneMapping=Ne}function Kr(A,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,Q=A.length;O<Q;O++){let le=A[O],_e=le.object,me=le.geometry,Le=le.group,Ne=le.material;Ne.allowOverride===!0&&G!==null&&(Ne=G),_e.layers.test(V.layers)&&gh(_e,F,V,me,Ne,Le)}}function gh(A,F,V,G,O,Q){A.onBeforeRender(_,F,V,G,O,Q),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(_,F,V,G,A,Q),O.transparent===!0&&O.side===vt&&O.forceSinglePass===!1?(O.side=Pt,O.needsUpdate=!0,_.renderBufferDirect(V,F,G,O,A,Q),O.side=In,O.needsUpdate=!0,_.renderBufferDirect(V,F,G,O,A,Q),O.side=vt):_.renderBufferDirect(V,F,G,O,A,Q),A.onAfterRender(_,F,V,G,O,Q)}function Zr(A,F,V){F.isScene!==!0&&(F=ge);let G=Se.get(A),O=p.state.lights,Q=p.state.shadowsArray,le=O.state.version,_e=Y.getParameters(A,O.state,Q,F,V),me=Y.getProgramCacheKey(_e),Le=G.programs;G.environment=A.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(A.isMeshStandardMaterial?St:Ut).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",Z),Le=new Map,G.programs=Le);let Ne=Le.get(me);if(Ne!==void 0){if(G.currentProgram===Ne&&G.lightsStateVersion===le)return _h(A,_e),Ne}else _e.uniforms=Y.getUniforms(A),A.onBeforeCompile(_e,_),Ne=Y.acquireProgram(_e,me),Le.set(me,Ne),G.uniforms=_e.uniforms;let Ce=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=se.uniform),_h(A,_e),G.needsLights=bd(A),G.lightsStateVersion=le,G.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Ne,G.uniformsList=null,Ne}function xh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ws.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function _h(A,F){let V=Se.get(A);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function yd(A,F,V,G,O){F.isScene!==!0&&(F=ge),Ge.resetTextureUnits();let Q=F.fog,le=G.isMeshStandardMaterial?F.environment:null,_e=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:kt,me=(G.isMeshStandardMaterial?St:Ut).get(G.envMap||le),Le=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ne=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!V.morphAttributes.position,Ye=!!V.morphAttributes.normal,ot=!!V.morphAttributes.color,yt=ci;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=_.toneMapping);let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ct=pt!==void 0?pt.length:0,Pe=Se.get(G),xt=p.state.lights;if(Te===!0&&(X===!0||A!==b)){let $t=A===b&&G.id===M;se.setState(G,A,$t)}let et=!1;G.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==xt.state.version||Pe.outputColorSpace!==_e||O.isBatchedMesh&&Pe.batching===!1||!O.isBatchedMesh&&Pe.batching===!0||O.isBatchedMesh&&Pe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pe.instancing===!1||!O.isInstancedMesh&&Pe.instancing===!0||O.isSkinnedMesh&&Pe.skinning===!1||!O.isSkinnedMesh&&Pe.skinning===!0||O.isInstancedMesh&&Pe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pe.instancingMorph===!1&&O.morphTexture!==null||Pe.envMap!==me||G.fog===!0&&Pe.fog!==Q||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==se.numPlanes||Pe.numIntersection!==se.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Ne||Pe.morphTargets!==Ce||Pe.morphNormals!==Ye||Pe.morphColors!==ot||Pe.toneMapping!==yt||Pe.morphTargetsCount!==ct)&&(et=!0):(et=!0,Pe.__version=G.version);let on=Pe.currentProgram;et===!0&&(on=Zr(G,F,O));let os=!1,an=!1,er=!1,_t=on.getUniforms(),un=Pe.uniforms;if(be.useProgram(on.program)&&(os=!0,an=!0,er=!0),G.id!==M&&(M=G.id,an=!0),os||b!==A){be.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(L,"projectionMatrix",A.projectionMatrix),_t.setValue(L,"viewMatrix",A.matrixWorldInverse);let tn=_t.map.cameraPosition;tn!==void 0&&tn.setValue(L,pe.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&_t.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_t.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,an=!0,er=!0)}if(O.isSkinnedMesh){_t.setOptional(L,O,"bindMatrix"),_t.setOptional(L,O,"bindMatrixInverse");let $t=O.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),_t.setValue(L,"boneTexture",$t.boneTexture,Ge))}O.isBatchedMesh&&(_t.setOptional(L,O,"batchingTexture"),_t.setValue(L,"batchingTexture",O._matricesTexture,Ge),_t.setOptional(L,O,"batchingIdTexture"),_t.setValue(L,"batchingIdTexture",O._indirectTexture,Ge),_t.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&_t.setValue(L,"batchingColorTexture",O._colorsTexture,Ge));let fn=V.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&te.update(O,V,on),(an||Pe.receiveShadow!==O.receiveShadow)&&(Pe.receiveShadow=O.receiveShadow,_t.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(un.envMap.value=me,un.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),an&&(_t.setValue(L,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&Md(un,er),Q&&G.fog===!0&&$.refreshFogUniforms(un,Q),$.refreshMaterialUniforms(un,G,k,J,p.state.transmissionRenderTarget[A.id]),Ws.upload(L,xh(Pe),un,Ge)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ws.upload(L,xh(Pe),un,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_t.setValue(L,"center",O.center),_t.setValue(L,"modelViewMatrix",O.modelViewMatrix),_t.setValue(L,"normalMatrix",O.normalMatrix),_t.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let $t=G.uniformsGroups;for(let tn=0,cc=$t.length;tn<cc;tn++){let Ei=$t[tn];He.update(Ei,on),He.bind(Ei,on)}}return on}function Md(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function bd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,V){let G=Se.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=F,Se.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let V=Se.get(A);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};let Sd=L.createFramebuffer();this.setRenderTarget=function(A,F=0,V=0){R=A,T=F,E=V;let G=!0,O=null,Q=!1,le=!1;if(A){let me=Se.get(A);if(me.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(me.__hasExternalTextures)Ge.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ce=A.depthTexture;if(me.__boundDepthTexture!==Ce){if(Ce!==null&&Se.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(le=!0);let Ne=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?O=Ne[F][V]:O=Ne[F],Q=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?O=Se.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[V]:O=Ne,P.copy(A.viewport),U.copy(A.scissor),B=A.scissorTest}else P.copy(ve).multiplyScalar(k).floor(),U.copy(Fe).multiplyScalar(k).floor(),B=oe;if(V!==0&&(O=Sd),be.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&be.drawBuffers(A,O),be.viewport(P),be.scissor(U),be.setScissorTest(B),Q){let me=Se.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,me.__webglTexture,V)}else if(le){let me=F;for(let Le=0;Le<A.textures.length;Le++){let Ne=Se.get(A.textures[Le]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Le,Ne.__webglTexture,V,me)}}else if(A!==null&&V!==0){let me=Se.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,me.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(A,F,V,G,O,Q,le,_e=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){be.bindFramebuffer(L.FRAMEBUFFER,me);try{let Le=A.textures[_e],Ne=Le.format,Ce=Le.type;if(!Ue.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&V>=0&&V<=A.height-O&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e),L.readPixels(F,V,G,O,Ae.convert(Ne),Ae.convert(Ce),Q))}finally{let Le=R!==null?Se.get(R).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,F,V,G,O,Q,le,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me)if(F>=0&&F<=A.width-G&&V>=0&&V<=A.height-O){be.bindFramebuffer(L.FRAMEBUFFER,me);let Le=A.textures[_e],Ne=Le.format,Ce=Le.type;if(!Ue.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.bufferData(L.PIXEL_PACK_BUFFER,Q.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_e),L.readPixels(F,V,G,O,Ae.convert(Ne),Ae.convert(Ce),0);let ot=R!==null?Se.get(R).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,ot);let yt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ku(L,yt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Q),L.deleteBuffer(Ye),L.deleteSync(yt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,V=0){let G=Math.pow(2,-V),O=Math.floor(A.image.width*G),Q=Math.floor(A.image.height*G),le=F!==null?F.x:0,_e=F!==null?F.y:0;Ge.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,le,_e,O,Q),be.unbindTexture()};let wd=L.createFramebuffer(),Td=L.createFramebuffer();this.copyTextureToTexture=function(A,F,V=null,G=null,O=0,Q=null){Q===null&&(O!==0?(Ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=O,O=0):Q=0);let le,_e,me,Le,Ne,Ce,Ye,ot,yt,pt=A.isCompressedTexture?A.mipmaps[Q]:A.image;if(V!==null)le=V.max.x-V.min.x,_e=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Le=V.min.x,Ne=V.min.y,Ce=V.isBox3?V.min.z:0;else{let fn=Math.pow(2,-O);le=Math.floor(pt.width*fn),_e=Math.floor(pt.height*fn),A.isDataArrayTexture?me=pt.depth:A.isData3DTexture?me=Math.floor(pt.depth*fn):me=1,Le=0,Ne=0,Ce=0}G!==null?(Ye=G.x,ot=G.y,yt=G.z):(Ye=0,ot=0,yt=0);let ct=Ae.convert(F.format),Pe=Ae.convert(F.type),xt;F.isData3DTexture?(Ge.setTexture3D(F,0),xt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ge.setTexture2DArray(F,0),xt=L.TEXTURE_2D_ARRAY):(Ge.setTexture2D(F,0),xt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let et=L.getParameter(L.UNPACK_ROW_LENGTH),on=L.getParameter(L.UNPACK_IMAGE_HEIGHT),os=L.getParameter(L.UNPACK_SKIP_PIXELS),an=L.getParameter(L.UNPACK_SKIP_ROWS),er=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ce);let _t=A.isDataArrayTexture||A.isData3DTexture,un=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let fn=Se.get(A),$t=Se.get(F),tn=Se.get(fn.__renderTarget),cc=Se.get($t.__renderTarget);be.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,cc.__webglFramebuffer);for(let Ei=0;Ei<me;Ei++)_t&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,O,Ce+Ei),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(F).__webglTexture,Q,yt+Ei)),L.blitFramebuffer(Le,Ne,le,_e,Ye,ot,le,_e,L.DEPTH_BUFFER_BIT,L.NEAREST);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||Se.has(A)){let fn=Se.get(A),$t=Se.get(F);be.bindFramebuffer(L.READ_FRAMEBUFFER,wd),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,Td);for(let tn=0;tn<me;tn++)_t?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fn.__webglTexture,O,Ce+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fn.__webglTexture,O),un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,Q,yt+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,Q),O!==0?L.blitFramebuffer(Le,Ne,le,_e,Ye,ot,le,_e,L.COLOR_BUFFER_BIT,L.NEAREST):un?L.copyTexSubImage3D(xt,Q,Ye,ot,yt+tn,Le,Ne,le,_e):L.copyTexSubImage2D(xt,Q,Ye,ot,Le,Ne,le,_e);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else un?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(xt,Q,Ye,ot,yt,le,_e,me,ct,Pe,pt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(xt,Q,Ye,ot,yt,le,_e,me,ct,pt.data):L.texSubImage3D(xt,Q,Ye,ot,yt,le,_e,me,ct,Pe,pt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Q,Ye,ot,le,_e,ct,Pe,pt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Q,Ye,ot,pt.width,pt.height,ct,pt.data):L.texSubImage2D(L.TEXTURE_2D,Q,Ye,ot,le,_e,ct,Pe,pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,et),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,on),L.pixelStorei(L.UNPACK_SKIP_PIXELS,os),L.pixelStorei(L.UNPACK_SKIP_ROWS,an),L.pixelStorei(L.UNPACK_SKIP_IMAGES,er),Q===0&&F.generateMipmaps&&L.generateMipmap(xt),be.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),be.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,be.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Cl=[[-6,14,506,"gate"],[-14,27,438],[-50,41,371],[-61,16,302],[-34,41,244],[4,78,182,"arcade"],[10,59,120],[-8,25,57,"hall"],[-41,16,5],[-92,31,-15],[-149,58,12,"medicine"],[-185,52,88],[-228,33,158],[-254,22,214,"canteen"],[-257,23,263],[-276,37,308],[-329,58,330],[-384,68,291],[-417,61,223,"graduate"],[-387,39,127],[-354,27,44,"garden"],[-344,49,-46],[-388,57,-128],[-390,68,-210,"west"],[-326,58,-268],[-247,56,-251],[-199,25,-184,"lattice"],[-155,46,-118],[-97,58,-98,"beacon"],[-12,65,-112],[3,61,-194],[-16,30,-285],[-10,18,-351,"north"],[53,36,-396],[134,56,-387],[218,45,-339,"training"],[311,37,-305],[393,57,-302],[452,60,-249,"college"],[437,48,-181],[379,51,-133],[327,33,-88,"research"],[312,20,-16],[329,41,64,"stadium"],[386,47,126],[438,36,161],[458,14,222,"field"],[426,22,272],[337,49,271],[248,23,273,"eastWater"],[176,34,320],[126,64,390,"conference"],[121,50,466],[93,24,535],[38,13,555],[5,11,539]],Un=new I(0,1,0),Ja=new bi(Cl.map(([s,e,t])=>new I(s,e,t)),!0);Ja.arcLengthDivisions=Cl.length*256;var l3=Ja.getLengths(),Tt=Ja.getLength(),hn=s=>Ja.getPointAt(ft.euclideanModulo(s,Tt)/Tt),Za={};Cl.forEach((s,e)=>{s[3]&&(Za[s[3]]=l3[e*256])});var h3=[["gate","南门 · 校前广场","SOUTH GATE",0,186,[-6,1,360],.17,[-6,9,476]],["arcade","学术环","ACADEMIC RING",94,72,[-83,20,95],.86],["hall","学术会堂","ACADEMIC HALL",65,83,[55,11,-23],.97],["medicine","基础医学楼","BASIC MEDICINE",52,86,[-152,23,124],.53],["canteen","C 区食堂","C17  /  C18  DINING",65,71,[-212,10,272],.9,[-229,10,253]],["graduate","C 区研究生宿舍","GRADUATE RESIDENCES",93,81,[-346,30,165],.77],["garden","讲席教授公寓","GARDEN RESIDENCES",72,63,[-403,9,27],.56],["west","F 区公寓","F DISTRICT",118,84,[-347,33,-241],.78],["lattice","西侧水环","WEST WATERWAY",76,35,[-185,0,-165],.17],["beacon","图书中心 · 标志塔","LIBRARY  /  BEACON",103,119,[-36,53,-201],.98],["north","北门","NORTH GATE",100,87,[-6,9,-497],.65],["training","实验实训楼","LABS  /  TRAINING",117,53,[239,22,-397],.53],["college","H 区本科生书院","RESIDENTIAL COLLEGES",111,96,[418,20,-206],.79],["research","科研中心","RESEARCH CENTER",86,45,[227,23,-75],.68],["stadium","综合体育馆","SPORTS CENTER",94,79,[425,16,54],.92],["field","操场","ATHLETICS FIELD",134,52,[446,0,246],.57,[456,0,217]],["eastWater","东侧水环","EAST WATERWAY",80,69,[210,1,278],.17],["conference","学术交流中心","CONFERENCE CENTER",95,77,[177,24,444],.91,[166,16,453]]],u3=new Set(["gate","garden","lattice","field","eastWater","west"]),Cf=h3.map(([s,e,t,n,i,r,o,a=r])=>({id:s,name:e,subtitle:t,area:u3.has(s),start:Za[s]-n,end:Za[s]+i,center:Za[s],aim:new I(...r),pin:new I(...a),focus:o})),If=Cf,Rf=s=>ft.smootherstep(s,0,1);function $a(s){let e=Cf.find(i=>s>=i.start&&s<i.end);if(!e)return null;let t=(e.end-e.start)*.43,n=Rf((s-e.start)/t)*Rf((e.end-s)/t);return{stop:e,weight:n,progress:(s-e.start)/(e.end-e.start)}}function hi(s){let e=hn(s),t=hn(s+1).sub(hn(s-1)).normalize(),n=t.clone().cross(Un).normalize(),i=hn(s+15).add(hn(s-15)).addScaledVector(e,-2).dot(n);n.applyAxisAngle(t,.58*Math.tanh(i*.24));let r=n.clone().cross(t);return{p:e,forward:t,right:n,normal:r,rot:new Mt().setFromRotationMatrix(new fe().makeBasis(n,r,t.clone().negate()))}}function f3(s){let{p:e,normal:t,forward:n}=hi(s),i=e.clone().addScaledVector(t,2.08),r=hn(s+17).addScaledVector(t,1.26).sub(i).normalize();if(s>Tt-216){let p=ft.smootherstep(s,Tt-216,Tt-104)*(1-ft.smootherstep(s,Tt-56,Tt)),y=new I(-6,9,480).sub(i).normalize(),v=new Mt().setFromUnitVectors(r,y);r.applyQuaternion(new Mt().slerp(v,.83*p))}let o=$a(s),a=t.clone().lerp(Un,.43);if(!o||!o.stop.focus)return{direction:r,roll:a,zoom:0};let{stop:l,weight:c}=o,u=l.aim.clone().sub(i).normalize(),h=new Mt().setFromUnitVectors(r,u),d=2*Math.acos(ft.clamp(h.w,-1,1)),f=ft.smoothstep(u.dot(n),-.88,-.24),m=c*l.focus*f,x=m*Math.min(1,1.52/Math.max(d,.001));r.applyQuaternion(new Mt().slerp(h,x)),a.lerp(Un,m);let g=l.id==="beacon"||l.id==="college"?.26:1;return{direction:r,roll:a,zoom:m*g}}function Pf(){let s=Math.ceil(Tt/2),e=Array.from({length:s},(n,i)=>f3(Tt*i/s)),t=e.map((n,i)=>{let r=new I,o=new I,a=0,l=0;for(let c=-24;c<=24;c++){let u=e[(i+c+s)%s],h=Math.exp(-.5*(c/8.6)**2);r.addScaledVector(u.direction,h),o.addScaledVector(u.roll,h),a+=h*u.zoom,l+=h}return{direction:r.normalize(),roll:o.normalize(),zoom:a/l}});return(n,i,r)=>{let o=n*s/Tt,a=t[Math.floor(o)],l=t[(Math.floor(o)+1)%s],c=o%1,u=ft.lerp(a.zoom,l.zoom,c);return i.fov=ft.lerp(65+r*.25,55,u),i.up.lerpVectors(a.roll,l.roll,c),new I().lerpVectors(a.direction,l.direction,c).add(i.position)}}var qr=new I;function bn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;qr.copy(e),qr[n]=0,qr.normalize();let c=.5*o/(o+a),u=1-qr.angleTo(s)/l;return Math.sign(qr[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ja=class s extends Ht{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,u=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new I,g=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[y+0]=bn(x,c,"z","y",r,n),f[y+1]=1-bn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[y+0]=1-bn(x,c,"z","y",r,n),f[y+1]=1-bn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[y+0]=1-bn(x,c,"x","z",r,e),f[y+1]=bn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-bn(x,c,"x","z",r,e),f[y+1]=1-bn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-bn(x,c,"x","y",r,e),f[y+1]=1-bn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[y+0]=bn(x,c,"x","y",r,e),f[y+1]=1-bn(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Qa=(...s)=>new I(...s);function Zs(s,e=5724247){let t=new Ir({color:s,shininess:52,specular:e});return t.userData.track=!0,t}var Ys=Zs(14237473),Ks=Zs(1188920,3160386),ec=Zs(9610926,16777215),Lf=Zs(15656401),Il=new Bt({color:16764267}),Pl=new Bt({color:14745599}),qs=Zs(1185825,2369071),d3=Math.ceil(Tt/1.28),Df=19;function Uf(s){let e=Zs(3560040),t=new ut,n=new Vt(1,1,1,10),i=d3;function r(w,T){w.setMatrixAt(w.count++,T)}function o(w,T,E){let R=new Ct(w,T,E);return s.add(R),R.count=0,R}let a=o(n,ec,2*i),l=o(n,Ys,2*i),c=o(new Ht(2.06,.108,.173),Ks,i),u=o(new Ht(1.96,.031,.083),Il,Math.ceil(i/8)),h=o(n,Ys,i),d=o(new Vt(1,1,1,6),Ks,2*i),f=Math.ceil(i/Df),m=o(n,e,f*4),x=o(n,ec,f),g=o(n,Pl,f);function p(w,T,E,R){let M=E.clone().sub(T);t.position.lerpVectors(T,E,.5),t.scale.set(R,M.length()+.006,R),t.quaternion.setFromUnitVectors(Un,M.normalize()),t.updateMatrix(),r(w,t.matrix)}let y=(w,T,E)=>w.p.clone().addScaledVector(w.right,T).addScaledVector(w.normal,E),v=Qa(1,1,1),_=hi(0);for(let w=0;w<i;w++){let T=hi((w+1)*Tt/i);for(let E of[-1,1])p(a,y(_,E*.88,0),y(T,E*.88,0),.078),p(l,y(_,E*.88,-.13),y(T,E*.88,-.13),.105),p(d,y(_,E*.82,-.22),y(T,0,-.72),.054);if(p(h,y(_,0,-.72),y(T,0,-.72),.19),r(c,new fe().compose(y(_,0,-.215),_.rot,v)),w%8===0&&r(u,new fe().compose(y(_,0,-.149),_.rot,v)),w%Df===0){let E=y(_,0,-.75).addScaledVector(Un,-4.6),R=M=>E.clone().addScaledVector(Un,M);if(Math.abs(E.x-455.24)<36&&Math.abs(E.z-195.53)<54)for(let M of[-1,1]){let b=Qa(455.24+44*M,0,E.z);p(m,E,b,.39)}else p(m,E,Qa(E.x,-4,E.z),.36);for(let M of[-1,1])p(m,R(-.18),y(hi(w*Tt/i+M*3.8),0,-.72),.19);p(x,R(-.98),R(-.46),.41),p(g,R(-.9),R(-.77),.416)}_=T}}function Nf(){let s=new Rt;function e(i,r,o,a,l){let c=new je(i,r);return c.position.set(o,a,l),s.add(c),c}function t(i,r,o,a,l,c,u,h=.035){return e(new ja(a,l,c,2,h),u,i,r,o)}function n(i,r,o){let a=new bi(i.map(l=>Qa(...l)));return e(new Cr(a,32,r,12,!1),o,0,0,0)}t(0,.37,0,1.91,.33,2.7,Ks,.13),t(0,.56,0,2,.38,2.71,Ys,.16),t(0,.74,-1.07,1.96,.54,.56,Ys,.19).rotation.x=-.21,t(0,.915,-1.08,1.85,.27,.46,Ks,.13),t(0,.77,-1.356,1.55,.063,.038,Pl),t(0,.6,1.31,1.75,.21,.12,qs),t(0,.67,1.36,.86,.04,.04,Il);for(let i of[-1,1]){let r=i*.925;t(r,.8,0,.17,.59,2.5,Ys,.076),t(r,1.05,0,.19,.12,2.25,Lf,.05),t(r*1.09,.64,0,.026,.064,2.29,Lf),t(r*.69,.55,1.37,.4,.073,.043,Pl);let o=i*.432;t(o,.794,.23,.74,.19,1.12,qs,.093),t(o,1.274,.77,.785,1.07,.259,Ks,.126).rotation.x=.15,t(o,1.65,.85,.66,.467,.3,Ys,.13),t(o,1.66,.74,.52,.36,.16,qs,.08);for(let a of[-1,1]){let l=o+a*.266;n([[l,1.51,.77],[l,1.55,.49],[l,1.22,.23],[l,1.07,.12],[l,.84,.17]],.071,qs);let c=a*.93;e(new Vt(.16,.16,.23,20),qs,r*.95,.238,c).rotation.z=Math.PI/2,e(new Vt(.105,.105,.24,20),ec,r*.95,.238,c).rotation.z=Math.PI/2}}n([[-.78,.79,-.86],[-.71,1.086,-.91],[-.55,1.132,-.92],[0,1.14,-.92],[.55,1.132,-.92],[.71,1.086,-.91],[.78,.79,-.86]],.038,ec);for(let i of[-1,1]){let r=.389*i;e(new Vt(.054,.054,.32,20),qs,r,1.138,-.92).rotation.z=Math.PI/2;for(let o of[-.167,.167])e(new Vt(.056,.056,.019,20),Il,r+o,1.138,-.92).rotation.z=Math.PI/2;for(let o=0;o<11;o++)e(new Vt(.056,.056,.008,18),Ks,r+(o-5)*.026,1.138,-.92).rotation.z=Math.PI/2}return s}var p3="#0a1f2e",tc="#d4ff62";function m3(s,e,t,n,i,r=0){s.save(),s.translate(e,t),s.font='900 23px "Noto Sans CJK SC", sans-serif';let o=Math.max(138,s.measureText(n).width+37,i.length*6.9+26);return s.fillStyle=p3+"ec",s.beginPath(),s.moveTo(0,0),s.lineTo(o,0),s.lineTo(o,43),s.lineTo(o-12,55),s.lineTo(0,55),s.closePath(),s.fill(),s.fillStyle=tc,s.fillRect(0,0,3,55),s.fillStyle="#fff",s.textAlign="left",s.fillText(n,14,28),s.fillStyle=tc,s.font="bold 9.5px Arial,sans-serif",s.letterSpacing="1.2px",s.fillText(i,15,44,o-27),s.fillRect(0,53,(o-12)*r,2),s.restore(),o}function Ff(s,e,t,n,{stop:i,weight:r,progress:o},a,l){if(r<=0)return;if(s.save(),s.shadowBlur=0,s.globalAlpha=Math.min(1,r*3.5),i.area){let v=Math.max(25,e*.046),_=t*.68;s.translate(v,_+(1-r)*6),t>e&&s.scale(1.38,1.38),s.shadowColor="#081623",s.shadowBlur=7,s.shadowOffsetY=1,s.font='900 23px "Noto Sans CJK SC", sans-serif',s.fillStyle="#ffffff",s.textAlign="left";let w=s.measureText(i.name).width+34,T=s.createLinearGradient(0,0,w+43,0);T.addColorStop(0,"#0a1f2eef"),T.addColorStop(1,"#0a1f2e00"),s.fillStyle=T,s.fillRect(0,-5,w+43,43),s.fillStyle=tc,s.fillRect(0,-5,3,43),s.fillStyle="#fff",s.fillText(i.name,13,25),s.restore();return}let c=i.pin.clone().project(n),u=(c.x+1)*e/2,h=(1-c.y)*t/2,d=a&&i.focus>.4&&c.z<1&&c.z>0&&u>22&&u<e-22&&h>l+4&&h<t*.73,m=t>e?1.47:1,x=Math.max(25,e*.046),p=(a&&i.focus>.4?Math.max(l+4,t*.202):t*.62)+(1-r)*9;s.save(),s.translate(x,p),s.scale(m,m);let y=m3(s,0,0,i.name,i.subtitle,o)*m;if(s.restore(),d&&u>x+y+18&&r>.65){s.globalAlpha*=Math.min(1,(r-.65)/.22,(t*.73-h)/22,(u-x-y-18)/26);let v=x+y,_=p+20*m;s.lineWidth=1.25,s.lineJoin="round",s.strokeStyle="#ffffffec",s.shadowColor="#001328",s.shadowBlur=4,s.beginPath(),s.moveTo(v,_),s.lineTo(v+(u-v)*.5,_),s.lineTo(u,h),s.stroke();let w=o*3%1;s.strokeStyle=tc,s.lineWidth=1.8,s.beginPath(),s.arc(u,h,7,0,Math.PI*2),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.arc(u,h,3,0,Math.PI*2),s.fill(),s.globalAlpha*=1-w,s.beginPath(),s.arc(u,h,10+12*w,0,Math.PI*2),s.stroke()}s.restore()}var Of={fps:60,distance:[0,.00667,.02,.04,.06667,.1,.14,.18667,.24,.3,.36667,.44,.52,.60667,.7,.8,.90667,1.02,1.14,1.26667,1.4,1.54,1.68667,1.84,2,2.16667,2.34,2.52,2.70666,2.89999,3.09997,3.30661,3.5199,3.73983,3.9664,4.1996,4.43943,4.68586,4.9389,5.19852,5.46472,5.73748,6.01678,6.3026,6.59493,6.89374,7.19901,7.51071,7.82883,8.15332,8.48417,8.82134,9.1648,9.51451,9.87044,10.23255,10.60079,10.97514,11.35554,11.74195,12.13433,12.53262,12.93678,13.34676,13.7625,14.18396,14.61108,15.0438,15.48207,15.92584,16.37505,16.82963,17.28954,17.75471,18.22509,18.70062,19.18124,19.6669,20.15755,20.65312,21.15357,21.65885,22.1689,22.68368,23.20315,23.72726,24.25598,24.78926,25.32709,25.86942,26.41624,26.96753,27.52327,28.08346,28.64809,29.21717,29.79069,30.36866,30.95107,31.53793,32.12923,32.72497,33.32516,33.92979,34.53887,35.15239,35.77036,36.39277,37.01963,37.65093,38.28667,38.92686,39.5715,40.22057,40.8741,41.53206,42.19447,42.86133,43.53263,44.20837,44.88856,45.5732,46.26228,46.9558,47.65376,48.35618,49.06303,49.77433,50.49008,51.21027,51.9349,52.66398,53.3975,54.13547,54.87788,55.62473,56.37603,57.13178,57.89197,58.6566,59.42568,60.19908,60.97645,61.75745,62.54178,63.32917,64.11935,64.9121,65.7072,66.50446,67.30369,68.10473,68.90744,69.71167,70.51729,71.32419,72.13227,72.94142,73.75155,74.56259,75.37446,76.18708,77.0004,77.81436,78.6289,79.44398,80.25955,81.07557,81.892,82.70881,83.52597,84.34344,85.16121,85.97924,86.79752,87.61602,88.43473,89.25363,90.0727,90.89193,91.7113,92.53081,93.35044,94.17018,94.99002,95.80996,96.62998,97.45009,98.27026,99.0905,99.91081,100.73117,101.55158,102.37203,103.19253,104.01307,104.83364,105.65425,106.47489,107.29556,108.11625,108.93696,109.7577,110.57846,111.39923,112.22002,113.04083,113.86164,114.68248,115.50332,116.32418,117.14504,117.96591,118.78679,119.60768,120.42858,121.24948,122.07039,122.8913,123.71222,124.53314,125.35407,126.175,126.99594,127.81687,128.63781,129.45876,130.2797,131.10065,131.9216,132.74255,133.5635,134.38446,135.20541,136.02637,136.84733,137.66829,138.48925,139.31021,140.13117,140.95214,141.7731,142.59407,143.41505,144.23608,145.05718,145.87836,146.69965,147.52106,148.34263,149.16436,149.9863,150.80846,151.63088,152.45357,153.27654,154.0998,154.92338,155.74727,156.57148,157.39602,158.22088,159.04606,159.87158,160.69741,161.52357,162.35004,163.17682,164.00391,164.8313,165.65898,166.48694,167.31519,168.1437,168.97248,169.80151,170.63079,171.46031,172.29006,173.12002,173.95021,174.78059,175.61117,176.44194,177.27289,178.10401,178.93529,179.76673,180.59831,181.43003,182.26188,183.09385,183.92594,184.75813,185.59042,186.4228,187.25541,188.08851,188.92234,189.75712,190.59302,191.43022,192.26887,193.10909,193.951,194.79472,195.64033,196.48794,197.33762,198.18945,199.04349,199.89979,200.75842,201.61941,202.48282,203.34867,204.21701,205.08785,205.96122,206.83714,207.71563,208.59671,209.48038,210.36666,211.25543,212.14618,213.03841,213.93168,214.82556,215.71967,216.61365,217.50717,218.39992,219.29162,220.18199,221.0708,221.95781,222.8428,223.72559,224.60607,225.48413,226.35966,227.23258,228.10279,228.97022,229.83478,230.6964,231.55498,232.41045,233.26273,234.11174,234.95741,235.79975,236.63876,237.47444,238.30678,239.13578,239.96146,240.7838,241.60281,242.41848,243.23083,244.03983,244.84551,245.64785,246.44686,247.24253,248.03487,248.82388,249.60956,250.3919,251.17091,251.94658,252.71892,253.48793,254.25361,255.01595,255.77496,256.53063,257.28297,258.03198,258.77765,259.52,260.259,260.99468,261.72702,262.45603,263.1817,263.90404,264.62305,265.33873,266.05107,266.76008,267.46575,268.16809,268.8671,269.56278,270.25512,270.94413,271.6298,272.31214,272.99115,273.66683,274.33917,275.00817,275.67385,276.33619,276.9952,277.65087,278.30322,278.95222,279.5979,280.24024,280.87925,281.51492,282.14726,282.77627,283.40195,284.02429,284.6433,285.25897,285.87131,286.48032,287.086,287.68834,288.28735,288.88302,289.47536,290.06437,290.65004,291.23239,291.81139,292.38707,292.95941,293.52842,294.09409,294.65643,295.21554,295.77168,296.32509,296.87602,297.42466,297.9712,298.51583,299.05869,299.59994,300.13971,300.67813,301.2153,301.75133,302.28632,302.82035,303.3535,303.88585,304.41746,304.9484,305.47872,306.00846,306.53769,307.06644,307.59475,308.12266,308.65021,309.17742,309.70431,310.23093,310.75728,311.2834,311.8093,312.335,312.86051,313.38586,313.91106,314.43611,314.96103,315.48584,316.01053,316.53513,317.05964,317.58406,318.1084,318.63268,319.15688,319.68104,320.20513,320.72918,321.25318,321.77714,322.30106,322.82495,323.3488,323.87262,324.39642,324.92019,325.44394,325.96767,326.49138,327.01507,327.53875,328.06241,328.58606,329.1097,329.63332,330.15693,330.68054,331.20414,331.72772,332.2513,332.77488,333.29845,333.82201,334.34556,334.86912,335.39266,335.91621,336.43975,336.96329,337.48682,338.01035,338.53388,339.0574,339.58093,340.10445,340.62797,341.15149,341.67501,342.19852,342.72203,343.24555,343.76906,344.29257,344.81608,345.33959,345.8631,346.38661,346.91011,347.43362,347.95713,348.48063,349.00414,349.52764,350.05114,350.57465,351.09815,351.62166,352.14516,352.66866,353.19216,353.71567,354.23917,354.76267,355.28617,355.80967,356.33317,356.85668,357.38018,357.90368,358.42718,358.95068,359.47418,359.99768,360.52118,361.04468,361.56818,362.09168,362.61518,363.13869,363.66219,364.18569,364.70919,365.23269,365.75619,366.27969,366.80319,367.32669,367.85019,368.37369,368.89719,369.42069,369.94419,370.46769,370.99119,371.51469,372.03819,372.56169,373.08519,373.60869,374.13219,374.65569,375.17919,375.70269,376.22619,376.74969,377.27319,377.79669,378.32019,378.84369,379.36719,379.89069,380.41419,380.93769,381.46119,381.98469,382.50819,383.03169,383.55519,384.07869,384.60219,385.12569,385.64919,386.17269,386.69619,387.21969,387.74319,388.26669,388.79019,389.31369,389.83719,390.36069,390.88419,391.40769,391.93119,392.45469,392.97819,393.50169,394.02519,394.54869,395.07219,395.59569,396.11919,396.64269,397.16619,397.68969,398.21319,398.73669,399.26019,399.78369,400.30719,400.83069,401.35419,401.87769,402.40119,402.92469,403.44819,403.97169,404.49519,405.01869,405.54219,406.06569,406.58919,407.11269,407.63619,408.15969,408.68319,409.20669,409.73019,410.25369,410.77719,411.30069,411.82419,412.34769,412.87119,413.39469,413.91819,414.44169,414.96519,415.48869,416.01219,416.53569,417.05919,417.58269,418.10619,418.62969,419.15319,419.67669,420.20019,420.72369,421.24719,421.77069,422.29419,422.81769,423.34119,423.86469,424.38819,424.91169,425.43519,425.95869,426.48219,427.00569,427.52919,428.05269,428.57619,429.09969,429.62319,430.14669,430.67019,431.19369,431.71719,432.24069,432.76419,433.28769,433.81119,434.33469,434.85819,435.38169,435.90519,436.42869,436.95219,437.47569,437.99919,438.52269,439.04619,439.56969,440.09319,440.61669,441.14019,441.66369,442.18719,442.71069,443.23419,443.75769,444.28119,444.80469,445.32819,445.85169,446.37519,446.89869,447.42219,447.94236,448.45919,448.97269,449.48286,449.98969,450.49319,450.99336,451.49019,451.98369,452.47387,452.96102,453.44537,453.92717,454.40663,454.88395,455.35929,455.83283,456.30472,456.77509,457.24408,457.71179,458.17833,458.6438,459.10829,459.57188,460.03465,460.49666,460.95798,461.41867,461.87877,462.33834,462.79742,463.25605,463.71427,464.17211,464.62961,465.08679,465.54368,466.00031,466.45669,466.91285,467.3688,467.82457,468.28016,468.7356,469.19089,469.64605,470.10108,470.55601,471.01083,471.46556,471.92021,472.37477,472.82927,473.28369,473.73806,474.19237,474.64663,475.10084,475.55501,476.00915,476.46324,476.9173,477.37134,477.82534,478.27932,478.73328,479.18721,479.64112,480.09502,480.5489,481.00277,481.45662,481.91046,482.36429,482.8181,483.27191,483.72571,484.1795,484.63328,485.08706,485.54083,485.99459,486.44835,486.9021,487.35585,487.8096,488.26334,488.71708,489.17081,489.62454,490.07827,490.532,490.98572,491.43944,491.89316,492.34688,492.8006,493.25432,493.70803,494.16174,494.61546,495.06917,495.52288,495.97659,496.4303,496.884,497.33771,497.79142,498.24512,498.69883,499.15253,499.60624,500.05994,500.51365,500.96735,501.42105,501.87476,502.32846,502.78216,503.23586,503.68957,504.14327,504.59697,505.05067,505.50437,505.95808,506.41178,506.86548,507.31918,507.77288,508.22658,508.68028,509.13398,509.58768,510.04138,510.49508,510.94878,511.40249,511.85619,512.30989,512.76359,513.21729,513.67099,514.12469,514.57839,515.03209,515.48579,515.93949,516.39319,516.84689,517.30059,517.75429,518.20799,518.66169,519.11539,519.56909,520.02279,520.47649,520.93019,521.38389,521.83759,522.29129,522.74499,523.19869,523.65239,524.10609,524.55979,525.01349,525.46719,525.92089,526.37459,526.82829,527.28199,527.73569,528.18939,528.64309,529.09679,529.55049,530.00419,530.45789,530.91159,531.36529,531.81899,532.27269,532.72639,533.18009,533.63379,534.08749,534.54119,534.99489,535.44859,535.90229,536.35599,536.80969,537.26339,537.71709,538.17079,538.62449,539.07819,539.53189,539.98559,540.43929,540.89299,541.34669,541.80039,542.25409,542.70779,543.16149,543.61519,544.06889,544.52259,544.97629,545.42999,545.88369,546.33739,546.79109,547.24479,547.69849,548.15219,548.60589,549.05959,549.51329,549.96699,550.42069,550.87439,551.32809,551.78179,552.23549,552.68919,553.14289,553.59659,554.05029,554.50399,554.95769,555.41139,555.86509,556.31879,556.77249,557.22619,557.67989,558.13359,558.58729,559.04099,559.49469,559.94839,560.40209,560.85579,561.30949,561.76319,562.21689,562.67059,563.12429,563.57799,564.03169,564.48539,564.93909,565.39279,565.84649,566.30019,566.75389,567.20759,567.66129,568.11499,568.56869,569.02239,569.47609,569.92979,570.38349,570.83719,571.29089,571.74459,572.19829,572.65199,573.10569,573.55939,574.01309,574.46679,574.92049,575.37419,575.82789,576.28159,576.73529,577.18899,577.64269,578.09639,578.55009,579.00379,579.45749,579.91119,580.36489,580.81859,581.27229,581.72599,582.17969,582.63339,583.08709,583.54079,583.99449,584.44819,584.90189,585.35559,585.80929,586.26299,586.71669,587.17039,587.62409,588.07779,588.53149,588.98519,589.43889,589.89259,590.34629,590.79999,591.25369,591.70739,592.16109,592.61479,593.06849,593.52219,593.97589,594.42959,594.88329,595.33699,595.79069,596.24439,596.69809,597.15179,597.60549,598.05919,598.51289,598.96662,599.42058,599.87497,600.32998,600.78575,601.24244,601.70019,602.1591,602.6193,603.08089,603.54395,604.00858,604.47485,604.94284,605.41259,605.88419,606.35766,606.83308,607.31048,607.78989,608.27137,608.75494,609.24063,609.72848,610.2185,610.71073,611.20517,611.70186,612.20082,612.70205,613.20558,613.71142,614.21961,614.73016,615.24309,615.75842,616.27619,616.79641,617.3191,617.8443,618.37199,618.90218,619.43488,619.97007,620.50777,621.04796,621.59066,622.13585,622.68355,623.23374,623.78644,624.34163,624.89933,625.45952,626.02222,626.58741,627.15511,627.7253,628.298,628.87319,629.45089,630.03108,630.61378,631.19897,631.78666,632.37686,632.96955,633.56475,634.16244,634.76264,635.36533,635.97053,636.57822,637.18842,637.80111,638.41631,639.034,639.6542,640.27689,640.90209,641.52978,642.15998,642.79267,643.42787,644.06556,644.70576,645.34845,645.99365,646.64134,647.29153,647.94423,648.59942,649.25712,649.91731,650.58001,651.2452,651.9129,652.58309,653.25579,653.93098,654.60868,655.28887,655.97157,656.65676,657.34446,658.03465,658.72735,659.42254,660.12024,660.82043,661.52313,662.22832,662.93601,663.64621,664.3589,665.0741,665.79179,666.51199,667.23468,667.95988,668.68757,669.41777,670.15046,670.88566,671.62335,672.36355,673.10624,673.85144,674.59913,675.34933,676.10202,676.85722,677.61491,678.37511,679.1378,679.90299,680.67069,681.44088,682.21358,682.98877,683.76647,684.54666,685.32936,686.11455,686.90225,687.69244,688.48514,689.28033,690.07803,690.87822,691.68092,692.48611,693.29381,694.104,694.9167,695.73176,696.549,697.36823,698.18928,699.01201,699.83627,700.66193,701.48889,702.31703,703.14625,703.97646,704.80758,705.63954,706.47226,707.30569,708.13975,708.97441,709.8096,710.64529,711.48143,712.31799,713.15493,713.99222,714.82983,715.66773,716.50591,717.34433,718.18297,719.02182,719.86087,720.70008,721.53946,722.37898,723.21864,724.05842,724.89831,725.73831,726.57841,727.41862,728.25894,729.09937,729.93992,730.78058,731.62136,732.46226,733.30328,734.14442,734.98567,735.82704,736.66853,737.51013,738.35185,739.19368,740.03562,740.87767,741.71983,742.56209,743.40446,744.24693,745.0895,745.93217,746.77493,747.61779,748.46074,749.30378,750.1469,750.99011,751.83341,752.67678,753.52024,754.36377,755.20738,756.05107,756.89482,757.73864,758.58253,759.42649,760.27051,761.1146,761.95874,762.80294,763.6472,764.49151,765.33588,766.1803,767.02476,767.86928,768.71384,769.55845,770.4031,771.2478,772.09253,772.9373,773.78211,774.62695,775.47183,776.31674,777.16168,778.00665,778.85165,779.69668,780.54172,781.3868,782.23189,783.077,783.92213,784.76728,785.61245,786.45762,787.30281,788.14801,788.99321,789.83843,790.68364,791.52886,792.37408,793.21931,794.06472,794.91057,795.75708,796.60446,797.4529,798.30259,799.15368,800.00631,800.86062,801.71673,802.57475,803.43478,804.29691,805.16106,806.02677,806.89363,807.76127,808.62932,809.49747,810.36542,811.2329,812.09965,812.96544,813.83006,814.6933,815.555,816.41496,817.27303,818.12903,818.98283,819.83426,820.6832,821.5295,822.37303,823.21377,824.05172,824.88688,825.71926,826.54885,827.37567,828.1997,829.02096,829.83945,830.65516,831.46811,832.27828,833.08569,833.89033,834.6922,835.49075,836.28596,837.07783,837.86638,838.65159,839.43346,840.21201,840.98722,841.75909,842.52764,843.29285,844.05472,844.81327,845.56848,846.32035,847.0689,847.81411,848.55598,849.29453,850.02974,850.76161,851.49016,852.21537,852.93724,853.65579,854.371,855.08287,855.79142,856.49663,857.1985,857.89705,858.59226,859.28413,859.97268,860.65789,861.33976,862.01831,862.69352,863.36539,864.03394,864.69915,865.36102,866.01957,866.67478,867.32665,867.9752,868.62041,869.26228,869.90083,870.53604,871.16791,871.79646,872.42167,873.04354,873.66209,874.2773,874.88917,875.49772,876.10293,876.7048,877.30335,877.89856,878.49043,879.07898,879.66419,880.24606,880.82461,881.39982,881.97169,882.54023,883.10544,883.66732,884.22586,884.78107,885.33295,885.88149,886.4267,886.96858,887.50712,888.04233,888.57421,889.10275,889.62797,890.15013,890.6695,891.1863,891.70075,892.21305,892.72338,893.23189,893.73874,894.24407,894.74801,895.25067,895.75216,896.25257,896.752,897.25053,897.74823,898.24517,898.74142,899.23703,899.73205,900.22654,900.72054,901.21409,901.70723,902.19999,902.6924,903.18449,903.6763,904.16783,904.65912,905.15019,905.64105,906.13173,906.62223,907.11257,907.60277,908.09283,908.58277,909.0726,909.56233,910.05196,910.54151,911.03098,911.52037,912.0097,912.49897,912.98819,913.47735,913.96646,914.45554,914.94457,915.43356,915.92253,916.41146,916.90037,917.38925,917.87811,918.36694,918.85576,919.34455,919.83334,920.3221,920.81085,921.29959,921.78832,922.27704,922.76575,923.25445,923.74314,924.23182,924.72049,925.20916,925.69783,926.18649,926.67514,927.16379,927.65243,928.14108,928.62971,929.11835,929.60698,930.09561,930.58424,931.07286,931.56148,932.0501,932.53872,933.02734,933.51596,934.00457,934.49318,934.9818,935.47041,935.95902,936.44763,936.93624,937.42484,937.91345,938.40206,938.89066,939.37927,939.86787,940.35648,940.84508,941.33369,941.82229,942.31089,942.7995,943.2881,943.7767,944.2653,944.75391,945.24251,945.73111,946.21971,946.70831,947.19692,947.68552,948.17412,948.66272,949.15132,949.63992,950.12852,950.61712,951.10572,951.59432,952.08292,952.57152,953.06013,953.54873,954.03733,954.52593,955.01453,955.50313,955.99173,956.48033,956.96893,957.45753,957.94613,958.43473,958.92333,959.41193,959.90053,960.38913,960.87773,961.36633,961.85493,962.34353,962.83213,963.32073,963.80933,964.29793,964.78653,965.27513,965.76373,966.25233,966.74093,967.22953,967.71813,968.20673,968.69533,969.18393,969.67253,970.16113,970.64973,971.13833,971.62693,972.11553,972.60413,973.09273,973.58133,974.06993,974.55853,975.04713,975.53573,976.02433,976.51293,977.00153,977.49013,977.97873,978.46733,978.95593,979.44453,979.93313,980.42173,980.91033,981.39893,981.88753,982.37613,982.86473,983.35333,983.84193,984.33053,984.81913,985.30773,985.79633,986.28493,986.77353,987.26213,987.75073,988.23933,988.72793,989.21653,989.70513,990.19373,990.68233,991.17093,991.65953,992.14813,992.63673,993.12533,993.61393,994.10253,994.59113,995.07973,995.56833,996.05693,996.54553,997.03413,997.52273,998.01133,998.49993,998.98853,999.47713,999.96573,1000.45433,1000.94293,1001.43153,1001.92013,1002.40873,1002.89733,1003.38593,1003.87453,1004.36313,1004.85173,1005.34033,1005.82893,1006.31753,1006.80613,1007.29473,1007.78333,1008.27193,1008.76053,1009.24913,1009.73773,1010.22633,1010.715,1011.20395,1011.69337,1012.18343,1012.67429,1013.1661,1013.65899,1014.15307,1014.64846,1015.14526,1015.64356,1016.14345,1016.64499,1017.14826,1017.65332,1018.16023,1018.66906,1019.17985,1019.69265,1020.20753,1020.72452,1021.24368,1021.76505,1022.28868,1022.8146,1023.34286,1023.8735,1024.40656,1024.94208,1025.48009,1026.0206,1026.56362,1027.10913,1027.65714,1028.20765,1028.76067,1029.31618,1029.87419,1030.4347,1030.99772,1031.56323,1032.13124,1032.70175,1033.27477,1033.85028,1034.42829,1035.0088,1035.59182,1036.17733,1036.76534,1037.35585,1037.94887,1038.54438,1039.14239,1039.7429,1040.34592,1040.95143,1041.55944,1042.16995,1042.78297,1043.39848,1044.01649,1044.637,1045.26002,1045.88553,1046.51354,1047.14405,1047.77707,1048.41258,1049.05059,1049.6911,1050.33412,1050.97963,1051.62764,1052.27815,1052.93117,1053.58668,1054.24469,1054.9052,1055.56822,1056.23373,1056.90174,1057.57225,1058.24527,1058.92078,1059.59879,1060.2793,1060.96232,1061.64783,1062.33584,1063.02635,1063.71937,1064.41488,1065.11289,1065.8134,1066.51642,1067.22193,1067.92994,1068.64045,1069.35346,1070.06898,1070.78699,1071.5075,1072.23051,1072.95603,1073.68404,1074.41455,1075.14756,1075.88308,1076.62109,1077.3616,1078.10461,1078.85013,1079.59814,1080.34865,1081.10166,1081.85718,1082.61519,1083.3757,1084.13871,1084.90423,1085.67224,1086.44275,1087.21576,1087.99128,1088.76929,1089.5498,1090.33281,1091.11833,1091.90634,1092.69685,1093.48986,1094.28538,1095.08339,1095.8839,1096.68691,1097.49243,1098.30044,1099.11095,1099.92396,1100.73948,1101.55749,1102.378,1103.20101,1104.02653,1104.85454,1105.68505,1106.51806,1107.35358,1108.19159,1109.0321,1109.87511,1110.72063,1111.56864,1112.41915,1113.27216,1114.1275,1114.98468,1115.84327,1116.70285,1117.56307,1118.42357,1119.28404,1120.14418,1121.00374,1121.86247,1122.72013,1123.57652,1124.43145,1125.28473,1126.13619,1126.98566,1127.83298,1128.678,1129.52056,1130.36054,1131.1978,1132.03221,1132.86366,1133.69202,1134.51718,1135.33905,1136.15759,1136.97279,1137.78466,1138.5932,1139.3984,1140.20027,1140.9988,1141.794,1142.58587,1143.37441,1144.15961,1144.94148,1145.72002,1146.49522,1147.26709,1148.03562,1148.80083,1149.56269,1150.32123,1151.07643,1151.8283,1152.57684,1153.32204,1154.06391,1154.80244,1155.53765,1156.26951,1156.99805,1157.72325,1158.44512,1159.16366,1159.87886,1160.59073,1161.29926,1162.00447,1162.70633,1163.40487,1164.10007,1164.79194,1165.48048,1166.16595,1166.84862,1167.52872,1168.20646,1168.88205,1169.55565,1170.22743,1170.89755,1171.56615,1172.23335,1172.89926,1173.564,1174.22767,1174.89034,1175.55211,1176.21306,1176.87324,1177.53272,1178.19157,1178.84982,1179.50755,1180.16478,1180.82155,1181.47792,1182.13391,1182.78954,1183.44486,1184.09989,1184.75465,1185.40916,1186.06345,1186.71754,1187.37143,1188.02515,1188.67872,1189.33213,1189.98541,1190.63858,1191.29162,1191.94457,1192.59742,1193.25019,1193.90287,1194.55549,1195.20803,1195.86052,1196.51295,1197.16533,1197.81766,1198.46995,1199.1222,1199.77441,1200.42659,1201.07874,1201.73086,1202.38296,1203.03503,1203.68708,1204.33912,1204.99113,1205.64313,1206.29511,1206.94708,1207.59903,1208.25097,1208.90291,1209.55483,1210.20674,1210.85865,1211.51055,1212.16244,1212.81433,1213.4662,1214.11808,1214.76995,1215.42181,1216.07367,1216.72553,1217.37738,1218.02923,1218.68108,1219.33292,1219.98477,1220.63661,1221.28844,1221.94028,1222.59211,1223.24395,1223.89578,1224.54761,1225.19943,1225.85126,1226.50309,1227.15491,1227.80674,1228.45856,1229.11039,1229.76221,1230.41403,1231.06585,1231.71767,1232.36949,1233.02131,1233.67313,1234.32495,1234.97677,1235.62859,1236.28041,1236.93222,1237.58404,1238.23586,1238.88768,1239.53949,1240.19131,1240.84313,1241.49494,1242.14676,1242.79858,1243.45039,1244.10221,1244.75403,1245.40584,1246.05766,1246.70947,1247.36129,1248.01311,1248.66492,1249.31674,1249.96855,1250.62037,1251.27218,1251.924,1252.57581,1253.22763,1253.87945,1254.53126,1255.18308,1255.83489,1256.48671,1257.13852,1257.79034,1258.44215,1259.09397,1259.74578,1260.3976,1261.04941,1261.70123,1262.35304,1263.00486,1263.65668,1264.30849,1264.96031,1265.61212,1266.26394,1266.91575,1267.56757,1268.21938,1268.8712,1269.52301,1270.17483,1270.82664,1271.47846,1272.13027,1272.78209,1273.4339,1274.08572,1274.73753,1275.38935,1276.04116,1276.69298,1277.34479,1277.99661,1278.64842,1279.30024,1279.95206,1280.60387,1281.25569,1281.9075,1282.55932,1283.21113,1283.86295,1284.51476,1285.16658,1285.81839,1286.47021,1287.12202,1287.77384,1288.42565,1289.07747,1289.72928,1290.3811,1291.03291,1291.68473,1292.33654,1292.98836,1293.64017,1294.29199,1294.9438,1295.59562,1296.24743,1296.89925,1297.55106,1298.20288,1298.85469,1299.50651,1300.15833,1300.81014,1301.46196,1302.11377,1302.76559,1303.4174,1304.06922,1304.72103,1305.37285,1306.02466,1306.67648,1307.32829,1307.98011,1308.63192,1309.28374,1309.93555,1310.58737,1311.23918,1311.891,1312.54281,1313.19463,1313.84644,1314.49826,1315.15007,1315.80189,1316.4537,1317.10552,1317.75733,1318.40915,1319.06096,1319.71278,1320.3646,1321.01641,1321.66823,1322.32004,1322.97186,1323.62367,1324.27549,1324.9273,1325.57912,1326.23093,1326.88275,1327.53456,1328.18638,1328.83819,1329.49001,1330.14182,1330.79364,1331.44566,1332.09818,1332.75148,1333.4058,1334.06137,1334.7184,1335.37708,1336.03758,1336.70007,1337.3647,1338.0316,1338.7009,1339.3727,1340.047,1340.7238,1341.40309,1342.08489,1342.76919,1343.45599,1344.14529,1344.83708,1345.53138,1346.22861,1346.92878,1347.63187,1348.33789,1349.04682,1349.75868,1350.47345,1351.19113,1351.91173,1352.63522,1353.36162,1354.09091,1354.82311,1355.55821,1356.29622,1357.03714,1357.78098,1358.52773,1359.2774,1360.03,1360.78552,1361.54396,1362.30533,1363.06964,1363.83687,1364.60705,1365.38015,1366.1562,1366.93519,1367.71711,1368.50198,1369.28979,1370.08055,1370.87425,1371.67089,1372.47049,1373.27302,1374.07851,1374.88694,1375.69833,1376.51265,1377.32993,1378.15015,1378.97332,1379.79943,1380.62849,1381.46049,1382.29529,1383.13265,1383.97236,1384.81422,1385.65805,1386.50368,1387.35096,1388.19975,1389.04993,1389.90137,1390.75397,1391.60762,1392.46224,1393.31775,1394.17405,1395.0311,1395.88881,1396.74714,1397.60602,1398.4654,1399.32524,1400.1855,1401.04613,1401.9071,1402.76838,1403.62994,1404.49174,1405.35376,1406.21597,1407.07836,1407.94091,1408.80358,1409.66638,1410.52927,1411.39224,1412.25529,1413.11839,1413.98153,1414.84471,1415.7079,1416.57111,1417.43432,1418.29753,1419.16071,1420.02388,1420.88701,1421.75011,1422.61316,1423.47616,1424.33911,1425.20199,1426.0648,1426.92754,1427.79021,1428.65279,1429.51528,1430.37768,1431.23999,1432.10219,1432.9643,1433.82629,1434.68817,1435.54994,1436.41159,1437.27313,1438.13455,1438.99588,1439.85712,1440.71828,1441.57936,1442.44037,1443.30132,1444.16221,1445.02304,1445.88383,1446.74458,1447.60528,1448.46594,1449.32657,1450.18717,1451.04774,1451.90828,1452.7688,1453.62929,1454.48977,1455.35023,1456.21067,1457.07109,1457.9315,1458.79189,1459.65228,1460.51265,1461.37301,1462.23337,1463.09371,1463.95405,1464.81438,1465.6747,1466.53502,1467.39533,1468.25563,1469.11593,1469.97623,1470.83652,1471.69681,1472.5571,1473.41738,1474.27766,1475.13794,1475.99822,1476.85849,1477.71876,1478.57903,1479.4393,1480.29957,1481.15983,1482.0201,1482.88036,1483.74062,1484.60088,1485.46114,1486.3214,1487.18166,1488.04191,1488.90217,1489.76243,1490.62268,1491.48294,1492.34319,1493.20345,1494.0637,1494.92396,1495.78421,1496.64446,1497.50472,1498.36497,1499.22522,1500.08547,1500.94573,1501.80598,1502.66623,1503.52648,1504.38673,1505.24698,1506.10723,1506.96749,1507.82785,1508.68859,1509.54992,1510.41205,1511.27516,1512.13944,1513.00504,1513.8721,1514.74076,1515.61113,1516.48333,1517.35745,1518.2336,1519.11184,1519.99227,1520.87494,1521.75992,1522.64728,1523.53706,1524.42931,1525.32406,1526.22132,1527.12107,1528.02333,1528.92808,1529.83533,1530.74509,1531.65734,1532.57209,1533.48935,1534.4091,1535.33135,1536.25611,1537.18336,1538.11311,1539.04537,1539.98012,1540.91737,1541.85679,1542.7979,1543.74027,1544.68352,1545.62727,1546.57121,1547.51501,1548.45839,1549.40111,1550.34291,1551.28358,1552.22291,1553.16072,1554.09684,1555.03111,1555.96338,1556.89353,1557.82142,1558.74694,1559.67,1560.59048,1561.50832,1562.42342,1563.3357,1564.24511,1565.15157,1566.05504,1566.95544,1567.85274,1568.74689,1569.63785,1570.52557,1571.41003,1572.29118,1573.169,1574.04349,1574.91465,1575.78247,1576.64696,1577.50812,1578.36594,1579.22043,1580.07158,1580.91941,1581.7639,1582.60505,1583.44287,1584.27736,1585.10852,1585.93634,1586.76083,1587.58199,1588.39981,1589.2143,1590.02545,1590.83328,1591.63776,1592.43892,1593.23674,1594.03123,1594.82239,1595.61021,1596.3947,1597.17585,1597.95368,1598.72817,1599.49932,1600.26714,1601.03163,1601.79279,1602.55061,1603.3051,1604.05626,1604.80408,1605.54857,1606.28972,1607.02758,1607.7624,1608.49444,1609.22395,1609.95111,1610.67614,1611.39921,1612.12049,1612.84011,1613.55823,1614.27496,1614.99042,1615.70472,1616.41796,1617.13021,1617.84157,1618.55211,1619.2619,1619.97099,1620.67946,1621.38734,1622.09469,1622.80156,1623.50798,1624.21399,1624.91962,1625.62491,1626.32989,1627.03457,1627.73899,1628.44317,1629.14713,1629.85088,1630.55444,1631.25784,1631.96107,1632.66416,1633.36712,1634.06996,1634.77269,1635.47531,1636.17784,1636.88029,1637.58266,1638.28496,1638.98719,1639.68936,1640.39147,1641.09354,1641.79555,1642.49753,1643.19946,1643.90136,1644.60323,1645.30507,1646.00688,1646.70866,1647.41042,1648.11216,1648.81389,1649.51559,1650.21727,1650.91895,1651.6206,1652.32225,1653.02388,1653.7255,1654.42712,1655.12872,1655.83032,1656.53191,1657.23349,1657.93506,1658.63663,1659.3382,1660.03976,1660.74131,1661.44286,1662.14441,1662.84595,1663.54749,1664.24903,1664.95057,1665.6521,1666.35363,1667.05516,1667.75668,1668.45821,1669.15973,1669.86126,1670.56278,1671.2643,1671.96581,1672.66733,1673.36885,1674.07036,1674.77188,1675.47339,1676.17491,1676.87642,1677.57793,1678.27944,1678.98095,1679.68246,1680.38397,1681.08548,1681.78699,1682.4885,1683.19001,1683.89152,1684.59303,1685.29454,1685.99605,1686.69756,1687.39906,1688.10057,1688.80208,1689.50359,1690.20509,1690.9066,1691.60811,1692.30962,1693.01112,1693.71263,1694.41414,1695.11564,1695.81715,1696.51866,1697.22017,1697.92167,1698.62318,1699.32469,1700.02619,1700.7277,1701.4292,1702.13071,1702.83222,1703.53372,1704.23523,1704.93674,1705.63824,1706.33975,1707.04126,1707.74276,1708.44427,1709.14578,1709.84728,1710.54879,1711.25029,1711.9518,1712.65331,1713.35481,1714.05632,1714.75783,1715.45933,1716.16084,1716.86234,1717.56385,1718.26536,1718.96686,1719.66837,1720.36988,1721.07138,1721.77289,1722.47439,1723.1759,1723.87741,1724.57891,1725.28042,1725.98193,1726.68343,1727.38494,1728.08644,1728.78795,1729.48946,1730.19096,1730.89247,1731.59398,1732.29548,1732.99699,1733.69849,1734.4,1735.10151,1735.80301,1736.50452,1737.20603,1737.90753,1738.60904,1739.31054,1740.01205,1740.71356,1741.41506,1742.11657,1742.81808,1743.51958,1744.22109,1744.92259,1745.6241,1746.32561,1747.02711,1747.72862,1748.43013,1749.13163,1749.83314,1750.53464,1751.23615,1751.93766,1752.63916,1753.34067,1754.04217,1754.74368,1755.44519,1756.14669,1756.8482,1757.54971,1758.25121,1758.95272,1759.65422,1760.35573,1761.05724,1761.75874,1762.46025,1763.16176,1763.86326,1764.56477,1765.26627,1765.96778,1766.66929,1767.37079,1768.0723,1768.77381,1769.47531,1770.17682,1770.87832,1771.57983,1772.28134,1772.98284,1773.68435,1774.38586,1775.08736,1775.78887,1776.49037,1777.19188,1777.89339,1778.59489,1779.2964,1779.9979,1780.69941,1781.40092,1782.10242,1782.80393,1783.50544,1784.20694,1784.90845,1785.60995,1786.31146,1787.01297,1787.71447,1788.41598,1789.11749,1789.81899,1790.5205,1791.222,1791.92351,1792.62502,1793.32652,1794.02803,1794.72954,1795.43104,1796.13255,1796.83405,1797.53556,1798.23707,1798.93857,1799.64008,1800.34159,1801.04329,1801.74549,1802.44849,1803.15253,1803.85786,1804.56469,1805.27321,1805.98361,1806.69622,1807.41116,1808.12854,1808.84845,1809.57099,1810.29613,1811.02386,1811.75418,1812.48707,1813.22253,1813.96054,1814.7011,1815.4442,1816.18982,1816.93797,1817.68863,1818.44181,1819.19748,1819.95565,1820.71632,1821.47949,1822.24516,1823.01333,1823.784,1824.55717,1825.33285,1826.11102,1826.89169,1827.67486,1828.46053,1829.2487,1830.03937,1830.83254,1831.62822,1832.42639,1833.22706,1834.03023,1834.8359,1835.64407,1836.45474,1837.26791,1838.08359,1838.90176,1839.72243,1840.5456,1841.37127,1842.19944,1843.03011,1843.86328,1844.69896,1845.53713,1846.3778,1847.22097,1848.06664,1848.91481,1849.76548,1850.61865,1851.47432,1852.3325,1853.19317,1854.05634,1854.92201,1855.79018,1856.66085,1857.53402,1858.40969,1859.28787,1860.16855,1861.05175,1861.93747,1862.82572,1863.71651,1864.60984,1865.50574,1866.40419,1867.30522,1868.20884,1869.11505,1870.02386,1870.9353,1871.84936,1872.76606,1873.68542,1874.60744,1875.53215,1876.45955,1877.38967,1878.32251,1879.2581,1880.19645,1881.13758,1882.08151,1883.02799,1883.97656,1884.92676,1885.8782,1886.83051,1887.78334,1888.7364,1889.68939,1890.64207,1891.59419,1892.54555,1893.49593,1894.44515,1895.39303,1896.33941,1897.28415,1898.22709,1899.16811,1900.10709,1901.0439,1901.97845,1902.91085,1903.84129,1904.76994,1905.69697,1906.62254,1907.54676,1908.46977,1909.39167,1910.31257,1911.23256,1912.15172,1913.07013,1913.98786,1914.90497,1915.82151,1916.73755,1917.65312,1918.56827,1919.48303,1920.39745,1921.31155,1922.22536,1923.1389,1924.05221,1924.96529,1925.87817,1926.79087,1927.70339,1928.61575,1929.52797,1930.44005,1931.352,1932.26384,1933.17556,1934.08717,1934.99868,1935.91009,1936.82141,1937.73263,1938.64376,1939.55481,1940.46577,1941.37663,1942.28742,1943.19811,1944.10872,1945.01923,1945.92965,1946.83999,1947.75022,1948.66036,1949.57039,1950.48032,1951.39015,1952.29986,1953.20945,1954.11893,1955.02828,1955.9375,1956.84659,1957.75554,1958.66434,1959.573,1960.48149,1961.38982,1962.29798,1963.20596,1964.11376,1965.02136,1965.92876,1966.83595,1967.74293,1968.64967,1969.55618,1970.46244,1971.36845,1972.27418,1973.17964,1974.08481,1974.98968,1975.89423,1976.79845,1977.70234,1978.60588,1979.50906,1980.41189,1981.31435,1982.21649,1983.11831,1984.01986,1984.92116,1985.82222,1986.72306,1987.62371,1988.52418,1989.42448,1990.32463,1991.22464,1992.12453,1993.02429,1993.92396,1994.82352,1995.72299,1996.62238,1997.5217,1998.42094,1999.32012,2000.21925,2001.11832,2002.01734,2002.91631,2003.81525,2004.71415,2005.61301,2006.51184,2007.41064,2008.30942,2009.20817,2010.1069,2011.00561,2011.9043,2012.80297,2013.69831,2014.59032,2015.47899,2016.36433,2017.24634,2018.12501,2019.00035,2019.87235,2020.74103,2021.60637,2022.46837,2023.32705,2024.18238,2025.03439,2025.88306,2026.7284,2027.57041,2028.40908,2029.24442,2030.07643,2030.9051,2031.73044,2032.55245,2033.37112,2034.18646,2034.99846,2035.80714,2036.61248,2037.41448,2038.21315,2039.00849,2039.8005,2040.58917,2041.37451,2042.15652,2042.93519,2043.71053,2044.48254,2045.25121,2046.01655,2046.77855,2047.53723,2048.29257,2049.04457,2049.79324,2050.53858,2051.28059,2052.01926,2052.7546,2053.48661,2054.21528,2054.94062,2055.66263,2056.3813,2057.09664,2057.80864,2058.51732,2059.22266,2059.92466,2060.62334,2061.31868,2062.01068,2062.69935,2063.38469,2064.0667,2064.74537,2065.42071,2066.09272,2066.76139,2067.42673,2068.08874,2068.74741,2069.40275,2070.05475,2070.70343,2071.34877,2071.99077,2072.62944,2073.26478,2073.89679,2074.52546,2075.1508,2075.77281,2076.39148,2077.00682,2077.61883,2078.2275,2078.83284,2079.43484,2080.03352,2080.62886,2081.22086,2081.80954,2082.39487,2082.97688,2083.55555,2084.13089,2084.7029,2085.27157,2085.83691,2086.39892,2086.95771,2087.51357,2088.06673,2088.61742,2089.16584,2089.71218,2090.25663,2090.79932,2091.34042,2091.88005,2092.41834,2092.95539,2093.49131,2094.0262,2094.56014,2095.09321,2095.62549,2096.15703,2096.6879,2097.21816,2097.74785,2098.27703,2098.80573,2099.334,2099.86188,2100.38939,2100.91656,2101.44343,2101.97002,2102.49635,2103.02244,2103.54832,2104.074,2104.5995,2105.12483,2105.65001,2106.17505,2106.69996,2107.22475,2107.74944,2108.27403,2108.79852,2109.32294,2109.84727,2110.37154,2110.89575,2111.41989,2111.94398,2112.46802,2112.99202,2113.51598,2114.03989,2114.56378,2115.08763,2115.61145,2116.13524,2116.65901,2117.18276,2117.70649,2118.23019,2118.75389,2119.27756,2119.80122,2120.32487,2120.8485,2121.37213,2121.89574,2122.41934,2122.94294,2123.46652,2123.9901,2124.51368,2125.03725,2125.56081,2126.08436,2126.60791,2127.13146,2127.65501,2128.17855,2128.70208,2129.22562,2129.74915,2130.27267,2130.7962,2131.31972,2131.84325,2132.36677,2132.89028,2133.4138,2133.93732,2134.46083,2134.98434,2135.50785,2136.03136,2136.55487,2137.07838,2137.60189,2138.1254,2138.64891,2139.17241,2139.69592,2140.21942,2140.74293,2141.26643,2141.78994,2142.31344,2142.83695,2143.36045,2143.88395,2144.40745,2144.93096,2145.45446,2145.97796,2146.50146,2147.02496,2147.54847,2148.07197,2148.59547,2149.11897,2149.64247,2150.16597,2150.68947,2151.21297,2151.73647,2152.25998,2152.78348,2153.30698,2153.83048,2154.35398,2154.87748,2155.40098,2155.92448,2156.44798,2156.97148,2157.49498,2158.01848,2158.54198,2159.06548,2159.58898,2160.11248,2160.63598,2161.15948,2161.68298,2162.20648,2162.72998,2163.25348,2163.77698,2164.30048,2164.82398,2165.34748,2165.87098,2166.39448,2166.91798,2167.44148,2167.96498,2168.48848,2169.01198,2169.53548,2170.05898,2170.58248,2171.10598,2171.62948,2172.15298,2172.67648,2173.19998,2173.72348,2174.24698,2174.77048,2175.29398,2175.81748,2176.34098,2176.86448,2177.38798,2177.91148,2178.43498,2178.95848,2179.48198,2180.00548,2180.52898,2181.05248,2181.57598,2182.09948,2182.62298,2183.14648,2183.66998,2184.19348,2184.71698,2185.24048,2185.76398,2186.28748,2186.81098,2187.33448,2187.85798,2188.38148,2188.90498,2189.42848,2189.95198,2190.47548,2190.99898,2191.52248,2192.04598,2192.56948,2193.09298,2193.61648,2194.13998,2194.66348,2195.18698,2195.71048,2196.23398,2196.75748,2197.28098,2197.80448,2198.32798,2198.85148,2199.37498,2199.89848,2200.42198,2200.94548,2201.46898,2201.99248,2202.51598,2203.03948,2203.56298,2204.08648,2204.60998,2205.13348,2205.65698,2206.18048,2206.70398,2207.22748,2207.75098,2208.27448,2208.79798,2209.32148,2209.84498,2210.36848,2210.89198,2211.41548,2211.93898,2212.46248,2212.98598,2213.50948,2214.03298,2214.55648,2215.07998,2215.60348,2216.12698,2216.65048,2217.17398,2217.69748,2218.22098,2218.74448,2219.26798,2219.79148,2220.31498,2220.83848,2221.36198,2221.88548,2222.40898,2222.93248,2223.45598,2223.97948,2224.50298,2225.02648,2225.54998,2226.07348,2226.59698,2227.12048,2227.64398,2228.16748,2228.69098,2229.21448,2229.73798,2230.26148,2230.78498,2231.30848,2231.83198,2232.35548,2232.87898,2233.40248,2233.92598,2234.44948,2234.97298,2235.49648,2236.01998,2236.54348,2237.06698,2237.59048,2238.11398,2238.63748,2239.16098,2239.68448,2240.20798,2240.73148,2241.25498,2241.77848,2242.30198,2242.82548,2243.34904,2243.87286,2244.39715,2244.92209,2245.44784,2245.97457,2246.50241,2247.0315,2247.56197,2248.09394,2248.62752,2249.1628,2249.69989,2250.23887,2250.77983,2251.32285,2251.86801,2252.41537,2252.965,2253.51697,2254.07134,2254.62816,2255.18748,2255.7493,2256.31362,2256.88044,2257.44976,2258.02158,2258.5959,2259.17272,2259.75204,2260.33387,2260.91819,2261.50501,2262.09433,2262.68615,2263.28047,2263.87729,2264.47661,2265.07843,2265.68275,2266.28957,2266.89889,2267.51071,2268.12504,2268.74186,2269.36118,2269.983,2270.60732,2271.23414,2271.86346,2272.49528,2273.1296,2273.76642,2274.40574,2275.04756,2275.69188,2276.33871,2276.98803,2277.63985,2278.29417,2278.95099,2279.61031,2280.27213,2280.93645,2281.60351,2282.27332,2282.94587,2283.62119,2284.29926,2284.98011,2285.66373,2286.35014,2287.03934,2287.73133,2288.42613,2289.12373,2289.82416,2290.52741,2291.2335,2291.94243,2292.65422,2293.36886,2294.08637,2294.80676,2295.53004,2296.25621,2296.9853,2297.7173,2298.45224,2299.19011,2299.93094,2300.67475,2301.42153,2302.1713,2302.92409,2303.67988,2304.43871,2305.20058,2305.96549,2306.73347,2307.50452,2308.27864,2309.05586,2309.83618,2310.6196,2311.40615,2312.19582,2312.98862,2313.78457,2314.58367,2315.38592,2316.19135,2316.99994,2317.81172,2318.62668,2319.44483,2320.26619,2321.09075,2321.91852,2322.74951,2323.58372,2324.42117,2325.26184,2326.10576,2326.95292,2327.80332,2328.65698,2329.5139,2330.37408,2331.23752,2332.10424,2332.97423,2333.84749,2334.72403,2335.60386,2336.48697,2337.37338,2338.26307,2339.15606,2340.05235,2340.95193,2341.85482,2342.76101,2343.67051,2344.58331,2345.49943,2346.41885,2347.34153,2348.26691,2349.19448,2350.12377,2351.05435,2351.98582,2352.91782,2353.84999,2354.78205,2355.71369,2356.64465,2357.5747,2358.50361,2359.43116,2360.35719,2361.2815,2362.20394,2363.12436,2364.04262,2364.9586,2365.87233,2366.784,2367.69377,2368.60181,2369.50826,2370.41324,2371.31687,2372.21927,2373.12052,2374.02074,2374.91998,2375.81834,2376.71589,2377.61268,2378.50877,2379.40422,2380.29907,2381.19337,2382.08716,2382.98048,2383.87335,2384.76581,2385.65788,2386.54959,2387.44096,2388.33201,2389.22276,2390.11322,2391.00341,2391.89334,2392.78302,2393.67246,2394.56167,2395.45065,2396.33941,2397.22797,2398.11633,2399.00451,2399.89254,2400.78042,2401.66816,2402.55577,2403.44327,2404.33066,2405.21795,2406.10515,2406.99227,2407.8793,2408.76626,2409.65315,2410.53998,2411.42674,2412.31344,2413.20009,2414.08668,2414.97322,2415.85971,2416.74615,2417.63254,2418.51888,2419.40518,2420.29143,2421.17763,2422.06379,2422.9499,2423.83596,2424.72198,2425.60794,2426.49386,2427.37973,2428.26555,2429.15131,2430.03702,2430.92268,2431.80827,2432.69381,2433.57929,2434.4647,2435.35005,2436.23533,2437.12054,2438.00568,2438.89074,2439.77572,2440.66063,2441.54544,2442.43017,2443.31481,2444.19936,2445.0838,2445.96815,2446.85238,2447.73651,2448.62053,2449.50442,2450.38819,2451.27184,2452.15535,2453.03873,2453.92196,2454.80505,2455.68798,2456.57076,2457.45337,2458.33582,2459.21809,2460.10018,2460.98209,2461.86382,2462.74534,2463.62669,2464.50787,2465.3889,2466.2698,2467.15056,2468.03121,2468.91175,2469.79219,2470.67255,2471.55282,2472.43302,2473.31314,2474.19321,2475.07321,2475.95317,2476.83307,2477.71293,2478.59275,2479.47253,2480.35227,2481.23199,2482.11167,2482.99133,2483.87096,2484.75058,2485.63017,2486.50974,2487.3893,2488.26884,2489.14836,2490.02787,2490.90737,2491.78686,2492.66634,2493.54581,2494.42527,2495.30473,2496.18417,2497.06361,2497.94304,2498.82247,2499.70189,2500.58131,2501.46073,2502.34014,2503.21954,2504.09894,2504.97834,2505.85774,2506.73714,2507.61653,2508.49592,2509.37531,2510.25469,2511.13408,2512.01346,2512.89284,2513.77222,2514.6516,2515.53098,2516.41036,2517.28974,2518.16911,2519.04849,2519.92786,2520.80723,2521.68661,2522.56598,2523.44535,2524.32472,2525.20409,2526.08346,2526.96283,2527.8422,2528.72157,2529.60094,2530.48031,2531.35968,2532.23905,2533.11842,2533.99779,2534.87716,2535.75653,2536.63589,2537.51526,2538.39463,2539.274,2540.15337,2541.03273,2541.9121,2542.79147,2543.67084,2544.5502,2545.42957,2546.30894,2547.1883,2548.06767,2548.94704,2549.82641,2550.70577,2551.58514,2552.46453,2553.3442,2554.22439,2555.10531,2555.98715,2556.8701,2557.75431,2558.63993,2559.52711,2560.41596,2561.3066,2562.19914,2563.09366,2563.99025,2564.889,2565.78997,2566.69324,2567.59885,2568.50688,2569.41736,2570.33034,2571.24582,2572.16381,2573.08429,2574.00727,2574.93275,2575.86073,2576.79122,2577.7242,2578.65968,2579.59766,2580.53796,2581.48009,2582.42361,2583.36812,2584.31325,2585.25866,2586.20403,2587.14906,2588.09351,2589.03711,2589.97964,2590.9209,2591.8607,2592.79885,2593.7352,2594.6696,2595.60191,2596.532,2597.45977,2598.38509,2599.30787,2600.22803,2601.14548,2602.06013,2602.97193,2603.88081,2604.7867,2605.68955,2606.58931,2607.48593,2608.37937,2609.26959,2610.15656,2611.04023,2611.92058,2612.79767,2613.67175,2614.54309,2615.41192,2616.27843,2617.14283,2618.0053,2618.86598,2619.72503,2620.5826,2621.43879,2622.29373,2623.14751,2624.00025,2624.85201,2625.70289,2626.55296,2627.40228,2628.25093,2629.09894,2629.94638,2630.7933,2631.63973,2632.48573,2633.33131,2634.17653,2635.0214,2635.86597,2636.71025,2637.55426,2638.39804,2639.2416,2640.08495,2640.92814,2641.77119,2642.61412,2643.45695,2644.29971,2645.14242,2645.98509,2646.82773,2647.67036,2648.513,2649.35564,2650.1983,2651.041,2651.88373,2652.7265,2653.56932,2654.41219,2655.25512,2656.09812,2656.94117,2657.78429,2658.62749,2659.47075,2660.31408,2661.15749,2662.00097,2662.84452,2663.68815,2664.53185,2665.37562,2666.21947,2667.06339,2667.90738,2668.75144,2669.59557,2670.43977,2671.28404,2672.12837,2672.97277,2673.81723,2674.66175,2675.50633,2676.35096,2677.19566,2678.04041,2678.88521,2679.73006,2680.57496,2681.41991,2682.26491,2683.10995,2683.95503,2684.80015,2685.64531,2686.4905,2687.33574,2688.181,2689.02629,2689.87162,2690.71697,2691.56235,2692.40775,2693.25317,2694.09861,2694.94407,2695.78955,2696.63504,2697.48054,2698.32605,2699.17157,2700.0171,2700.86264,2701.70817,2702.55371,2703.39925,2704.24478,2705.09031,2705.93584,2706.78135,2707.62686,2708.47235,2709.31783,2710.16329,2711.00874,2711.85416,2712.69957,2713.54495,2714.3903,2715.23562,2716.08092,2716.92618,2717.77141,2718.6166,2719.46176,2720.30687,2721.15194,2721.99697,2722.84195,2723.68687,2724.53175,2725.37657,2726.22134,2727.06605,2727.9107,2728.75528,2729.5998,2730.44427,2731.28869,2732.13307,2732.97742,2733.82174,2734.66605,2735.51034,2736.35462,2737.1989,2738.04317,2738.88745,2739.73172,2740.57601,2741.4203,2742.2646,2743.10892,2743.95324,2744.79758,2745.64194,2746.48631,2747.33069,2748.17509,2749.0195,2749.86394,2750.70838,2751.55284,2752.39732,2753.24181,2754.08631,2754.93083,2755.77536,2756.6199,2757.46445,2758.30902,2759.15359,2759.99817,2760.84276,2761.68736,2762.53196,2763.37656,2764.22117,2765.06579,2765.9104,2766.75501,2767.59962,2768.44423,2769.28884,2770.13344,2770.97804,2771.82263,2772.66721,2773.51178,2774.35634,2775.20089,2776.04542,2776.88994,2777.73445,2778.57893,2779.4234,2780.26785,2781.11228,2781.95668,2782.80114,2783.64592,2784.49123,2785.33729,2786.18429,2787.03241,2787.88179,2788.73259,2789.58494,2790.43896,2791.29476,2792.15244,2793.01209,2793.87379,2794.73762,2795.60365,2796.47194,2797.34255,2798.21554,2799.09094,2799.96881,2800.84917,2801.73208,2802.61756,2803.50563,2804.39632,2805.28962,2806.18552,2807.08401,2807.98509,2808.88874,2809.79496,2810.70374,2811.61506,2812.52892,2813.44531,2814.36422,2815.28564,2816.20956,2817.13598,2818.0649,2818.99592,2819.92859,2820.86249,2821.79721,2822.7324,2823.66774,2824.60291,2825.53764,2826.47166,2827.40475,2828.33669,2829.26727,2830.1963,2831.12363,2832.04909,2832.97253,2833.89384,2834.81287,2835.72953,2836.64371,2837.55531,2838.46425,2839.37044,2840.27381,2841.17429,2842.07182,2842.96635,2843.85781,2844.74616,2845.63135,2846.51335,2847.3921,2848.26758,2849.13975,2850.00859,2850.87409,2851.73626,2852.5951,2853.4506,2854.30277,2855.15161,2855.99711,2856.83928,2857.67811,2858.51362,2859.34579,2860.17462,2861.00012,2861.82229,2862.64113,2863.45663,2864.2688,2865.07764,2865.88314,2866.68531,2867.48415,2868.27965,2869.07182,2869.86065,2870.64616,2871.42833,2872.20716,2872.98266,2873.75483,2874.52367,2875.28917,2876.05134,2876.81018,2877.56568,2878.31785,2879.06669,2879.81219,2880.55436,2881.29319,2882.0287,2882.76087,2883.4897,2884.2152,2884.93737,2885.65621,2886.37171,2887.08388,2887.79272,2888.49822,2889.20039,2889.89923,2890.59473,2891.2869,2891.97573,2892.66124,2893.3434,2894.02224,2894.69774,2895.36991,2896.03875,2896.70425,2897.36661,2898.02608,2898.68291,2899.33732,2899.98951,2900.63966,2901.28794,2901.93452,2902.57952,2903.22309,2903.86534,2904.50639,2905.14632,2905.78524,2906.42324,2907.06037,2907.69673,2908.33237,2908.96735,2909.60173,2910.23556,2910.86888,2911.50174,2912.13418,2912.76622,2913.39791,2914.02926,2914.66032,2915.29111,2915.92164,2916.55194,2917.18203,2917.81192,2918.44164,2919.07119,2919.70059,2920.32986,2920.959,2921.58802,2922.21694,2922.84576,2923.4745,2924.10315,2924.73173,2925.36024,2925.98868,2926.61707,2927.24541,2927.8737,2928.50194,2929.13014,2929.75831,2930.38644,2931.01454,2931.64261,2932.27066,2932.89868,2933.52668,2934.15466,2934.78262,2935.41056,2936.03849,2936.66641,2937.29431,2937.9222,2938.55007,2939.17794,2939.8058,2940.43365,2941.06149,2941.68933,2942.31716,2942.94498,2943.5728,2944.20061,2944.82842,2945.45622,2946.08402,2946.71181,2947.33961,2947.9674,2948.59518,2949.22297,2949.85075,2950.47853,2951.10631,2951.73408,2952.36186,2952.98963,2953.6174,2954.24517,2954.87294,2955.50071,2956.12848,2956.75625,2957.38401,2958.01178,2958.63954,2959.2673,2959.89507,2960.52283,2961.15059,2961.77835,2962.40611,2963.03388,2963.66164,2964.2894,2964.91716,2965.54492,2966.17268,2966.80043,2967.42819,2968.05595,2968.68371,2969.31147,2969.93923,2970.56699,2971.19474,2971.8225,2972.45026,2973.07802,2973.70578,2974.33353,2974.96129,2975.58905,2976.21681,2976.84456,2977.47232,2978.10008,2978.72784,2979.35559,2979.98335,2980.61111,2981.23886,2981.86662,2982.49438,2983.12214,2983.74989,2984.37765,2985.00541,2985.63316,2986.26092,2986.88868,2987.51643,2988.14419,2988.77195,2989.3997,2990.02746,2990.65522,2991.28298,2991.91073,2992.53849,2993.16625,2993.794,2994.42176,2995.04952,2995.67727,2996.30503,2996.93279,2997.56054,2998.1883,2998.81606,2999.44381,3000.07157,3000.69933,3001.32709,3001.95484,3002.5826,3003.21036,3003.83811,3004.46587,3005.09363,3005.72138,3006.34914,3006.9769,3007.60465,3008.23241,3008.86017,3009.48792,3010.11568,3010.74344,3011.37119,3011.99895,3012.62671,3013.25446,3013.88222,3014.50998,3015.13773,3015.76549,3016.39325,3017.02101,3017.64876,3018.27652,3018.90428,3019.53203,3020.15979,3020.78755,3021.4153,3022.04306,3022.67082,3023.29857,3023.92633,3024.55409,3025.18184,3025.8096,3026.43736,3027.06511,3027.69287,3028.32063,3028.94838,3029.57614,3030.2039,3030.83166,3031.45941,3032.08717,3032.71493,3033.34268,3033.97044,3034.5982,3035.22595,3035.85371,3036.48147,3037.10922,3037.73698,3038.36474,3038.99249,3039.62025,3040.24801,3040.87576,3041.50352,3042.13128,3042.75903,3043.38679,3044.01455,3044.6423,3045.27006,3045.89782,3046.52558,3047.15333,3047.78109,3048.40885,3049.0366,3049.66436,3050.29212,3050.91987,3051.54763,3052.17539,3052.80314,3053.4309,3054.05866,3054.68641,3055.31417,3055.94193,3056.56968,3057.19744,3057.8252,3058.45295,3059.08071,3059.70847,3060.33622,3060.96398,3061.59174,3062.2195,3062.84725,3063.47501,3064.10277,3064.73052,3065.35828,3065.98604,3066.61379,3067.24155,3067.86931,3068.49706,3069.12482,3069.75258,3070.38033,3071.00809,3071.63585,3072.2636,3072.89136,3073.51912,3074.14687,3074.77463,3075.40239,3076.03014,3076.6579,3077.28566,3077.91342,3078.54117,3079.16893,3079.79669,3080.42444,3081.0522,3081.67996,3082.30771,3082.93547,3083.56323,3084.19098,3084.81874,3085.4465,3086.07425,3086.70201,3087.32977,3087.95752,3088.58528,3089.21304,3089.84079,3090.46855,3091.09631,3091.7241,3092.35222,3092.98095,3093.61053,3094.2412,3094.87317,3095.50664,3096.14178,3096.77876,3097.41773,3098.05883,3098.7022,3099.34795,3099.99618,3100.64692,3101.30016,3101.95589,3102.61413,3103.27487,3103.9381,3104.60384,3105.27208,3105.94281,3106.61605,3107.29178,3107.97002,3108.65076,3109.33399,3110.01973,3110.70797,3111.3987,3112.09194,3112.78768,3113.48591,3114.18665,3114.88989,3115.59562,3116.30386,3117.01459,3117.72783,3118.44357,3119.1618,3119.88254,3120.60578,3121.33151,3122.05975,3122.79049,3123.52372,3124.25946,3124.9977,3125.73843,3126.48167,3127.2274,3127.97564,3128.72638,3129.47961,3130.23535,3130.99359,3131.75432,3132.51756,3133.28331,3134.05159,3134.82241,3135.59563,3136.37107,3137.14856,3137.92794,3138.70908,3139.49184,3140.2761,3141.06176,3141.84873,3142.6369,3143.4262,3144.21656,3145.0079,3145.80015,3146.59327,3147.38718,3148.18184,3148.9772,3149.77322,3150.56985,3151.36706,3152.1648,3152.96306,3153.7618,3154.56099,3155.3606,3156.16061,3156.961,3157.76175,3158.56283,3159.36424,3160.16595,3160.96795,3161.77022,3162.57274,3163.37552,3164.17853,3164.98176,3165.7852,3166.58884,3167.39268,3168.1967,3169.0009,3169.80526,3170.60978,3171.41446,3172.21928,3173.02424,3173.82933,3174.63455,3175.4399,3176.24536,3177.05093,3177.8566,3178.66238,3179.46826,3180.27422,3181.08028,3181.88642,3182.69264,3183.49893,3184.3053,3185.11174,3185.91823,3186.72479,3187.53141,3188.33808,3189.1448,3189.95157,3190.75838,3191.56522,3192.37211,3193.17902,3193.98597,3194.79294,3195.59993,3196.40694,3197.21396,3198.021,3198.82804,3199.63508,3200.44213,3201.24916,3202.05619,3202.86321,3203.67021,3204.47719,3205.28415,3206.09108,3206.89797,3207.70482,3208.51163,3209.3184,3210.12511,3210.93176,3211.73835,3212.54488,3213.35133,3214.1577,3214.96399,3215.7702,3216.57633,3217.38239,3218.1884,3218.99435,3219.80027,3220.60616,3221.41202,3222.21786,3223.02369,3223.8295,3224.6353,3225.4411,3226.24689,3227.05269,3227.85848,3228.66427,3229.47006,3230.27585,3231.08164,3231.88743,3232.69322,3233.49901,3234.3048,3235.11059,3235.91637,3236.72215,3237.52792,3238.33368,3239.13943,3239.94517,3240.7509,3241.55661,3242.3623,3243.16798,3243.97363,3244.77927,3245.58487,3246.39046,3247.19601,3248.00153,3248.80702,3249.61247,3250.41788,3251.22326,3252.02859,3252.83388,3253.63913,3254.44432,3255.24947,3256.05456,3256.85959,3257.66457,3258.46949,3259.27435,3260.07914,3260.88386,3261.68525,3262.48331,3263.27803,3264.06942,3264.85748,3265.64221,3266.4236,3267.20165,3267.97638,3268.74777,3269.51583,3270.28055,3271.04194,3271.8,3272.55472,3273.30611,3274.05417,3274.79889,3275.54029,3276.27834,3277.01307,3277.74446,3278.47252,3279.19724,3279.91863,3280.63669,3281.35141,3282.0628,3282.77086,3283.47558,3284.17697,3284.87503,3285.56976,3286.26115,3286.9492,3287.63393,3288.31532,3288.99338,3289.6681,3290.33949,3291.00755,3291.67227,3292.33366,3292.99172,3293.64645,3294.29784,3294.94589,3295.59062,3296.23201,3296.87007,3297.50479,3298.13618,3298.76424,3299.38896,3300.01035,3300.62841,3301.24314,3301.85453,3302.46258,3303.06731,3303.6687,3304.26676,3304.86148,3305.45287,3306.04093,3306.62565,3307.20704,3307.7851,3308.35982,3308.93122,3309.49927,3310.064,3310.62539,3311.18344,3311.73817,3312.28956,3312.83762,3313.38234,3313.92384,3314.46239,3314.99823,3315.53159,3316.06267,3316.59166,3317.11874,3317.64407,3318.1678,3318.69005,3319.21095,3319.73061,3320.24914,3320.76663,3321.28317,3321.79883,3322.31369,3322.82781,3323.34127,3323.8541,3324.36638,3324.87813,3325.38941,3325.90025,3326.41069,3326.92077,3327.43051,3327.93994,3328.44909,3328.95798,3329.46664,3329.97508,3330.48332,3330.99138,3331.49927,3332.007,3332.5146,3333.02207,3333.52942,3334.03666,3334.5438,3335.05085,3335.55782,3336.06471,3336.57153,3337.07828,3337.58498,3338.09163,3338.59822,3339.10477,3339.61128,3340.11775,3340.62418,3341.13058,3341.63695,3342.1433,3342.64962,3343.15592,3343.6622,3344.16846,3344.6747,3345.18093,3345.68714,3346.19333,3346.69952,3347.20569,3347.71186,3348.21801,3348.72416,3349.23029,3349.73642,3350.24255,3350.74866,3351.25478,3351.76088,3352.26699,3352.77308,3353.27918,3353.78527,3354.29135,3354.79744,3355.30352,3355.8096,3356.31567,3356.82175,3357.32782,3357.83389,3358.33996,3358.84602,3359.35209,3359.85815,3360.36421,3360.87028,3361.37634,3361.8824,3362.38846,3362.89451,3363.40057,3363.90663,3364.41269,3364.91874,3365.4248,3365.93085,3366.43691,3366.94296,3367.44901,3367.95507,3368.46112,3368.96717,3369.47323,3369.97928,3370.48533,3370.99138,3371.49744,3372.00349,3372.50954,3373.01559,3373.52164,3374.02769,3374.53374,3375.0398,3375.54585,3376.0519,3376.55795,3377.064,3377.57005,3378.0761,3378.58215,3379.0882,3379.59425,3380.1003,3380.60635,3381.1124,3381.61845,3382.1245,3382.63055,3383.1366,3383.64265,3384.1487,3384.65475,3385.1608,3385.66685,3386.1729,3386.67896,3387.18501,3387.69106,3388.19711,3388.70316,3389.20921,3389.71526,3390.22131,3390.72736,3391.23341,3391.73946,3392.24551,3392.75156,3393.25761,3393.76366,3394.26971,3394.77576,3395.28181,3395.78786,3396.29391,3396.79996,3397.30601,3397.81206,3398.31811,3398.82416,3399.33021,3399.83626,3400.34231,3400.84836,3401.35441,3401.86046,3402.36651,3402.87256,3403.37861,3403.88466,3404.39071,3404.89676,3405.40281,3405.90886,3406.41491,3406.92096,3407.42701,3407.93306,3408.43911,3408.94516,3409.45121,3409.95726,3410.46331,3410.96936,3411.47541,3411.98146,3412.48751,3412.99356,3413.49961,3414.00566,3414.51171,3415.01776,3415.52381,3416.02986,3416.53591,3417.04196,3417.54801,3418.05406,3418.56011,3419.06616,3419.57221,3420.07826,3420.58431,3421.09036,3421.59641,3422.10246,3422.60851,3423.11456,3423.62061,3424.12666,3424.63271,3425.13876,3425.64481,3426.15086,3426.65691,3427.16296,3427.66901,3428.17506,3428.68111,3429.18716,3429.69321,3430.19926,3430.70531,3431.21136,3431.71741,3432.22346,3432.72951,3433.23556,3433.74161,3434.24766,3434.75371,3435.25976,3435.76581,3436.27186,3436.77791,3437.28396,3437.79001,3438.29606,3438.80211,3439.30816,3439.81421,3440.32026,3440.82631,3441.33236,3441.83841,3442.34446,3442.85051,3443.35656,3443.86261,3444.36866,3444.87471,3445.38076,3445.88681,3446.39286,3446.89891,3447.40496,3447.91101,3448.41706,3448.92311,3449.42916,3449.93521,3450.44126,3450.94731,3451.45336,3451.95941,3452.46546,3452.97151,3453.47756,3453.98361,3454.48966,3454.99571,3455.50176,3456.00792,3456.51441,3457.02141,3457.52908,3458.03759,3458.54708,3459.05767,3459.56948,3460.08264,3460.59722,3461.11335,3461.63197,3462.1531,3462.67672,3463.20285,3463.73147,3464.2626,3464.79623,3465.33235,3465.87098,3466.4121,3466.95573,3467.50185,3468.05048,3468.6016,3469.15523,3469.71135,3470.26998,3470.8311,3471.39473,3471.96085,3472.52948,3473.1006,3473.67423,3474.25035,3474.82884,3475.40951,3475.99216,3476.57663,3477.16278,3477.75046,3478.33955,3478.92992,3479.52147,3480.1141,3480.70773,3481.30226,3481.89763,3482.49376,3483.09059,3483.68807,3484.28613,3484.88473,3485.48383,3486.08337,3486.68334,3487.28368,3487.88438,3488.48539,3489.0867,3489.68828,3490.2901,3490.89215,3491.4944,3492.09685,3492.69947,3493.30225,3493.90518,3494.50823,3495.11142,3495.71471,3496.31811,3496.9216,3497.52518,3498.12884,3498.73258,3499.33637,3499.94024,3500.54415,3501.14812,3501.75214,3502.35619,3502.96029,3503.56443,3504.16859,3504.77279,3505.37702,3505.98127,3506.58555,3507.18984,3507.79416,3508.39849,3509.00285,3509.60721,3510.21159,3510.81599,3511.42039,3512.02481,3512.62923,3513.23367,3513.83811,3514.44256,3515.04702,3515.65148,3516.25595,3516.86043,3517.46491,3518.06939,3518.67388,3519.27838,3519.88287,3520.48737,3521.09187,3521.69638,3522.30089,3522.90539,3523.50991,3524.11442,3524.71894,3525.32345,3525.92797,3526.53249,3527.13701,3527.74153,3528.34606,3528.95058,3529.5551,3530.15963,3530.76416,3531.36868,3531.97321,3532.57774,3533.18227,3533.7868,3534.39133,3534.99585,3535.60039,3536.20492,3536.80945,3537.41398,3538.01851,3538.62304,3539.22757,3539.8321,3540.43664,3541.04117,3541.6457,3542.25023,3542.85477,3543.4593,3544.06383,3544.66837,3545.2729,3545.87743,3546.48197,3547.0865,3547.69103,3548.29557,3548.9001,3549.50463,3550.10917,3550.7137,3551.31824,3551.92277,3552.5273,3553.13184,3553.73637,3554.3409,3554.94544,3555.54997,3556.15451,3556.75904,3557.36357,3557.96811,3558.57264,3559.17718,3559.78171,3560.38625,3560.99078,3561.59531,3562.19985,3562.80438,3563.40892,3564.01345,3564.61798,3565.22252,3565.82705,3566.43159,3567.03612,3567.64065,3568.24519,3568.84972,3569.45426,3570.05879,3570.66333,3571.26786,3571.87239,3572.47693,3573.08146,3573.686,3574.29053,3574.89507,3575.4996,3576.10413,3576.70867,3577.3132,3577.91774,3578.52227,3579.1268,3579.73134,3580.33587,3580.94041,3581.54494,3582.14948,3582.75401,3583.35854,3583.96308,3584.56761,3585.17215,3585.77668,3586.38122,3586.98575,3587.59028,3588.19482,3588.79935,3589.40389,3590.00842,3590.61295,3591.21749,3591.82202,3592.42656,3593.03109,3593.63563,3594.24016,3594.84469,3595.44923,3596.05376,3596.6583,3597.26283,3597.86736,3598.4719,3599.07643,3599.68097,3600.2855,3600.89004,3601.49457,3602.0991,3602.70364,3603.30817,3603.91271,3604.51724,3605.12178,3605.72631,3606.33084,3606.93538,3607.53991,3608.14445,3608.74898,3609.35351,3609.95805,3610.56258,3611.16712,3611.77165,3612.37619,3612.98072,3613.58525,3614.18979,3614.79432,3615.39886,3616.00339,3616.60793,3617.21246,3617.81699,3618.42153,3619.02606,3619.6306,3620.23513,3620.83966,3621.4442,3622.04873,3622.65327,3623.2578,3623.86234,3624.46687,3625.0714,3625.67594,3626.28047,3626.88501,3627.48954,3628.09408,3628.69861,3629.30314,3629.90768,3630.51221,3631.11675,3631.72128,3632.32581,3632.93035,3633.53488,3634.13942,3634.74395,3635.34849,3635.95302,3636.55755,3637.16209,3637.76662,3638.37116,3638.97569,3639.58023,3640.18476,3640.78929,3641.39383,3641.99836,3642.6029,3643.20743,3643.81196,3644.4165,3645.02103,3645.62557,3646.2301,3646.83464,3647.43919,3648.04405,3648.64948,3649.25571,3649.86298,3650.47148,3651.0814,3651.69292,3652.3062,3652.92138,3653.5386,3654.15799,3654.77967,3655.40374,3656.0303,3656.65936,3657.29092,3657.92498,3658.56154,3659.2006,3659.84216,3660.48622,3661.13278,3661.78184,3662.4334,3663.08746,3663.74402,3664.40308,3665.06464,3665.72871,3666.39527,3667.06433,3667.73589,3668.40995,3669.08651,3669.76557,3670.44713,3671.13119,3671.81775,3672.50681,3673.19837,3673.89243,3674.58899,3675.28805,3675.98962,3676.69368,3677.40024,3678.1093,3678.82086,3679.53492,3680.25148,3680.97054,3681.6921,3682.41616,3683.14272,3683.87178,3684.60334,3685.3374,3686.07396,3686.81303,3687.55459,3688.29865,3689.04521,3689.79427,3690.54583,3691.29989,3692.05645,3692.81551,3693.57707,3694.34113,3695.10769,3695.87675,3696.64831,3697.42237,3698.19893,3698.978,3699.75956,3700.54362,3701.33018,3702.11924,3702.9108,3703.70486,3704.50142,3705.30048,3706.10204,3706.9061,3707.71266,3708.52172,3709.33328,3710.14734,3710.96391,3711.78297,3712.60453,3713.42859,3714.25515,3715.08421,3715.91577,3716.74983,3717.58639,3718.42545,3719.26701,3720.11107,3720.95763,3721.80669,3722.65825,3723.51232,3724.36888,3725.22794,3726.0895,3726.95356,3727.82012,3728.68918,3729.56074,3730.4348,3731.31136,3732.19042,3733.07198,3733.95604,3734.8426,3735.73166,3736.62322,3737.51729,3738.41385,3739.31291,3740.21447,3741.11853,3742.02509,3742.93415,3743.84571,3744.75977,3745.67633,3746.59539,3747.51695,3748.44057,3749.36579,3750.29218,3751.21937,3752.147,3753.07476,3754.00238,3754.92963,3755.85627,3756.78209,3757.70691,3758.63052,3759.55278,3760.47351,3761.39259,3762.30987,3763.22524,3764.13856,3765.04975,3765.95873,3766.86573,3767.77091,3768.67447,3769.57655,3770.47729,3771.37683,3772.27529,3773.17276,3774.06936,3774.96516,3775.86026,3776.75472,3777.64861,3778.54199,3779.43492,3780.32745,3781.21962,3782.11147,3783.00304,3783.89436,3784.78547,3785.67639,3786.56714,3787.45774,3788.34823,3789.2386,3790.12889,3791.0191,3791.90924,3792.79933,3793.68937,3794.57938,3795.46936,3796.35931,3797.24925,3798.13917,3799.02908,3799.91898,3800.80888,3801.69877,3802.58866,3803.47855,3804.36843,3805.25831,3806.14819,3807.03807,3807.92794,3808.8178,3809.70765,3810.59748,3811.48731,3812.37711,3813.2669,3814.15665,3815.04639,3815.93608,3816.82575,3817.71537,3818.60495,3819.49447,3820.38395,3821.27336,3822.16271,3823.05198,3823.94118,3824.8303,3825.71933,3826.60827,3827.4971,3828.38582,3829.27443,3830.16291,3831.05127,3831.93948,3832.82755,3833.71546,3834.60321,3835.49079,3836.37818,3837.26538,3838.15239,3839.03917,3839.92574,3840.81208,3841.69817,3842.58402,3843.46959,3844.3549,3845.23991,3846.12464,3847.00909,3847.89327,3848.77717,3849.66082,3850.54422,3851.42737,3852.31029,3853.19296,3854.07542,3854.95764,3855.83966,3856.72145,3857.60305,3858.48446,3859.3657,3860.24679,3861.12773,3862.00854,3862.88923,3863.76981,3864.65028,3865.53067,3866.41097,3867.29119,3868.17135,3869.05143,3869.93146,3870.81143,3871.69135,3872.57123,3873.45106,3874.33085,3875.21061,3876.09033,3876.97003,3877.8497,3878.72934,3879.60896,3880.48856,3881.36814,3882.2477,3883.12725,3884.00678,3884.88629,3885.7658,3886.64529,3887.52477,3888.40425,3889.28371,3890.16317,3891.04261,3891.92206,3892.80149,3893.68092,3894.56035,3895.43976,3896.31918,3897.19859,3898.078,3898.9574,3899.8368,3900.7162,3901.5956,3902.47499,3903.35438,3904.23377,3905.11316,3905.99254,3906.87193,3907.75131,3908.63069,3909.51007,3910.38945,3911.26883,3912.1482,3913.02758,3913.90695,3914.78633,3915.66237,3916.53508,3917.40445,3918.27049,3919.1332,3919.99257,3920.84862,3921.70132,3922.5507,3923.39674,3924.23945,3925.07882,3925.91486,3926.74757,3927.57694,3928.40299,3929.22569,3930.04507,3930.86111,3931.67382,3932.48319,3933.28923,3934.09194,3934.89131,3935.68736,3936.48006,3937.26944,3938.05548,3938.83819,3939.61756,3940.3936,3941.16631,3941.93569,3942.70173,3943.46443,3944.22381,3944.97985,3945.73256,3946.48193,3947.22797,3947.97068,3948.71006,3949.4461,3950.1788,3950.90818,3951.63422,3952.35693,3953.0763,3953.79234,3954.50505,3955.21443,3955.92047,3956.62317,3957.32255,3958.01859,3958.7113,3959.40067,3960.08671,3960.76942,3961.4488,3962.12484,3962.79754,3963.46692,3964.13296,3964.79567,3965.45504,3966.11108,3966.76379,3967.41317,3968.05921,3968.70191,3969.34144,3969.97805,3970.61199,3971.24348,3971.87272,3972.4999,3973.1252,3973.74876,3974.37074,3974.99126,3975.61046,3976.22843,3976.84528,3977.4611,3978.07599,3978.69001,3979.30324,3979.91575,3980.52759,3981.13882,3981.7495,3982.35966,3982.96935,3983.57862,3984.18749,3984.796,3985.40417,3986.01205,3986.61964,3987.22698,3987.83409,3988.44098,3989.04768,3989.65419,3990.26054,3990.86674,3991.4728,3992.07874,3992.68455,3993.29026,3993.89587,3994.5014,3995.10684,3995.7122,3996.31749,3996.92273,3997.5279,3998.13302,3998.73809,3999.34312,3999.9481,4000.55305,4001.15797,4001.76285,4002.3677,4002.97253,4003.57733,4004.18211,4004.78687,4005.39161,4005.99633,4006.60104,4007.20573,4007.81041,4008.41508,4009.01974,4009.62438,4010.22902,4010.83365,4011.43827,4012.04288,4012.64749,4013.25209,4013.85668,4014.46127,4015.06586,4015.67044,4016.27502,4016.87959,4017.48416,4018.08873,4018.69329,4019.29786,4019.90242,4020.50697,4021.11153,4021.71608,4022.32064,4022.92519,4023.52974,4024.13428,4024.73883,4025.34338,4025.94792,4026.55247,4027.15701,4027.76155,4028.36609,4028.97063,4029.57518,4030.17972,4030.78425,4031.38879,4031.99333,4032.59787,4033.20241,4033.80695,4034.41148,4035.01602,4035.62056,4036.22509,4036.82963,4037.43417,4038.0387,4038.64324,4039.24777,4039.85231,4040.45685,4041.06138,4041.66592,4042.27045,4042.87499,4043.47952,4044.08406,4044.68859,4045.29313,4045.89766,4046.5022,4047.10673,4047.71127,4048.3158,4048.92034,4049.52487,4050.1294,4050.73394,4051.33847,4051.94301,4052.54754,4053.15208,4053.75661,4054.36115,4054.96568,4055.57021,4056.17475,4056.77928,4057.38382,4057.98835,4058.59289,4059.19742,4059.80195,4060.40649,4061.01102,4061.61556,4062.22009,4062.82463,4063.42916,4064.03369,4064.63823,4065.24276,4065.8473,4066.45183,4067.05637,4067.6609,4068.26543,4068.86997,4069.4745,4070.07904,4070.68357,4071.28811,4071.89264,4072.49717,4073.10171,4073.70624,4074.31078,4074.91531,4075.51984,4076.12438,4076.72891,4077.33345,4077.93798,4078.54252,4079.14705,4079.75158,4080.35612,4080.96065,4081.56519,4082.16972,4082.77426,4083.37879,4083.98332,4084.58786,4085.19239,4085.79693,4086.40146,4087.00599,4087.61053,4088.21506,4088.8196,4089.42413,4090.02867,4090.6332,4091.23773,4091.84227,4092.4468,4093.05134,4093.65587,4094.26041,4094.86494,4095.46947,4096.07401,4096.67854,4097.28308,4097.88761,4098.49214,4099.09668,4099.70121,4100.30575,4100.91028,4101.51482,4102.11935,4102.72404,4103.32917,4103.93499,4104.54172,4105.14959,4105.75878,4106.36948,4106.98185,4107.59606,4108.21223,4108.83051,4109.45102,4110.07386,4110.69915,4111.32693,4111.95722,4112.59001,4113.22529,4113.86308,4114.50336,4115.14615,4115.79143,4116.43922,4117.08951,4117.74229,4118.39758,4119.05536,4119.71565,4120.37843,4121.04372,4121.71151,4122.38179,4123.05458,4123.72986,4124.40765,4125.08793,4125.77146,4126.45824,4127.14826,4127.84153,4128.53806,4129.23785,4129.94089,4130.6472,4131.35677,4132.06961,4132.78571,4133.50509,4134.22774,4134.95367,4135.68287,4136.41536,4137.15112,4137.89017,4138.63251,4139.37813,4140.12704,4140.87925,4141.63474,4142.39353,4143.15561,4143.92099,4144.68967,4145.46164,4146.23692,4147.01549,4147.79737,4148.58255,4149.37103,4150.16281,4150.9579,4151.75629,4152.55799,4153.36299,4154.1713,4154.98291,4155.79783,4156.61605,4157.43757,4158.2624,4159.09053,4159.92196,4160.75669,4161.59471,4162.43604,4163.28066,4164.12857,4164.97977,4165.83426,4166.69203,4167.55309,4168.41742,4169.28503,4170.15591,4171.03006,4171.90746,4172.78812,4173.67204,4174.55919,4175.44958,4176.3432,4177.24005,4178.1401,4179.04336,4179.94981,4180.85944,4181.77224,4182.6882,4183.6073,4184.52954,4185.45489,4186.38336,4187.31492,4188.24957,4189.18729,4190.12808,4191.07192,4192.01881,4192.96874,4193.9217,4194.87767,4195.83666,4196.79864,4197.76362,4198.73159,4199.70254,4200.67645,4201.65333,4202.63317,4203.61595,4204.60168,4205.59035,4206.58194,4207.57647,4208.57391,4209.57426,4210.57752,4211.58368,4212.59274,4213.60469,4214.61952,4215.63724,4216.65784,4217.6813,4218.70764,4219.73684,4220.76889,4221.80223,4222.83556,4223.86889,4224.90223,4225.93556,4226.96889,4228.00223,4229.03556,4230.06889,4231.10223,4232.13556,4233.16889,4234.20223,4235.23556,4236.26889,4237.30223,4238.33556,4239.36889,4240.40223,4241.43556,4242.46889,4243.50223,4244.53556,4245.56889,4246.60223,4247.63556,4248.66889,4249.70223,4250.73556,4251.76889,4252.80223,4253.83556,4254.86889,4255.90223,4256.93556,4257.96889,4259.00223,4260.03556,4261.06889,4262.10223,4263.13531,4264.16785,4265.1996,4266.23031,4267.25978,4268.28779,4269.31416,4270.33873,4271.36133,4272.38183,4273.40009,4274.41598,4275.4294,4276.44025,4277.44842,4278.45383,4279.45642,4280.45611,4281.45285,4282.44657,4283.43722,4284.42477,4285.40915,4286.39034,4287.3683,4288.34298,4289.31437,4290.28242,4291.24714,4292.20853,4293.16658,4294.12131,4295.07269,4296.02075,4296.96547,4297.90686,4298.84491,4299.77963,4300.71102,4301.63907,4302.56379,4303.48518,4304.40324,4305.31796,4306.22935,4307.1374,4308.04212,4308.94351,4309.84156,4310.73628,4311.62767,4312.51573,4313.40045,4314.28183,4315.15989,4316.03461]};var{fps:Ll,distance:Nn}=Of,Js=Nn.length-1,Dl=Js+(Tt-Nn[Js])/(Nn[Js]-Nn[Js-1]);function x3(s){let e=0,t=Js;for(;t-e>1;){let n=Math.floor((e+t)/2);Nn[n]<=s?e=n:t=n}return e+(s-Nn[e])/(Nn[t]-Nn[e])}function Ul(s,e){Uf(s);let t=Nf(),n=[t,t.clone(),t.clone()];s.add(...n);let i=Pf(),r=new he,o=new he,a=0,l=0,c=0,u=0,h=1;function d(v,_){o.x-=v*.004,o.y=ft.clamp(o.y-_*.003,-1.2,1.2)}function f(){o.set(0,0),r.set(0,0)}function m(v){f(),a=x3(v),l=v,h=1,u=0}function x(v,_){if(r.lerp(o,1-Math.exp(-v*17)),_===0)return;h+=ft.clamp(_-h,-5*v,5*v),a+=h*v*Ll,a>=Dl&&(a-=Dl),a<0&&(a+=Dl);let w=Math.min(Js-1,Math.floor(a)),T=Nn[w+1]-Nn[w];l=Math.min(Tt-1e-6,Nn[w]+(a-w)*T),c=T*Ll*Math.abs(h)}function g(){let{p:v,normal:_,right:w,forward:T}=hi(l);n.forEach((R,M)=>{let b=hi(l-2.92*M);R.position.copy(b.p),R.quaternion.copy(b.rot)}),e.up.copy(_).lerp(Un,.24),e.fov=65+c*.25,e.position.copy(v).addScaledVector(_,2.08).addScaledVector(T,.005);let E=hn(l+10).addScaledVector(_,1.46);u===1?(e.position.copy(hn(l-14)).addScaledVector(_,5.4),E=v.clone().addScaledVector(_,1.6),e.fov=61):u===2?(e.up.copy(Un),e.position.addScaledVector(_,8).addScaledVector(w,17).addScaledVector(T,12),E=hn(l-2),e.fov=49):u===0&&(E=i(l,e,c)),e.lookAt(E),e.rotateY(r.x),e.rotateX(r.y)}function p(v,_,w,T){v.font="italic 900 36px Arial",v.fillText(T?0:Math.round(c*3.6),24,w),v.font="bold 11px Arial",v.fillText("KM/H",92,w),v.textAlign="right",v.font="bold 14px sans-serif",v.fillText("轨道高度  "+Math.round(hn(l).y)+" m",_-24,w-16),v.fillStyle="#ffffff88",v.fillRect(_-192,w-5,168,3),v.fillStyle="#cafa52",v.fillRect(_-192,w-5,168*l/Tt,3),v.font="bold 12px sans-serif",v.fillText((l/1e3).toFixed(2)+" / "+(Tt/1e3).toFixed(2)+" km",_-24,w-36)}function y(v,_,w,T,E){let R=$a(l);R&&Ff(v,_,w,T,R,u===0,E)}return{drag:d,centre:f,step:x,frame:g,hud:p,mark:y,speed:()=>c,time:()=>a/Ll,route:{stops:If,at:hn,length:Tt,distance:()=>l,jump:m},changeCamera(){f(),u=(u+1)%4}}}function Bf(){let s=new Audio("coaster/score.mp3");s.volume=.88,s.preservesPitch=!0;let e=!1,t=!1;function n(i){if(i==null){s.paused||s.pause();return}let r=i-s.currentTime;s.readyState>=1&&(s.paused||Math.abs(r)>.35)&&(s.currentTime=i);let o=1+Math.max(-.08,Math.min(.08,r*.4));Math.abs(o-s.playbackRate)>.018&&(s.playbackRate=o),s.paused&&!t&&!e&&(e=!0,s.play().catch(a=>{t=a.name!=="AbortError"}).finally(()=>{e=!1}))}return{follow:n,unlock(){t=!1}}}function kf({renderer:s,scene:e,kit:t},n,i,r){let o=[],a=[],l=s.getRenderTarget(),c=new Ds({side:vt});c.colorWrite=!1;let u=e.overrideMaterial;e.traverseVisible(d=>{!d.isMesh&&!d.isPoints||(d.material.uniforms?.forest&&a.push(d),(d===t.sky||d.isPoints||d.isSkinnedMesh||d.material.uniforms?.forest||d.name==="远景地形"||d.name==="周边城市 · 估算"||!d.isInstancedMesh&&!d.material.uniforms?.lightAtlas)&&o.push(d))});for(let d of o)d.visible=!1;e.overrideMaterial=c;function h(d){let f=new ti(r,r,yn);f.compareFunction=Wr,f.minFilter=f.magFilter=bt;let m=new Yt(r,r,{depthTexture:f}),x=new Pn(-755,755,490,-490,10,2250);x.position.copy(d).multiplyScalar(1100),x.lookAt(0,0,0),s.setRenderTarget(m),s.render(e,x);let g=s.autoClear;e.overrideMaterial=null,s.autoClear=!1,x.layers.set(29);for(let y of a)y.visible=!0,y.layers.enable(29);try{s.render(e,x)}finally{e.overrideMaterial=c,s.autoClear=g;for(let y of a)y.layers.disable(29),y.visible=!1}let p=new fe().multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse);return{texture:f,matrix:p}}try{let d=h(n),f=h(i);return{dawnDepth:{value:d.texture},duskDepth:{value:f.texture},dawnVP:{value:d.matrix},duskVP:{value:f.matrix}}}finally{s.setRenderTarget(l),e.overrideMaterial=u;for(let d of o)d.visible=!0;c.dispose()}}var _3=`
uniform bool touring;
uniform float sunrise, goldenHour, rain, damp, overcast;
uniform vec3 solar;
uniform sampler2D twilightSky, stormSky;
vec3 seasonalSky(vec3 d,vec2 uv,vec2 dx,vec2 dy,vec3 color) {
  vec3 cloud=textureGrad(stormSky,uv,dx,dy).rgb;
  vec3 dusk=textureGrad(twilightSky,uv,dx,dy).rgb;
  float gold=sunrise+goldenHour;
  float alignment=max(0.,dot(d,solar));
  float height=smoothstep(.015,.56,d.y);
  float light=dot(color,vec3(.26,.63,.11));
  float cloudiness=smoothstep(.29,.79,light);
  vec3 blue=color*vec3(.73,.98,1.22);
  vec3 high=mix(vec3(.143,.29,.55),vec3(.94,.50,.24),cloudiness);
  vec3 low=mix(vec3(1.,.49,.245),vec3(1.32,.83,.45),cloudiness);
  vec3 sky=mix(blue,mix(low,high,height)*(.72+light*.49),gold);
  sky=mix(sky,cloud*vec3(.69,.79,.92),overcast);
  sky+=vec3(1.,.66,.32)*gold*(.48*pow(alignment,8.)+1.28*pow(alignment,120.)+5.*pow(alignment,1500.)
            +7.*smoothstep(.99989,.99995,alignment));
  return mix(sky,dusk*vec3(.42,.53,.78),sunset);
}`,v3=`
uniform highp sampler2DShadow dawnDepth, duskDepth;
uniform mat4 dawnVP,duskVP;
float shadeAt(highp sampler2DShadow atlas,mat4 matrix,vec3 p,vec3 normal){
  vec4 projected=matrix*vec4(p+normal*.29,1.);
  vec3 uv=projected.xyz*.5+.5;
  uv.z-=.00013;
  vec2 r=.7/vec2(textureSize(atlas,0));
  return .25*(texture(atlas,uv+vec3(r,0.))+texture(atlas,uv-vec3(r,0.))+
    texture(atlas,uv+vec3(-r.x,r.y,0.))+texture(atlas,uv+vec3(r.x,-r.y,0.)));
}`,y3=`
  if(touring) {
    float gold=sunrise+goldenHour;
    float facing=max(0.,dot(normal,solar));
    vec3 indirectSky=vec3(.354,.46,.625)*(.64+.36*up);
    ambient=mix(ambient,indirectSky,.41*gold);
    direct=mix(direct,vec3(1.63,.86,.36)*facing,gold);
    direct*=1.-.83*overcast;
    ambient*=1.+.38*overcast;
    if(lawn) {
      base*=mix(vec3(1.),vec3(1.38,.89,.55),amberLeaves);
      base*=mix(vec3(1.),vec3(1.05,1.09,.93),blossoms);
    }
    if (damp>.001 && !water && !lawn && up>.69) {
      float roughness=texture2D(road,p.xz*.084).r;
      float film=damp*(.26+.74*smoothstep(.22,.74,roughness))*smoothstep(.69,.98,up);
      base*=1.-.45*film;
      base+=clouds(r)*film*(.092+.6*glancing);
    }
  }
`,M3=`
  if(touring && !water){
    vec3 daySun=vec3(1.,.93,.77);
    vec3 lowSun=vec3(1.,.48,.17);
    float gold=sunrise+goldenHour;
    vec3 key=mix(daySun,lowSun,gold);
    float alignment=max(0.,dot(r,solar));
    float strength=sunlight*(1.-overcast)*(1.-sunset);
    bool glazing=tint.b>tint.r*1.16 && tint.b>tint.g*1.02 && tint.r<.29 && abs(normal.y)<.64;
    if(glazing && surface==0) {
      result+=key*strength*(.85*pow(alignment,92.)+2.94*pow(alignment,690.));
      result+=clouds(r)*(.055+.077*glancing)*(1.-sunset);
    } else if(!lawn){
      result+=key*strength*pow(alignment,42.)*.094;
    }
    float skyLight=max(0.,dot(eye,solar));
    result+=.064*gold*key*pow(skyLight,7.)*smoothstep(8.,120.,meters);
    if (p.x>399. && p.x<510. && p.z>112. && p.z<280. && p.y<2.5){
      vec2 edge=vec2(abs(p.x-455.24),abs(p.z-195.53));
      float beam=smoothstep(0.,44.,edge.x)*(.65+.35*cos(edge.y*.1026));
      result+=sunset*(.43+.51*beam)*base*vec3(.84,.93,1.);
    }
  }
`,b3=`
  if(touring){
    float deciduous=step(1.5,species)*(1.-step(5.5,species))+step(9.5,species);
    float flowering=1.-step(.45,abs(species-5.));
    float lum=dot(color,vec3(.21,.69,.1));
    float crown=smoothstep(.005,.085,lum)*(1.-smoothstep(.52,.84,xy.y));
    vec3 blossomsColor=mix(vec3(1.,.17,.295),vec3(1.,.61,.63),variation);
    float pink=max(flowering,step(.655,variation)*deciduous);
    color*=mix(vec3(1.),vec3(1.18,1.19,.82),blossoms);
    color=mix(color,blossomsColor*(.39+2.56*lum),crown*pink*blossoms*.93);
    vec3 russet=mix(vec3(.88,.105,.021),vec3(1.24,.71,.055),smoothstep(.07,.85,variation));
    float shift=amberLeaves*(.23+.77*max(deciduous,flowering));
    color=mix(color,russet*(lum*2.03+.021),shift*(.38+.62*crown));
    color*=mix(vec3(1.),vec3(1.34,1.,.76),sunrise+goldenHour);
  }
`,zf="uniform float blossoms,amberLeaves;";function S3(s,e){if(!s.isShaderMaterial)return;let t=s.fragmentShader;if(t.includes("vec3 clouds(vec3 direction)")){let n=e.dawnDepth&&t.includes("result*=occlusion"),i=n?`
      if (touring && sunrise>.001)
        sunlight=mix(sunlight,shadeAt(dawnDepth,dawnVP,p,normal),sunrise);
      if (touring && goldenHour>.001)
        sunlight=mix(sunlight,shadeAt(duskDepth,duskVP,p,normal),goldenHour);
    `:"",r=t.replace("vec3 clouds(vec3 direction)",zf+_3+(n?v3:"")+`
vec3 clouds(vec3 direction)`).replace("float horizon=1.",`if(touring) color=seasonalSky(d,uv,dx,dy,color);
  float horizon=1.`).replace("vec3 diffuseLight=mix(",i+y3+`
  vec3 diffuseLight=mix(`).replace("float amount=1.-exp(",M3+`
  float amount=1.-exp(`);if(r===t)throw Error("Unexpected campus shader");s.fragmentShader=r}else if(t.includes("vec3 paint = mix("))s.fragmentShader=t.replace("step(.72, light)*windows","step(.77, light)*windows*(1.-smoothstep(.05,.7,n.y))").replace("1. - .81 * exp","1. - (.81-.14*sunset) * exp");else if(s.uniforms.cover)s.fragmentShader=t.replace("winter*.69*max(0.,n.y)","winter*.69*max(0.,n.y)*(1.-.94*sunset)").replace("float haze=1.",`
        rgb=mix(rgb,rgb*vec3(.48,.67,.96),sunset*.87);
        float edge=max(max(-547.-p.x,p.x-563.),max(-575.-p.z,p.z-566.));
        float verge=1.-smoothstep(2.,46.,edge);
        float lightPools=.5+.5*cos((p.x+p.z)*.2014);
        rgb=mix(rgb,mix(vec3(.048,.082,.043),vec3(.082,.137,.243),winter),.76*verge);
        rgb+=sunset*verge*vec3(.25,.14,.074)*lightPools;
        float haze=1.`).replace("asphalt*vec3(.95,.405,.12)","pow(asphalt,1.45)*vec3(.49,.215,.062)");else if(s.uniforms.forest)s.fragmentShader="uniform bool touring; uniform float sunrise,goldenHour;"+zf+t.replace("color=mix(color,vec3(dot(color",b3+"color=mix(color,vec3(dot(color");else return;Object.assign(s.uniforms,e),s.needsUpdate=!0}function w3(s,e,t){s.onBeforeCompile=n=>{let{mist:i,sightRange:r,sunset:o}=t;Object.assign(n.uniforms,{mist:i,sightRange:r,sunset:o,...e}),n.fragmentShader=`uniform vec3 mist,solar;
    uniform float sightRange,sunset,sunrise,goldenHour,damp;
    uniform bool touring;
    `+n.fragmentShader.replace("#include <opaque_fragment>",`
      if(touring){
        vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float sheen=pow(1.-abs(dot(normalize(vViewPosition),normal)),4.);
        vec3 sky=mix(vec3(.022,.03,.036),mist, smoothstep(-.11,.14,reflected.y));
        float sunspot=max(0.,dot(reflected,solar));
        sky+=mix(vec3(1.,.95,.87),vec3(1.,.54,.24),goldenHour+sunrise)*pow(sunspot,94.)*1.58*(1.-sunset);
        float polished=smoothstep(.18,.97,specular.r);
        float coat=.045+.11*damp+.18*sheen+.58*polished;
        outgoingLight=mix(outgoingLight,sky,coat);
        outgoingLight=mix(outgoingLight,mist,1.-exp(-pow(length(vViewPosition)/sightRange,1.68)));
      }
      #include <opaque_fragment>
    `)},s.needsUpdate=!0}function Hf({scene:s,reflections:e,flakes:t,points:n},i){let r=new Set(e.materials);s.traverse(a=>{a.isMesh&&r.add(a.material)});for(let a of r)a.isMeshPhongMaterial&&a.userData.track&&w3(a,i,n.material.uniforms),S3(a,i);let o=t.material;Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("(.014+.012*position.x)","(.018+.021*position.x)"),o.fragmentShader="uniform bool touring; uniform float snowfall;"+o.fragmentShader.replace("*exposure);","*exposure*(touring?snowfall:1.));"),n.material.fragmentShader="uniform float sunset;"+n.material.fragmentShader.replace("glow*strength","glow*strength*sunset"),n.material.needsUpdate=o.needsUpdate=!0}function Vf(s,e){let t=new Rt,n={...e,time:{value:0},travel:{value:new I}},i=71073;function r(d,f){let m=new Float32Array(d*(f?6:3)),x=()=>(i=i*16807%2147483647)/2147483647;for(let p=0;p<m.length;p+=f?6:3){for(let y=0;y<3;y++)m[p+y]=x();f&&m.copyWithin(p+3,p,p+3)}let g=new rt;return g.setAttribute("position",new Je(m,3)),g}let o=new Vi(r(9100,!0),new Ve({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time, rain;
      uniform vec3 travel;
      varying float opacity;
      void main(){
        vec3 span=vec3(44.,29.,44.);
        vec3 velocity=vec3(2.8,-10.-position.x*4.,.46);
        vec3 p=mod(position*span+velocity*time-cameraPosition+.5*span,span)-.5*span;
        float tail=float(gl_VertexID%2);
        float d=length(p);
        opacity=(.34-.16*tail)*rain*smoothstep(1.,4.,d)*(1.-smoothstep(9.,21.,d));
        p-=(velocity-travel)*tail*.009;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
      }`,fragmentShader:`varying float opacity; void main(){
      gl_FragColor=vec4(.68,.82,.98,opacity);
      #include <colorspace_fragment>
    }`})),a=[];for(let d of[-1,1])for(let f of[134.31,195.53,256.75])for(let m=-1;m<=1;m++)a.push(455.24+d*42.8,24.58,f+m*1.37);let l=new rt;l.setAttribute("position",new tt(a,3));let c=new nn(l,new Ve({uniforms:n,transparent:!0,depthWrite:!1,blending:Ki,vertexShader:`
      varying float light;
      uniform float snowfall;
      void main() {
        vec4 p=modelViewMatrix*vec4(position,1.);
        float distance=length(p.xyz);
        light=snowfall*(1.-smoothstep(180.,460.,distance));
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(6900./distance,3.,146.);
      }`,fragmentShader:`varying float light; void main(){
      vec2 q=gl_PointCoord-.5;
      float r=dot(q,q);
      gl_FragColor=vec4(.83,.92,1.,light*(1.39*exp(-r*600.)+.15*exp(-r*25.)));
    }`})),u=new nn(r(310,!1),new Ve({uniforms:n,depthWrite:!1,transparent:!0,vertexShader:`
      uniform float time, blossoms, amberLeaves;
      varying vec3 shade;
      varying float opacity, angle;
      void main(){
        vec3 span=vec3(44.,29.,44.);
        float sway=6.28*position.x+time*(1.+position.z);
        vec3 p=mod(position*span+vec3(1.2,-1.1,.29)*time+
          vec3(sin(sway),sin(.47*sway)*.23,cos(.84*sway))-.1*span-cameraPosition,span)-.5*span;
        vec3 view=mat3(viewMatrix)*p;
        float d=length(p);
        opacity=(blossoms+amberLeaves)*smoothstep(.65,2.8,d)*(1.-smoothstep(9.,19.,d))*
          (1.-smoothstep(14.,38.,p.y+cameraPosition.y));
        shade=mix(vec3(1.,.61,.7),vec3(.96,.33,.045),amberLeaves);
        angle=sway*2.6;
        gl_Position=projectionMatrix*vec4(view,1.);
        gl_PointSize=clamp((27.+position.z*36.)/max(1.,-view.z),1.,19.);
      }`,fragmentShader:`varying vec3 shade; varying float opacity,angle;
      void main(){
        vec2 q=gl_PointCoord-.5;
        q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*q;
        q.x*=1.1+abs(sin(angle))*.83;
        gl_FragColor=vec4(shade,opacity*(1.-smoothstep(.25,.48,length(q))));
        #include <colorspace_fragment>
      }`}));for(let d of[o,u,c])d.frustumCulled=!1,d.renderOrder=49,t.add(d);let h=new I;return t.update=(d,f,m)=>{let x=n.travel.value;x.subVectors(d.position,h).divideScalar(Math.max(m,.001)),x.length()>78&&x.set(0,0,0),h.copy(d.position),n.time.value=f,o.visible=e.rain.value>.001,u.visible=e.blossoms.value+e.amberLeaves.value>.001},s.add(t),t}function Gf(s){let e=s.getObjectByName("周边城市 · 估算"),t=s.getObjectByName("远景地形");if(!e||!t)return;let n=t.parent,i=new Map;n.traverse(E=>{let R=E.material?.uniforms;!R?.forest||!R.species||i.set(R.species.value,E)});let r=[0,1,2,3,4,10].filter(E=>i.has(E));if(!r.length)return;let o=new fe,a=[];for(let E=0;E<e.count;E++){e.getMatrixAt(E,o);let R=o.elements;Math.abs(R[12])>1040||Math.abs(R[14])>1040||a.push({x:R[12],z:R[14],halfX:Math.abs(R[0])*.5+Math.abs(R[8])*.5+2,halfZ:Math.abs(R[2])*.5+Math.abs(R[10])*.5+2})}let l=t.geometry,c=l.attributes.position,{width:u,widthSegments:h}=l.parameters,d=u/h;function f(E,R){let M=(E+u/2)/d,b=(R+u/2)/d,P=Math.floor(M)+Math.floor(b)*(h+1),U=M%1,B=b%1;return ft.lerp(ft.lerp(c.getY(P),c.getY(P+1),U),ft.lerp(c.getY(P+h+1),c.getY(P+h+2),U),B)}let m=1222,x=()=>(m=m*16807%2147483647)/2147483647,g=new Map,p=[];function y(E,R,M,b=!1){if(!b&&a.some(B=>Math.abs(B.x-E)<B.halfX&&Math.abs(B.z-R)<B.halfZ))return;let P=r[Math.floor(x()*r.length)],U=P+"/"+Math.floor(E/390)+"/"+Math.floor(R/390);g.has(U)||g.set(U,{id:P,locations:[]}),g.get(U).locations.push([E,b?-.45:f(E,R)-.15,R,M])}for(let E=-550;E<566;E+=7.8){let R=()=>x()*1.6-.8,M=()=>.75+.36*x();Math.abs(E)>14&&(y(E,566.4+R(),M(),!0),y(E,-575.4+R(),M(),!0)),y(-548+R(),E,M(),!0),y(564+R(),E,M(),!0),Math.round((E+550)/7.8)%4===0&&p.push(E,4.8,565,E,4.8,-574,563,4.8,E,-547,4.8,E)}for(let E=0;E<4700;E++){let R=(x()-.5)*1700,M=580+x()**1.5*270,[b,P]=[[R,M],[R,-M],[M,R],[-M,R]][E%4];Math.abs(Math.abs(R)%135-68)<10||Math.abs(M%106-55)<7||y(b,P,.6+x()*.76)}for(let{id:E,locations:R}of g.values()){let M=i.get(E),b=new Ct(M.geometry,M.material,R.length);b.name="周边绿化 · 估算",b.renderOrder=M.renderOrder,R.forEach(([P,U,B,H],N)=>{b.setMatrixAt(N,o.makeScale(H,H,H).setPosition(P,U,B))}),b.computeBoundingSphere(),b.boundingSphere.radius+=14,n.add(b)}let v=s.getObjectByName("云谷与周边街灯");if(!v)return;let _=new rt;_.setAttribute("position",new tt(p,3)),_.setAttribute("power",new Je(new Float32Array(p.length/3).fill(1.04),1));let w=new nn(_,v.material);w.renderOrder=3,n.add(w);let T=new Ct(new Vt(.062,.112,6,6),new Bt({color:4409680}),p.length/3);for(let E=0;E<p.length;E+=3)T.setMatrixAt(E/3,o.makeTranslation(p[E],1.75,p[E+2]));n.add(T)}var $s=(s,e,t)=>ft.smootherstep(s,e,t),ui=(s,e,t,n,i)=>$s(s,e,t)*(1-$s(s,n,i));function T3(s){let e=1-$s(s,0,.056),t=.94*(e+$s(s,.761,.953)),n=ui(s,0,.052,.095,.23),i=ui(s,.005,.065,.166,.241),r=ui(s,.285,.327,.369,.423),o=ui(s,.28,.347,.415,.546),a=ui(s,.415,.508,.683,.806),l=ui(s,.432,.526,.666,.785),u=ui(s,.246,.32,.379,.46)+ui(s,.698,.779,.816,.942),h=ui(s,.728,.785,.905,.996)+.28*(e+$s(s,.905,.996)),d=.67*(e+$s(s,.726,.876));return{night:t,morning:n,spring:i,shower:r,wet:o,autumn:a,evening:l,overcast:u,snow:h,frost:d}}function Wf(s,e,t){let{kit:n,scene:i,renderer:r,points:o,flakes:a}=s,l=n.shared,c=n.atmosphereAt,u=e.position.clone(),h={touring:{value:!1},blossoms:{value:0},amberLeaves:{value:0},sunrise:{value:0},goldenHour:{value:0},rain:{value:0},damp:{value:0},overcast:{value:0},snowfall:{value:0},solar:{value:u.clone().normalize()}},d=new de(12113901),f=new de(16766892),m=new de(16499865),x=new de(12044505),g=new de(3493239),p=new I(1,.43,-.29).normalize(),y=new I(.922,1,.627).normalize(),v=new I(-1,.39,.36).normalize(),_=new de(16774364),w=new de(16760183),T=new de(11192314),E=new de(11388671),R,M;function b(){s.setWeather("dusk"),h.twilightSky={value:l.panorama.value},s.setWeather("snow"),h.stormSky={value:l.panorama.value},s.setWeather("day"),Gf(i),!matchMedia("(pointer:coarse)").matches&&r.capabilities.maxTextures>=16&&Object.assign(h,kf(s,p,v,2048)),Hf(s,h),M=Vf(i,h)}function P(N){N&&!M&&b(),h.touring.value=N,n.atmosphereAt=N?U:c,N||(e.position.copy(u),e.color.set(16772561),t.color.set(16777215),t.groundColor.set(9213871),M&&(M.visible=!1))}function U(){let{morning:N,evening:W,overcast:J,night:k,frost:ee,snow:ie}=R;l.sunset.value=k,l.winter.value=ee,l.mist.value.copy(d).lerp(f,N*.88).lerp(m,W*.87).lerp(x,J).lerp(g,k),l.sightRange.value=1500-475*N-345*W-845*J+180*k,l.sunTint.value.set(1,1,1).multiplyScalar(1-.17*J).lerp(B,k),l.skyRotation.value=2.32+l.time.value*8e-4,o.visible=k>.001,a.visible=ie>.001}let B=new I(.17,.25,.47);function H(N,W,J,k){R=T3(N);let{morning:ee,spring:ie,shower:ve,wet:Fe,autumn:oe,evening:ye,overcast:Te,snow:X,night:K}=R;return h.blossoms.value=ie,h.amberLeaves.value=oe,h.sunrise.value=ee,h.goldenHour.value=ye,h.rain.value=ve,h.damp.value=Fe,h.overcast.value=Te,h.snowfall.value=X,h.solar.value.copy(y).lerp(p,ee).lerp(v,ye).normalize(),e.position.copy(h.solar.value).multiplyScalar(340),e.intensity=(2.17-1.67*Te)*(1-.84*K),e.color.copy(_).lerp(w,ee+ye).lerp(T,K),t.color.set(14478335).lerp(E,K),t.intensity=(1.31+Te*.43)*(1-.65*K),M.visible=!0,M.update(J,W,k),ve}return{enable:P,update:H}}function Xf(s,e,t,n,i){let r=document.createElement("dialog");r.id="itinerary",r.innerHTML=`<div class="itinerary-top"><h2>环游云谷 · ${(s.length/1e3).toFixed(2)} km</h2>
    <button aria-label="关闭路线">关闭</button></div>
    <div class="route-body"><canvas width="1110" height="1141"></canvas><div class="stop-list"></div></div>`,document.body.append(r);let o=r.querySelector("canvas"),a=o.getContext("2d"),l=r.querySelector(".stop-list"),c=s.stops.map(f=>{let m=f.pin;return{...f,x:m.x-e.left,y:m.z-e.top}});function u(f){a.drawImage(i,0,0,o.width,o.height),a.fillStyle="#ffffff38",a.fillRect(0,0,o.width,o.height),a.lineJoin="round",a.beginPath();for(let x=0;x<s.length;x+=2){let g=s.at(x);a.lineTo(g.x-e.left,g.z-e.top)}a.closePath(),a.strokeStyle="#ffffff",a.lineWidth=12,a.stroke(),a.strokeStyle="#135a66",a.lineWidth=6,a.stroke(),a.font="bold 25px sans-serif",a.textAlign="center",a.textBaseline="middle";for(let x of c){let{x:g,y:p,name:y}=x,v=f===x;a.fillStyle=v?"#cafa52":"#0b2634";let _=a.measureText(y).width+25,w=Math.max(_/2+5,Math.min(g,o.width-_/2-5)),E=p<60||["medicine","lattice","conference"].includes(x.id)?p+37:p-36;a.beginPath(),a.roundRect(w-_/2,E-19,_,38,9),a.fill(),a.beginPath(),a.arc(g,p,10,0,Math.PI*2),a.fill(),a.strokeStyle="white",a.lineWidth=3,a.stroke(),a.fillStyle=v?"#0b2634":"white",a.fillText(y,w,E),x.rect={cx:w,cy:E,w:_}}let m=s.at(s.distance());a.beginPath(),a.arc(m.x-e.left,m.z-e.top,14,0,2*Math.PI),a.fillStyle="#f75324",a.fill(),a.stroke()}let h=!1;function d(f){s.jump(f.start),h=!1,r.close()}for(let f of c){let m=document.createElement("button");m.textContent=f.name;let x=document.createElement("small");x.textContent=(f.center/1e3).toFixed(2)+" km",m.append(x),m.onclick=()=>d(f),m.onpointerenter=m.onfocus=()=>u(f),l.append(m)}return o.onclick=f=>{let m=o.getBoundingClientRect(),x=(f.clientX-m.left)*o.width/m.width,g=(f.clientY-m.top)*o.height/m.height,p=c.find(({rect:y,...v})=>Math.hypot(v.x-x,v.y-g)<25||Math.abs(x-y.cx)<y.w/2&&Math.abs(g-y.cy)<22);p&&d(p)},r.querySelector("button").onclick=()=>r.close(),r.onclose=()=>t(h),()=>{if(r.open)return r.close();h=n(),t(!0);let f=c.find(x=>s.distance()>=x.start&&s.distance()<x.end);if(r.showModal(),u(f),l.querySelector("[aria-current]")?.removeAttribute("aria-current"),!f)return;let m=l.children[c.indexOf(f)];m.setAttribute("aria-current","location"),m.scrollIntoView({block:"nearest"})}}function Yf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new rt,c=0;for(let u=0;u<s.length;++u){let h=s[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=s[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=qf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=qf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function qf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Je(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Nl(s,e){if(e===rl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Hs||e===Gr){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Hs)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Qs=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vl(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new zl(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=oi.extractUrlBase(e);o=oi.resolveURL(c,this.path)}else o=oi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Us(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jf){try{o[qe.KHR_BINARY_GLTF]=new ih(e)}catch(h){i&&i(h);return}r=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:o[h]=new kl;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new sh(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[h]=new rh;break;case qe.KHR_MESH_QUANTIZATION:o[h]=new oh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function E3(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zl=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new de(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],kt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ri(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Nr(u),c.distance=h;break;case"spot":c=new Ur(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},kl=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let i=[];e.color=new de(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,$e))}return Promise.all(i)}},Hl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}},Gl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,$e)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ql=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(a[0],a[1],a[2],kt),Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(a[0],a[1],a[2],kt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,$e)),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},$l=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},jl=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ql=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},eh=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},th=class{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},nh=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Sn.TRIANGLES&&c.mode!==Sn.TRIANGLE_STRIP&&c.mode!==Sn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let x=new fe,g=new I,p=new Mt,y=new I(1,1,1),v=new Ct(m.geometry,m.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(g,p,y));for(let _ in l)if(_==="_COLOR_0"){let w=l[_];v.instanceColor=new _n(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);ut.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},jf="glTF",Yr=12,Kf={JSON:1313821514,BIN:5130562},ih=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Yr,r=new DataView(e,Yr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Kf.JSON){let c=new Uint8Array(e,Yr+o,a);this.content=n.decode(c)}else if(l===Kf.BIN){let c=Yr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=ch[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=ch[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=js[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}h(f)},a,c,kt,d)})})}},rh=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},oh=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},nc=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,x=m-c,g=-2*f+3*d,p=f-d,y=1-g,v=p-d+h;for(let _=0;_!==a;_++){let w=o[x+_+a],T=o[x+_+l]*u,E=o[m+_+a],R=o[m+_]*u;r[_]=y*w+v*T+g*E+p*R}return r}},A3=new Mt,ah=class extends nc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return A3.fromArray(r).normalize().toArray(r),r}},Sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zf={9728:zt,9729:bt,9984:oa,9985:Ns,9986:$i,9987:Ln},Jf={33071:mn,33648:bs,10497:gn},Fl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Si={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},R3={CUBICSPLINE:void 0,LINEAR:Oi,STEP:Fi},Ol={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function C3(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Wi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),s.DefaultMaterial}function is(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function I3(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function P3(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L3(s){let e,t=s.extensions&&s.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bl(t.attributes):e=s.indices+":"+Bl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Bl(s.targets[n]);return e}function Bl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function lh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function D3(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var U3=new fe,hh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new E3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Zt(this.options.manager):this.textureLoader=new Fr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return is(r,a,i),Xn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(oi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Fl[i.type],a=js[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Je(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Fl[i.type],c=js[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(x=new c(a,p*f,i.count*f/u),v=new Rs(x,f/u),t.cache.add(y,v)),g=new Cs(v,l,d%f/u,m)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),g=new Je(x,l,m);if(i.sparse!==void 0){let p=Fl.SCALAR,y=js[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new y(o[1],v,i.sparse.count*p),T=new c(o[2],_,i.sparse.count*l);a!==null&&(g=new Je(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,R=w.length;E<R;E++){let M=w[E];if(g.setX(M,T[E*l]),l>=2&&g.setY(M,T[E*l+1]),l>=3&&g.setZ(M,T[E*l+2]),l>=4&&g.setW(M,T[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Zf[d.magFilter]||bt,u.minFilter=Zf[d.minFilter]||Ln,u.wrapS=Jf[d.wrapS]||gn,u.wrapT=Jf[d.wrapT]||gn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==bt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Ft(x);g.needsUpdate=!0,d(g)}),t.load(oi.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Xn(h,o),h.userData.mimeType=o.mimeType||D3(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ls,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ps,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Wi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[qe.KHR_MATERIALS_UNLIT]){let h=i[qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new de(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],kt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,$e)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vt);let u=r.alphaMode||Ol.OPAQUE;if(u===Ol.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ol.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){let h=r.emissiveFactor;a.emissive=new de().setRGB(h[0],h[1],h[2],kt)}return r.emissiveTexture!==void 0&&o!==Bt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,$e)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Xn(h,r),t.associations.set(h,{materials:e}),r.extensions&&is(i,h,r),h})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return $f(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=L3(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=$f(new rt,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?C3(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],g=o[f],p,y=c[f];if(g.mode===Sn.TRIANGLES||g.mode===Sn.TRIANGLE_STRIP||g.mode===Sn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new br(x,y):new je(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Sn.TRIANGLE_STRIP?p.geometry=Nl(p.geometry,Gr):g.mode===Sn.TRIANGLE_FAN&&(p.geometry=Nl(p.geometry,Hs));else if(g.mode===Sn.LINES)p=new Vi(x,y);else if(g.mode===Sn.LINE_STRIP)p=new Hi(x,y);else if(g.mode===Sn.LINE_LOOP)p=new wr(x,y);else if(g.mode===Sn.POINTS)p=new nn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&P3(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Xn(p,r),g.extensions&&is(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&is(i,h[0],r),h[0];let d=new Rt;r.extensions&&is(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ht(ft.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Pn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new fe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Sr(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let v=0,_=d.length;v<_;v++){let w=d[v],T=f[v],E=m[v],R=x[v],M=g[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,T,E,R,M);if(b)for(let P=0;P<b.length;P++)p.push(b[P])}let y=new Xi(r,void 0,p);return Xn(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,U3)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Is:c.length>1?u=new Rt:c.length===1?u=c[0]:u=new ut,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Xn(u,r),r.extensions&&is(n,u,r),r.matrix!==void 0){let h=new fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Rt;n.name&&(r.name=i.createUniqueName(n.name)),Xn(r,n),n.extensions&&is(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof Qt||d instanceof Ft)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Si[r.path]===Si.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Si[r.path]){case Si.weights:c=zn;break;case Si.rotation:c=kn;break;case Si.translation:case Si.scale:c=Hn;break;default:n.itemSize===1?c=zn:c=Hn;break}let u=i.interpolation!==void 0?R3[i.interpolation]:Oi,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+Si[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof kn?ah:nc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function N3(s,e,t){let n=e.attributes,i=new Ot;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let u=lh(js[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=lh(js[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Kt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function $f(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=ch[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Xn(s,e),N3(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?I3(s,e.targets,t):s})}var ic=new Map;function It(s){let e=globalThis.walkArchive;if(!e)return new URL("assets/"+s+"?v=2.0.0-c3b0672",document.baseURI).href;if(ic.has(s))return ic.get(s);if(!Object.hasOwn(e,s))throw new Error("缺少漫游资源 "+s);let[t,n]=e[s],i=atob(n),r=new Uint8Array(i.length);for(let a=0;a<r.length;a++)r[a]=i.charCodeAt(a);let o=URL.createObjectURL(new Blob([r],{type:t}));return ic.set(s,o),delete e[s],o}async function Qf(s){if(!s.ok)throw new Error("读取地形失败 "+s.status);let e=await s.arrayBuffer(),t=new Uint8Array(e);if(t[0]!==31||t[1]!==139)return t;let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(n).arrayBuffer())}async function fi(s){return Qf(await fetch(It(s+".gz")))}async function sc(s,e,t){if(!globalThis.walkArchive)return s.loadAsync(It(e),t);let n=e+".gz",i=It(n),r=await Qf(await fetch(i));return URL.revokeObjectURL(i),ic.delete(n),t?.({loaded:r.length,total:r.length}),s.parseAsync(r.buffer,"")}async function ed(s){let[e,t]=await Promise.all([new Zt().loadAsync(It("trees.webp")),fetch(It("trees.json")).then(l=>l.json())]);e.anisotropy=2,e.colorSpace=$e;let n=new en(1,1),i=new Bt({color:6379085}),r=new Vt(.055,.119,1,7),o=t.species.map((l,c)=>new Ve({uniforms:{...s.shared,forest:{value:e},species:{value:c},extent:{value:l.scale},centerHeight:{value:l.center}},side:vt,vertexShader:`
      uniform float species;
      uniform float extent;
      uniform float centerHeight;
      varying vec2 xy;
      varying float angle;
      varying float variation;
      varying float distanceToEye;
      void main(){
        vec3 origin=instanceMatrix[3].xyz;
        variation=fract(dot(origin.xz,vec2(37.04,31.417)));
        vec3 middle=origin+vec3(0.,centerHeight*length(instanceMatrix[1].xyz),0.);
        vec3 eye=normalize(cameraPosition-middle);
        angle=clamp(asin(clamp(eye.y,0.,.9999))*57.296,5.,83.);
        vec3 right=normalize(cross(vec3(0.,1.,0.),eye+vec3(.00001,0.,0.)));
        vec3 top=mix(vec3(0.,1.,0.),normalize(cross(eye,right)),smoothstep(.014,.29,eye.y));
        vec3 p=middle+extent*(right*position.x*length(instanceMatrix[0].xyz)
                          +top*position.y*length(instanceMatrix[1].xyz));
        distanceToEye=distance(cameraPosition,middle);
        xy=vec2(variation>.47 ? 1.-uv.x : uv.x,1.-uv.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      uniform sampler2D forest;
      uniform float species;
      uniform float sunset;
      uniform float winter;
      uniform float sightRange;
      uniform vec3 mist;
      uniform vec3 sunTint;
      varying vec2 xy;
      varying float angle;
      varying float variation;
      varying float distanceToEye;
      vec4 tile(float elevation){
        float number=species+elevation*12.;
        vec2 origin=vec2(mod(number,6.),floor(number/6.));
        vec2 st=(origin+clamp(xy,vec2(.014),vec2(.986)))/6.;
        return texture2D(forest,vec2(st.x,1.-st.y),-.56);
      }
      void main(){
        float lo=angle<=42.?0.:1.;
        float factor=lo==0. ? smoothstep(12.,36.,angle) : smoothstep(52.,76.,angle);
        vec4 sampleA=tile(lo);
        vec4 sampleB=tile(lo+1.);
        vec4 leaf=mix(sampleA,sampleB,factor);
        float threshold=mix(.37,.185,smoothstep(38.,198.,distanceToEye));
        if (leaf.a<threshold) discard;
        vec3 color=leaf.rgb*(.97+.27*variation)*vec3(.86,1.03,.94);
        color=mix(color,vec3(dot(color,vec3(.28,.55,.17)))*vec3(.57,.78,.86),winter*.84);
        float snow=smoothstep(.018,.173,leaf.g)*(1.-smoothstep(.39,.8,xy.y));
        color=mix(color,vec3(.84,.887,.92),winter*snow*.94);
        color*=sunTint;
        color=mix(color,mist,1.-exp(-pow(distanceToEye/sightRange,1.64)));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }
    `}));function a(l){let c=[];l.traverse(h=>{h.isInstancedMesh&&h.name.includes("draft")&&c.push(h)});let u=new fe;for(let h of c){let d=t.species.findIndex(p=>h.name.startsWith(p.name.replaceAll(" ","_")));if(d<0)continue;let f=t.species[d],m=new Ct(r,i,h.count),x=f.center*.68,g=new fe().makeScale(1,x,1);g.setPosition(0,x*.5,0);for(let p=0;p<h.count;p++)h.getMatrixAt(p,u),m.setMatrixAt(p,u.multiply(g));m.computeBoundingSphere(),m.name="Trunks",h.parent.add(m),h.material=o[d],h.geometry=n,h.boundingSphere&&(h.boundingSphere.radius+=f.scale*.63),h.renderOrder=5}}return{substitute:a}}function td(s,e){let t=382477;function n(){return t=t*48271%2147483647,t/2147483647}let i=["#9375c3","#634586","#b896da","#8060ba","#d95331","#ae282e","#ec6742","#981438"],r=[],o=new de,a=new de,l=[],c=4.57,u=-5.65,h=501.61;for(let x=0;x<3;x++){let g=[3.664,2.723,2.009][x],p=[1.12,.94,.44][x],y=2*Math.PI*g+c*4,v=Math.round(y/.087);for(let _=0;_<v;_++){let w=_*y/v,T,E,R,M;if(w<2*c)T=-c+w,E=g,R=0,M=1;else if(w<2*c+Math.PI*g){let b=(w-2*c)/g;T=c+g*Math.sin(b),E=g*Math.cos(b),R=Math.sin(b),M=Math.cos(b)}else if(w<4*c+Math.PI*g)T=c-(w-2*c-Math.PI*g),E=-g,R=0,M=-1;else{let b=(w-4*c-Math.PI*g)/g;T=-c-g*Math.sin(b),E=-g*Math.cos(b),R=-Math.sin(b),M=-Math.cos(b)}for(let b=0;b<5;b++){let P=p*((b+n())/5-.5),U=u+T+R*P+.04*n(),B=h+E+M*P+.04*n(),H=.303+n()*.107+(x===1?.038:0);o.setRGB(.024+n()*.04,.068+n()*.087,.013+n()*.016),r.push([U,.23,B,.115,H-.165,.151]),l.push(...o.toArray()),a.set(i[(x===0?0:4)+Math.floor(n()*4)]),a.multiplyScalar(.52+n()*.6),r.push([U,H,B,.037+.029*n(),.054+n()*.077,.048+n()*.028]),l.push(...a.toArray())}}}let d=new Ve({uniforms:e.shared,vertexShader:`
      varying vec3 rgb;
      varying float snow;
      void main() {
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        snow=clamp(n.y+.32,0.,1.);
        rgb=instanceColor*(.48+.58*max(dot(n,normalize(vec3(.65,1.,.64))),0.));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 rgb;
      varying float snow;
      uniform float winter;
      uniform float sunset;
      uniform vec3 sunTint;
      void main() {
        vec3 base=mix(rgb,vec3(.85,.873,.918),winter*clamp(.37+snow,.45,1.));
        base*=sunTint*(1.-.49*sunset);
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }
    `}),f=new Ct(new Rr(1,0),d,r.length),m=new fe;for(let x=0;x<r.length;x++){let[g,p,y,v,_,w]=r[x];m.makeScale(v,_,w),m.setPosition(g,p,y),f.setMatrixAt(x,m)}return f.instanceColor=new _n(new Float32Array(l),3),f.computeBoundingSphere(),f.name="南门花坛",s.add(f),f}async function nd(s,e){let[t,n,i]=await Promise.all([fetch(It("district.bin")).then(y=>y.arrayBuffer()),new Zt().loadAsync(It("district.webp")),new Zt().loadAsync(It("roads.webp"))]);n.colorSpace=$e;let[r,o,a,l]=new Int32Array(t,0,4),c=new Float32Array(t,16,7*a),u=new Int16Array(t,16+c.byteLength,r*r),h=new en(o*2,o*2,r-1,r-1);h.rotateX(-Math.PI*.5);let d=h.attributes.position;for(let y=0;y<u.length;y++)d.setY(y,u[y]/l);h.computeVertexNormals(),h.computeBoundingSphere();let f=new Ve({uniforms:{...e.shared,cover:{value:n},lights:{value:i}},side:vt,vertexShader:`
      varying vec3 p;
      varying vec3 n;
      void main() {
        p=position;
        n=normal;
        #ifdef USE_INSTANCING
          p=(instanceMatrix*vec4(p,1.)).xyz;
          n=normalize(mat3(instanceMatrix)*n);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      varying vec3 n;
      uniform float winter;
      uniform float sunset;
      uniform float sightRange;
      uniform vec3 sunTint;
      uniform vec3 mist;
      uniform sampler2D cover;
      uniform sampler2D lights;
      float rand(vec2 a) {
        vec3 q=fract(a.xyy*.1031);
        q+=dot(q,q.yzx+31.33);
        return fract((q.x+q.y)*q.z);
      }
      void main() {
        float eyeDistance=distance(p,cameraPosition);
        float shade=max(0.,dot(normalize(n),normalize(vec3(.62,1.,.47))));
        vec3 rgb;
        #ifdef USE_INSTANCING
          rgb=mix(vec3(.30,.31,.32),vec3(.242,.248,.257),max(n.y,0.))*(.53+.58*shade);
          if(abs(n.y)<.46) {
            vec2 face=vec2(abs(n.z)>.6?p.x:p.z,p.y);
            face*=vec2(.376,.301);
            vec2 inside=abs(fract(face)-.5);
            float glass=1.-smoothstep(.23,.39,max(inside.x,inside.y));
            float lamp=step(.65,rand(floor(face)));
            float close=1.-smoothstep(1050.,3650.,eyeDistance);
            rgb*=1.-.66*glass*close;
            rgb*=sunTint;
            float farGlow=smoothstep(630.,1700.,eyeDistance)*.065*rand(floor(p.xz*.14));
            rgb+=sunset*(lamp*glass*close+farGlow)*vec3(.87,.53,.22);
          } else rgb*=sunTint;
        #else
          vec2 uv=p.xz*vec2(1.,-1.)/10240.+.5;
          rgb=texture2D(cover,uv).rgb*vec3(.87,.93,.85)*(.6+.44*shade)*sunTint;
          float asphalt=texture2D(lights,uv).r;
          rgb=mix(rgb,vec3(.15,.157,.165)*sunTint,.64*smoothstep(.08,.33,asphalt));
          rgb+=sunset*(asphalt*vec3(.95,.405,.12)+.015*vec3(.66,.33,.125));
        #endif
        rgb=mix(rgb,vec3(.834,.878,.906),winter*.69*max(0.,n.y));
        float haze=1.-exp(-pow(eyeDistance/(sightRange*1.14),1.94));
        gl_FragColor=vec4(mix(rgb,mist,haze),1.);
        #include <colorspace_fragment>
      }
    `}),m=new Ct(new Ht,f,a),x=new fe,g=new I;for(let y=0;y<a;y++){let v=y*7;x.makeRotationY(-c[v+6]),x.scale(g.set(c[v+3],c[v+5],c[v+4])),x.setPosition(c[v],c[v+2],c[v+1]),m.setMatrixAt(y,x)}m.name="周边城市 · 估算",m.computeBoundingSphere();let p=new je(h,f);p.name="远景地形",m.renderOrder=2,p.renderOrder=3,s.add(p,m)}async function id(s,e){let t=await fetch(It("streetlights.bin")).then(h=>h.arrayBuffer()),n=new Float32Array(t),i=[],r=[];for(let h=0;h<n.length;h+=4)i.push(n[h],n[h+1],n[h+2]),r.push(n[h+3]);let o=new fe,a=new I;s.updateMatrixWorld(!0),s.traverse(h=>{if(!h.isInstancedMesh||!/Street light|Flared lamp/.test(h.name))return;let d=h.name.includes("Flared lamp");for(let f=0;f<h.count;f++)h.getMatrixAt(f,o),a.set(d?0:1.97,d?3.44:7.13,0).applyMatrix4(o).applyMatrix4(h.matrixWorld),i.push(a.x,a.y,a.z),r.push(d?.86:1.12)});let l=new rt;l.setAttribute("position",new tt(i,3)),l.setAttribute("power",new tt(r,1));let c=new Ve({uniforms:{...e.shared,pixels:{value:800}},transparent:!0,blending:Ki,depthWrite:!1,vertexShader:`
      attribute float power;
      uniform float pixels;
      uniform float sightRange;
      varying float strength;
      void main(){
        vec4 view=modelViewMatrix*vec4(position,1.);
        float d=max(1.,length(view.xyz));
        view.xyz*=1.-min(.65,.18/d);
        gl_Position=projectionMatrix*view;
        float scale=pixels*projectionMatrix[1][1]*.5;
        gl_PointSize=clamp(2.6*scale/d,2.4,48.);
        strength=power*exp(-pow(d/sightRange,1.6))*
          mix(.15,1.,smoothstep(.09,.9,scale/d));
      }`,fragmentShader:`
      varying float strength;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r2=dot(p,p);
        if(r2>1.) discard;
        float glow=exp(-r2*4.)*.23+exp(-r2*29.)*.64;
        gl_FragColor=vec4(mix(vec3(1.,.54,.18),vec3(1.,.95,.79),exp(-r2*31.)),glow*strength);
      }`}),u=new nn(l,c);return u.name="云谷与周边街灯",u.frustumCulled=!1,u.visible=!1,u.renderOrder=3,s.add(u),u}async function sd(){let s=await fetch(It("panorama/views.json")).then(c=>c.json()),e=new Zt,t={environment:{value:null}},n=new je(new Gi(2600,48,30),new Ve({uniforms:t,side:Pt,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      }`,fragmentShader:`
      uniform sampler2D environment;
      varying vec3 ray;
      const float pi=3.141592653589793;
      void main(){
        vec3 direction=normalize(ray);
        float u=.5+atan(direction.x,-direction.z)/(2.*pi);
        float v=.5+asin(clamp(direction.y,-1.,1.))/pi;
        // Neighbouring rays can straddle 0/1 at the south meridian. Use the
        // short arc for mip selection or the seam samples the smallest mip.
        vec2 uv=vec2(u,v);
        vec2 dx=dFdx(uv);
        vec2 dy=dFdy(uv);
        dx.x-=floor(dx.x+.5);
        dy.x-=floor(dy.x+.5);
        gl_FragColor=textureGrad(environment,uv,dx,dy);
        #include <colorspace_fragment>
      }`}));n.frustumCulled=!1,n.renderOrder=-101,n.visible=!1;let i=0,r="",o="";function a(){++i,o="",n.visible=!1}async function l(c,u){let h=s[c]?.[u];if(!h)return a(),!1;let d=++i,f=h.filename;if(o=f,r!==f){let m=await e.loadAsync(It("panorama/"+f));if(i!==d||o!==f)return m.dispose(),!1;m.colorSpace=$e,m.wrapS=gn,t.environment.value?.dispose(),t.environment.value=m,r=f}return n.visible=!0,!0}return{dome:n,show:l,stop:a,available:s}}function rd(s){let e=new Map,t=new Map,n=s.clone();return od(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function od(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)od(s.children[n],e.children[n],t)}var F3=[{id:"woman-in-sweater",stride:1.35634,lane:115.4,side:-1,phase:3.1},{id:"man-in-t-shirt",stride:1.47683,lane:117.5,side:1,phase:2.95}];function ad(s,e){let t=new Rt;t.name="学术环 · 行人";let n=new Yi(16250362,9998722,1.83),i=new ri(16772571,1.9);i.position.set(.922,1,.627);let r=new en(1.6,1.4),o=new Ve({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 coords;
      void main(){
        coords=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 coords;
      void main(){
        float darkness=.5*exp(-dot(coords,coords)*20.);
        gl_FragColor=vec4(.04,.045,.05,darkness);
      }
    `});s.add(t),t.add(n,i);let a=new Qs,l=[],c=null,u=0;async function h(){for(let m of F3){let x=await sc(a,"people/"+m.id+".glb"),g=x.animations.find(p=>p.name==="walk");if(g)for(let p=0;p<5;p++){let y=rd(x.scene),v=new Rt,_=new je(r,o);_.rotation.x=-Math.PI*.5,_.position.y=.024;let w=new Or(y);w.clipAction(g).play();let T=.91+p*.038,E=m.phase+p*Math.PI*.4;v.add(y,_),t.add(v),l.push({pivot:v,mixer:w,info:m,rate:T,offset:E,duration:g.duration})}}}function d(){return c||(c=h().catch(m=>console.warn("Skipping people",m))),c}function f(m,x,g){if(!s.visible)return!1;let p=Math.hypot(m.position.x,m.position.z);if(t.visible=Math.abs(p-116)<91&&m.position.y<65,!t.visible)return!1;c||d(),g&&(u+=Math.min(x,.14)),n.intensity=1.83-.75*e.shared.sunset.value,i.intensity=1.91-1.63*e.shared.sunset.value-1.18*e.shared.winter.value;let y=!1;for(let{pivot:v,mixer:_,info:w,rate:T,offset:E,duration:R}of l){let M=u*T+E*.38,b=E+w.side*M*w.stride/(R*w.lane),P=w.lane*Math.cos(b),U=w.lane*Math.sin(b);v.position.set(P,.079,U),v.visible=m.position.distanceToSquared(v.position)<6900&&!(e.shared.winter.value&&w.id==="man-in-t-shirt"),v.visible&&(y=!0,v.rotation.y=-b+(w.side<0?Math.PI:0),_.setTime(M))}return y}return f.preload=d,f.getTime=()=>u,f.setTime=m=>{u=m},f}function O3(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength),t=e.getUint32(4,!0),n=e.getUint32(8,!0),i=e.getUint32(12,!0),r=e.getUint32(16,!0),o=20+8*i,a=t*t;if(e.getUint32(0)!==1497844785||i!==12||r!==1376||t!==4096||n!==1280||s.length!==o+4*a+i*n*n)throw new Error("光照数据不完整");let l=Array.from({length:i},(d,f)=>new he(e.getFloat32(20+f*8,!0),e.getFloat32(24+f*8,!0))),c=new Uint8Array(a*4);for(let d=0;d<a;d++)c[4*d]=s[o+d],c[4*d+1]=s[o+a+d],c[4*d+2]=s[o+2*a+d],c[4*d+3]=s[o+3*a+d];let u=new ei(c,t,t,Gt);u.minFilter=u.magFilter=bt,u.needsUpdate=!0;let h=new zi(s.slice(o+4*a),n,n,i);return h.format=ks,h.minFilter=h.magFilter=bt,h.needsUpdate=!0,{solarMap:{value:u},ambientLayers:{value:h},skySlopes:{value:l}}}var B3=`
uniform sampler2D solarMap;
uniform highp sampler2DArray ambientLayers;
uniform vec2 skySlopes[12];
float openSky(vec3 point,vec3 facing) {
  vec3 q=point+.75*facing;
  float open=0.;
  float weight=0.;
  for(int i=0;i<12;i++) {
    vec2 slope=skySlopes[i];
    float cosine=max(.026,dot(facing,normalize(vec3(slope.x,1.,slope.y))));
    vec2 uv=(q.xz-slope*q.y)/1376.+.5;
    float blocker=texture(ambientLayers,vec3(uv,float(i))).r*127.5-8.;
    open+=cosine*(1.-smoothstep(.17,1.08,blocker-q.y));
    weight+=cosine;
  }
  return open/weight;
}
float dayShadow(vec3 point,vec3 facing) {
  vec3 q=point+facing*.236;
  vec2 uv=(q.xz-vec2(.922,.627)*q.y)/1376.+.5;
  float result=0.;
  for(int i=0;i<5;i++) {
    float a=float(i)*2.39996;
    vec2 stepUV=vec2(cos(a),sin(a))*sqrt(float(i))*.45/4096.;
    vec2 parts=texture2D(solarMap,uv+stepUV).rg;
    float h=dot(parts,vec2(1.,256.))*7.96875-8.;
    result+=1.-smoothstep(.05,.28,h-q.y);
  }
  return result*.2;
}
float interpolatedNoise(vec2 point) {
  vec2 b=floor(point),f=fract(point);
  f=f*f*(3.-2.*f);
  return mix(mix(noise2(b),noise2(b+vec2(1.,0.)),f.x),
             mix(noise2(b+vec2(0.,1.)),noise2(b+vec2(1.)),f.x),f.y);
}`,z3=`
  float openLight=openSky(p,normal);
  float nearGround=1.-smoothstep(.34,5.2,p.y);
  vec2 trees=texture2D(solarMap,p.xz/1376.+.5).ba;
  float dapple=interpolatedNoise(p.xz*5.34)+interpolatedNoise(p.xz*2.68);
  float canopyShape=clamp(.48+.39*dapple,.21,1.);
  sunlight=mix(sunlight,dayShadow(p,normal),.94);
  sunlight*=1.-clamp(.18*ambientMap.a+trees.x*canopyShape,0.,.98)*nearGround;
  float contact=(.63+.37*openLight)*(1.-clamp(trees.y*.88+.18*trees.x,0.,.83)*nearGround);
  float variation=interpolatedNoise(p.xz*.094+vec2(p.y*.18,0.));
  float fadeout=1.-smoothstep(108.,396.,meters);
  if(lawn && (surface==1 || !canopy)) {
    vec3 grass=texture2D(turf,p.xz*.223).rgb;
    float tufts=dot(grass,vec3(.23,.61,.16));
    base*=vec3(.89,.924,.96)*(.83+.29*variation+.03*cos(dot(p.xz,vec2(.69,1.1))));
    base*=mix(.99,clamp(.65+tufts,.69,1.4),fadeout);
  }
  if (!water && !canopy && up>.9 && p.y<2.9 && !lawn && surface==0) {
    float tile=texture2D(granite,p.xz*.224).r;
    base*=.76+.36*tile+.10*variation;
    base*=1.-.26*joints(p.xz/vec2(1.47,.91),.0031)*fadeout;
  }
  vec3 bounce=mix(vec3(.492,.412,.315),vec3(.408,.50,.674),.24+.76*openLight);
  vec3 ambient=bounce*(.73+.27*up)*(.59+.46*openLight);
  vec3 direct=vec3(.92,.835,.72)*diffuse;
`;async function cd(s,e){let t=O3(await fi("sunlight")),n=new Set(e);s.traverse(r=>{r.isMesh&&r.material?.uniforms?.lightAtlas&&n.add(r.material)});let i=[];for(let r of n){let o=r.fragmentShader;if(!o.includes("result*=occlusion;"))continue;let a=o.replace("void main() {",B3+`
void main() {`).replace(/  vec3 ambient=vec3\([\s\S]+?(?=  vec3 diffuseLight=)/,z3).replace("result*=occlusion;","result*=occlusion*mix(1.,contact,.78+sunset*.19);");if(!a.includes("float contact="))throw new Error("场景材质与光照版本不符");i.push({shader:r,plain:o,detailed:a})}return function(o){for(let{shader:a,plain:l,detailed:c}of i)a.fragmentShader=o?c:l,Object.assign(a.uniforms,t),a.needsUpdate=!0}}var k3=new TextEncoder,H3=(...s)=>new Uint8Array(s);function uh(s){let e=[];do e.unshift(s%256),s=Math.floor(s/256);while(s>0);return new Uint8Array(e)}function V3(s){for(let e=1;e<=5;e++){let t=2**(7*e);if(s<t-1)return uh(s+t)}throw new Error("视频尺寸超出导出范围")}function G3(s){let e=new Uint8Array(8);return new DataView(e.buffer).setFloat64(0,s,!1),e}function Qe(s,...e){let t=e.map(l=>typeof l=="number"?uh(l):typeof l=="string"?k3.encode(l):l),n=t.reduce((l,c)=>l+c.length,0),i=uh(s),r=V3(n),o=new Uint8Array(i.length+r.length+n),a=0;for(let l of[i,r,...t])o.set(l,a),a+=l.length;return o}function W3(s,e,t,n){let i=Qe(440786851,Qe(17030,1),Qe(17143,1),Qe(17138,4),Qe(17139,8),Qe(17026,"webm"),Qe(17031,4),Qe(17029,2)),r="Yungu Walk",o=Qe(357149030,Qe(2807729,1e6),Qe(17545,G3(n.length*1e3/t)),Qe(19840,r),Qe(22337,r)),a=Qe(174,Qe(215,1),Qe(29637,1),Qe(131,1),Qe(134,"V_VP8"),Qe(2352003,Math.round(1e9/t)),Qe(224,Qe(176,s),Qe(186,e))),l=[o,Qe(374648427,a)],c=l[0].length+l[1].length,u=[],h=0,d=[];function f(){if(!d.length)return;let m=Qe(524531317,Qe(231,h),...d);l.push(m),u.push(Qe(187,Qe(179,h),Qe(183,Qe(247,1),Qe(241,c)))),c+=m.length,d=[]}if(!n.length||!n[0].key)throw new Error("缺少视频起始帧");for(let m of n){let x=Math.round(m.timestamp/1e3);m.key&&(f(),h=x);let g=x-h;if(g<0||g>32767)throw new Error("视频时间戳错误");d.push(Qe(163,H3(129,g>>8,g&255,m.key?128:0),m.data))}return f(),l.push(Qe(475249515,...u)),new Blob([i,Qe(408125543,...l)],{type:"video/webm"})}function X3([s,e]){let t=1280/Math.max(s,e);return[s,e].map(n=>Math.max(2,Math.round(n*t/2)*2))}async function ld(s,e,t,n){let[i,r]=X3(s.size),o={codec:"vp8",width:i,height:r,bitrate:65e5,framerate:s.fps,latencyMode:"quality"},a=await VideoEncoder.isConfigSupported(o);if(!a.supported)throw new Error("当前浏览器无法编码 VP8");let l=[[],[]],c=[],u;try{let d=function(f,m,x){let g=Math.round(x*1e6/s.fps),p=Math.round((x+1)*1e6/s.fps)-g,y=new VideoFrame(f,{timestamp:g,duration:p,alpha:"discard"});try{c[m].encode(y,{keyFrame:x%s.fps===0})}finally{y.close()}};for(let f of l){let m=new VideoEncoder({output(x){let g=new Uint8Array(x.byteLength);x.copyTo(g),f.push({timestamp:x.timestamp,key:x.type==="key",data:g})},error(x){u=x}});c.push(m),m.configure(a.config)}async function h(){if(t.throwIfAborted(),u)throw u;for(let f of c)f.encodeQueueSize>4&&await f.flush()}await e(i,r,d,async f=>{f%2===0&&await new Promise(m=>setTimeout(m,0)),n(f,s.frames.length),await h()});for(let f of c)await f.flush();if(u)throw u;if(t.throwIfAborted(),l.some(f=>f.length!==s.frames.length))throw new Error("视频帧数与轨迹不符");return l.map(f=>W3(i,r,s.fps,f))}finally{for(let h of c)h.state!=="closed"&&h.close()}}function q3(s,e,t){let[n,i,r,o,a,l,c,u]=e;s.position.set(n,r,-i),s.quaternion.set(a-o,l+c,c-l,o+a).normalize(),s.fov=u,s.aspect=t,s.updateProjectionMatrix()}async function Y3(s,e){let t=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)throw new Error("图形设备不可用");s.flush();try{for(;;){e.throwIfAborted();let n=s.clientWaitSync(t,0,0);if(n===s.WAIT_FAILED||s.isContextLost())throw new Error("等待渲染失败");if(n!==s.TIMEOUT_EXPIRED)return;await new Promise(i=>setTimeout(i,12))}}finally{s.deleteSync(t)}}async function hd(s,e,t,n,i,r){let o=new ht(55,1,.092,4700),a=e.getRenderTarget(),l=e.getSize(new he),c=e.getPixelRatio();async function u(h,d,f,m){let x=new Yt(h,d,{colorSpace:$e,samples:Math.min(4,e.capabilities.maxSamples),depthTexture:new ti(h,d,yn)}),g=new Ve({uniforms:{beauty:{value:x.texture},zBuffer:{value:x.depthTexture},depthOnly:{value:!1},planes:{value:new he(o.near,o.far)}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 texCoord;
        void main(){texCoord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
        varying vec2 texCoord;
        uniform sampler2D beauty;
        uniform sampler2D zBuffer;
        uniform bool depthOnly;
        uniform vec2 planes;
        void main(){
          if (depthOnly) {
            float d=texture2D(zBuffer,texCoord).r;
            float z=planes.x*planes.y/(planes.y*(1.-d)+d*planes.x);
            float luma=clamp(1.-log(max(.25,z)/.25)/log(6400.),0.,1.);
            gl_FragColor=vec4(vec3(luma),1.);
          } else {
            gl_FragColor=texture2D(beauty,texCoord);
            #include <colorspace_fragment>
          }
        }`}),p=new je(new en(2,2),g),y=new Pn(-1,1,1,-1,0,2);p.frustumCulled=!1,e.setPixelRatio(1),e.setSize(h,d,!1);try{for(let v=0;v<s.frames.length;v++){await m(v),i.throwIfAborted(),q3(o,s.frames[v],s.size[0]/s.size[1]),n(o,v/s.fps,d),e.setRenderTarget(x),e.render(t,o),e.setRenderTarget(null);for(let _=1;_>=0;_--)g.uniforms.depthOnly.value=_===1,e.render(p,y),f(e.domElement,_,v);await Y3(e.getContext(),i)}await m(s.frames.length)}finally{e.setRenderTarget(a),e.setPixelRatio(c),e.setSize(l.x,l.y,!1),p.geometry.dispose(),g.dispose(),x.dispose()}}return ld(s,u,i,r)}function K3(s,e,t){let n=new fe().makeScale(1,-1,1),i=n.clone().setPosition(0,2*t,0);s.updateMatrixWorld(),e.matrix.copy(i).multiply(s.matrixWorld).multiply(n),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(s.projectionMatrix);let r=new pn(new I(0,1,0),-t-.014).applyMatrix4(e.matrixWorldInverse),o=new Ze(...r.normal.toArray(),r.constant),a=s.projectionMatrixInverse,l=new Ze(Math.sign(o.x),Math.sign(o.y),1,1).applyMatrix4(a),c=o.dot(l);if(c<=1e-4)return!1;o.multiplyScalar(2/c);let u=e.projectionMatrix.elements;return u[2]=o.x,u[6]=o.y,u[10]=o.z+1,u[14]=o.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}var Z3=`
    vec3 refl=clouds(r);
    vec4 reflected=mirrorProjection*vec4(p,1.);
    vec2 uv=reflected.xy/max(.001,reflected.w)*.5+.5;
    // Two wavelengths of capillary ripples and a slower cross current.
    float micro=sin(dot(p.xz,vec2(4.4,13.9))+.77*time)+
                sin(dot(p.xz,vec2(-12.5,6.1))-1.55*time);
    float slow=sin(dot(p.xz,vec2(.61,-1.11))-.83*time);
    vec2 drift=vec2(.31*slow+.31*micro+.5*ripple,ripple+.55*micro+.36*slow);
    float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    float faded=smoothstep(.0,.022,edge)*(1.-smoothstep(84.,172.,meters));
    vec2 delta=drift*vec2(.0018,.0041)*(.63+.8*glancing);
    vec3 buildings=texture2D(waterReflection,clamp(uv+delta,vec2(.001),vec2(.999))).rgb;
    refl=mix(refl,buildings,faded*(.93-.13*winter));
`;function J3(s,e,t){let n=`uniform sampler2D waterReflection;
uniform mat4 mirrorProjection;
`+s.fragmentShader.replace("vec3 refl=clouds(r);",Z3).replace("vec3(.028,.126,.17)*sunTint,refl,.23+glancing*.45","vec3(.026,.119,.134)*sunTint,refl,.29+glancing*.52");return new Ve({uniforms:{...s.uniforms,waterReflection:{value:e},mirrorProjection:{value:t}},side:s.side,vertexColors:!0,vertexShader:s.vertexShader,fragmentShader:n})}function $3(s,e){let t=s.geometry,n=t.getAttribute("position"),i=t.getIndex(),r=[],o=new I;s.updateWorldMatrix(!0,!1);for(let a=0;a<(i?.count??n.count);a+=3){let l=new Ot;for(let c=a;c<a+3&&(o.fromBufferAttribute(n,i?i.getX(c):c).applyMatrix4(s.matrixWorld),!(Math.abs(o.y-e)>.003));c++)l.expandByPoint(o),c===a+2&&r.push(l)}return r}function ud(s){let e=new Yt(640,360,{stencilBuffer:!1}),t=new fe,n=[[140,-3.2],[149,-.053],[176,-3.196]].map(([h,d])=>{let f=s.get(h);return f?{mesh:f,level:d,normal:f.material,boxes:$3(f,d),wet:J3(f.material,e.texture,t)}:null}).filter(Boolean),i=new ht,r=new Mi,o=new fe,a=null,l=-10,c=new fe;function u(h,d,f,m,x,g,p){for(let T of n)T.mesh.material=T.normal;if(!m||f.position.y>93)return;f.updateMatrixWorld(),o.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r.setFromProjectionMatrix(o);let y=141,v=null;for(let T of n)if(!(f.position.y<T.level+.09))for(let E of T.boxes){let R=E.distanceToPoint(f.position);R<y&&r.intersectsBox(E)&&(y=R,v=T)}if(!v)return;let _=v.level+"/"+g;if(_!==a||!c.equals(o)||Math.abs(x-l)>.2){if(!K3(f,i,v.level))return;t.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let T=Math.max(1,Math.round(682*Math.min(1,f.aspect))),E=Math.max(1,Math.round(T/f.aspect));e.setSize(T,E);let R=h.getRenderTarget(),M=p.visible;try{p.visible=!1,h.setRenderTarget(e),h.render(d,i)}finally{h.setRenderTarget(R),p.visible=M}a=_,c.copy(o),l=x}for(let T of n)Math.abs(T.level-v.level)<.01&&(T.mesh.material=T.wet)}return u.materials=n.map(h=>h.wet),u}var j3=new TextDecoder;function wi(s){if(!s)throw new Error("建筑数据不完整")}function Q3(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength);wi(e.getUint32(0)===1497842738);let t=8+e.getUint32(4,!0),n=JSON.parse(j3.decode(s.subarray(8,t))),i=t;for(let o of n.entries)wi(t+o.start===i&&o.vertices>2&&o.triangles>0),wi(o.length===13*o.vertices+12*o.triangles&&o.span.length===3&&o.offset.length===3),i+=o.length,wi(i<=s.byteLength);wi(i===s.byteLength);function r(o){let a=o.vertices,l=o.triangles*3,c=t+o.start,u=new Float32Array(a*3),h=new Int8Array(a*3),d=new Uint8Array(a*3);for(let y=0;y<3;y++){let v=o.span[y]/65535,_=o.offset[y],w=c+a*y*2,T=w+a,E=c+a*(6+y),R=c+a*(9+y);for(let M=0,b=y;M<a;M++,b+=3)u[b]=_+v*(s[w+M]|s[T+M]<<8),h[b]=s[E+M],d[b]=s[R+M]}let f=s.slice(c+a*12,c+a*13),m=a<=65535?new Uint16Array(l):new Uint32Array(l),x=c+a*13,g=0;for(let y=0;y<l;y++){let v=x+y,_=s[v]|s[v+l]<<8|s[v+2*l]<<16|s[v+3*l]<<24;g+=_>>>1^-(_&1),wi(g>=0&&g<a),m[y]=g}let p=new rt;return p.setAttribute("position",new Je(u,3)),p.setAttribute("normal",new Je(h,3,!0)),p.setAttribute("color",new Je(d,3,!0)),p.setAttribute("surfaceType",new Je(f,1)),p.setIndex(new Je(m,1)),p.boundingBox=new Ot(new I().fromArray(o.offset),new I().fromArray(o.offset).add(new I().fromArray(o.span))),p.boundingSphere=p.boundingBox.getBoundingSphere(new Kt),p}return{doc:n,unpack:r}}function eg(s){let e=`attribute float surfaceType;
`+s.vertexShader.replace("lightUV=uv;","lightUV=vec2(surfaceType,0.);"),t=s.fragmentShader.replace(/bool glass=tint\.b>[^;]+;/,"bool glass=abs(lightUV.x-1.)<.04;");return t=t.replace("  if (winter>.001",`
    vec2 facadeUV=abs(normal.y)>.66 ? p.xz : abs(normal.x)>abs(normal.z) ? p.zy : p.xy;
    float rough=texture2D(granite,facadeUV*.187).r;
    float kind=lightUV.x;
    if (abs(kind-1.)<.1) {
      vec2 panes = vec2(facadeUV.x/1.65, (p.y-.42)/3.74);
      float seed=noise2(floor(panes)+floor(p.xz/64.));
      vec2 parallax=panes+vec2(dot(eye.xz,vec2(-normal.z,normal.x)),eye.y)*vec2(.67,.33)/max(.26,abs(dot(eye,normal)));
      float edge=joints(parallax*vec2(.71,1.),.027);
      float line=joints(panes,.009);
      base=mix(base,clouds(r)*.49,.09+.215*glancing);
      base*=.76+.25*seed+.16*edge-.22*line*detail;
      lit*=.81+.24*edge+.18*seed;
    }
    if (abs(kind-2.)<.1) lit=max(lit,1.18);
    if (abs(kind-4.)<.1 || abs(kind-9.)<.1) {
      float joint=joints(facadeUV/vec2(1.48,.87),.0039);
      base*=.87+.21*rough-.27*joint*detail;
      base+=vec3(.022,.03,.038)*glancing;
    }
    if (abs(kind-5.)<.1) {
      vec2 bricks=facadeUV/vec2(.41,.126);
      bricks.x+=.5*mod(floor(bricks.y),2.);
      base*=.71+.194*noise2(floor(bricks))+.24*rough;
      base=mix(base,vec3(.23,.19,.17),.48*joints(bricks,.031)*detail);
    }
    if (abs(kind-6.)<.1) base*=.74+.43*texture2D(road,facadeUV*.17).r;
    if (abs(kind-7.)<.1) base*=vec3(.63,.79,.67)*(.72+.51*rough);
    if (abs(kind-8.)<.1) base*=.73+.45*rough;
    base*=1.-.23*exp(-max(.01,p.y)*1.56)*(1.-up);
  `+`
  if (winter>.001`),new Ve({uniforms:s.uniforms,side:vt,vertexColors:!0,vertexShader:e,fragmentShader:t})}async function tg(s,e){let[t,n]=await Promise.all([new Zt().loadAsync(It("understory.webp")),fetch(It("understory.bin")).then(h=>{if(!h.ok)throw new Error("花园数据加载失败");return h.arrayBuffer()})]);t.colorSpace=$e,t.anisotropy=2;let i;s.traverse(h=>{h.isInstancedMesh&&h.material?.uniforms?.forest&&!i&&(i=h.material)}),wi(i&&n.byteLength%24===0);let r=i.vertexShader.replace("uniform float species;","attribute float plantKind; varying float species;").replace("vec3 origin=instanceMatrix","species=plantKind;vec3 origin=instanceMatrix"),o=new Ve({uniforms:{...e.shared,forest:{value:t},extent:{value:1},centerHeight:{value:0}},side:vt,vertexShader:r,fragmentShader:i.fragmentShader.replace("uniform float species;","varying float species;")}),a=new Float32Array(n),l=new Map;for(let h=0;h<a.length;h+=6){let d=Math.floor(a[h]/104)+":"+Math.floor(a[h+2]/104);l.has(d)||l.set(d,[]),l.get(d).push(h)}let c=[],u=new fe;for(let h of l.values()){let d=new en(1,1),f=new Uint8Array(h.length),m=new Ct(d,o,h.length);h.forEach((x,g)=>{u.makeScale(a[x+3],a[x+4],1),u.setPosition(a[x],a[x+1],a[x+2]),m.setMatrixAt(g,u),f[g]=a[x+5]}),d.setAttribute("plantKind",new _n(f,1)),m.computeBoundingSphere(),m.renderOrder=6,m.name="花境与低矮灌木",c.push(m)}return c}async function fd(s,e,t){let[n,i]=await Promise.all([fi("architecture"),tg(s,t)]),{doc:r,unpack:o}=Q3(n),a=new Map,l=new Map,c=performance.now()+14;for(let u of r.entries){let h=u.replaces.join(",")||u.label;if(!a.has(h)){let m=u.replaces.map(x=>e.get(x));wi(m.every(x=>x?.isMesh)),a.set(h,{standard:m,full:[],box:new Ot,nearby:!1})}let d=a.get(h),f=new je(o(u));f.visible=!1,f.name=u.label.replaceAll(" ","_"),f.userData.layer=u.group==="03F"?"00":u.group,f.material.dispose(),t.apply(f),l.has(f.material)||l.set(f.material,eg(f.material)),f.material=l.get(f.material),f.matrixAutoUpdate=!1,d.full.push(f),d.box.union(f.geometry.boundingBox),performance.now()>c&&(await new Promise(m=>setTimeout(m,0)),c=performance.now()+14)}for(let u of a.values())s.add(...u.full);for(let u of i)u.visible=!1;return s.add(...i),function(h,d,f){for(let m of a.values()){let x=m.box.distanceToPoint(h.position),g=(f?108:254)+(m.nearby?32:0),p=d&&x<g;if(p!==m.nearby){m.nearby=p;for(let y of m.standard)y.visible=!p;for(let y of m.full)y.visible=p}}for(let m of i){let x=m.boundingSphere;m.visible=d&&h.position.distanceTo(x.center)<x.radius+(f?95:225)}}}var rc={day:{label:"晴天",haze:14542834,distance:1550,rotation:2.32,light:[1,1,1]},dusk:{label:"蓝调",haze:7374766,distance:1490,rotation:2.19,light:[.2,.26,.43]},snow:{label:"落雪",haze:14739181,distance:505,rotation:3.02,light:[.87,.91,.965]}},dd=`
uniform sampler2D panorama;
uniform float skyRotation;
uniform float sunset;
uniform float winter;
uniform vec3 mist;
uniform float sightRange;
uniform float time;
const float pi = 3.1415926536;
vec3 clouds(vec3 direction) {
  vec3 d=normalize(direction);
  vec2 uv=vec2(atan(d.z,d.x)/(2.*pi)+skyRotation/(2.*pi), .5+asin(clamp(d.y,-.9999,.9999))/pi);
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=floor(dx.x+.5);
  dy.x-=floor(dy.x+.5);
  vec3 color=textureGrad(panorama,uv,dx,dy).rgb;
  float horizon=1.-smoothstep(-.051,.115,d.y);
  return mix(color,mist,horizon*.82);
}
float noise2(vec2 q) {
  vec3 p=fract(vec3(q.xyx)*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
`,ng=`
varying vec3 p;
varying vec3 n;
varying vec3 tint;
varying vec2 lightUV;
void main(){
  vec4 pos=vec4(position,1.);
  vec3 direction=normal;
  tint=color.rgb;
  #ifdef USE_INSTANCING
    pos=instanceMatrix*pos;
    direction=mat3(instanceMatrix)*direction;
  #endif
  p=(modelMatrix*pos).xyz;
  n=normalize(mat3(modelMatrix)*direction);
  lightUV=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,ig=dd+`
varying vec3 p;
varying vec3 n;
varying vec3 tint;
varying vec2 lightUV;
uniform sampler2D shadows;
uniform sampler2D lightAtlas;
uniform bool loop;
float visibility(vec2 uv,float y) {
  float obstacle=texture2D(lightAtlas,uv).r*127.5;
  return 1.-smoothstep(y+.25,y+1.14,obstacle);
}
uniform sampler2D paving;
uniform sampler2D granite;
uniform sampler2D turf;
uniform sampler2D road;
uniform sampler2D frost;
uniform vec3 sunTint;
uniform int surface;
uniform bool canopy;
uniform bool beacon;
uniform bool portal;
uniform bool lettering;
uniform bool lamp;
uniform bool auditorium;
uniform bool stoneName;

float joints(vec2 xy, float width) {
  vec2 aa=clamp(fwidth(xy),vec2(.00015),vec2(.46));
  vec2 d=abs(fract(xy+.5)-.5);
  vec2 line=(1.-smoothstep(vec2(width),width+aa*.72,d))*min(vec2(1.),vec2(width*2.)/aa);
  return max(line.x,line.y);
}

void main() {
  vec3 normal=normalize(n);
  vec3 cam=cameraPosition-p;
  float meters=length(cam);
  vec3 eye=cam/max(meters,.01);
  normal=faceforward(normal,-eye,normal);
  vec3 r=reflect(-eye,normal);
  vec3 sun=normalize(vec3(.922,1.,.627));
  vec2 auv=p.xz/1240.+.5;
  vec4 ambientMap=texture2D(lightAtlas,auv);
  vec2 tuv=auv-vec2(.922,.627)*p.y/1240.;
  vec2 d=vec2(.000155,0.);
  float sunlight=.25*(visibility(tuv-d.xy,p.y)+visibility(tuv+d.xy,p.y)+
                 visibility(tuv-d.yx,p.y)+visibility(tuv+d.yx,p.y));
  sunlight*=1.-.8*ambientMap.a*(1.-smoothstep(.1,5.,p.y));
  float diffuse=max(dot(normal,sun),0.);
  float up=max(normal.y,0.);
  float glancing=pow(1.-abs(dot(eye,normal)),4.);
  float detail=1.-smoothstep(60.,200.,meters);
  vec3 base=tint;
  bool lawn=tint.g>tint.r*1.15 && tint.g>tint.b*1.62;
  bool water=abs(tint.r-.0392)<.002 && abs(tint.g-.15686)<.004 && abs(tint.b-.2157)<.004;
  float shadow=1.;
  float lit=0.;
  float snowFactor=0.;
  float localLight=ambientMap.b*(1.-smoothstep(0.,8.3,p.y));
  float occlusion=mix(.61+.39*ambientMap.g,1.,smoothstep(0.,4.5,p.y));

  if (surface==1) {
    shadow=.63+.37*texture2D(shadows,lightUV).r;
    vec2 stadium=vec2(max(abs(p.x+5.65)-4.57,0.),p.z-501.61);
    float planted=smoothstep(1.38,2.03,length(stadium))*(1.-smoothstep(3.58,4.45,length(stadium)));
    shadow*=1.-planted*.74;
    shadow*=1.-.31*exp(-1.7*pow(max(abs(p.x+5.65)-4.25,0.),2.)-1.7*pow(abs(p.z-501.49),2.));
    if (lawn) {
      vec3 grass=texture2D(turf,p.xz*.251).rgb;
      base*=mix(vec3(.86,1.,.92),clamp(.32+grass*1.29,vec3(.24),vec3(1.56)),.74*detail);
      base*=vec3(.68,.81,.68);
    } else if (up>.64 && !water) {
      bool dark=dot(base,vec3(.333))<.155;
      if (dark) {
        base*=.53+texture2D(road,p.xz*.224).rgb*1.3;
      } else {
        vec2 tile=p.xz/vec2(1.15,.575);
        tile.x+=.5*mod(floor(tile.y),2.);
        float seam=joints(tile,.0048);
        vec3 stone=texture2D(paving,p.xz*.24).rgb;
        float grain=dot(stone,vec3(.333333));
        base*=1.+detail*((grain-.54)*.72-.36*seam+(noise2(floor(tile))-.5)*.092);
      }
    }
    snowFactor=smoothstep(.37,.88,up);
    localLight+=.12*exp(-.0046*dot(p.xz-vec2(-5.65,483.),p.xz-vec2(-5.65,483.)));
  } else if (canopy) {
    base*=lawn ? vec3(.78,1.01,.79) : vec3(.88,.87,.91);
    base*=.93+.14*noise2(floor(p.xz*3.));
    snowFactor=smoothstep(-.16,.77,normal.y)*.92;
  } else {
    float axis=abs(normal.x)>abs(normal.z) ? p.z : p.x;
    if (loop) axis=atan(p.x,-p.z)*122.9;
    if (auditorium) axis=atan(p.x-54.608,-p.z-23.55)*32.75;
    vec2 facade=vec2(axis,p.y);
    bool glass=tint.b>tint.r*1.19 && tint.b>tint.g*1.045 && tint.r<.279 && abs(normal.y)<.66;
    if (glass) {
      vec3 sky=clouds(r);
      // The ground-floor glazing is divided into bays. The offset internal
      // plane gives a change of parallax as the viewer approaches the window.
      float stride=auditorium ? 1.71 : loop ? 1.55 : 1.86;
      vec2 at=facade/vec2(stride,loop ? 2.855 : 3.47);
      float frame=joints(at,.0125);
      vec2 back=at+vec2(dot(eye,vec3(normal.z,0.,-normal.x)),eye.y)*.6/max(.26,abs(dot(eye,normal)));
      float inner=step(.97,fract(back.x));
      float ceiling=1.-smoothstep(.125,.143,abs(fract(back.y+.22)-.5));
      float reflectTrees=smoothstep(-.13,.03,r.y)*(1.-smoothstep(.005,.24,r.y));
      sky=mix(sky,vec3(.063,.113,.083),reflectTrees*(.6+.26*noise2(floor(r.xz*73.))));
      base=mix(base*vec3(.49,.61,.69),sky*.62,.22+glancing*.51);
      base*=.77+.22*ceiling+.19*inner;
      base=mix(base,vec3(.135,.156,.167),frame*detail*.82);
      vec2 room=vec2(floor((axis+.18)/3.6),floor((p.y-.42)/3.95));
      float lampSeed=noise2(room+floor(p.xz/24.));
      float litRoom=auditorium ? .72 : smoothstep(.52,.64,lampSeed)*.73;
      float randomLight=.77+.26*noise2(floor(back*vec2(1.,.64)));
      lit=(.05+litRoom)*(.52+.4*ceiling+.095*inner)*randomLight*(1.-.94*frame);
      if (auditorium) lit+=.42*exp(-.147*pow(p.y-4.2,2.))*(1.-frame);
      if (loop && p.y<5.7) lit+=.149*(1.-frame);
    } else if (lettering) {
      base*=vec3(1.26,1.16,1.1);
      base+=vec3(.23,.115,.027)*pow(max(dot(sun,r),0.),14.);
      lit=.96;
    } else if (stoneName || portal || (tint.r>.46 && abs(normal.y)<.65)) {
      vec2 uv=abs(normal.y)>.6 ? p.xz : facade;
      base*=1.+detail*(texture2D(granite,uv*.215).r-.53)*.45;
      if (portal) {
        vec2 grid=normal.y<-.58 ? (p.xz-vec2(-5.65,481.28))/vec2(1.86,1.52) : uv/vec2(1.495,1.15);
        base*=1.-.57*joints(grid,.006)*detail;
        if (normal.y<-.65) base*=.90;
        base*=1.-.13*exp(-abs(p.y-10.48)*1.25);
        float d=length(vec2(mod(p.x+7.65,4.)-2.,p.z-475.48));
        if (normal.y<-.58) lit=.22+1.2*exp(-4.*d*d);
      }
      if (stoneName) {
        base*=1.18;
        lit=.16+.43*exp(-.64*p.y)*(.5+.5*cos((p.x+5.65)*3.927));
      }
    }
    snowFactor=smoothstep(.53,.88,up)*.87;
    if (lamp && p.y>3.12 && tint.r>.213) lit=1.4;
    if (auditorium && p.y<11.52) {
      // The sheltered face of each pier receives very little sky light.
      // Curved radial shading keeps the white piers legible in the shadow.
      vec2 fromHall=p.xz-vec2(54.608,-23.55);
      float radius=length(fromHall);
      float outer=dot(normal.xz,normalize(fromHall));
      float shelter=smoothstep(33.15,40.38,radius);
      if (radius>36.28 && radius<40.27 && abs(normal.y)<.5 && p.y>.425) {
        float lightFromGrass=smoothstep(-.88,.76,outer);
        float value=mix(.11,1.03,lightFromGrass)*(.57+.43*shelter);
        value+=.065*glancing+.03*exp(-p.y);
        float section=min(abs(p.y-3.132),min(abs(p.y-5.91),abs(p.y-8.692)));
        float joint=1.-smoothstep(.003,.01+fwidth(p.y),section);
        base*=value*(1.-.44*joint*detail);
        base*=.61+.39*smoothstep(.4,1.32,p.y);
      } else if (up>.6 && radius>30. && p.y<.46) {
        float angle=atan(-fromHall.y,fromHall.x);
        vec2 tiles=vec2(angle*34.,radius)/vec2(1.31,.721);
        base*=.18+.78*smoothstep(35.,41.66,radius);
        base*=.65+.63*texture2D(paving,p.xz*.29).r-.17*joints(tiles,.005);
        base+=glancing*vec3(.086,.104,.146);
      } else if (normal.y<-.63) {
        base*=.38+.34*shelter;
      }
      if (radius<39.8 && p.y<10.7) snowFactor*=.12;
    }
    if (auditorium && tint.r>.56 && p.y<11.4) {
      float inward=length(p.xz-vec2(54.608,-23.55));
      lit=max(lit,.37*(1.-smoothstep(32.,40.8,inward))+.29*exp(-.74*p.y));
    }
    if (loop && normal.y<-.64) lit+=.07;
    if (beacon && p.y>6.) lit=.18+.36*pow(max(dot(normal,normalize(vec3(.26,0.,1.))),0.),2.);
  }
  if (winter>.001 && snowFactor>.001 && !water) {
    vec3 rough=texture2D(frost,p.xz*.219).rgb;
    float coat=mix(.93,.68,smoothstep(.1,.56,tint.r));
    vec3 snow=vec3(.82,.879,.942)*(.68+.43*rough);
    base=mix(base,snow,winter*coat*snowFactor*mix(.76,1.,shadow));
  }
  vec3 ambient=vec3(.405,.467,.583)*(.75+.25*up);
  vec3 direct=vec3(.83,.756,.652)*diffuse;
  vec3 diffuseLight=mix(ambient+direct*sunlight,vec3(.74,.79,.85)*(.79+.21*up),winter);
  diffuseLight=mix(diffuseLight,vec3(.42,.52,.68)*(.82+.18*up),sunset);
  vec3 result=base*diffuseLight*sunTint*mix(shadow,1.,max(winter*.52,sunset*.42));
  result*=occlusion;
  result+=sunset*(lit*vec3(1.35,.582,.162)+localLight*vec3(.67,.386,.117)*(.26+base*.71));
  if (beacon && p.y>5.) {
    float uplight=.44+.56*smoothstep(6.,74.,p.y);
    float bright=.5+.5*dot(normal,normalize(vec3(.3,.13,-1.)));
    result+=sunset*vec3(.97,.98,.81)*uplight*(.43+bright*.57);
  }
  if (water) {
    float ripple=sin(p.x*3.8+p.z*1.11+time*1.31)+.55*sin(p.z*5.3-p.x*2.4+time);
    r.y+=.018*ripple;
    vec3 refl=clouds(r);
    result=mix(vec3(.028,.126,.17)*sunTint,refl,.23+glancing*.45);
    result*=.6+.4*shadow;
    result+=.37*pow(max(dot(sun,normalize(r)),0.),146.)*(1.-winter);
  }
  float amount=1.-exp(-pow(meters/sightRange,1.83));
  result=mix(result,mist,amount);
  gl_FragColor=vec4(result,1.);
  #include <colorspace_fragment>
}
`;async function pd(s){let e=new Zt;async function t(_){let w=await e.loadAsync(It(_));return w.wrapS=w.wrapT=gn,w.anisotropy=Math.min(s.capabilities.getMaxAnisotropy(),4),w}let[n,i,r,o,a]=await Promise.all(["granite_tile","concrete_pavement_02","grass_ground","clean_asphalt","asphalt_snow"].map(_=>t("surface/"+_+".webp"))),l=await fi("lighting"),c=Math.sqrt(l.length/4);if(!Number.isInteger(c))throw new Error("无效的光照图");let u=new ei(l,c,c,Gt);u.magFilter=u.minFilter=bt,u.needsUpdate=!0;let h=await Promise.all(Object.keys(rc).map(_=>t("sky/"+_+".webp"))),d={};Object.keys(rc).forEach((_,w)=>{h[w].colorSpace=$e,h[w].wrapT=mn,d[_]=h[w]});let f={panorama:{value:d.day},skyRotation:{value:0},sunset:{value:0},winter:{value:0},mist:{value:new de},sightRange:{value:1},sunTint:{value:new I},time:{value:0},lightAtlas:{value:u},paving:{value:i},granite:{value:n},turf:{value:r},frost:{value:a},road:{value:o},shadows:{value:null}};function m(_){let w=rc[_];f.panorama.value=d[_],f.skyRotation.value=w.rotation,f.sunset.value=+(_==="dusk"),f.winter.value=+(_==="snow"),f.mist.value.set(w.haze),f.sightRange.value=w.distance,f.sunTint.value.fromArray(w.light)}let x=new je(new Gi(2600,48,26),new Ve({side:Pt,depthTest:!1,depthWrite:!1,uniforms:f,vertexShader:`varying vec3 viewDir;
        void main(){
          viewDir=position;
          gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        }`,fragmentShader:dd+`varying vec3 viewDir;
        void main(){
          gl_FragColor=vec4(clouds(viewDir),1.);
          #include <colorspace_fragment>
        }`}));x.renderOrder=-100,x.frustumCulled=!1;let g=new Map;function p(_){let w=_.name,T=parseInt(_.userData?.layer||"0",10),E=!!_.material.map;E&&(f.shadows.value=_.material.map);let R={surface:E?1:0,loop:T===3,canopy:_.isInstancedMesh===!0&&/draft/.test(w)&&!/lamp|light|Bollard|座椅|Bench/i.test(w),beacon:/titanium/.test(w),portal:/South_portal/.test(w),lettering:/南门铜字/.test(w),lamp:/lamp|light|Bollard/i.test(w),auditorium:T===2,stoneName:/South_name_wall/.test(w)},M=JSON.stringify(R);if(!g.has(M)){let b=Object.fromEntries(Object.entries(R).map(([U,B])=>[U,{value:B}])),P=new Ve({vertexShader:ng,fragmentShader:ig,vertexColors:!0,side:vt,uniforms:{...f,...b}});P.name=M,g.set(M,P)}_.material=g.get(M)}m("day");function y(_,w){let T=rc[_],E=ft.smoothstep(w,70,440),R=_==="dusk";f.sightRange.value=T.distance*(1+E*(R?1.73:.66)),f.mist.value.set(T.haze),R&&f.mist.value.lerp(v,E*.98)}let v=new de(2110808);return{sky:x,apply:p,setWeather:m,shared:f,atmosphereAt:y}}var sg=[{id:"gate",name:"南门广场",x:-5.65,z:525.6,bearing:0,pitch:4.8,fov:53,image:"02-south-gate"},{id:"water",name:"水环",x:-28.3,z:316,bearing:80,pitch:3,fov:54,image:"03-waterside"},{id:"arcade",name:"学术环",x:-114,z:-18,pin:[-143,-15],bearing:177,pitch:8,fov:61,image:"04-academic-loop"},{id:"hall",name:"学术会堂",x:-20,z:39.5,bearing:46.5,pin:[57,-17],pitch:4.1,fov:46,image:"09-court"},{id:"beacon",name:"图书中心",x:-48,z:8,bearing:3,pitch:12.8,fov:46,pin:[-74,-183],image:"07-beacon"},{id:"field",name:"田径场",x:455,z:246,pin:[433,197],bearing:-11,pitch:3,fov:62,image:"05-athletics"},{id:"overview",name:"校园全景",x:395,z:275,y:237,bearing:-55,pitch:-26.5,fov:43,image:"01-first-light"}],rg=[...sg.slice(0,-1),{id:"north",name:"北门",x:-5.65,z:-542,pin:[-5.65,-464],bearing:180,pitch:6,fov:53},{id:"bridge",name:"西桥",x:-70.25,z:323,bearing:2,pitch:3,fov:54},{id:"east-bridge",name:"东桥",x:39.5,z:303.2,y:-1.25,pin:[60.7,303.2],bearing:91,pitch:3.5,fov:54},{id:"reading",name:"北岸坐阶",x:-96,z:-273.3,bearing:318,pitch:-17,fov:60},{id:"lattice",name:"格构桥",x:-250,z:-153.1,bearing:90.25,pitch:3.5,fov:58},{id:"stadium",name:"体育馆",x:382,z:93.14,pin:[422,61],bearing:90,pitch:13,fov:63},{id:"library-west",name:"图书中心西梯",x:-123,z:-154.12,bearing:90,pitch:12,fov:60},{id:"library-north",name:"图书中心北廊",x:-52.7,z:-251,bearing:180,pitch:10,fov:58},{id:"library-terrace",name:"图书中心露台",x:-77.91,z:-163.2,bearing:0,pitch:4,fov:64},{id:"college-lawn",name:"书院前坪",x:390,z:-158.4,bearing:66,pitch:5,fov:61},{id:"north-bridge",name:"北中轴桥",x:-12,z:-295,pin:[-5,-358],bearing:9,pitch:3,fov:61},{id:"south",name:"中轴镜池",x:-5.65,z:467,bearing:0,pitch:3,fov:52},{id:"college",name:"书院区",x:360,z:-199,bearing:91,pin:[440,-242],pitch:7,fov:60},{id:"lawn",name:"中心草坪",x:28,z:87,bearing:4,pitch:8,fov:53},{id:"library",name:"图书中心南侧",x:-50,z:-131,bearing:0,pitch:20,fov:65}];var fh=(s,e,t)=>Math.min(t,Math.max(e,s));function og(s){let e=s?1050:2450,t=new Float32Array(3*e),n=4154371;for(let o=0;o<t.length;o++)n=n*16807%2147483647,t[o]=n/2147483647;let i=new rt;i.setAttribute("position",new Je(t,3));let r=new nn(i,new Ve({uniforms:{time:{value:0},pixels:{value:1}},vertexShader:`uniform float time;
      uniform float pixels;
      varying float exposure;
      void main(){
        float t=time;
        vec3 p=position*vec3(33.,20.,33.);
        p.x+=.31*t+.235*sin(t*.97+position.y*27.);
        p.z+=.12*t+.168*cos(t*1.73+position.x*37.);
        p.y-=t*(.56+.72*position.z);
        vec3 span=vec3(33.,20.,33.);
        vec3 local=mod(p-cameraPosition+.5*span,span)-.5*span;
        vec4 camera=vec4(mat3(viewMatrix)*local,1.);
        gl_Position=projectionMatrix*camera;
        float distanceToEye=length(local);
        exposure=(1.-smoothstep(10.,16.,distanceToEye))*smoothstep(.25,1.4,distanceToEye)*(.47+.38*position.z);
        gl_PointSize=clamp((.014+.012*position.x)*pixels/max(.75,-camera.z),1.25,18.);
      }`,fragmentShader:`varying float exposure;
      void main(){
        float radius=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.984,.991,1.,(1.-smoothstep(.12,.50,radius))*exposure);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!0}));return r.frustumCulled=!1,r.visible=!1,r.renderOrder=50,r}function ag(s){let e=[];s.traverse(n=>{n.isInstancedMesh&&e.push(n)});let t=new fe;for(let n of e){let i=new Map;for(let r=0;r<n.count;r++){n.getMatrixAt(r,t);let o=t.elements,a=Math.floor(o[12]/208)+":"+Math.floor(o[14]/208);i.has(a)||i.set(a,[]),i.get(a).push(r)}for(let r of i.values()){let o=new Ct(n.geometry,n.material,r.length);o.name=n.name,o.matrix.copy(n.matrix),o.matrixAutoUpdate=!1,r.forEach((a,l)=>{n.getMatrixAt(a,t),o.setMatrixAt(l,t)}),o.computeBoundingSphere(),n.parent.add(o)}n.removeFromParent(),n.dispose()}}async function md(s,e){let t=matchMedia("(max-width: 840px), (pointer: coarse)").matches,n=new Ya({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1,stencil:!1});n.outputColorSpace=$e;let i=new Mr,r=new ht(50,1,.092,4700);r.rotation.order="YXZ";let o=new Qs,[a,l]=await Promise.all([pd(n),sc(o,"campus.glb",oe=>e(.08+.7*fh(oe.loaded/(oe.total||3435e4),0,1)))]);e(.84);let c=l.scene,u=new Map;c.traverse(oe=>{if(!oe.isMesh)return;let ye=l.parser.associations.get(oe)?.nodes;ye!==void 0&&u.set(ye,oe),a.apply(oe),oe.geometry.computeBoundingSphere(),oe.updateMatrix(),oe.matrixAutoUpdate=!1});let h=await id(c,a);ag(c);let[d,f]=await Promise.all([ed(a),sd(),nd(c,a)]);d.substitute(c);let m=td(c,a),x=ad(c,a),g=!1,p=0,y=og(t);i.add(a.sky,c,y,f.dome);let v=ud(u),_=null,w=null,T=!1;async function E(oe){if(oe&&!_&&(_=await fd(c,u,a)),oe&&!t&&!w&&n.capabilities.maxTextureSize>=4096)try{w=await cd(c,v.materials)}catch(ye){console.warn("保留基础光照",ye)}w&&w(oe),T=oe}let R="day",M=!1,b=0,P=0,U=new he,B=!1;function H(oe=!1){if(B)return;let ye=s.clientWidth,Te=s.clientHeight;if(!ye||!Te)return;let X=oe?t?47e4:135e4:t?164e4:32e5,K=Math.min(window.devicePixelRatio,2,Math.sqrt(X/(ye*Te))),pe=Math.round(ye*K),Ie=Math.round(Te*K);(pe!==b||Ie!==P)&&(n.setSize(pe,Ie,!1),b=pe,P=Ie,n.getDrawingBufferSize(U),y.material.uniforms.pixels.value=U.y,h.material.uniforms.pixels.value=U.y),M=oe,r.aspect=ye/Te,r.updateProjectionMatrix()}function N(oe){let ye=oe.position;r.position.set(ye.x,oe.y+oe.headBob,ye.z),oe.opticalRotation?r.quaternion.copy(oe.opticalRotation):r.rotation.set(oe.pitch,-oe.yaw,0,"YXZ");let Te=r.aspect,X=fh(oe.targetFov+Math.max(0,1.33-Te)*36,32,100);Math.abs(r.fov-X)>.001&&(r.fov=X,r.updateProjectionMatrix())}function W(oe,ye,Te=!1,X=!0){B||(Te!==M&&H(Te),N(oe),a.shared.time.value=ye,a.atmosphereAt(R,r.position.y),y.material.uniforms.time.value=ye,a.sky.visible=c.visible=!f.dome.visible,m.visible=r.position.distanceToSquared(m.boundingSphere.center)<48400,g=c.visible&&x(r,Math.max(0,ye-p),X),p=ye,c.visible&&_&&_(r,T,t),c.visible&&v(n,i,r,T&&!t,ye,R,y),n.render(i,r))}function J(oe){R=oe,a.setWeather(oe),y.visible=oe==="snow",h.visible=oe==="dusk"}function k(oe){return N(oe),{position:r.position.toArray(),rotation:r.quaternion.toArray(),aspect:r.aspect,fov:r.fov,weather:R}}function ee(){return{width:b,height:P,weather:R,triangles:n.info.render.triangles,calls:n.info.render.calls,fov:r.fov,selection:r.position.toArray()}}function ie(oe,ye){H(!1),W(oe,ye,!1);let Te=document.createElement("canvas");Te.width=b,Te.height=P;let X=Te.getContext("2d");X.drawImage(s,0,0);let K=Math.max(12,Math.round(b*.0092));return X.fillStyle="#172230a8",X.fillRect(0,Te.height-K*2.85,Te.width,K*2.85),X.fillStyle="#fff",X.font=K+"px sans-serif",X.fillText("西湖大学云谷校区  ·  三维模拟    © OpenStreetMap contributors    CC BY-SA 4.0",K,Te.height-K,Te.width-K*2),Te}async function ve(oe,ye,Te){if(B)throw new Error("运镜导出中");let X=R,K=f.dome.visible,pe=x.getTime(),Ie=oe.frames.some(([ge,ke,Et])=>Math.abs(Math.hypot(ge,ke)-116)<91&&Et<65);B=!0;try{return Ie&&await x.preload(),ye.throwIfAborted(),J(oe.weather),f.dome.visible=!1,a.sky.visible=c.visible=!0,await hd(oe,n,i,(ge,ke,Et)=>{a.shared.time.value=ke,a.atmosphereAt(oe.weather,ge.position.y),y.material.uniforms.time.value=ke,y.material.uniforms.pixels.value=h.material.uniforms.pixels.value=Et,m.visible=ge.position.distanceToSquared(m.boundingSphere.center)<48400,x.setTime(ke),x(ge,0,!1),_&&_(ge,T,t),v(n,i,ge,T&&!t,ke,oe.weather,y)},ye,Te)}finally{J(X),x.setTime(pe),f.dome.visible=K,a.sky.visible=c.visible=!K,y.material.uniforms.pixels.value=h.material.uniforms.pixels.value=P,B=!1,H(!1)}}async function Fe(){if(!n.extensions.has("KHR_parallel_shader_compile"))return;let oe=c.visible;c.visible=!0;let ye;try{ye=n.compileAsync(c,r,i)}finally{c.visible=oe}await ye}return H(),J("day"),e(.94),{scene:i,camera:r,renderer:n,kit:a,flakes:y,points:h,reflections:v,draw:W,detail:E,exportTake:ve,setWeather:J,resize:H,view:ee,pose:k,photograph:ie,pano:f,prepareWalkingView:Fe,actors:()=>g}}var cg={8922383:13194776,6296329:9058575,5115655:6365192,9653534:12937253,659992:858659},lg=[[/^C1[78]_/,cg],[/^H3_/,{11221799:16283147,9121824:13456391,6232335:11353348,461584:595744}],[/^H4_/,{13160631:14935759,14304264:15895065,7840639:9614938}],[/^J1_/,{6302738:8732694,7938824:10437140,857629:861490,659992:597287}],[/^J_.*Football/,{1454859:599300,2115341:2909702,7739407:10890251,3690306:3762002,601474:224477}],[/^Pitches_/,{1522028:1071797,742770:817563,277553:548932}]];function gd(s){let e=lg.find(([n])=>n.test(s.name))?.[1],t=s.geometry?.attributes.color;if(!(!e||!t)){for(let n=0;n<t.count;n++){let i=Math.round(t.getX(n)*255)<<16|Math.round(t.getY(n)*255)<<8|Math.round(t.getZ(n)*255),r=e[i];r!==void 0&&(t.setXYZ(n,(r>>16)/255,(r>>8&255)/255,(r&255)/255),i===11221799&&s.geometry.attributes.surfaceType?.setX(n,4))}t.needsUpdate=!0}}function xd(s,e,t,n){let i=[];function r(l,c,u,h,d){let f=l.attributes.position.count,m=new de(c),x=new Je(new Float32Array(f*3),3);for(let g=0;g<f;g++)x.setXYZ(g,m.r,m.g,m.b);l.setAttribute("color",x),l.translate(u,h,d),i.push(l)}function o(l,c,u,h,d,f,m){r(new Ht(h,d,f),m,l,c,u)}n(o,r);let a=new je(Yf(i),e);a.name=t,s.add(a)}function hg(s,e){for(let t of[-1,1]){let n=455.24+t*43.12;for(let o of[134.31,195.53,256.75]){e(new Vt(.097,.25,24.8,12),11779010,n,12.4,o),s(n,.39,o,.86,.78,.86,10526874),s(n,24.58,o,.35,1.69,4.22,4412003);for(let a=0;a<6;a++)for(let l of[-1,1])s(n-t*.21,24.58+l*.39,o+(a-2.5)*.682,.12,.63,.56,14804185)}let i=195.53+t*50.2,r=Math.atan2(2.32,1.97)*t;for(let o=0;o<=34;o++){let a=new Ht(.014,.014,3.045).rotateX(r);e(a,15198424,455.24-3.66+o*7.32/34,1.395,i+t*.985)}for(let o=1;o<14;o++)s(455.24,2.555-2.32*o/14,i+t*1.97*o/14,7.32,.015,.015,16052958)}}function ug(s,e){for(let t of[-1,1])for(let n=0;n<23;n++)s(-229.35+t*(6.7+n*.24),2.75,285.72,.113,5.01,.36,12347438);for(let t=0;t<33;t++){let n=(t+1)*.178;s(-247.13,.24+n/2,283.44-t*.309,2.62,n,.309,12106164)}s(-247.13,6.02,272.19,2.62,.21,2.51,14210507);for(let t of[-1,1]){let n=-247.13+t*1.26,i=new Ht(.065,.065,11.77).rotateX(Math.atan2(.178,.309));e(i,10922921,n,4.15,278.48);for(let r=0;r<=32;r+=4)s(n,.89+.178*(r+1),283.44-r*.309,.04,1.3,.04,8423821)}}function fg(s){if(!s)return;let e=new Ve({uniforms:s.material.uniforms,vertexShader:`
      varying vec3 world, n;
      varying vec2 wall, seed;
      void main(){
        vec4 p = instanceMatrix * vec4(position, 1.);
        world = p.xyz;
        n = normalize(mat3(instanceMatrix) * normal);
        vec3 dim = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec3 local = (position + .5) * dim;
        wall = vec2(abs(normal.x) > .6 ? local.z : local.x, local.y);
        seed = instanceMatrix[3].xz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      varying vec3 world, n;
      varying vec2 wall, seed;
      uniform float winter, sunset, sightRange;
      uniform vec3 sunTint, mist;
      float hash(vec2 v) {
        vec3 p=fract(v.xyy*.1031);
        p+=dot(p,p.yzx+31.33);
        return fract((p.x+p.y)*p.z);
      }
      void main(){
        float d = distance(world, cameraPosition);
        float sun = max(0.,dot(n, normalize(vec3(.62,1.,.47))));
        vec3 paint = mix(vec3(.40,.45,.48), vec3(.76,.65,.52), hash(seed));
        vec2 grid = wall / vec2(2.8,3.05);
        vec2 uv = abs(fract(grid) - .5);
        vec2 aa = clamp(fwidth(grid) * .42, vec2(.01), vec2(.42));
        vec2 opening = 1.-smoothstep(vec2(.324,.31)-aa,vec2(.324,.31)+aa,uv);
        float windows = opening.x * opening.y;
        float light = hash(floor(grid)+seed);
        vec3 glass = vec3(.09,.15,.199) * (.68+light*.6);
        vec3 surface = mix(paint,glass,windows);
        if(n.y>.5) surface = mix(vec3(.28,.32,.35),vec3(.86,.89,.92),winter);
        vec3 rgb = surface * (.62+.38*sun) * sunTint;
        rgb += sunset*step(.72, light)*windows*vec3(.66,.42,.17);
        float fog = 1. - .81 * exp(-pow(d / (sightRange*.78),1.55));
        gl_FragColor = vec4(mix(rgb, mist, fog),1.);
        #include <colorspace_fragment>
      }`});s.material=e}async function _d(s,e){let t=await md(s,e),n;if(t.scene.traverse(a=>{a.isMesh&&/^C18_/.test(a.name)&&(n=a)}),!n)throw Error("Campus dining hall is missing");let i=n.parent;fg(i.getObjectByName("周边城市 · 估算")),i.traverse(gd),xd(i,n.material,"操场 · 灯塔与球网",hg),xd(i,n.material,"C18 · 木格栅与外梯",ug);let r=t.detail,o=!1;return t.detail=async a=>{await r(a),!(!a||o)&&(i.traverse(l=>{l.geometry?.attributes.surfaceType&&gd(l)}),o=!0)},t}var dg=["#e1e3d9","#d0dfbf","#f9f6ec","#e7e5de","#fffdfa","#93bccc","#dda08a","#fefbf3","#8cb49b","#c5cbc4","#adbf9f","#d1d2c9","#bec3bb","#989e99","#7ea4b5","#bd8b79","#e4e3db","#7aa28b"];function vd(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength),t=document.createElement("canvas");if(t.width=e.getInt32(0,!0),t.height=e.getInt32(4,!0),t.width*t.height+8!==s.length)throw new Error("导览图加载不完整");let n=t.getContext("2d"),i=n.createImageData(t.width,t.height),r=dg.map(o=>[1,3,5].map(a=>parseInt(o.slice(a,a+2),16)));for(let o=0;o<s.length-8;o++){let a=r[s[o+8]];i.data[4*o]=a[0],i.data[4*o+1]=a[1],i.data[4*o+2]=a[2],i.data[4*o+3]=255}return n.putImageData(i,0,0),t}var pg=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[.707,-.707],[-.707,.707],[-.707,-.707]],oc=class{constructor(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(this.extended=t.getUint32(0)===1498302258,!this.extended&&t.getUint32(0)!==1498302257)throw new Error("无效的校园地形");if(this.width=t.getInt32(4,!0),this.height=t.getInt32(8,!0),this.left=t.getInt32(12,!0),this.top=t.getInt32(16,!0),this.cells=t.getInt32(20,!0),this.data=e.subarray(24),this.width*this.height!==this.data.length)throw new Error("地形文件不完整");this.right=this.left+this.width/this.cells,this.bottom=this.top+this.height/this.cells}sample(e,t){let n=Math.floor((e-this.left)*this.cells),i=Math.floor((t-this.top)*this.cells);if(n<1||i<1||n>=this.width-1||i>=this.height-1)return null;let r=this.data[n+i*this.width];return this.extended&&r>160?2.4+(r-160)/8:r===0?null:(r-100)/25}standingAt(e,t,n=null){let i=this.sample(e,t);if(i===null||n!==null&&Math.abs(n-i)>.36)return null;for(let[r,o]of pg){let a=this.sample(e+r*.31,t+o*.31);if(a===null||Math.abs(a-i)>.5)return null}return i}closest(e,t,n=30){for(let i=0;i<n;i+=.4){let r=Math.max(1,Math.ceil(2*Math.PI*i/.44));for(let o=0;o<r;o++){let a=e+Math.cos(2*Math.PI*o/r)*i,l=t+Math.sin(2*Math.PI*o/r)*i,c=this.standingAt(a,l);if(c!==null)return{x:a,z:l,elevation:c}}}return null}move(e,t,n){let i=Math.max(1,Math.ceil(Math.hypot(t,n)/.105)),r=t/i,o=n/i,a=(l,c)=>{let u=this.standingAt(l,c,e.elevation);return u===null?!1:(e.x=l,e.z=c,e.elevation=u,!0)};for(let l=0;l<i;l++)a(e.x+r,e.z+o)||(r!==0&&a(e.x+r,e.z),o!==0&&a(e.x,e.z+o))}};var dt=s=>document.getElementById(s),rs=dt("hud"),Wt=rs.getContext("2d"),mg=new URLSearchParams(location.search),ss=new Set;function gg(){let s=new AudioContext,e=s.createGain(),t=s.createOscillator();t.type="triangle",t.connect(e).connect(s.destination),e.gain.value=0,t.start();let n=s.createBuffer(1,s.sampleRate*2,s.sampleRate),i=n.getChannelData(0);for(let u=0;u<i.length;u++)i[u]=Math.random()*2-1;let r=s.createBufferSource();r.buffer=n,r.loop=!0;let o=s.createBiquadFilter(),a=s.createGain();a.gain.value=0,r.connect(o).connect(a).connect(s.destination);let l=s.createBiquadFilter();l.type="bandpass",l.frequency.value=3400,l.Q.value=.77;let c=s.createGain();return c.gain.value=0,r.connect(l).connect(c).connect(s.destination),r.start(),(u,h=0)=>{let d=s.currentTime;c.gain.setTargetAtTime(h*.043,d,.1),t.frequency.setTargetAtTime(48+u*1.8,d,.06),e.gain.setTargetAtTime(Math.min(u*.004,.025),d,.04),o.frequency.setTargetAtTime(420+u*25,d,.1),a.gain.setTargetAtTime(u*.004,d,.08)}}async function xg(){let s=await _d(dt("view"),N=>document.querySelector("progress").value=N*100),[e,t]=await Promise.all([fi("floor"),fi("map")]),n=new oc(e),i=vd(t);await s.detail(!0);let r=new Yi(16777215,9213871,1.62),o=new ri(16772561,2.05);o.position.set(140,220,95),s.scene.add(r,o);let a=new ht,l=Bf(),c=Wf(s,o,r),u=new Rt;s.scene.add(u);let h=Ul(u,a),d=matchMedia("(pointer:coarse),(max-width:840px)").matches,f=1,m=!1,x=0,g="day",p,y=!1;function v(N){g=N,c.enable(N==="seasons"),s.setWeather(N==="seasons"?"day":N),r.intensity=N==="dusk"?1.02:1.62,o.intensity=N==="day"?2.05:.9,dt("light").textContent={seasons:"四季",day:"晴天",dusk:"蓝调",snow:"落雪"}[N]}function _(N){m=N,ss.clear(),dt("pause").textContent=m?"继续":"暂停",dt("pause").setAttribute("aria-pressed",String(m)),dt("forward").setAttribute("aria-pressed",String(!m&&f===1)),dt("reverse").setAttribute("aria-pressed",String(!m&&f===-1)),m&&(p?.(0),l.follow(null))}function w(N){f=N,_(!1)}function T(){h.route.jump(0),x=0,w(1)}let E={...h.route,jump(N){h.route.jump(N),f=1}};dt("route").onclick=Xf(E,n,_,()=>m,i),dt("forward").onclick=()=>w(1),dt("reverse").onclick=()=>w(-1),T();let R=mg.get("light");v(["seasons","day","snow","dusk"].includes(R)?R:"seasons");function M(){s.resize(d),rs.width=dt("view").width,rs.height=dt("view").height}M(),window.addEventListener("resize",M),dt("sound").onclick=()=>{p??=gg(),y=!y,y?(l.unlock(),!m&&f>0&&l.follow(h.time())):(p(0),l.follow(null)),dt("sound").setAttribute("aria-pressed",String(y)),dt("sound").textContent=y?"静音":"开声音"},dt("light").onclick=()=>v({seasons:"day",day:"dusk",dusk:"snow",snow:"seasons"}[g]),dt("camera").onclick=()=>h.changeCamera(),dt("pause").onclick=()=>_(!m),dt("reset").onclick=T,window.onkeydown=N=>{if(!(N.metaKey||N.altKey||N.ctrlKey)&&!(document.querySelector("dialog[open]")&&N.code!=="KeyM")&&!(N.code==="Space"&&N.target.matches("button, a")&&N.target.matches(":focus-visible"))&&((N.code==="Space"||N.code.startsWith("Arrow"))&&N.preventDefault(),!N.repeat))switch(N.code){case"KeyW":case"ArrowUp":return w(1);case"KeyS":case"ArrowDown":return w(-1);case"KeyM":return dt("route").click();case"KeyR":return T();case"KeyC":return h.changeCamera();case"Space":case"KeyP":case"Escape":return _(!m);case"KeyA":case"KeyD":case"ArrowLeft":case"ArrowRight":ss.add(N.code)}},window.onkeyup=N=>ss.delete(N.code),window.onblur=()=>_(!0);let b=dt("view"),P=new he;b.onpointerdown=N=>{N.isPrimary&&(P.set(N.clientX,N.clientY),b.setPointerCapture(N.pointerId))},b.onpointermove=N=>{!N.isPrimary||!b.hasPointerCapture(N.pointerId)||(h.drag(N.clientX-P.x,N.clientY-P.y),P.set(N.clientX,N.clientY))},b.ondblclick=h.centre;function U(N){(ss.has("ArrowLeft")||ss.has("KeyA"))&&h.drag(-450*N,0),(ss.has("ArrowRight")||ss.has("KeyD"))&&h.drag(450*N,0),m||(x+=N),h.step(N,m?0:f),h.frame();let W=0;if(g==="seasons"){let Te=h.route.distance()/h.route.length;W=c.update(Te,x,a,N)}let J=a.position;s.draw({position:J,y:J.y,headBob:0,opticalRotation:a.quaternion,targetFov:a.fov},x,d,!m),y&&!m&&(p(h.speed(),W),l.follow(f>0?h.time():null));let k=Math.min(rs.width/780,rs.height/540),ee=rs.width/k,ie=rs.height/k;Wt.setTransform(k,0,0,k,0,0),Wt.clearRect(0,0,ee,ie),Wt.save(),Wt.shadowColor="#041724aa",Wt.shadowBlur=5,Wt.fillStyle="white";let Fe=matchMedia("(pointer:coarse),(max-width:950px)").matches&&innerWidth<650?ie-100*ie/innerHeight:ie-40,oe=(document.querySelector("header").getBoundingClientRect().bottom+24)*ie/innerHeight,ye=ie>ee?1.55:1;Wt.save(),Wt.scale(ye,ye),h.hud(Wt,ee/ye,Fe/ye,m),Wt.restore(),h.mark(Wt,ee,ie,s.camera,oe),Wt.restore(),Wt.fillStyle="#fff",Wt.shadowColor="#000",Wt.shadowBlur=4,Wt.font=ie>ee?"17px sans-serif":"10px sans-serif",Wt.fillText("Open Campus 3D · Yungu  /  © OpenStreetMap contributors  /  CC BY-SA 4.0",16,ie-(ie>ee?15:9))}document.querySelector("header").hidden=!1,dt("motion").hidden=!1,U(0),dt("load").hidden=!0;let B=performance.now();function H(N){U(ft.clamp((N-B)/1e3,0,.08)),B=N,requestAnimationFrame(H)}requestAnimationFrame(H)}xg().catch(s=>{console.error(s),dt("status").textContent="校园载入失败，请检查网络或用支持 WebGL 2 的浏览器打开。",dt("retry").hidden=!1,dt("retry").onclick=()=>location.reload()});})();

(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ju=0,Gc=1,$u=2;var Wc=1,ju=2,kn=3,Rn=0,It=1,vt=2,si=0,Pi=1,Xi=2,Xc=3,qc=4,Qu=5,gi=100,eh=101,th=102,nh=103,ih=104,sh=200,rh=201,oh=202,ah=203,vo=204,yo=205,ch=206,lh=207,uh=208,hh=209,fh=210,dh=211,ph=212,mh=213,gh=214,qo=0,Yo=1,Ko=2,Li=3,Zo=4,Jo=5,$o=6,jo=7,Qo=0,xh=1,_h=2,ri=0,vh=1,yh=2,Mh=3,bh=4,Sh=5,wh=6,Th=7,Nc="attached",Eh="detached",Yc=300,qi=301,Yi=302,ea=303,ta=304,Ur=306,pn=1e3,dn=1001,vs=1002,Bt=1003,na=1004;var Ki=1005;var St=1006,Ls=1007;var In=1008;var Pn=1009,Kc=1010,Zc=1011,Ds=1012,ia=1013,_n=1014,vn=1015,Us=1016,sa=1017,ra=1018,Ns=1020,Jc=35902,$c=35899,jc=1021,Qc=1022,Vt=1023,ys=1026,Fs=1027,Os=1028,oa=1029,el=1030,aa=1031;var ca=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,la=35840,ua=35841,ha=35842,fa=35843,da=36196,pa=37492,ma=37496,ga=37808,xa=37809,_a=37810,va=37811,ya=37812,Ma=37813,ba=37814,Sa=37815,wa=37816,Ta=37817,Ea=37818,Aa=37819,Ra=37820,Ca=37821,Ia=36492,Pa=36494,La=36495,Da=36283,Ua=36284,Na=36285,Fa=36286,Ah=2200,Rh=2201,Ch=2202,Di=2300,Ui=2301,_o=2302,Ci=2400,Ii=2401,lr=2402,Oa=2500,Ih=2501,tl=0,zr=1,Bs=2,Ph=3200,Lh=3201;var Ba=0,Dh=1,oi="",$e="srgb",zt="srgb-linear",ur="linear",st="srgb";var Ri=7680;var Fc=519,Uh=512,Nh=513,Fh=514,kr=515,Oh=516,Bh=517,zh=518,kh=519,Mo=35044;var nl="300 es",En=2e3,hr=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],du=1234567,rr=Math.PI/180,Ni=180/Math.PI;function An(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[s&255]+Wt[s>>8&255]+Wt[s>>16&255]+Wt[s>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Xe(s,e,t){return Math.max(e,Math.min(t,s))}function il(s,e){return(s%e+e)%e}function vd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yd(s,e,t){return s!==e?(t-s)/(e-s):0}function or(s,e,t){return(1-t)*s+t*e}function Md(s,e,t,n){return or(s,e,1-Math.exp(-t*n))}function bd(s,e=1){return e-Math.abs(il(s,e*2)-e)}function Sd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function wd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Td(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ed(s,e){return s+Math.random()*(e-s)}function Ad(s){return s*(.5-Math.random())}function Rd(s){s!==void 0&&(du=s);let e=du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cd(s){return s*rr}function Id(s){return s*Ni}function Pd(s){return(s&s-1)===0&&s!==0}function Ld(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Dd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ud(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ut={DEG2RAD:rr,RAD2DEG:Ni,generateUUID:An,clamp:Xe,euclideanModulo:il,mapLinear:vd,inverseLerp:yd,lerp:or,damp:Md,pingpong:bd,smoothstep:Sd,smootherstep:wd,randInt:Td,randFloat:Ed,randFloatSpread:Ad,seededRandom:Rd,degToRad:Cd,radToDeg:Id,isPowerOfTwo:Pd,ceilPowerOfTwo:Ld,floorPowerOfTwo:Dd,setQuaternionFromProperEuler:Ud,normalize:it,denormalize:Tn},he=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let S=Math.sqrt(M),T=Math.atan2(S,p*y);g=Math.sin(g*T)/S,a=Math.sin(a*T)/S}let v=a*y;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new P,pu=new bt,ze=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],M=i[4],v=i[7],S=i[2],T=i[5],E=i[8];return r[0]=o*x+a*y+c*S,r[3]=o*g+a*M+c*T,r[6]=o*p+a*v+c*E,r[1]=l*x+h*y+u*S,r[4]=l*g+h*M+u*T,r[7]=l*p+h*v+u*E,r[2]=d*x+f*y+m*S,r[5]=d*g+f*M+m*T,r[8]=d*p+f*v+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oc.makeScale(e,t)),this}rotate(e){return this.premultiply(oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oc=new ze;function sl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ms(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hh(){let s=Ms("canvas");return s.style.display="block",s}var mu={};function bs(s){s in mu||(mu[s]=!0,console.warn(s))}function Vh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gu=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let s={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===st&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zt]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:e,whitePoint:n,transfer:st,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}var Ke=Nd();function Jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ss,bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=Ms("canvas")),ss.width=e.width,ss.height=e.height;let i=ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fd=0,Ss=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ac(i[o].image)):r.push(ac(i[o]))}else r=ac(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ac(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Od=0,cc=new P,Nt=class s extends Nn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=dn,i=dn,r=St,o=In,a=Vt,c=Pn,l=s.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=An(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Yc;Nt.DEFAULT_ANISOTROPY=1;var Ze=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(f+1)/2,S=(p+1)/2,T=(h+d)/4,E=(u+x)/4,R=(m+g)/4;return M>v&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=E/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=R/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=E/r,i=R/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Nt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends So{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fi=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ft=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Yr.subVectors(this.max,$s),rs.subVectors(e.a,$s),os.subVectors(e.b,$s),as.subVectors(e.c,$s),li.subVectors(os,rs),ui.subVectors(as,os),wi.subVectors(rs,as);let t=[0,-li.z,li.y,0,-ui.z,ui.y,0,-wi.z,wi.y,li.z,0,-li.x,ui.z,0,-ui.x,wi.z,0,-wi.x,-li.y,li.x,0,-ui.y,ui.x,0,-wi.y,wi.x,0];return!lc(t,rs,os,as,Yr)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,rs,os,as,Yr))?!1:(Kr.crossVectors(li,ui),t=[Kr.x,Kr.y,Kr.z],lc(t,rs,os,as,Yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new P,new P,new P,new P,new P,new P,new P,new P],bn=new P,qr=new Ft,rs=new P,os=new P,as=new P,li=new P,ui=new P,wi=new P,$s=new P,Yr=new P,Kr=new P,Ti=new P;function lc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ti.fromArray(s,r);let a=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),c=e.dot(Ti),l=t.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bd=new Ft,js=new P,uc=new P,Yt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(uc)),this.expandByPoint(js.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xn=new P,hc=new P,Zr=new P,hi=new P,fc=new P,Jr=new P,dc=new P,Oi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hc.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zr),a=hi.dot(this.direction),c=-hi.dot(Zr),l=hi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hc).addScaledVector(Zr,d),f}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,i,r){fc.subVectors(t,e),Jr.subVectors(n,e),dc.crossVectors(fc,Jr);let o=this.direction.dot(dc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);let c=a*this.direction.dot(Jr.crossVectors(hi,Jr));if(c<0)return null;let l=a*this.direction.dot(fc.cross(hi));if(l<0||c+l>o)return null;let h=-a*hi.dot(dc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),o=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,kd)}lookAt(e,t,n){let i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),fi.crossVectors(n,an),fi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),fi.crossVectors(n,an)),fi.normalize(),$r.crossVectors(an,fi),i[0]=fi.x,i[4]=$r.x,i[8]=an.x,i[1]=fi.y,i[5]=$r.y,i[9]=an.y,i[2]=fi.z,i[6]=$r.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],M=n[7],v=n[11],S=n[15],T=i[0],E=i[4],R=i[8],_=i[12],b=i[1],C=i[5],D=i[9],B=i[13],k=i[2],X=i[6],N=i[10],J=i[14],H=i[3],ee=i[7],se=i[11],fe=i[15];return r[0]=o*T+a*b+c*k+l*H,r[4]=o*E+a*C+c*X+l*ee,r[8]=o*R+a*D+c*N+l*se,r[12]=o*_+a*B+c*J+l*fe,r[1]=h*T+u*b+d*k+f*H,r[5]=h*E+u*C+d*X+f*ee,r[9]=h*R+u*D+d*N+f*se,r[13]=h*_+u*B+d*J+f*fe,r[2]=m*T+x*b+g*k+p*H,r[6]=m*E+x*C+g*X+p*ee,r[10]=m*R+x*D+g*N+p*se,r[14]=m*_+x*B+g*J+p*fe,r[3]=y*T+M*b+v*k+S*H,r[7]=y*E+M*C+v*X+S*ee,r[11]=y*R+M*D+v*N+S*se,r[15]=y*_+M*B+v*J+S*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,M=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,v=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,S=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,T=t*y+n*M+i*v+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=y*E,e[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*E,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*E,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*E,e[4]=M*E,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*E,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*E,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*E,e[8]=v*E,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*E,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*E,e[12]=S*E,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*g+t*u*g)*E,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*E,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,M=c*h,v=c*u,S=n.x,T=n.y,E=n.z;return i[0]=(1-(x+p))*S,i[1]=(f+v)*S,i[2]=(m-M)*S,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(d+p))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(m+M)*E,i[9]=(g-y)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=cs.set(i[0],i[1],i[2]).length(),o=cs.set(i[4],i[5],i[6]).length(),a=cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);let l=1/r,h=1/o,u=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=En,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===En)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===hr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=En,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===En)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===hr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cs=new P,Sn=new pe,zd=new P(0,0,0),kd=new P(1,1,1),fi=new P,$r=new P,an=new P,_u=new pe,vu=new bt,mn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hd=0,yu=new P,ls=new bt,qn=new pe,jr=new P,Qs=new P,Vd=new P,Gd=new bt,Mu=new P(1,0,0),bu=new P(0,1,0),Su=new P(0,0,1),wu={type:"added"},Wd={type:"removed"},us={type:"childadded",child:null},pc={type:"childremoved",child:null},dt=class s extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new mn,n=new bt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new ze}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return yu.copy(e).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jr.copy(e):jr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Qs,jr,this.up):qn.lookAt(jr,Qs,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(qn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),us.child=e,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};dt.DEFAULT_UP=new P(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new P,Yn=new P,mc=new P,Kn=new P,hs=new P,fs=new P,Tu=new P,gc=new P,xc=new P,_c=new P,vc=new Ze,yc=new Ze,Mc=new Ze,mi=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wn.subVectors(e,t),i.cross(wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){wn.subVectors(i,t),Yn.subVectors(n,t),mc.subVectors(e,t);let o=wn.dot(wn),a=wn.dot(Yn),c=wn.dot(mc),l=Yn.dot(Yn),h=Yn.dot(mc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return vc.setScalar(0),yc.setScalar(0),Mc.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),Mc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(e,t,n,i){return wn.subVectors(n,t),Yn.subVectors(e,t),wn.cross(Yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),wn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;hs.subVectors(i,n),fs.subVectors(r,n),gc.subVectors(e,n);let c=hs.dot(gc),l=fs.dot(gc);if(c<=0&&l<=0)return t.copy(n);xc.subVectors(e,i);let h=hs.dot(xc),u=fs.dot(xc);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(hs,o);_c.subVectors(e,r);let f=hs.dot(_c),m=fs.dot(_c);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(fs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Tu.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Tu,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(hs,o).addScaledVector(fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function bc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=il(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bc(o,r,e+1/3),this.g=bc(o,r,e),this.b=bc(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return Ke.workingToColorSpace(Xt.copy(this),e),Math.round(Xe(Xt.r*255,0,255))*65536+Math.round(Xe(Xt.g*255,0,255))*256+Math.round(Xe(Xt.b*255,0,255))}getHexString(e=$e){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,i=Xt.g,r=Xt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=$e){Ke.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,i=Xt.b;return e!==$e?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Qr);let n=or(di.h,Qr.h,t),i=or(di.s,Qr.s,t),r=or(di.l,Qr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new me;me.NAMES=Gh;var Xd=0,jt=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Pi,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=yo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vo&&(n.blendSrc=this.blendSrc),this.blendDst!==yo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ot=class extends jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new P,eo=new he,qd=0,Je=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mo,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mo&&(e.usage=this.usage),e}};var dr=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yd=0,hn=new pe,Sc=new dt,ds=new P,cn=new Ft,er=new Ft,Ut=new P,rt=class s extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sl(e)?pr:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(cn.min,er.min),cn.expandByPoint(Ut),Ut.addVectors(cn.max,er.max),cn.expandByPoint(Ut)):(cn.expandByPoint(er.min),cn.expandByPoint(er.max))}cn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ut.fromBufferAttribute(a,l),c&&(ds.fromBufferAttribute(e,l),Ut.add(ds)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new P,c[R]=new P;let l=new P,h=new P,u=new P,d=new he,f=new he,m=new he,x=new P,g=new P;function p(R,_,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[R].add(x),a[_].add(x),a[b].add(x),c[R].add(g),c[_].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,_=y.length;R<_;++R){let b=y[R],C=b.start,D=b.count;for(let B=C,k=C+D;B<k;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new P,v=new P,S=new P,T=new P;function E(R){S.fromBufferAttribute(i,R),T.copy(S);let _=a[R];M.copy(_),M.sub(S.multiplyScalar(S.dot(_))).normalize(),v.crossVectors(T,_);let C=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,_=y.length;R<_;++R){let b=y[R],C=b.start,D=b.count;for(let B=C,k=C+D;B<k;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new pe,Ei=new Oi,to=new Yt,Au=new P,no=new P,io=new P,so=new P,wc=new P,ro=new P,Ru=new P,oo=new P,je=class extends dt{constructor(e=new rt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(wc.fromBufferAttribute(u,e),o?ro.addScaledVector(wc,h):ro.addScaledVector(wc.sub(t),h))}t.add(ro)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(to.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(to,Au)===null||Ei.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=M;v<S;v+=3){let T=a.getX(v),E=a.getX(v+1),R=a.getX(v+2);i=ao(this,p,e,n,l,h,u,T,E,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);i=ao(this,o,e,n,l,h,u,y,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=M;v<S;v+=3){let T=v,E=v+1,R=v+2;i=ao(this,p,e,n,l,h,u,T,E,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,M=g+1,v=g+2;i=ao(this,o,e,n,l,h,u,y,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Kd(s,e,t,n,i,r,o,a){let c;if(e.side===It?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Rn,a),c===null)return null;oo.copy(a),oo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(oo);return l<t.near||l>t.far?null:{distance:l,point:oo.clone(),object:s}}function ao(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,no),s.getVertexPosition(c,io),s.getVertexPosition(l,so);let h=Kd(s,e,t,n,no,io,so,Ru);if(h){let u=new P;mi.getBarycoord(Ru,no,io,so,u),i&&(h.uv=mi.getInterpolatedAttribute(i,a,c,l,u,new he)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,c,l,u,new he)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};mi.getNormal(no,io,so,d.normal),h.face=d,h.barycoord=u}return h}var kt=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function m(x,g,p,y,M,v,S,T,E,R,_){let b=v/E,C=S/R,D=v/2,B=S/2,k=T/2,X=E+1,N=R+1,J=0,H=0,ee=new P;for(let se=0;se<N;se++){let fe=se*C-B;for(let Fe=0;Fe<X;Fe++){let oe=Fe*b-D;ee[x]=oe*y,ee[g]=fe*M,ee[p]=k,l.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[p]=T>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(Fe/E),u.push(1-se/R),J+=1}}for(let se=0;se<R;se++)for(let fe=0;fe<E;fe++){let Fe=d+fe+X*se,oe=d+fe+X*(se+1),Re=d+(fe+1)+X*(se+1),ye=d+(fe+1)+X*se;c.push(Fe,oe,ye),c.push(oe,Re,ye),H+=6}a.addGroup(f,H,_),f+=H,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Zt(s){let e={};for(let t=0;t<s.length;t++){let n=Zi(s[t]);for(let i in n)e[i]=n[i]}return e}function Zd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Wh={clone:Zi,merge:Zt},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mr=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new P,Cu=new he,Iu=new he,ft=class extends mr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ni*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ni*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Cu,Iu),t.subVectors(Iu,Cu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,ms=1,To=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ft(ps,ms,e,t);i.layers=this.layers,this.add(i);let r=new ft(ps,ms,e,t);r.layers=this.layers,this.add(r);let o=new ft(ps,ms,e,t);o.layers=this.layers,this.add(o);let a=new ft(ps,ms,e,t);a.layers=this.layers,this.add(a);let c=new ft(ps,ms,e,t);c.layers=this.layers,this.add(c);let l=new ft(ps,ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},gr=class extends Nt{constructor(e=[],t=qi,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eo=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new gr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kt(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:si});r.uniforms.tEquirect.value=t;let o=new je(i,r),a=t.minFilter;return t.minFilter===In&&(t.minFilter=St),new To(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Mt=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var xr=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mo,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new P,Es=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Pu=new P,Lu=new Ze,Du=new Ze,Qd=new P,Uu=new pe,co=new P,Tc=new Yt,Nu=new pe,Ec=new Oi,_r=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nc,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,co),this.boundingBox.expandByPoint(co)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,co),this.boundingSphere.expandByPoint(co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(i),e.ray.intersectsSphere(Tc)!==!1&&(Nu.copy(i).invert(),Ec.copy(e.ray).applyMatrix4(Nu),!(this.boundingBox!==null&&Ec.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ec)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Eh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Lu.fromBufferAttribute(i.attributes.skinIndex,e),Du.fromBufferAttribute(i.attributes.skinWeight,e),Pu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Du.getComponent(r);if(o!==0){let a=Lu.getComponent(r);Uu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Qd.copy(Pu).applyMatrix4(Uu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},As=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},$n=class extends Nt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Bt,h=Bt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fu=new pe,ep=new pe,vr=class s{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ep;Fu.multiplyMatrices(a,t[r]),Fu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $n(t,e,e,Vt,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new As),this.bones.push(o),this.boneInverses.push(new pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},gn=class extends Je{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new pe,Ou=new pe,lo=[],Bu=new Ft,tp=new pe,tr=new je,nr=new Yt,Rt=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Bu.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),nr.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),Ou.multiplyMatrices(n,gs),tr.matrixWorld=Ou,tr.raycast(e,lo);for(let o=0,a=lo.length;o<a;o++){let c=lo[o];c.instanceId=r,c.object=this,t.push(c)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $n(new Float32Array(i*this.count),i,this.count,Os,vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ac=new P,np=new P,ip=new ze,fn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ac.subVectors(n,t).cross(np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ac),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ip.getNormalMatrix(e),i=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Yt,sp=new he(.5,.5),uo=new P,xi=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,r=new fn,o=new fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],M=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-o,f-h,p-m,S-y).normalize(),i[1].setComponents(l+o,f+h,p+m,S+y).normalize(),i[2].setComponents(l+a,f+u,p+x,S+M).normalize(),i[3].setComponents(l-a,f-u,p-x,S-M).normalize(),n)i[4].setComponents(c,d,g,v).normalize(),i[5].setComponents(l-c,f-d,p-g,S-v).normalize();else if(i[4].setComponents(l-c,f-d,p-g,S-v).normalize(),t===En)i[5].setComponents(l+c,f+d,p+g,S+v).normalize();else if(t===hr)i[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);let t=sp.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(uo.x=i.normal.x>0?e.max.x:e.min.x,uo.y=i.normal.y>0?e.max.y:e.min.y,uo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rs=class extends jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ao=new P,Ro=new P,zu=new pe,ir=new Oi,ho=new Yt,Rc=new P,ku=new P,Bi=class extends dt{constructor(e=new rt,t=new Rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ao.fromBufferAttribute(t,i-1),Ro.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ao.distanceTo(Ro);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;zu.copy(i).invert(),ir.copy(e.ray).applyMatrix4(zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),M=fo(this,e,ir,c,p,y,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=fo(this,e,ir,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=fo(this,e,ir,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=fo(this,e,ir,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ao.fromBufferAttribute(a,i),Ro.fromBufferAttribute(a,r),t.distanceSqToSegment(Ao,Ro,Rc,ku)>n)return;Rc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Rc);if(!(l<e.near||l>e.far))return{distance:l,point:ku.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Hu=new P,Vu=new P,zi=class extends Bi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Hu.fromBufferAttribute(t,i),Vu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Hu.distanceTo(Vu);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yr=class extends Bi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Cs=class extends jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gu=new pe,Oc=new Oi,po=new Yt,mo=new P,tn=class extends dt{constructor(e=new rt,t=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;Gu.copy(i).invert(),Oc.copy(e.ray).applyMatrix4(Gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);mo.fromBufferAttribute(u,g),Wu(mo,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)mo.fromBufferAttribute(u,m),Wu(mo,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wu(s,e,t,n,i,r,o){let a=Oc.distanceSqToPoint(s);if(a<t){let c=new P;Oc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var jn=class extends Nt{constructor(e,t,n=_n,i,r,o,a=Bt,c=Bt,l,h=ys,u=1){if(h!==ys&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mr=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ht=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function y(){let v=new P,S=new P,T=0,E=(t-e)/n;for(let R=0;R<=r;R++){let _=[],b=R/r,C=b*(t-e)+e;for(let D=0;D<=i;D++){let B=D/i,k=B*c+a,X=Math.sin(k),N=Math.cos(k);S.x=C*X,S.y=-b*n+g,S.z=C*N,u.push(S.x,S.y,S.z),v.set(X,E,N).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-b),_.push(m++)}x.push(_)}for(let R=0;R<i;R++)for(let _=0;_<r;_++){let b=x[_][R],C=x[_+1][R],D=x[_+1][R+1],B=x[_][R+1];(e>0||_!==0)&&(h.push(b,C,B),T+=3),(t>0||_!==r-1)&&(h.push(C,D,B),T+=3)}l.addGroup(p,T,0),p+=T}function M(v){let S=m,T=new he,E=new P,R=0,_=v===!0?e:t,b=v===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let C=m;for(let D=0;D<=i;D++){let k=D/i*c+a,X=Math.cos(k),N=Math.sin(k);E.x=_*N,E.y=g*b,E.z=_*X,u.push(E.x,E.y,E.z),d.push(0,b,0),T.x=X*.5+.5,T.y=N*.5*b+.5,f.push(T.x,T.y),m++}for(let D=0;D<i;D++){let B=S+D,k=C+D;v===!0?h.push(k,k+1,B):h.push(k+1,k,B),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Co=class s extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new P,v=new P,S=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],v),f(t[T+2],S),c(M,v,S,y)}function c(y,M,v,S){let T=S+1,E=[];for(let R=0;R<=T;R++){E[R]=[];let _=y.clone().lerp(v,R/T),b=M.clone().lerp(v,R/T),C=T-R;for(let D=0;D<=C;D++)D===0&&R===T?E[R][D]=_:E[R][D]=_.clone().lerp(b,D/C)}for(let R=0;R<T;R++)for(let _=0;_<2*(T-R)-1;_++){let b=Math.floor(_/2);_%2===0?(d(E[R][b+1]),d(E[R+1][b]),d(E[R][b])):(d(E[R][b+1]),d(E[R+1][b+1]),d(E[R+1][b]))}}function l(y){let M=new P;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new P;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(v,1-S)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],S=o[y+4],T=Math.max(M,v,S),E=Math.min(M,v,S);T>.9&&E<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function m(){let y=new P,M=new P,v=new P,S=new P,T=new he,E=new he,R=new he;for(let _=0,b=0;_<r.length;_+=9,b+=6){y.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),T.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),S.copy(y).add(M).add(v).divideScalar(3);let C=g(S);x(T,b+0,y,C),x(E,b+2,M,C),x(R,b+4,v,C)}}function x(y,M,v,S){S<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new he:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,c=new pe;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Xe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},br=class extends xn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Io=class extends br{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ol(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var go=new P,Cc=new ol,Ic=new ol,Pc=new ol,_i=class extends xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(go.subVectors(i[0],i[1]).add(i[0]),l=go);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(go.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=go),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Cc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Ic.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Pc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ic.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Pc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Cc.calc(c),Ic.calc(c),Pc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xu(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function rp(s,e){let t=1-s;return t*t*e}function op(s,e){return 2*(1-s)*s*e}function ap(s,e){return s*s*e}function ar(s,e,t,n){return rp(s,e)+op(s,t)+ap(s,n)}function cp(s,e){let t=1-s;return t*t*t*e}function lp(s,e){let t=1-s;return 3*t*t*s*e}function up(s,e){return 3*(1-s)*s*s*e}function hp(s,e){return s*s*s*e}function cr(s,e,t,n,i){return cp(s,e)+lp(s,t)+up(s,n)+hp(s,i)}var Po=class extends xn{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,i.x,r.x,o.x,a.x),cr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends xn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,i.x,r.x,o.x,a.x),cr(e,i.y,r.y,o.y,a.y),cr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends xn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends xn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends xn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,i.x,r.x,o.x),ar(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends xn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,i.x,r.x,o.x),ar(e,i.y,r.y,o.y),ar(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Xu(a,c.x,l.x,h.x,u.x),Xu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},fp=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:_i,CubicBezierCurve:Po,CubicBezierCurve3:Lo,EllipseCurve:br,LineCurve:Do,LineCurve3:Uo,QuadraticBezierCurve:No,QuadraticBezierCurve3:Sr,SplineCurve:Fo});var wr=class s extends Co{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Qt=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let M=0;M<l;M++){let v=M*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,v=y+l*(p+1),S=y+1+l*(p+1),T=y+1+l*p;f.push(M,v,T),f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ki=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let T=S/t;u.x=-e*Math.cos(i+T*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+T*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+v,1-M),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=h[p][y+1],v=h[p][y],S=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&f.push(M,v,T),(p!==n-1||c<Math.PI)&&f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tr=class s extends rt{constructor(e=new Sr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new he,h=new P,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),y(),p()}function g(M){h=e.getPointAt(M/t,h);let v=o.normals[M],S=o.binormals[M];for(let T=0;T<=i;T++){let E=T/i*Math.PI*2,R=Math.sin(E),_=-Math.cos(E);c.x=_*v.x+R*S.x,c.y=_*v.y+R*S.y,c.z=_*v.z+R*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=i;v++){let S=(i+1)*(M-1)+(v-1),T=(i+1)*M+(v-1),E=(i+1)*M+v,R=(i+1)*(M-1)+v;m.push(S,T,R),m.push(T,E,R)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=i;v++)l.x=M/t,l.y=v/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new fp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Hi=class extends jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends Hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Er=class extends jt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new me(16777215),this.specular=new me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Is=class extends jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oo=class extends jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function dp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function pp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function qu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Xh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Qn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ci,endingEnd:Ci}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ii:r=e,a=2*t-n;break;case lr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ii:o=e,c=2*n-t;break;case lr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+y*o[l+S]+M*o[c+S]+v*o[u+S];return r}},Ar=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},zo=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xo(t,this.TimeBufferType),this.values=xo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xo(e.times,Array),values:xo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ar(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Di:t=this.InterpolantFactoryMethodDiscrete;break;case Ui:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Di;case this.InterpolantFactoryMethodLinear:return Ui;case this.InterpolantFactoryMethodSmooth:return _o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&dp(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_o,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Ui;var ei=class extends sn{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Di;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Rr.prototype.ValueTypeName="color";var Fn=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Fn.prototype.ValueTypeName="number";var ko=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)bt.slerpFlat(r,0,o,l-a,o,l,c);return r}},On=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};On.prototype.ValueTypeName="quaternion";On.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends sn{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Di;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends sn{constructor(e,t,n,i){super(e,t,n,i)}};Bn.prototype.ValueTypeName="vector";var Vi=class{constructor(e="",t=-1,n=[],i=Oa){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=An(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(gp(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(sn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=pp(c);c=qu(c,1,h),l=qu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Fn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];Xh(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){let M=d[m];g.push(M.time),p.push(M.morphTarget===x?1:0)}i.push(new Fn(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Bn,f+".position",d,"pos",i),n(On,f+".quaternion",d,"rot",i),n(Bn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fn;case"vector":case"vector2":case"vector3":case"vector4":return Bn;case"color":return Rr;case"quaternion":return On;case"bool":case"boolean":return ei;case"string":return ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function gp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mp(s.type);if(s.times===void 0){let t=[],n=[];Xh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Un={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ho=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qh=new Ho,zn=class{constructor(e){this.manager=e!==void 0?e:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={},Bc=class extends Error{constructor(e,t){super(e),this.response=t}},Ps=class extends zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Un.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:i});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Zn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:M,value:v})=>{if(M)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let T=0,E=h.length;T<E;T++){let R=h[T];R.onProgress&&R.onProgress(S)}p.enqueue(v),y()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Bc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Un.add(`file:${e}`,l);let h=Zn[e];delete Zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Zn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Zn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xs=new WeakMap,Vo=class extends zn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Un.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=xs.get(o);u===void 0&&(u=[],xs.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ms("img");function c(){h(),t&&t(this);let u=xs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}xs.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Un.remove(`image:${e}`);let d=xs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}xs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Un.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Kt=class extends zn{constructor(e){super(e)}load(e,t,n,i){let r=new Nt,o=new Vo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Gi=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wi=class extends Gi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lc=new pe,Yu=new P,Ku=new P,Cr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yu),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zc=class extends Cr{constructor(){super(new ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ni*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ir=class extends Gi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zu=new pe,sr=new P,Dc=new P,kc=class extends Cr{constructor(){super(new ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(sr),Dc.copy(n.position),Dc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dc),n.updateMatrixWorld(),i.makeTranslation(-sr.x,-sr.y,-sr.z),Zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu,n.coordinateSystem,n.reversedDepth)}},Pr=class extends Gi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cn=class extends mr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hc=class extends Cr{constructor(){super(new Cn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ni=class extends Gi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ii=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Uc=new WeakMap,Lr=class extends zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Un.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Uc.has(o)===!0)i&&i(Uc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Un.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Uc.set(c,l),Un.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Un.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Go=class extends ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){bt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;bt.multiplyQuaternionsFlat(e,o,e,t,e,n),bt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},al="\\[\\]\\.:\\/",xp=new RegExp("["+al+"]","g"),cl="[^"+al+"]",_p="[^"+al.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",cl),yp=/(WCOD+)?/.source.replace("WCOD",_p),Mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),Sp=new RegExp("^"+vp+yp+Mp+bp+"$"),wp=["material","materials","bones","map"],Vc=class{constructor(e,t,n){let i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(e){let t=Sp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Vc;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xo=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Ci,endingEnd:Ci};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Rh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Ih:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Oa:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Ch;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Ah){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ii,i.endingEnd=Ii):(e?i.endingStart=this.zeroSlopeAtStart?Ii:Ci:i.endingStart=lr,t?i.endingEnd=this.zeroSlopeAtEnd?Ii:Ci:i.endingEnd=lr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Tp=new Float32Array(1),Dr=class extends Nn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new Wo(ct.create(n,f,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ar(new Float32Array(2),new Float32Array(2),1,Tp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Vi.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Oa),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Xo(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Vi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function ll(s,e,t,n){let i=Ep(n);switch(t){case jc:return s*e;case Os:return s*e/i.components*i.byteLength;case oa:return s*e/i.components*i.byteLength;case el:return s*e*2/i.components*i.byteLength;case aa:return s*e*2/i.components*i.byteLength;case Qc:return s*e*3/i.components*i.byteLength;case Vt:return s*e*4/i.components*i.byteLength;case ca:return s*e*4/i.components*i.byteLength;case Nr:case Fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ua:case fa:return Math.max(s,16)*Math.max(e,8)/4;case la:case ha:return Math.max(s,8)*Math.max(e,8)/2;case da:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case _a:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case va:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ba:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ia:case Pa:case La:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Da:case Ua:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Na:case Fa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ep(s){switch(s){case Pn:case Kc:return{byteLength:1,components:1};case Ds:case Zc:case Us:return{byteLength:2,components:1};case sa:case ra:return{byteLength:2,components:4};case _n:case ia:case vn:return{byteLength:4,components:1};case Jc:case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Rp(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,Qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,R0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,e1=`#define TOON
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
}`,t1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Cp,alphahash_pars_fragment:Ip,alphamap_fragment:Pp,alphamap_pars_fragment:Lp,alphatest_fragment:Dp,alphatest_pars_fragment:Up,aomap_fragment:Np,aomap_pars_fragment:Fp,batching_pars_vertex:Op,batching_vertex:Bp,begin_vertex:zp,beginnormal_vertex:kp,bsdfs:Hp,iridescence_fragment:Vp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:qp,clipping_planes_vertex:Yp,color_fragment:Kp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:$p,common:jp,cube_uv_reflection_fragment:Qp,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:o0,envmap_fragment:a0,envmap_common_pars_fragment:c0,envmap_pars_fragment:l0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:M0,envmap_vertex:h0,fog_vertex:f0,fog_pars_vertex:d0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:x0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:v0,lights_pars_begin:y0,lights_toon_fragment:b0,lights_toon_pars_fragment:S0,lights_phong_fragment:w0,lights_phong_pars_fragment:T0,lights_physical_fragment:E0,lights_physical_pars_fragment:A0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:I0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:U0,map_fragment:N0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:k0,morphinstance_vertex:H0,morphcolor_vertex:V0,morphnormal_vertex:G0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:K0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:om,dithering_pars_fragment:am,roughnessmap_fragment:cm,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:hm,shadowmap_vertex:fm,shadowmask_pars_fragment:dm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:xm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:bm,transmission_pars_fragment:Sm,uv_pars_fragment:wm,uv_pars_vertex:Tm,uv_vertex:Em,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Im,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:Dm,depth_vert:Um,depth_frag:Nm,distanceRGBA_vert:Fm,distanceRGBA_frag:Om,equirect_vert:Bm,equirect_frag:zm,linedashed_vert:km,linedashed_frag:Hm,meshbasic_vert:Vm,meshbasic_frag:Gm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Km,meshnormal_frag:Zm,meshphong_vert:Jm,meshphong_frag:$m,meshphysical_vert:jm,meshphysical_frag:Qm,meshtoon_vert:e1,meshtoon_frag:t1,points_vert:n1,points_frag:i1,shadow_vert:s1,shadow_frag:r1,sprite_vert:o1,sprite_frag:a1},ae={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Hn={basic:{uniforms:Zt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Zt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new me(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Zt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Zt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Zt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new me(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Zt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Zt([ae.points,ae.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Zt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Zt([ae.common,ae.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Zt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Zt([ae.sprite,ae.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Zt([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Zt([ae.lights,ae.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Hn.physical={uniforms:Zt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var za={r:0,b:0,g:0},Ji=new mn,c1=new pe;function l1(s,e,t,n,i,r,o){let a=new me(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,S=m(M);S===null?p(a,c):S&&S.isColor&&(p(S,1),v=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===Ur)?(h===void 0&&(h=new je(new kt(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Zi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ji.copy(v.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(Ji)),h.material.toneMapped=Ke.getTransfer(S.colorSpace)!==st,(u!==S||d!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new je(new Qt(2,2),new Ve({name:"BackgroundMaterial",uniforms:Zi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(S.colorSpace)!==st,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(za,rl(s)),n.buffers.color.setClear(za.r,za.g,za.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:g,dispose:y}}function u1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,C,D,B,k){let X=!1,N=u(B,D,C);r!==N&&(r=N,l(r.object)),X=f(b,B,D,k),X&&m(b,B,D,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(b,C,D,B),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,D){let B=D.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let X=k[C.id];X===void 0&&(X={},k[C.id]=X);let N=X[B];return N===void 0&&(N=d(c()),X[B]=N),N}function d(b){let C=[],D=[],B=[];for(let k=0;k<t;k++)C[k]=0,D[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,C,D,B){let k=r.attributes,X=C.attributes,N=0,J=D.getAttributes();for(let H in J)if(J[H].location>=0){let se=k[H],fe=X[H];if(fe===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),se===void 0||se.attribute!==fe||fe&&se.data!==fe.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function m(b,C,D,B){let k={},X=C.attributes,N=0,J=D.getAttributes();for(let H in J)if(J[H].location>=0){let se=X[H];se===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let fe={};fe.attribute=se,se&&se.data&&(fe.data=se.data),k[H]=fe,N++}r.attributes=k,r.attributesNum=N,r.index=B}function x(){let b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){let D=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;D[b]=1,B[b]===0&&(s.enableVertexAttribArray(b),B[b]=1),k[b]!==C&&(s.vertexAttribDivisor(b,C),k[b]=C)}function y(){let b=r.newAttributes,C=r.enabledAttributes;for(let D=0,B=C.length;D<B;D++)C[D]!==b[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function M(b,C,D,B,k,X,N){N===!0?s.vertexAttribIPointer(b,C,D,k,X):s.vertexAttribPointer(b,C,D,B,k,X)}function v(b,C,D,B){x();let k=B.attributes,X=D.getAttributes(),N=C.defaultAttributeValues;for(let J in X){let H=X[J];if(H.location>=0){let ee=k[J];if(ee===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let se=ee.normalized,fe=ee.itemSize,Fe=e.get(ee);if(Fe===void 0)continue;let oe=Fe.buffer,Re=Fe.type,ye=Fe.bytesPerElement,W=Re===s.INT||Re===s.UNSIGNED_INT||ee.gpuType===ia;if(ee.isInterleavedBufferAttribute){let K=ee.data,le=K.stride,Ie=ee.offset;if(K.isInstancedInterleavedBuffer){for(let xe=0;xe<H.locationSize;xe++)p(H.location+xe,K.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xe=0;xe<H.locationSize;xe++)g(H.location+xe);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let xe=0;xe<H.locationSize;xe++)M(H.location+xe,fe/H.locationSize,Re,se,le*ye,(Ie+fe/H.locationSize*xe)*ye,W)}else{if(ee.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,ee.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let K=0;K<H.locationSize;K++)g(H.location+K);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let K=0;K<H.locationSize;K++)M(H.location+K,fe/H.locationSize,Re,se,fe*ye,fe/H.locationSize*K*ye,W)}}else if(N!==void 0){let se=N[J];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(H.location,se);break;case 3:s.vertexAttrib3fv(H.location,se);break;case 4:s.vertexAttrib4fv(H.location,se);break;default:s.vertexAttrib1fv(H.location,se)}}}}y()}function S(){R();for(let b in n){let C=n[b];for(let D in C){let B=C[D];for(let k in B)h(B[k].object),delete B[k];delete C[D]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let D in C){let B=C[D];for(let k in B)h(B[k].object),delete B[k];delete C[D]}delete n[b.id]}function E(b){for(let C in n){let D=n[C];if(D[b.id]===void 0)continue;let B=D[b.id];for(let k in B)h(B[k].object),delete B[k];delete D[b.id]}}function R(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function h1(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function f1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Vt&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Pn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vn&&!R)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:S,maxSamples:T}}function d1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,M=y*4,v=p.clippingState||null;c.value=v,v=h(m,d,M,f);for(let S=0;S!==M;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function p1(s){let e=new WeakMap;function t(o,a){return a===ea?o.mapping=qi:a===ta&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ea||a===ta)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Eo(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ks=4,Yh=[.125,.215,.35,.446,.526,.582],Qi=20,ul=new Cn,Kh=new me,hl=null,fl=0,dl=0,pl=!1,ji=(1+Math.sqrt(5))/2,zs=1/ji,Zh=[new P(-ji,zs,0),new P(ji,zs,0),new P(-zs,0,ji),new P(zs,0,ji),new P(0,ji,-zs),new P(0,ji,zs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],m1=new P,Va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=m1}=r;hl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hl,fl,dl),this._renderer.xr.enabled=pl,e.scissorTest=!1,ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:Us,format:Vt,colorSpace:zt,depthBuffer:!1},i=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g1(r)),this._blurMaterial=x1(r,e,t)}return i}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,ul)}_sceneToCubeUV(e,t,n,i,r){let c=new ft(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Kh),u.toneMapping=ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ot({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1}),g=new je(new kt,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(Kh),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let S=this._cubeSize;ka(i,v*S,M>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qi||e.mapping===Yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ka(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ul)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zh[(i-r-1)%Zh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Qi;g>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qi}`);let p=[],y=0;for(let E=0;E<Qi;++E){let R=E/x,_=Math.exp(-R*R/2);p.push(_),E===0?y+=_:E<g&&(y+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let v=this._sizeLods[i],S=3*v*(i>M-ks?i-M+ks:0),T=4*(this._cubeSize-v);ka(t,S,T,3*v,2*v),c.setRenderTarget(t),c.render(u,ul)}};function g1(s){let e=[],t=[],n=[],i=s,r=s-ks+1+Yh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-ks?c=Yh[o-s+ks-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,R=T>2?0:-1,_=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(_,x*m*T),M.set(d,g*m*T);let b=[T,T,T,T,T,T];v.set(b,p*m*T)}let S=new rt;S.setAttribute("position",new Je(y,x)),S.setAttribute("uv",new Je(M,g)),S.setAttribute("faceIndex",new Je(v,p)),e.push(S),i>ks&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jh(s,e,t){let n=new qt(s,e,t);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ka(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function x1(s,e,t){let n=new Float32Array(Qi),i=new P(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function $h(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function jh(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function _1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ea||c===ta,h=c===qi||c===Yi;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Va(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Va(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function v1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&bs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function y1(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let M=0,v=y.length;M<v;M+=3){let S=y[M+0],T=y[M+1],E=y[M+2];d.push(S,T,T,E,E,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let S=M+0,T=M+1,E=M+2;d.push(S,T,T,E,E,S)}}else return;let g=new(sl(d)?pr:dr)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function M1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function b1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function S1(s,e,t){let n=new WeakMap,i=new Ze;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*S*4*u),E=new Fi(T,v,S,u);E.type=vn,E.needsUpdate=!0;let R=M*4;for(let b=0;b<u;b++){let C=g[b],D=p[b],B=y[b],k=v*S*4*b;for(let X=0;X<C.count;X++){let N=X*R;f===!0&&(i.fromBufferAttribute(C,X),T[k+N+0]=i.x,T[k+N+1]=i.y,T[k+N+2]=i.z,T[k+N+3]=0),m===!0&&(i.fromBufferAttribute(D,X),T[k+N+4]=i.x,T[k+N+5]=i.y,T[k+N+6]=i.z,T[k+N+7]=0),x===!0&&(i.fromBufferAttribute(B,X),T[k+N+8]=i.x,T[k+N+9]=i.y,T[k+N+10]=i.z,T[k+N+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new he(v,S)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function w1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var _f=new Nt,Qh=new jn(1,1),vf=new Fi,yf=new wo,Mf=new gr,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function Vs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ef[i];if(r===void 0&&(r=new Float32Array(i),ef[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Pt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Lt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Wa(s,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function T1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function E1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2fv(this.addr,e),Lt(t,e)}}function A1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;s.uniform3fv(this.addr,e),Lt(t,e)}}function R1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4fv(this.addr,e),Lt(t,e)}}function C1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;rf.set(n),s.uniformMatrix2fv(this.addr,!1,rf),Lt(t,n)}}function I1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;sf.set(n),s.uniformMatrix3fv(this.addr,!1,sf),Lt(t,n)}}function P1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;nf.set(n),s.uniformMatrix4fv(this.addr,!1,nf),Lt(t,n)}}function L1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function D1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2iv(this.addr,e),Lt(t,e)}}function U1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;s.uniform3iv(this.addr,e),Lt(t,e)}}function N1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4iv(this.addr,e),Lt(t,e)}}function F1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function O1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2uiv(this.addr,e),Lt(t,e)}}function B1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;s.uniform3uiv(this.addr,e),Lt(t,e)}}function z1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4uiv(this.addr,e),Lt(t,e)}}function k1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Qh.compareFunction=kr,r=Qh):r=_f,t.setTexture2D(e||r,i)}function H1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yf,i)}function V1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mf,i)}function G1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vf,i)}function W1(s){switch(s){case 5126:return T1;case 35664:return E1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return G1}}function X1(s,e){s.uniform1fv(this.addr,e)}function q1(s,e){let t=Vs(e,this.size,2);s.uniform2fv(this.addr,t)}function Y1(s,e){let t=Vs(e,this.size,3);s.uniform3fv(this.addr,t)}function K1(s,e){let t=Vs(e,this.size,4);s.uniform4fv(this.addr,t)}function Z1(s,e){let t=Vs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function J1(s,e){let t=Vs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function $1(s,e){let t=Vs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function j1(s,e){s.uniform1iv(this.addr,e)}function Q1(s,e){s.uniform2iv(this.addr,e)}function e2(s,e){s.uniform3iv(this.addr,e)}function t2(s,e){s.uniform4iv(this.addr,e)}function n2(s,e){s.uniform1uiv(this.addr,e)}function i2(s,e){s.uniform2uiv(this.addr,e)}function s2(s,e){s.uniform3uiv(this.addr,e)}function r2(s,e){s.uniform4uiv(this.addr,e)}function o2(s,e,t){let n=this.cache,i=e.length,r=Wa(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||_f,r[o])}function a2(s,e,t){let n=this.cache,i=e.length,r=Wa(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||yf,r[o])}function c2(s,e,t){let n=this.cache,i=e.length,r=Wa(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Mf,r[o])}function l2(s,e,t){let n=this.cache,i=e.length,r=Wa(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vf,r[o])}function u2(s){switch(s){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return K1;case 35674:return Z1;case 35675:return J1;case 35676:return $1;case 5124:case 35670:return j1;case 35667:case 35671:return Q1;case 35668:case 35672:return e2;case 35669:case 35673:return t2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return l2}}var gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W1(t.type)}},xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u2(t.type)}},_l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},ml=/(\w+)(\])?(\[|\.)?/g;function of(s,e){s.seq.push(e),s.map[e.id]=e}function h2(s,e,t){let n=s.name,i=n.length;for(ml.lastIndex=0;;){let r=ml.exec(n),o=ml.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){of(t,l===void 0?new gl(a,s,e):new xl(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new _l(a),of(t,u)),t=u}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);h2(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function af(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var f2=37297,d2=0;function p2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var cf=new ze;function m2(s){Ke._getMatrix(cf,Ke.workingColorSpace,s);let e=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case ur:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function lf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+p2(s.getShaderSource(e),a)}else return r}function g2(s,e){let t=m2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x2(s,e){let t;switch(e){case vh:t="Linear";break;case yh:t="Reinhard";break;case Mh:t="Cineon";break;case bh:t="ACESFilmic";break;case wh:t="AgX";break;case Th:t="Neutral";break;case Sh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new P;function _2(){Ke.getLuminanceCoefficients(Ha);let s=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function y2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Hr(s){return s!==""}function uf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b2=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(s){return s.replace(b2,w2)}var S2=new Map;function w2(s,e){let t=We[e];if(t===void 0){let n=S2.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vl(t)}var T2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(s){return s.replace(T2,E2)}function E2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function df(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function A2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function R2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qi:case Yi:e="ENVMAP_TYPE_CUBE";break;case Ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Yi&&(e="ENVMAP_MODE_REFRACTION"),e}function I2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Qo:e="ENVMAP_BLENDING_MULTIPLY";break;case xh:e="ENVMAP_BLENDING_MIX";break;case _h:e="ENVMAP_BLENDING_ADD";break}return e}function P2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L2(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=A2(t),l=R2(t),h=C2(t),u=I2(t),d=P2(t),f=v2(t),m=y2(r),x=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(g=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?We.tonemapping_pars_fragment:"",t.toneMapping!==ri?x2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,g2("linearToOutputTexel",t.outputColorSpace),_2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=vl(o),o=uf(o,t),o=hf(o,t),a=vl(a),a=uf(a,t),a=hf(a,t),o=ff(o),a=ff(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+g+o,v=y+p+a,S=af(i,i.VERTEX_SHADER,M),T=af(i,i.FRAGMENT_SHADER,v);i.attachShader(x,S),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(S)||"",k=i.getShaderInfoLog(T)||"",X=D.trim(),N=B.trim(),J=k.trim(),H=!0,ee=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,T);else{let se=lf(i,S,"vertex"),fe=lf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+se+`
`+fe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(N===""||J==="")&&(ee=!1);ee&&(C.diagnostics={runnable:H,programLog:X,vertexShader:{log:N,prefix:g},fragmentShader:{log:J,prefix:p}})}i.deleteShader(S),i.deleteShader(T),R=new Hs(i,x),_=M2(i,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,f2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var D2=0,yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ml(e),t.set(e,n)),n}},Ml=class{constructor(e){this.id=D2++,this.code=e,this.usedTimes=0}};function U2(s,e,t,n,i,r,o){let a=new fr,c=new yl,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,C,D,B){let k=D.fog,X=B.geometry,N=_.isMeshStandardMaterial?D.environment:null,J=(_.isMeshStandardMaterial?t:e).get(_.envMap||N),H=J&&J.mapping===Ur?J.image.height:null,ee=m[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=se!==void 0?se.length:0,Fe=0;X.morphAttributes.position!==void 0&&(Fe=1),X.morphAttributes.normal!==void 0&&(Fe=2),X.morphAttributes.color!==void 0&&(Fe=3);let oe,Re,ye,W;if(ee){let nt=Hn[ee];oe=nt.vertexShader,Re=nt.fragmentShader}else oe=_.vertexShader,Re=_.fragmentShader,c.update(_),ye=c.getVertexShaderID(_),W=c.getFragmentShaderID(_);let K=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),Ie=B.isInstancedMesh===!0,xe=B.isBatchedMesh===!0,ke=!!_.map,Et=!!_.matcap,L=!!J,mt=!!_.aoMap,Be=!!_.lightMap,Ue=!!_.bumpMap,be=!!_.normalMap,gt=!!_.displacementMap,Se=!!_.emissiveMap,Ge=!!_.metalnessMap,Dt=!!_.roughnessMap,wt=_.anisotropy>0,I=_.clearcoat>0,w=_.dispersion>0,z=_.iridescence>0,Y=_.sheen>0,$=_.transmission>0,q=wt&&!!_.anisotropyMap,Ae=I&&!!_.clearcoatMap,ie=I&&!!_.clearcoatNormalMap,we=I&&!!_.clearcoatRoughnessMap,Te=z&&!!_.iridescenceMap,te=z&&!!_.iridescenceThicknessMap,de=Y&&!!_.sheenColorMap,De=Y&&!!_.sheenRoughnessMap,Ee=!!_.specularMap,ce=!!_.specularColorMap,He=!!_.specularIntensityMap,U=$&&!!_.transmissionMap,ne=$&&!!_.thicknessMap,re=!!_.gradientMap,_e=!!_.alphaMap,j=_.alphaTest>0,Z=!!_.alphaHash,Me=!!_.extensions,Oe=ri;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Oe=s.toneMapping);let ht={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:Re,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:xe,batchingColor:xe&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:zt,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:Et,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:H,aoMap:mt,lightMap:Be,bumpMap:Ue,normalMap:be,displacementMap:d&&gt,emissiveMap:Se,normalMapObjectSpace:be&&_.normalMapType===Dh,normalMapTangentSpace:be&&_.normalMapType===Ba,metalnessMap:Ge,roughnessMap:Dt,anisotropy:wt,anisotropyMap:q,clearcoat:I,clearcoatMap:Ae,clearcoatNormalMap:ie,clearcoatRoughnessMap:we,dispersion:w,iridescence:z,iridescenceMap:Te,iridescenceThicknessMap:te,sheen:Y,sheenColorMap:de,sheenRoughnessMap:De,specularMap:Ee,specularColorMap:ce,specularIntensityMap:He,transmission:$,transmissionMap:U,thicknessMap:ne,gradientMap:re,opaque:_.transparent===!1&&_.blending===Pi&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:j,alphaHash:Z,combine:_.combine,mapUv:ke&&x(_.map.channel),aoMapUv:mt&&x(_.aoMap.channel),lightMapUv:Be&&x(_.lightMap.channel),bumpMapUv:Ue&&x(_.bumpMap.channel),normalMapUv:be&&x(_.normalMap.channel),displacementMapUv:gt&&x(_.displacementMap.channel),emissiveMapUv:Se&&x(_.emissiveMap.channel),metalnessMapUv:Ge&&x(_.metalnessMap.channel),roughnessMapUv:Dt&&x(_.roughnessMap.channel),anisotropyMapUv:q&&x(_.anisotropyMap.channel),clearcoatMapUv:Ae&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(_.sheenRoughnessMap.channel),specularMapUv:Ee&&x(_.specularMap.channel),specularColorMapUv:ce&&x(_.specularColorMap.channel),specularIntensityMapUv:He&&x(_.specularIntensityMap.channel),transmissionMapUv:U&&x(_.transmissionMap.channel),thicknessMapUv:ne&&x(_.thicknessMap.channel),alphaMapUv:_e&&x(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(be||wt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(ke||_e),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Fe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&Ke.getTransfer(_.map.colorSpace)===st,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(_.emissiveMap.colorSpace)===st,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vt,flipSided:_.side===It,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Me&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&_.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function p(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(y(b,_),M(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function y(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let b=m[_.type],C;if(b){let D=Hn[b];C=Wh.clone(D.uniforms)}else C=_.uniforms;return C}function S(_,b){let C;for(let D=0,B=h.length;D<B;D++){let k=h[D];if(k.cacheKey===b){C=k,++C.usedTimes;break}}return C===void 0&&(C=new L2(s,b,_,r),h.push(C)),C}function T(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function E(_){c.remove(_)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:R}}function N2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function F2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function pf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function mf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||F2),n.length>1&&n.sort(d||pf),i.length>1&&i.sort(d||pf)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function O2(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new mf,s.set(n,[o])):i>=r.length?(o=new mf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function B2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new me};break;case"SpotLight":t={position:new P,direction:new P,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function z2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var k2=0;function H2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function V2(s){let e=new B2,t=z2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new pe,o=new pe;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,M=0,v=0,S=0,T=0,E=0;l.sort(H2);for(let _=0,b=l.length;_<b;_++){let C=l[_],D=C.color,B=C.intensity,k=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*B,u+=D.g*B,d+=D.b*B;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],B);E++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=N,f++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(D).multiplyScalar(B),N.distance=k,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[x]=N;let J=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,J.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=J.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=X,v++}x++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(D).multiplyScalar(B),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=N,g++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let J=C.shadow,H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=N,m++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(B),N.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=E,n.version=k2++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let M=l[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function gf(s){let e=new V2(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function G2(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new gf(s),e.set(i,[a])):r>=o.length?(a=new gf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var W2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X2=`uniform sampler2D shadow_pass;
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
}`;function q2(s,e,t){let n=new xi,i=new he,r=new he,o=new Ze,a=new Is({depthPacking:Lh}),c=new Oo,l={},h=t.maxTextureSize,u={[Rn]:It,[It]:Rn,[vt]:vt},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:W2,fragmentShader:X2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let p=this.type;this.render=function(T,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let _=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(si),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=p!==kn&&this.type===kn,k=p===kn&&this.type!==kn;for(let X=0,N=T.length;X<N;X++){let J=T[X],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ee=H.getFrameExtents();if(i.multiply(ee),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||B===!0||k===!0){let fe=this.type!==kn?{minFilter:Bt,magFilter:Bt}:{};H.map!==null&&H.map.dispose(),H.map=new qt(i.x,i.y,fe),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let se=H.getViewportCount();for(let fe=0;fe<se;fe++){let Fe=H.getViewport(fe);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),D.viewport(o),H.updateMatrices(J,fe),n=H.getFrustum(),v(E,R,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===kn&&y(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(_,b,C)};function y(T,E){let R=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qt(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,R,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,R,f,x,null)}function M(T,E,R,_){let b=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=b.uuid,B=E.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let X=k[B];X===void 0&&(X=b.clone(),k[B]=X,E.addEventListener("dispose",S)),b=X}if(b.visible=E.visible,b.wireframe=E.wireframe,_===kn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=R}return b}function v(T,E,R,_,b){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===kn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let B=e.update(T),k=T.material;if(Array.isArray(k)){let X=B.groups;for(let N=0,J=X.length;N<J;N++){let H=X[N],ee=k[H.materialIndex];if(ee&&ee.visible){let se=M(T,ee,_,b);T.onBeforeShadow(s,T,E,R,B,se,H),s.renderBufferDirect(R,null,B,se,T,H),T.onAfterShadow(s,T,E,R,B,se,H)}}}else if(k.visible){let X=M(T,k,_,b);T.onBeforeShadow(s,T,E,R,B,X,null),s.renderBufferDirect(R,null,B,X,T,null),T.onAfterShadow(s,T,E,R,B,X,null)}}let D=T.children;for(let B=0,k=D.length;B<k;B++)v(D[B],E,R,_,b)}function S(T){T.target.removeEventListener("dispose",S);for(let R in l){let _=l[R],b=T.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var Y2={[qo]:Yo,[Ko]:$o,[Zo]:jo,[Li]:Jo,[Yo]:qo,[$o]:Ko,[jo]:Zo,[Jo]:Li};function K2(s,e){function t(){let U=!1,ne=new Ze,re=null,_e=new Ze(0,0,0,0);return{setMask:function(j){re!==j&&!U&&(s.colorMask(j,j,j,j),re=j)},setLocked:function(j){U=j},setClear:function(j,Z,Me,Oe,ht){ht===!0&&(j*=Oe,Z*=Oe,Me*=Oe),ne.set(j,Z,Me,Oe),_e.equals(ne)===!1&&(s.clearColor(j,Z,Me,Oe),_e.copy(ne))},reset:function(){U=!1,re=null,_e.set(-1,0,0,0)}}}function n(){let U=!1,ne=!1,re=null,_e=null,j=null;return{setReversed:function(Z){if(ne!==Z){let Me=e.get("EXT_clip_control");Z?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ne=Z;let Oe=j;j=null,this.setClear(Oe)}},getReversed:function(){return ne},setTest:function(Z){Z?K(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(Z){re!==Z&&!U&&(s.depthMask(Z),re=Z)},setFunc:function(Z){if(ne&&(Z=Y2[Z]),_e!==Z){switch(Z){case qo:s.depthFunc(s.NEVER);break;case Yo:s.depthFunc(s.ALWAYS);break;case Ko:s.depthFunc(s.LESS);break;case Li:s.depthFunc(s.LEQUAL);break;case Zo:s.depthFunc(s.EQUAL);break;case Jo:s.depthFunc(s.GEQUAL);break;case $o:s.depthFunc(s.GREATER);break;case jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=Z}},setLocked:function(Z){U=Z},setClear:function(Z){j!==Z&&(ne&&(Z=1-Z),s.clearDepth(Z),j=Z)},reset:function(){U=!1,re=null,_e=null,j=null,ne=!1}}}function i(){let U=!1,ne=null,re=null,_e=null,j=null,Z=null,Me=null,Oe=null,ht=null;return{setTest:function(nt){U||(nt?K(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(nt){ne!==nt&&!U&&(s.stencilMask(nt),ne=nt)},setFunc:function(nt,Gn,Dn){(re!==nt||_e!==Gn||j!==Dn)&&(s.stencilFunc(nt,Gn,Dn),re=nt,_e=Gn,j=Dn)},setOp:function(nt,Gn,Dn){(Z!==nt||Me!==Gn||Oe!==Dn)&&(s.stencilOp(nt,Gn,Dn),Z=nt,Me=Gn,Oe=Dn)},setLocked:function(nt){U=nt},setClear:function(nt){ht!==nt&&(s.clearStencil(nt),ht=nt)},reset:function(){U=!1,ne=null,re=null,_e=null,j=null,Z=null,Me=null,Oe=null,ht=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,M=null,v=null,S=null,T=null,E=new me(0,0,0),R=0,_=!1,b=null,C=null,D=null,B=null,k=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,J=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=J>=2);let ee=null,se={},fe=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),oe=new Ze().fromArray(fe),Re=new Ze().fromArray(Fe);function ye(U,ne,re,_e){let j=new Uint8Array(4),Z=s.createTexture();s.bindTexture(U,Z),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Me=0;Me<re;Me++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,j):s.texImage2D(ne+Me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,j);return Z}let W={};W[s.TEXTURE_2D]=ye(s.TEXTURE_2D,s.TEXTURE_2D,1),W[s.TEXTURE_CUBE_MAP]=ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[s.TEXTURE_2D_ARRAY]=ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),W[s.TEXTURE_3D]=ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(Li),Ue(!1),be(Gc),K(s.CULL_FACE),mt(si);function K(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function le(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ie(U,ne){return u[U]!==ne?(s.bindFramebuffer(U,ne),u[U]=ne,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ne),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ne),!0):!1}function xe(U,ne){let re=f,_e=!1;if(U){re=d.get(ne),re===void 0&&(re=[],d.set(ne,re));let j=U.textures;if(re.length!==j.length||re[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,Me=j.length;Z<Me;Z++)re[Z]=s.COLOR_ATTACHMENT0+Z;re.length=j.length,_e=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,_e=!0);_e&&s.drawBuffers(re)}function ke(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let Et={[gi]:s.FUNC_ADD,[eh]:s.FUNC_SUBTRACT,[th]:s.FUNC_REVERSE_SUBTRACT};Et[nh]=s.MIN,Et[ih]=s.MAX;let L={[sh]:s.ZERO,[rh]:s.ONE,[oh]:s.SRC_COLOR,[vo]:s.SRC_ALPHA,[fh]:s.SRC_ALPHA_SATURATE,[uh]:s.DST_COLOR,[ch]:s.DST_ALPHA,[ah]:s.ONE_MINUS_SRC_COLOR,[yo]:s.ONE_MINUS_SRC_ALPHA,[hh]:s.ONE_MINUS_DST_COLOR,[lh]:s.ONE_MINUS_DST_ALPHA,[dh]:s.CONSTANT_COLOR,[ph]:s.ONE_MINUS_CONSTANT_COLOR,[mh]:s.CONSTANT_ALPHA,[gh]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(U,ne,re,_e,j,Z,Me,Oe,ht,nt){if(U===si){x===!0&&(le(s.BLEND),x=!1);return}if(x===!1&&(K(s.BLEND),x=!0),U!==Qu){if(U!==g||nt!==_){if((p!==gi||v!==gi)&&(s.blendEquation(s.FUNC_ADD),p=gi,v=gi),nt)switch(U){case Pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xi:s.blendFunc(s.ONE,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,M=null,S=null,T=null,E.set(0,0,0),R=0,g=U,_=nt}return}j=j||ne,Z=Z||re,Me=Me||_e,(ne!==p||j!==v)&&(s.blendEquationSeparate(Et[ne],Et[j]),p=ne,v=j),(re!==y||_e!==M||Z!==S||Me!==T)&&(s.blendFuncSeparate(L[re],L[_e],L[Z],L[Me]),y=re,M=_e,S=Z,T=Me),(Oe.equals(E)===!1||ht!==R)&&(s.blendColor(Oe.r,Oe.g,Oe.b,ht),E.copy(Oe),R=ht),g=U,_=!1}function Be(U,ne){U.side===vt?le(s.CULL_FACE):K(s.CULL_FACE);let re=U.side===It;ne&&(re=!re),Ue(re),U.blending===Pi&&U.transparent===!1?mt(si):mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let _e=U.stencilWrite;a.setTest(_e),_e&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(U){b!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),b=U)}function be(U){U!==Ju?(K(s.CULL_FACE),U!==C&&(U===Gc?s.cullFace(s.BACK):U===$u?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),C=U}function gt(U){U!==D&&(N&&s.lineWidth(U),D=U)}function Se(U,ne,re){U?(K(s.POLYGON_OFFSET_FILL),(B!==ne||k!==re)&&(s.polygonOffset(ne,re),B=ne,k=re)):le(s.POLYGON_OFFSET_FILL)}function Ge(U){U?K(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function Dt(U){U===void 0&&(U=s.TEXTURE0+X-1),ee!==U&&(s.activeTexture(U),ee=U)}function wt(U,ne,re){re===void 0&&(ee===null?re=s.TEXTURE0+X-1:re=ee);let _e=se[re];_e===void 0&&(_e={type:void 0,texture:void 0},se[re]=_e),(_e.type!==U||_e.texture!==ne)&&(ee!==re&&(s.activeTexture(re),ee=re),s.bindTexture(U,ne||W[U]),_e.type=U,_e.texture=ne)}function I(){let U=se[ee];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(U){oe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function De(U){Re.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Re.copy(U))}function Ee(U,ne){let re=l.get(ne);re===void 0&&(re=new WeakMap,l.set(ne,re));let _e=re.get(U);_e===void 0&&(_e=s.getUniformBlockIndex(ne,U.name),re.set(U,_e))}function ce(U,ne){let _e=l.get(ne).get(U);c.get(ne)!==_e&&(s.uniformBlockBinding(ne,_e,U.__bindingPointIndex),c.set(ne,_e))}function He(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ee=null,se={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,M=null,v=null,S=null,T=null,E=new me(0,0,0),R=0,_=!1,b=null,C=null,D=null,B=null,k=null,oe.set(0,0,s.canvas.width,s.canvas.height),Re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:le,bindFramebuffer:Ie,drawBuffers:xe,useProgram:ke,setBlending:mt,setMaterial:Be,setFlipSided:Ue,setCullFace:be,setLineWidth:gt,setPolygonOffset:Se,setScissorTest:Ge,activeTexture:Dt,bindTexture:wt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:z,texImage2D:Te,texImage3D:te,updateUBOMapping:Ee,uniformBlockBinding:ce,texStorage2D:ie,texStorage3D:we,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:q,compressedTexSubImage3D:Ae,scissor:de,viewport:De,reset:He}}function Z2(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return f?new OffscreenCanvas(I,w):Ms("canvas")}function x(I,w,z){let Y=1,$=wt(I);if(($.width>z||$.height>z)&&(Y=z/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(Y*$.width),Ae=Math.floor(Y*$.height);u===void 0&&(u=m(q,Ae));let ie=w?m(q,Ae):u;return ie.width=q,ie.height=Ae,ie.getContext("2d").drawImage(I,0,0,q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+Ae+")."),ie}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,w,z,Y,$=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=w;if(w===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),w===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),w===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),w===s.RGBA){let Ae=$?ur:Ke.getTransfer(Y);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=Ae===st?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(I,w){let z;return I?w===null||w===_n||w===Ns?z=s.DEPTH24_STENCIL8:w===vn?z=s.DEPTH32F_STENCIL8:w===Ds&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_n||w===Ns?z=s.DEPTH_COMPONENT24:w===vn?z=s.DEPTH_COMPONENT32F:w===Ds&&(z=s.DEPTH_COMPONENT16),z}function S(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bt&&I.minFilter!==St?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function T(I){let w=I.target;w.removeEventListener("dispose",T),R(w),w.isVideoTexture&&h.delete(w)}function E(I){let w=I.target;w.removeEventListener("dispose",E),b(w)}function R(I){let w=n.get(I);if(w.__webglInit===void 0)return;let z=I.source,Y=d.get(z);if(Y){let $=Y[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&_(I),Object.keys(Y).length===0&&d.delete(z)}n.remove(I)}function _(I){let w=n.get(I);s.deleteTexture(w.__webglTexture);let z=I.source,Y=d.get(z);delete Y[w.__cacheKey],o.memory.textures--}function b(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let $=0;$<w.__webglFramebuffer[Y].length;$++)s.deleteFramebuffer(w.__webglFramebuffer[Y][$]);else s.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)s.deleteFramebuffer(w.__webglFramebuffer[Y]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=I.textures;for(let Y=0,$=z.length;Y<$;Y++){let q=n.get(z[Y]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(I)}let C=0;function D(){C=0}function B(){let I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function k(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function X(I,w){let z=n.get(I);if(I.isVideoTexture&&Ge(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(z,I,w);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}function N(I,w){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){W(z,I,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)}function J(I,w){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){W(z,I,w);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)}function H(I,w){let z=n.get(I);if(I.version>0&&z.__version!==I.version){K(z,I,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)}let ee={[pn]:s.REPEAT,[dn]:s.CLAMP_TO_EDGE,[vs]:s.MIRRORED_REPEAT},se={[Bt]:s.NEAREST,[na]:s.NEAREST_MIPMAP_NEAREST,[Ki]:s.NEAREST_MIPMAP_LINEAR,[St]:s.LINEAR,[Ls]:s.LINEAR_MIPMAP_NEAREST,[In]:s.LINEAR_MIPMAP_LINEAR},fe={[Uh]:s.NEVER,[kh]:s.ALWAYS,[Nh]:s.LESS,[kr]:s.LEQUAL,[Fh]:s.EQUAL,[zh]:s.GEQUAL,[Oh]:s.GREATER,[Bh]:s.NOTEQUAL};function Fe(I,w){if(w.type===vn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===St||w.magFilter===Ls||w.magFilter===Ki||w.magFilter===In||w.minFilter===St||w.minFilter===Ls||w.minFilter===Ki||w.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ee[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ee[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ee[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,se[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,se[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bt||w.minFilter!==Ki&&w.minFilter!==In||w.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function oe(I,w){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",T));let Y=w.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let q=k(w);if(q!==I.__cacheKey){$[q]===void 0&&($[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[q].usedTimes++;let Ae=$[I.__cacheKey];Ae!==void 0&&($[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&_(w)),I.__cacheKey=q,I.__webglTexture=$[q].texture}return z}function Re(I,w,z){return Math.floor(Math.floor(I/z)/w)}function ye(I,w,z,Y){let q=I.updateRanges;if(q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,z,Y,w.data);else{q.sort((te,de)=>te.start-de.start);let Ae=0;for(let te=1;te<q.length;te++){let de=q[Ae],De=q[te],Ee=de.start+de.count,ce=Re(De.start,w.width,4),He=Re(de.start,w.width,4);De.start<=Ee+1&&ce===He&&Re(De.start+De.count-1,w.width,4)===ce?de.count=Math.max(de.count,De.start+De.count-de.start):(++Ae,q[Ae]=De)}q.length=Ae+1;let ie=s.getParameter(s.UNPACK_ROW_LENGTH),we=s.getParameter(s.UNPACK_SKIP_PIXELS),Te=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let te=0,de=q.length;te<de;te++){let De=q[te],Ee=Math.floor(De.start/4),ce=Math.ceil(De.count/4),He=Ee%w.width,U=Math.floor(Ee/w.width),ne=ce,re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,He),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,He,U,ne,re,z,Y,w.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ie),s.pixelStorei(s.UNPACK_SKIP_PIXELS,we),s.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function W(I,w,z){let Y=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=s.TEXTURE_3D);let $=oe(I,w),q=w.source;t.bindTexture(Y,I.__webglTexture,s.TEXTURE0+z);let Ae=n.get(q);if(q.version!==Ae.__version||$===!0){t.activeTexture(s.TEXTURE0+z);let ie=Ke.getPrimaries(Ke.workingColorSpace),we=w.colorSpace===oi?null:Ke.getPrimaries(w.colorSpace),Te=w.colorSpace===oi||ie===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let te=x(w.image,!1,i.maxTextureSize);te=Dt(w,te);let de=r.convert(w.format,w.colorSpace),De=r.convert(w.type),Ee=M(w.internalFormat,de,De,w.colorSpace,w.isVideoTexture);Fe(Y,w);let ce,He=w.mipmaps,U=w.isVideoTexture!==!0,ne=Ae.__version===void 0||$===!0,re=q.dataReady,_e=S(w,te);if(w.isDepthTexture)Ee=v(w.format===Fs,w.type),ne&&(U?t.texStorage2D(s.TEXTURE_2D,1,Ee,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,Ee,te.width,te.height,0,de,De,null));else if(w.isDataTexture)if(He.length>0){U&&ne&&t.texStorage2D(s.TEXTURE_2D,_e,Ee,He[0].width,He[0].height);for(let j=0,Z=He.length;j<Z;j++)ce=He[j],U?re&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ce.width,ce.height,de,De,ce.data):t.texImage2D(s.TEXTURE_2D,j,Ee,ce.width,ce.height,0,de,De,ce.data);w.generateMipmaps=!1}else U?(ne&&t.texStorage2D(s.TEXTURE_2D,_e,Ee,te.width,te.height),re&&ye(w,te,de,De)):t.texImage2D(s.TEXTURE_2D,0,Ee,te.width,te.height,0,de,De,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,Ee,He[0].width,He[0].height,te.depth);for(let j=0,Z=He.length;j<Z;j++)if(ce=He[j],w.format!==Vt)if(de!==null)if(U){if(re)if(w.layerUpdates.size>0){let Me=ll(ce.width,ce.height,w.format,w.type);for(let Oe of w.layerUpdates){let ht=ce.data.subarray(Oe*Me/ce.data.BYTES_PER_ELEMENT,(Oe+1)*Me/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,Oe,ce.width,ce.height,1,de,ht)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ce.width,ce.height,te.depth,de,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ee,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ce.width,ce.height,te.depth,de,De,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Ee,ce.width,ce.height,te.depth,0,de,De,ce.data)}else{U&&ne&&t.texStorage2D(s.TEXTURE_2D,_e,Ee,He[0].width,He[0].height);for(let j=0,Z=He.length;j<Z;j++)ce=He[j],w.format!==Vt?de!==null?U?re&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ce.width,ce.height,de,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Ee,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?re&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ce.width,ce.height,de,De,ce.data):t.texImage2D(s.TEXTURE_2D,j,Ee,ce.width,ce.height,0,de,De,ce.data)}else if(w.isDataArrayTexture)if(U){if(ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,Ee,te.width,te.height,te.depth),re)if(w.layerUpdates.size>0){let j=ll(te.width,te.height,w.format,w.type);for(let Z of w.layerUpdates){let Me=te.data.subarray(Z*j/te.data.BYTES_PER_ELEMENT,(Z+1)*j/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,de,De,Me)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,De,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,te.width,te.height,te.depth,0,de,De,te.data);else if(w.isData3DTexture)U?(ne&&t.texStorage3D(s.TEXTURE_3D,_e,Ee,te.width,te.height,te.depth),re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,De,te.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,te.width,te.height,te.depth,0,de,De,te.data);else if(w.isFramebufferTexture){if(ne)if(U)t.texStorage2D(s.TEXTURE_2D,_e,Ee,te.width,te.height);else{let j=te.width,Z=te.height;for(let Me=0;Me<_e;Me++)t.texImage2D(s.TEXTURE_2D,Me,Ee,j,Z,0,de,De,null),j>>=1,Z>>=1}}else if(He.length>0){if(U&&ne){let j=wt(He[0]);t.texStorage2D(s.TEXTURE_2D,_e,Ee,j.width,j.height)}for(let j=0,Z=He.length;j<Z;j++)ce=He[j],U?re&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,de,De,ce):t.texImage2D(s.TEXTURE_2D,j,Ee,de,De,ce);w.generateMipmaps=!1}else if(U){if(ne){let j=wt(te);t.texStorage2D(s.TEXTURE_2D,_e,Ee,j.width,j.height)}re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,De,te)}else t.texImage2D(s.TEXTURE_2D,0,Ee,de,De,te);g(w)&&p(Y),Ae.__version=q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function K(I,w,z){if(w.image.length!==6)return;let Y=oe(I,w),$=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+z);let q=n.get($);if($.version!==q.__version||Y===!0){t.activeTexture(s.TEXTURE0+z);let Ae=Ke.getPrimaries(Ke.workingColorSpace),ie=w.colorSpace===oi?null:Ke.getPrimaries(w.colorSpace),we=w.colorSpace===oi||Ae===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Te=w.isCompressedTexture||w.image[0].isCompressedTexture,te=w.image[0]&&w.image[0].isDataTexture,de=[];for(let Z=0;Z<6;Z++)!Te&&!te?de[Z]=x(w.image[Z],!0,i.maxCubemapSize):de[Z]=te?w.image[Z].image:w.image[Z],de[Z]=Dt(w,de[Z]);let De=de[0],Ee=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),He=M(w.internalFormat,Ee,ce,w.colorSpace),U=w.isVideoTexture!==!0,ne=q.__version===void 0||Y===!0,re=$.dataReady,_e=S(w,De);Fe(s.TEXTURE_CUBE_MAP,w);let j;if(Te){U&&ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,He,De.width,De.height);for(let Z=0;Z<6;Z++){j=de[Z].mipmaps;for(let Me=0;Me<j.length;Me++){let Oe=j[Me];w.format!==Vt?Ee!==null?U?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,0,0,Oe.width,Oe.height,Ee,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,He,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,0,0,Oe.width,Oe.height,Ee,ce,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me,He,Oe.width,Oe.height,0,Ee,ce,Oe.data)}}}else{if(j=w.mipmaps,U&&ne){j.length>0&&_e++;let Z=wt(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,He,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){U?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,de[Z].width,de[Z].height,Ee,ce,de[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,de[Z].width,de[Z].height,0,Ee,ce,de[Z].data);for(let Me=0;Me<j.length;Me++){let ht=j[Me].image[Z].image;U?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,0,0,ht.width,ht.height,Ee,ce,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,He,ht.width,ht.height,0,Ee,ce,ht.data)}}else{U?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ee,ce,de[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,Ee,ce,de[Z]);for(let Me=0;Me<j.length;Me++){let Oe=j[Me];U?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,0,0,Ee,ce,Oe.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Me+1,He,Ee,ce,Oe.image[Z])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),q.__version=$.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function le(I,w,z,Y,$,q){let Ae=r.convert(z.format,z.colorSpace),ie=r.convert(z.type),we=M(z.internalFormat,Ae,ie,z.colorSpace),Te=n.get(w),te=n.get(z);if(te.__renderTarget=w,!Te.__hasExternalTextures){let de=Math.max(1,w.width>>q),De=Math.max(1,w.height>>q);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,q,we,de,De,w.depth,0,Ae,ie,null):t.texImage2D($,q,we,de,De,0,Ae,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,$,te.__webglTexture,0,gt(w)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,$,te.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(I,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){let Y=w.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,q=v(w.stencilBuffer,$),Ae=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=gt(w);Se(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,q,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,q,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,I)}else{let Y=w.textures;for(let $=0;$<Y.length;$++){let q=Y[$],Ae=r.convert(q.format,q.colorSpace),ie=r.convert(q.type),we=M(q.internalFormat,Ae,ie,q.colorSpace),Te=gt(w);z&&Se(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,we,w.width,w.height):Se(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,we,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,we,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xe(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);let $=Y.__webglTexture,q=gt(w);if(w.depthTexture.format===ys)Se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(w.depthTexture.format===Fs)Se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function ke(I){let w=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=Y}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?xe(w.__webglFramebuffer[0],I):xe(w.__webglFramebuffer,I)}else if(z){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=s.createRenderbuffer(),Ie(w.__webglDepthbuffer[Y],I,!1);else{let $=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,q)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ie(w.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(I,w,z){let Y=n.get(I);w!==void 0&&le(Y.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ke(I)}function L(I){let w=I.texture,z=n.get(I),Y=n.get(w);I.addEventListener("dispose",E);let $=I.textures,q=I.isWebGLCubeRenderTarget===!0,Ae=$.length>1;if(Ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=w.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[ie]=[];for(let we=0;we<w.mipmaps.length;we++)z.__webglFramebuffer[ie][we]=s.createFramebuffer()}else z.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)z.__webglFramebuffer[ie]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let ie=0,we=$.length;ie<we;ie++){let Te=n.get($[ie]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Se(I)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ie=0;ie<$.length;ie++){let we=$[ie];z.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ie]);let Te=r.convert(we.format,we.colorSpace),te=r.convert(we.type),de=M(we.internalFormat,Te,te,we.colorSpace,I.isXRRenderTarget===!0),De=gt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,De,de,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,z.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)le(z.__webglFramebuffer[ie][we],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we);else le(z.__webglFramebuffer[ie],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);g(w)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ie=0,we=$.length;ie<we;ie++){let Te=$[ie],te=n.get(Te),de=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),Fe(de,Te),le(z.__webglFramebuffer,I,Te,s.COLOR_ATTACHMENT0+ie,de,0),g(Te)&&p(de)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,Y.__webglTexture),Fe(ie,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)le(z.__webglFramebuffer[we],I,w,s.COLOR_ATTACHMENT0,ie,we);else le(z.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,ie,0);g(w)&&p(ie),t.unbindTexture()}I.depthBuffer&&ke(I)}function mt(I){let w=I.textures;for(let z=0,Y=w.length;z<Y;z++){let $=w[z];if(g($)){let q=y(I),Ae=n.get($).__webglTexture;t.bindTexture(q,Ae),p(q),t.unbindTexture()}}}let Be=[],Ue=[];function be(I){if(I.samples>0){if(Se(I)===!1){let w=I.textures,z=I.width,Y=I.height,$=s.COLOR_BUFFER_BIT,q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(I),ie=w.length>1;if(ie)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let we=I.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Te]);let te=n.get(w[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,z,Y,0,0,z,Y,$,s.NEAREST),c===!0&&(Be.length=0,Ue.length=0,Be.push(s.COLOR_ATTACHMENT0+Te),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Be.push(q),Ue.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ue)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Te]);let te=n.get(w[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function gt(I){return Math.min(i.maxSamples,I.samples)}function Se(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ge(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Dt(I,w){let z=I.colorSpace,Y=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==zt&&z!==oi&&(Ke.getTransfer(z)===st?(Y!==Vt||$!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=N,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Et,this.setupRenderTarget=L,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Se}function J2(s,e){function t(n,i=oi){let r,o=Ke.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===sa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ra)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return s.BYTE;if(n===Zc)return s.SHORT;if(n===Ds)return s.UNSIGNED_SHORT;if(n===ia)return s.INT;if(n===_n)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Us)return s.HALF_FLOAT;if(n===jc)return s.ALPHA;if(n===Qc)return s.RGB;if(n===Vt)return s.RGBA;if(n===ys)return s.DEPTH_COMPONENT;if(n===Fs)return s.DEPTH_STENCIL;if(n===Os)return s.RED;if(n===oa)return s.RED_INTEGER;if(n===el)return s.RG;if(n===aa)return s.RG_INTEGER;if(n===ca)return s.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ua||n===ha||n===fa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===pa||n===ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===pa)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===xa||n===_a||n===va||n===ya||n===Ma||n===ba||n===Sa||n===wa||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ba)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ea)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===Pa||n===La)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Da||n===Ua||n===Na||n===Fa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var $2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j2=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ve({vertexShader:$2,fragmentShader:j2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends Nn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new bl,p={},y=t.getContextAttributes(),M=null,v=null,S=[],T=[],E=new he,R=null,_=new ft;_.viewport=new Ze;let b=new ft;b.viewport=new Ze;let C=[_,b],D=new Go,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=S[W];return K===void 0&&(K=new ws,S[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=S[W];return K===void 0&&(K=new ws,S[W]=K),K.getGripSpace()},this.getHand=function(W){let K=S[W];return K===void 0&&(K=new ws,S[W]=K),K.getHandSpace()};function X(W){let K=T.indexOf(W.inputSource);if(K===-1)return;let le=S[K];le!==void 0&&(le.update(W.inputSource,W.frame,l||o),le.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",J);for(let W=0;W<S.length;W++){let K=T[W];K!==null&&(T[W]=null,S[W].disconnect(K))}B=null,k=null,g.reset();for(let W in p)delete p[W];e.setRenderTarget(M),f=null,d=null,u=null,i=null,v=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",N),i.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ie=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?Fs:ys,Ie=y.stencil?Ns:_n);let ke={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new qt(d.textureWidth,d.textureHeight,{format:Vt,type:Pn,depthTexture:new jn(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new qt(f.framebufferWidth,f.framebufferHeight,{format:Vt,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ye.setContext(i),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(W){for(let K=0;K<W.removed.length;K++){let le=W.removed[K],Ie=T.indexOf(le);Ie>=0&&(T[Ie]=null,S[Ie].disconnect(le))}for(let K=0;K<W.added.length;K++){let le=W.added[K],Ie=T.indexOf(le);if(Ie===-1){for(let ke=0;ke<S.length;ke++)if(ke>=T.length){T.push(le),Ie=ke;break}else if(T[ke]===null){T[ke]=le,Ie=ke;break}if(Ie===-1)break}let xe=S[Ie];xe&&xe.connect(le)}}let H=new P,ee=new P;function se(W,K,le){H.setFromMatrixPosition(K.matrixWorld),ee.setFromMatrixPosition(le.matrixWorld);let Ie=H.distanceTo(ee),xe=K.projectionMatrix.elements,ke=le.projectionMatrix.elements,Et=xe[14]/(xe[10]-1),L=xe[14]/(xe[10]+1),mt=(xe[9]+1)/xe[5],Be=(xe[9]-1)/xe[5],Ue=(xe[8]-1)/xe[0],be=(ke[8]+1)/ke[0],gt=Et*Ue,Se=Et*be,Ge=Ie/(-Ue+be),Dt=Ge*-Ue;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Dt),W.translateZ(Ge),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xe[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let wt=Et+Ge,I=L+Ge,w=gt-Dt,z=Se+(Ie-Dt),Y=mt*L/I*wt,$=Be*L/I*wt;W.projectionMatrix.makePerspective(w,z,Y,$,wt,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function fe(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let K=W.near,le=W.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(le=g.depthFar)),D.near=b.near=_.near=K,D.far=b.far=_.far=le,(B!==D.near||k!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,k=D.far),D.layers.mask=W.layers.mask|6,_.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Ie=W.parent,xe=D.cameras;fe(D,Ie);for(let ke=0;ke<xe.length;ke++)fe(xe[ke],Ie);xe.length===2?se(D,_,b):D.projectionMatrix.copy(_.projectionMatrix),Fe(W,D,Ie)};function Fe(W,K,le){le===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(le.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ni*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(W){return p[W]};let oe=null;function Re(W,K){if(h=K.getViewerPose(l||o),m=K,h!==null){let le=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ie=!1;le.length!==D.cameras.length&&(D.cameras.length=0,Ie=!0);for(let L=0;L<le.length;L++){let mt=le[L],Be=null;if(f!==null)Be=f.getViewport(mt);else{let be=u.getViewSubImage(d,mt);Be=be.viewport,L===0&&(e.setRenderTargetTextures(v,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(v))}let Ue=C[L];Ue===void 0&&(Ue=new ft,Ue.layers.enable(L),Ue.viewport=new Ze,C[L]=Ue),Ue.matrix.fromArray(mt.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(mt.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Be.x,Be.y,Be.width,Be.height),L===0&&(D.matrix.copy(Ue.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ie===!0&&D.cameras.push(Ue)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(le[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<le.length;L++){let mt=le[L].camera;if(mt){let Be=p[mt];Be||(Be=new Mr,p[mt]=Be);let Ue=u.getCameraImage(mt);Be.sourceTexture=Ue}}}}for(let le=0;le<S.length;le++){let Ie=T[le],xe=S[le];Ie!==null&&xe!==void 0&&xe.update(Ie,K,l||o)}oe&&oe(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let ye=new xf;ye.setAnimationLoop(Re),this.setAnimationLoop=function(W){oe=W},this.dispose=function(){}}},$i=new mn,Q2=new pe;function e3(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,rl(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===It&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===It&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,$i.copy(v),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.envMapRotation.value.setFromMatrix4(Q2.makeRotationFromEuler($i)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===It&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function t3(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let v=M.program;n.uniformBlockBinding(y,v)}function l(y,M){let v=i[y.id];v===void 0&&(m(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(y,S);let T=e.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){let M=u();y.__bindingPointIndex=M;let v=s.createBuffer(),S=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=i[y.id],v=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,E=v.length;T<E;T++){let R=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,b=R.length;_<b;_++){let C=R[_];if(f(C,T,_,S)===!0){let D=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],k=0;for(let X=0;X<B.length;X++){let N=B[X],J=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,D+k,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,k),k+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,M,v,S){let T=y.value,E=M+"_"+v;if(S[E]===void 0)return typeof T=="number"||typeof T=="boolean"?S[E]=T:S[E]=T.clone(),!0;{let R=S[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return S[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(y){let M=y.uniforms,v=0,S=16;for(let E=0,R=M.length;E<R;E++){let _=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,C=_.length;b<C;b++){let D=_[b],B=Array.isArray(D.value)?D.value:[D.value];for(let k=0,X=B.length;k<X;k++){let N=B[k],J=x(N),H=v%S,ee=H%J.boundary,se=H+ee;v+=ee,se!==0&&S-se<J.storage&&(v+=S-se),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=J.storage}}}let T=v%S;return T>0&&(v+=S-T),y.__size=v,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){let M=y.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Ga=class{constructor(e={}){let{canvas:t=Hh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=$e;let T=0,E=0,R=null,_=-1,b=null,C=new Ze,D=new Ze,B=null,k=new me(0),X=0,N=t.width,J=t.height,H=1,ee=null,se=null,fe=new Ze(0,0,N,J),Fe=new Ze(0,0,N,J),oe=!1,Re=new xi,ye=!1,W=!1,K=new pe,le=new P,Ie=new Ze,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Et(){return R===null?H:1}let L=n;function mt(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",j,!1),L===null){let F="webgl2";if(L=mt(F,A),L===null)throw mt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Be,Ue,be,gt,Se,Ge,Dt,wt,I,w,z,Y,$,q,Ae,ie,we,Te,te,de,De,Ee,ce,He;function U(){Be=new v1(L),Be.init(),Ee=new J2(L,Be),Ue=new f1(L,Be,e,Ee),be=new K2(L,Be),Ue.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),gt=new b1(L),Se=new N2,Ge=new Z2(L,Be,be,Se,Ue,Ee,gt),Dt=new p1(v),wt=new _1(v),I=new Rp(L),ce=new u1(L,I),w=new y1(L,I,gt,ce),z=new w1(L,w,I,gt),te=new S1(L,Ue,Ge),ie=new d1(Se),Y=new U2(v,Dt,wt,Be,Ue,ce,ie),$=new e3(v,Se),q=new O2,Ae=new G2(Be),Te=new l1(v,Dt,wt,be,z,f,c),we=new q2(v,z,Ue),He=new t3(L,gt,Ue,be),de=new h1(L,Be,gt),De=new M1(L,Be,gt),gt.programs=Y.programs,v.capabilities=Ue,v.extensions=Be,v.properties=Se,v.renderLists=q,v.shadowMap=we,v.state=be,v.info=gt}U();let ne=new Sl(v,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(N,J,!1))},this.getSize=function(A){return A.set(N,J)},this.setSize=function(A,F,V=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,J=F,t.width=Math.floor(A*H),t.height=Math.floor(F*H),V===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(N*H,J*H).floor()},this.setDrawingBufferSize=function(A,F,V){N=A,J=F,H=V,t.width=Math.floor(A*V),t.height=Math.floor(F*V),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,F,V,G){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,F,V,G),be.viewport(C.copy(fe).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(Fe)},this.setScissor=function(A,F,V,G){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,F,V,G),be.scissor(D.copy(Fe).multiplyScalar(H).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(A){be.setScissorTest(oe=A)},this.setOpaqueSort=function(A){ee=A},this.setTransparentSort=function(A){se=A},this.getClearColor=function(A){return A.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,V=!0){let G=0;if(A){let O=!1;if(R!==null){let Q=R.texture.format;O=Q===ca||Q===aa||Q===oa}if(O){let Q=R.texture.type,ue=Q===Pn||Q===_n||Q===Ds||Q===Ns||Q===sa||Q===ra,ve=Te.getClearColor(),ge=Te.getClearAlpha(),Le=ve.r,Ne=ve.g,Ce=ve.b;ue?(m[0]=Le,m[1]=Ne,m[2]=Ce,m[3]=ge,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Le,x[1]=Ne,x[2]=Ce,x[3]=ge,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",j,!1),Te.dispose(),q.dispose(),Ae.dispose(),Se.dispose(),Dt.dispose(),wt.dispose(),z.dispose(),ce.dispose(),He.dispose(),Y.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Dn),ne.removeEventListener("sessionend",au),bi.stop()};function re(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=gt.autoReset,F=we.enabled,V=we.autoUpdate,G=we.needsUpdate,O=we.type;U(),gt.autoReset=A,we.enabled=F,we.autoUpdate=V,we.needsUpdate=G,we.type=O}function j(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Z(A){let F=A.target;F.removeEventListener("dispose",Z),Me(F)}function Me(A){Oe(A),Se.remove(A)}function Oe(A){let F=Se.get(A).programs;F!==void 0&&(F.forEach(function(V){Y.releaseProgram(V)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,V,G,O,Q){F===null&&(F=xe);let ue=O.isMesh&&O.matrixWorld.determinant()<0,ve=dd(A,F,V,G,O);be.setMaterial(G,ue);let ge=V.index,Le=1;if(G.wireframe===!0){if(ge=w.getWireframeAttribute(V),ge===void 0)return;Le=2}let Ne=V.drawRange,Ce=V.attributes.position,Ye=Ne.start*Le,at=(Ne.start+Ne.count)*Le;Q!==null&&(Ye=Math.max(Ye,Q.start*Le),at=Math.min(at,(Q.start+Q.count)*Le)),ge!==null?(Ye=Math.max(Ye,0),at=Math.min(at,ge.count)):Ce!=null&&(Ye=Math.max(Ye,0),at=Math.min(at,Ce.count));let yt=at-Ye;if(yt<0||yt===1/0)return;ce.setup(O,G,ve,V,ge);let pt,lt=de;if(ge!==null&&(pt=I.get(ge),lt=De,lt.setIndex(pt)),O.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*Et()),lt.setMode(L.LINES)):lt.setMode(L.TRIANGLES);else if(O.isLine){let Pe=G.linewidth;Pe===void 0&&(Pe=1),be.setLineWidth(Pe*Et()),O.isLineSegments?lt.setMode(L.LINES):O.isLineLoop?lt.setMode(L.LINE_LOOP):lt.setMode(L.LINE_STRIP)}else O.isPoints?lt.setMode(L.POINTS):O.isSprite&&lt.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))lt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Pe=O._multiDrawStarts,xt=O._multiDrawCounts,et=O._multiDrawCount,rn=ge?I.get(ge).bytesPerElement:1,is=Se.get(G).currentProgram.getUniforms();for(let on=0;on<et;on++)is.setValue(L,"_gl_DrawID",on),lt.render(Pe[on]/rn,xt[on])}else if(O.isInstancedMesh)lt.renderInstances(Ye,yt,O.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,xt=Math.min(V.instanceCount,Pe);lt.renderInstances(Ye,yt,xt)}else lt.render(Ye,yt)};function ht(A,F,V){A.transparent===!0&&A.side===vt&&A.forceSinglePass===!1?(A.side=It,A.needsUpdate=!0,Xr(A,F,V),A.side=Rn,A.needsUpdate=!0,Xr(A,F,V),A.side=vt):Xr(A,F,V)}this.compile=function(A,F,V=null){V===null&&(V=A),p=Ae.get(V),p.init(F),M.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==V&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let G=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let Q=O.material;if(Q)if(Array.isArray(Q))for(let ue=0;ue<Q.length;ue++){let ve=Q[ue];ht(ve,V,O),G.add(ve)}else ht(Q,V,O),G.add(Q)}),p=M.pop(),G},this.compileAsync=function(A,F,V=null){let G=this.compile(A,F,V);return new Promise(O=>{function Q(){if(G.forEach(function(ue){Se.get(ue).currentProgram.isReady()&&G.delete(ue)}),G.size===0){O(A);return}setTimeout(Q,10)}Be.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let nt=null;function Gn(A){nt&&nt(A)}function Dn(){bi.stop()}function au(){bi.start()}let bi=new xf;bi.setAnimationLoop(Gn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(A){nt=A,ne.setAnimationLoop(A),A===null?bi.stop():bi.start()},ne.addEventListener("sessionstart",Dn),ne.addEventListener("sessionend",au),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(F),F=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,R),p=Ae.get(A,M.length),p.init(F),M.push(p),K.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Re.setFromProjectionMatrix(K,En,F.reversedDepth),W=this.localClippingEnabled,ye=ie.init(this.clippingPlanes,W),g=q.get(A,y.length),g.init(),y.push(g),ne.enabled===!0&&ne.isPresenting===!0){let Q=v.xr.getDepthSensingMesh();Q!==null&&ic(Q,F,-1/0,v.sortObjects)}ic(A,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ee,se),ke=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ke&&Te.addToRenderList(g,A),this.info.render.frame++,ye===!0&&ie.beginShadows();let V=p.state.shadowsArray;we.render(V,A,F),ye===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){let Q=F.cameras;if(O.length>0)for(let ue=0,ve=Q.length;ue<ve;ue++){let ge=Q[ue];lu(G,O,A,ge)}ke&&Te.render(A);for(let ue=0,ve=Q.length;ue<ve;ue++){let ge=Q[ue];cu(g,A,ge,ge.viewport)}}else O.length>0&&lu(G,O,A,F),ke&&Te.render(A),cu(g,A,F);R!==null&&E===0&&(Ge.updateMultisampleRenderTarget(R),Ge.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,F),ce.resetDefaultState(),_=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],ye===!0&&ie.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ic(A,F,V,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Re.intersectsSprite(A)){G&&Ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);let ue=z.update(A),ve=A.material;ve.visible&&g.push(A,ue,ve,V,Ie.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Re.intersectsObject(A))){let ue=z.update(A),ve=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ie.copy(A.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ie.copy(ue.boundingSphere.center)),Ie.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(ve)){let ge=ue.groups;for(let Le=0,Ne=ge.length;Le<Ne;Le++){let Ce=ge[Le],Ye=ve[Ce.materialIndex];Ye&&Ye.visible&&g.push(A,ue,Ye,V,Ie.z,Ce)}}else ve.visible&&g.push(A,ue,ve,V,Ie.z,null)}}let Q=A.children;for(let ue=0,ve=Q.length;ue<ve;ue++)ic(Q[ue],F,V,G)}function cu(A,F,V,G){let O=A.opaque,Q=A.transmissive,ue=A.transparent;p.setupLightsView(V),ye===!0&&ie.setGlobalState(v.clippingPlanes,V),G&&be.viewport(C.copy(G)),O.length>0&&Wr(O,F,V),Q.length>0&&Wr(Q,F,V),ue.length>0&&Wr(ue,F,V),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function lu(A,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new qt(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Us:Pn,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let Q=p.state.transmissionRenderTarget[G.id],ue=G.viewport||C;Q.setSize(ue.z*v.transmissionResolutionScale,ue.w*v.transmissionResolutionScale);let ve=v.getRenderTarget(),ge=v.getActiveCubeFace(),Le=v.getActiveMipmapLevel();v.setRenderTarget(Q),v.getClearColor(k),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),ke&&Te.render(V);let Ne=v.toneMapping;v.toneMapping=ri;let Ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ye===!0&&ie.setGlobalState(v.clippingPlanes,G),Wr(A,V,G),Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let at=0,yt=F.length;at<yt;at++){let pt=F[at],lt=pt.object,Pe=pt.geometry,xt=pt.material,et=pt.group;if(xt.side===vt&&lt.layers.test(G.layers)){let rn=xt.side;xt.side=It,xt.needsUpdate=!0,uu(lt,V,G,Pe,xt,et),xt.side=rn,xt.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q))}v.setRenderTarget(ve,ge,Le),v.setClearColor(k,X),Ce!==void 0&&(G.viewport=Ce),v.toneMapping=Ne}function Wr(A,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,Q=A.length;O<Q;O++){let ue=A[O],ve=ue.object,ge=ue.geometry,Le=ue.group,Ne=ue.material;Ne.allowOverride===!0&&G!==null&&(Ne=G),ve.layers.test(V.layers)&&uu(ve,F,V,ge,Ne,Le)}}function uu(A,F,V,G,O,Q){A.onBeforeRender(v,F,V,G,O,Q),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,F,V,G,A,Q),O.transparent===!0&&O.side===vt&&O.forceSinglePass===!1?(O.side=It,O.needsUpdate=!0,v.renderBufferDirect(V,F,G,O,A,Q),O.side=Rn,O.needsUpdate=!0,v.renderBufferDirect(V,F,G,O,A,Q),O.side=vt):v.renderBufferDirect(V,F,G,O,A,Q),A.onAfterRender(v,F,V,G,O,Q)}function Xr(A,F,V){F.isScene!==!0&&(F=xe);let G=Se.get(A),O=p.state.lights,Q=p.state.shadowsArray,ue=O.state.version,ve=Y.getParameters(A,O.state,Q,F,V),ge=Y.getProgramCacheKey(ve),Le=G.programs;G.environment=A.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(A.isMeshStandardMaterial?wt:Dt).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",Z),Le=new Map,G.programs=Le);let Ne=Le.get(ge);if(Ne!==void 0){if(G.currentProgram===Ne&&G.lightsStateVersion===ue)return fu(A,ve),Ne}else ve.uniforms=Y.getUniforms(A),A.onBeforeCompile(ve,v),Ne=Y.acquireProgram(ve,ge),Le.set(ge,Ne),G.uniforms=ve.uniforms;let Ce=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=ie.uniform),fu(A,ve),G.needsLights=md(A),G.lightsStateVersion=ue,G.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Ne,G.uniformsList=null,Ne}function hu(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Hs.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function fu(A,F){let V=Se.get(A);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function dd(A,F,V,G,O){F.isScene!==!0&&(F=xe),Ge.resetTextureUnits();let Q=F.fog,ue=G.isMeshStandardMaterial?F.environment:null,ve=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:zt,ge=(G.isMeshStandardMaterial?wt:Dt).get(G.envMap||ue),Le=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ne=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!V.morphAttributes.position,Ye=!!V.morphAttributes.normal,at=!!V.morphAttributes.color,yt=ri;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=v.toneMapping);let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,lt=pt!==void 0?pt.length:0,Pe=Se.get(G),xt=p.state.lights;if(ye===!0&&(W===!0||A!==b)){let Jt=A===b&&G.id===_;ie.setState(G,A,Jt)}let et=!1;G.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==xt.state.version||Pe.outputColorSpace!==ve||O.isBatchedMesh&&Pe.batching===!1||!O.isBatchedMesh&&Pe.batching===!0||O.isBatchedMesh&&Pe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pe.instancing===!1||!O.isInstancedMesh&&Pe.instancing===!0||O.isSkinnedMesh&&Pe.skinning===!1||!O.isSkinnedMesh&&Pe.skinning===!0||O.isInstancedMesh&&Pe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pe.instancingMorph===!1&&O.morphTexture!==null||Pe.envMap!==ge||G.fog===!0&&Pe.fog!==Q||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ie.numPlanes||Pe.numIntersection!==ie.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Ne||Pe.morphTargets!==Ce||Pe.morphNormals!==Ye||Pe.morphColors!==at||Pe.toneMapping!==yt||Pe.morphTargetsCount!==lt)&&(et=!0):(et=!0,Pe.__version=G.version);let rn=Pe.currentProgram;et===!0&&(rn=Xr(G,F,O));let is=!1,on=!1,Js=!1,_t=rn.getUniforms(),ln=Pe.uniforms;if(be.useProgram(rn.program)&&(is=!0,on=!0,Js=!0),G.id!==_&&(_=G.id,on=!0),is||b!==A){be.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(L,"projectionMatrix",A.projectionMatrix),_t.setValue(L,"viewMatrix",A.matrixWorldInverse);let en=_t.map.cameraPosition;en!==void 0&&en.setValue(L,le.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&_t.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_t.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,on=!0,Js=!0)}if(O.isSkinnedMesh){_t.setOptional(L,O,"bindMatrix"),_t.setOptional(L,O,"bindMatrixInverse");let Jt=O.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),_t.setValue(L,"boneTexture",Jt.boneTexture,Ge))}O.isBatchedMesh&&(_t.setOptional(L,O,"batchingTexture"),_t.setValue(L,"batchingTexture",O._matricesTexture,Ge),_t.setOptional(L,O,"batchingIdTexture"),_t.setValue(L,"batchingIdTexture",O._indirectTexture,Ge),_t.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&_t.setValue(L,"batchingColorTexture",O._colorsTexture,Ge));let un=V.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&te.update(O,V,rn),(on||Pe.receiveShadow!==O.receiveShadow)&&(Pe.receiveShadow=O.receiveShadow,_t.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ln.envMap.value=ge,ln.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),on&&(_t.setValue(L,"toneMappingExposure",v.toneMappingExposure),Pe.needsLights&&pd(ln,Js),Q&&G.fog===!0&&$.refreshFogUniforms(ln,Q),$.refreshMaterialUniforms(ln,G,H,J,p.state.transmissionRenderTarget[A.id]),Hs.upload(L,hu(Pe),ln,Ge)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Hs.upload(L,hu(Pe),ln,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_t.setValue(L,"center",O.center),_t.setValue(L,"modelViewMatrix",O.modelViewMatrix),_t.setValue(L,"normalMatrix",O.normalMatrix),_t.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Jt=G.uniformsGroups;for(let en=0,sc=Jt.length;en<sc;en++){let Si=Jt[en];He.update(Si,rn),He.bind(Si,rn)}}return rn}function pd(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function md(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,V){let G=Se.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=F,Se.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let V=Se.get(A);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};let gd=L.createFramebuffer();this.setRenderTarget=function(A,F=0,V=0){R=A,T=F,E=V;let G=!0,O=null,Q=!1,ue=!1;if(A){let ge=Se.get(A);if(ge.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(ge.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(ge.__hasExternalTextures)Ge.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ce=A.depthTexture;if(ge.__boundDepthTexture!==Ce){if(Ce!==null&&Se.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ue=!0);let Ne=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?O=Ne[F][V]:O=Ne[F],Q=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?O=Se.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[V]:O=Ne,C.copy(A.viewport),D.copy(A.scissor),B=A.scissorTest}else C.copy(fe).multiplyScalar(H).floor(),D.copy(Fe).multiplyScalar(H).floor(),B=oe;if(V!==0&&(O=gd),be.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&be.drawBuffers(A,O),be.viewport(C),be.scissor(D),be.setScissorTest(B),Q){let ge=Se.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,V)}else if(ue){let ge=F;for(let Le=0;Le<A.textures.length;Le++){let Ne=Se.get(A.textures[Le]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Le,Ne.__webglTexture,V,ge)}}else if(A!==null&&V!==0){let ge=Se.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ge.__webglTexture,V)}_=-1},this.readRenderTargetPixels=function(A,F,V,G,O,Q,ue,ve=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue]),ge){be.bindFramebuffer(L.FRAMEBUFFER,ge);try{let Le=A.textures[ve],Ne=Le.format,Ce=Le.type;if(!Ue.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&V>=0&&V<=A.height-O&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(F,V,G,O,Ee.convert(Ne),Ee.convert(Ce),Q))}finally{let Le=R!==null?Se.get(R).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,F,V,G,O,Q,ue,ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue]),ge)if(F>=0&&F<=A.width-G&&V>=0&&V<=A.height-O){be.bindFramebuffer(L.FRAMEBUFFER,ge);let Le=A.textures[ve],Ne=Le.format,Ce=Le.type;if(!Ue.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.bufferData(L.PIXEL_PACK_BUFFER,Q.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve),L.readPixels(F,V,G,O,Ee.convert(Ne),Ee.convert(Ce),0);let at=R!==null?Se.get(R).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,at);let yt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Vh(L,yt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Q),L.deleteBuffer(Ye),L.deleteSync(yt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,V=0){let G=Math.pow(2,-V),O=Math.floor(A.image.width*G),Q=Math.floor(A.image.height*G),ue=F!==null?F.x:0,ve=F!==null?F.y:0;Ge.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ue,ve,O,Q),be.unbindTexture()};let xd=L.createFramebuffer(),_d=L.createFramebuffer();this.copyTextureToTexture=function(A,F,V=null,G=null,O=0,Q=null){Q===null&&(O!==0?(bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=O,O=0):Q=0);let ue,ve,ge,Le,Ne,Ce,Ye,at,yt,pt=A.isCompressedTexture?A.mipmaps[Q]:A.image;if(V!==null)ue=V.max.x-V.min.x,ve=V.max.y-V.min.y,ge=V.isBox3?V.max.z-V.min.z:1,Le=V.min.x,Ne=V.min.y,Ce=V.isBox3?V.min.z:0;else{let un=Math.pow(2,-O);ue=Math.floor(pt.width*un),ve=Math.floor(pt.height*un),A.isDataArrayTexture?ge=pt.depth:A.isData3DTexture?ge=Math.floor(pt.depth*un):ge=1,Le=0,Ne=0,Ce=0}G!==null?(Ye=G.x,at=G.y,yt=G.z):(Ye=0,at=0,yt=0);let lt=Ee.convert(F.format),Pe=Ee.convert(F.type),xt;F.isData3DTexture?(Ge.setTexture3D(F,0),xt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ge.setTexture2DArray(F,0),xt=L.TEXTURE_2D_ARRAY):(Ge.setTexture2D(F,0),xt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let et=L.getParameter(L.UNPACK_ROW_LENGTH),rn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),is=L.getParameter(L.UNPACK_SKIP_PIXELS),on=L.getParameter(L.UNPACK_SKIP_ROWS),Js=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ce);let _t=A.isDataArrayTexture||A.isData3DTexture,ln=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let un=Se.get(A),Jt=Se.get(F),en=Se.get(un.__renderTarget),sc=Se.get(Jt.__renderTarget);be.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,sc.__webglFramebuffer);for(let Si=0;Si<ge;Si++)_t&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,O,Ce+Si),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(F).__webglTexture,Q,yt+Si)),L.blitFramebuffer(Le,Ne,ue,ve,Ye,at,ue,ve,L.DEPTH_BUFFER_BIT,L.NEAREST);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||Se.has(A)){let un=Se.get(A),Jt=Se.get(F);be.bindFramebuffer(L.READ_FRAMEBUFFER,xd),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,_d);for(let en=0;en<ge;en++)_t?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,O,Ce+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,O),ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.__webglTexture,Q,yt+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Jt.__webglTexture,Q),O!==0?L.blitFramebuffer(Le,Ne,ue,ve,Ye,at,ue,ve,L.COLOR_BUFFER_BIT,L.NEAREST):ln?L.copyTexSubImage3D(xt,Q,Ye,at,yt+en,Le,Ne,ue,ve):L.copyTexSubImage2D(xt,Q,Ye,at,Le,Ne,ue,ve);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ln?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(xt,Q,Ye,at,yt,ue,ve,ge,lt,Pe,pt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(xt,Q,Ye,at,yt,ue,ve,ge,lt,pt.data):L.texSubImage3D(xt,Q,Ye,at,yt,ue,ve,ge,lt,Pe,pt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Q,Ye,at,ue,ve,lt,Pe,pt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Q,Ye,at,pt.width,pt.height,lt,pt.data):L.texSubImage2D(L.TEXTURE_2D,Q,Ye,at,ue,ve,lt,Pe,pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,et),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,is),L.pixelStorei(L.UNPACK_SKIP_ROWS,on),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Js),Q===0&&F.generateMipmaps&&L.generateMipmap(xt),be.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),be.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,be.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var vi=[[-6,14,506,"gate"],[-14,27,438],[-50,41,371],[-61,16,302],[-34,41,244],[4,78,182,"arcade"],[10,59,120],[-8,25,57,"hall"],[-41,16,5],[-92,31,-15],[-149,58,12,"medicine"],[-185,52,88],[-228,33,158],[-254,22,214,"canteen"],[-257,23,263],[-276,37,308],[-329,58,330],[-384,68,291],[-417,61,223,"graduate"],[-387,39,127],[-354,27,44,"garden"],[-344,49,-46],[-388,57,-128],[-390,68,-210,"west"],[-326,58,-268],[-247,56,-251],[-199,25,-184,"lattice"],[-155,46,-118],[-97,58,-98,"beacon"],[-12,65,-112],[3,61,-194],[-16,30,-285],[-10,18,-351,"north"],[53,36,-396],[134,56,-387],[218,45,-339,"training"],[311,37,-305],[393,57,-302],[452,60,-249,"college"],[437,48,-181],[379,51,-133],[327,33,-88,"research"],[312,20,-16],[329,41,64,"stadium"],[386,47,126],[438,36,161],[458,14,222,"field"],[426,22,272],[337,49,271],[248,23,273,"eastWater"],[176,34,320],[126,64,390,"conference"],[121,50,466],[93,24,535],[38,13,555],[5,11,539]],Ln=new P(0,1,0),n3=[...vi.slice(0,9),[-98,32,-6],[-152,49,-53],[-165,46,-115,"lattice"],[-116,57,-135],[-48,72,-119,"beacon"],[37,52,-146],[113,48,-117],[163,64,-53,"research"],[170,51,24],[155,42,115],[193,53,196],[198,28,270,"eastWater"],...vi.slice(50)],i3=[vi[0],[-41,25,441],[-108,42,392],[-181,32,350],[-255,26,325,"canteen"],...vi.slice(16,29),[-35,61,-79],[-25,26,-10,"hall"],[6,17,58],[38,44,131,"arcade"],[49,63,213],[62,21,299],[86,41,368,"conference"],[108,42,446],...vi.slice(53)],s3=[vi[0],[16,31,441],[54,64,368],[66,21,302],[54,54,232],[4,89,178,"arcade"],[-35,58,114],[-29,25,40,"hall"],[-50,20,-18],[-48,51,-83,"beacon"],[5,75,-146],[9,52,-221],...vi.slice(31)],r3=[["gate","南门 · 校前广场","SOUTH GATE",0,186,[-6,1,360],.17,[-6,9,476]],["arcade","学术环","ACADEMIC RING",94,72,[-83,20,95],.86],["hall","学术会堂","ACADEMIC HALL",65,83,[55,11,-23],.97],["medicine","基础医学楼","BASIC MEDICINE",52,86,[-152,23,124],.53],["canteen","C 区食堂","C17  /  C18  DINING",65,71,[-212,10,272],.9,[-229,10,253]],["graduate","C 区研究生宿舍","GRADUATE RESIDENCES",93,81,[-346,30,165],.77],["garden","讲席教授公寓","GARDEN RESIDENCES",72,63,[-403,9,27],.56],["west","F 区公寓","F DISTRICT",118,84,[-347,33,-241],.78],["lattice","西侧水环","WEST WATERWAY",76,35,[-185,0,-165],.17],["beacon","图书中心 · 标志塔","LIBRARY  /  BEACON",103,119,[-36,53,-201],.98],["north","北门","NORTH GATE",100,87,[-6,9,-497],.65],["training","实验实训楼","LABS  /  TRAINING",117,53,[239,22,-397],.53],["college","H 区本科生书院","RESIDENTIAL COLLEGES",111,96,[418,20,-206],.79],["research","科研中心","RESEARCH CENTER",86,45,[227,23,-75],.68],["stadium","综合体育馆","SPORTS CENTER",94,79,[425,16,54],.92],["field","操场","ATHLETICS FIELD",134,52,[446,0,246],.57,[456,0,217]],["eastWater","东侧水环","EAST WATERWAY",80,69,[210,1,278],.17],["conference","学术交流中心","CONFERENCE CENTER",95,77,[177,24,444],.91,[166,16,453]]],o3=new Set(["gate","garden","lattice","field","eastWater","west"]);function Xa(s,e,t,n){let i=new _i(t.map(([f,m,x])=>new P(f,m,x)),!0);i.arcLengthDivisions=t.length*256;let r=i.getLengths(),o=i.getLength(),a=f=>i.getPointAt(ut.euclideanModulo(f,o)/o),c=[];for(let[f,m]of t.entries()){if(!m[3])continue;let[x,g,p,y,M,v,S,T=v]=r3.find(([b])=>b===m[3]),E=r[f*256],R=E-y,_=c.at(-1);_&&_.end>R&&(_.end=(_.end+R)/2),c.push({id:x,name:g,subtitle:p,center:E,focus:S,area:o3.has(x),start:Math.max(R,_?.end??0),end:E+M,aim:new P(...v),pin:new P(...T)})}let l=f=>ut.smootherstep(f,0,1);function h(f){let m=c.find(p=>f>=p.start&&f<p.end);if(!m)return null;let x=(m.end-m.start)*.43,g=l((f-m.start)/x)*l((m.end-f)/x);return{stop:m,weight:g,progress:(f-m.start)/(m.end-m.start)}}function u(f){let m=a(f),x=a(f+1).sub(a(f-1)).normalize(),g=x.clone().cross(Ln).normalize(),p=a(f+15).add(a(f-15)).addScaledVector(m,-2).dot(g);g.applyAxisAngle(x,.58*Math.tanh(p*.24));let y=g.clone().cross(x);return{p:m,forward:x,right:g,normal:y,rot:new bt().setFromRotationMatrix(new pe().makeBasis(g,y,x.clone().negate()))}}function d(f,m){let x=0,g=1/0;for(let p=0;p<o;p+=2){let y=a(p),M=(y.x-f)**2+(y.z-m)**2;M<g&&(g=M,x=p)}return x}return{id:s,name:e,length:o,stops:c,cruise:n,at:a,basis:u,section:h,nearestDistance:d}}var qa=[Xa("campus","全校环线",vi),Xa("academic","学术环线",n3,29),Xa("west","西区水岸",i3,34),Xa("east","东区飞驰",s3,43)];function a3({length:s,at:e,basis:t,section:n},i){let{p:r,normal:o,forward:a}=t(i),c=r.clone().addScaledVector(o,2.08),l=e(i+17).addScaledVector(o,1.26).sub(c).normalize();if(i>s-216){let S=ut.smootherstep(i,s-216,s-104)*(1-ut.smootherstep(i,s-56,s)),T=new P(-6,9,480).sub(c).normalize(),E=new bt().setFromUnitVectors(l,T);l.applyQuaternion(new bt().slerp(E,.83*S))}let h=n(i),u=o.clone().lerp(Ln,.43);if(!h||!h.stop.focus)return{direction:l,roll:u,zoom:0};let{stop:d,weight:f}=h,m=d.aim.clone().sub(c).normalize(),x=new bt().setFromUnitVectors(l,m),g=2*Math.acos(ut.clamp(x.w,-1,1)),p=ut.smoothstep(m.dot(a),-.88,-.24),y=f*d.focus*p,M=y*Math.min(1,1.52/Math.max(g,.001));l.applyQuaternion(new bt().slerp(x,M)),u.lerp(Ln,y);let v=d.id==="beacon"||d.id==="college"?.26:1;return{direction:l,roll:u,zoom:y*v}}function bf(s){let{length:e}=s,t=Math.ceil(e/2),n=Array.from({length:t},(r,o)=>a3(s,e*o/t)),i=n.map((r,o)=>{let a=new P,c=new P,l=0,h=0;for(let u=-24;u<=24;u++){let d=n[(o+u+t)%t],f=Math.exp(-.5*(u/8.6)**2);a.addScaledVector(d.direction,f),c.addScaledVector(d.roll,f),l+=f*d.zoom,h+=f}return{direction:a.normalize(),roll:c.normalize(),zoom:l/h}});return(r,o,a)=>{let c=r*t/e,l=i[Math.floor(c)],h=i[(Math.floor(c)+1)%t],u=c%1,d=ut.lerp(l.zoom,h.zoom,u);return o.fov=ut.lerp(65+a*.25,55,d),o.up.lerpVectors(l.roll,h.roll,u),new P().lerpVectors(l.direction,h.direction,u).add(o.position)}}var Vr=new P;function yn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Vr.copy(e),Vr[n]=0,Vr.normalize();let l=.5*o/(o+a),h=1-Vr.angleTo(s)/c;return Math.sign(Vr[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Ya=class s extends kt{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new P,g=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[y+0]=yn(x,l,"z","y",r,n),f[y+1]=1-yn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[y+0]=1-yn(x,l,"z","y",r,n),f[y+1]=1-yn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[y+0]=1-yn(x,l,"x","z",r,e),f[y+1]=yn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-yn(x,l,"x","z",r,e),f[y+1]=1-yn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-yn(x,l,"x","y",r,e),f[y+1]=1-yn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[y+0]=yn(x,l,"x","y",r,e),f[y+1]=1-yn(x,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Ka=(...s)=>new P(...s);function qs(s,e=5724247){let t=new Er({color:s,shininess:52,specular:e});return t.userData.track=!0,t}var Ws=qs(14237473),Xs=qs(1188920,3160386),Za=qs(9610926,16777215),Sf=qs(15656401),Tl=new Ot({color:16764267}),El=new Ot({color:14745599}),Gs=qs(1185825,2369071),c3=qs(3560040),wf=19;function Tf(s,{basis:e,length:t}){let n=new dt,i=new Ht(1,1,1,10),r=Math.ceil(t/1.28);function o(T,E){T.setMatrixAt(T.count++,E)}function a(T,E,R){let _=new Rt(T,E,R);return s.add(_),_.count=0,_}let c=a(i,Za,2*r),l=a(i,Ws,2*r),h=a(new kt(2.06,.108,.173),Xs,r),u=a(new kt(1.96,.031,.083),Tl,Math.ceil(r/8)),d=a(i,Ws,r),f=a(new Ht(1,1,1,6),Xs,2*r),m=Math.ceil(r/wf),x=a(i,c3,m*4),g=a(i,Za,m),p=a(i,El,m);function y(T,E,R,_){let b=R.clone().sub(E);n.position.lerpVectors(E,R,.5),n.scale.set(_,b.length()+.006,_),n.quaternion.setFromUnitVectors(Ln,b.normalize()),n.updateMatrix(),o(T,n.matrix)}let M=(T,E,R)=>T.p.clone().addScaledVector(T.right,E).addScaledVector(T.normal,R),v=Ka(1,1,1),S=e(0);for(let T=0;T<r;T++){let E=e((T+1)*t/r);for(let R of[-1,1])y(c,M(S,R*.88,0),M(E,R*.88,0),.078),y(l,M(S,R*.88,-.13),M(E,R*.88,-.13),.105),y(f,M(S,R*.82,-.22),M(E,0,-.72),.054);if(y(d,M(S,0,-.72),M(E,0,-.72),.19),o(h,new pe().compose(M(S,0,-.215),S.rot,v)),T%8===0&&o(u,new pe().compose(M(S,0,-.149),S.rot,v)),T%wf===0){let R=M(S,0,-.75).addScaledVector(Ln,-4.6),_=b=>R.clone().addScaledVector(Ln,b);if(Math.abs(R.x-455.24)<36&&Math.abs(R.z-195.53)<54)for(let b of[-1,1]){let C=Ka(455.24+44*b,0,R.z);y(x,R,C,.39)}else y(x,R,Ka(R.x,-4,R.z),.36);for(let b of[-1,1])y(x,_(-.18),M(e(T*t/r+b*3.8),0,-.72),.19);y(g,_(-.98),_(-.46),.41),y(p,_(-.9),_(-.77),.416)}S=E}}function Ef(){let s=new Mt;function e(i,r,o,a,c){let l=new je(i,r);return l.position.set(o,a,c),s.add(l),l}function t(i,r,o,a,c,l,h,u=.035){return e(new Ya(a,c,l,2,u),h,i,r,o)}function n(i,r,o){let a=new _i(i.map(c=>Ka(...c)));return e(new Tr(a,32,r,12,!1),o,0,0,0)}t(0,.37,0,1.91,.33,2.7,Xs,.13),t(0,.56,0,2,.38,2.71,Ws,.16),t(0,.74,-1.07,1.96,.54,.56,Ws,.19).rotation.x=-.21,t(0,.915,-1.08,1.85,.27,.46,Xs,.13),t(0,.77,-1.356,1.55,.063,.038,El),t(0,.6,1.31,1.75,.21,.12,Gs),t(0,.67,1.36,.86,.04,.04,Tl);for(let i of[-1,1]){let r=i*.925;t(r,.8,0,.17,.59,2.5,Ws,.076),t(r,1.05,0,.19,.12,2.25,Sf,.05),t(r*1.09,.64,0,.026,.064,2.29,Sf),t(r*.69,.55,1.37,.4,.073,.043,El);let o=i*.432;t(o,.794,.23,.74,.19,1.12,Gs,.093),t(o,1.274,.77,.785,1.07,.259,Xs,.126).rotation.x=.15,t(o,1.65,.85,.66,.467,.3,Ws,.13),t(o,1.66,.74,.52,.36,.16,Gs,.08);for(let a of[-1,1]){let c=o+a*.266;n([[c,1.51,.77],[c,1.55,.49],[c,1.22,.23],[c,1.07,.12],[c,.84,.17]],.071,Gs);let l=a*.93;e(new Ht(.16,.16,.23,20),Gs,r*.95,.238,l).rotation.z=Math.PI/2,e(new Ht(.105,.105,.24,20),Za,r*.95,.238,l).rotation.z=Math.PI/2}}n([[-.78,.79,-.86],[-.71,1.086,-.91],[-.55,1.132,-.92],[0,1.14,-.92],[.55,1.132,-.92],[.71,1.086,-.91],[.78,.79,-.86]],.038,Za);for(let i of[-1,1]){let r=.389*i;e(new Ht(.054,.054,.32,20),Gs,r,1.138,-.92).rotation.z=Math.PI/2;for(let o of[-.167,.167])e(new Ht(.056,.056,.019,20),Tl,r+o,1.138,-.92).rotation.z=Math.PI/2;for(let o=0;o<11;o++)e(new Ht(.056,.056,.008,18),Xs,r+(o-5)*.026,1.138,-.92).rotation.z=Math.PI/2}return s}var l3="#0a1f2e",Ja="#d4ff62";function u3(s,e,t,n,i,r=0){s.save(),s.translate(e,t),s.font='900 23px "Noto Sans CJK SC", sans-serif';let o=Math.max(138,s.measureText(n).width+37,i.length*6.9+26);return s.fillStyle=l3+"ec",s.beginPath(),s.moveTo(0,0),s.lineTo(o,0),s.lineTo(o,43),s.lineTo(o-12,55),s.lineTo(0,55),s.closePath(),s.fill(),s.fillStyle=Ja,s.fillRect(0,0,3,55),s.fillStyle="#fff",s.textAlign="left",s.fillText(n,14,28),s.fillStyle=Ja,s.font="bold 9.5px Arial,sans-serif",s.letterSpacing="1.2px",s.fillText(i,15,44,o-27),s.fillRect(0,53,(o-12)*r,2),s.restore(),o}function Af(s,e,t,n,{stop:i,weight:r,progress:o},a,c){if(r<=0)return;if(s.save(),s.shadowBlur=0,s.globalAlpha=Math.min(1,r*3.5),i.area){let M=Math.max(25,e*.046),v=t*.55;s.translate(M,v+(1-r)*6),t>e&&s.scale(1.38,1.38),s.shadowColor="#081623",s.shadowBlur=7,s.shadowOffsetY=1,s.font='900 23px "Noto Sans CJK SC", sans-serif',s.fillStyle="#ffffff",s.textAlign="left";let S=s.measureText(i.name).width+34,T=s.createLinearGradient(0,0,S+43,0);T.addColorStop(0,"#0a1f2eef"),T.addColorStop(1,"#0a1f2e00"),s.fillStyle=T,s.fillRect(0,-5,S+43,43),s.fillStyle=Ja,s.fillRect(0,-5,3,43),s.fillStyle="#fff",s.fillText(i.name,13,25),s.restore();return}let l=i.pin.clone().project(n),h=(l.x+1)*e/2,u=(1-l.y)*t/2,d=a&&i.focus>.4&&l.z<1&&l.z>0&&h>22&&h<e-22&&u>c+4&&u<t*.73,m=t>e?1.47:1,x=Math.max(25,e*.046),p=(a&&i.focus>.4?Math.max(c+4,t*.202):t*.54)+(1-r)*9;s.save(),s.translate(x,p),s.scale(m,m);let y=u3(s,0,0,i.name,i.subtitle,o)*m;if(s.restore(),d&&h>x+y+18&&r>.65){s.globalAlpha*=Math.min(1,(r-.65)/.22,(t*.73-u)/22,(h-x-y-18)/26);let M=x+y,v=p+20*m;s.lineWidth=1.25,s.lineJoin="round",s.strokeStyle="#ffffffec",s.shadowColor="#001328",s.shadowBlur=4,s.beginPath(),s.moveTo(M,v),s.lineTo(M+(h-M)*.5,v),s.lineTo(h,u),s.stroke();let S=o*3%1;s.strokeStyle=Ja,s.lineWidth=1.8,s.beginPath(),s.arc(h,u,7,0,Math.PI*2),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.arc(h,u,3,0,Math.PI*2),s.fill(),s.globalAlpha*=1-S,s.beginPath(),s.arc(h,u,10+12*S,0,Math.PI*2),s.stroke()}s.restore()}var Al={fps:60,distance:[0,.00667,.02,.04,.06667,.1,.14,.18667,.24,.3,.36667,.44,.52,.60667,.7,.8,.90667,1.02,1.14,1.26667,1.4,1.54,1.68667,1.84,2,2.16667,2.34,2.52,2.70666,2.89999,3.09997,3.30661,3.5199,3.73983,3.9664,4.1996,4.43943,4.68586,4.9389,5.19852,5.46472,5.73748,6.01678,6.3026,6.59493,6.89374,7.19901,7.51071,7.82883,8.15332,8.48417,8.82134,9.1648,9.51451,9.87044,10.23255,10.60079,10.97514,11.35554,11.74195,12.13433,12.53262,12.93678,13.34676,13.7625,14.18396,14.61108,15.0438,15.48207,15.92584,16.37505,16.82963,17.28954,17.75471,18.22509,18.70062,19.18124,19.6669,20.15755,20.65312,21.15357,21.65885,22.1689,22.68368,23.20315,23.72726,24.25598,24.78926,25.32709,25.86942,26.41624,26.96753,27.52327,28.08346,28.64809,29.21717,29.79069,30.36866,30.95107,31.53793,32.12923,32.72497,33.32516,33.92979,34.53887,35.15239,35.77036,36.39277,37.01963,37.65093,38.28667,38.92686,39.5715,40.22057,40.8741,41.53206,42.19447,42.86133,43.53263,44.20837,44.88856,45.5732,46.26228,46.9558,47.65376,48.35618,49.06303,49.77433,50.49008,51.21027,51.9349,52.66398,53.3975,54.13547,54.87788,55.62473,56.37603,57.13178,57.89197,58.6566,59.42568,60.19908,60.97645,61.75745,62.54178,63.32917,64.11935,64.9121,65.7072,66.50446,67.30369,68.10473,68.90744,69.71167,70.51729,71.32419,72.13227,72.94142,73.75155,74.56259,75.37446,76.18708,77.0004,77.81436,78.6289,79.44398,80.25955,81.07557,81.892,82.70881,83.52597,84.34344,85.16121,85.97924,86.79752,87.61602,88.43473,89.25363,90.0727,90.89193,91.7113,92.53081,93.35044,94.17018,94.99002,95.80996,96.62998,97.45009,98.27026,99.0905,99.91081,100.73117,101.55158,102.37203,103.19253,104.01307,104.83364,105.65425,106.47489,107.29556,108.11625,108.93696,109.7577,110.57846,111.39923,112.22002,113.04083,113.86164,114.68248,115.50332,116.32418,117.14504,117.96591,118.78679,119.60768,120.42858,121.24948,122.07039,122.8913,123.71222,124.53314,125.35407,126.175,126.99594,127.81687,128.63781,129.45876,130.2797,131.10065,131.9216,132.74255,133.5635,134.38446,135.20541,136.02637,136.84733,137.66829,138.48925,139.31021,140.13117,140.95214,141.7731,142.59407,143.41505,144.23608,145.05718,145.87836,146.69965,147.52106,148.34263,149.16436,149.9863,150.80846,151.63088,152.45357,153.27654,154.0998,154.92338,155.74727,156.57148,157.39602,158.22088,159.04606,159.87158,160.69741,161.52357,162.35004,163.17682,164.00391,164.8313,165.65898,166.48694,167.31519,168.1437,168.97248,169.80151,170.63079,171.46031,172.29006,173.12002,173.95021,174.78059,175.61117,176.44194,177.27289,178.10401,178.93529,179.76673,180.59831,181.43003,182.26188,183.09385,183.92594,184.75813,185.59042,186.4228,187.25541,188.08851,188.92234,189.75712,190.59302,191.43022,192.26887,193.10909,193.951,194.79472,195.64033,196.48794,197.33762,198.18945,199.04349,199.89979,200.75842,201.61941,202.48282,203.34867,204.21701,205.08785,205.96122,206.83714,207.71563,208.59671,209.48038,210.36666,211.25543,212.14618,213.03841,213.93168,214.82556,215.71967,216.61365,217.50717,218.39992,219.29162,220.18199,221.0708,221.95781,222.8428,223.72559,224.60607,225.48413,226.35966,227.23258,228.10279,228.97022,229.83478,230.6964,231.55498,232.41045,233.26273,234.11174,234.95741,235.79975,236.63876,237.47444,238.30678,239.13578,239.96146,240.7838,241.60281,242.41848,243.23083,244.03983,244.84551,245.64785,246.44686,247.24253,248.03487,248.82388,249.60956,250.3919,251.17091,251.94658,252.71892,253.48793,254.25361,255.01595,255.77496,256.53063,257.28297,258.03198,258.77765,259.52,260.259,260.99468,261.72702,262.45603,263.1817,263.90404,264.62305,265.33873,266.05107,266.76008,267.46575,268.16809,268.8671,269.56278,270.25512,270.94413,271.6298,272.31214,272.99115,273.66683,274.33917,275.00817,275.67385,276.33619,276.9952,277.65087,278.30322,278.95222,279.5979,280.24024,280.87925,281.51492,282.14726,282.77627,283.40195,284.02429,284.6433,285.25897,285.87131,286.48032,287.086,287.68834,288.28735,288.88302,289.47536,290.06437,290.65004,291.23239,291.81139,292.38707,292.95941,293.52842,294.09409,294.65643,295.21554,295.77168,296.32509,296.87602,297.42466,297.9712,298.51583,299.05869,299.59994,300.13971,300.67813,301.2153,301.75133,302.28632,302.82035,303.3535,303.88585,304.41746,304.9484,305.47872,306.00846,306.53769,307.06644,307.59475,308.12266,308.65021,309.17742,309.70431,310.23093,310.75728,311.2834,311.8093,312.335,312.86051,313.38586,313.91106,314.43611,314.96103,315.48584,316.01053,316.53513,317.05964,317.58406,318.1084,318.63268,319.15688,319.68104,320.20513,320.72918,321.25318,321.77714,322.30106,322.82495,323.3488,323.87262,324.39642,324.92019,325.44394,325.96767,326.49138,327.01507,327.53875,328.06241,328.58606,329.1097,329.63332,330.15693,330.68054,331.20414,331.72772,332.2513,332.77488,333.29845,333.82201,334.34556,334.86912,335.39266,335.91621,336.43975,336.96329,337.48682,338.01035,338.53388,339.0574,339.58093,340.10445,340.62797,341.15149,341.67501,342.19852,342.72203,343.24555,343.76906,344.29257,344.81608,345.33959,345.8631,346.38661,346.91011,347.43362,347.95713,348.48063,349.00414,349.52764,350.05114,350.57465,351.09815,351.62166,352.14516,352.66866,353.19216,353.71567,354.23917,354.76267,355.28617,355.80967,356.33317,356.85668,357.38018,357.90368,358.42718,358.95068,359.47418,359.99768,360.52118,361.04468,361.56818,362.09168,362.61518,363.13869,363.66219,364.18569,364.70919,365.23269,365.75619,366.27969,366.80319,367.32669,367.85019,368.37369,368.89719,369.42069,369.94419,370.46769,370.99119,371.51469,372.03819,372.56169,373.08519,373.60869,374.13219,374.65569,375.17919,375.70269,376.22619,376.74969,377.27319,377.79669,378.32019,378.84369,379.36719,379.89069,380.41419,380.93769,381.46119,381.98469,382.50819,383.03169,383.55519,384.07869,384.60219,385.12569,385.64919,386.17269,386.69619,387.21969,387.74319,388.26669,388.79019,389.31369,389.83719,390.36069,390.88419,391.40769,391.93119,392.45469,392.97819,393.50169,394.02519,394.54869,395.07219,395.59569,396.11919,396.64269,397.16619,397.68969,398.21319,398.73669,399.26019,399.78369,400.30719,400.83069,401.35419,401.87769,402.40119,402.92469,403.44819,403.97169,404.49519,405.01869,405.54219,406.06569,406.58919,407.11269,407.63619,408.15969,408.68319,409.20669,409.73019,410.25369,410.77719,411.30069,411.82419,412.34769,412.87119,413.39469,413.91819,414.44169,414.96519,415.48869,416.01219,416.53569,417.05919,417.58269,418.10619,418.62969,419.15319,419.67669,420.20019,420.72369,421.24719,421.77069,422.29419,422.81769,423.34119,423.86469,424.38819,424.91169,425.43519,425.95869,426.48219,427.00569,427.52919,428.05269,428.57619,429.09969,429.62319,430.14669,430.67019,431.19369,431.71719,432.24069,432.76419,433.28769,433.81119,434.33469,434.85819,435.38169,435.90519,436.42869,436.95219,437.47569,437.99919,438.52269,439.04619,439.56969,440.09319,440.61669,441.14019,441.66369,442.18719,442.71069,443.23419,443.75769,444.28119,444.80469,445.32819,445.85169,446.37519,446.89869,447.42219,447.94236,448.45919,448.97269,449.48286,449.98969,450.49319,450.99336,451.49019,451.98369,452.47387,452.96102,453.44537,453.92717,454.40663,454.88395,455.35929,455.83283,456.30472,456.77509,457.24408,457.71179,458.17833,458.6438,459.10829,459.57188,460.03465,460.49666,460.95798,461.41867,461.87877,462.33834,462.79742,463.25605,463.71427,464.17211,464.62961,465.08679,465.54368,466.00031,466.45669,466.91285,467.3688,467.82457,468.28016,468.7356,469.19089,469.64605,470.10108,470.55601,471.01083,471.46556,471.92021,472.37477,472.82927,473.28369,473.73806,474.19237,474.64663,475.10084,475.55501,476.00915,476.46324,476.9173,477.37134,477.82534,478.27932,478.73328,479.18721,479.64112,480.09502,480.5489,481.00277,481.45662,481.91046,482.36429,482.8181,483.27191,483.72571,484.1795,484.63328,485.08706,485.54083,485.99459,486.44835,486.9021,487.35585,487.8096,488.26334,488.71708,489.17081,489.62454,490.07827,490.532,490.98572,491.43944,491.89316,492.34688,492.8006,493.25432,493.70803,494.16174,494.61546,495.06917,495.52288,495.97659,496.4303,496.884,497.33771,497.79142,498.24512,498.69883,499.15253,499.60624,500.05994,500.51365,500.96735,501.42105,501.87476,502.32846,502.78216,503.23586,503.68957,504.14327,504.59697,505.05067,505.50437,505.95808,506.41178,506.86548,507.31918,507.77288,508.22658,508.68028,509.13398,509.58768,510.04138,510.49508,510.94878,511.40249,511.85619,512.30989,512.76359,513.21729,513.67099,514.12469,514.57839,515.03209,515.48579,515.93949,516.39319,516.84689,517.30059,517.75429,518.20799,518.66169,519.11539,519.56909,520.02279,520.47649,520.93019,521.38389,521.83759,522.29129,522.74499,523.19869,523.65239,524.10609,524.55979,525.01349,525.46719,525.92089,526.37459,526.82829,527.28199,527.73569,528.18939,528.64309,529.09679,529.55049,530.00419,530.45789,530.91159,531.36529,531.81899,532.27269,532.72639,533.18009,533.63379,534.08749,534.54119,534.99489,535.44859,535.90229,536.35599,536.80969,537.26339,537.71709,538.17079,538.62449,539.07819,539.53189,539.98559,540.43929,540.89299,541.34669,541.80039,542.25409,542.70779,543.16149,543.61519,544.06889,544.52259,544.97629,545.42999,545.88369,546.33739,546.79109,547.24479,547.69849,548.15219,548.60589,549.05959,549.51329,549.96699,550.42069,550.87439,551.32809,551.78179,552.23549,552.68919,553.14289,553.59659,554.05029,554.50399,554.95769,555.41139,555.86509,556.31879,556.77249,557.22619,557.67989,558.13359,558.58729,559.04099,559.49469,559.94839,560.40209,560.85579,561.30949,561.76319,562.21689,562.67059,563.12429,563.57799,564.03169,564.48539,564.93909,565.39279,565.84649,566.30019,566.75389,567.20759,567.66129,568.11499,568.56869,569.02239,569.47609,569.92979,570.38349,570.83719,571.29089,571.74459,572.19829,572.65199,573.10569,573.55939,574.01309,574.46679,574.92049,575.37419,575.82789,576.28159,576.73529,577.18899,577.64269,578.09639,578.55009,579.00379,579.45749,579.91119,580.36489,580.81859,581.27229,581.72599,582.17969,582.63339,583.08709,583.54079,583.99449,584.44819,584.90189,585.35559,585.80929,586.26299,586.71669,587.17039,587.62409,588.07779,588.53149,588.98519,589.43889,589.89259,590.34629,590.79999,591.25369,591.70739,592.16109,592.61479,593.06849,593.52219,593.97589,594.42959,594.88329,595.33699,595.79069,596.24439,596.69809,597.15179,597.60549,598.05919,598.51289,598.96662,599.42058,599.87497,600.32998,600.78575,601.24244,601.70019,602.1591,602.6193,603.08089,603.54395,604.00858,604.47485,604.94284,605.41259,605.88419,606.35766,606.83308,607.31048,607.78989,608.27137,608.75494,609.24063,609.72848,610.2185,610.71073,611.20517,611.70186,612.20082,612.70205,613.20558,613.71142,614.21961,614.73016,615.24309,615.75842,616.27619,616.79641,617.3191,617.8443,618.37199,618.90218,619.43488,619.97007,620.50777,621.04796,621.59066,622.13585,622.68355,623.23374,623.78644,624.34163,624.89933,625.45952,626.02222,626.58741,627.15511,627.7253,628.298,628.87319,629.45089,630.03108,630.61378,631.19897,631.78666,632.37686,632.96955,633.56475,634.16244,634.76264,635.36533,635.97053,636.57822,637.18842,637.80111,638.41631,639.034,639.6542,640.27689,640.90209,641.52978,642.15998,642.79267,643.42787,644.06556,644.70576,645.34845,645.99365,646.64134,647.29153,647.94423,648.59942,649.25712,649.91731,650.58001,651.2452,651.9129,652.58309,653.25579,653.93098,654.60868,655.28887,655.97157,656.65676,657.34446,658.03465,658.72735,659.42254,660.12024,660.82043,661.52313,662.22832,662.93601,663.64621,664.3589,665.0741,665.79179,666.51199,667.23468,667.95988,668.68757,669.41777,670.15046,670.88566,671.62335,672.36355,673.10624,673.85144,674.59913,675.34933,676.10202,676.85722,677.61491,678.37511,679.1378,679.90299,680.67069,681.44088,682.21358,682.98877,683.76647,684.54666,685.32936,686.11455,686.90225,687.69244,688.48514,689.28033,690.07803,690.87822,691.68092,692.48611,693.29381,694.104,694.9167,695.73176,696.549,697.36823,698.18928,699.01201,699.83627,700.66193,701.48889,702.31703,703.14625,703.97646,704.80758,705.63954,706.47226,707.30569,708.13975,708.97441,709.8096,710.64529,711.48143,712.31799,713.15493,713.99222,714.82983,715.66773,716.50591,717.34433,718.18297,719.02182,719.86087,720.70008,721.53946,722.37898,723.21864,724.05842,724.89831,725.73831,726.57841,727.41862,728.25894,729.09937,729.93992,730.78058,731.62136,732.46226,733.30328,734.14442,734.98567,735.82704,736.66853,737.51013,738.35185,739.19368,740.03562,740.87767,741.71983,742.56209,743.40446,744.24693,745.0895,745.93217,746.77493,747.61779,748.46074,749.30378,750.1469,750.99011,751.83341,752.67678,753.52024,754.36377,755.20738,756.05107,756.89482,757.73864,758.58253,759.42649,760.27051,761.1146,761.95874,762.80294,763.6472,764.49151,765.33588,766.1803,767.02476,767.86928,768.71384,769.55845,770.4031,771.2478,772.09253,772.9373,773.78211,774.62695,775.47183,776.31674,777.16168,778.00665,778.85165,779.69668,780.54172,781.3868,782.23189,783.077,783.92213,784.76728,785.61245,786.45762,787.30281,788.14801,788.99321,789.83843,790.68364,791.52886,792.37408,793.21931,794.06472,794.91057,795.75708,796.60446,797.4529,798.30259,799.15368,800.00631,800.86062,801.71673,802.57475,803.43478,804.29691,805.16106,806.02677,806.89363,807.76127,808.62932,809.49747,810.36542,811.2329,812.09965,812.96544,813.83006,814.6933,815.555,816.41496,817.27303,818.12903,818.98283,819.83426,820.6832,821.5295,822.37303,823.21377,824.05172,824.88688,825.71926,826.54885,827.37567,828.1997,829.02096,829.83945,830.65516,831.46811,832.27828,833.08569,833.89033,834.6922,835.49075,836.28596,837.07783,837.86638,838.65159,839.43346,840.21201,840.98722,841.75909,842.52764,843.29285,844.05472,844.81327,845.56848,846.32035,847.0689,847.81411,848.55598,849.29453,850.02974,850.76161,851.49016,852.21537,852.93724,853.65579,854.371,855.08287,855.79142,856.49663,857.1985,857.89705,858.59226,859.28413,859.97268,860.65789,861.33976,862.01831,862.69352,863.36539,864.03394,864.69915,865.36102,866.01957,866.67478,867.32665,867.9752,868.62041,869.26228,869.90083,870.53604,871.16791,871.79646,872.42167,873.04354,873.66209,874.2773,874.88917,875.49772,876.10293,876.7048,877.30335,877.89856,878.49043,879.07898,879.66419,880.24606,880.82461,881.39982,881.97169,882.54023,883.10544,883.66732,884.22586,884.78107,885.33295,885.88149,886.4267,886.96858,887.50712,888.04233,888.57421,889.10275,889.62797,890.15013,890.6695,891.1863,891.70075,892.21305,892.72338,893.23189,893.73874,894.24407,894.74801,895.25067,895.75216,896.25257,896.752,897.25053,897.74823,898.24517,898.74142,899.23703,899.73205,900.22654,900.72054,901.21409,901.70723,902.19999,902.6924,903.18449,903.6763,904.16783,904.65912,905.15019,905.64105,906.13173,906.62223,907.11257,907.60277,908.09283,908.58277,909.0726,909.56233,910.05196,910.54151,911.03098,911.52037,912.0097,912.49897,912.98819,913.47735,913.96646,914.45554,914.94457,915.43356,915.92253,916.41146,916.90037,917.38925,917.87811,918.36694,918.85576,919.34455,919.83334,920.3221,920.81085,921.29959,921.78832,922.27704,922.76575,923.25445,923.74314,924.23182,924.72049,925.20916,925.69783,926.18649,926.67514,927.16379,927.65243,928.14108,928.62971,929.11835,929.60698,930.09561,930.58424,931.07286,931.56148,932.0501,932.53872,933.02734,933.51596,934.00457,934.49318,934.9818,935.47041,935.95902,936.44763,936.93624,937.42484,937.91345,938.40206,938.89066,939.37927,939.86787,940.35648,940.84508,941.33369,941.82229,942.31089,942.7995,943.2881,943.7767,944.2653,944.75391,945.24251,945.73111,946.21971,946.70831,947.19692,947.68552,948.17412,948.66272,949.15132,949.63992,950.12852,950.61712,951.10572,951.59432,952.08292,952.57152,953.06013,953.54873,954.03733,954.52593,955.01453,955.50313,955.99173,956.48033,956.96893,957.45753,957.94613,958.43473,958.92333,959.41193,959.90053,960.38913,960.87773,961.36633,961.85493,962.34353,962.83213,963.32073,963.80933,964.29793,964.78653,965.27513,965.76373,966.25233,966.74093,967.22953,967.71813,968.20673,968.69533,969.18393,969.67253,970.16113,970.64973,971.13833,971.62693,972.11553,972.60413,973.09273,973.58133,974.06993,974.55853,975.04713,975.53573,976.02433,976.51293,977.00153,977.49013,977.97873,978.46733,978.95593,979.44453,979.93313,980.42173,980.91033,981.39893,981.88753,982.37613,982.86473,983.35333,983.84193,984.33053,984.81913,985.30773,985.79633,986.28493,986.77353,987.26213,987.75073,988.23933,988.72793,989.21653,989.70513,990.19373,990.68233,991.17093,991.65953,992.14813,992.63673,993.12533,993.61393,994.10253,994.59113,995.07973,995.56833,996.05693,996.54553,997.03413,997.52273,998.01133,998.49993,998.98853,999.47713,999.96573,1000.45433,1000.94293,1001.43153,1001.92013,1002.40873,1002.89733,1003.38593,1003.87453,1004.36313,1004.85173,1005.34033,1005.82893,1006.31753,1006.80613,1007.29473,1007.78333,1008.27193,1008.76053,1009.24913,1009.73773,1010.22633,1010.715,1011.20395,1011.69337,1012.18343,1012.67429,1013.1661,1013.65899,1014.15307,1014.64846,1015.14526,1015.64356,1016.14345,1016.64499,1017.14826,1017.65332,1018.16023,1018.66906,1019.17985,1019.69265,1020.20753,1020.72452,1021.24368,1021.76505,1022.28868,1022.8146,1023.34286,1023.8735,1024.40656,1024.94208,1025.48009,1026.0206,1026.56362,1027.10913,1027.65714,1028.20765,1028.76067,1029.31618,1029.87419,1030.4347,1030.99772,1031.56323,1032.13124,1032.70175,1033.27477,1033.85028,1034.42829,1035.0088,1035.59182,1036.17733,1036.76534,1037.35585,1037.94887,1038.54438,1039.14239,1039.7429,1040.34592,1040.95143,1041.55944,1042.16995,1042.78297,1043.39848,1044.01649,1044.637,1045.26002,1045.88553,1046.51354,1047.14405,1047.77707,1048.41258,1049.05059,1049.6911,1050.33412,1050.97963,1051.62764,1052.27815,1052.93117,1053.58668,1054.24469,1054.9052,1055.56822,1056.23373,1056.90174,1057.57225,1058.24527,1058.92078,1059.59879,1060.2793,1060.96232,1061.64783,1062.33584,1063.02635,1063.71937,1064.41488,1065.11289,1065.8134,1066.51642,1067.22193,1067.92994,1068.64045,1069.35346,1070.06898,1070.78699,1071.5075,1072.23051,1072.95603,1073.68404,1074.41455,1075.14756,1075.88308,1076.62109,1077.3616,1078.10461,1078.85013,1079.59814,1080.34865,1081.10166,1081.85718,1082.61519,1083.3757,1084.13871,1084.90423,1085.67224,1086.44275,1087.21576,1087.99128,1088.76929,1089.5498,1090.33281,1091.11833,1091.90634,1092.69685,1093.48986,1094.28538,1095.08339,1095.8839,1096.68691,1097.49243,1098.30044,1099.11095,1099.92396,1100.73948,1101.55749,1102.378,1103.20101,1104.02653,1104.85454,1105.68505,1106.51806,1107.35358,1108.19159,1109.0321,1109.87511,1110.72063,1111.56864,1112.41915,1113.27216,1114.1275,1114.98468,1115.84327,1116.70285,1117.56307,1118.42357,1119.28404,1120.14418,1121.00374,1121.86247,1122.72013,1123.57652,1124.43145,1125.28473,1126.13619,1126.98566,1127.83298,1128.678,1129.52056,1130.36054,1131.1978,1132.03221,1132.86366,1133.69202,1134.51718,1135.33905,1136.15759,1136.97279,1137.78466,1138.5932,1139.3984,1140.20027,1140.9988,1141.794,1142.58587,1143.37441,1144.15961,1144.94148,1145.72002,1146.49522,1147.26709,1148.03562,1148.80083,1149.56269,1150.32123,1151.07643,1151.8283,1152.57684,1153.32204,1154.06391,1154.80244,1155.53765,1156.26951,1156.99805,1157.72325,1158.44512,1159.16366,1159.87886,1160.59073,1161.29926,1162.00447,1162.70633,1163.40487,1164.10007,1164.79194,1165.48048,1166.16595,1166.84862,1167.52872,1168.20646,1168.88205,1169.55565,1170.22743,1170.89755,1171.56615,1172.23335,1172.89926,1173.564,1174.22767,1174.89034,1175.55211,1176.21306,1176.87324,1177.53272,1178.19157,1178.84982,1179.50755,1180.16478,1180.82155,1181.47792,1182.13391,1182.78954,1183.44486,1184.09989,1184.75465,1185.40916,1186.06345,1186.71754,1187.37143,1188.02515,1188.67872,1189.33213,1189.98541,1190.63858,1191.29162,1191.94457,1192.59742,1193.25019,1193.90287,1194.55549,1195.20803,1195.86052,1196.51295,1197.16533,1197.81766,1198.46995,1199.1222,1199.77441,1200.42659,1201.07874,1201.73086,1202.38296,1203.03503,1203.68708,1204.33912,1204.99113,1205.64313,1206.29511,1206.94708,1207.59903,1208.25097,1208.90291,1209.55483,1210.20674,1210.85865,1211.51055,1212.16244,1212.81433,1213.4662,1214.11808,1214.76995,1215.42181,1216.07367,1216.72553,1217.37738,1218.02923,1218.68108,1219.33292,1219.98477,1220.63661,1221.28844,1221.94028,1222.59211,1223.24395,1223.89578,1224.54761,1225.19943,1225.85126,1226.50309,1227.15491,1227.80674,1228.45856,1229.11039,1229.76221,1230.41403,1231.06585,1231.71767,1232.36949,1233.02131,1233.67313,1234.32495,1234.97677,1235.62859,1236.28041,1236.93222,1237.58404,1238.23586,1238.88768,1239.53949,1240.19131,1240.84313,1241.49494,1242.14676,1242.79858,1243.45039,1244.10221,1244.75403,1245.40584,1246.05766,1246.70947,1247.36129,1248.01311,1248.66492,1249.31674,1249.96855,1250.62037,1251.27218,1251.924,1252.57581,1253.22763,1253.87945,1254.53126,1255.18308,1255.83489,1256.48671,1257.13852,1257.79034,1258.44215,1259.09397,1259.74578,1260.3976,1261.04941,1261.70123,1262.35304,1263.00486,1263.65668,1264.30849,1264.96031,1265.61212,1266.26394,1266.91575,1267.56757,1268.21938,1268.8712,1269.52301,1270.17483,1270.82664,1271.47846,1272.13027,1272.78209,1273.4339,1274.08572,1274.73753,1275.38935,1276.04116,1276.69298,1277.34479,1277.99661,1278.64842,1279.30024,1279.95206,1280.60387,1281.25569,1281.9075,1282.55932,1283.21113,1283.86295,1284.51476,1285.16658,1285.81839,1286.47021,1287.12202,1287.77384,1288.42565,1289.07747,1289.72928,1290.3811,1291.03291,1291.68473,1292.33654,1292.98836,1293.64017,1294.29199,1294.9438,1295.59562,1296.24743,1296.89925,1297.55106,1298.20288,1298.85469,1299.50651,1300.15833,1300.81014,1301.46196,1302.11377,1302.76559,1303.4174,1304.06922,1304.72103,1305.37285,1306.02466,1306.67648,1307.32829,1307.98011,1308.63192,1309.28374,1309.93555,1310.58737,1311.23918,1311.891,1312.54281,1313.19463,1313.84644,1314.49826,1315.15007,1315.80189,1316.4537,1317.10552,1317.75733,1318.40915,1319.06096,1319.71278,1320.3646,1321.01641,1321.66823,1322.32004,1322.97186,1323.62367,1324.27549,1324.9273,1325.57912,1326.23093,1326.88275,1327.53456,1328.18638,1328.83819,1329.49001,1330.14182,1330.79364,1331.44566,1332.09818,1332.75148,1333.4058,1334.06137,1334.7184,1335.37708,1336.03758,1336.70007,1337.3647,1338.0316,1338.7009,1339.3727,1340.047,1340.7238,1341.40309,1342.08489,1342.76919,1343.45599,1344.14529,1344.83708,1345.53138,1346.22861,1346.92878,1347.63187,1348.33789,1349.04682,1349.75868,1350.47345,1351.19113,1351.91173,1352.63522,1353.36162,1354.09091,1354.82311,1355.55821,1356.29622,1357.03714,1357.78098,1358.52773,1359.2774,1360.03,1360.78552,1361.54396,1362.30533,1363.06964,1363.83687,1364.60705,1365.38015,1366.1562,1366.93519,1367.71711,1368.50198,1369.28979,1370.08055,1370.87425,1371.67089,1372.47049,1373.27302,1374.07851,1374.88694,1375.69833,1376.51265,1377.32993,1378.15015,1378.97332,1379.79943,1380.62849,1381.46049,1382.29529,1383.13265,1383.97236,1384.81422,1385.65805,1386.50368,1387.35096,1388.19975,1389.04993,1389.90137,1390.75397,1391.60762,1392.46224,1393.31775,1394.17405,1395.0311,1395.88881,1396.74714,1397.60602,1398.4654,1399.32524,1400.1855,1401.04613,1401.9071,1402.76838,1403.62994,1404.49174,1405.35376,1406.21597,1407.07836,1407.94091,1408.80358,1409.66638,1410.52927,1411.39224,1412.25529,1413.11839,1413.98153,1414.84471,1415.7079,1416.57111,1417.43432,1418.29753,1419.16071,1420.02388,1420.88701,1421.75011,1422.61316,1423.47616,1424.33911,1425.20199,1426.0648,1426.92754,1427.79021,1428.65279,1429.51528,1430.37768,1431.23999,1432.10219,1432.9643,1433.82629,1434.68817,1435.54994,1436.41159,1437.27313,1438.13455,1438.99588,1439.85712,1440.71828,1441.57936,1442.44037,1443.30132,1444.16221,1445.02304,1445.88383,1446.74458,1447.60528,1448.46594,1449.32657,1450.18717,1451.04774,1451.90828,1452.7688,1453.62929,1454.48977,1455.35023,1456.21067,1457.07109,1457.9315,1458.79189,1459.65228,1460.51265,1461.37301,1462.23337,1463.09371,1463.95405,1464.81438,1465.6747,1466.53502,1467.39533,1468.25563,1469.11593,1469.97623,1470.83652,1471.69681,1472.5571,1473.41738,1474.27766,1475.13794,1475.99822,1476.85849,1477.71876,1478.57903,1479.4393,1480.29957,1481.15983,1482.0201,1482.88036,1483.74062,1484.60088,1485.46114,1486.3214,1487.18166,1488.04191,1488.90217,1489.76243,1490.62268,1491.48294,1492.34319,1493.20345,1494.0637,1494.92396,1495.78421,1496.64446,1497.50472,1498.36497,1499.22522,1500.08547,1500.94573,1501.80598,1502.66623,1503.52648,1504.38673,1505.24698,1506.10723,1506.96749,1507.82785,1508.68859,1509.54992,1510.41205,1511.27516,1512.13944,1513.00504,1513.8721,1514.74076,1515.61113,1516.48333,1517.35745,1518.2336,1519.11184,1519.99227,1520.87494,1521.75992,1522.64728,1523.53706,1524.42931,1525.32406,1526.22132,1527.12107,1528.02333,1528.92808,1529.83533,1530.74509,1531.65734,1532.57209,1533.48935,1534.4091,1535.33135,1536.25611,1537.18336,1538.11311,1539.04537,1539.98012,1540.91737,1541.85679,1542.7979,1543.74027,1544.68352,1545.62727,1546.57121,1547.51501,1548.45839,1549.40111,1550.34291,1551.28358,1552.22291,1553.16072,1554.09684,1555.03111,1555.96338,1556.89353,1557.82142,1558.74694,1559.67,1560.59048,1561.50832,1562.42342,1563.3357,1564.24511,1565.15157,1566.05504,1566.95544,1567.85274,1568.74689,1569.63785,1570.52557,1571.41003,1572.29118,1573.169,1574.04349,1574.91465,1575.78247,1576.64696,1577.50812,1578.36594,1579.22043,1580.07158,1580.91941,1581.7639,1582.60505,1583.44287,1584.27736,1585.10852,1585.93634,1586.76083,1587.58199,1588.39981,1589.2143,1590.02545,1590.83328,1591.63776,1592.43892,1593.23674,1594.03123,1594.82239,1595.61021,1596.3947,1597.17585,1597.95368,1598.72817,1599.49932,1600.26714,1601.03163,1601.79279,1602.55061,1603.3051,1604.05626,1604.80408,1605.54857,1606.28972,1607.02758,1607.7624,1608.49444,1609.22395,1609.95111,1610.67614,1611.39921,1612.12049,1612.84011,1613.55823,1614.27496,1614.99042,1615.70472,1616.41796,1617.13021,1617.84157,1618.55211,1619.2619,1619.97099,1620.67946,1621.38734,1622.09469,1622.80156,1623.50798,1624.21399,1624.91962,1625.62491,1626.32989,1627.03457,1627.73899,1628.44317,1629.14713,1629.85088,1630.55444,1631.25784,1631.96107,1632.66416,1633.36712,1634.06996,1634.77269,1635.47531,1636.17784,1636.88029,1637.58266,1638.28496,1638.98719,1639.68936,1640.39147,1641.09354,1641.79555,1642.49753,1643.19946,1643.90136,1644.60323,1645.30507,1646.00688,1646.70866,1647.41042,1648.11216,1648.81389,1649.51559,1650.21727,1650.91895,1651.6206,1652.32225,1653.02388,1653.7255,1654.42712,1655.12872,1655.83032,1656.53191,1657.23349,1657.93506,1658.63663,1659.3382,1660.03976,1660.74131,1661.44286,1662.14441,1662.84595,1663.54749,1664.24903,1664.95057,1665.6521,1666.35363,1667.05516,1667.75668,1668.45821,1669.15973,1669.86126,1670.56278,1671.2643,1671.96581,1672.66733,1673.36885,1674.07036,1674.77188,1675.47339,1676.17491,1676.87642,1677.57793,1678.27944,1678.98095,1679.68246,1680.38397,1681.08548,1681.78699,1682.4885,1683.19001,1683.89152,1684.59303,1685.29454,1685.99605,1686.69756,1687.39906,1688.10057,1688.80208,1689.50359,1690.20509,1690.9066,1691.60811,1692.30962,1693.01112,1693.71263,1694.41414,1695.11564,1695.81715,1696.51866,1697.22017,1697.92167,1698.62318,1699.32469,1700.02619,1700.7277,1701.4292,1702.13071,1702.83222,1703.53372,1704.23523,1704.93674,1705.63824,1706.33975,1707.04126,1707.74276,1708.44427,1709.14578,1709.84728,1710.54879,1711.25029,1711.9518,1712.65331,1713.35481,1714.05632,1714.75783,1715.45933,1716.16084,1716.86234,1717.56385,1718.26536,1718.96686,1719.66837,1720.36988,1721.07138,1721.77289,1722.47439,1723.1759,1723.87741,1724.57891,1725.28042,1725.98193,1726.68343,1727.38494,1728.08644,1728.78795,1729.48946,1730.19096,1730.89247,1731.59398,1732.29548,1732.99699,1733.69849,1734.4,1735.10151,1735.80301,1736.50452,1737.20603,1737.90753,1738.60904,1739.31054,1740.01205,1740.71356,1741.41506,1742.11657,1742.81808,1743.51958,1744.22109,1744.92259,1745.6241,1746.32561,1747.02711,1747.72862,1748.43013,1749.13163,1749.83314,1750.53464,1751.23615,1751.93766,1752.63916,1753.34067,1754.04217,1754.74368,1755.44519,1756.14669,1756.8482,1757.54971,1758.25121,1758.95272,1759.65422,1760.35573,1761.05724,1761.75874,1762.46025,1763.16176,1763.86326,1764.56477,1765.26627,1765.96778,1766.66929,1767.37079,1768.0723,1768.77381,1769.47531,1770.17682,1770.87832,1771.57983,1772.28134,1772.98284,1773.68435,1774.38586,1775.08736,1775.78887,1776.49037,1777.19188,1777.89339,1778.59489,1779.2964,1779.9979,1780.69941,1781.40092,1782.10242,1782.80393,1783.50544,1784.20694,1784.90845,1785.60995,1786.31146,1787.01297,1787.71447,1788.41598,1789.11749,1789.81899,1790.5205,1791.222,1791.92351,1792.62502,1793.32652,1794.02803,1794.72954,1795.43104,1796.13255,1796.83405,1797.53556,1798.23707,1798.93857,1799.64008,1800.34159,1801.04329,1801.74549,1802.44849,1803.15253,1803.85786,1804.56469,1805.27321,1805.98361,1806.69622,1807.41116,1808.12854,1808.84845,1809.57099,1810.29613,1811.02386,1811.75418,1812.48707,1813.22253,1813.96054,1814.7011,1815.4442,1816.18982,1816.93797,1817.68863,1818.44181,1819.19748,1819.95565,1820.71632,1821.47949,1822.24516,1823.01333,1823.784,1824.55717,1825.33285,1826.11102,1826.89169,1827.67486,1828.46053,1829.2487,1830.03937,1830.83254,1831.62822,1832.42639,1833.22706,1834.03023,1834.8359,1835.64407,1836.45474,1837.26791,1838.08359,1838.90176,1839.72243,1840.5456,1841.37127,1842.19944,1843.03011,1843.86328,1844.69896,1845.53713,1846.3778,1847.22097,1848.06664,1848.91481,1849.76548,1850.61865,1851.47432,1852.3325,1853.19317,1854.05634,1854.92201,1855.79018,1856.66085,1857.53402,1858.40969,1859.28787,1860.16855,1861.05175,1861.93747,1862.82572,1863.71651,1864.60984,1865.50574,1866.40419,1867.30522,1868.20884,1869.11505,1870.02386,1870.9353,1871.84936,1872.76606,1873.68542,1874.60744,1875.53215,1876.45955,1877.38967,1878.32251,1879.2581,1880.19645,1881.13758,1882.08151,1883.02799,1883.97656,1884.92676,1885.8782,1886.83051,1887.78334,1888.7364,1889.68939,1890.64207,1891.59419,1892.54555,1893.49593,1894.44515,1895.39303,1896.33941,1897.28415,1898.22709,1899.16811,1900.10709,1901.0439,1901.97845,1902.91085,1903.84129,1904.76994,1905.69697,1906.62254,1907.54676,1908.46977,1909.39167,1910.31257,1911.23256,1912.15172,1913.07013,1913.98786,1914.90497,1915.82151,1916.73755,1917.65312,1918.56827,1919.48303,1920.39745,1921.31155,1922.22536,1923.1389,1924.05221,1924.96529,1925.87817,1926.79087,1927.70339,1928.61575,1929.52797,1930.44005,1931.352,1932.26384,1933.17556,1934.08717,1934.99868,1935.91009,1936.82141,1937.73263,1938.64376,1939.55481,1940.46577,1941.37663,1942.28742,1943.19811,1944.10872,1945.01923,1945.92965,1946.83999,1947.75022,1948.66036,1949.57039,1950.48032,1951.39015,1952.29986,1953.20945,1954.11893,1955.02828,1955.9375,1956.84659,1957.75554,1958.66434,1959.573,1960.48149,1961.38982,1962.29798,1963.20596,1964.11376,1965.02136,1965.92876,1966.83595,1967.74293,1968.64967,1969.55618,1970.46244,1971.36845,1972.27418,1973.17964,1974.08481,1974.98968,1975.89423,1976.79845,1977.70234,1978.60588,1979.50906,1980.41189,1981.31435,1982.21649,1983.11831,1984.01986,1984.92116,1985.82222,1986.72306,1987.62371,1988.52418,1989.42448,1990.32463,1991.22464,1992.12453,1993.02429,1993.92396,1994.82352,1995.72299,1996.62238,1997.5217,1998.42094,1999.32012,2000.21925,2001.11832,2002.01734,2002.91631,2003.81525,2004.71415,2005.61301,2006.51184,2007.41064,2008.30942,2009.20817,2010.1069,2011.00561,2011.9043,2012.80297,2013.69831,2014.59032,2015.47899,2016.36433,2017.24634,2018.12501,2019.00035,2019.87235,2020.74103,2021.60637,2022.46837,2023.32705,2024.18238,2025.03439,2025.88306,2026.7284,2027.57041,2028.40908,2029.24442,2030.07643,2030.9051,2031.73044,2032.55245,2033.37112,2034.18646,2034.99846,2035.80714,2036.61248,2037.41448,2038.21315,2039.00849,2039.8005,2040.58917,2041.37451,2042.15652,2042.93519,2043.71053,2044.48254,2045.25121,2046.01655,2046.77855,2047.53723,2048.29257,2049.04457,2049.79324,2050.53858,2051.28059,2052.01926,2052.7546,2053.48661,2054.21528,2054.94062,2055.66263,2056.3813,2057.09664,2057.80864,2058.51732,2059.22266,2059.92466,2060.62334,2061.31868,2062.01068,2062.69935,2063.38469,2064.0667,2064.74537,2065.42071,2066.09272,2066.76139,2067.42673,2068.08874,2068.74741,2069.40275,2070.05475,2070.70343,2071.34877,2071.99077,2072.62944,2073.26478,2073.89679,2074.52546,2075.1508,2075.77281,2076.39148,2077.00682,2077.61883,2078.2275,2078.83284,2079.43484,2080.03352,2080.62886,2081.22086,2081.80954,2082.39487,2082.97688,2083.55555,2084.13089,2084.7029,2085.27157,2085.83691,2086.39892,2086.95771,2087.51357,2088.06673,2088.61742,2089.16584,2089.71218,2090.25663,2090.79932,2091.34042,2091.88005,2092.41834,2092.95539,2093.49131,2094.0262,2094.56014,2095.09321,2095.62549,2096.15703,2096.6879,2097.21816,2097.74785,2098.27703,2098.80573,2099.334,2099.86188,2100.38939,2100.91656,2101.44343,2101.97002,2102.49635,2103.02244,2103.54832,2104.074,2104.5995,2105.12483,2105.65001,2106.17505,2106.69996,2107.22475,2107.74944,2108.27403,2108.79852,2109.32294,2109.84727,2110.37154,2110.89575,2111.41989,2111.94398,2112.46802,2112.99202,2113.51598,2114.03989,2114.56378,2115.08763,2115.61145,2116.13524,2116.65901,2117.18276,2117.70649,2118.23019,2118.75389,2119.27756,2119.80122,2120.32487,2120.8485,2121.37213,2121.89574,2122.41934,2122.94294,2123.46652,2123.9901,2124.51368,2125.03725,2125.56081,2126.08436,2126.60791,2127.13146,2127.65501,2128.17855,2128.70208,2129.22562,2129.74915,2130.27267,2130.7962,2131.31972,2131.84325,2132.36677,2132.89028,2133.4138,2133.93732,2134.46083,2134.98434,2135.50785,2136.03136,2136.55487,2137.07838,2137.60189,2138.1254,2138.64891,2139.17241,2139.69592,2140.21942,2140.74293,2141.26643,2141.78994,2142.31344,2142.83695,2143.36045,2143.88395,2144.40745,2144.93096,2145.45446,2145.97796,2146.50146,2147.02496,2147.54847,2148.07197,2148.59547,2149.11897,2149.64247,2150.16597,2150.68947,2151.21297,2151.73647,2152.25998,2152.78348,2153.30698,2153.83048,2154.35398,2154.87748,2155.40098,2155.92448,2156.44798,2156.97148,2157.49498,2158.01848,2158.54198,2159.06548,2159.58898,2160.11248,2160.63598,2161.15948,2161.68298,2162.20648,2162.72998,2163.25348,2163.77698,2164.30048,2164.82398,2165.34748,2165.87098,2166.39448,2166.91798,2167.44148,2167.96498,2168.48848,2169.01198,2169.53548,2170.05898,2170.58248,2171.10598,2171.62948,2172.15298,2172.67648,2173.19998,2173.72348,2174.24698,2174.77048,2175.29398,2175.81748,2176.34098,2176.86448,2177.38798,2177.91148,2178.43498,2178.95848,2179.48198,2180.00548,2180.52898,2181.05248,2181.57598,2182.09948,2182.62298,2183.14648,2183.66998,2184.19348,2184.71698,2185.24048,2185.76398,2186.28748,2186.81098,2187.33448,2187.85798,2188.38148,2188.90498,2189.42848,2189.95198,2190.47548,2190.99898,2191.52248,2192.04598,2192.56948,2193.09298,2193.61648,2194.13998,2194.66348,2195.18698,2195.71048,2196.23398,2196.75748,2197.28098,2197.80448,2198.32798,2198.85148,2199.37498,2199.89848,2200.42198,2200.94548,2201.46898,2201.99248,2202.51598,2203.03948,2203.56298,2204.08648,2204.60998,2205.13348,2205.65698,2206.18048,2206.70398,2207.22748,2207.75098,2208.27448,2208.79798,2209.32148,2209.84498,2210.36848,2210.89198,2211.41548,2211.93898,2212.46248,2212.98598,2213.50948,2214.03298,2214.55648,2215.07998,2215.60348,2216.12698,2216.65048,2217.17398,2217.69748,2218.22098,2218.74448,2219.26798,2219.79148,2220.31498,2220.83848,2221.36198,2221.88548,2222.40898,2222.93248,2223.45598,2223.97948,2224.50298,2225.02648,2225.54998,2226.07348,2226.59698,2227.12048,2227.64398,2228.16748,2228.69098,2229.21448,2229.73798,2230.26148,2230.78498,2231.30848,2231.83198,2232.35548,2232.87898,2233.40248,2233.92598,2234.44948,2234.97298,2235.49648,2236.01998,2236.54348,2237.06698,2237.59048,2238.11398,2238.63748,2239.16098,2239.68448,2240.20798,2240.73148,2241.25498,2241.77848,2242.30198,2242.82548,2243.34904,2243.87286,2244.39715,2244.92209,2245.44784,2245.97457,2246.50241,2247.0315,2247.56197,2248.09394,2248.62752,2249.1628,2249.69989,2250.23887,2250.77983,2251.32285,2251.86801,2252.41537,2252.965,2253.51697,2254.07134,2254.62816,2255.18748,2255.7493,2256.31362,2256.88044,2257.44976,2258.02158,2258.5959,2259.17272,2259.75204,2260.33387,2260.91819,2261.50501,2262.09433,2262.68615,2263.28047,2263.87729,2264.47661,2265.07843,2265.68275,2266.28957,2266.89889,2267.51071,2268.12504,2268.74186,2269.36118,2269.983,2270.60732,2271.23414,2271.86346,2272.49528,2273.1296,2273.76642,2274.40574,2275.04756,2275.69188,2276.33871,2276.98803,2277.63985,2278.29417,2278.95099,2279.61031,2280.27213,2280.93645,2281.60351,2282.27332,2282.94587,2283.62119,2284.29926,2284.98011,2285.66373,2286.35014,2287.03934,2287.73133,2288.42613,2289.12373,2289.82416,2290.52741,2291.2335,2291.94243,2292.65422,2293.36886,2294.08637,2294.80676,2295.53004,2296.25621,2296.9853,2297.7173,2298.45224,2299.19011,2299.93094,2300.67475,2301.42153,2302.1713,2302.92409,2303.67988,2304.43871,2305.20058,2305.96549,2306.73347,2307.50452,2308.27864,2309.05586,2309.83618,2310.6196,2311.40615,2312.19582,2312.98862,2313.78457,2314.58367,2315.38592,2316.19135,2316.99994,2317.81172,2318.62668,2319.44483,2320.26619,2321.09075,2321.91852,2322.74951,2323.58372,2324.42117,2325.26184,2326.10576,2326.95292,2327.80332,2328.65698,2329.5139,2330.37408,2331.23752,2332.10424,2332.97423,2333.84749,2334.72403,2335.60386,2336.48697,2337.37338,2338.26307,2339.15606,2340.05235,2340.95193,2341.85482,2342.76101,2343.67051,2344.58331,2345.49943,2346.41885,2347.34153,2348.26691,2349.19448,2350.12377,2351.05435,2351.98582,2352.91782,2353.84999,2354.78205,2355.71369,2356.64465,2357.5747,2358.50361,2359.43116,2360.35719,2361.2815,2362.20394,2363.12436,2364.04262,2364.9586,2365.87233,2366.784,2367.69377,2368.60181,2369.50826,2370.41324,2371.31687,2372.21927,2373.12052,2374.02074,2374.91998,2375.81834,2376.71589,2377.61268,2378.50877,2379.40422,2380.29907,2381.19337,2382.08716,2382.98048,2383.87335,2384.76581,2385.65788,2386.54959,2387.44096,2388.33201,2389.22276,2390.11322,2391.00341,2391.89334,2392.78302,2393.67246,2394.56167,2395.45065,2396.33941,2397.22797,2398.11633,2399.00451,2399.89254,2400.78042,2401.66816,2402.55577,2403.44327,2404.33066,2405.21795,2406.10515,2406.99227,2407.8793,2408.76626,2409.65315,2410.53998,2411.42674,2412.31344,2413.20009,2414.08668,2414.97322,2415.85971,2416.74615,2417.63254,2418.51888,2419.40518,2420.29143,2421.17763,2422.06379,2422.9499,2423.83596,2424.72198,2425.60794,2426.49386,2427.37973,2428.26555,2429.15131,2430.03702,2430.92268,2431.80827,2432.69381,2433.57929,2434.4647,2435.35005,2436.23533,2437.12054,2438.00568,2438.89074,2439.77572,2440.66063,2441.54544,2442.43017,2443.31481,2444.19936,2445.0838,2445.96815,2446.85238,2447.73651,2448.62053,2449.50442,2450.38819,2451.27184,2452.15535,2453.03873,2453.92196,2454.80505,2455.68798,2456.57076,2457.45337,2458.33582,2459.21809,2460.10018,2460.98209,2461.86382,2462.74534,2463.62669,2464.50787,2465.3889,2466.2698,2467.15056,2468.03121,2468.91175,2469.79219,2470.67255,2471.55282,2472.43302,2473.31314,2474.19321,2475.07321,2475.95317,2476.83307,2477.71293,2478.59275,2479.47253,2480.35227,2481.23199,2482.11167,2482.99133,2483.87096,2484.75058,2485.63017,2486.50974,2487.3893,2488.26884,2489.14836,2490.02787,2490.90737,2491.78686,2492.66634,2493.54581,2494.42527,2495.30473,2496.18417,2497.06361,2497.94304,2498.82247,2499.70189,2500.58131,2501.46073,2502.34014,2503.21954,2504.09894,2504.97834,2505.85774,2506.73714,2507.61653,2508.49592,2509.37531,2510.25469,2511.13408,2512.01346,2512.89284,2513.77222,2514.6516,2515.53098,2516.41036,2517.28974,2518.16911,2519.04849,2519.92786,2520.80723,2521.68661,2522.56598,2523.44535,2524.32472,2525.20409,2526.08346,2526.96283,2527.8422,2528.72157,2529.60094,2530.48031,2531.35968,2532.23905,2533.11842,2533.99779,2534.87716,2535.75653,2536.63589,2537.51526,2538.39463,2539.274,2540.15337,2541.03273,2541.9121,2542.79147,2543.67084,2544.5502,2545.42957,2546.30894,2547.1883,2548.06767,2548.94704,2549.82641,2550.70577,2551.58514,2552.46453,2553.3442,2554.22439,2555.10531,2555.98715,2556.8701,2557.75431,2558.63993,2559.52711,2560.41596,2561.3066,2562.19914,2563.09366,2563.99025,2564.889,2565.78997,2566.69324,2567.59885,2568.50688,2569.41736,2570.33034,2571.24582,2572.16381,2573.08429,2574.00727,2574.93275,2575.86073,2576.79122,2577.7242,2578.65968,2579.59766,2580.53796,2581.48009,2582.42361,2583.36812,2584.31325,2585.25866,2586.20403,2587.14906,2588.09351,2589.03711,2589.97964,2590.9209,2591.8607,2592.79885,2593.7352,2594.6696,2595.60191,2596.532,2597.45977,2598.38509,2599.30787,2600.22803,2601.14548,2602.06013,2602.97193,2603.88081,2604.7867,2605.68955,2606.58931,2607.48593,2608.37937,2609.26959,2610.15656,2611.04023,2611.92058,2612.79767,2613.67175,2614.54309,2615.41192,2616.27843,2617.14283,2618.0053,2618.86598,2619.72503,2620.5826,2621.43879,2622.29373,2623.14751,2624.00025,2624.85201,2625.70289,2626.55296,2627.40228,2628.25093,2629.09894,2629.94638,2630.7933,2631.63973,2632.48573,2633.33131,2634.17653,2635.0214,2635.86597,2636.71025,2637.55426,2638.39804,2639.2416,2640.08495,2640.92814,2641.77119,2642.61412,2643.45695,2644.29971,2645.14242,2645.98509,2646.82773,2647.67036,2648.513,2649.35564,2650.1983,2651.041,2651.88373,2652.7265,2653.56932,2654.41219,2655.25512,2656.09812,2656.94117,2657.78429,2658.62749,2659.47075,2660.31408,2661.15749,2662.00097,2662.84452,2663.68815,2664.53185,2665.37562,2666.21947,2667.06339,2667.90738,2668.75144,2669.59557,2670.43977,2671.28404,2672.12837,2672.97277,2673.81723,2674.66175,2675.50633,2676.35096,2677.19566,2678.04041,2678.88521,2679.73006,2680.57496,2681.41991,2682.26491,2683.10995,2683.95503,2684.80015,2685.64531,2686.4905,2687.33574,2688.181,2689.02629,2689.87162,2690.71697,2691.56235,2692.40775,2693.25317,2694.09861,2694.94407,2695.78955,2696.63504,2697.48054,2698.32605,2699.17157,2700.0171,2700.86264,2701.70817,2702.55371,2703.39925,2704.24478,2705.09031,2705.93584,2706.78135,2707.62686,2708.47235,2709.31783,2710.16329,2711.00874,2711.85416,2712.69957,2713.54495,2714.3903,2715.23562,2716.08092,2716.92618,2717.77141,2718.6166,2719.46176,2720.30687,2721.15194,2721.99697,2722.84195,2723.68687,2724.53175,2725.37657,2726.22134,2727.06605,2727.9107,2728.75528,2729.5998,2730.44427,2731.28869,2732.13307,2732.97742,2733.82174,2734.66605,2735.51034,2736.35462,2737.1989,2738.04317,2738.88745,2739.73172,2740.57601,2741.4203,2742.2646,2743.10892,2743.95324,2744.79758,2745.64194,2746.48631,2747.33069,2748.17509,2749.0195,2749.86394,2750.70838,2751.55284,2752.39732,2753.24181,2754.08631,2754.93083,2755.77536,2756.6199,2757.46445,2758.30902,2759.15359,2759.99817,2760.84276,2761.68736,2762.53196,2763.37656,2764.22117,2765.06579,2765.9104,2766.75501,2767.59962,2768.44423,2769.28884,2770.13344,2770.97804,2771.82263,2772.66721,2773.51178,2774.35634,2775.20089,2776.04542,2776.88994,2777.73445,2778.57893,2779.4234,2780.26785,2781.11228,2781.95668,2782.80114,2783.64592,2784.49123,2785.33729,2786.18429,2787.03241,2787.88179,2788.73259,2789.58494,2790.43896,2791.29476,2792.15244,2793.01209,2793.87379,2794.73762,2795.60365,2796.47194,2797.34255,2798.21554,2799.09094,2799.96881,2800.84917,2801.73208,2802.61756,2803.50563,2804.39632,2805.28962,2806.18552,2807.08401,2807.98509,2808.88874,2809.79496,2810.70374,2811.61506,2812.52892,2813.44531,2814.36422,2815.28564,2816.20956,2817.13598,2818.0649,2818.99592,2819.92859,2820.86249,2821.79721,2822.7324,2823.66774,2824.60291,2825.53764,2826.47166,2827.40475,2828.33669,2829.26727,2830.1963,2831.12363,2832.04909,2832.97253,2833.89384,2834.81287,2835.72953,2836.64371,2837.55531,2838.46425,2839.37044,2840.27381,2841.17429,2842.07182,2842.96635,2843.85781,2844.74616,2845.63135,2846.51335,2847.3921,2848.26758,2849.13975,2850.00859,2850.87409,2851.73626,2852.5951,2853.4506,2854.30277,2855.15161,2855.99711,2856.83928,2857.67811,2858.51362,2859.34579,2860.17462,2861.00012,2861.82229,2862.64113,2863.45663,2864.2688,2865.07764,2865.88314,2866.68531,2867.48415,2868.27965,2869.07182,2869.86065,2870.64616,2871.42833,2872.20716,2872.98266,2873.75483,2874.52367,2875.28917,2876.05134,2876.81018,2877.56568,2878.31785,2879.06669,2879.81219,2880.55436,2881.29319,2882.0287,2882.76087,2883.4897,2884.2152,2884.93737,2885.65621,2886.37171,2887.08388,2887.79272,2888.49822,2889.20039,2889.89923,2890.59473,2891.2869,2891.97573,2892.66124,2893.3434,2894.02224,2894.69774,2895.36991,2896.03875,2896.70425,2897.36661,2898.02608,2898.68291,2899.33732,2899.98951,2900.63966,2901.28794,2901.93452,2902.57952,2903.22309,2903.86534,2904.50639,2905.14632,2905.78524,2906.42324,2907.06037,2907.69673,2908.33237,2908.96735,2909.60173,2910.23556,2910.86888,2911.50174,2912.13418,2912.76622,2913.39791,2914.02926,2914.66032,2915.29111,2915.92164,2916.55194,2917.18203,2917.81192,2918.44164,2919.07119,2919.70059,2920.32986,2920.959,2921.58802,2922.21694,2922.84576,2923.4745,2924.10315,2924.73173,2925.36024,2925.98868,2926.61707,2927.24541,2927.8737,2928.50194,2929.13014,2929.75831,2930.38644,2931.01454,2931.64261,2932.27066,2932.89868,2933.52668,2934.15466,2934.78262,2935.41056,2936.03849,2936.66641,2937.29431,2937.9222,2938.55007,2939.17794,2939.8058,2940.43365,2941.06149,2941.68933,2942.31716,2942.94498,2943.5728,2944.20061,2944.82842,2945.45622,2946.08402,2946.71181,2947.33961,2947.9674,2948.59518,2949.22297,2949.85075,2950.47853,2951.10631,2951.73408,2952.36186,2952.98963,2953.6174,2954.24517,2954.87294,2955.50071,2956.12848,2956.75625,2957.38401,2958.01178,2958.63954,2959.2673,2959.89507,2960.52283,2961.15059,2961.77835,2962.40611,2963.03388,2963.66164,2964.2894,2964.91716,2965.54492,2966.17268,2966.80043,2967.42819,2968.05595,2968.68371,2969.31147,2969.93923,2970.56699,2971.19474,2971.8225,2972.45026,2973.07802,2973.70578,2974.33353,2974.96129,2975.58905,2976.21681,2976.84456,2977.47232,2978.10008,2978.72784,2979.35559,2979.98335,2980.61111,2981.23886,2981.86662,2982.49438,2983.12214,2983.74989,2984.37765,2985.00541,2985.63316,2986.26092,2986.88868,2987.51643,2988.14419,2988.77195,2989.3997,2990.02746,2990.65522,2991.28298,2991.91073,2992.53849,2993.16625,2993.794,2994.42176,2995.04952,2995.67727,2996.30503,2996.93279,2997.56054,2998.1883,2998.81606,2999.44381,3000.07157,3000.69933,3001.32709,3001.95484,3002.5826,3003.21036,3003.83811,3004.46587,3005.09363,3005.72138,3006.34914,3006.9769,3007.60465,3008.23241,3008.86017,3009.48792,3010.11568,3010.74344,3011.37119,3011.99895,3012.62671,3013.25446,3013.88222,3014.50998,3015.13773,3015.76549,3016.39325,3017.02101,3017.64876,3018.27652,3018.90428,3019.53203,3020.15979,3020.78755,3021.4153,3022.04306,3022.67082,3023.29857,3023.92633,3024.55409,3025.18184,3025.8096,3026.43736,3027.06511,3027.69287,3028.32063,3028.94838,3029.57614,3030.2039,3030.83166,3031.45941,3032.08717,3032.71493,3033.34268,3033.97044,3034.5982,3035.22595,3035.85371,3036.48147,3037.10922,3037.73698,3038.36474,3038.99249,3039.62025,3040.24801,3040.87576,3041.50352,3042.13128,3042.75903,3043.38679,3044.01455,3044.6423,3045.27006,3045.89782,3046.52558,3047.15333,3047.78109,3048.40885,3049.0366,3049.66436,3050.29212,3050.91987,3051.54763,3052.17539,3052.80314,3053.4309,3054.05866,3054.68641,3055.31417,3055.94193,3056.56968,3057.19744,3057.8252,3058.45295,3059.08071,3059.70847,3060.33622,3060.96398,3061.59174,3062.2195,3062.84725,3063.47501,3064.10277,3064.73052,3065.35828,3065.98604,3066.61379,3067.24155,3067.86931,3068.49706,3069.12482,3069.75258,3070.38033,3071.00809,3071.63585,3072.2636,3072.89136,3073.51912,3074.14687,3074.77463,3075.40239,3076.03014,3076.6579,3077.28566,3077.91342,3078.54117,3079.16893,3079.79669,3080.42444,3081.0522,3081.67996,3082.30771,3082.93547,3083.56323,3084.19098,3084.81874,3085.4465,3086.07425,3086.70201,3087.32977,3087.95752,3088.58528,3089.21304,3089.84079,3090.46855,3091.09631,3091.7241,3092.35222,3092.98095,3093.61053,3094.2412,3094.87317,3095.50664,3096.14178,3096.77876,3097.41773,3098.05883,3098.7022,3099.34795,3099.99618,3100.64692,3101.30016,3101.95589,3102.61413,3103.27487,3103.9381,3104.60384,3105.27208,3105.94281,3106.61605,3107.29178,3107.97002,3108.65076,3109.33399,3110.01973,3110.70797,3111.3987,3112.09194,3112.78768,3113.48591,3114.18665,3114.88989,3115.59562,3116.30386,3117.01459,3117.72783,3118.44357,3119.1618,3119.88254,3120.60578,3121.33151,3122.05975,3122.79049,3123.52372,3124.25946,3124.9977,3125.73843,3126.48167,3127.2274,3127.97564,3128.72638,3129.47961,3130.23535,3130.99359,3131.75432,3132.51756,3133.28331,3134.05159,3134.82241,3135.59563,3136.37107,3137.14856,3137.92794,3138.70908,3139.49184,3140.2761,3141.06176,3141.84873,3142.6369,3143.4262,3144.21656,3145.0079,3145.80015,3146.59327,3147.38718,3148.18184,3148.9772,3149.77322,3150.56985,3151.36706,3152.1648,3152.96306,3153.7618,3154.56099,3155.3606,3156.16061,3156.961,3157.76175,3158.56283,3159.36424,3160.16595,3160.96795,3161.77022,3162.57274,3163.37552,3164.17853,3164.98176,3165.7852,3166.58884,3167.39268,3168.1967,3169.0009,3169.80526,3170.60978,3171.41446,3172.21928,3173.02424,3173.82933,3174.63455,3175.4399,3176.24536,3177.05093,3177.8566,3178.66238,3179.46826,3180.27422,3181.08028,3181.88642,3182.69264,3183.49893,3184.3053,3185.11174,3185.91823,3186.72479,3187.53141,3188.33808,3189.1448,3189.95157,3190.75838,3191.56522,3192.37211,3193.17902,3193.98597,3194.79294,3195.59993,3196.40694,3197.21396,3198.021,3198.82804,3199.63508,3200.44213,3201.24916,3202.05619,3202.86321,3203.67021,3204.47719,3205.28415,3206.09108,3206.89797,3207.70482,3208.51163,3209.3184,3210.12511,3210.93176,3211.73835,3212.54488,3213.35133,3214.1577,3214.96399,3215.7702,3216.57633,3217.38239,3218.1884,3218.99435,3219.80027,3220.60616,3221.41202,3222.21786,3223.02369,3223.8295,3224.6353,3225.4411,3226.24689,3227.05269,3227.85848,3228.66427,3229.47006,3230.27585,3231.08164,3231.88743,3232.69322,3233.49901,3234.3048,3235.11059,3235.91637,3236.72215,3237.52792,3238.33368,3239.13943,3239.94517,3240.7509,3241.55661,3242.3623,3243.16798,3243.97363,3244.77927,3245.58487,3246.39046,3247.19601,3248.00153,3248.80702,3249.61247,3250.41788,3251.22326,3252.02859,3252.83388,3253.63913,3254.44432,3255.24947,3256.05456,3256.85959,3257.66457,3258.46949,3259.27435,3260.07914,3260.88386,3261.68525,3262.48331,3263.27803,3264.06942,3264.85748,3265.64221,3266.4236,3267.20165,3267.97638,3268.74777,3269.51583,3270.28055,3271.04194,3271.8,3272.55472,3273.30611,3274.05417,3274.79889,3275.54029,3276.27834,3277.01307,3277.74446,3278.47252,3279.19724,3279.91863,3280.63669,3281.35141,3282.0628,3282.77086,3283.47558,3284.17697,3284.87503,3285.56976,3286.26115,3286.9492,3287.63393,3288.31532,3288.99338,3289.6681,3290.33949,3291.00755,3291.67227,3292.33366,3292.99172,3293.64645,3294.29784,3294.94589,3295.59062,3296.23201,3296.87007,3297.50479,3298.13618,3298.76424,3299.38896,3300.01035,3300.62841,3301.24314,3301.85453,3302.46258,3303.06731,3303.6687,3304.26676,3304.86148,3305.45287,3306.04093,3306.62565,3307.20704,3307.7851,3308.35982,3308.93122,3309.49927,3310.064,3310.62539,3311.18344,3311.73817,3312.28956,3312.83762,3313.38234,3313.92384,3314.46239,3314.99823,3315.53159,3316.06267,3316.59166,3317.11874,3317.64407,3318.1678,3318.69005,3319.21095,3319.73061,3320.24914,3320.76663,3321.28317,3321.79883,3322.31369,3322.82781,3323.34127,3323.8541,3324.36638,3324.87813,3325.38941,3325.90025,3326.41069,3326.92077,3327.43051,3327.93994,3328.44909,3328.95798,3329.46664,3329.97508,3330.48332,3330.99138,3331.49927,3332.007,3332.5146,3333.02207,3333.52942,3334.03666,3334.5438,3335.05085,3335.55782,3336.06471,3336.57153,3337.07828,3337.58498,3338.09163,3338.59822,3339.10477,3339.61128,3340.11775,3340.62418,3341.13058,3341.63695,3342.1433,3342.64962,3343.15592,3343.6622,3344.16846,3344.6747,3345.18093,3345.68714,3346.19333,3346.69952,3347.20569,3347.71186,3348.21801,3348.72416,3349.23029,3349.73642,3350.24255,3350.74866,3351.25478,3351.76088,3352.26699,3352.77308,3353.27918,3353.78527,3354.29135,3354.79744,3355.30352,3355.8096,3356.31567,3356.82175,3357.32782,3357.83389,3358.33996,3358.84602,3359.35209,3359.85815,3360.36421,3360.87028,3361.37634,3361.8824,3362.38846,3362.89451,3363.40057,3363.90663,3364.41269,3364.91874,3365.4248,3365.93085,3366.43691,3366.94296,3367.44901,3367.95507,3368.46112,3368.96717,3369.47323,3369.97928,3370.48533,3370.99138,3371.49744,3372.00349,3372.50954,3373.01559,3373.52164,3374.02769,3374.53374,3375.0398,3375.54585,3376.0519,3376.55795,3377.064,3377.57005,3378.0761,3378.58215,3379.0882,3379.59425,3380.1003,3380.60635,3381.1124,3381.61845,3382.1245,3382.63055,3383.1366,3383.64265,3384.1487,3384.65475,3385.1608,3385.66685,3386.1729,3386.67896,3387.18501,3387.69106,3388.19711,3388.70316,3389.20921,3389.71526,3390.22131,3390.72736,3391.23341,3391.73946,3392.24551,3392.75156,3393.25761,3393.76366,3394.26971,3394.77576,3395.28181,3395.78786,3396.29391,3396.79996,3397.30601,3397.81206,3398.31811,3398.82416,3399.33021,3399.83626,3400.34231,3400.84836,3401.35441,3401.86046,3402.36651,3402.87256,3403.37861,3403.88466,3404.39071,3404.89676,3405.40281,3405.90886,3406.41491,3406.92096,3407.42701,3407.93306,3408.43911,3408.94516,3409.45121,3409.95726,3410.46331,3410.96936,3411.47541,3411.98146,3412.48751,3412.99356,3413.49961,3414.00566,3414.51171,3415.01776,3415.52381,3416.02986,3416.53591,3417.04196,3417.54801,3418.05406,3418.56011,3419.06616,3419.57221,3420.07826,3420.58431,3421.09036,3421.59641,3422.10246,3422.60851,3423.11456,3423.62061,3424.12666,3424.63271,3425.13876,3425.64481,3426.15086,3426.65691,3427.16296,3427.66901,3428.17506,3428.68111,3429.18716,3429.69321,3430.19926,3430.70531,3431.21136,3431.71741,3432.22346,3432.72951,3433.23556,3433.74161,3434.24766,3434.75371,3435.25976,3435.76581,3436.27186,3436.77791,3437.28396,3437.79001,3438.29606,3438.80211,3439.30816,3439.81421,3440.32026,3440.82631,3441.33236,3441.83841,3442.34446,3442.85051,3443.35656,3443.86261,3444.36866,3444.87471,3445.38076,3445.88681,3446.39286,3446.89891,3447.40496,3447.91101,3448.41706,3448.92311,3449.42916,3449.93521,3450.44126,3450.94731,3451.45336,3451.95941,3452.46546,3452.97151,3453.47756,3453.98361,3454.48966,3454.99571,3455.50176,3456.00792,3456.51441,3457.02141,3457.52908,3458.03759,3458.54708,3459.05767,3459.56948,3460.08264,3460.59722,3461.11335,3461.63197,3462.1531,3462.67672,3463.20285,3463.73147,3464.2626,3464.79623,3465.33235,3465.87098,3466.4121,3466.95573,3467.50185,3468.05048,3468.6016,3469.15523,3469.71135,3470.26998,3470.8311,3471.39473,3471.96085,3472.52948,3473.1006,3473.67423,3474.25035,3474.82884,3475.40951,3475.99216,3476.57663,3477.16278,3477.75046,3478.33955,3478.92992,3479.52147,3480.1141,3480.70773,3481.30226,3481.89763,3482.49376,3483.09059,3483.68807,3484.28613,3484.88473,3485.48383,3486.08337,3486.68334,3487.28368,3487.88438,3488.48539,3489.0867,3489.68828,3490.2901,3490.89215,3491.4944,3492.09685,3492.69947,3493.30225,3493.90518,3494.50823,3495.11142,3495.71471,3496.31811,3496.9216,3497.52518,3498.12884,3498.73258,3499.33637,3499.94024,3500.54415,3501.14812,3501.75214,3502.35619,3502.96029,3503.56443,3504.16859,3504.77279,3505.37702,3505.98127,3506.58555,3507.18984,3507.79416,3508.39849,3509.00285,3509.60721,3510.21159,3510.81599,3511.42039,3512.02481,3512.62923,3513.23367,3513.83811,3514.44256,3515.04702,3515.65148,3516.25595,3516.86043,3517.46491,3518.06939,3518.67388,3519.27838,3519.88287,3520.48737,3521.09187,3521.69638,3522.30089,3522.90539,3523.50991,3524.11442,3524.71894,3525.32345,3525.92797,3526.53249,3527.13701,3527.74153,3528.34606,3528.95058,3529.5551,3530.15963,3530.76416,3531.36868,3531.97321,3532.57774,3533.18227,3533.7868,3534.39133,3534.99585,3535.60039,3536.20492,3536.80945,3537.41398,3538.01851,3538.62304,3539.22757,3539.8321,3540.43664,3541.04117,3541.6457,3542.25023,3542.85477,3543.4593,3544.06383,3544.66837,3545.2729,3545.87743,3546.48197,3547.0865,3547.69103,3548.29557,3548.9001,3549.50463,3550.10917,3550.7137,3551.31824,3551.92277,3552.5273,3553.13184,3553.73637,3554.3409,3554.94544,3555.54997,3556.15451,3556.75904,3557.36357,3557.96811,3558.57264,3559.17718,3559.78171,3560.38625,3560.99078,3561.59531,3562.19985,3562.80438,3563.40892,3564.01345,3564.61798,3565.22252,3565.82705,3566.43159,3567.03612,3567.64065,3568.24519,3568.84972,3569.45426,3570.05879,3570.66333,3571.26786,3571.87239,3572.47693,3573.08146,3573.686,3574.29053,3574.89507,3575.4996,3576.10413,3576.70867,3577.3132,3577.91774,3578.52227,3579.1268,3579.73134,3580.33587,3580.94041,3581.54494,3582.14948,3582.75401,3583.35854,3583.96308,3584.56761,3585.17215,3585.77668,3586.38122,3586.98575,3587.59028,3588.19482,3588.79935,3589.40389,3590.00842,3590.61295,3591.21749,3591.82202,3592.42656,3593.03109,3593.63563,3594.24016,3594.84469,3595.44923,3596.05376,3596.6583,3597.26283,3597.86736,3598.4719,3599.07643,3599.68097,3600.2855,3600.89004,3601.49457,3602.0991,3602.70364,3603.30817,3603.91271,3604.51724,3605.12178,3605.72631,3606.33084,3606.93538,3607.53991,3608.14445,3608.74898,3609.35351,3609.95805,3610.56258,3611.16712,3611.77165,3612.37619,3612.98072,3613.58525,3614.18979,3614.79432,3615.39886,3616.00339,3616.60793,3617.21246,3617.81699,3618.42153,3619.02606,3619.6306,3620.23513,3620.83966,3621.4442,3622.04873,3622.65327,3623.2578,3623.86234,3624.46687,3625.0714,3625.67594,3626.28047,3626.88501,3627.48954,3628.09408,3628.69861,3629.30314,3629.90768,3630.51221,3631.11675,3631.72128,3632.32581,3632.93035,3633.53488,3634.13942,3634.74395,3635.34849,3635.95302,3636.55755,3637.16209,3637.76662,3638.37116,3638.97569,3639.58023,3640.18476,3640.78929,3641.39383,3641.99836,3642.6029,3643.20743,3643.81196,3644.4165,3645.02103,3645.62557,3646.2301,3646.83464,3647.43919,3648.04405,3648.64948,3649.25571,3649.86298,3650.47148,3651.0814,3651.69292,3652.3062,3652.92138,3653.5386,3654.15799,3654.77967,3655.40374,3656.0303,3656.65936,3657.29092,3657.92498,3658.56154,3659.2006,3659.84216,3660.48622,3661.13278,3661.78184,3662.4334,3663.08746,3663.74402,3664.40308,3665.06464,3665.72871,3666.39527,3667.06433,3667.73589,3668.40995,3669.08651,3669.76557,3670.44713,3671.13119,3671.81775,3672.50681,3673.19837,3673.89243,3674.58899,3675.28805,3675.98962,3676.69368,3677.40024,3678.1093,3678.82086,3679.53492,3680.25148,3680.97054,3681.6921,3682.41616,3683.14272,3683.87178,3684.60334,3685.3374,3686.07396,3686.81303,3687.55459,3688.29865,3689.04521,3689.79427,3690.54583,3691.29989,3692.05645,3692.81551,3693.57707,3694.34113,3695.10769,3695.87675,3696.64831,3697.42237,3698.19893,3698.978,3699.75956,3700.54362,3701.33018,3702.11924,3702.9108,3703.70486,3704.50142,3705.30048,3706.10204,3706.9061,3707.71266,3708.52172,3709.33328,3710.14734,3710.96391,3711.78297,3712.60453,3713.42859,3714.25515,3715.08421,3715.91577,3716.74983,3717.58639,3718.42545,3719.26701,3720.11107,3720.95763,3721.80669,3722.65825,3723.51232,3724.36888,3725.22794,3726.0895,3726.95356,3727.82012,3728.68918,3729.56074,3730.4348,3731.31136,3732.19042,3733.07198,3733.95604,3734.8426,3735.73166,3736.62322,3737.51729,3738.41385,3739.31291,3740.21447,3741.11853,3742.02509,3742.93415,3743.84571,3744.75977,3745.67633,3746.59539,3747.51695,3748.44057,3749.36579,3750.29218,3751.21937,3752.147,3753.07476,3754.00238,3754.92963,3755.85627,3756.78209,3757.70691,3758.63052,3759.55278,3760.47351,3761.39259,3762.30987,3763.22524,3764.13856,3765.04975,3765.95873,3766.86573,3767.77091,3768.67447,3769.57655,3770.47729,3771.37683,3772.27529,3773.17276,3774.06936,3774.96516,3775.86026,3776.75472,3777.64861,3778.54199,3779.43492,3780.32745,3781.21962,3782.11147,3783.00304,3783.89436,3784.78547,3785.67639,3786.56714,3787.45774,3788.34823,3789.2386,3790.12889,3791.0191,3791.90924,3792.79933,3793.68937,3794.57938,3795.46936,3796.35931,3797.24925,3798.13917,3799.02908,3799.91898,3800.80888,3801.69877,3802.58866,3803.47855,3804.36843,3805.25831,3806.14819,3807.03807,3807.92794,3808.8178,3809.70765,3810.59748,3811.48731,3812.37711,3813.2669,3814.15665,3815.04639,3815.93608,3816.82575,3817.71537,3818.60495,3819.49447,3820.38395,3821.27336,3822.16271,3823.05198,3823.94118,3824.8303,3825.71933,3826.60827,3827.4971,3828.38582,3829.27443,3830.16291,3831.05127,3831.93948,3832.82755,3833.71546,3834.60321,3835.49079,3836.37818,3837.26538,3838.15239,3839.03917,3839.92574,3840.81208,3841.69817,3842.58402,3843.46959,3844.3549,3845.23991,3846.12464,3847.00909,3847.89327,3848.77717,3849.66082,3850.54422,3851.42737,3852.31029,3853.19296,3854.07542,3854.95764,3855.83966,3856.72145,3857.60305,3858.48446,3859.3657,3860.24679,3861.12773,3862.00854,3862.88923,3863.76981,3864.65028,3865.53067,3866.41097,3867.29119,3868.17135,3869.05143,3869.93146,3870.81143,3871.69135,3872.57123,3873.45106,3874.33085,3875.21061,3876.09033,3876.97003,3877.8497,3878.72934,3879.60896,3880.48856,3881.36814,3882.2477,3883.12725,3884.00678,3884.88629,3885.7658,3886.64529,3887.52477,3888.40425,3889.28371,3890.16317,3891.04261,3891.92206,3892.80149,3893.68092,3894.56035,3895.43976,3896.31918,3897.19859,3898.078,3898.9574,3899.8368,3900.7162,3901.5956,3902.47499,3903.35438,3904.23377,3905.11316,3905.99254,3906.87193,3907.75131,3908.63069,3909.51007,3910.38945,3911.26883,3912.1482,3913.02758,3913.90695,3914.78633,3915.66237,3916.53508,3917.40445,3918.27049,3919.1332,3919.99257,3920.84862,3921.70132,3922.5507,3923.39674,3924.23945,3925.07882,3925.91486,3926.74757,3927.57694,3928.40299,3929.22569,3930.04507,3930.86111,3931.67382,3932.48319,3933.28923,3934.09194,3934.89131,3935.68736,3936.48006,3937.26944,3938.05548,3938.83819,3939.61756,3940.3936,3941.16631,3941.93569,3942.70173,3943.46443,3944.22381,3944.97985,3945.73256,3946.48193,3947.22797,3947.97068,3948.71006,3949.4461,3950.1788,3950.90818,3951.63422,3952.35693,3953.0763,3953.79234,3954.50505,3955.21443,3955.92047,3956.62317,3957.32255,3958.01859,3958.7113,3959.40067,3960.08671,3960.76942,3961.4488,3962.12484,3962.79754,3963.46692,3964.13296,3964.79567,3965.45504,3966.11108,3966.76379,3967.41317,3968.05921,3968.70191,3969.34144,3969.97805,3970.61199,3971.24348,3971.87272,3972.4999,3973.1252,3973.74876,3974.37074,3974.99126,3975.61046,3976.22843,3976.84528,3977.4611,3978.07599,3978.69001,3979.30324,3979.91575,3980.52759,3981.13882,3981.7495,3982.35966,3982.96935,3983.57862,3984.18749,3984.796,3985.40417,3986.01205,3986.61964,3987.22698,3987.83409,3988.44098,3989.04768,3989.65419,3990.26054,3990.86674,3991.4728,3992.07874,3992.68455,3993.29026,3993.89587,3994.5014,3995.10684,3995.7122,3996.31749,3996.92273,3997.5279,3998.13302,3998.73809,3999.34312,3999.9481,4000.55305,4001.15797,4001.76285,4002.3677,4002.97253,4003.57733,4004.18211,4004.78687,4005.39161,4005.99633,4006.60104,4007.20573,4007.81041,4008.41508,4009.01974,4009.62438,4010.22902,4010.83365,4011.43827,4012.04288,4012.64749,4013.25209,4013.85668,4014.46127,4015.06586,4015.67044,4016.27502,4016.87959,4017.48416,4018.08873,4018.69329,4019.29786,4019.90242,4020.50697,4021.11153,4021.71608,4022.32064,4022.92519,4023.52974,4024.13428,4024.73883,4025.34338,4025.94792,4026.55247,4027.15701,4027.76155,4028.36609,4028.97063,4029.57518,4030.17972,4030.78425,4031.38879,4031.99333,4032.59787,4033.20241,4033.80695,4034.41148,4035.01602,4035.62056,4036.22509,4036.82963,4037.43417,4038.0387,4038.64324,4039.24777,4039.85231,4040.45685,4041.06138,4041.66592,4042.27045,4042.87499,4043.47952,4044.08406,4044.68859,4045.29313,4045.89766,4046.5022,4047.10673,4047.71127,4048.3158,4048.92034,4049.52487,4050.1294,4050.73394,4051.33847,4051.94301,4052.54754,4053.15208,4053.75661,4054.36115,4054.96568,4055.57021,4056.17475,4056.77928,4057.38382,4057.98835,4058.59289,4059.19742,4059.80195,4060.40649,4061.01102,4061.61556,4062.22009,4062.82463,4063.42916,4064.03369,4064.63823,4065.24276,4065.8473,4066.45183,4067.05637,4067.6609,4068.26543,4068.86997,4069.4745,4070.07904,4070.68357,4071.28811,4071.89264,4072.49717,4073.10171,4073.70624,4074.31078,4074.91531,4075.51984,4076.12438,4076.72891,4077.33345,4077.93798,4078.54252,4079.14705,4079.75158,4080.35612,4080.96065,4081.56519,4082.16972,4082.77426,4083.37879,4083.98332,4084.58786,4085.19239,4085.79693,4086.40146,4087.00599,4087.61053,4088.21506,4088.8196,4089.42413,4090.02867,4090.6332,4091.23773,4091.84227,4092.4468,4093.05134,4093.65587,4094.26041,4094.86494,4095.46947,4096.07401,4096.67854,4097.28308,4097.88761,4098.49214,4099.09668,4099.70121,4100.30575,4100.91028,4101.51482,4102.11935,4102.72404,4103.32917,4103.93499,4104.54172,4105.14959,4105.75878,4106.36948,4106.98185,4107.59606,4108.21223,4108.83051,4109.45102,4110.07386,4110.69915,4111.32693,4111.95722,4112.59001,4113.22529,4113.86308,4114.50336,4115.14615,4115.79143,4116.43922,4117.08951,4117.74229,4118.39758,4119.05536,4119.71565,4120.37843,4121.04372,4121.71151,4122.38179,4123.05458,4123.72986,4124.40765,4125.08793,4125.77146,4126.45824,4127.14826,4127.84153,4128.53806,4129.23785,4129.94089,4130.6472,4131.35677,4132.06961,4132.78571,4133.50509,4134.22774,4134.95367,4135.68287,4136.41536,4137.15112,4137.89017,4138.63251,4139.37813,4140.12704,4140.87925,4141.63474,4142.39353,4143.15561,4143.92099,4144.68967,4145.46164,4146.23692,4147.01549,4147.79737,4148.58255,4149.37103,4150.16281,4150.9579,4151.75629,4152.55799,4153.36299,4154.1713,4154.98291,4155.79783,4156.61605,4157.43757,4158.2624,4159.09053,4159.92196,4160.75669,4161.59471,4162.43604,4163.28066,4164.12857,4164.97977,4165.83426,4166.69203,4167.55309,4168.41742,4169.28503,4170.15591,4171.03006,4171.90746,4172.78812,4173.67204,4174.55919,4175.44958,4176.3432,4177.24005,4178.1401,4179.04336,4179.94981,4180.85944,4181.77224,4182.6882,4183.6073,4184.52954,4185.45489,4186.38336,4187.31492,4188.24957,4189.18729,4190.12808,4191.07192,4192.01881,4192.96874,4193.9217,4194.87767,4195.83666,4196.79864,4197.76362,4198.73159,4199.70254,4200.67645,4201.65333,4202.63317,4203.61595,4204.60168,4205.59035,4206.58194,4207.57647,4208.57391,4209.57426,4210.57752,4211.58368,4212.59274,4213.60469,4214.61952,4215.63724,4216.65784,4217.6813,4218.70764,4219.73684,4220.76889,4221.80223,4222.83556,4223.86889,4224.90223,4225.93556,4226.96889,4228.00223,4229.03556,4230.06889,4231.10223,4232.13556,4233.16889,4234.20223,4235.23556,4236.26889,4237.30223,4238.33556,4239.36889,4240.40223,4241.43556,4242.46889,4243.50223,4244.53556,4245.56889,4246.60223,4247.63556,4248.66889,4249.70223,4250.73556,4251.76889,4252.80223,4253.83556,4254.86889,4255.90223,4256.93556,4257.96889,4259.00223,4260.03556,4261.06889,4262.10223,4263.13531,4264.16785,4265.1996,4266.23031,4267.25978,4268.28779,4269.31416,4270.33873,4271.36133,4272.38183,4273.40009,4274.41598,4275.4294,4276.44025,4277.44842,4278.45383,4279.45642,4280.45611,4281.45285,4282.44657,4283.43722,4284.42477,4285.40915,4286.39034,4287.3683,4288.34298,4289.31437,4290.28242,4291.24714,4292.20853,4293.16658,4294.12131,4295.07269,4296.02075,4296.96547,4297.90686,4298.84491,4299.77963,4300.71102,4301.63907,4302.56379,4303.48518,4304.40324,4305.31796,4306.22935,4307.1374,4308.04212,4308.94351,4309.84156,4310.73628,4311.62767,4312.51573,4313.40045,4314.28183,4315.15989,4316.03461]};var{fps:$a}=Al;function f3(s){if(s.id==="campus")return Al.distance;let e=[0],t=0;for(;t<s.length;){let n=s.at(t),i=s.at(t-24).add(s.at(t+24)).addScaledVector(n,-2).length(),r=Math.max(16,s.cruise+(45-n.y)*.28-i*.46);t+=r/$a,t<s.length&&e.push(t)}return e}function d3(s,e){let t=0,n=e.length-1;for(;n-t>1;){let i=Math.floor((t+n)/2);e[i]<=s?t=i:n=i}return t+(s-e[t])/(e[n]-e[t])}function Rl(s,e){let t=new Mt;s.add(t);let n=Ef(),i=[n,n.clone(),n.clone()];s.add(...i);let r,o,a,c,l,h=new he,u=new he,d=0,f=0,m=0,x=0,g=1;function p(_){if(_.id===r?.id)return;let b=new Set;for(let C of t.children)C.dispose(),b.add(C.geometry);for(let C of b)C.dispose();t.clear(),Tf(t,_),r={..._,distance:()=>f,jump:v},o=bf(r),a=f3(r),c=a.length-1,l=c+(r.length-a[c])/(a[c]-a[c-1]),v(0)}p(qa[0]);function y(_,b){u.x-=_*.004,u.y=ut.clamp(u.y-b*.003,-1.2,1.2)}function M(){u.set(0,0),h.set(0,0)}function v(_){M(),f=ut.euclideanModulo(_,r.length),d=d3(f,a),m=0,g=1,x=0}function S(_,b){if(h.lerp(u,1-Math.exp(-_*17)),b===0)return;g+=ut.clamp(b-g,-5*_,5*_),d+=g*_*$a,d>=l&&(d-=l),d<0&&(d+=l);let C=Math.min(c-1,Math.floor(d)),D=a[C+1]-a[C];f=Math.min(r.length-1e-6,a[C]+(d-C)*D),m=D*$a*Math.abs(g)}function T(){let{at:_,basis:b}=r,{p:C,normal:D,right:B,forward:k}=b(f);i.forEach((N,J)=>{let H=b(f-2.92*J);N.position.copy(H.p),N.quaternion.copy(H.rot)}),e.up.copy(D).lerp(Ln,.24),e.fov=65+m*.25,e.position.copy(C).addScaledVector(D,2.08).addScaledVector(k,.005);let X=_(f+10).addScaledVector(D,1.46);x===1?(e.position.copy(_(f-14)).addScaledVector(D,5.4),X=C.clone().addScaledVector(D,1.6),e.fov=61):x===2?(e.up.copy(Ln),e.position.addScaledVector(D,8).addScaledVector(B,17).addScaledVector(k,12),X=_(f-2),e.fov=49):x===0&&(X=o(f,e,m)),e.lookAt(X),e.rotateY(h.x),e.rotateX(h.y)}function E(_,b,C,D){let{at:B,length:k}=r;_.font="italic 900 36px Arial",_.fillText(D?0:Math.round(m*3.6),24,C),_.font="bold 11px Arial",_.fillText("KM/H",92,C),_.textAlign="right",_.font="bold 14px sans-serif",_.fillText("轨道高度  "+Math.round(B(f).y)+" m",b-24,C-16),_.fillStyle="#ffffff88",_.fillRect(b-192,C-5,168,3),_.fillStyle="#cafa52",_.fillRect(b-192,C-5,168*f/k,3),_.font="bold 12px sans-serif",_.fillText((f/1e3).toFixed(2)+" / "+(k/1e3).toFixed(2)+" km",b-24,C-36)}function R(_,b,C,D,B){let k=r.section(f);k&&Af(_,b,C,D,k,x===0,B)}return{drag:y,centre:M,step:S,frame:T,hud:E,mark:R,speed:()=>m,time:()=>d/$a,selectRoute:p,get route(){return r},changeCamera(){M(),x=(x+1)%4}}}function Rf(s){let e=new Audio("coaster/score.mp3");return e.preload="none",e.volume=.88,e.loop=!0,{seek(t){e.readyState&&(e.currentTime=t)},play(t){e.paused&&(e.readyState||(e.currentTime=t),e.play().catch(n=>{n.name!=="AbortError"&&s()}))},pause(){e.pause()}}}function If({renderer:s,scene:e,kit:t},n,i,r){function o(){let d=new jn(r,r,_n);return d.compareFunction=kr,d.minFilter=d.magFilter=St,new qt(r,r,{depthTexture:d})}let a=o(),c=o(),l={dawnDepth:{value:a.depthTexture},duskDepth:{value:c.depthTexture},dawnVP:{value:new pe},duskVP:{value:new pe}};function h(d,f,m,x,g){let p=new Cn(-755,755,490,-490,10,2250);p.position.copy(d).multiplyScalar(1100),p.lookAt(0,0,0),s.setRenderTarget(f),s.render(e,p);let y=s.autoClear;e.overrideMaterial=null,s.autoClear=!1,p.layers.set(29);for(let M of m)M.visible=!0,M.layers.enable(29);try{s.render(e,p)}finally{e.overrideMaterial=x,s.autoClear=y;for(let M of m)M.layers.disable(29),M.visible=!1}g.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)}function u(){let d=[],f=[],m=s.getRenderTarget(),x=new Is({side:vt});x.colorWrite=!1;let g=e.overrideMaterial;e.traverseVisible(p=>{!p.isMesh&&!p.isPoints&&!p.isLine||(p.material.uniforms?.forest&&f.push(p),(p===t.sky||p.isPoints||p.isLine||p.isSkinnedMesh||p.material.uniforms?.forest||p.name==="远景地形"||p.name==="周边城市 · 估算"||!p.isInstancedMesh&&!p.material.uniforms?.lightAtlas)&&d.push(p))});for(let p of d)p.visible=!1;e.overrideMaterial=x;try{h(n,a,f,x,l.dawnVP.value),h(i,c,f,x,l.duskVP.value)}finally{s.setRenderTarget(m),e.overrideMaterial=g;for(let p of d)p.visible=!0;x.dispose()}}return u(),{uniforms:l,refresh:u}}var p3=`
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
}`,m3=`
uniform highp sampler2DShadow dawnDepth, duskDepth;
uniform mat4 dawnVP,duskVP;
float shadeAt(highp sampler2DShadow atlas,mat4 matrix,vec3 p,vec3 normal){
  vec4 projected=matrix*vec4(p+normal*.29,1.);
  vec3 uv=projected.xyz*.5+.5;
  uv.z-=.00013;
  vec2 r=.7/vec2(textureSize(atlas,0));
  return .25*(texture(atlas,uv+vec3(r,0.))+texture(atlas,uv-vec3(r,0.))+
    texture(atlas,uv+vec3(-r.x,r.y,0.))+texture(atlas,uv+vec3(r.x,-r.y,0.)));
}`,g3=`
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
`,x3=`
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
`,_3=`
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
`,Cf="uniform float blossoms,amberLeaves;";function v3(s,e){if(!s.isShaderMaterial)return;let t=s.fragmentShader;if(t.includes("vec3 clouds(vec3 direction)")){let n=e.dawnDepth&&t.includes("result*=occlusion"),i=n?`
      if (touring && sunrise>.001)
        sunlight=mix(sunlight,shadeAt(dawnDepth,dawnVP,p,normal),sunrise);
      if (touring && goldenHour>.001)
        sunlight=mix(sunlight,shadeAt(duskDepth,duskVP,p,normal),goldenHour);
    `:"",r=t.replace("vec3 clouds(vec3 direction)",Cf+p3+(n?m3:"")+`
vec3 clouds(vec3 direction)`).replace("float horizon=1.",`if(touring) color=seasonalSky(d,uv,dx,dy,color);
  float horizon=1.`).replace("vec3 diffuseLight=mix(",i+g3+`
  vec3 diffuseLight=mix(`).replace("float amount=1.-exp(",x3+`
  float amount=1.-exp(`);if(r===t)throw Error("Unexpected campus shader");s.fragmentShader=r}else if(t.includes("vec3 paint = mix("))s.fragmentShader=t.replace("step(.72, light)*windows","step(.77, light)*windows*(1.-smoothstep(.05,.7,n.y))").replace("1. - .81 * exp","1. - (.81-.14*sunset) * exp");else if(s.uniforms.cover)s.fragmentShader=t.replace("winter*.69*max(0.,n.y)","winter*.69*max(0.,n.y)*(1.-.94*sunset)").replace("float haze=1.",`
        rgb=mix(rgb,rgb*vec3(.48,.67,.96),sunset*.87);
        float edge=max(max(-547.-p.x,p.x-563.),max(-575.-p.z,p.z-566.));
        float verge=1.-smoothstep(2.,46.,edge);
        float lightPools=.5+.5*cos((p.x+p.z)*.2014);
        rgb=mix(rgb,mix(vec3(.048,.082,.043),vec3(.082,.137,.243),winter),.76*verge);
        rgb+=sunset*verge*vec3(.25,.14,.074)*lightPools;
        float haze=1.`).replace("asphalt*vec3(.95,.405,.12)","pow(asphalt,1.45)*vec3(.49,.215,.062)");else if(s.uniforms.forest)s.fragmentShader="uniform bool touring; uniform float sunrise,goldenHour;"+Cf+t.replace("color=mix(color,vec3(dot(color",_3+"color=mix(color,vec3(dot(color");else return;Object.assign(s.uniforms,e),s.needsUpdate=!0}function y3(s,e,t){s.onBeforeCompile=n=>{let{mist:i,sightRange:r,sunset:o}=t;Object.assign(n.uniforms,{mist:i,sightRange:r,sunset:o,...e}),n.fragmentShader=`uniform vec3 mist,solar;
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
    `)},s.needsUpdate=!0}function Pf({scene:s,reflections:e,flakes:t,points:n},i){let r=new Set(e.materials);s.traverse(a=>{a.isMesh&&r.add(a.material)});for(let a of r)a.isMeshPhongMaterial&&a.userData.track&&y3(a,i,n.material.uniforms),v3(a,i);let o=t.material;Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("(.014+.012*position.x)","(.018+.021*position.x)"),o.fragmentShader="uniform bool touring; uniform float snowfall;"+o.fragmentShader.replace("*exposure);","*exposure*(touring?snowfall:1.));"),n.material.fragmentShader="uniform float sunset;"+n.material.fragmentShader.replace("glow*strength","glow*strength*sunset"),n.material.needsUpdate=o.needsUpdate=!0}function Lf(s,e){let t=new Mt,n={...e,time:{value:0},travel:{value:new P}},i=71073;function r(d,f){let m=new Float32Array(d*(f?6:3)),x=()=>(i=i*16807%2147483647)/2147483647;for(let p=0;p<m.length;p+=f?6:3){for(let y=0;y<3;y++)m[p+y]=x();f&&m.copyWithin(p+3,p,p+3)}let g=new rt;return g.setAttribute("position",new Je(m,3)),g}let o=new zi(r(9100,!0),new Ve({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`})),a=[];for(let d of[-1,1])for(let f of[134.31,195.53,256.75])for(let m=-1;m<=1;m++)a.push(455.24+d*42.8,24.58,f+m*1.37);let c=new rt;c.setAttribute("position",new tt(a,3));let l=new tn(c,new Ve({uniforms:n,transparent:!0,depthWrite:!1,blending:Xi,vertexShader:`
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
    }`})),h=new tn(r(310,!1),new Ve({uniforms:n,depthWrite:!1,transparent:!0,vertexShader:`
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
      }`}));for(let d of[o,h,l])d.frustumCulled=!1,d.renderOrder=49,t.add(d);let u=new P;return t.update=(d,f,m)=>{let x=n.travel.value;x.subVectors(d.position,u).divideScalar(Math.max(m,.001)),x.length()>78&&x.set(0,0,0),u.copy(d.position),n.time.value=f,o.visible=e.rain.value>.001,h.visible=e.blossoms.value+e.amberLeaves.value>.001},s.add(t),t}function Df(s){let e=s.getObjectByName("周边城市 · 估算"),t=s.getObjectByName("远景地形");if(!e||!t)return;let n=t.parent,i=new Map;n.traverse(E=>{let R=E.material?.uniforms;!R?.forest||!R.species||i.set(R.species.value,E)});let r=[0,1,2,3,4,10].filter(E=>i.has(E));if(!r.length)return;let o=new pe,a=[];for(let E=0;E<e.count;E++){e.getMatrixAt(E,o);let R=o.elements;Math.abs(R[12])>1040||Math.abs(R[14])>1040||a.push({x:R[12],z:R[14],halfX:Math.abs(R[0])*.5+Math.abs(R[8])*.5+2,halfZ:Math.abs(R[2])*.5+Math.abs(R[10])*.5+2})}let c=t.geometry,l=c.attributes.position,{width:h,widthSegments:u}=c.parameters,d=h/u;function f(E,R){let _=(E+h/2)/d,b=(R+h/2)/d,C=Math.floor(_)+Math.floor(b)*(u+1),D=_%1,B=b%1;return ut.lerp(ut.lerp(l.getY(C),l.getY(C+1),D),ut.lerp(l.getY(C+u+1),l.getY(C+u+2),D),B)}let m=1222,x=()=>(m=m*16807%2147483647)/2147483647,g=new Map,p=[];function y(E,R,_,b=!1){if(!b&&a.some(B=>Math.abs(B.x-E)<B.halfX&&Math.abs(B.z-R)<B.halfZ))return;let C=r[Math.floor(x()*r.length)],D=C+"/"+Math.floor(E/390)+"/"+Math.floor(R/390);g.has(D)||g.set(D,{id:C,locations:[]}),g.get(D).locations.push([E,b?-.45:f(E,R)-.15,R,_])}for(let E=-550;E<566;E+=7.8){let R=()=>x()*1.6-.8,_=()=>.75+.36*x();Math.abs(E)>14&&(y(E,566.4+R(),_(),!0),y(E,-575.4+R(),_(),!0)),y(-548+R(),E,_(),!0),y(564+R(),E,_(),!0),Math.round((E+550)/7.8)%4===0&&p.push(E,4.8,565,E,4.8,-574,563,4.8,E,-547,4.8,E)}for(let E=0;E<4700;E++){let R=(x()-.5)*1700,_=580+x()**1.5*270,[b,C]=[[R,_],[R,-_],[_,R],[-_,R]][E%4];Math.abs(Math.abs(R)%135-68)<10||Math.abs(_%106-55)<7||y(b,C,.6+x()*.76)}for(let{id:E,locations:R}of g.values()){let _=i.get(E),b=new Rt(_.geometry,_.material,R.length);b.name="周边绿化 · 估算",b.renderOrder=_.renderOrder,R.forEach(([C,D,B,k],X)=>{b.setMatrixAt(X,o.makeScale(k,k,k).setPosition(C,D,B))}),b.computeBoundingSphere(),b.boundingSphere.radius+=14,n.add(b)}let M=s.getObjectByName("云谷与周边街灯");if(!M)return;let v=new rt;v.setAttribute("position",new tt(p,3)),v.setAttribute("power",new Je(new Float32Array(p.length/3).fill(1.04),1));let S=new tn(v,M.material);S.renderOrder=3,n.add(S);let T=new Rt(new Ht(.062,.112,6,6),new Ot({color:4409680}),p.length/3);for(let E=0;E<p.length;E+=3)T.setMatrixAt(E/3,o.makeTranslation(p[E],1.75,p[E+2]));n.add(T)}var Ys=(s,e,t)=>ut.smootherstep(s,e,t),ai=(s,e,t,n,i)=>Ys(s,e,t)*(1-Ys(s,n,i));function M3(s){let e=1-Ys(s,0,.056),t=.94*(e+Ys(s,.761,.953)),n=ai(s,0,.052,.095,.23),i=ai(s,.005,.065,.166,.241),r=ai(s,.285,.327,.369,.423),o=ai(s,.28,.347,.415,.546),a=ai(s,.415,.508,.683,.806),c=ai(s,.432,.526,.666,.785),h=ai(s,.246,.32,.379,.46)+ai(s,.698,.779,.816,.942),u=ai(s,.728,.785,.905,.996)+.28*(e+Ys(s,.905,.996)),d=.67*(e+Ys(s,.726,.876));return{night:t,morning:n,spring:i,shower:r,wet:o,autumn:a,evening:c,overcast:h,snow:u,frost:d}}function Uf(s,e,t){let{kit:n,scene:i,renderer:r,points:o,flakes:a}=s,c=n.shared,l=n.atmosphereAt,h=e.position.clone(),u={touring:{value:!1},blossoms:{value:0},amberLeaves:{value:0},sunrise:{value:0},goldenHour:{value:0},rain:{value:0},damp:{value:0},overcast:{value:0},snowfall:{value:0},solar:{value:h.clone().normalize()}},d=new me(12113901),f=new me(16766892),m=new me(16499865),x=new me(12044505),g=new me(3493239),p=new P(1,.43,-.29).normalize(),y=new P(.922,1,.627).normalize(),M=new P(-1,.39,.36).normalize(),v=new me(16774364),S=new me(16760183),T=new me(11192314),E=new me(11388671),R,_,b;function C(){s.setWeather("dusk"),u.twilightSky={value:c.panorama.value},s.setWeather("snow"),u.stormSky={value:c.panorama.value},s.setWeather("day"),Df(i),!matchMedia("(pointer:coarse)").matches&&r.capabilities.maxTextures>=16&&(b=If(s,p,M,2048),Object.assign(u,b.uniforms)),Pf(s,u),_=Lf(i,u)}function D(N){N&&!_&&C(),u.touring.value=N,n.atmosphereAt=N?B:l,N||(e.position.copy(h),e.color.set(16772561),t.color.set(16777215),t.groundColor.set(9213871),_&&(_.visible=!1))}function B(){let{morning:N,evening:J,overcast:H,night:ee,frost:se,snow:fe}=R;c.sunset.value=ee,c.winter.value=se,c.mist.value.copy(d).lerp(f,N*.88).lerp(m,J*.87).lerp(x,H).lerp(g,ee),c.sightRange.value=1500-475*N-345*J-845*H+180*ee,c.sunTint.value.set(1,1,1).multiplyScalar(1-.17*H).lerp(k,ee),c.skyRotation.value=2.32+c.time.value*8e-4,o.visible=ee>.001,a.visible=fe>.001}let k=new P(.17,.25,.47);function X(N,J,H,ee){R=M3(N);let{morning:se,spring:fe,shower:Fe,wet:oe,autumn:Re,evening:ye,overcast:W,snow:K,night:le}=R;return u.blossoms.value=fe,u.amberLeaves.value=Re,u.sunrise.value=se,u.goldenHour.value=ye,u.rain.value=Fe,u.damp.value=oe,u.overcast.value=W,u.snowfall.value=K,u.solar.value.copy(y).lerp(p,se).lerp(M,ye).normalize(),e.position.copy(u.solar.value).multiplyScalar(340),e.intensity=(2.17-1.67*W)*(1-.84*le),e.color.copy(v).lerp(S,se+ye).lerp(T,le),t.color.set(14478335).lerp(E,le),t.intensity=(1.31+W*.43)*(1-.65*le),_.visible=!0,_.update(H,J,ee),Fe}return{enable:D,update:X,refreshShadows:()=>b?.refresh()}}var Nf=[{id:"gate",name:"南门广场",x:-5.65,z:525.6,bearing:0,pitch:4.8,fov:53,image:"02-south-gate"},{id:"water",name:"水环",x:-28.3,z:316,bearing:80,pitch:3,fov:54,image:"03-waterside"},{id:"arcade",name:"学术环",x:-114,z:-18,pin:[-143,-15],bearing:177,pitch:8,fov:61,image:"04-academic-loop"},{id:"hall",name:"学术会堂",x:-20,z:39.5,bearing:46.5,pin:[57,-17],pitch:4.1,fov:46,image:"09-court"},{id:"beacon",name:"图书中心",x:-48,z:8,bearing:3,pitch:12.8,fov:46,pin:[-74,-183],image:"07-beacon"},{id:"field",name:"田径场",x:455,z:246,pin:[433,197],bearing:-11,pitch:3,fov:62,image:"05-athletics"},{id:"overview",name:"校园全景",x:395,z:275,y:237,bearing:-55,pitch:-26.5,fov:43,image:"01-first-light"}],b3=[...Nf.slice(0,-1),{id:"north",name:"北门",x:-5.65,z:-542,pin:[-5.65,-464],bearing:180,pitch:6,fov:53},{id:"bridge",name:"西桥",x:-70.25,z:323,bearing:2,pitch:3,fov:54},{id:"east-bridge",name:"东桥",x:39.5,z:303.2,y:-1.25,pin:[60.7,303.2],bearing:91,pitch:3.5,fov:54},{id:"reading",name:"北岸坐阶",x:-96,z:-273.3,bearing:318,pitch:-17,fov:60},{id:"lattice",name:"格构桥",x:-250,z:-153.1,bearing:90.25,pitch:3.5,fov:58},{id:"stadium",name:"体育馆",x:382,z:93.14,pin:[422,61],bearing:90,pitch:13,fov:63},{id:"library-west",name:"图书中心西梯",x:-123,z:-154.12,bearing:90,pitch:12,fov:60},{id:"library-north",name:"图书中心北廊",x:-52.7,z:-251,bearing:180,pitch:10,fov:58},{id:"library-terrace",name:"图书中心露台",x:-77.91,z:-163.2,bearing:0,pitch:4,fov:64},{id:"college-lawn",name:"书院前坪",x:390,z:-158.4,bearing:66,pitch:5,fov:61},{id:"north-bridge",name:"北中轴桥",x:-12,z:-295,pin:[-5,-358],bearing:9,pitch:3,fov:61},{id:"south",name:"中轴镜池",x:-5.65,z:467,bearing:0,pitch:3,fov:52},{id:"college",name:"书院区",x:360,z:-199,bearing:91,pin:[440,-242],pitch:7,fov:60},{id:"lawn",name:"中心草坪",x:28,z:87,bearing:4,pitch:8,fov:53},{id:"library",name:"图书中心南侧",x:-50,z:-131,bearing:0,pitch:20,fov:65}];var S3=["#e1e3d9","#d0dfbf","#f9f6ec","#e7e5de","#fffdfa","#93bccc","#dda08a","#fefbf3","#8cb49b","#c5cbc4","#adbf9f","#d1d2c9","#bec3bb","#989e99","#7ea4b5","#bd8b79","#e4e3db","#7aa28b"];function Ff(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength),t=document.createElement("canvas");if(t.width=e.getInt32(0,!0),t.height=e.getInt32(4,!0),t.width*t.height+8!==s.length)throw new Error("导览图加载不完整");let n=t.getContext("2d"),i=n.createImageData(t.width,t.height),r=S3.map(o=>[1,3,5].map(a=>parseInt(o.slice(a,a+2),16)));for(let o=0;o<s.length-8;o++){let a=r[s[o+8]];i.data[4*o]=a[0],i.data[4*o+1]=a[1],i.data[4*o+2]=a[2],i.data[4*o+3]=255}return n.putImageData(i,0,0),t}function Of(s,e){let t=s.currentTarget.getBoundingClientRect();return{x:e.left+(s.clientX-t.left)/t.width*(e.right-e.left),z:e.top+(s.clientY-t.top)/t.height*(e.bottom-e.top)}}var Bf=s=>(s/1e3).toFixed(2)+" km";function zf(s,e,t,{pause:n,isPaused:i,depart:r}){let o=document.querySelector("#itinerary"),a=o.querySelector("canvas"),c=a.getContext("2d"),l=document.querySelector("#route canvas"),h=o.querySelector(".stop-list"),u=o.querySelector(".lines"),d=o.querySelector("#depart"),f,m,x;function g(S,T,E){let{width:R,height:_}=S.canvas;S.drawImage(t,0,0,R,_),S.save(),S.scale(R/a.width,_/a.height),S.beginPath();for(let b=0;b<T.length;b+=2){let C=T.at(b);S.lineTo(C.x-e.left,C.z-e.top)}S.closePath(),S.lineJoin="round",S.strokeStyle="white",S.lineWidth=E?102:15,S.stroke(),S.strokeStyle="#096273",S.lineWidth=E?62:8,S.stroke(),S.restore()}function p(){g(l.getContext("2d"),s.route,!0),document.querySelector("#line-name").textContent=s.route.name}function y(S){g(c,f,!1),c.font="bold 26px sans-serif",c.textAlign="center",c.textBaseline="middle";for(let T of m){let{x:E,y:R,name:_}=T,b=S===T;c.fillStyle=b?"#cafa52":"#0b2634";let C=c.measureText(_).width+25,D=Math.max(C/2+5,Math.min(E,a.width-C/2-5)),k=R<60||["medicine","lattice","conference"].includes(T.id)?R+39:R-39;c.beginPath(),c.roundRect(D-C/2,k-20,C,40,9),c.fill(),c.beginPath(),c.arc(E,R,10,0,Math.PI*2),c.fill(),c.strokeStyle="white",c.lineWidth=3,c.stroke(),c.fillStyle=b?"#0b2634":"white",c.fillText(_,D,k),T.rect={cx:D,cy:k,w:C}}if(f.id===s.route.id){let T=f.at(s.route.distance());c.beginPath(),c.arc(T.x-e.left,T.z-e.top,15,0,2*Math.PI),c.fillStyle="#f75324",c.fill(),c.stroke()}}function M(S){o.close("depart"),r(f,S),p()}function v(S){f=S;for(let E of u.children)E.setAttribute("aria-pressed",String(E.dataset.line===S.id));let T=S.id===s.route.id?S.section(s.route.distance())?.stop:null;h.replaceChildren(),m=S.stops.map(E=>({...E,x:E.pin.x-e.left,y:E.pin.z-e.top}));for(let E of m){let R=document.createElement("button");R.textContent=E.name;let _=document.createElement("small");_.textContent=Bf(E.center),R.append(_),R.onclick=()=>M(E.center),R.onpointerenter=R.onfocus=()=>y(E),T?.id===E.id&&R.setAttribute("aria-current","location"),h.append(R)}h.scrollTop=0,h.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"}),y(m.find(E=>E.id===T?.id))}for(let S of qa){let T=document.createElement("button");T.dataset.line=S.id,T.textContent=S.name;let E=document.createElement("small");E.textContent=Bf(S.length),T.append(E),T.onclick=()=>v(S),u.append(T)}return a.onclick=S=>{let{x:T,z:E}=Of(S,e),R=T-e.left,_=E-e.top,b=m.find(({rect:C,x:D,y:B})=>Math.hypot(D-R,B-_)<25||Math.abs(R-C.cx)<C.w/2&&Math.abs(_-C.cy)<22);M(b?b.center:f.nearestDistance(T,E))},d.onclick=()=>M(0),o.querySelector("#close-route").onclick=()=>o.close(),o.onclose=()=>{o.returnValue!=="depart"&&n(x)},p(),()=>{if(o.open)return o.close();x=i(),n(!0),o.returnValue="",o.showModal(),v(s.route)}}function Hf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new rt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=kf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=kf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function kf(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Je(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Cl(s,e){if(e===tl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Bs||e===zr){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Bs)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Zs=class extends zn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fl(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new zl(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Nl(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new Bl(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new Dl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Jl(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ii.extractUrlBase(e);o=ii.resolveURL(l,this.path)}else o=ii.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ps(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===qf){try{o[qe.KHR_BINARY_GLTF]=new $l(e)}catch(u){i&&i(u);return}r=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new su(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case qe.KHR_MATERIALS_UNLIT:o[u]=new Ul;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[u]=new jl(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[u]=new Ql;break;case qe.KHR_MESH_QUANTIZATION:o[u]=new eu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function w3(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Dl=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],zt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ni(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pr(h),l.distance=u;break;case"spot":l=new Ir(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Vn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Ul=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let i=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],zt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,$e))}return Promise.all(i)}},Nl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Fl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}},Ol=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Bl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},zl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],zt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,$e)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},kl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Hl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(a[0],a[1],a[2],zt),Promise.all(r)}},Vl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Gl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(a[0],a[1],a[2],zt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,$e)),Promise.all(r)}},Wl=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Xl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:nn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ql=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yl=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Kl=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Zl=class{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Jl=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Mn.TRIANGLES&&l.mode!==Mn.TRIANGLE_STRIP&&l.mode!==Mn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new pe,g=new P,p=new bt,y=new P(1,1,1),M=new Rt(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),M.setMatrixAt(v,x.compose(g,p,y));for(let v in c)if(v==="_COLOR_0"){let S=c[v];M.instanceColor=new gn(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);dt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},qf="glTF",Gr=12,Vf={JSON:1313821514,BIN:5130562},$l=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Gr,r=new DataView(e,Gr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Vf.JSON){let l=new Uint8Array(e,Gr+o,a);this.content=n.decode(l)}else if(c===Vf.BIN){let l=Gr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=nu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=nu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ks[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,zt,d)})})}},Ql=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},eu=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},ja=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,y=1-g,M=p-d+u;for(let v=0;v!==a;v++){let S=o[x+v+a],T=o[x+v+c]*h,E=o[m+v+a],R=o[m+v]*h;r[v]=y*S+M*T+g*E+p*R}return r}},T3=new bt,tu=class extends ja{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return T3.fromArray(r).normalize().toArray(r),r}},Mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gf={9728:Bt,9729:St,9984:na,9985:Ls,9986:Ki,9987:In},Wf={33071:dn,33648:vs,10497:pn},Il={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},E3={CUBICSPLINE:void 0,LINEAR:Ui,STEP:Di},Pl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A3(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Hi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),s.DefaultMaterial}function es(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function R3(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function C3(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I3(s){let e,t=s.extensions&&s.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ll(t.attributes):e=s.indices+":"+Ll(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ll(s.targets[n]);return e}function Ll(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function iu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function P3(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var L3=new pe,su=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new w3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Kt(this.options.manager):this.textureLoader=new Lr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ps(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return es(r,a,i),Vn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ii.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Il[i.type],a=Ks[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Je(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Il[i.type],l=Ks[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(y);M||(x=new l(a,p*f,i.count*f/h),M=new Ts(x,f/h),t.cache.add(y,M)),g=new Es(M,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new Je(x,c,m);if(i.sparse!==void 0){let p=Il.SCALAR,y=Ks[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new y(o[1],M,i.sparse.count*p),T=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new Je(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,R=S.length;E<R;E++){let _=S[E];if(g.setX(_,T[E*c]),c>=2&&g.setY(_,T[E*c+1]),c>=3&&g.setZ(_,T[E*c+2]),c>=4&&g.setW(_,T[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Gf[d.magFilter]||St,h.minFilter=Gf[d.minFilter]||In,h.wrapS=Wf[d.wrapS]||pn,h.wrapT=Wf[d.wrapT]||pn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==St,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Nt(x);g.needsUpdate=!0,d(g)}),t.load(ii.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Vn(u,o),u.userData.mimeType=o.mimeType||P3(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Cs,jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Rs,jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Hi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){let u=i[qe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],zt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,$e)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vt);let h=r.alphaMode||Pl.OPAQUE;if(h===Pl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Pl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ot&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ot&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ot){let u=r.emissiveFactor;a.emissive=new me().setRGB(u[0],u[1],u[2],zt)}return r.emissiveTexture!==void 0&&o!==Ot&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,$e)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Vn(u,r),t.associations.set(u,{materials:e}),r.extensions&&es(i,u,r),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Xf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=I3(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Xf(new rt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?A3(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,y=l[f];if(g.mode===Mn.TRIANGLES||g.mode===Mn.TRIANGLE_STRIP||g.mode===Mn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new _r(x,y):new je(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Mn.TRIANGLE_STRIP?p.geometry=Cl(p.geometry,zr):g.mode===Mn.TRIANGLE_FAN&&(p.geometry=Cl(p.geometry,Bs));else if(g.mode===Mn.LINES)p=new zi(x,y);else if(g.mode===Mn.LINE_STRIP)p=new Bi(x,y);else if(g.mode===Mn.LINE_LOOP)p=new yr(x,y);else if(g.mode===Mn.POINTS)p=new tn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&C3(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Vn(p,r),g.extensions&&es(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&es(i,u[0],r),u[0];let d=new Mt;r.extensions&&es(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ft(ut.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Cn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new pe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new vr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let M=0,v=d.length;M<v;M++){let S=d[M],T=f[M],E=m[M],R=x[M],_=g[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let b=n._createAnimationTracks(S,T,E,R,_);if(b)for(let C=0;C<b.length;C++)p.push(b[C])}let y=new Vi(r,void 0,p);return Vn(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,L3)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new As:l.length>1?h=new Mt:l.length===1?h=l[0]:h=new dt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Vn(h,r),r.extensions&&es(n,h,r),r.matrix!==void 0){let u=new pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Mt;n.name&&(r.name=i.createUniqueName(n.name)),Vn(r,n),n.extensions&&es(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof jt||d instanceof Nt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];yi[r.path]===yi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(yi[r.path]){case yi.weights:l=Fn;break;case yi.rotation:l=On;break;case yi.translation:case yi.scale:l=Bn;break;default:n.itemSize===1?l=Fn:l=Bn;break}let h=i.interpolation!==void 0?E3[i.interpolation]:Ui,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+yi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=iu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof On?tu:ja;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function D3(s,e,t){let n=e.attributes,i=new Ft;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=iu(Ks[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=iu(Ks[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Yt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Xf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=nu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Vn(s,e),D3(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?R3(s,e.targets,t):s})}var Qa=new Map;function Ct(s){let e=globalThis.walkArchive;if(!e)return new URL("assets/"+s+"?v=2.0.0-c3b0672",document.baseURI).href;if(Qa.has(s))return Qa.get(s);if(!Object.hasOwn(e,s))throw new Error("缺少漫游资源 "+s);let[t,n]=e[s],i=atob(n),r=new Uint8Array(i.length);for(let a=0;a<r.length;a++)r[a]=i.charCodeAt(a);let o=URL.createObjectURL(new Blob([r],{type:t}));return Qa.set(s,o),delete e[s],o}async function Yf(s){if(!s.ok)throw new Error("读取地形失败 "+s.status);let e=await s.arrayBuffer(),t=new Uint8Array(e);if(t[0]!==31||t[1]!==139)return t;let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(n).arrayBuffer())}async function ci(s){return Yf(await fetch(Ct(s+".gz")))}async function ec(s,e,t){if(!globalThis.walkArchive)return s.loadAsync(Ct(e),t);let n=e+".gz",i=Ct(n),r=await Yf(await fetch(i));return URL.revokeObjectURL(i),Qa.delete(n),t?.({loaded:r.length,total:r.length}),s.parseAsync(r.buffer,"")}async function Kf(s){let[e,t]=await Promise.all([new Kt().loadAsync(Ct("trees.webp")),fetch(Ct("trees.json")).then(c=>c.json())]);e.anisotropy=2,e.colorSpace=$e;let n=new Qt(1,1),i=new Ot({color:6379085}),r=new Ht(.055,.119,1,7),o=t.species.map((c,l)=>new Ve({uniforms:{...s.shared,forest:{value:e},species:{value:l},extent:{value:c.scale},centerHeight:{value:c.center}},side:vt,vertexShader:`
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
    `}));function a(c){let l=[];c.traverse(u=>{u.isInstancedMesh&&u.name.includes("draft")&&l.push(u)});let h=new pe;for(let u of l){let d=t.species.findIndex(p=>u.name.startsWith(p.name.replaceAll(" ","_")));if(d<0)continue;let f=t.species[d],m=new Rt(r,i,u.count),x=f.center*.68,g=new pe().makeScale(1,x,1);g.setPosition(0,x*.5,0);for(let p=0;p<u.count;p++)u.getMatrixAt(p,h),m.setMatrixAt(p,h.multiply(g));m.computeBoundingSphere(),m.name="Trunks",u.parent.add(m),u.material=o[d],u.geometry=n,u.boundingSphere&&(u.boundingSphere.radius+=f.scale*.63),u.renderOrder=5}}return{substitute:a}}function Zf(s,e){let t=382477;function n(){return t=t*48271%2147483647,t/2147483647}let i=["#9375c3","#634586","#b896da","#8060ba","#d95331","#ae282e","#ec6742","#981438"],r=[],o=new me,a=new me,c=[],l=4.57,h=-5.65,u=501.61;for(let x=0;x<3;x++){let g=[3.664,2.723,2.009][x],p=[1.12,.94,.44][x],y=2*Math.PI*g+l*4,M=Math.round(y/.087);for(let v=0;v<M;v++){let S=v*y/M,T,E,R,_;if(S<2*l)T=-l+S,E=g,R=0,_=1;else if(S<2*l+Math.PI*g){let b=(S-2*l)/g;T=l+g*Math.sin(b),E=g*Math.cos(b),R=Math.sin(b),_=Math.cos(b)}else if(S<4*l+Math.PI*g)T=l-(S-2*l-Math.PI*g),E=-g,R=0,_=-1;else{let b=(S-4*l-Math.PI*g)/g;T=-l-g*Math.sin(b),E=-g*Math.cos(b),R=-Math.sin(b),_=-Math.cos(b)}for(let b=0;b<5;b++){let C=p*((b+n())/5-.5),D=h+T+R*C+.04*n(),B=u+E+_*C+.04*n(),k=.303+n()*.107+(x===1?.038:0);o.setRGB(.024+n()*.04,.068+n()*.087,.013+n()*.016),r.push([D,.23,B,.115,k-.165,.151]),c.push(...o.toArray()),a.set(i[(x===0?0:4)+Math.floor(n()*4)]),a.multiplyScalar(.52+n()*.6),r.push([D,k,B,.037+.029*n(),.054+n()*.077,.048+n()*.028]),c.push(...a.toArray())}}}let d=new Ve({uniforms:e.shared,vertexShader:`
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
    `}),f=new Rt(new wr(1,0),d,r.length),m=new pe;for(let x=0;x<r.length;x++){let[g,p,y,M,v,S]=r[x];m.makeScale(M,v,S),m.setPosition(g,p,y),f.setMatrixAt(x,m)}return f.instanceColor=new gn(new Float32Array(c),3),f.computeBoundingSphere(),f.name="南门花坛",s.add(f),f}async function Jf(s,e){let[t,n,i]=await Promise.all([fetch(Ct("district.bin")).then(y=>y.arrayBuffer()),new Kt().loadAsync(Ct("district.webp")),new Kt().loadAsync(Ct("roads.webp"))]);n.colorSpace=$e;let[r,o,a,c]=new Int32Array(t,0,4),l=new Float32Array(t,16,7*a),h=new Int16Array(t,16+l.byteLength,r*r),u=new Qt(o*2,o*2,r-1,r-1);u.rotateX(-Math.PI*.5);let d=u.attributes.position;for(let y=0;y<h.length;y++)d.setY(y,h[y]/c);u.computeVertexNormals(),u.computeBoundingSphere();let f=new Ve({uniforms:{...e.shared,cover:{value:n},lights:{value:i}},side:vt,vertexShader:`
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
    `}),m=new Rt(new kt,f,a),x=new pe,g=new P;for(let y=0;y<a;y++){let M=y*7;x.makeRotationY(-l[M+6]),x.scale(g.set(l[M+3],l[M+5],l[M+4])),x.setPosition(l[M],l[M+2],l[M+1]),m.setMatrixAt(y,x)}m.name="周边城市 · 估算",m.computeBoundingSphere();let p=new je(u,f);p.name="远景地形",m.renderOrder=2,p.renderOrder=3,s.add(p,m)}async function $f(s,e){let t=await fetch(Ct("streetlights.bin")).then(u=>u.arrayBuffer()),n=new Float32Array(t),i=[],r=[];for(let u=0;u<n.length;u+=4)i.push(n[u],n[u+1],n[u+2]),r.push(n[u+3]);let o=new pe,a=new P;s.updateMatrixWorld(!0),s.traverse(u=>{if(!u.isInstancedMesh||!/Street light|Flared lamp/.test(u.name))return;let d=u.name.includes("Flared lamp");for(let f=0;f<u.count;f++)u.getMatrixAt(f,o),a.set(d?0:1.97,d?3.44:7.13,0).applyMatrix4(o).applyMatrix4(u.matrixWorld),i.push(a.x,a.y,a.z),r.push(d?.86:1.12)});let c=new rt;c.setAttribute("position",new tt(i,3)),c.setAttribute("power",new tt(r,1));let l=new Ve({uniforms:{...e.shared,pixels:{value:800}},transparent:!0,blending:Xi,depthWrite:!1,vertexShader:`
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
      }`}),h=new tn(c,l);return h.name="云谷与周边街灯",h.frustumCulled=!1,h.visible=!1,h.renderOrder=3,s.add(h),h}async function jf(){let s=await fetch(Ct("panorama/views.json")).then(l=>l.json()),e=new Kt,t={environment:{value:null}},n=new je(new ki(2600,48,30),new Ve({uniforms:t,side:It,depthWrite:!1,depthTest:!1,vertexShader:`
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
      }`}));n.frustumCulled=!1,n.renderOrder=-101,n.visible=!1;let i=0,r="",o="";function a(){++i,o="",n.visible=!1}async function c(l,h){let u=s[l]?.[h];if(!u)return a(),!1;let d=++i,f=u.filename;if(o=f,r!==f){let m=await e.loadAsync(Ct("panorama/"+f));if(i!==d||o!==f)return m.dispose(),!1;m.colorSpace=$e,m.wrapS=pn,t.environment.value?.dispose(),t.environment.value=m,r=f}return n.visible=!0,!0}return{dome:n,show:c,stop:a,available:s}}function Qf(s){let e=new Map,t=new Map,n=s.clone();return ed(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ed(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)ed(s.children[n],e.children[n],t)}var U3=[{id:"woman-in-sweater",stride:1.35634,lane:115.4,side:-1,phase:3.1},{id:"man-in-t-shirt",stride:1.47683,lane:117.5,side:1,phase:2.95}];function td(s,e){let t=new Mt;t.name="学术环 · 行人";let n=new Wi(16250362,9998722,1.83),i=new ni(16772571,1.9);i.position.set(.922,1,.627);let r=new Qt(1.6,1.4),o=new Ve({transparent:!0,depthWrite:!1,vertexShader:`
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
    `});s.add(t),t.add(n,i);let a=new Zs,c=[],l=null,h=0;async function u(){for(let m of U3){let x=await ec(a,"people/"+m.id+".glb"),g=x.animations.find(p=>p.name==="walk");if(g)for(let p=0;p<5;p++){let y=Qf(x.scene),M=new Mt,v=new je(r,o);v.rotation.x=-Math.PI*.5,v.position.y=.024;let S=new Dr(y);S.clipAction(g).play();let T=.91+p*.038,E=m.phase+p*Math.PI*.4;M.add(y,v),t.add(M),c.push({pivot:M,mixer:S,info:m,rate:T,offset:E,duration:g.duration})}}}function d(){return l||(l=u().catch(m=>console.warn("Skipping people",m))),l}function f(m,x,g){if(!s.visible)return!1;let p=Math.hypot(m.position.x,m.position.z);if(t.visible=Math.abs(p-116)<91&&m.position.y<65,!t.visible)return!1;l||d(),g&&(h+=Math.min(x,.14)),n.intensity=1.83-.75*e.shared.sunset.value,i.intensity=1.91-1.63*e.shared.sunset.value-1.18*e.shared.winter.value;let y=!1;for(let{pivot:M,mixer:v,info:S,rate:T,offset:E,duration:R}of c){let _=h*T+E*.38,b=E+S.side*_*S.stride/(R*S.lane),C=S.lane*Math.cos(b),D=S.lane*Math.sin(b);M.position.set(C,.079,D),M.visible=m.position.distanceToSquared(M.position)<6900&&!(e.shared.winter.value&&S.id==="man-in-t-shirt"),M.visible&&(y=!0,M.rotation.y=-b+(S.side<0?Math.PI:0),v.setTime(_))}return y}return f.preload=d,f.getTime=()=>h,f.setTime=m=>{h=m},f}function N3(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength),t=e.getUint32(4,!0),n=e.getUint32(8,!0),i=e.getUint32(12,!0),r=e.getUint32(16,!0),o=20+8*i,a=t*t;if(e.getUint32(0)!==1497844785||i!==12||r!==1376||t!==4096||n!==1280||s.length!==o+4*a+i*n*n)throw new Error("光照数据不完整");let c=Array.from({length:i},(d,f)=>new he(e.getFloat32(20+f*8,!0),e.getFloat32(24+f*8,!0))),l=new Uint8Array(a*4);for(let d=0;d<a;d++)l[4*d]=s[o+d],l[4*d+1]=s[o+a+d],l[4*d+2]=s[o+2*a+d],l[4*d+3]=s[o+3*a+d];let h=new $n(l,t,t,Vt);h.minFilter=h.magFilter=St,h.needsUpdate=!0;let u=new Fi(s.slice(o+4*a),n,n,i);return u.format=Os,u.minFilter=u.magFilter=St,u.needsUpdate=!0,{solarMap:{value:h},ambientLayers:{value:u},skySlopes:{value:c}}}var F3=`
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
}`,O3=`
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
`;async function nd(s,e){let t=N3(await ci("sunlight")),n=new Set(e);s.traverse(r=>{r.isMesh&&r.material?.uniforms?.lightAtlas&&n.add(r.material)});let i=[];for(let r of n){let o=r.fragmentShader;if(!o.includes("result*=occlusion;"))continue;let a=o.replace("void main() {",F3+`
void main() {`).replace(/  vec3 ambient=vec3\([\s\S]+?(?=  vec3 diffuseLight=)/,O3).replace("result*=occlusion;","result*=occlusion*mix(1.,contact,.78+sunset*.19);");if(!a.includes("float contact="))throw new Error("场景材质与光照版本不符");i.push({shader:r,plain:o,detailed:a})}return function(o){for(let{shader:a,plain:c,detailed:l}of i)a.fragmentShader=o?l:c,Object.assign(a.uniforms,t),a.needsUpdate=!0}}var B3=new TextEncoder,z3=(...s)=>new Uint8Array(s);function ru(s){let e=[];do e.unshift(s%256),s=Math.floor(s/256);while(s>0);return new Uint8Array(e)}function k3(s){for(let e=1;e<=5;e++){let t=2**(7*e);if(s<t-1)return ru(s+t)}throw new Error("视频尺寸超出导出范围")}function H3(s){let e=new Uint8Array(8);return new DataView(e.buffer).setFloat64(0,s,!1),e}function Qe(s,...e){let t=e.map(c=>typeof c=="number"?ru(c):typeof c=="string"?B3.encode(c):c),n=t.reduce((c,l)=>c+l.length,0),i=ru(s),r=k3(n),o=new Uint8Array(i.length+r.length+n),a=0;for(let c of[i,r,...t])o.set(c,a),a+=c.length;return o}function V3(s,e,t,n){let i=Qe(440786851,Qe(17030,1),Qe(17143,1),Qe(17138,4),Qe(17139,8),Qe(17026,"webm"),Qe(17031,4),Qe(17029,2)),r="Yungu Walk",o=Qe(357149030,Qe(2807729,1e6),Qe(17545,H3(n.length*1e3/t)),Qe(19840,r),Qe(22337,r)),a=Qe(174,Qe(215,1),Qe(29637,1),Qe(131,1),Qe(134,"V_VP8"),Qe(2352003,Math.round(1e9/t)),Qe(224,Qe(176,s),Qe(186,e))),c=[o,Qe(374648427,a)],l=c[0].length+c[1].length,h=[],u=0,d=[];function f(){if(!d.length)return;let m=Qe(524531317,Qe(231,u),...d);c.push(m),h.push(Qe(187,Qe(179,u),Qe(183,Qe(247,1),Qe(241,l)))),l+=m.length,d=[]}if(!n.length||!n[0].key)throw new Error("缺少视频起始帧");for(let m of n){let x=Math.round(m.timestamp/1e3);m.key&&(f(),u=x);let g=x-u;if(g<0||g>32767)throw new Error("视频时间戳错误");d.push(Qe(163,z3(129,g>>8,g&255,m.key?128:0),m.data))}return f(),c.push(Qe(475249515,...h)),new Blob([i,Qe(408125543,...c)],{type:"video/webm"})}function G3([s,e]){let t=1280/Math.max(s,e);return[s,e].map(n=>Math.max(2,Math.round(n*t/2)*2))}async function id(s,e,t,n){let[i,r]=G3(s.size),o={codec:"vp8",width:i,height:r,bitrate:65e5,framerate:s.fps,latencyMode:"quality"},a=await VideoEncoder.isConfigSupported(o);if(!a.supported)throw new Error("当前浏览器无法编码 VP8");let c=[[],[]],l=[],h;try{let d=function(f,m,x){let g=Math.round(x*1e6/s.fps),p=Math.round((x+1)*1e6/s.fps)-g,y=new VideoFrame(f,{timestamp:g,duration:p,alpha:"discard"});try{l[m].encode(y,{keyFrame:x%s.fps===0})}finally{y.close()}};for(let f of c){let m=new VideoEncoder({output(x){let g=new Uint8Array(x.byteLength);x.copyTo(g),f.push({timestamp:x.timestamp,key:x.type==="key",data:g})},error(x){h=x}});l.push(m),m.configure(a.config)}async function u(){if(t.throwIfAborted(),h)throw h;for(let f of l)f.encodeQueueSize>4&&await f.flush()}await e(i,r,d,async f=>{f%2===0&&await new Promise(m=>setTimeout(m,0)),n(f,s.frames.length),await u()});for(let f of l)await f.flush();if(h)throw h;if(t.throwIfAborted(),c.some(f=>f.length!==s.frames.length))throw new Error("视频帧数与轨迹不符");return c.map(f=>V3(i,r,s.fps,f))}finally{for(let u of l)u.state!=="closed"&&u.close()}}function W3(s,e,t){let[n,i,r,o,a,c,l,h]=e;s.position.set(n,r,-i),s.quaternion.set(a-o,c+l,l-c,o+a).normalize(),s.fov=h,s.aspect=t,s.updateProjectionMatrix()}async function X3(s,e){let t=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)throw new Error("图形设备不可用");s.flush();try{for(;;){e.throwIfAborted();let n=s.clientWaitSync(t,0,0);if(n===s.WAIT_FAILED||s.isContextLost())throw new Error("等待渲染失败");if(n!==s.TIMEOUT_EXPIRED)return;await new Promise(i=>setTimeout(i,12))}}finally{s.deleteSync(t)}}async function sd(s,e,t,n,i,r){let o=new ft(55,1,.092,4700),a=e.getRenderTarget(),c=e.getSize(new he),l=e.getPixelRatio();async function h(u,d,f,m){let x=new qt(u,d,{colorSpace:$e,samples:Math.min(4,e.capabilities.maxSamples),depthTexture:new jn(u,d,_n)}),g=new Ve({uniforms:{beauty:{value:x.texture},zBuffer:{value:x.depthTexture},depthOnly:{value:!1},planes:{value:new he(o.near,o.far)}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 texCoord;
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
        }`}),p=new je(new Qt(2,2),g),y=new Cn(-1,1,1,-1,0,2);p.frustumCulled=!1,e.setPixelRatio(1),e.setSize(u,d,!1);try{for(let M=0;M<s.frames.length;M++){await m(M),i.throwIfAborted(),W3(o,s.frames[M],s.size[0]/s.size[1]),n(o,M/s.fps,d),e.setRenderTarget(x),e.render(t,o),e.setRenderTarget(null);for(let v=1;v>=0;v--)g.uniforms.depthOnly.value=v===1,e.render(p,y),f(e.domElement,v,M);await X3(e.getContext(),i)}await m(s.frames.length)}finally{e.setRenderTarget(a),e.setPixelRatio(l),e.setSize(c.x,c.y,!1),p.geometry.dispose(),g.dispose(),x.dispose()}}return id(s,h,i,r)}function q3(s,e,t){let n=new pe().makeScale(1,-1,1),i=n.clone().setPosition(0,2*t,0);s.updateMatrixWorld(),e.matrix.copy(i).multiply(s.matrixWorld).multiply(n),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(s.projectionMatrix);let r=new fn(new P(0,1,0),-t-.014).applyMatrix4(e.matrixWorldInverse),o=new Ze(...r.normal.toArray(),r.constant),a=s.projectionMatrixInverse,c=new Ze(Math.sign(o.x),Math.sign(o.y),1,1).applyMatrix4(a),l=o.dot(c);if(l<=1e-4)return!1;o.multiplyScalar(2/l);let h=e.projectionMatrix.elements;return h[2]=o.x,h[6]=o.y,h[10]=o.z+1,h[14]=o.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}var Y3=`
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
`;function K3(s,e,t){let n=`uniform sampler2D waterReflection;
uniform mat4 mirrorProjection;
`+s.fragmentShader.replace("vec3 refl=clouds(r);",Y3).replace("vec3(.028,.126,.17)*sunTint,refl,.23+glancing*.45","vec3(.026,.119,.134)*sunTint,refl,.29+glancing*.52");return new Ve({uniforms:{...s.uniforms,waterReflection:{value:e},mirrorProjection:{value:t}},side:s.side,vertexColors:!0,vertexShader:s.vertexShader,fragmentShader:n})}function Z3(s,e){let t=s.geometry,n=t.getAttribute("position"),i=t.getIndex(),r=[],o=new P;s.updateWorldMatrix(!0,!1);for(let a=0;a<(i?.count??n.count);a+=3){let c=new Ft;for(let l=a;l<a+3&&(o.fromBufferAttribute(n,i?i.getX(l):l).applyMatrix4(s.matrixWorld),!(Math.abs(o.y-e)>.003));l++)c.expandByPoint(o),l===a+2&&r.push(c)}return r}function rd(s){let e=new qt(640,360,{stencilBuffer:!1}),t=new pe,n=[[140,-3.2],[149,-.053],[176,-3.196]].map(([u,d])=>{let f=s.get(u);return f?{mesh:f,level:d,normal:f.material,boxes:Z3(f,d),wet:K3(f.material,e.texture,t)}:null}).filter(Boolean),i=new ft,r=new xi,o=new pe,a=null,c=-10,l=new pe;function h(u,d,f,m,x,g,p){for(let T of n)T.mesh.material=T.normal;if(!m||f.position.y>93)return;f.updateMatrixWorld(),o.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r.setFromProjectionMatrix(o);let y=141,M=null;for(let T of n)if(!(f.position.y<T.level+.09))for(let E of T.boxes){let R=E.distanceToPoint(f.position);R<y&&r.intersectsBox(E)&&(y=R,M=T)}if(!M)return;let v=M.level+"/"+g;if(v!==a||!l.equals(o)||Math.abs(x-c)>.2){if(!q3(f,i,M.level))return;t.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let T=Math.max(1,Math.round(682*Math.min(1,f.aspect))),E=Math.max(1,Math.round(T/f.aspect));e.setSize(T,E);let R=u.getRenderTarget(),_=p.visible;try{p.visible=!1,u.setRenderTarget(e),u.render(d,i)}finally{u.setRenderTarget(R),p.visible=_}a=v,l.copy(o),c=x}for(let T of n)Math.abs(T.level-M.level)<.01&&(T.mesh.material=T.wet)}return h.materials=n.map(u=>u.wet),h}var J3=new TextDecoder;function Mi(s){if(!s)throw new Error("建筑数据不完整")}function $3(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength);Mi(e.getUint32(0)===1497842738);let t=8+e.getUint32(4,!0),n=JSON.parse(J3.decode(s.subarray(8,t))),i=t;for(let o of n.entries)Mi(t+o.start===i&&o.vertices>2&&o.triangles>0),Mi(o.length===13*o.vertices+12*o.triangles&&o.span.length===3&&o.offset.length===3),i+=o.length,Mi(i<=s.byteLength);Mi(i===s.byteLength);function r(o){let a=o.vertices,c=o.triangles*3,l=t+o.start,h=new Float32Array(a*3),u=new Int8Array(a*3),d=new Uint8Array(a*3);for(let y=0;y<3;y++){let M=o.span[y]/65535,v=o.offset[y],S=l+a*y*2,T=S+a,E=l+a*(6+y),R=l+a*(9+y);for(let _=0,b=y;_<a;_++,b+=3)h[b]=v+M*(s[S+_]|s[T+_]<<8),u[b]=s[E+_],d[b]=s[R+_]}let f=s.slice(l+a*12,l+a*13),m=a<=65535?new Uint16Array(c):new Uint32Array(c),x=l+a*13,g=0;for(let y=0;y<c;y++){let M=x+y,v=s[M]|s[M+c]<<8|s[M+2*c]<<16|s[M+3*c]<<24;g+=v>>>1^-(v&1),Mi(g>=0&&g<a),m[y]=g}let p=new rt;return p.setAttribute("position",new Je(h,3)),p.setAttribute("normal",new Je(u,3,!0)),p.setAttribute("color",new Je(d,3,!0)),p.setAttribute("surfaceType",new Je(f,1)),p.setIndex(new Je(m,1)),p.boundingBox=new Ft(new P().fromArray(o.offset),new P().fromArray(o.offset).add(new P().fromArray(o.span))),p.boundingSphere=p.boundingBox.getBoundingSphere(new Yt),p}return{doc:n,unpack:r}}function j3(s){let e=`attribute float surfaceType;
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
  if (winter>.001`),new Ve({uniforms:s.uniforms,side:vt,vertexColors:!0,vertexShader:e,fragmentShader:t})}async function Q3(s,e){let[t,n]=await Promise.all([new Kt().loadAsync(Ct("understory.webp")),fetch(Ct("understory.bin")).then(u=>{if(!u.ok)throw new Error("花园数据加载失败");return u.arrayBuffer()})]);t.colorSpace=$e,t.anisotropy=2;let i;s.traverse(u=>{u.isInstancedMesh&&u.material?.uniforms?.forest&&!i&&(i=u.material)}),Mi(i&&n.byteLength%24===0);let r=i.vertexShader.replace("uniform float species;","attribute float plantKind; varying float species;").replace("vec3 origin=instanceMatrix","species=plantKind;vec3 origin=instanceMatrix"),o=new Ve({uniforms:{...e.shared,forest:{value:t},extent:{value:1},centerHeight:{value:0}},side:vt,vertexShader:r,fragmentShader:i.fragmentShader.replace("uniform float species;","varying float species;")}),a=new Float32Array(n),c=new Map;for(let u=0;u<a.length;u+=6){let d=Math.floor(a[u]/104)+":"+Math.floor(a[u+2]/104);c.has(d)||c.set(d,[]),c.get(d).push(u)}let l=[],h=new pe;for(let u of c.values()){let d=new Qt(1,1),f=new Uint8Array(u.length),m=new Rt(d,o,u.length);u.forEach((x,g)=>{h.makeScale(a[x+3],a[x+4],1),h.setPosition(a[x],a[x+1],a[x+2]),m.setMatrixAt(g,h),f[g]=a[x+5]}),d.setAttribute("plantKind",new gn(f,1)),m.computeBoundingSphere(),m.renderOrder=6,m.name="花境与低矮灌木",l.push(m)}return l}async function od(s,e,t){let[n,i]=await Promise.all([ci("architecture"),Q3(s,t)]),{doc:r,unpack:o}=$3(n),a=new Map,c=new Map,l=performance.now()+14;for(let h of r.entries){let u=h.replaces.join(",")||h.label;if(!a.has(u)){let m=h.replaces.map(x=>e.get(x));Mi(m.every(x=>x?.isMesh)),a.set(u,{standard:m,full:[],box:new Ft,nearby:!1})}let d=a.get(u),f=new je(o(h));f.visible=!1,f.name=h.label.replaceAll(" ","_"),f.userData.layer=h.group==="03F"?"00":h.group,f.material.dispose(),t.apply(f),c.has(f.material)||c.set(f.material,j3(f.material)),f.material=c.get(f.material),f.matrixAutoUpdate=!1,d.full.push(f),d.box.union(f.geometry.boundingBox),performance.now()>l&&(await new Promise(m=>setTimeout(m,0)),l=performance.now()+14)}for(let h of a.values())s.add(...h.full);for(let h of i)h.visible=!1;return s.add(...i),function(u,d,f){for(let m of a.values()){let x=m.box.distanceToPoint(u.position),g=(f?108:254)+(m.nearby?32:0),p=d&&x<g;if(p!==m.nearby){m.nearby=p;for(let y of m.standard)y.visible=!p;for(let y of m.full)y.visible=p}}for(let m of i){let x=m.boundingSphere;m.visible=d&&u.position.distanceTo(x.center)<x.radius+(f?95:225)}}}var tc={day:{label:"晴天",haze:14542834,distance:1550,rotation:2.32,light:[1,1,1]},dusk:{label:"蓝调",haze:7374766,distance:1490,rotation:2.19,light:[.2,.26,.43]},snow:{label:"落雪",haze:14739181,distance:505,rotation:3.02,light:[.87,.91,.965]}},ad=`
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
`,eg=`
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
`,tg=ad+`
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
`;async function cd(s){let e=new Kt;async function t(v){let S=await e.loadAsync(Ct(v));return S.wrapS=S.wrapT=pn,S.anisotropy=Math.min(s.capabilities.getMaxAnisotropy(),4),S}let[n,i,r,o,a]=await Promise.all(["granite_tile","concrete_pavement_02","grass_ground","clean_asphalt","asphalt_snow"].map(v=>t("surface/"+v+".webp"))),c=await ci("lighting"),l=Math.sqrt(c.length/4);if(!Number.isInteger(l))throw new Error("无效的光照图");let h=new $n(c,l,l,Vt);h.magFilter=h.minFilter=St,h.needsUpdate=!0;let u=await Promise.all(Object.keys(tc).map(v=>t("sky/"+v+".webp"))),d={};Object.keys(tc).forEach((v,S)=>{u[S].colorSpace=$e,u[S].wrapT=dn,d[v]=u[S]});let f={panorama:{value:d.day},skyRotation:{value:0},sunset:{value:0},winter:{value:0},mist:{value:new me},sightRange:{value:1},sunTint:{value:new P},time:{value:0},lightAtlas:{value:h},paving:{value:i},granite:{value:n},turf:{value:r},frost:{value:a},road:{value:o},shadows:{value:null}};function m(v){let S=tc[v];f.panorama.value=d[v],f.skyRotation.value=S.rotation,f.sunset.value=+(v==="dusk"),f.winter.value=+(v==="snow"),f.mist.value.set(S.haze),f.sightRange.value=S.distance,f.sunTint.value.fromArray(S.light)}let x=new je(new ki(2600,48,26),new Ve({side:It,depthTest:!1,depthWrite:!1,uniforms:f,vertexShader:`varying vec3 viewDir;
        void main(){
          viewDir=position;
          gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        }`,fragmentShader:ad+`varying vec3 viewDir;
        void main(){
          gl_FragColor=vec4(clouds(viewDir),1.);
          #include <colorspace_fragment>
        }`}));x.renderOrder=-100,x.frustumCulled=!1;let g=new Map;function p(v){let S=v.name,T=parseInt(v.userData?.layer||"0",10),E=!!v.material.map;E&&(f.shadows.value=v.material.map);let R={surface:E?1:0,loop:T===3,canopy:v.isInstancedMesh===!0&&/draft/.test(S)&&!/lamp|light|Bollard|座椅|Bench/i.test(S),beacon:/titanium/.test(S),portal:/South_portal/.test(S),lettering:/南门铜字/.test(S),lamp:/lamp|light|Bollard/i.test(S),auditorium:T===2,stoneName:/South_name_wall/.test(S)},_=JSON.stringify(R);if(!g.has(_)){let b=Object.fromEntries(Object.entries(R).map(([D,B])=>[D,{value:B}])),C=new Ve({vertexShader:eg,fragmentShader:tg,vertexColors:!0,side:vt,uniforms:{...f,...b}});C.name=_,g.set(_,C)}v.material=g.get(_)}m("day");function y(v,S){let T=tc[v],E=ut.smoothstep(S,70,440),R=v==="dusk";f.sightRange.value=T.distance*(1+E*(R?1.73:.66)),f.mist.value.set(T.haze),R&&f.mist.value.lerp(M,E*.98)}let M=new me(2110808);return{sky:x,apply:p,setWeather:m,shared:f,atmosphereAt:y}}var ou=(s,e,t)=>Math.min(t,Math.max(e,s));function ng(s){let e=s?1050:2450,t=new Float32Array(3*e),n=4154371;for(let o=0;o<t.length;o++)n=n*16807%2147483647,t[o]=n/2147483647;let i=new rt;i.setAttribute("position",new Je(t,3));let r=new tn(i,new Ve({uniforms:{time:{value:0},pixels:{value:1}},vertexShader:`uniform float time;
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
      }`,transparent:!0,depthWrite:!1,depthTest:!0}));return r.frustumCulled=!1,r.visible=!1,r.renderOrder=50,r}function ig(s){let e=[];s.traverse(n=>{n.isInstancedMesh&&e.push(n)});let t=new pe;for(let n of e){let i=new Map;for(let r=0;r<n.count;r++){n.getMatrixAt(r,t);let o=t.elements,a=Math.floor(o[12]/208)+":"+Math.floor(o[14]/208);i.has(a)||i.set(a,[]),i.get(a).push(r)}for(let r of i.values()){let o=new Rt(n.geometry,n.material,r.length);o.name=n.name,o.matrix.copy(n.matrix),o.matrixAutoUpdate=!1,r.forEach((a,c)=>{n.getMatrixAt(a,t),o.setMatrixAt(c,t)}),o.computeBoundingSphere(),n.parent.add(o)}n.removeFromParent(),n.dispose()}}async function ld(s,e){let t=matchMedia("(max-width: 840px), (pointer: coarse)").matches,n=new Ga({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1,stencil:!1});n.outputColorSpace=$e;let i=new xr,r=new ft(50,1,.092,4700);r.rotation.order="YXZ";let o=new Zs,[a,c]=await Promise.all([cd(n),ec(o,"campus.glb",oe=>e(.08+.7*ou(oe.loaded/(oe.total||3435e4),0,1)))]);e(.84);let l=c.scene,h=new Map;l.traverse(oe=>{if(!oe.isMesh)return;let Re=c.parser.associations.get(oe)?.nodes;Re!==void 0&&h.set(Re,oe),a.apply(oe),oe.geometry.computeBoundingSphere(),oe.updateMatrix(),oe.matrixAutoUpdate=!1});let u=await $f(l,a);ig(l);let[d,f]=await Promise.all([Kf(a),jf(),Jf(l,a)]);d.substitute(l);let m=Zf(l,a),x=td(l,a),g=!1,p=0,y=ng(t);i.add(a.sky,l,y,f.dome);let M=rd(h),v=null,S=null,T=!1;async function E(oe){if(oe&&!v&&(v=await od(l,h,a)),oe&&!t&&!S&&n.capabilities.maxTextureSize>=4096)try{S=await nd(l,M.materials)}catch(Re){console.warn("保留基础光照",Re)}S&&S(oe),T=oe}let R="day",_=!1,b=0,C=0,D=new he,B=!1;function k(oe=!1){if(B)return;let Re=s.clientWidth,ye=s.clientHeight;if(!Re||!ye)return;let W=oe?t?47e4:135e4:t?164e4:32e5,K=Math.min(window.devicePixelRatio,2,Math.sqrt(W/(Re*ye))),le=Math.round(Re*K),Ie=Math.round(ye*K);(le!==b||Ie!==C)&&(n.setSize(le,Ie,!1),b=le,C=Ie,n.getDrawingBufferSize(D),y.material.uniforms.pixels.value=D.y,u.material.uniforms.pixels.value=D.y),_=oe,r.aspect=Re/ye,r.updateProjectionMatrix()}function X(oe){let Re=oe.position;r.position.set(Re.x,oe.y+oe.headBob,Re.z),oe.opticalRotation?r.quaternion.copy(oe.opticalRotation):r.rotation.set(oe.pitch,-oe.yaw,0,"YXZ");let ye=r.aspect,W=ou(oe.targetFov+Math.max(0,1.33-ye)*36,32,100);Math.abs(r.fov-W)>.001&&(r.fov=W,r.updateProjectionMatrix())}function N(oe,Re,ye=!1,W=!0){B||(ye!==_&&k(ye),X(oe),a.shared.time.value=Re,a.atmosphereAt(R,r.position.y),y.material.uniforms.time.value=Re,a.sky.visible=l.visible=!f.dome.visible,m.visible=r.position.distanceToSquared(m.boundingSphere.center)<48400,g=l.visible&&x(r,Math.max(0,Re-p),W),p=Re,l.visible&&v&&v(r,T,t),l.visible&&M(n,i,r,T&&!t,Re,R,y),n.render(i,r))}function J(oe){R=oe,a.setWeather(oe),y.visible=oe==="snow",u.visible=oe==="dusk"}function H(oe){return X(oe),{position:r.position.toArray(),rotation:r.quaternion.toArray(),aspect:r.aspect,fov:r.fov,weather:R}}function ee(){return{width:b,height:C,weather:R,triangles:n.info.render.triangles,calls:n.info.render.calls,fov:r.fov,selection:r.position.toArray()}}function se(oe,Re){k(!1),N(oe,Re,!1);let ye=document.createElement("canvas");ye.width=b,ye.height=C;let W=ye.getContext("2d");W.drawImage(s,0,0);let K=Math.max(12,Math.round(b*.0092));return W.fillStyle="#172230a8",W.fillRect(0,ye.height-K*2.85,ye.width,K*2.85),W.fillStyle="#fff",W.font=K+"px sans-serif",W.fillText("西湖大学云谷校区  ·  三维模拟    © OpenStreetMap contributors    CC BY-SA 4.0",K,ye.height-K,ye.width-K*2),ye}async function fe(oe,Re,ye){if(B)throw new Error("运镜导出中");let W=R,K=f.dome.visible,le=x.getTime(),Ie=oe.frames.some(([xe,ke,Et])=>Math.abs(Math.hypot(xe,ke)-116)<91&&Et<65);B=!0;try{return Ie&&await x.preload(),Re.throwIfAborted(),J(oe.weather),f.dome.visible=!1,a.sky.visible=l.visible=!0,await sd(oe,n,i,(xe,ke,Et)=>{a.shared.time.value=ke,a.atmosphereAt(oe.weather,xe.position.y),y.material.uniforms.time.value=ke,y.material.uniforms.pixels.value=u.material.uniforms.pixels.value=Et,m.visible=xe.position.distanceToSquared(m.boundingSphere.center)<48400,x.setTime(ke),x(xe,0,!1),v&&v(xe,T,t),M(n,i,xe,T&&!t,ke,oe.weather,y)},Re,ye)}finally{J(W),x.setTime(le),f.dome.visible=K,a.sky.visible=l.visible=!K,y.material.uniforms.pixels.value=u.material.uniforms.pixels.value=C,B=!1,k(!1)}}async function Fe(){if(!n.extensions.has("KHR_parallel_shader_compile"))return;let oe=l.visible;l.visible=!0;let Re;try{Re=n.compileAsync(l,r,i)}finally{l.visible=oe}await Re}return k(),J("day"),e(.94),{scene:i,camera:r,renderer:n,kit:a,flakes:y,points:u,reflections:M,draw:N,detail:E,exportTake:fe,setWeather:J,resize:k,view:ee,pose:H,photograph:se,pano:f,prepareWalkingView:Fe,actors:()=>g}}var sg={8922383:13194776,6296329:9058575,5115655:6365192,9653534:12937253,659992:858659},rg=[[/^C1[78]_/,sg],[/^H3_/,{11221799:16283147,9121824:13456391,6232335:11353348,461584:595744}],[/^H4_/,{13160631:14935759,14304264:15895065,7840639:9614938}],[/^J1_/,{6302738:8732694,7938824:10437140,857629:861490,659992:597287}],[/^J_.*Football/,{1454859:599300,2115341:2909702,7739407:10890251,3690306:3762002,601474:224477}],[/^Pitches_/,{1522028:1071797,742770:817563,277553:548932}]];function ud(s){let e=rg.find(([n])=>n.test(s.name))?.[1],t=s.geometry?.attributes.color;if(!(!e||!t)){for(let n=0;n<t.count;n++){let i=Math.round(t.getX(n)*255)<<16|Math.round(t.getY(n)*255)<<8|Math.round(t.getZ(n)*255),r=e[i];r!==void 0&&(t.setXYZ(n,(r>>16)/255,(r>>8&255)/255,(r&255)/255),i===11221799&&s.geometry.attributes.surfaceType?.setX(n,4))}t.needsUpdate=!0}}function hd(s,e,t,n){let i=[];function r(c,l,h,u,d){let f=c.attributes.position.count,m=new me(l),x=new Je(new Float32Array(f*3),3);for(let g=0;g<f;g++)x.setXYZ(g,m.r,m.g,m.b);c.setAttribute("color",x),c.translate(h,u,d),i.push(c)}function o(c,l,h,u,d,f,m){r(new kt(u,d,f),m,c,l,h)}n(o,r);let a=new je(Hf(i),e);a.name=t,s.add(a)}function og(s,e){for(let t of[-1,1]){let n=455.24+t*43.12;for(let o of[134.31,195.53,256.75]){e(new Ht(.097,.25,24.8,12),11779010,n,12.4,o),s(n,.39,o,.86,.78,.86,10526874),s(n,24.58,o,.35,1.69,4.22,4412003);for(let a=0;a<6;a++)for(let c of[-1,1])s(n-t*.21,24.58+c*.39,o+(a-2.5)*.682,.12,.63,.56,14804185)}let i=195.53+t*50.2,r=Math.atan2(2.32,1.97)*t;for(let o=0;o<=34;o++){let a=new kt(.014,.014,3.045).rotateX(r);e(a,15198424,455.24-3.66+o*7.32/34,1.395,i+t*.985)}for(let o=1;o<14;o++)s(455.24,2.555-2.32*o/14,i+t*1.97*o/14,7.32,.015,.015,16052958)}}function ag(s,e){for(let t of[-1,1])for(let n=0;n<23;n++)s(-229.35+t*(6.7+n*.24),2.75,285.72,.113,5.01,.36,12347438);for(let t=0;t<33;t++){let n=(t+1)*.178;s(-247.13,.24+n/2,283.44-t*.309,2.62,n,.309,12106164)}s(-247.13,6.02,272.19,2.62,.21,2.51,14210507);for(let t of[-1,1]){let n=-247.13+t*1.26,i=new kt(.065,.065,11.77).rotateX(Math.atan2(.178,.309));e(i,10922921,n,4.15,278.48);for(let r=0;r<=32;r+=4)s(n,.89+.178*(r+1),283.44-r*.309,.04,1.3,.04,8423821)}}function cg(s){if(!s)return;let e=new Ve({uniforms:s.material.uniforms,vertexShader:`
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
      }`});s.material=e}async function fd(s,e){let t=await ld(s,e),n;if(t.scene.traverse(a=>{a.isMesh&&/^C18_/.test(a.name)&&(n=a)}),!n)throw Error("Campus dining hall is missing");let i=n.parent;cg(i.getObjectByName("周边城市 · 估算")),i.traverse(ud),hd(i,n.material,"操场 · 灯塔与球网",og),hd(i,n.material,"C18 · 木格栅与外梯",ag);let r=t.detail,o=!1;return t.detail=async a=>{await r(a),!(!a||o)&&(i.traverse(c=>{c.geometry?.attributes.surfaceType&&ud(c)}),o=!0)},t}var lg=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[.707,-.707],[-.707,.707],[-.707,-.707]],nc=class{constructor(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(this.extended=t.getUint32(0)===1498302258,!this.extended&&t.getUint32(0)!==1498302257)throw new Error("无效的校园地形");if(this.width=t.getInt32(4,!0),this.height=t.getInt32(8,!0),this.left=t.getInt32(12,!0),this.top=t.getInt32(16,!0),this.cells=t.getInt32(20,!0),this.data=e.subarray(24),this.width*this.height!==this.data.length)throw new Error("地形文件不完整");this.right=this.left+this.width/this.cells,this.bottom=this.top+this.height/this.cells}sample(e,t){let n=Math.floor((e-this.left)*this.cells),i=Math.floor((t-this.top)*this.cells);if(n<1||i<1||n>=this.width-1||i>=this.height-1)return null;let r=this.data[n+i*this.width];return this.extended&&r>160?2.4+(r-160)/8:r===0?null:(r-100)/25}standingAt(e,t,n=null){let i=this.sample(e,t);if(i===null||n!==null&&Math.abs(n-i)>.36)return null;for(let[r,o]of lg){let a=this.sample(e+r*.31,t+o*.31);if(a===null||Math.abs(a-i)>.5)return null}return i}closest(e,t,n=30){for(let i=0;i<n;i+=.4){let r=Math.max(1,Math.ceil(2*Math.PI*i/.44));for(let o=0;o<r;o++){let a=e+Math.cos(2*Math.PI*o/r)*i,c=t+Math.sin(2*Math.PI*o/r)*i,l=this.standingAt(a,c);if(l!==null)return{x:a,z:c,elevation:l}}}return null}move(e,t,n){let i=Math.max(1,Math.ceil(Math.hypot(t,n)/.105)),r=t/i,o=n/i,a=(c,l)=>{let h=this.standingAt(c,l,e.elevation);return h===null?!1:(e.x=c,e.z=l,e.elevation=h,!0)};for(let c=0;c<i;c++)a(e.x+r,e.z+o)||(r!==0&&a(e.x+r,e.z),o!==0&&a(e.x,e.z+o))}};var ot=s=>document.getElementById(s),ns=ot("hud"),Gt=ns.getContext("2d"),ug=new URLSearchParams(location.search),ts=new Set;function hg(){let s=new AudioContext,e=s.createGain(),t=s.createOscillator();t.type="triangle",t.connect(e).connect(s.destination),e.gain.value=0,t.start();let n=s.createBuffer(1,s.sampleRate*2,s.sampleRate),i=n.getChannelData(0);for(let h=0;h<i.length;h++)i[h]=Math.random()*2-1;let r=s.createBufferSource();r.buffer=n,r.loop=!0;let o=s.createBiquadFilter(),a=s.createGain();a.gain.value=0,r.connect(o).connect(a).connect(s.destination);let c=s.createBiquadFilter();c.type="bandpass",c.frequency.value=3400,c.Q.value=.77;let l=s.createGain();return l.gain.value=0,r.connect(c).connect(l).connect(s.destination),r.start(),(h,u=0)=>{let d=s.currentTime;l.gain.setTargetAtTime(u*.043,d,.1),t.frequency.setTargetAtTime(48+h*1.8,d,.06),e.gain.setTargetAtTime(Math.min(h*.004,.025),d,.04),o.frequency.setTargetAtTime(420+h*25,d,.1),a.gain.setTargetAtTime(h*.004,d,.08)}}async function fg(){let s=await fd(ot("view"),N=>document.querySelector("progress").value=N*100),[e,t]=await Promise.all([ci("floor"),ci("map")]),n=new nc(e),i=Ff(t);await s.detail(!0);let r=new Wi(16777215,9213871,1.62),o=new ni(16772561,2.05);o.position.set(140,220,95),s.scene.add(r,o);let a=new ft,c=Rf(()=>{y=!1,p?.(0),ot("sound").setAttribute("aria-pressed","false"),ot("sound").textContent="重试声音"}),l=Uf(s,o,r),h=new Mt;s.scene.add(h);let u=Rl(h,a),d=matchMedia("(pointer:coarse),(max-width:840px)").matches,f=1,m=!1,x=0,g="day",p,y=!1;function M(N){g=N,l.enable(N==="seasons"),s.setWeather(N==="seasons"?"day":N),r.intensity=N==="dusk"?1.02:1.62,o.intensity=N==="day"?2.05:.9,ot("light").textContent={seasons:"四季",day:"晴天",dusk:"蓝调",snow:"落雪"}[N]}function v(){y&&!m?c.play(u.time()):(p?.(0),c.pause())}function S(N){m=N,ts.clear(),ot("pause").textContent=m?"继续":"暂停",ot("pause").setAttribute("aria-pressed",String(m)),ot("forward").setAttribute("aria-pressed",String(!m&&f===1)),ot("reverse").setAttribute("aria-pressed",String(!m&&f===-1)),v()}function T(N){f=N,S(!1)}function E(N,J){u.route.id!==N.id&&(u.selectRoute(N),l.refreshShadows()),u.route.jump(J),J===0&&(x=0),c.seek(u.time()),T(1)}function R(){E(u.route,0)}ot("route").onclick=zf(u,n,i,{pause:S,isPaused:()=>m,depart:E}),ot("forward").onclick=()=>T(1),ot("reverse").onclick=()=>T(-1),R();let _=ug.get("light");M(["seasons","day","snow","dusk"].includes(_)?_:"seasons");function b(){s.resize(d),ns.width=ot("view").width,ns.height=ot("view").height}b(),window.addEventListener("resize",b),ot("sound").onclick=()=>{p??=hg(),y=!y,v(),ot("sound").setAttribute("aria-pressed",String(y)),ot("sound").textContent=y?"静音":"开声音"},ot("light").onclick=()=>M({seasons:"day",day:"dusk",dusk:"snow",snow:"seasons"}[g]),ot("camera").onclick=()=>u.changeCamera(),ot("pause").onclick=()=>S(!m),ot("reset").onclick=R,window.onkeydown=N=>{if(!(N.metaKey||N.altKey||N.ctrlKey)&&!(document.querySelector("dialog[open]")&&N.code!=="KeyM")&&!(N.code==="Space"&&N.target.matches("button, a")&&N.target.matches(":focus-visible"))&&((N.code==="Space"||N.code.startsWith("Arrow"))&&N.preventDefault(),!N.repeat))switch(N.code){case"KeyW":case"ArrowUp":return T(1);case"KeyS":case"ArrowDown":return T(-1);case"KeyM":return ot("route").click();case"KeyR":return R();case"KeyC":return u.changeCamera();case"Space":case"KeyP":case"Escape":return S(!m);case"KeyA":case"KeyD":case"ArrowLeft":case"ArrowRight":ts.add(N.code)}},window.onkeyup=N=>ts.delete(N.code),window.onblur=()=>S(!0);let C=ot("view"),D=new he;C.onpointerdown=N=>{N.isPrimary&&(D.set(N.clientX,N.clientY),C.setPointerCapture(N.pointerId))},C.onpointermove=N=>{!N.isPrimary||!C.hasPointerCapture(N.pointerId)||(u.drag(N.clientX-D.x,N.clientY-D.y),D.set(N.clientX,N.clientY))},C.ondblclick=u.centre;function B(N){(ts.has("ArrowLeft")||ts.has("KeyA"))&&u.drag(-450*N,0),(ts.has("ArrowRight")||ts.has("KeyD"))&&u.drag(450*N,0),m||(x+=N),u.step(N,m?0:f),u.frame();let J=0;if(g==="seasons"){let W=u.route.distance()/u.route.length;J=l.update(W,x,a,N)}let H=a.position;s.draw({position:H,y:H.y,headBob:0,opticalRotation:a.quaternion,targetFov:a.fov},x,d,!m),y&&!m&&p(u.speed(),J);let ee=Math.min(ns.width/780,ns.height/540),se=ns.width/ee,fe=ns.height/ee;Gt.setTransform(ee,0,0,ee,0,0),Gt.clearRect(0,0,se,fe),Gt.save(),Gt.shadowColor="#041724aa",Gt.shadowBlur=5,Gt.fillStyle="white";let oe=matchMedia("(pointer:coarse),(max-width:950px)").matches&&innerWidth<innerHeight?fe-100*fe/innerHeight:fe-40,Re=(document.querySelector("header").getBoundingClientRect().bottom+24)*fe/innerHeight,ye=fe>se?1.55:1;Gt.save(),Gt.scale(ye,ye),u.hud(Gt,se/ye,oe/ye,m),Gt.restore(),u.mark(Gt,se,fe,s.camera,Re),Gt.restore(),Gt.fillStyle="#fff",Gt.shadowColor="#000",Gt.shadowBlur=4,Gt.font=fe>se?"17px sans-serif":"10px sans-serif",Gt.fillText("Open Campus 3D · Yungu  /  © OpenStreetMap contributors  /  CC BY-SA 4.0",16,fe-(fe>se?15:9))}document.querySelector("header").hidden=!1,ot("route").hidden=!1,ot("motion").hidden=!1,B(0),ot("load").hidden=!0;let k=performance.now();function X(N){B(ut.clamp((N-k)/1e3,0,.08)),k=N,requestAnimationFrame(X)}requestAnimationFrame(X)}fg().catch(s=>{console.error(s),ot("status").textContent="校园载入失败，请检查网络或用支持 WebGL 2 的浏览器打开。",ot("retry").hidden=!1,ot("retry").onclick=()=>location.reload()});})();
